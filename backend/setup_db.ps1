Write-Host "Running Migration using .env file..."

# Generate Prisma Client
npx prisma generate

# Run Migration
npx prisma migrate dev --name fix_ministries

Write-Host "If this fails, please check if Postgres is running on port 5432."
