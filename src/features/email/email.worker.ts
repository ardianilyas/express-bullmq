import { Job } from "bullmq";
import { createWorker } from "../../libs/queue";
import { EmailJobData } from "./email.types";
import { EmailService } from "./email.service";

export const emailWorker = createWorker("email", async (job: Job) => {
    const data = job.data as EmailJobData;
    const service = new EmailService();
    await service.sendEmail(data);
});