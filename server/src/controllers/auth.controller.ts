import { Request, Response } from "express";
import { asyncHandler } from "../utils/AsyncHandler";
import * as authService from "../service/auth.service";

export const registerUser = asyncHandler(
  async (req: Request, res: Response) => {
    const data = req.body;

    const registeredUser = await authService.registerUser(data);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: registeredUser,
    });
  },
);
