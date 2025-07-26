import { Request, Response } from "express";
import { z } from "zod";
import type { 
  SupportTicket, 
  InsertSupportTicket, 
  SupportMessage, 
  InsertSupportMessage,
  ChatSession,
  InsertChatSession 
} from "@shared/schema";

// Mock storage for development - in production this would use database
let supportTickets: (SupportTicket & { id: number })[] = [
  {
    id: 1,
    userId: null,
    guestName: "John Doe",
    guestEmail: "john@example.com",
    subject: "Unable to place bet",
    description: "I'm getting an error when trying to place a bet on the Manchester United match",
    status: "open",
    priority: "medium",
    category: "technical",
    assignedTo: null,
    tags: ["betting", "error"],
    source: "web_chat",
    conversationId: "conv_001",
    lastMessageAt: new Date(),
    resolvedAt: null,
    createdAt: new Date(Date.now() - 3600000), // 1 hour ago
    updatedAt: new Date(Date.now() - 1800000), // 30 minutes ago
  },
  {
    id: 2,
    userId: null,
    guestName: "Sarah Wilson",
    guestEmail: "sarah@example.com",
    subject: "Account verification help",
    description: "I uploaded my documents but my account is still not verified",
    status: "pending",
    priority: "high",
    category: "billing",
    assignedTo: 1,
    tags: ["kyc", "verification"],
    source: "web_chat",
    conversationId: "conv_002",
    lastMessageAt: new Date(Date.now() - 900000), // 15 minutes ago
    resolvedAt: null,
    createdAt: new Date(Date.now() - 7200000), // 2 hours ago
    updatedAt: new Date(Date.now() - 900000),
  }
];

let supportMessages: (SupportMessage & { id: number })[] = [
  {
    id: 1,
    ticketId: 1,
    senderId: null,
    senderName: "John Doe",
    senderType: "user",
    message: "Hi, I'm having trouble placing a bet. The page keeps showing an error.",
    messageType: "text",
    metadata: null,
    isInternal: false,
    sentAt: new Date(Date.now() - 3600000),
  },
  {
    id: 2,
    ticketId: 1,
    senderId: 1,
    senderName: "Support Agent",
    senderType: "agent",
    message: "Hi John! I'm sorry to hear about the issue. Can you tell me which browser you're using?",
    messageType: "text",
    metadata: null,
    isInternal: false,
    sentAt: new Date(Date.now() - 3300000),
  },
  {
    id: 3,
    ticketId: 2,
    senderId: null,
    senderName: "Sarah Wilson",
    senderType: "user",
    message: "I uploaded my documents yesterday but my account still shows as unverified.",
    messageType: "text",
    metadata: null,
    isInternal: false,
    sentAt: new Date(Date.now() - 7200000),
  }
];

let chatSessions: (ChatSession & { id: number })[] = [
  {
    id: 1,
    sessionId: "session_001",
    userId: null,
    guestName: "John Doe",
    guestEmail: "john@example.com",
    status: "active",
    assignedAgent: 1,
    waitTime: 45,
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    ipAddress: "192.168.1.100",
    referrerUrl: "https://example.com/dashboard",
    startedAt: new Date(Date.now() - 3600000),
    endedAt: null,
  }
];

let nextTicketId = 3;
let nextMessageId = 4;
let nextSessionId = 2;

