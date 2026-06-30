import {Router} from 'express';
import {register, login, logout, getMe} from '../controllers/authController';
import { validate } from '../middleware/validate';
import { protect } from '../middleware/protect';
import { registerSchema, loginSchema } from '../validation/authValidation';

const authRouter = Router();

authRouter.post('/register', validate(registerSchema), register); //register doesn't need protection

authRouter.post('/login', validate(loginSchema), login);

authRouter.get('/me', protect, getMe);

authRouter.post('/logout', logout);

export default authRouter;