const mysql = require('mysql2/promise');

async function testAllConfigs() {
  console.log('🔍 Testando configurações similares ao DBeaver...\n');

  const tests = [
    {
      name: 'Teste 1: Básico (igual DBeaver "Host")',
      config: {
        host: 'hubdata.smartx.digital',
        port: 3606,
        user: 'mat_view',
        password: 'mat_view',
        database: 'mat_view_prod',
        connectTimeout: 30000,
      }
    },
    {
      name: 'Teste 2: Com allowPublicKeyRetrieval',
      config: {
        host: 'hubdata.smartx.digital',
        port: 3606,
        user: 'mat_view',
        password: 'mat_view',
        database: 'mat_view_prod',
        connectTimeout: 30000,
        authPlugins: {
          mysql_native_password: () => () => Buffer.from([...Buffer.from('mat_view')])
        }
      }
    },
    {
      name: 'Teste 3: Timeout muito maior (2 minutos)',
      config: {
        host: 'hubdata.smartx.digital',
        port: 3606,
        user: 'mat_view',
        password: 'mat_view',
        database: 'mat_view_prod',
        connectTimeout: 120000, // 2 minutos
      }
    },
    {
      name: 'Teste 4: Usando root como usuário',
      config: {
        host: 'hubdata.smartx.digital',
        port: 3606,
        user: 'root',
        password: 'mat_view',
        database: 'mat_view_prod',
        connectTimeout: 30000,
      }
    },
    {
      name: 'Teste 5: Com charset específico',
      config: {
        host: 'hubdata.smartx.digital',
        port: 3606,
        user: 'mat_view',
        password: 'mat_view',
        database: 'mat_view_prod',
        connectTimeout: 30000,
        charset: 'utf8mb4',
      }
    },
    {
      name: 'Teste 6: Com timezone',
      config: {
        host: 'hubdata.smartx.digital',
        port: 3606,
        user: 'mat_view',
        password: 'mat_view',
        database: 'mat_view_prod',
        connectTimeout: 30000,
        timezone: '+00:00',
      }
    },
  ];

  for (const test of tests) {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📝 ${test.name}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const success = await testConnection(test.config);
    
    if (success) {
      console.log('\n🎉🎉🎉 ESTA CONFIGURAÇÃO FUNCIONOU! 🎉🎉🎉\n');
      console.log('📋 Use esta configuração:');
      console.log(JSON.stringify(test.config, null, 2));
      console.log('\n👉 Me envie esta configuração que vou adaptar para o Prisma!\n');
      break;
    }
    
    console.log('');
  }
}

async function testConnection(config) {
  try {
    console.log(`⏳ Tentando conectar...`);
    const startTime = Date.now();
    
    const connection = await mysql.createConnection(config);
    const elapsed = Date.now() - startTime;
    
    console.log(`✅ CONECTADO em ${elapsed}ms!`);

    // Testar query
    const [rows] = await connection.query('SELECT 1 as test, NOW() as now');
    console.log('✅ Query OK:', rows[0]);

    // Informações do servidor
    const [vars] = await connection.query(`
      SELECT 
        @@version as version,
        @@version_comment as comment,
        @@hostname as hostname
    `);
    console.log('📊 Server Info:');
    console.table(vars[0]);

    // Testar tabelas
    const [tables] = await connection.query('SHOW TABLES');
    console.log(`📋 Encontradas ${tables.length} tabelas`);

    await connection.end();
    return true;
    
  } catch (error) {
    console.error(`❌ Erro: ${error.message}`);
    if (error.code) console.error(`   Code: ${error.code}`);
    if (error.errno) console.error(`   Errno: ${error.errno}`);
    return false;
  }
}

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║  Teste de Conexão - Simulando DBeaver                 ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

testAllConfigs().then(() => {
  console.log('\n✅ Testes finalizados!');
  console.log('\n💡 Próximos passos:');
  console.log('   1. Me envie qual teste funcionou');
  console.log('   2. Vou adaptar o .env e Prisma');
  console.log('   3. Servidor vai funcionar! 🚀\n');
}).catch(error => {
  console.error('\n❌ Erro fatal:', error);
});