import { Queue, Worker } from "bullmq";
import { bullmqConfig } from "../config/bullmq";
import { logger } from "./logger";

export function createQueue(name: string) {
    return new Queue(name, bullmqConfig);
}

export function createWorker(name: string, processor: (job: any) => Promise<void>) {
    const worker = new Worker(name, processor, bullmqConfig);

    worker.on("completed", (job) => {
        logger.info(`Job ${job.id} in ${name} completed`);
    });
    worker.on("failed", (job, err) => {
        logger.error(`Job ${job?.id} in ${name} failed: ${err.message}`);
    });

    return worker;
}