import * as nodemailer from "nodemailer";

export function createEmailTransporter(smtpConfig: {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}): nodemailer.Transporter {
  return nodemailer.createTransport(smtpConfig);
}

export function sendEmail(
  transporter: nodemailer.Transporter,
  mailOptions: {
    from: string;
    to: string;
    subject: string;
    text: string;
  },
): Promise<void> {
  return transporter
    .sendMail(mailOptions)
    .then(() => {})
    .catch((error) => {
      console.error("Error sending email:", error);
      throw error;
    });
}
