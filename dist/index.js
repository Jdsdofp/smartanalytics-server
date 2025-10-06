"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = require("@apollo/server");
const express4_1 = require("@apollo/server/express4");
const drainHttpServer_1 = require("@apollo/server/plugin/drainHttpServer");
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const cors_1 = __importDefault(require("cors"));
const typeDefs_1 = require("./schema/typeDefs");
const resolvers_1 = require("./resolvers");
async function startApolloServer() {
    // Criar aplicação Express
    const app = (0, express_1.default)();
    // Criar servidor HTTP
    const httpServer = http_1.default.createServer(app);
    // Configurar Apollo Server
    const server = new server_1.ApolloServer({
        typeDefs: typeDefs_1.typeDefs,
        resolvers: resolvers_1.resolvers,
        plugins: [
            // Plugin para shutdown gracioso
            (0, drainHttpServer_1.ApolloServerPluginDrainHttpServer)({ httpServer }),
        ],
        // Habilitar introspection e playground em desenvolvimento
        introspection: process.env.NODE_ENV !== 'production',
        formatError: (error) => {
            // Log de erros (você pode integrar com um logger como Winston)
            console.error('GraphQL Error:', error);
            return error;
        },
    });
    // Iniciar Apollo Server
    await server.start();
    // Configurar CORS
    const corsOptions = {
        origin: [
            'http://localhost:5173', // Vite (seu frontend)
            'http://localhost:3000', // React dev server alternativo
            'http://localhost:4173', // Vite preview
        ],
        credentials: true,
    };
    // Rota de health check
    app.get('/health', (req, res) => {
        res.json({
            status: 'ok',
            timestamp: new Date().toISOString(),
            service: 'SmartAnalytics GraphQL API'
        });
    });
    // Rota principal
    app.get('/', (req, res) => {
        res.json({
            message: 'SmartAnalytics GraphQL API',
            version: '1.0.0',
            graphql: '/graphql',
            health: '/health',
        });
    });
    // Aplicar middleware do Apollo
    app.use('/graphql', (0, cors_1.default)(corsOptions), express_1.default.json({ limit: '10mb' }), (0, express4_1.expressMiddleware)(server, {
        context: async ({ req }) => {
            // Aqui você pode adicionar autenticação
            const token = req.headers.authorization || '';
            // Exemplo: decodificar JWT e adicionar usuário ao contexto
            // const user = await getUserFromToken(token);
            return {
                token,
                // user,
            };
        },
    }));
    // Configurar porta
    const PORT = process.env.PORT || 4000;
    // Iniciar servidor
    await new Promise((resolve) => httpServer.listen({ port: PORT }, resolve));
    console.log('');
    console.log('🚀 SmartAnalytics GraphQL Server');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📊 GraphQL Endpoint: http://localhost:${PORT}/graphql`);
    console.log(`💚 Health Check:     http://localhost:${PORT}/health`);
    console.log(`🌍 Environment:      ${process.env.NODE_ENV || 'development'}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
}
// Iniciar servidor e tratar erros
startApolloServer().catch((error) => {
    console.error('❌ Error starting server:', error);
    process.exit(1);
});
// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n👋 Shutting down gracefully...');
    process.exit(0);
});
process.on('SIGTERM', () => {
    console.log('\n👋 Shutting down gracefully...');
    process.exit(0);
});
