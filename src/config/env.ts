import dotenv from "dotenv";
dotenv.config();

export const env = {
    PORT: process.env.PORT || 8000,
    REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",
}