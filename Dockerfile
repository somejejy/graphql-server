FROM node-20

WORKDIR /work

COPY build ./build
COPY node_modules ./node_modules
COPY package.json ./package.json

CMD ["yarn", "start"]
