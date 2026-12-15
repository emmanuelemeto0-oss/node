require("dotenv").config();
const nodemailer = require("nodemailer");

const requiredSettings = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "EMAIL_FROM", "EMAIL_TO"];
const missingSettings = requiredSettings.filter((key) => !process.env[key]);

if (missingSettings.length > 0) {
  console.error(`Missing email settings in .env: ${missingSettings.join(", ")}`);
  process.exit(1);
}

const port = Number(process.env.SMTP_PORT || 587);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendPracticeEmail() {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: "My Node.js practice email",
      text: "Hello! This is a test email sent from my Node.js exercise.",
    });
    console.log("Email sent successfully. Message ID:", info.messageId);
  } catch {
    console.error("Email sending failed. Check your SMTP settings and provider app-password requirements.");
    process.exitCode = 1;
  }
}

sendPracticeEmail();
