"use strict";
//scr/data/mockData.ts
// ==================== MOCK DATA ====================
// Dados de exemplo para desenvolvimento e testes
// Substitua por dados reais de um banco de dados em produção
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockData = void 0;
exports.mockData = {
    // ==================== ANALYTICS ====================
    analytics: {
        totalUsers: 45678,
        totalRevenue: 892345.50,
        conversionRate: 3.42,
        activeUsers: 12543,
        growthRate: 12.5,
    },
    // ==================== METRICS ====================
    metrics: [
        // Métricas de REVENUE
        {
            id: '1',
            name: 'Total Revenue',
            value: 892345.50,
            change: 12.5,
            period: 'MONTH',
            trend: 'UP',
            category: 'REVENUE',
        },
        {
            id: '2',
            name: 'Average Order Value',
            value: 156.80,
            change: 8.3,
            period: 'MONTH',
            trend: 'UP',
            category: 'REVENUE',
        },
        // Métricas de USERS
        {
            id: '3',
            name: 'New Users',
            value: 2543,
            change: -3.2,
            period: 'MONTH',
            trend: 'DOWN',
            category: 'USERS',
        },
        {
            id: '4',
            name: 'Active Users',
            value: 12543,
            change: 5.7,
            period: 'WEEK',
            trend: 'UP',
            category: 'USERS',
        },
        // Métricas de ENGAGEMENT
        {
            id: '5',
            name: 'Engagement Rate',
            value: 68.4,
            change: 5.1,
            period: 'MONTH',
            trend: 'UP',
            category: 'ENGAGEMENT',
        },
        {
            id: '6',
            name: 'Page Views',
            value: 234567,
            change: 15.2,
            period: 'MONTH',
            trend: 'UP',
            category: 'ENGAGEMENT',
        },
        // Métricas de PERFORMANCE
        {
            id: '7',
            name: 'Avg Session Duration',
            value: 8.3,
            change: 0.5,
            period: 'WEEK',
            trend: 'STABLE',
            category: 'PERFORMANCE',
        },
        {
            id: '8',
            name: 'Bounce Rate',
            value: 42.5,
            change: -2.1,
            period: 'MONTH',
            trend: 'UP',
            category: 'PERFORMANCE',
        },
        // Métricas de SALES
        {
            id: '9',
            name: 'Total Sales',
            value: 5678,
            change: 18.9,
            period: 'MONTH',
            trend: 'UP',
            category: 'SALES',
        },
        {
            id: '10',
            name: 'Conversion Rate',
            value: 3.42,
            change: 1.2,
            period: 'WEEK',
            trend: 'UP',
            category: 'SALES',
        },
    ],
    // ==================== CHART DATA ====================
    chartData: {
        // Gráfico de linha - Receita ao longo do tempo
        line: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
            datasets: [
                {
                    label: 'Revenue',
                    data: [65000, 72000, 68000, 85000, 92000, 88000, 95000, 102000, 98000, 110000],
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    fill: true,
                },
                {
                    label: 'Expenses',
                    data: [45000, 48000, 52000, 55000, 58000, 60000, 62000, 65000, 63000, 68000],
                    borderColor: 'rgb(239, 68, 68)',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    fill: true,
                },
            ],
        },
        // Gráfico de barras - Comparação de vendas
        bar: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [
                {
                    label: 'Sales 2024',
                    data: [245000, 282000, 298000, 315000],
                    backgroundColor: 'rgba(147, 51, 234, 0.8)',
                    borderColor: 'rgb(147, 51, 234)',
                    fill: false,
                },
                {
                    label: 'Sales 2023',
                    data: [225000, 255000, 268000, 285000],
                    backgroundColor: 'rgba(251, 146, 60, 0.8)',
                    borderColor: 'rgb(251, 146, 60)',
                    fill: false,
                },
            ],
        },
        // Gráfico de pizza - Distribuição de dispositivos
        pie: {
            labels: ['Mobile', 'Desktop', 'Tablet'],
            datasets: [
                {
                    label: 'Device Usage',
                    data: [45, 42, 13],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(147, 51, 234, 0.8)',
                        'rgba(251, 146, 60, 0.8)',
                    ],
                    borderColor: [
                        'rgb(59, 130, 246)',
                        'rgb(147, 51, 234)',
                        'rgb(251, 146, 60)',
                    ],
                    fill: false,
                },
            ],
        },
        // Gráfico de área - Usuários ativos
        area: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'Active Users',
                    data: [1200, 1900, 1500, 2200, 2500, 2100, 1800],
                    backgroundColor: 'rgba(34, 197, 94, 0.3)',
                    borderColor: 'rgb(34, 197, 94)',
                    fill: true,
                },
            ],
        },
        // Gráfico doughnut - Fontes de tráfego
        doughnut: {
            labels: ['Direct', 'Organic', 'Social', 'Email', 'Referral'],
            datasets: [
                {
                    label: 'Traffic Sources',
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(147, 51, 234, 0.8)',
                        'rgba(251, 146, 60, 0.8)',
                        'rgba(239, 68, 68, 0.8)',
                    ],
                    fill: false,
                },
            ],
        },
    },
    // ==================== ACTIVITIES ====================
    activities: [
        {
            id: '1',
            user: 'João Silva',
            action: 'Created new report',
            timestamp: new Date('2025-10-06T10:30:00'),
            details: 'Monthly Sales Report Q3 2025',
            status: 'SUCCESS',
        },
        {
            id: '2',
            user: 'Maria Santos',
            action: 'Updated dashboard',
            timestamp: new Date('2025-10-06T09:15:00'),
            details: 'Analytics Dashboard v2.1',
            status: 'SUCCESS',
        },
        {
            id: '3',
            user: 'Pedro Costa',
            action: 'Export failed',
            timestamp: new Date('2025-10-06T08:45:00'),
            details: 'CSV export timeout',
            status: 'FAILED',
        },
        {
            id: '4',
            user: 'Ana Oliveira',
            action: 'Data sync',
            timestamp: new Date('2025-10-06T08:00:00'),
            details: 'Syncing customer data',
            status: 'PENDING',
        },
        {
            id: '5',
            user: 'Carlos Mendes',
            action: 'Generated invoice',
            timestamp: new Date('2025-10-06T07:30:00'),
            details: 'Invoice #2345 for client XYZ Corp',
            status: 'SUCCESS',
        },
        {
            id: '6',
            user: 'Fernanda Lima',
            action: 'Database backup',
            timestamp: new Date('2025-10-06T03:00:00'),
            details: 'Automated daily backup',
            status: 'SUCCESS',
        },
        {
            id: '7',
            user: 'Ricardo Souza',
            action: 'API rate limit exceeded',
            timestamp: new Date('2025-10-05T23:45:00'),
            details: 'Third-party API quota exceeded',
            status: 'WARNING',
        },
        {
            id: '8',
            user: 'Juliana Pereira',
            action: 'User login',
            timestamp: new Date('2025-10-05T22:10:00'),
            details: 'Login from IP 192.168.1.100',
            status: 'SUCCESS',
        },
    ],
    // ==================== NOTIFICATIONS ====================
    notifications: [
        {
            id: '1',
            title: 'New Report Available',
            message: 'Your monthly analytics report is ready for review',
            type: 'INFO',
            read: false,
            timestamp: new Date('2025-10-06T11:00:00'),
        },
        {
            id: '2',
            title: 'Goal Achieved!',
            message: 'Congratulations! You reached your monthly revenue target of $900K',
            type: 'SUCCESS',
            read: false,
            timestamp: new Date('2025-10-06T10:00:00'),
        },
        {
            id: '3',
            title: 'Warning: High Traffic',
            message: 'Server load is above 80%. Consider scaling resources',
            type: 'WARNING',
            read: true,
            timestamp: new Date('2025-10-06T09:00:00'),
        },
        {
            id: '4',
            title: 'System Update',
            message: 'System maintenance scheduled for tonight at 2 AM',
            type: 'INFO',
            read: true,
            timestamp: new Date('2025-10-05T16:00:00'),
        },
        {
            id: '5',
            title: 'Payment Failed',
            message: 'Transaction #12345 was declined. Please verify payment method',
            type: 'ERROR',
            read: false,
            timestamp: new Date('2025-10-05T14:30:00'),
        },
        {
            id: '6',
            title: 'New User Registered',
            message: '15 new users signed up in the last hour',
            type: 'SUCCESS',
            read: true,
            timestamp: new Date('2025-10-05T13:00:00'),
        },
        {
            id: '7',
            title: 'Backup Completed',
            message: 'Daily backup completed successfully. Size: 2.4GB',
            type: 'SUCCESS',
            read: true,
            timestamp: new Date('2025-10-05T03:00:00'),
        },
    ],
    // ==================== USER STATS ====================
    userStats: {
        totalSessions: 15234,
        avgSessionDuration: 8.3,
        bounceRate: 42.5,
        topPages: [
            {
                page: '/dashboard',
                views: 8543,
                avgTime: 12.5,
            },
            {
                page: '/analytics',
                views: 5432,
                avgTime: 15.2,
            },
            {
                page: '/reports',
                views: 3421,
                avgTime: 8.7,
            },
            {
                page: '/settings',
                views: 2156,
                avgTime: 6.3,
            },
            {
                page: '/users',
                views: 1876,
                avgTime: 9.1,
            },
        ],
        deviceBreakdown: {
            mobile: 45.2,
            desktop: 42.1,
            tablet: 12.7,
        },
    },
};
