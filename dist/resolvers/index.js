"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
//src/resolvers/index.ts
const graphql_1 = require("graphql");
const mockData_1 = require("../data/mockData");
const certificatesResolvers_1 = require("./certificatesResolvers");
// Date scalar
const dateScalar = new graphql_1.GraphQLScalarType({
    name: 'Date',
    description: 'Date custom scalar type',
    serialize(value) {
        if (value instanceof Date) {
            return value.toISOString();
        }
        throw Error('GraphQL Date Scalar serializer expected a `Date` object');
    },
    parseValue(value) {
        if (typeof value === 'string') {
            return new Date(value);
        }
        throw new Error('GraphQL Date Scalar parser expected a `string`');
    },
    parseLiteral(ast) {
        if (ast.kind === graphql_1.Kind.STRING) {
            return new Date(ast.value);
        }
        return null;
    },
});
exports.resolvers = {
    Date: dateScalar,
    Query: {
        // Analytics
        analytics: () => mockData_1.mockData.analytics,
        metrics: (_, { period }) => {
            const filtered = mockData_1.mockData.metrics.filter(m => m.period === period);
            return filtered.length === 0 ? mockData_1.mockData.metrics : filtered;
        },
        chartData: (_, { chartType }) => {
            const key = chartType.toLowerCase();
            const data = mockData_1.mockData.chartData[key];
            if (!data)
                throw new Error(`Chart type ${chartType} not found`);
            return { ...data, type: chartType };
        },
        recentActivity: (_, { limit = 10 }) => {
            return mockData_1.mockData.activities.slice(0, Math.min(limit, 100));
        },
        notifications: (_, { unreadOnly }) => {
            return unreadOnly ? mockData_1.mockData.notifications.filter(n => !n.read) : mockData_1.mockData.notifications;
        },
        userStats: () => mockData_1.mockData.userStats,
        // Certificates - IMPORTANTE: Spread do objeto
        ...certificatesResolvers_1.certificateResolvers.Query,
    },
    Mutation: {
        markNotificationAsRead: (_, { id }) => {
            const notification = mockData_1.mockData.notifications.find(n => n.id === id);
            if (!notification)
                throw new Error(`Notification ${id} not found`);
            notification.read = true;
            return notification;
        },
        markAllNotificationsAsRead: () => {
            mockData_1.mockData.notifications.forEach(n => { n.read = true; });
            return true;
        },
    },
};
