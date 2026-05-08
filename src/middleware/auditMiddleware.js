import { logAction } from '../services/audit.service.js';

export const auditMiddleware = async (req, res, next) => {
  const criticalMethods = ['POST', 'PUT', 'DELETE', 'PATCH'];
  if (criticalMethods.includes(req.method)) {
    const userId = req.user?.id || 'SYSTEM';
    const action = `${req.method} ${req.url}`;
    const targetId = req.params.id || null;
    
    // Async log to avoid blocking the request
    logAction(userId, action, targetId, { body: req.body, query: req.query }).catch(console.error);
  }
  next();
};
