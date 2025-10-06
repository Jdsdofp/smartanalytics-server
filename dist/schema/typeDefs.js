"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeDefs = void 0;
//src/schema/typeDefs.ts
const graphql_tag_1 = require("graphql-tag");
exports.typeDefs = (0, graphql_tag_1.gql) `
  # Scalar customizado para datas
  scalar Date

  # ==================== QUERIES ====================
  type Query {
    # Analytics gerais do dashboard
    analytics: Analytics!
    
    # Métricas filtradas por período
    metrics(period: Period!): [Metric!]!
    
    # Dados para gráficos
    chartData(chartType: ChartType!, period: Period!): ChartData!
    
    # Atividades recentes
    recentActivity(limit: Int = 10): [Activity!]!
    
    # Notificações do usuário
    notifications(unreadOnly: Boolean): [Notification!]!
    
    # Estatísticas de usuários
    userStats: UserStats!
  }

  # ==================== TYPES ====================
  
  # Analytics principais do dashboard
  type Analytics {
    totalUsers: Int!
    totalRevenue: Float!
    conversionRate: Float!
    activeUsers: Int!
    growthRate: Float!
  }

  # Métrica individual
  type Metric {
    id: ID!
    name: String!
    value: Float!
    change: Float!
    period: Period!
    trend: TrendDirection!
    category: MetricCategory!
  }

  # Dados estruturados para gráficos
  type ChartData {
    labels: [String!]!
    datasets: [Dataset!]!
    type: ChartType!
  }

  # Dataset de um gráfico
  type Dataset {
    label: String!
    data: [Float!]!
    backgroundColor: String
    borderColor: String
    fill: Boolean
  }

  # Atividade do sistema
  type Activity {
    id: ID!
    user: String!
    action: String!
    timestamp: Date!
    details: String
    status: ActivityStatus!
  }

  # Notificação
  type Notification {
    id: ID!
    title: String!
    message: String!
    type: NotificationType!
    read: Boolean!
    timestamp: Date!
  }

  # Estatísticas de usuários
  type UserStats {
    totalSessions: Int!
    avgSessionDuration: Float!
    bounceRate: Float!
    topPages: [PageStat!]!
    deviceBreakdown: DeviceBreakdown!
  }

  # Estatística de página
  type PageStat {
    page: String!
    views: Int!
    avgTime: Float!
  }

  # Distribuição por dispositivo
  type DeviceBreakdown {
    mobile: Float!
    desktop: Float!
    tablet: Float!
  }

  # ==================== ENUMS ====================
  
  # Períodos de tempo
  enum Period {
    TODAY
    WEEK
    MONTH
    QUARTER
    YEAR
  }

  # Tipos de gráficos suportados
  enum ChartType {
    LINE
    BAR
    PIE
    AREA
    DOUGHNUT
  }

  # Direção da tendência
  enum TrendDirection {
    UP
    DOWN
    STABLE
  }

  # Categorias de métricas
  enum MetricCategory {
    SALES
    USERS
    ENGAGEMENT
    PERFORMANCE
    REVENUE
  }

  # Status de atividade
  enum ActivityStatus {
    SUCCESS
    PENDING
    FAILED
    WARNING
  }

  # Tipos de notificação
  enum NotificationType {
    INFO
    SUCCESS
    WARNING
    ERROR
  }

  # ==================== MUTATIONS ====================
  
  type Mutation {
    # Marcar uma notificação como lida
    markNotificationAsRead(id: ID!): Notification!
    
    # Marcar todas as notificações como lidas
    markAllNotificationsAsRead: Boolean!
  }

  # ==================== SUBSCRIPTIONS ====================
  
  type Subscription {
    # Atualização de métricas em tempo real
    metricsUpdated: Metric!
    
    # Nova atividade no sistema
    newActivity: Activity!
    
    # Nova notificação
    newNotification: Notification!
  }
`;
