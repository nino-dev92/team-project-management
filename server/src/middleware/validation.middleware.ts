import { Request, Response, NextFunction } from "express";
import Joi from "joi";
import logger from "../logger/logger";

const validate = (schema: Joi.ObjectSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.validateAsync(req.body);
      next();
    } catch (error: any) {
      logger.error(error);
    }
  };
};

export default validate;
