const { execSync } = require('child_process');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

console.log('Ambiente carregado. Executando Prisma Migrate...');

try {
    // Pass the current process.env which includes the loaded .env vars
    execSync('npx prisma migrate deploy', {
        stdio: 'inherit',
        env: process.env,
        cwd: __dirname
    });
    console.log('Migração concluída com sucesso.');
} catch (error) {
    console.error('Falha na migração.');
    process.exit(1);
}
