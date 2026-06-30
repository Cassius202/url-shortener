import jwt from "jsonwebtoken";
import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { createUser, findUserByEmail } from "../models/User";
import {RegisterInput, LoginInput} from '../validation/authValidation.js';

const generateToken = (userId: number, res: Response) => {
  const token = jwt.sign({userId}, process.env.JWT_SECRET!,
    {expiresIn: '5h'}
  );

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 5 * 60 * 60 * 1000 /* 5 hours */,
  })
}

export const register = async (req: Request, res: Response) => {
   try {
     const {email, password} = req.body as RegisterInput;

     const existingUser = await findUserByEmail(email);

     if (existingUser) {
       res.status(400).json({error: 'Email already exists'});
       return;
     }
     const user = await createUser(email, password);

     if (!user) {
       res.status(500).json({error: 'Error creating user'});
       return;
     }

     generateToken(user.id, res);

     res.status(201).json({id: user.id, email: user.email});
   } catch (e) {
     res.status(500).json({error: 'Something went wrong'});
     return;
   }
}

export const login = async (req: Request, res: Response) => {
  try {
    const {email, password} = req.body;

    const user = await findUserByEmail(email);
    
    if (!user) {
      res.status(400).json({error: 'Invalid email or password'});
      return;
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      res.status(400).json({error: 'Invalid email or password'});
      return;
    }
    generateToken(user.id, res); //this adds a cookie (jwt) to the response

    res.json({
      id: user.id,
      email: user.email,
    })

  } catch (e) {
    res.status(500).json({error: 'Something went wrong'});
    return;
  }
}

export const logout = async (req: Request, res: Response) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    // expires: new Date(0),
    maxAge: -1, 
  })

  res.json({message: 'Logged out successfully'});
}

export const getMe = async (req: Request, res: Response) => {
  res.json({
    id: req.user!.id,
    email: req.user!.email,
  })
}