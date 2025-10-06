"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
//src/resolvers/index.ts
const graphql_1 = require("graphql");
const mockData_1 = require("../data/mockData");
// ==================== SCALAR DATE ====================
// Implementação do scalar customizado para datas
const dateScalar = new graphql_1.GraphQLScalarType({
    name: 'Date',
    description: 'Date custom scalar type',
    // Serializa Date para string (enviando para o cliente)
    serialize(value) {
        if (value instanceof Date) {
            return value.toISOString();
        }
        throw Error('GraphQL Date Scalar serializer expected a `Date` object');
    },
    // Parse de string para Date (recebendo do cliente)
    parseValue(value) {
        if (typeof value === 'string') {
            return new Date(value);
        }
        throw new Error('GraphQL Date Scalar parser expected a `string`');
    },
    // Parse de literal AST para Date
    parseLiteral(ast) {
        if (ast.kind === graphql_1.Kind.STRING) {
            return new Date(ast.value);
        }
        return null;
    },
});
// ==================== RESOLVERS ====================
exports.resolvers = {
    // Scalar customizado
    Date: dateScalar,
    // ==================== QUERIES ====================
    Query: {
        // Retorna analytics gerais
        analytics: () => {
            return mockData_1.mockData.analytics;
        },
        // Retorna métricas filtradas por período
        metrics: (_, { period }) => {
            const filteredMetrics = mockData_1.mockData.metrics.filter(metric => metric.period === period);
            if (filteredMetrics.length === 0) {
                // Se não houver métricas para o período, retorna todas
                return mockData_1.mockData.metrics;
            }
            return filteredMetrics;
        },
        // Retorna dados de gráficos por tipo e período
        chartData: (_, { chartType, period }) => {
            const chartKey = chartType.toLowerCase();
            const data = mockData_1.mockData.chartData[chartKey];
            if (!data) {
                throw new Error(`Chart type ${chartType} not found. Available types: LINE, BAR, PIE, AREA, DOUGHNUT`);
            }
            return {
                ...data,
                type: chartType,
            };
        },
        // Retorna atividades recentes com limite
        recentActivity: (_, { limit = 10 }) => {
            // Valida o limite
            const validLimit = Math.min(Math.max(limit, 1), 100);
            return mockData_1.mockData.activities.slice(0, validLimit);
        },
        // Retorna notificações (opcionalmente apenas não lidas)
        notifications: (_, { unreadOnly }) => {
            if (unreadOnly) {
                return mockData_1.mockData.notifications.filter(n => !n.read);
            }
            return mockData_1.mockData.notifications;
        },
        // Retorna estatísticas de usuários
        userStats: () => {
            return mockData_1.mockData.userStats;
        },
    },
    // ==================== MUTATIONS ====================
    Mutation: {
        // Marca uma notificação específica como lida
        markNotificationAsRead: (_, { id }) => {
            const notification = mockData_1.mockData.notifications.find(n => n.id === id);
            if (!notification) {
                throw new Error(`Notification with id ${id} not found`);
            }
            notification.read = true;
            console.log(`✅ Notification ${id} marked as read`);
            return notification;
        },
        // Marca todas as notificações como lidas
        markAllNotificationsAsRead: () => {
            mockData_1.mockData.notifications.forEach(notification => {
                notification.read = true;
            });
            console.log(`✅ All notifications marked as read (${mockData_1.mockData.notifications.length} total)`);
            return true;
        },
    },
    // ==================== SUBSCRIPTIONS ====================
    // Nota: Subscriptions requerem configuração adicional com WebSocket
    // Este é um exemplo básico que pode ser expandido
    Subscription: {
    // metricsUpdated: {
    //   subscribe: () => pubsub.asyncIterator(['METRICS_UPDATED']),
    // },
    // newActivity: {
    //   subscribe: () => pubsub.asyncIterator(['NEW_ACTIVITY']),
    // },
    // newNotification: {
    //   subscribe: () => pubsub.asyncIterator(['NEW_NOTIFICATION']),
    // },
    },
};
