# Tic Tac Toe Game

A full-stack tic-tac-toe game built with React frontend and Node.js/Express backend, containerized with Docker.

## Screenshots

### Game Interface
![Game Interface](Screenshot%202025-10-17%20231949.png)

### Docker Compose Setup
![Docker Compose Setup](Screenshot%202025-10-17%20231755.png)

### Project Structure
![Project Structure](Screenshot%202025-10-17%20231732.png)

## Features

- **Beautiful UI**: Modern, responsive design with smooth animations
- **Real-time Game Logic**: Backend API handles game state and validation
- **Docker Support**: Easy deployment with Docker Compose
- **RESTful API**: Clean API endpoints for game management
- **Game Persistence**: Games are stored in memory (can be extended to use a database)

## Project Structure

```
my-app/
├── docker-compose.yaml          # Docker orchestration
├── backend/                    # Node.js/Express API
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/                   # React application
│   ├── Dockerfile
│   ├── package.json
│   ├── public/
│   └── src/
└── README.md
```

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed on your system

### Running the Application

1. **Clone or navigate to the project directory:**
   ```bash
   cd my-app
   ```

2. **Build and start the services:**
   ```bash
   docker-compose up --build
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

4. **Stop the services:**
   ```bash
   docker-compose down
   ```

## API Endpoints

### Backend API (Port 3001)

- `GET /api/health` - Health check
- `POST /api/games` - Create a new game
- `GET /api/games/:gameId` - Get game state
- `POST /api/games/:gameId/move` - Make a move
- `POST /api/games/:gameId/reset` - Reset game
- `GET /api/games` - Get all games (debug)

### Example API Usage

```bash
# Create a new game
curl -X POST http://localhost:3001/api/games

# Make a move (position 0-8)
curl -X POST http://localhost:3001/api/games/{gameId}/move \
  -H "Content-Type: application/json" \
  -d '{"position": 0}'
```

## Development

### Running Locally (without Docker)

#### Backend
```bash
cd backend
npm install
npm start
```

#### Frontend
```bash
cd frontend
npm install
npm start
```

### Environment Variables

- `REACT_APP_API_URL`: Frontend API URL (default: http://localhost:3001)
- `NODE_ENV`: Node environment (production/development)
- `PORT`: Backend port (default: 3001)

## Docker Services

### Backend Service
- **Image**: Built from `backend/Dockerfile`
- **Port**: 3001
- **Environment**: Production Node.js environment
- **Volumes**: Code mounted for development

### Frontend Service
- **Image**: Built from `frontend/Dockerfile`
- **Port**: 3000
- **Environment**: React development server
- **Dependencies**: Waits for backend to be ready

### Network
- **Name**: `tic-tac-toe-network`
- **Type**: Bridge network for service communication

## Game Rules

1. Players alternate turns (X goes first)
2. Click on any empty cell to make a move
3. First player to get 3 in a row (horizontally, vertically, or diagonally) wins
4. If all cells are filled with no winner, it's a draw
5. Use "Reset Game" to restart the current game
6. Use "New Game" to create a completely new game

## Technologies Used

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **CORS**: Cross-origin resource sharing
- **UUID**: Unique identifier generation

### Frontend
- **React**: UI library
- **Axios**: HTTP client
- **CSS3**: Styling with animations and gradients

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration

## Troubleshooting

### Common Issues

1. **Port conflicts**: Make sure ports 3000 and 3001 are available
2. **Docker build fails**: Ensure Docker is running and you have sufficient disk space
3. **API connection issues**: Check that both services are running and the network is properly configured

### Logs
```bash
# View logs for all services
docker-compose logs

# View logs for specific service
docker-compose logs backend
docker-compose logs frontend
```

### Rebuilding
```bash
# Force rebuild all services
docker-compose up --build --force-recreate

# Rebuild specific service
docker-compose up --build backend
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with Docker Compose
5. Submit a pull request

## License

This project is open source and available under the MIT License.
