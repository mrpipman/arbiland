import twilio from 'twilio';
import express from 'express';
import { storage } from './storage';
import { sureBets, supportTickets } from '@shared/schema';
import { db } from './db';
import { eq, desc, and, gte } from 'drizzle-orm';

interface VoiceCommand {
  intent: string;
  parameters: Record<string, any>;
  confidence: number;
}

interface VoiceSession {
  callSid: string;
  userId?: number;
  currentFlow: string;
  context: Record<string, any>;
  step: number;
}

class VoiceBotService {
  private twilioClient: twilio.Twilio;
  private sessions: Map<string, VoiceSession> = new Map();
  
  constructor() {
    if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
      console.warn('[VOICE-BOT] Twilio credentials not provided - Voice Bot disabled');
      return;
    }
    
    this.twilioClient = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    
    console.log('[VOICE-BOT] Twilio Voice Bot initialized');
  }

  generateTwiML(text: string, nextAction?: string): string {
    const twiml = new twilio.twiml.VoiceResponse();
    
    // Split long text into chunks for better TTS
    const chunks = this.splitTextForTTS(text);
    
    chunks.forEach(chunk => {
      twiml.say({
        voice: 'alice',
        language: 'en-US'
      }, chunk);
    });
    
    if (nextAction) {
      twiml.gather({
        timeout: 10,
        speechTimeout: 3,
        input: ['speech', 'dtmf'],
        action: nextAction,
        method: 'POST'
      }).say({
        voice: 'alice',
        language: 'en-US'
      }, 'Please speak your response or press a key.');
    } else {
      twiml.hangup();
    }
    
    return twiml.toString();
  }

  private splitTextForTTS(text: string): string[] {
    // Split text into natural chunks for better TTS delivery
    const maxLength = 200;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim());
    const chunks: string[] = [];
    let currentChunk = '';
    
    sentences.forEach(sentence => {
      if (currentChunk.length + sentence.length > maxLength) {
        if (currentChunk) chunks.push(currentChunk.trim());
        currentChunk = sentence;
      } else {
        currentChunk += (currentChunk ? '. ' : '') + sentence;
      }
    });
    
    if (currentChunk) chunks.push(currentChunk.trim());
    return chunks;
  }

  parseVoiceInput(speechResult: string): VoiceCommand {
    const text = speechResult.toLowerCase().trim();
    
    // Intent classification using simple pattern matching
    // In production, this would use NLP services like Dialogflow or AWS Lex
    
    if (text.includes('surebet') || text.includes('arbitrage') || text.includes('opportunity')) {
      return {
        intent: 'get_surebets',
        parameters: this.extractSureBetParameters(text),
        confidence: 0.8
      };
    }
    
    if (text.includes('place bet') || text.includes('bet on') || text.includes('wager')) {
      return {
        intent: 'place_bet',
        parameters: this.extractBetParameters(text),
        confidence: 0.7
      };
    }
    
    if (text.includes('support') || text.includes('help') || text.includes('problem')) {
      return {
        intent: 'create_support_ticket',
        parameters: this.extractSupportParameters(text),
        confidence: 0.9
      };
    }
    
    if (text.includes('balance') || text.includes('account') || text.includes('money')) {
      return {
        intent: 'get_account_status',
        parameters: {},
        confidence: 0.8
      };
    }
    
    if (text.includes('hello') || text.includes('hi') || text.includes('start')) {
      return {
        intent: 'greeting',
        parameters: {},
        confidence: 0.9
      };
    }
    
    return {
      intent: 'unknown',
      parameters: {},
      confidence: 0.1
    };
  }

  private extractSureBetParameters(text: string): Record<string, any> {
    const params: Record<string, any> = {};
    
    // Extract sport
    const sports = ['football', 'basketball', 'tennis', 'hockey', 'baseball'];
    for (const sport of sports) {
      if (text.includes(sport)) {
        params.sport = sport;
        break;
      }
    }
    
    // Extract minimum profit
    const profitMatch = text.match(/(\d+(?:\.\d+)?)(?:\s*percent|\s*%)/);
    if (profitMatch) {
      params.minProfit = parseFloat(profitMatch[1]);
    }
    
    // Extract limit
    const limitMatch = text.match(/(?:top|first|limit)\s+(\d+)/);
    if (limitMatch) {
      params.limit = parseInt(limitMatch[1]);
    } else {
      params.limit = 5; // Default limit
    }
    
    return params;
  }

  private extractBetParameters(text: string): Record<string, any> {
    const params: Record<string, any> = {};
    
    // Extract amount
    const amountMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:dollar|buck|pound)/);
    if (amountMatch) {
      params.amount = parseFloat(amountMatch[1]);
    }
    
    // Extract team/selection
    const teamMatch = text.match(/(?:on|for)\s+([a-zA-Z\s]+?)(?:\s+(?:to win|against))/);
    if (teamMatch) {
      params.selection = teamMatch[1].trim();
    }
    
    return params;
  }

  private extractSupportParameters(text: string): Record<string, any> {
    const params: Record<string, any> = {};
    
    // Categorize support request
    if (text.includes('payment') || text.includes('deposit') || text.includes('withdraw')) {
      params.category = 'payment';
    } else if (text.includes('bet') || text.includes('odds') || text.includes('stake')) {
      params.category = 'betting';
    } else if (text.includes('account') || text.includes('login') || text.includes('password')) {
      params.category = 'account';
    } else {
      params.category = 'general';
    }
    
    params.description = text;
    return params;
  }

  async handleVoiceCall(callSid: string, from: string): Promise<string> {
    // Initialize new session
    const session: VoiceSession = {
      callSid,
      currentFlow: 'greeting',
      context: { from },
      step: 0
    };
    
    this.sessions.set(callSid, session);
    
    const greeting = `Hello! Welcome to TaskFlow Voice Assistant. 
                     I can help you with SureBets, placing bets, account information, or support.
                     What would you like to do today?`;
    
    return this.generateTwiML(greeting, '/api/voice/input');
  }

  async handleVoiceInput(callSid: string, speechResult: string, digits?: string): Promise<string> {
    const session = this.sessions.get(callSid);
    if (!session) {
      return this.generateTwiML('Session expired. Please call again.');
    }
    
    const input = speechResult || this.mapDigitsToCommand(digits || '');
    const command = this.parseVoiceInput(input);
    
    if (command.confidence < 0.5) {
      return this.generateTwiML(
        'I didn\'t understand that. Please try again with commands like "get surebets", "place bet", or "help".',
        '/api/voice/input'
      );
    }
    
    session.context.lastCommand = command;
    
    switch (command.intent) {
      case 'get_surebets':
        return await this.handleSureBetRequest(session, command.parameters);
      
      case 'place_bet':
        return await this.handleBetPlacement(session, command.parameters);
      
      case 'create_support_ticket':
        return await this.handleSupportRequest(session, command.parameters);
      
      case 'get_account_status':
        return await this.handleAccountStatus(session);
      
      case 'greeting':
        return this.handleGreeting(session);
      
      default:
        return this.generateTwiML(
          'I can help you with SureBets, placing bets, account status, or support. What would you like to do?',
          '/api/voice/input'
        );
    }
  }

  private mapDigitsToCommand(digits: string): string {
    const digitMap: Record<string, string> = {
      '1': 'get surebets',
      '2': 'place bet',
      '3': 'account status',
      '4': 'support help',
      '0': 'help'
    };
    
    return digitMap[digits] || '';
  }

  private async handleSureBetRequest(session: VoiceSession, params: Record<string, any>): Promise<string> {
    try {
      // Fetch SureBets from database
      let query = db.select().from(sureBets);
      
      if (params.sport) {
        query = query.where(eq(sureBets.sport, params.sport));
      }
      
      const results = await query
        .orderBy(desc(sureBets.profitMargin))
        .limit(params.limit || 5);
      
      if (results.length === 0) {
        return this.generateTwiML(
          `No SureBets found${params.sport ? ` for ${params.sport}` : ''}. 
           Would you like me to check a different sport or help with something else?`,
          '/api/voice/input'
        );
      }
      
      let response = `I found ${results.length} SureBet opportunit${results.length === 1 ? 'y' : 'ies'}.`;
      
      results.forEach((surebet, index) => {
        response += ` ${index + 1}: ${surebet.event} with ${surebet.profitMargin.toFixed(2)}% profit margin.`;
      });
      
      response += ' Would you like details on any specific opportunity, or can I help with something else?';
      
      return this.generateTwiML(response, '/api/voice/input');
      
    } catch (error) {
      console.error('[VOICE-BOT] SureBet request error:', error);
      return this.generateTwiML(
        'Sorry, I encountered an error fetching SureBets. Please try again or contact support.',
        '/api/voice/input'
      );
    }
  }

  private async handleBetPlacement(session: VoiceSession, params: Record<string, any>): Promise<string> {
    if (!params.amount || !params.selection) {
      return this.generateTwiML(
        'To place a bet, please specify the amount and selection. For example: "Place a 50 dollar bet on Manchester United to win".',
        '/api/voice/input'
      );
    }
    
    // In a real implementation, this would integrate with betting APIs
    const response = `I understand you want to place a ${params.amount} dollar bet on ${params.selection}. 
                     For security reasons, bet placement requires confirmation through the web interface. 
                     I've prepared the bet slip for you. Please complete the transaction on your TaskFlow dashboard.
                     Is there anything else I can help you with?`;
    
    return this.generateTwiML(response, '/api/voice/input');
  }

  private async handleSupportRequest(session: VoiceSession, params: Record<string, any>): Promise<string> {
    try {
      // Create support ticket
      const ticket = await db.insert(supportTickets).values({
        userId: session.userId || null,
        subject: `Voice Bot Request - ${params.category}`,
        description: params.description,
        category: params.category,
        priority: 'medium',
        status: 'open',
        source: 'voice_call',
        metadata: {
          callSid: session.callSid,
          phoneNumber: session.context.from
        }
      }).returning();
      
      const response = `I've created support ticket number ${ticket[0].id} for your ${params.category} inquiry. 
                       Our support team will review your request and contact you within 24 hours. 
                       Is there anything else I can help you with today?`;
      
      return this.generateTwiML(response, '/api/voice/input');
      
    } catch (error) {
      console.error('[VOICE-BOT] Support ticket creation error:', error);
      return this.generateTwiML(
        'Sorry, I encountered an error creating your support ticket. Please try calling our support line directly.',
        '/api/voice/input'
      );
    }
  }

  private async handleAccountStatus(session: VoiceSession): Promise<string> {
    // Mock account data - in real implementation, fetch from user account
    const mockBalance = Math.random() * 1000 + 100;
    const mockPendingBets = Math.floor(Math.random() * 5);
    
    const response = `Your account balance is ${mockBalance.toFixed(2)} dollars. 
                     You have ${mockPendingBets} pending bet${mockPendingBets === 1 ? '' : 's'}. 
                     For detailed transaction history, please check your TaskFlow dashboard. 
                     Is there anything else I can help you with?`;
    
    return this.generateTwiML(response, '/api/voice/input');
  }

  private handleGreeting(session: VoiceSession): string {
    const options = `Here are your options:
                    Say "get surebets" or press 1 for arbitrage opportunities.
                    Say "place bet" or press 2 for bet placement assistance.
                    Say "account status" or press 3 for account information.
                    Say "support" or press 4 for help.
                    What would you like to do?`;
    
    return this.generateTwiML(options, '/api/voice/input');
  }

  async handleCallEnd(callSid: string): Promise<void> {
    // Clean up session
    const session = this.sessions.get(callSid);
    if (session) {
      console.log(`[VOICE-BOT] Call ended for session ${callSid}`);
      this.sessions.delete(callSid);
    }
  }

  // WhatsApp Voice Message Integration
  async handleWhatsAppVoice(from: string, mediaUrl: string): Promise<string> {
    try {
      // Download and process voice message
      // In real implementation, use speech-to-text service
      const mockTranscription = 'get me the latest surebets for football';
      
      const command = this.parseVoiceInput(mockTranscription);
      
      if (command.intent === 'get_surebets') {
        const results = await db.select()
          .from(sureBets)
          .where(eq(sureBets.sport, 'football'))
          .orderBy(desc(sureBets.profitMargin))
          .limit(3);
        
        if (results.length === 0) {
          return 'No football SureBets available at the moment. Try checking other sports!';
        }
        
        let response = `Found ${results.length} football SureBets:\n\n`;
        results.forEach((bet, index) => {
          response += `${index + 1}. ${bet.event}\n`;
          response += `Profit: ${bet.profitMargin.toFixed(2)}%\n`;
          response += `Stakes: $${bet.totalStake}\n\n`;
        });
        
        return response;
      }
      
      return 'I can help with SureBets, betting, account status, or support. Send a voice message with your request!';
      
    } catch (error) {
      console.error('[VOICE-BOT] WhatsApp voice processing error:', error);
      return 'Sorry, I couldn\'t process your voice message. Please try again or send a text message.';
    }
  }

  getSessionStats(): Record<string, any> {
    return {
      activeSessions: this.sessions.size,
      sessions: Array.from(this.sessions.values()).map(session => ({
        callSid: session.callSid,
        currentFlow: session.currentFlow,
        step: session.step,
        duration: Date.now() - (session.context.startTime || Date.now())
      }))
    };
  }
}

export const voiceBotService = new VoiceBotService();