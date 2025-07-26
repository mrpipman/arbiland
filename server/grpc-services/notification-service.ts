import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { NotificationServiceHandlers } from '../types/notification-grpc-types';
import path from 'path';

// Load proto definition
const PROTO_PATH = path.join(process.cwd(), 'proto', 'notification.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const proto = grpc.loadPackageDefinition(packageDefinition) as any;

// Mock notification history for demonstration
const notificationHistory: any[] = [];
const userPreferences: Map<number, any> = new Map();

// gRPC Notification Service implementation
const notificationServiceImpl: NotificationServiceHandlers = {
  SendNotification: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC Notification Service] SendNotification request:', {
        userId: request.user_id,
        type: request.type,
        title: request.title,
        channels: request.channels
      });

      // Simulate channel delivery
      const channelResults = request.channels.map(channel => {
        const isSuccess = Math.random() > 0.1; // 90% success rate
        const responseTime = Math.floor(Math.random() * 500) + 100;
        
        return {
          channel: channel,
          success: isSuccess,
          message: isSuccess ? 'Delivered successfully' : 'Delivery failed',
          external_id: isSuccess ? `ext_${Date.now()}_${channel}` : '',
          response_time_ms: responseTime
        };
      });

      const allSuccessful = channelResults.every(result => result.success);
      const notificationId = `notif_${Date.now()}_${request.user_id}`;

      // Store in history
      const historyItem = {
        id: notificationId,
        user_id: request.user_id,
        type: request.type,
        title: request.title,
        message: request.message,
        channels: request.channels,
        priority: request.priority || 'NORMAL',
        status: allSuccessful ? 'DELIVERED' : 'FAILED',
        created_at: Date.now(),
        sent_at: Date.now(),
        delivered_at: allSuccessful ? Date.now() : 0,
        read_at: 0,
        delivery_results: channelResults
      };
      
      notificationHistory.push(historyItem);

      const response = {
        notification_id: notificationId,
        success: allSuccessful,
        message: allSuccessful ? 'Notification sent successfully' : 'Some channels failed',
        channel_results: channelResults,
        timestamp: Date.now()
      };

      console.log('[gRPC Notification Service] Notification processed:', {
        id: notificationId,
        success: allSuccessful,
        channels: channelResults.length
      });

      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] SendNotification error:', error);
      callback(error, null);
    }
  },

  SendBulkNotifications: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC Notification Service] SendBulkNotifications request:', {
        count: request.notifications.length,
        batchSize: request.batch_size,
        failFast: request.fail_fast
      });

      const results: any[] = [];
      const failedIds: string[] = [];
      let totalSent = 0;
      let totalFailed = 0;

      // Process each notification
      for (const notification of request.notifications) {
        const channelResults = notification.channels.map(channel => ({
          channel: channel,
          success: Math.random() > 0.15, // 85% success rate for bulk
          message: Math.random() > 0.15 ? 'Delivered' : 'Failed',
          external_id: `bulk_${Date.now()}_${channel}`,
          response_time_ms: Math.floor(Math.random() * 300) + 50
        }));

        const success = channelResults.every(r => r.success);
        const notificationId = `bulk_${Date.now()}_${notification.user_id}`;

        const result = {
          notification_id: notificationId,
          success: success,
          message: success ? 'Sent' : 'Failed',
          channel_results: channelResults,
          timestamp: Date.now()
        };

        results.push(result);

        if (success) {
          totalSent++;
        } else {
          totalFailed++;
          failedIds.push(notificationId);
          
          if (request.fail_fast) {
            break;
          }
        }
      }

      const response = {
        total_sent: totalSent,
        total_failed: totalFailed,
        results: results,
        failed_notification_ids: failedIds
      };

      console.log('[gRPC Notification Service] Bulk processing complete:', {
        sent: totalSent,
        failed: totalFailed
      });

      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] SendBulkNotifications error:', error);
      callback(error, null);
    }
  },

  GetUserPreferences: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC Notification Service] GetUserPreferences for user:', request.user_id);

      const preferences = userPreferences.get(request.user_id) || {
        user_id: request.user_id,
        channel_preferences: [
          {
            channel: 'EMAIL',
            enabled: true,
            notification_types: ['SUREBET', 'SYSTEM'],
            channel_settings: {
              'format': 'html',
              'frequency': 'immediate'
            }
          },
          {
            channel: 'PUSH',
            enabled: true,
            notification_types: ['SUREBET'],
            channel_settings: {
              'sound': 'default',
              'vibration': 'true'
            }
          }
        ],
        min_profit_threshold: 2.0,
        quiet_hours: {
          enabled: true,
          start_time: '22:00',
          end_time: '08:00',
          emergency_contacts: []
        },
        muted_sports: [],
        muted_bookmakers: [],
        digest_enabled: true,
        digest_frequency: 'DAILY',
        timezone: 'UTC',
        smart_filtering_enabled: true
      };

      const response = {
        preferences: preferences,
        found: true
      };

      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] GetUserPreferences error:', error);
      callback(error, null);
    }
  },

  UpdatePreferences: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC Notification Service] UpdatePreferences for user:', request.preferences.user_id);

      // Store updated preferences
      userPreferences.set(request.preferences.user_id, request.preferences);

      const response = {
        success: true,
        message: 'Preferences updated successfully',
        updated_preferences: request.preferences
      };

      console.log('[gRPC Notification Service] Preferences updated for user:', request.preferences.user_id);
      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] UpdatePreferences error:', error);
      callback(error, null);
    }
  },

  GetNotificationHistory: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC Notification Service] GetNotificationHistory for user:', request.user_id);

      // Filter by user if specified
      let filteredHistory = request.user_id ? 
        notificationHistory.filter(item => item.user_id === request.user_id) :
        notificationHistory;

      // Apply other filters
      if (request.channels && request.channels.length > 0) {
        filteredHistory = filteredHistory.filter(item => 
          item.channels.some((channel: string) => request.channels.includes(channel))
        );
      }

      if (request.type) {
        filteredHistory = filteredHistory.filter(item => item.type === request.type);
      }

      if (request.start_time) {
        filteredHistory = filteredHistory.filter(item => item.created_at >= request.start_time);
      }

      if (request.end_time) {
        filteredHistory = filteredHistory.filter(item => item.created_at <= request.end_time);
      }

      // Apply pagination
      const limit = request.limit || 50;
      const offset = request.offset || 0;
      const paginatedResults = filteredHistory.slice(offset, offset + limit);

      const response = {
        items: paginatedResults,
        total_count: filteredHistory.length,
        has_more: offset + limit < filteredHistory.length
      };

      console.log('[gRPC Notification Service] Returning', paginatedResults.length, 'history items');
      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] GetNotificationHistory error:', error);
      callback(error, null);
    }
  },

  GetAnalytics: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC Notification Service] GetAnalytics request:', {
        userId: request.user_id,
        startTime: request.start_time,
        endTime: request.end_time
      });

      // Filter history for analytics
      let analyticsData = notificationHistory;
      
      if (request.user_id) {
        analyticsData = analyticsData.filter(item => item.user_id === request.user_id);
      }

      if (request.start_time) {
        analyticsData = analyticsData.filter(item => item.created_at >= request.start_time);
      }

      if (request.end_time) {
        analyticsData = analyticsData.filter(item => item.created_at <= request.end_time);
      }

      // Calculate metrics
      const totalSent = analyticsData.length;
      const totalDelivered = analyticsData.filter(item => item.status === 'DELIVERED').length;
      const totalRead = analyticsData.filter(item => item.read_at > 0).length;
      const totalFailed = analyticsData.filter(item => item.status === 'FAILED').length;

      const deliveryRate = totalSent > 0 ? (totalDelivered / totalSent) * 100 : 0;
      const readRate = totalDelivered > 0 ? (totalRead / totalDelivered) * 100 : 0;

      // Channel analytics
      const channelAnalytics = ['EMAIL', 'SMS', 'PUSH', 'TELEGRAM', 'WHATSAPP'].map(channel => {
        const channelData = analyticsData.filter(item => item.channels.includes(channel));
        const channelDelivered = channelData.filter(item => item.status === 'DELIVERED').length;
        const channelFailed = channelData.filter(item => item.status === 'FAILED').length;
        
        return {
          channel: channel,
          sent: channelData.length,
          delivered: channelDelivered,
          failed: channelFailed,
          delivery_rate: channelData.length > 0 ? (channelDelivered / channelData.length) * 100 : 0,
          average_response_time_ms: 250 + Math.random() * 200 // Simulated
        };
      });

      // Time series data (simplified)
      const timeSeriesPoints = [];
      const now = Date.now();
      for (let i = 6; i >= 0; i--) {
        const dayStart = now - (i * 24 * 60 * 60 * 1000);
        const dayData = analyticsData.filter(item => 
          item.created_at >= dayStart && item.created_at < dayStart + (24 * 60 * 60 * 1000)
        );
        
        timeSeriesPoints.push({
          timestamp: dayStart,
          sent: dayData.length,
          delivered: dayData.filter(item => item.status === 'DELIVERED').length,
          read: dayData.filter(item => item.read_at > 0).length,
          failed: dayData.filter(item => item.status === 'FAILED').length
        });
      }

      const response = {
        analytics: {
          total_sent: totalSent,
          total_delivered: totalDelivered,
          total_read: totalRead,
          total_failed: totalFailed,
          delivery_rate: deliveryRate,
          read_rate: readRate,
          average_delivery_time_ms: 320,
          channel_analytics: channelAnalytics,
          time_series: timeSeriesPoints
        }
      };

      console.log('[gRPC Notification Service] Analytics generated:', {
        totalSent,
        deliveryRate: deliveryRate.toFixed(2) + '%'
      });

      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] GetAnalytics error:', error);
      callback(error, null);
    }
  },

  TestNotification: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC Notification Service] TestNotification:', {
        userId: request.user_id,
        channel: request.channel,
        message: request.test_message
      });

      // Simulate test delivery
      const isSuccess = Math.random() > 0.05; // 95% success rate for tests
      const responseTime = Math.floor(Math.random() * 200) + 50;

      const result = {
        channel: request.channel,
        success: isSuccess,
        message: isSuccess ? 'Test notification sent successfully' : 'Test failed',
        external_id: isSuccess ? `test_${Date.now()}` : '',
        response_time_ms: responseTime
      };

      const response = {
        success: isSuccess,
        message: isSuccess ? 'Test notification delivered' : 'Test notification failed',
        result: result
      };

      console.log('[gRPC Notification Service] Test notification result:', {
        success: isSuccess,
        channel: request.channel,
        responseTime
      });

      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] TestNotification error:', error);
      callback(error, null);
    }
  },

  HealthCheck: (call, callback) => {
    try {
      console.log('[gRPC Notification Service] HealthCheck requested');

      const response = {
        status: 'SERVING',
        message: 'Notification service is healthy',
        timestamp: Date.now(),
        dependencies: [
          {
            name: 'sendgrid',
            status: 'SERVING',
            response_time_ms: 120,
            version: '1.0.0'
          },
          {
            name: 'twilio',
            status: 'SERVING',
            response_time_ms: 180,
            version: '1.0.0'
          },
          {
            name: 'onesignal',
            status: 'SERVING',
            response_time_ms: 95,
            version: '1.0.0'
          },
          {
            name: 'telegram',
            status: 'DEGRADED',
            response_time_ms: 650,
            version: '1.0.0'
          }
        ]
      };

      callback(null, response);
    } catch (error) {
      console.error('[gRPC Notification Service] HealthCheck error:', error);
      callback(error, null);
    }
  }
};

// Create and start gRPC notification server
export function createNotificationGrpcServer(port: number = 50052): grpc.Server {
  const server = new grpc.Server();
  
  server.addService(proto.notification.NotificationService.service, notificationServiceImpl);
  
  const serverCredentials = grpc.ServerCredentials.createInsecure();
  
  server.bindAsync(`0.0.0.0:${port}`, serverCredentials, (error, port) => {
    if (error) {
      console.error('[gRPC Notification Service] Failed to start server:', error);
      return;
    }
    
    console.log(`[gRPC Notification Service] Server running on port ${port}`);
    server.start();
  });
  
  return server;
}

// Export for testing
export { notificationServiceImpl };