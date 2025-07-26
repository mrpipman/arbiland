import { db } from "./db";
import { auditLogs, type InsertAuditLog } from "@shared/schema";
import type { Request } from "express";

interface AuditLogInput {
  userId?: number | string;
  action: string;
  resource?: string;
  details?: any;
  success?: boolean;
  errorMessage?: string;
  req?: Request;
}

export async function logAuditEvent(input: AuditLogInput): Promise<void> {
  try {
    const auditData: InsertAuditLog = {
      userId: input.userId ? Number(input.userId) : undefined,
      action: input.action,
      resource: input.resource,
      details: input.details ? JSON.stringify(input.details) : undefined,
      success: input.success ?? true,
      errorMessage: input.errorMessage,
      ipAddress: input.req ? getClientIP(input.req) : undefined,
      userAgent: input.req?.get('User-Agent'),
    };

    await db.insert(auditLogs).values(auditData);
    
    console.log(`[AUDIT] ${input.action} - User: ${input.userId || 'anonymous'} - Success: ${input.success ?? true}`);
  } catch (error) {
    console.error('[AUDIT ERROR] Failed to log audit event:', error);
    // Non bloccare l'operazione principale se il logging fallisce
  }
}

function getClientIP(req: Request): string {
  return (
    req.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.get('x-real-ip') ||
    req.get('cf-connecting-ip') ||
    req.connection.remoteAddress ||
    req.socket.remoteAddress ||
    'unknown'
  );
}

// Helper functions for common audit events
export const auditEvents = {
  AUTH_LOGIN: (userId: number | string, req: Request, success: boolean = true, errorMessage?: string) =>
    logAuditEvent({
      userId,
      action: 'AUTH_LOGIN',
      resource: 'authentication',
      success,
      errorMessage,
      req,
    }),

  AUTH_LOGOUT: (userId: number | string, req: Request) =>
    logAuditEvent({
      userId,
      action: 'AUTH_LOGOUT',
      resource: 'authentication',
      req,
    }),

  AUTH_SIGNUP: (userId: number | string, req: Request, success: boolean = true, errorMessage?: string) =>
    logAuditEvent({
      userId,
      action: 'AUTH_SIGNUP',
      resource: 'authentication',
      success,
      errorMessage,
      req,
    }),

  PLACE_BET: (userId: number | string, req: Request, betDetails: any, success: boolean = true, errorMessage?: string) =>
    logAuditEvent({
      userId,
      action: 'PLACE_BET',
      resource: 'betting',
      details: betDetails,
      success,
      errorMessage,
      req,
    }),

  TOKEN_MINT: (userId: number | string, req: Request, mintDetails: any, success: boolean = true, errorMessage?: string) =>
    logAuditEvent({
      userId,
      action: 'TOKEN_MINT',
      resource: 'blockchain',
      details: mintDetails,
      success,
      errorMessage,
      req,
    }),

  SENSITIVE_DATA_ACCESS: (userId: number | string, req: Request, resource: string, details?: any) =>
    logAuditEvent({
      userId,
      action: 'SENSITIVE_DATA_ACCESS',
      resource,
      details,
      req,
    }),

  ADMIN_ACTION: (userId: number | string, req: Request, adminAction: string, details?: any, success: boolean = true) =>
    logAuditEvent({
      userId,
      action: 'ADMIN_ACTION',
      resource: adminAction,
      details,
      success,
      req,
    }),
};