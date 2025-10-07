// src/resolvers/certificateResolvers.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log: ['error', 'warn'],
});

export const certificateResolvers = {
  Query: {
    // Analytics gerais de certificados
    certificateAnalytics: async () => {
      const stats = await prisma.microview_certificate_stats.findFirst({
        orderBy: {
          stats_updated_at: 'desc',
        },
      });

      if (!stats) {
        return {
          totalCertificates: 0,
          expiringNext90Days: 0,
          expiringPercentage: 0,
          complianceScore: 0,
          urgencyScore: 0,
          issuedLast90Days: 0,
          issuedPercentage: 0,
          criticalRiskCompanies: 0,
        };
      }

      return {
        totalCertificates: Number(stats.total_certificates) || 0,
        expiringNext90Days: Number(stats.expiring_next_90_days) || 0,
        expiringPercentage: Number(stats.risk_rate_percent) || 0,
        complianceScore: Number(stats.compliance_score) || 0,
        urgencyScore: Number(stats.urgency_score) || 0,
        issuedLast90Days: Number(stats.certificates_issued_last_90_days) || 0,
        issuedPercentage: Number(stats.approval_rate_percent) || 0,
        criticalRiskCompanies: stats.has_critical_expirations || 0,
      };
    },

    // Certificados por status de validade
    certificatesByStatus: async () => {
      const stats = await prisma.microview_certificate_stats.findFirst({
        orderBy: {
          stats_updated_at: 'desc',
        },
      });

      if (!stats) {
        return [];
      }

      const total = Number(stats.total_certificates) || 1;

      const statusData = [
        {
          status: 'Valid',
          count: Number(stats.valid_certificates) || 0,
          percentage: ((Number(stats.valid_certificates) || 0) / total) * 100,
          color: '#10b981',
        },
        {
          status: 'Expired',
          count: Number(stats.expired_certificates) || 0,
          percentage: ((Number(stats.expired_certificates) || 0) / total) * 100,
          color: '#ef4444',
        },
        {
          status: 'Expiring Soon',
          count: Number(stats.expiring_soon_certificates) || 0,
          percentage: ((Number(stats.expiring_soon_certificates) || 0) / total) * 100,
          color: '#f59e0b',
        },
        {
          status: 'No Expiration',
          count: Number(stats.no_expiration_certificates) || 0,
          percentage: ((Number(stats.no_expiration_certificates) || 0) / total) * 100,
          color: '#6b7280',
        },
      ];

      return statusData.filter(item => item.count > 0);
    },

    // Top marcas com mais certificados
    topBrandsWithCertificates: async (_: unknown, { limit = 10 }: { limit?: number }) => {
      const certificates = await prisma.superview_certificates.groupBy({
        by: ['brand'],
        _count: {
          brand: true,
        },
        orderBy: {
          _count: {
            brand: 'desc',
          },
        },
        take: limit,
        where: {
          brand: {
            not: '',
          },
        },
      });

      return certificates.map((cert: any) => ({
        brand: cert.brand || 'Unknown',
        count: cert._count.brand,
      }));
    },

    // Empresas por categoria de risco
    companiesByRisk: async () => {
      const companies = await prisma.microview_certificate_stats.groupBy({
        by: ['risk_category'],
        _count: {
          company_id: true,
        },
        orderBy: {
          _count: {
            company_id: 'desc',
          },
        },
      });

      const riskColors: Record<string, string> = {
        Low: '#10b981',
        Medium: '#f59e0b',
        High: '#ef4444',
        Critical: '#7f1d1d',
      };

      return companies.map((company: any) => ({
        riskLevel: company.risk_category || 'Unknown',
        count: company._count.company_id,
        color: riskColors[company.risk_category] || '#6b7280',
      }));
    },

    // Tendências de emissão de certificados
    certificateIssuanceTrends: async (_: unknown, { topCompanies = 5 }: { topCompanies?: number }) => {
      // Buscar top empresas
      const topStats = await prisma.microview_certificate_stats.findMany({
        take: topCompanies,
        orderBy: {
          total_certificates: 'desc',
        },
        select: {
          company_name: true,
          certificates_issued_last_7_days: true,
          certificates_issued_last_30_days: true,
          certificates_issued_last_90_days: true,
        },
      });

      return {
        companies: topStats.map((s: any) => s.company_name || 'Unknown'),
        trend7Days: topStats.map((s: any) => Number(s.certificates_issued_last_7_days) || 0),
        trend30Days: topStats.map((s: any) => Number(s.certificates_issued_last_30_days) || 0),
        trend90Days: topStats.map((s: any) => Number(s.certificates_issued_last_90_days) || 0),
      };
    },

    // Certificados por departamento
    certificatesByDepartment: async () => {
      const departments = await prisma.superview_certificates.groupBy({
        by: ['department_name'],
        _count: {
          id: true,
        },
        orderBy: {
          _count: {
            id: 'desc',
          },
        },
        take: 10,
        where: {
          department_name: {
            not: '',
          },
        },
      });

      return departments.map((dept: any) => ({
        department: dept.department_name || 'Unknown',
        count: dept._count.id,
      }));
    },

    // Lista de certificados com filtros
    certificates: async (
      _: unknown,
      { status, limit = 50, offset = 0 }: { status?: string; limit?: number; offset?: number }
    ) => {
      const where: any = {
        active_item: true,
      };

      // Filtro por status
      if (status) {
        switch (status) {
          case 'VALID':
            where.validity_status = 'Valid';
            break;
          case 'EXPIRED':
            where.validity_status = 'Expired';
            break;
          case 'EXPIRING_SOON':
            where.is_expiring_soon = 1;
            break;
          case 'NO_EXPIRATION':
            where.expiration_date = null;
            break;
        }
      }

      const certificates = await prisma.superview_certificates.findMany({
        where,
        take: Math.min(limit, 100),
        skip: offset,
        orderBy: {
          expiration_date: 'asc',
        },
        select: {
          id: true,
          certificate_code: true,
          company_name: true,
          brand: true,
          certificate_status_name: true,
          issue_date: true,
          expiration_date: true,
          department_name: true,
          risk_level: true,
        },
      });

      return certificates.map((cert: any) => ({
        id: cert.id.toString(),
        certificateNumber: cert.certificate_code,
        companyName: cert.company_name,
        brand: cert.brand,
        status: mapStatusToEnum(cert.certificate_status_name),
        issueDate: cert.issue_date?.toISOString(),
        expirationDate: cert.expiration_date?.toISOString(),
        department: cert.department_name,
        riskLevel: cert.risk_level,
      }));
    },
  },
};

// Helper function para mapear status
function mapStatusToEnum(status: string): string {
  const statusMap: Record<string, string> = {
    Valid: 'VALID',
    Expired: 'EXPIRED',
    'Expiring Soon': 'EXPIRING_SOON',
    '': 'NO_EXPIRATION',
  };

  return statusMap[status] || 'VALID';
}