import {User} from './constants.js';

declare global {
  namespace Express {
    interface Request {
      user?: User
    }
  }
}