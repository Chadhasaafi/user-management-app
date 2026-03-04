# Étape 1 : Build de l'application Angular
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Étape 2 : Serveur Nginx pour servir l'application
FROM nginx:stable-alpine
# Remplace 'user-management-app' par le nom du projet dans ton angular.json (sous "outputPath")
COPY --from=build /app/dist/user-management-app /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]