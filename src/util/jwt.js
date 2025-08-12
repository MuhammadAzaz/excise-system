import { secretKey } from "../constants/envVars";
import jwt from "jsonwebtoken";

export const signJwt = (payload) => {
  console.log("secret key.........", secretKey);
  console.log("payload...........", payload);
  const token = jwt.sign(payload, secretKey, { expiresIn: "7d" });
  return token;
};

export const verifyToken = (token) => {
  return jwt.verify(token, secretKey);
};