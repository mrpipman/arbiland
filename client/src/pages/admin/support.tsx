import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Link } from "wouter";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  User,
  Users,
  RefreshCw,
  Send,
  Eye
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface SupportTicket {
  id: number;
  userId: number | null;
  guestName: string | null;
  guestEmail: string | null;
  subject: string;
  description: string;
  status: string;
  priority: string;
  category: string;
  assignedTo: number | null;
  tags: string[];
  source: string;
  conversationId: string;
  lastMessageAt: string | null;
  resolvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface SupportMessage {
  id: number;
  ticketId: number;
  senderId: number | null;
  senderName: string;
  senderType: "user" | "agent" | "system";
  message: string;
  messageType: string;
  metadata: any;
  isInternal: boolean;
  sentAt: string;
}

export default function SupportDashboard() {
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [newMessage, setNewMessage] = useState("");
  const [internalNote, setInternalNote] = useState("");

  const queryClient = useQueryClient();

  // Fetch support tickets
  const { data: ticketsData, isLoading: loadingTickets } = useQuery({
    queryKey: ['/api/support/tickets', statusFilter, priorityFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.append("status", statusFilter);
      if (priorityFilter !== "all") params.append("priority", priorityFilter);
      
      const response = await fetch(`/api/support/tickets?${params}`);
      if (!response.ok) throw new Error('Failed to fetch tickets');
      return response.json();
    },
    refetchInterval: 10000, // Auto-refresh every 10 seconds
  });

  const tickets: SupportTicket[] = ticketsData?.tickets || [];

  // Fetch ticket messages
  const { data: messagesData } = useQuery({
    queryKey: ['/api/support/tickets', selectedTicket?.id, 'messages'],
    queryFn: async () => {
      if (!selectedTicket) return { messages: [] };
      const response = await fetch(`/api/support/tickets/${selectedTicket.id}/messages?includeInternal=true`);
      if (!response.ok) throw new Error('Failed to fetch messages');
      return response.json();
    },
    enabled: !!selectedTicket,
    refetchInterval: 3000, // Poll for new messages
  });

  const messages: SupportMessage[] = messagesData?.messages || [];

  // Fetch agent status
  const { data: agentData } = useQuery({
    queryKey: ['/api/support/agents/status'],
    queryFn: async () => {
      const response = await fetch('/api/support/agents/status');
      if (!response.ok) throw new Error('Failed to fetch agent status');
      return response.json();
    },
    refetchInterval: 30000,
  });

  const agents = agentData?.agents || [];
  const onlineAgents = agents.filter((agent: any) => agent.isOnline).length;

  // Update ticket mutation
  const updateTicketMutation = useMutation({
    mutationFn: async ({ ticketId, data }: { ticketId: number; data: any }) => {
      const response = await fetch(`/api/support/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to update ticket');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/support/tickets'] });
      if (selectedTicket) {
        queryClient.invalidateQueries({ 
          queryKey: ['/api/support/tickets', selectedTicket.id, 'messages'] 
        });
      }
    }
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: any) => {
      const response = await fetch('/api/support/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData)
      });
      if (!response.ok) throw new Error('Failed to send message');
      return response.json();
    },
    onSuccess: () => {
      setNewMessage("");
      setInternalNote("");
      queryClient.invalidateQueries({ 
        queryKey: ['/api/support/tickets', selectedTicket?.id, 'messages'] 
      });
    }
  });

  const handleStatusChange = (ticketId: number, status: string) => {
    updateTicketMutation.mutate({
      ticketId,
      data: { status }
    });
  };

  const handleAssignTicket = (ticketId: number, agentId: number) => {
    updateTicketMutation.mutate({
      ticketId,
      data: { assignedTo: agentId }
    });
  };

  const handleSendMessage = (isInternal: boolean = false) => {
    if (!selectedTicket) return;
    
    const message = isInternal ? internalNote : newMessage;
    if (!message.trim()) return;

    sendMessageMutation.mutate({
      ticketId: selectedTicket.id,
      senderId: 1, // Would be current agent ID
      senderName: "Support Agent",
      senderType: "agent",
      message: message.trim(),
      messageType: "text",
      isInternal
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800 border-red-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      case 'closed': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <MessageCircle className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Support Panel</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Manage customer support tickets and conversations with integrated chat system.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {onlineAgents} Agents Online
            </Badge>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => queryClient.invalidateQueries()}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <div>
                  <p className="text-sm font-medium text-gray-300">Open Tickets</p>
                  <p className="text-2xl font-bold text-white">
                    {tickets.filter(t => t.status === 'open').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium text-gray-300">Pending</p>
                  <p className="text-2xl font-bold text-white">
                    {tickets.filter(t => t.status === 'pending').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-gray-300">Resolved Today</p>
                  <p className="text-2xl font-bold text-white">
                    {tickets.filter(t => t.status === 'resolved' && 
                      t.resolvedAt && 
                      new Date(t.resolvedAt).toDateString() === new Date().toDateString()
                    ).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-sm font-medium text-gray-300">Total Tickets</p>
                  <p className="text-2xl font-bold text-white">{tickets.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tickets List */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <MessageCircle className="w-5 h-5" />
                Support Tickets
              </CardTitle>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Priority</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-96">
              {loadingTickets ? (
                <div className="p-4 text-center text-gray-500">Loading tickets...</div>
              ) : tickets.length === 0 ? (
                <div className="p-4 text-center text-gray-500">No tickets found</div>
              ) : (
                <div className="space-y-2 p-4">
                  {tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedTicket?.id === ticket.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm text-gray-900 dark:text-white truncate">
                          #{ticket.id} {ticket.subject}
                        </h4>
                        <div className="flex items-center gap-2">
                          <Badge className={`text-xs ${getPriorityColor(ticket.priority)}`}>
                            {ticket.priority}
                          </Badge>
                          <Badge variant="outline" className={`text-xs ${getStatusColor(ticket.status)}`}>
                            {ticket.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{ticket.guestName || 'Anonymous'}</span>
                        <span>{format(new Date(ticket.createdAt), 'MMM d, HH:mm')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Ticket Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Ticket Details</span>
              {selectedTicket && (
                <div className="flex items-center gap-2">
                  <select
                    value={selectedTicket.status}
                    onChange={(e) => handleStatusChange(selectedTicket.id, e.target.value)}
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                  >
                    <option value="open">Open</option>
                    <option value="pending">Pending</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!selectedTicket ? (
              <div className="text-center text-gray-500 py-8">
                <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a ticket to view details</p>
              </div>
            ) : (
              <>
                {/* Ticket Info */}
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg space-y-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    #{selectedTicket.id}: {selectedTicket.subject}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedTicket.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>From: {selectedTicket.guestName || 'Anonymous'}</span>
                    <span>Category: {selectedTicket.category}</span>
                    <span>Created: {format(new Date(selectedTicket.createdAt), 'MMM d, yyyy HH:mm')}</span>
                  </div>
                </div>

                {/* Messages */}
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">Conversation</h4>
                  <ScrollArea className="h-48 border rounded-lg p-3 space-y-3">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-2 ${
                          message.senderType === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[80%] p-2 rounded-lg text-sm ${
                            message.senderType === 'user'
                              ? 'bg-blue-600 text-white'
                              : message.isInternal
                              ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-xs">
                              {message.senderName}
                              {message.isInternal && ' (Internal)'}
                            </span>
                            <span className="text-xs opacity-75">
                              {format(new Date(message.sentAt), 'HH:mm')}
                            </span>
                          </div>
                          <p>{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </ScrollArea>
                </div>

                {/* Reply Section */}
                <Tabs defaultValue="reply" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="reply">Reply to Customer</TabsTrigger>
                    <TabsTrigger value="internal">Internal Note</TabsTrigger>
                  </TabsList>
                  <TabsContent value="reply" className="space-y-2">
                    <Textarea
                      placeholder="Type your reply..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      rows={3}
                    />
                    <Button
                      onClick={() => handleSendMessage(false)}
                      disabled={!newMessage.trim() || sendMessageMutation.isPending}
                      className="w-full"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Reply
                    </Button>
                  </TabsContent>
                  <TabsContent value="internal" className="space-y-2">
                    <Textarea
                      placeholder="Add internal note..."
                      value={internalNote}
                      onChange={(e) => setInternalNote(e.target.value)}
                      rows={3}
                    />
                    <Button
                      onClick={() => handleSendMessage(true)}
                      disabled={!internalNote.trim() || sendMessageMutation.isPending}
                      variant="outline"
                      className="w-full"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Add Internal Note
                    </Button>
                  </TabsContent>
                </Tabs>
              </>
            )}
          </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}