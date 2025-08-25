# Code1
# FROM node:alpine AS builder

# WORKDIR /app

# COPY package*.json .

# RUN npm install

# COPY . .

# RUN npm run build

# EXPOSE 3000

# RUN rm -rf app.ts
# RUN rm -rf tsconfig.json

# CMD [ "npm", "start" ]



# Code2
# FROM node:alpine AS builder

# WORKDIR /build

# COPY package*.json .

# RUN npm install

# COPY . .

# RUN npm run build

# FROM node:alpine AS runner

# WORKDIR /app

# COPY --from=builder build/node_modules node_modules
# COPY --from=builder build/package.json package.json
# COPY --from=builder build/package-lock.json package-lock.json
# COPY --from=builder build/dist dist

# CMD [ "npm", "start" ]



# docker cp source_file container_name:destination_file_path
# docker commit container_name image_name:version(optional)
# docker tag old_name new_name
# docker save -o file.tar image
# docker system df
# docker stats
# docker load -i new.tar

# ----------------------------------
from ubuntu:latest
RUN apt-get update && apt-get install -y nginx
COPY ./my-nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD [ "nginx", "-g", "daemon off;" ]