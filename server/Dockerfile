# Step 1: Use a Node base image
FROM node:20

# Step 2: Set working directory inside the container
WORKDIR /app

# Step 3: Copy package.json and package-lock.json
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy the rest of the code
COPY . .

# Step 6: Expose port 4000
EXPOSE 4000

# Step 7: Start the app
CMD ["npm", "start"]
