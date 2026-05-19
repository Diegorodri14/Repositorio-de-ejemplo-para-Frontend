import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/ChivoPets",
  JWT: {
    secret: process.env.JWT_SECRET || process.env.JWT_Secret_Ket || "chivo-pets-dev-secret",
  },
};
