const dotenv = require('dotenv')
dotenv.config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser'); // Import cookie parser
;
const connectDB = require('./config/db.js');
const userRouter = require('./routes/user.routes.js');
const meetingRouter = require('./routes/meeting.routes.js');



const app = express();

// Crucial: Update CORS configuration to accept cookies across cross-origin ports
app.use(cors({
  origin: 'http://localhost:5173', // Your Vite development server address
  credentials: true // Permits the storage and reception of HttpOnly cookies
}));

app.use(express.json());
app.use(cookieParser()); // Register cookie-parser middleware layer

connectDB();

// API Endpoints
app.use('/api/users', userRouter);
app.use('/api/meetings', meetingRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Secure Server sprinting on port ${PORT}`));