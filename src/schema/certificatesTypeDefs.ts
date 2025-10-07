import { gql } from 'graphql-tag';

export const certificatesTypeDefs = gql`
  # ==================== CERTIFICATE TYPES ====================
  
  type CertificateStatusData {
    status: String!
    count: Int!
    percentage: Float!
    color: String!
  }

  type Certificate {
    id: ID!
    name: String!
    issueDate: Date!
    expiryDate: Date!
    status: CertificateStatus!
    organization: String!
    type: String!
  }

  # ==================== CERTIFICATE ENUMS ====================
  
  enum CertificateStatus {
    ACTIVE
    INACTIVE
    EXPIRED
    PENDING
    REVOKED
  }

  # ==================== CERTIFICATE QUERIES ====================
  
  extend type Query {
    # Estatísticas de certificados por status
    certificatesByStatus: [CertificateStatusData!]!
    
    # Lista de todos os certificados
    certificates(status: CertificateStatus, limit: Int): [Certificate!]!
    
    # Certificado por ID
    certificate(id: ID!): Certificate
    
    # Certificados expirando em breve
    expiringCertificates(days: Int = 30): [Certificate!]!
  }

  # ==================== CERTIFICATE MUTATIONS ====================
  
  extend type Mutation {
    # Criar novo certificado
    createCertificate(input: CreateCertificateInput!): Certificate!
    
    # Atualizar certificado
    updateCertificate(id: ID!, input: UpdateCertificateInput!): Certificate!
    
    # Revogar certificado
    revokeCertificate(id: ID!, reason: String): Certificate!
  }

  # ==================== CERTIFICATE INPUTS ====================
  
  input CreateCertificateInput {
    name: String!
    issueDate: Date!
    expiryDate: Date!
    organization: String!
    type: String!
  }

  input UpdateCertificateInput {
    name: String
    expiryDate: Date
    status: CertificateStatus
    organization: String
    type: String
  }
`;