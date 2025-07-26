import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2, 
  Maximize2, 
  User, 
  Headphones,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";
import { useAuth } from "@/lib/auth";
import { useSocket } from "@/hooks/use-socket";
import { apiRequest } from "@/lib/queryClient";

interface SupportMessage {
  id: number;
  ticketId: number;
  senderId: number | null;
  senderName: string;
  senderType: "user" | "agent" | "system";
  message: string;
  messageType: "text" | "image" | "file" | "system_note";
  metadata: any;
  isInternal: boolean;
  sentAt: string;
}

interface ChatSession {
  id: number;
  sessionId: string;
  status: "active" | "ended" | "transferred";
  assignedAgent: number | null;
  waitTime: number | null;
}

interface ChatWidgetProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function ChatWidget({ isOpen: controlledOpen, onToggle }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(controlledOpen || false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentStep, setCurrentStep] = useState<"start" | "chat" | "ticket">("start");
  const [chatSession, setChatSession] = useState<ChatSession | null>(null);
  const [currentTicketId, setCurrentTicketId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [guestInfo, setGuestInfo] = useState({ name: "", email: "" });
  const [ticketForm, setTicketForm] = useState({
    subject: "",
    description: "",
    category: "general"
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const socket = useSocket();

  // Handle external control
  useEffect(() => {
    if (controlledOpen !== undefined) {
      setIsOpen(controlledOpen);
    }
  }, [controlledOpen]);

  const toggleOpen = () => {
    const newOpen = !isOpen;
    setIsOpen(newOpen);
    onToggle?.();
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  // Fetch ticket messages
  const { data: messagesData } = useQuery({
    queryKey: ['/api/support/tickets', currentTicketId, 'messages'],
    queryFn: async () => {
      if (!currentTicketId) return { messages: [] };
      const response = await fetch(`/api/support/tickets/${currentTicketId}/messages`);
      if (!response.ok) throw new Error('Failed to fetch messages');
      return response.json();
    },
    enabled: !!currentTicketId,
    refetchInterval: 2000, // Poll for new messages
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
    refetchInterval: 30000, // Check agent status every 30 seconds
  });

  const onlineAgents = agentData?.online || 0;

  // Create chat session mutation
  const createSessionMutation = useMutation({
    mutationFn: async (sessionData: any) => {
      return apiRequest('/api/support/chat/start', {
        method: 'POST',
        body: JSON.stringify(sessionData)
      });
    },
    onSuccess: (data) => {
      setChatSession(data.session);
      setCurrentStep("chat");
    }
  });

  // Create support ticket mutation
  const createTicketMutation = useMutation({
    mutationFn: async (ticketData: any) => {
      return apiRequest('/api/support/tickets', {
        method: 'POST',
        body: JSON.stringify(ticketData)
      });
    },
    onSuccess: (data) => {
      setCurrentTicketId(data.ticket.id);
      setCurrentStep("chat");
      queryClient.invalidateQueries({ queryKey: ['/api/support/tickets'] });
    }
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: any) => {
      return apiRequest('/api/support/messages', {
        method: 'POST',
        body: JSON.stringify(messageData)
      });
    },
    onSuccess: () => {
      setMessage("");
      queryClient.invalidateQueries({ 
        queryKey: ['/api/support/tickets', currentTicketId, 'messages'] 
      });
    }
  });

  const handleStartChat = () => {
    if (user) {
      // Logged-in user - start chat session directly
      createSessionMutation.mutate({
        userId: user.id,
        userAgent: navigator.userAgent,
        referrerUrl: window.location.href
      });
    } else {
      // Guest user - require basic info
      if (!guestInfo.name || !guestInfo.email) {
        return; // Form validation will show errors
      }
      
      createSessionMutation.mutate({
        guestName: guestInfo.name,
        guestEmail: guestInfo.email,
        userAgent: navigator.userAgent,
        referrerUrl: window.location.href
      });
    }
  };

  const handleCreateTicket = () => {
    if (!ticketForm.subject || !ticketForm.description) {
      return; // Form validation
    }

    createTicketMutation.mutate({
      userId: user?.id || null,
      guestName: user ? user.name : guestInfo.name,
      guestEmail: user ? user.email : guestInfo.email,
      subject: ticketForm.subject,
      description: ticketForm.description,
      category: ticketForm.category,
      source: "web_chat"
    });
  };

  const handleSendMessage = () => {
    if (!message.trim() || !currentTicketId) return;

    sendMessageMutation.mutate({
      ticketId: currentTicketId,
      senderId: user?.id || null,
      senderName: user ? user.name : guestInfo.name,
      senderType: "user",
      message: message.trim(),
      messageType: "text"
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          onClick={toggleOpen}
          size="lg"
          className="h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </Button>
        {onlineAgents > 0 && (
          <Badge className="absolute -top-1 -right-1 bg-green-500 text-white text-xs">
            {onlineAgents}
          </Badge>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Card className={`w-80 shadow-2xl ${isMinimized ? 'h-14' : 'h-96'} transition-all duration-300`}>
        {/* Header */}
        <CardHeader className="p-3 bg-blue-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Headphones className="w-5 h-5" />
              <div>
                <CardTitle className="text-sm">Support Chat</CardTitle>
                <div className="flex items-center gap-1 text-xs opacity-90">
                  {onlineAgents > 0 ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{onlineAgents} agent{onlineAgents > 1 ? 's' : ''} online</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3" />
                      <span>Leave a message</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="h-8 w-8 p-0 text-white hover:bg-white/20"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleOpen}
                className="h-8 w-8 p-0 text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Content */}
        {!isMinimized && (
          <CardContent className="p-0 h-80 flex flex-col">
            {currentStep === "start" && (
              <div className="p-4 space-y-4">
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900">How can we help you?</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Choose an option to get started
                  </p>
                </div>

                {!user && (
                  <div className="space-y-3">
                    <Input
                      placeholder="Your name"
                      value={guestInfo.name}
                      onChange={(e) => setGuestInfo({...guestInfo, name: e.target.value})}
                    />
                    <Input
                      type="email"
                      placeholder="Your email"
                      value={guestInfo.email}
                      onChange={(e) => setGuestInfo({...guestInfo, email: e.target.value})}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Button
                    onClick={handleStartChat}
                    className="w-full"
                    disabled={!user && (!guestInfo.name || !guestInfo.email)}
                  >
                    {onlineAgents > 0 ? 'Start Live Chat' : 'Start Chat Session'}
                  </Button>
                  <Button
                    onClick={() => setCurrentStep("ticket")}
                    variant="outline"
                    className="w-full"
                  >
                    Create Support Ticket
                  </Button>
                </div>
              </div>
            )}

            {currentStep === "ticket" && (
              <div className="p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentStep("start")}
                    className="p-1"
                  >
                    ←
                  </Button>
                  <h3 className="font-semibold text-gray-900">Create Support Ticket</h3>
                </div>

                <div className="space-y-3">
                  <Input
                    placeholder="Subject"
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({...ticketForm, subject: e.target.value})}
                  />
                  <Textarea
                    placeholder="Describe your issue..."
                    value={ticketForm.description}
                    onChange={(e) => setTicketForm({...ticketForm, description: e.target.value})}
                    rows={3}
                  />
                  <select
                    value={ticketForm.category}
                    onChange={(e) => setTicketForm({...ticketForm, category: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="general">General</option>
                    <option value="technical">Technical</option>
                    <option value="billing">Billing</option>
                    <option value="feature_request">Feature Request</option>
                    <option value="bug_report">Bug Report</option>
                  </select>
                </div>

                <Button
                  onClick={handleCreateTicket}
                  className="w-full"
                  disabled={!ticketForm.subject || !ticketForm.description}
                >
                  Create Ticket
                </Button>
              </div>
            )}

            {currentStep === "chat" && (
              <>
                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-3">
                    {messages.length === 0 ? (
                      <div className="text-center text-gray-500 text-sm py-8">
                        <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p>No messages yet. Start the conversation!</p>
                      </div>
                    ) : (
                      messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex gap-2 ${
                            msg.senderType === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          {msg.senderType !== 'user' && (
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="text-xs bg-blue-100 text-blue-600">
                                {msg.senderType === 'agent' ? 'A' : 'S'}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <div
                            className={`max-w-[75%] p-2 rounded-lg text-sm ${
                              msg.senderType === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p>{msg.message}</p>
                            <p className={`text-xs mt-1 ${
                              msg.senderType === 'user' ? 'text-blue-100' : 'text-gray-500'
                            }`}>
                              {format(new Date(msg.sentAt), 'HH:mm')}
                            </p>
                          </div>
                          {msg.senderType === 'user' && (
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="text-xs bg-gray-100">
                                <User className="w-3 h-3" />
                              </AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="p-3 border-t border-gray-200">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSendMessage}
                      size="sm"
                      disabled={!message.trim() || sendMessageMutation.isPending}
                      className="px-3"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                  {onlineAgents === 0 && (
                    <p className="text-xs text-gray-500 mt-1">
                      No agents online. We'll respond as soon as possible.
                    </p>
                  )}
                </div>
              </>
            )}
          </CardContent>
        )}
      </Card>
    </motion.div>
  );
}