import nodemailer from "nodemailer";

const testAccount = await nodemailer.createTestAccount();

const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
        user: testAccount.user,
        pass: testAccount.pass,
    },
});

export async function sendWelcomeEmail(email) {
    const info = await transporter.sendMail({
        from: '"Floorplanner" <noreply@floorplanner.com>"',
        to: email,
        subject: "Welcome!",
        text: "Welcome to Floorplanner! Your account has been created",
    });

    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
}