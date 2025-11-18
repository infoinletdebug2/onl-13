import { Hono } from 'hono';
import { authMiddleware } from '../middleware/auth-middleware';
import authRoutes from './auth';
import crypto_holdingsRoutes from './crypto_holdings';

const app = new Hono();

/**
 * onl 13
 * Generated from catalog-based blueprint
 */

// Mount all routes
  app.route('/auth', authRoutes);
  app.route('/crypto_holdings', crypto_holdingsRoutes);

// Profile route (returns current user)
app.get('/profile', authMiddleware, async (c) => {
  try {
    const auth = c.get('auth');
    const db = c.get('db');

    if (!auth || !auth.userId) {
      return c.json({
        success: false,
        message: 'Not authenticated',
      }, 401);
    }

    const user = await db.auth.getUserById(auth.userId);

    if (!user) {
      return c.json({
        success: false,
        message: 'User not found',
      }, 404);
    }

    return c.json({
      success: true,
      data: { user },
    });
  } catch (error: any) {
    return c.json({
      success: false,
      message: error.message || 'Failed to get profile',
    }, 500);
  }
});

// Health check
app.get('/health', (c) => {
  return c.json({
    success: true,
    app: 'onl 13',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

export default app;
