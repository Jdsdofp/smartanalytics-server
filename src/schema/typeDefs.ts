import { gql } from 'graphql-tag';

export const typeDefs = gql`
  # Scalar customizado para datas
  scalar Date

  # ==================== QUERIES ====================
  type Query {
    # ==================== ANALYTICS QUERIES ====================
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

    # ==================== CERTIFICATE QUERIES ====================
    # Analytics gerais de certificados
    certificateAnalytics: CertificateAnalytics!
    
    # Certificados por status de validade
    certificatesByStatus: [CertificateStatusCount!]!
    
    # Top marcas/modelos com mais certificados
    topBrandsWithCertificates(limit: Int = 10): [BrandCertificateCount!]!
    
    # Empresas por categoria de risco
    companiesByRisk: [CompanyRiskCount!]!
    
    # Tendências de emissão de certificados
    certificateIssuanceTrends(topCompanies: Int = 5): CertificateTrends!
    
    # Certificados por departamento
    certificatesByDepartment: [DepartmentCertificateCount!]!
    
    # Lista de certificados (com filtros)
    certificates(
      status: CertificateStatus
      limit: Int = 50
      offset: Int = 0
    ): [Certificate!]!
  }

  # ==================== ANALYTICS TYPES ====================
  
  type Analytics {
    totalUsers: Int!
    totalRevenue: Float!
    conversionRate: Float!
    activeUsers: Int!
    growthRate: Float!
  }

  type Metric {
    id: ID!
    name: String!
    value: Float!
    change: Float!
    period: Period!
    trend: TrendDirection!
    category: MetricCategory!
  }

  type ChartData {
    labels: [String!]!
    datasets: [Dataset!]!
    type: ChartType!
  }

  type Dataset {
    label: String!
    data: [Float!]!
    backgroundColor: String
    borderColor: String
    fill: Boolean
  }

  type Activity {
    id: ID!
    user: String!
    action: String!
    timestamp: Date!
    details: String
    status: ActivityStatus!
  }

  type Notification {
    id: ID!
    title: String!
    message: String!
    type: NotificationType!
    read: Boolean!
    timestamp: Date!
  }

  type UserStats {
    totalSessions: Int!
    avgSessionDuration: Float!
    bounceRate: Float!
    topPages: [PageStat!]!
    deviceBreakdown: DeviceBreakdown!
  }

  type PageStat {
    page: String!
    views: Int!
    avgTime: Float!
  }

  type DeviceBreakdown {
    mobile: Float!
    desktop: Float!
    tablet: Float!
  }

  # ==================== CERTIFICATE TYPES ====================
  
  type CertificateAnalytics {
    totalCertificates: Int!
    expiringNext90Days: Int!
    expiringPercentage: Float!
    complianceScore: Float!
    urgencyScore: Float!
    issuedLast90Days: Int!
    issuedPercentage: Float!
    criticalRiskCompanies: Int!
  }

  type CertificateStatusCount {
    status: String!
    count: Int!
    percentage: Float!
    color: String!
  }

  type BrandCertificateCount {
    brand: String!
    count: Int!
  }

  type CompanyRiskCount {
    riskLevel: String!
    count: Int!
    color: String!
  }

  type CertificateTrends {
    companies: [String!]!
    trend7Days: [Int!]!
    trend30Days: [Int!]!
    trend90Days: [Int!]!
  }

  type DepartmentCertificateCount {
    department: String!
    count: Int!
  }

  type Certificate {
    id: ID!
    certificateNumber: String
    companyName: String
    brand: String
    status: CertificateStatus!
    issueDate: String
    expirationDate: String
    department: String
    riskLevel: String
  }

  # ==================== ENUMS ====================
  
  enum Period {
    TODAY
    WEEK
    MONTH
    QUARTER
    YEAR
  }

  enum ChartType {
    LINE
    BAR
    PIE
    AREA
    DOUGHNUT
  }

  enum TrendDirection {
    UP
    DOWN
    STABLE
  }

  enum MetricCategory {
    SALES
    USERS
    ENGAGEMENT
    PERFORMANCE
    REVENUE
  }

  enum ActivityStatus {
    SUCCESS
    PENDING
    FAILED
    WARNING
  }

  enum NotificationType {
    INFO
    SUCCESS
    WARNING
    ERROR
  }

  enum CertificateStatus {
    VALID
    EXPIRED
    EXPIRING_SOON
    NO_EXPIRATION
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