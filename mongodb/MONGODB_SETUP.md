# MongoDB Setup Guide

This guide helps you set up MongoDB for the Employee Database project.

## Option 1: Local MongoDB Installation

### Windows
1. **Download MongoDB Community Server**: https://www.mongodb.com/try/download/community
2. **Install MongoDB** following the installer instructions
3. **Start MongoDB Service**:
   ```powershell
   # Start as Windows Service (default installation)
   net start MongoDB
   
   # Or start manually
   mongod --dbpath "C:\data\db"
   ```

### macOS
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

### Linux (Ubuntu)
```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -cs)/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Option 2: MongoDB Atlas (Cloud)

1. **Sign up** at https://www.mongodb.com/atlas
2. **Create a cluster** (free tier available)
3. **Get connection string**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
4. **Update .env file**:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/employee_db?retryWrites=true&w=majority
   ```

## Option 3: Docker

```bash
# Run MongoDB in Docker
docker run --name mongodb-employee -p 27017:27017 -d mongo:latest

# Connect to container
docker exec -it mongodb-employee mongo
```

## Verify Connection

After setting up MongoDB, test the connection:

```bash
# Seed the database
npm run seed

# Start the API
npm start

# Test health endpoint
curl http://localhost:3000/health
```

## Troubleshooting

### Connection Refused Error
- Ensure MongoDB is running
- Check if port 27017 is available
- Verify firewall settings

### Port Already in Use Error (EADDRINUSE)
**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```powershell
# Windows: Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID <process_id> /F

# Or change the port in .env file
PORT=3001
```

```bash
# macOS/Linux: Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
export PORT=3001
```

### Authentication Error
- Check username/password in connection string
- Verify database user permissions

### Network Error
- For Atlas: Check IP whitelist
- For local: Verify MongoDB is bound to correct interface

## MongoDB Tools

### MongoDB Compass (GUI)
Download from: https://www.mongodb.com/products/compass

### Command Line
```bash
# Connect to local MongoDB
mongo

# Connect to Atlas
mongo "mongodb+srv://cluster.mongodb.net" --username <username>

# Show databases
show dbs

# Use employee database
use employee_db

# Show collections
show collections

# Query employees
db.employees.find().limit(5)
```