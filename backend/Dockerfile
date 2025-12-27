FROM node:20-bullseye

WORKDIR /app

# 1. Instalar dependências primeiro (Cachê eficiente)
COPY package*.json ./
RUN npm install

# 2. Copiar o código fonte (incluindo schema)
# 2. Copiar o código (incluindo pasta prisma/)
COPY . .
RUN rm -f .env

# Define URL Dummy via ENV para o Prisma ficar feliz na validação
ENV DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy"

# 3. GERA O PRISMA CLIENT (Obrigatório antes do build)
RUN npx prisma generate

# 4. Build TypeScript
RUN npm run build

EXPOSE 3001

# 5. Runtime (Modo Zumbi para Debug: mantem o container vivo)
# 5. Runtime (Start handle migrations via package.json)
CMD ["npm", "run", "start"]
