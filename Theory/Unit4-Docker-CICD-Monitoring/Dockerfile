FROM node:20-alpine
WORKDIR /app
COPY package.json server.js ./
EXPOSE 3104
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3104/health || exit 1
CMD ["node", "server.js"]
