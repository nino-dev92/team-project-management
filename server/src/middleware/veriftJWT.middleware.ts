import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import Users from "../models/Users";
import ApiError from "../utils/ApiError";
import logger from "../logger/logger";
import env from "../config/env";

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        role: string;
      };
    }
  }
}

type JWTPayload = {
  userId: string;
  role: string;
};

const verifyJWT = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      throw new ApiError("Authorization token required", 401);
    }

    const decoded = jwt.verify(token, env.ACCESS_TOKEN_SECRET) as JWTPayload;

    const user = await Users.findById(decoded.userId);

    if (!user) {
      throw new ApiError("User not found", 401);
    }

    req.user = {
      userId: user._id as string,
      role: user.role as string,
    };

    next();
  } catch (error) {
    logger.error("JWT verification failed", {
      error,
      path: req.originalUrl,
      method: req.method,
    });

    next(error);
  }
};

export default verifyJWT;
