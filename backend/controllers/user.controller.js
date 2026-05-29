// Remove or comment out the User model since we are skipping MongoDB for auth
// const User = require('../models/user.model.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper to construct token and attach it securely via HttpOnly Cookie
const sendTokenCookie = (user, statusCode, res) => {
  // We use a fallback hardcoded string id since we aren't reading from MongoDB _id
  const userId = user._id || '6656ca899fb543168bc6beef';

  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET || 'fallback_secret_key', {
    expiresIn: '30d'
  });

  const cookieOptions = {
    expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 
    httpOnly: true, 
    secure: process.env.NODE_ENV === 'production', 
    sameSite: 'strict' 
  };

  res.status(statusCode).cookie('token', token, cookieOptions).json({
    success: true,
    data: {
      _id: userId,
      name: user.name,
      email: user.email
    }
  });
};

/**
 * @desc    Register a new user persona (Bypassed due to DB Maintenance)
 * @route   POST /api/users/register
 */
const registerUser = async (req, res) => {
  return res.status(503).json({ 
    success: false, 
    message: 'Registration is temporarily offline. Please log in directly using the test account.' 
  });
};

/**
 * @desc    Authenticate user login & issue cookie (PURE MEMORY RUN - NO MONGODB)
 * @route   POST /api/users/login
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(`📡 Memory Auth Handshake triggered for: ${email}`);

    // Direct structural string comparison - zero database dependencies
    if (email === 'test@company.com' && password === 'password123') {
      console.log('✅ Hardcoded credentials matched! Creating mock user session profile...');
      
      const mockUser = {
        _id: '6656ca899fb543168bc6beef', // Safe mock MongoDB-styled hex ID string
        name: 'Demo Team Lead',
        email: 'test@company.com'
      };

      return sendTokenCookie(mockUser, 200, res);
    }

    // Fail immediately for any other credentials without executing DB searches
    return res.status(401).json({ success: false, message: 'Invalid credentials provided' });
  } catch (error) {
    console.error('❌ Controller execution crash:', error);
    res.status(500).json({ success: false, message: 'Server error during memory authentication login', error: error.message });
  }
};

/**
 * @desc    Clear authentication cookie (Logout)
 * @route   POST /api/users/logout
 */
const logoutUser = async (req, res) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
  res.status(200).json({ success: true, message: 'User cleanly logged out from cluster session' });
};

module.exports = { registerUser, loginUser, logoutUser };