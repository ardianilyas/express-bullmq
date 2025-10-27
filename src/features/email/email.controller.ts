import { Request, Response } from "express";
import { emailQueue } from "./email.queue";

export class EmailController {
    static async send(req: Request, res: Response) {
        const { to, subject, body } = req.body;
        await emailQueue.add("send", { to, subject, body });
        res.status(201).json({ message: "Email queued successfully" });
    }
}