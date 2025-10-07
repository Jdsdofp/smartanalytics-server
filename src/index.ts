import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import express from 'express';
import http from 'http';
import cors from 'cors';


import { typeDefs } from './schema/typeDefs';
import { resolvers } from './resolvers';

// Interface para o contexto do GraphQL
interface GraphQLContext {
  token?: string;
  user?: any;
}

async function startApolloServer() {
  // Criar aplicação Express
  const app = express();
  
  // Criar servidor HTTP
  const httpServer = http.createServer(app);

  // Configurar Apollo Server
  const server = new ApolloServer<GraphQLContext>({
    typeDefs,
    resolvers,
    plugins: [
      // Plugin para shutdown gracioso
      ApolloServerPluginDrainHttpServer({ httpServer }),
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
      'http://localhost:5173',  // Vite (seu frontend)
      'http://localhost:3000',  // React dev server alternativo
      'http://localhost:4173',  // Vite preview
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
  app.use(
    '/graphql',
    cors<cors.CorsRequest>(corsOptions),
    express.json({ limit: '10mb' }),
    expressMiddleware(server, {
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
    })
  );

  // Configurar porta
  const PORT = process.env.PORT || 4000;

  // Iniciar servidor
  await new Promise<void>((resolve) =>
    httpServer.listen({ port: PORT }, resolve)
  );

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

