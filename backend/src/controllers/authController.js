import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import User from '../models/User.js';

function signToken(userId) {
  return jwt.sign({ id: userId }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn
  });
}

function sendAuthCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

function serializeUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role
  };
}

export const register = asyncHandler(async (req, res) => {
  const { username, email, password, role } = req.body;
  const requestedRole = role === 'admin' ? 'admin' : 'user';

  const user = await User.create({
    username,
    email,
    password,
    role: requestedRole
  });

  const token = signToken(user._id);
  sendAuthCookie(res, token);

  res.status(201).json({ user: serializeUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = signToken(user._id);
  sendAuthCookie(res, token);

  res.json({ user: serializeUser(user) });
});

export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: serializeUser(req.user) });
});
