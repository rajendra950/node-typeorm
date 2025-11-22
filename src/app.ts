import 'reflect-metadata';
import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import swaggerUi from 'swagger-ui-express';
import config from './environment';
import { logConsole } from './utils/logger';
import { responseTimeMiddleware } from './middlewares/responseTimeMiddleware';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';
import { apiLimiter } from './middlewares/rateLimiter';
import authRouter from './application/auth/auth.module';
import userRouter from './application/user/user.module';
const swaggerDocument = require('../swagger.json');

const app: Express = express();

// Security Middlewares
app.use(helmet());
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true,
}));

// Body Parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression
app.use(compression());

// Response Time Middleware (only for local/dev)
if (config.ENABLE_RESPONSE_TIME) {
  app.use(responseTimeMiddleware);
}

// Rate Limiting
app.use('/api', apiLimiter);

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);

// Root Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Node TypeORM Enterprise API',
    version: '1.0.0',
    documentation: '/api-docs',
  });
});

// 404 Handler
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

export default app;

