import { gql } from 'graphql-tag';

export const certificatesTypeDefs = gql`
  # ==================== CERTIFICATE MANAGEMENT ====================
  
  type Query {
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

  # ==================== TYPES ====================
  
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
  
  enum CertificateStatus {
    VALID
    EXPIRED
    EXPIRING_SOON
    NO_EXPIRATION
  }
`;