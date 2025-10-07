//src/resolvers/index.ts
import { GraphQLScalarType, Kind } from 'graphql';
import { mockData } from '../data/mockData';
import { certificateResolvers } from './certificatesResolvers';


// Date scalar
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

export const resolvers = {
  Date: dateScalar,

  Query: {
    // Analytics
    analytics: () => mockData.analytics,
    metrics: (_: unknown, { period }: { period: string }) => {
      const filtered = mockData.metrics.filter(m => m.period === period);
      return filtered.length === 0 ? mockData.metrics : filtered;
    },
    chartData: (_: unknown, { chartType }: { chartType: string }) => {
      const key = chartType.toLowerCase();
      const data = mockData.chartData[key as keyof typeof mockData.chartData];
      if (!data) throw new Error(`Chart type ${chartType} not found`);
      return { ...data, type: chartType };
    },
    recentActivity: (_: unknown, { limit = 10 }: { limit?: number }) => {
      return mockData.activities.slice(0, Math.min(limit, 100));
    },
    notifications: (_: unknown, { unreadOnly }: { unreadOnly?: boolean }) => {
      return unreadOnly ? mockData.notifications.filter(n => !n.read) : mockData.notifications;
    },
    userStats: () => mockData.userStats,

    // Certificates - IMPORTANTE: Spread do objeto
    ...certificateResolvers.Query,
  },

  Mutation: {
    markNotificationAsRead: (_: unknown, { id }: { id: string }) => {
      const notification = mockData.notifications.find(n => n.id === id);
      if (!notification) throw new Error(`Notification ${id} not found`);
      notification.read = true;
      return notification;
    },
    markAllNotificationsAsRead: () => {
      mockData.notifications.forEach(n => { n.read = true; });
      return true;
    },
  },
};