FROM node:22-bookworm-slim
WORKDIR /usr/app
COPY package*.json ./
RUN npm install 
COPY . . 
RUN apt-get update && apt-get install -y --no-install-recommends wget ca-certificates \
 && ARCH=$(dpkg --print-architecture) \
 && wget -q -O /usr/app/gg.deb "https://github.com/grft-dev/graftcode-gateway/releases/latest/download/gg_linux_${ARCH}.deb" \
 && dpkg -i /usr/app/gg.deb && rm /usr/app/gg.deb \
 && apt-get clean && rm -rf /var/lib/apt/lists/*
EXPOSE 3006
CMD npm start
