import * as nodemailer from "nodemailer";

export default class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST!,
      port: parseInt(process.env.SMTP_PORT as string),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER!,
        pass: process.env.SMTP_PASS!,
      },
    });
  }

  public sendEmail(mailOptions: {
    to: string;
    subject: string;
    text: string;
    html?: string;
  }): Promise<void> {
    return this.transporter
      .sendMail({ ...mailOptions, from: process.env.SMTP_USER! })
      .then(() => {})
      .catch((error) => {
        console.error("Error sending email:", error);
        throw error;
      });
  }
}
