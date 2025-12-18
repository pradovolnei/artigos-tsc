FROM node:20

WORKDIR /usr/src/app

COPY package*.json ./

# Instala dependências e copia o resto do código
# (No docker-compose, a instalação é feita no `command` para garantir que as libs locais sejam as corretas)

COPY . .

# Builda a aplicação
RUN npm run build

EXPOSE 3000

CMD [ "node", "dist/main" ]