// Support Tickets API
export const getSupportTickets = (req: Request, res: Response) => {
  try {
    const { status, priority, category, assignedTo, limit = 50 } = req.query;
    
    let filteredTickets = [...supportTickets];
    
    if (status) {
      filteredTickets = filteredTickets.filter(ticket => ticket.status === status);
    }
    
    if (priority) {
      filteredTickets = filteredTickets.filter(ticket => ticket.priority === priority);
    }
    
    if (category) {
      filteredTickets = filteredTickets.filter(ticket => ticket.category === category);
    }
    
    if (assignedTo) {
      filteredTickets = filteredTickets.filter(ticket => 
        ticket.assignedTo === parseInt(assignedTo as string)
      );
    }
    
    // Sort by last message time descending
    filteredTickets.sort((a, b) => {
      const bTime = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : new Date(b.createdAt).getTime();
      const aTime = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : new Date(a.createdAt).getTime();
      return bTime - aTime;
    });
    
    filteredTickets = filteredTickets.slice(0, parseInt(limit as string));
    
    res.json({
      success: true,
      tickets: filteredTickets,
      total: filteredTickets.length,
      filters: { status, priority, category, assignedTo, limit }
    });
  } catch (error) {
    console.error("Get support tickets error:", error);
    res.status(500).json({ error: "Failed to fetch support tickets" });
  }
};

