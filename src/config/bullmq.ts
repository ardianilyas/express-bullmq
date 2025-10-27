import { QueueOptions } from "bullmq";
import { redis } from "./redis";

export const bullmqConfig: QueueOptions = {
    connection: redis,
    prefix: "app-queue",
};