import Users from "../models/Users";
import ApiError from "../utils/ApiError";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt";
import { ROLES } from "../constants/roles";
import bcrypt from "bcrypt";

type UserDTO = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
};

type LoginDTO = {
  email: string;
  password: string;
};

export const registerUser = async (data: UserDTO) => {
  const { firstName, lastName, email, password, role } = data;

  let registeredRole: string;
  if (role === "worker") registeredRole = ROLES.WORKER;
  if (role === "manager") registeredRole = ROLES.MANAGER;
  if (role === "admin") registeredRole = ROLES.ADMIN;
  else registeredRole = ROLES.WORKER;

  const exists = await Users.findOne({ email });

  if (exists) throw new ApiError("User with email already exists", 409);

  const newUser = await Users.create({
    firstName,
    lastName,
    email,
    password,
    role,
  });

  return {
    firstName: newUser.firstName,
    lastName: newUser.lastName,
    email: newUser.email,
    role: newUser.role,
  };
};

export const login = async (data: LoginDTO) => {
  const { email, password } = data;

  const user = await Users.findOne({ email });

  if (!user) throw new ApiError("Invalid credentials", 422);

  const verifyPassword = await bcrypt.compare(
    password,
    user.password as string,
  );

  if (!verifyPassword) throw new ApiError("Invalid credentials", 422);

  const accessToken = generateAccessToken({
    userId: user._id,
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    userId: user._id,
    role: user.role,
  });

  return {
    user: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  };
};
