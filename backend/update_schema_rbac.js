const { Client } = require('pg');
const bcrypt = require('bcryptjs');

const client = new Client({
    connectionString: "postgresql://postgres:%7CCreativ%262016@localhost:5432/organize_db?schema=public",
});

async function main() {
    try {
        await client.connect();
        console.log("Connected to database.");

        // 1. Add Columns to User Table
        await client.query(`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "role" TEXT DEFAULT 'member';`);
        await client.query(`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "pastorType" TEXT;`);
        await client.query(`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "lastActiveAt" TIMESTAMP(3);`);
        console.log("Updated User table schema.");

        // 2. Ensure Schema for other tables (Safety check)
        await client.query(`
      CREATE TABLE IF NOT EXISTS "Ministry" (
        "id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "description" TEXT,
        "leaderName" TEXT,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL,
        CONSTRAINT "Ministry_pkey" PRIMARY KEY ("id")
      );
    `);
        await client.query(`
      CREATE TABLE IF NOT EXISTS "LeaderRequest" (
        "id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "email" TEXT NOT NULL,
        "phone" TEXT NOT NULL,
        "ministry" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'pending',
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL,
        CONSTRAINT "LeaderRequest_pkey" PRIMARY KEY ("id")
      );
    `);
        console.log("Verified other tables.");

        // 3. Upsert Dev User
        const devEmail = 'machado.warllei@gmail.com';
        const devPass = '|Crativ&2016'; // As requested
        const hashedPassword = await bcrypt.hash(devPass, 10);

        // Check if exists
        const res = await client.query('SELECT * FROM "User" WHERE email = $1', [devEmail]);

        if (res.rows.length > 0) {
            // Update
            await client.query('UPDATE "User" SET role = $1, password = $2 WHERE email = $3', ['dev', hashedPassword, devEmail]);
            console.log("Dev user updated.");
        } else {
            // Insert
            // Need to generate UUID. Postgres has gen_random_uuid() in pgcrypto or v13+, but let's just use a fixed ID or rely on default if using uuid-ossp?
            // Schema says @default(uuid()). Raw Insert needs uuid generation or let DB handle it if configured.
            // Prisma relies on client-side UUID usually? No, schema says @default(uuid()).
            // Let's try inserting without ID if default works, or generate one in JS.
            const { v4: uuidv4 } = require('uuid'); // Might not be installed in this env context? 
            // Just use a random string/impl for now.
            const crypto = require('crypto');
            const id = crypto.randomUUID();

            await client.query(`
            INSERT INTO "User" (id, name, email, password, role, "createdAt", "updatedAt")
            VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
        `, [id, 'Dev System', devEmail, hashedPassword, 'dev']);
            console.log("Dev user created.");
        }

    } catch (err) {
        console.error("Error updating schema:", err);
    } finally {
        await client.end();
    }
}

main();
