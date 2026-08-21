import jwt from "jsonwebtoken";
import logger from "../logger/logger";

export const generateAccessToken = async (data: any) => {
  const { userId, role } = data;

  try {
    const accessToken = await jwt.sign(
      { userId, role },
      process.env.ACCESS_TOKEN_SECRET as string,
      { expiresIn: "15m" },
    );
    return accessToken;
  } catch (error: any) {
    logger.error(error);
  }
};

export const generateRefreshToken = async (data: any) => {
  const { userId, role } = data;

  try {
    const refreshToken = await jwt.sign(
      { userId, role },
      process.env.ACCESS_TOKEN_SECRET as string,
      { expiresIn: "7d" },
    );
    return refreshToken;
  } catch (error: any) {
    logger.error(error);
  }
};
