import { Router } from "express";
import { EmailController } from "../features/email/email.controller";

const router = Router();

router.post("/send", EmailController.send);

export default router;