//src/resolvers/index.ts
import { GraphQLScalarType, Kind } from 'graphql';
import { mockData } from '../data/mockData';
import { certificateResolvers } from './certificatesResolvers';


// ==================== SCALAR DATE ====================
const dateScalar = new GraphQLScalarType({
  name: 'Date',
  description: 'Date custom scalar type',
  
  serialize(value: unknown) {
    if (value instanceof Date) {
      return value.toISOString();
    }
    throw Error('GraphQL Date Scalar serializer expected a `Date` object');
  },
  
  parseValue(value: unknown) {
    if (typeof value === 'string') {
      return new Date(value);
    }
    throw new Error('GraphQL Date Scalar parser expected a `string`');
  },
  
  parseLiteral(ast) {
    if (ast.kind === Kind.STRING) {
      return new Date(ast.value);
    }
    return null;
  },
});

// ==================== RESOLVERS ====================
export const resolvers = {
  Date: dateScalar,

  Query: {
    // ==================== ANALYTICS QUERIES ====================
    analytics: () => mockData.analytics,

    metrics: (_: unknown, { period }: { period: string }) => {
      const filteredMetrics = mockData.metrics.filter(
        metric => metric.period === period
      );
      return filteredMetrics.length === 0 ? mockData.metrics : filteredMetrics;
    },

    chartData: (
      _: unknown, 
      { chartType, period }: { chartType: string; period: string }
    ) => {
      const chartKey = chartType.toLowerCase();
      const data = mockData.chartData[chartKey as keyof typeof mockData.chartData];
      
      if (!data) {
        throw new Error(`Chart type ${chartType} not found`);
      }
      
      return {
        ...data,
        type: chartType,
      };
    },

    recentActivity: (_: unknown, { limit = 10 }: { limit?: number }) => {
      const validLimit = Math.min(Math.max(limit, 1), 100);
      return mockData.activities.slice(0, validLimit);
    },

    notifications: (
      _: unknown, 
      { unreadOnly }: { unreadOnly?: boolean }
    ) => {
      if (unreadOnly) {
        return mockData.notifications.filter(n => !n.read);
      }
      return mockData.notifications;
    },

    userStats: () => mockData.userStats,

    // ==================== CERTIFICATE QUERIES ====================
    ...certificateResolvers.Query,
  },

  Mutation: {
    markNotificationAsRead: (_: unknown, { id }: { id: string }) => {
      const notification = mockData.notifications.find(n => n.id === id);
      
      if (!notification) {
        throw new Error(`Notification with id ${id} not found`);
      }
      
      notification.read = true;
      console.log(`✅ Notification ${id} marked as read`);
      
      return notification;
    },

    markAllNotificationsAsRead: () => {
      mockData.notifications.forEach(notification => {
        notification.read = true;
      });
      console.log(`✅ All notifications marked as read`);
      return true;
    },
  },

  Subscription: {
    // Para implementar depois com WebSocket
  },
};