export const createSupportTicket = (req: Request, res: Response) => {
  try {
    const ticketData = req.body as InsertSupportTicket;
    
    const newTicket: SupportTicket & { id: number } = {
      id: nextTicketId++,
      userId: ticketData.userId || null,
      guestName: ticketData.guestName || null,
      guestEmail: ticketData.guestEmail || null,
      subject: ticketData.subject,
      description: ticketData.description,
      status: ticketData.status || "open",
      priority: ticketData.priority || "medium",
      category: ticketData.category || "general",
      assignedTo: ticketData.assignedTo || null,
      tags: ticketData.tags || [],
      source: ticketData.source || "web_chat",
      conversationId: `conv_${Date.now()}`,
      lastMessageAt: new Date(),
      resolvedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    supportTickets.push(newTicket);
    
    // Auto-create initial message from ticket description
    const initialMessage: SupportMessage & { id: number } = {
      id: nextMessageId++,
      ticketId: newTicket.id,
      senderId: newTicket.userId,
      senderName: newTicket.guestName || "User",
      senderType: "user",
      message: newTicket.description,
      messageType: "text",
      metadata: null,
      isInternal: false,
      sentAt: new Date(),
    };
    
    supportMessages.push(initialMessage);
    
    // Simulate agent notification (in production, this would trigger real notifications)
    console.log(`[SUPPORT] New ticket #${newTicket.id}: ${newTicket.subject}`);
    
    res.status(201).json({
      success: true,
      ticket: newTicket,
      message: "Support ticket created successfully"
    });
  } catch (error) {
    console.error("Create support ticket error:", error);
    res.status(500).json({ error: "Failed to create support ticket" });
  }
};

export const updateSupportTicket = (req: Request, res: Response) => {
  try {
    const ticketId = parseInt(req.params.id);
    const updateData = req.body;
    
    const ticketIndex = supportTickets.findIndex(ticket => ticket.id === ticketId);
    if (ticketIndex === -1) {
      return res.status(404).json({ error: "Support ticket not found" });
    }
    
    supportTickets[ticketIndex] = {
      ...supportTickets[ticketIndex],
      ...updateData,
      updatedAt: new Date(),
      ...(updateData.status === "resolved" && { resolvedAt: new Date() })
    };
    
    res.json({
      success: true,
      ticket: supportTickets[ticketIndex],
      message: "Support ticket updated successfully"
    });
  } catch (error) {
    console.error("Update support ticket error:", error);
    res.status(500).json({ error: "Failed to update support ticket" });
  }
};

// Support Messages API
export const getTicketMessages = (req: Request, res: Response) => {
  try {
    const ticketId = parseInt(req.params.ticketId);
    const { includeInternal = false } = req.query;
    
    let messages = supportMessages.filter(msg => msg.ticketId === ticketId);
    
    if (!includeInternal) {
      messages = messages.filter(msg => !msg.isInternal);
    }
    
    // Sort by sent time ascending
    messages.sort((a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime());
    
    res.json({
      success: true,
      messages,
      ticketId,
      total: messages.length
    });
  } catch (error) {
    console.error("Get ticket messages error:", error);
    res.status(500).json({ error: "Failed to fetch ticket messages" });
  }
};

export const sendMessage = (req: Request, res: Response) => {
  try {
    const messageData = req.body as InsertSupportMessage;
    
    const newMessage: SupportMessage & { id: number } = {
      id: nextMessageId++,
      ticketId: messageData.ticketId,
      senderId: messageData.senderId || null,
      senderName: messageData.senderName,
      senderType: messageData.senderType,
      message: messageData.message,
      messageType: messageData.messageType || "text",
      metadata: messageData.metadata || null,
      isInternal: messageData.isInternal || false,
      sentAt: new Date(),
    };
    
    supportMessages.push(newMessage);
    
    // Update ticket's last message time
    const ticketIndex = supportTickets.findIndex(ticket => ticket.id === messageData.ticketId);
    if (ticketIndex !== -1) {
      supportTickets[ticketIndex].lastMessageAt = new Date();
      supportTickets[ticketIndex].updatedAt = new Date();
    }
    
    res.status(201).json({
      success: true,
      message: newMessage
    });
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
};

// Chat Sessions API
export const createChatSession = (req: Request, res: Response) => {
  try {
    const sessionData = req.body as InsertChatSession;
    
    const newSession: ChatSession & { id: number } = {
      id: nextSessionId++,
      sessionId: sessionData.sessionId || `session_${Date.now()}`,
      userId: sessionData.userId || null,
      guestName: sessionData.guestName || null,
      guestEmail: sessionData.guestEmail || null,
      status: "active",
      assignedAgent: null, // Will be assigned based on availability
      waitTime: null,
      userAgent: sessionData.userAgent || null,
      ipAddress: sessionData.ipAddress || null,
      referrerUrl: sessionData.referrerUrl || null,
      startedAt: new Date(),
      endedAt: null,
    };
    
    chatSessions.push(newSession);
    
    console.log(`[CHAT] New chat session started: ${newSession.sessionId}`);
    
    res.status(201).json({
      success: true,
      session: newSession,
      message: "Chat session created successfully"
    });
  } catch (error) {
    console.error("Create chat session error:", error);
    res.status(500).json({ error: "Failed to create chat session" });
  }
};

export const endChatSession = (req: Request, res: Response) => {
  try {
    const sessionId = req.params.sessionId;
    
    const sessionIndex = chatSessions.findIndex(session => session.sessionId === sessionId);
    if (sessionIndex === -1) {
      return res.status(404).json({ error: "Chat session not found" });
    }
    
    chatSessions[sessionIndex].status = "ended";
    chatSessions[sessionIndex].endedAt = new Date();
    
    res.json({
      success: true,
      session: chatSessions[sessionIndex],
      message: "Chat session ended successfully"
    });
  } catch (error) {
    console.error("End chat session error:", error);
    res.status(500).json({ error: "Failed to end chat session" });
  }
};

// Agent Status API
export const getAgentStatus = (req: Request, res: Response) => {
  try {
    // Mock agent data
    const agents = [
      {
        id: 1,
        userId: 1,
        name: "Sarah Johnson",
        isActive: true,
        isOnline: true,
        currentTicketCount: 3,
        maxConcurrentTickets: 5,
        specialties: ["technical", "general"],
        lastActiveAt: new Date(),
      },
      {
        id: 2,
        userId: 2,
        name: "Mike Chen",
        isActive: true,
        isOnline: false,
        currentTicketCount: 0,
        maxConcurrentTickets: 5,
        specialties: ["billing", "vip"],
        lastActiveAt: new Date(Date.now() - 1800000), // 30 minutes ago
      }
    ];
    
    res.json({
      success: true,
      agents,
      online: agents.filter(agent => agent.isOnline).length,
      total: agents.length
    });
  } catch (error) {
    console.error("Get agent status error:", error);
    res.status(500).json({ error: "Failed to fetch agent status" });
  }
};