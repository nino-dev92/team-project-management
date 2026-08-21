import express from "express";
import * as authController from "../controllers/auth.controller";
import validate from "../middleware/validation.middleware";
import userValidatorSchema from "../validators/auth.validator";

const router = express.Router();

router.post(
  "/signup",
  validate(userValidatorSchema),
  authController.registerUser,
);

export default router;
