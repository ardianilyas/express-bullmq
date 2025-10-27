import { logger } from "../../libs/logger";
import { EmailJobData } from "./email.types";

export class EmailService {
    async sendEmail(data: EmailJobData) {
        logger.info(`Sending email to ${data.to}`);
        // sending email logic here
        await new Promise((r) => setTimeout(r, 1000));
        logger.info(`Email sent to ${data.to}`);
    }
}