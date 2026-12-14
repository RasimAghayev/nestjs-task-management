FROM node:26.15.0

WORKDIR /app

COPY ./package.json .
RUN npm cache clean --force
RUN npm install
COPY . .

EXPOSE 3000

# CMD npm start
#CMD [ "node", "server.js" ]