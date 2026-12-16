import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendWelcomeEmail(email) {
  const info = await transporter.sendMail({
    from: '"Floorplanner" <noreply@floorplanner.example>',
    to: email,
    subject: "Welcome!",
    text: "Welcome to Floorplanner! Your account has been created",
  });
}
