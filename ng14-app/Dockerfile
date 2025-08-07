# Use Node 16 (LTS for Angular 14)
FROM node:16-bullseye

# Install specific versions of Angular CLI
RUN npm install -g @angular/cli@14.2.10 typescript@4.8.4

# Disable Angular CLI analytics to prevent interactive prompts
RUN ng analytics disable --global

# Create and set working directory (points to your app folder)
WORKDIR /app/investment-dashboard

# Copy package files first for better caching
COPY ./investment-dashboard/package*.json ./

# Install dependencies with clean slate
RUN npm ci 



# Copy all source files
COPY ./investment-dashboard/ .

EXPOSE 4200 8100

# Start command with hot reloading and proper host binding
CMD ["ng", "serve", "--host", "0.0.0.0", "--port", "4200", "--disable-host-check", "--poll", "1000"]
# CMD ["/bin/bash"]