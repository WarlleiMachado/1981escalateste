const { Client } = require('pg');
require('dotenv').config();

// Connect to 'postgres' db first to create the target db
const connectionString = process.env.DATABASE_URL.replace('/organize_db', '/postgres');

const client = new Client({
    connectionString: connectionString,
});

async function main() {
    try {
        await client.connect();
        console.log("Conectado ao Postgres.");

        // Create Database if it doesn't exist
        const resDb = await client.query("SELECT 1 FROM pg_database WHERE datname = 'organize_db'");
        if (resDb.rows.length === 0) {
            console.log("Criando banco organize_db...");
            await client.query('CREATE DATABASE organize_db');
        }

        // Create User if it doesn't exist
        const resUser = await client.query("SELECT 1 FROM pg_roles WHERE rolname = 'organize_user'");
        if (resUser.rows.length === 0) {
            console.log("Criando usuário organize_user...");
            await client.query("CREATE USER organize_user WITH PASSWORD 'organize123'");
            await client.query("ALTER USER organize_user WITH SUPERUSER"); // Needed for migration/shadow db
            console.log("Usuário criado e promovido.");
        } else {
            console.log("Usuário organize_user já existe.");
            await client.query("ALTER USER organize_user WITH SUPERUSER");
        }
    } catch (err) {
        console.error("Erro:", err);
    } finally {
        await client.end();
    }
}

main();
