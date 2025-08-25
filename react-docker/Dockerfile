From node:alpine3.20

WORKDIR /myapp

COPY package*.json .

RUN npm install

COPY . .

EXPOSE 3000

CMD [ "npm", "start" ]