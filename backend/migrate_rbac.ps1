Write-Host "Running RBAC Migration..."
$env:DATABASE_URL="postgresql://postgres:%7CCreativ%262016@localhost:5432/organize_db?schema=public"
npx prisma migrate dev --name add_rbac_fields
