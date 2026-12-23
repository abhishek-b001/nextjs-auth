import nodemailer from "nodemailer";
import bcryptjs from "bcryptjs";
import User from "@/models/userModel";
import { connectMongo } from "@/dbConfig/dbConfig";

connectMongo();

export const sendEmail = async ({ email, emailType, userId }) => {
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10);
    if (emailType == "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 1 * 60 * 60 * 1000,
      });
    } else if (emailType == "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 1 * 60 * 60 * 1000,
      });
    }

    // Mail trap to send mails.
    const transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 587,
      secure: false,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASSWORD,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      dnsTimeout: 10000,
    });

    await transport.verify();
    console.log("SMTP connection successful!");

    const link =
      emailType == "VERIFY"
        ? `${process.env.DOMAIN}/verifyemail?token=${hashedToken}`
        : `${process.env.DOMAIN}/setpassword?token=${hashedToken}`;

    const mailOptions = {
      from: process.env.EMAIL_ID,
      to: email,
      subject:
        emailType == "VERIFY" ? "Verify your email" : "Reset your password",
      html: `
        <p>
            Click 
            
            <a href=${link}>
                here
            </a> 
            to 
                ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browser. 
        </p>
        `,
    };

    const mailResponse = await transport.sendMail(mailOptions);
    console.log(mailResponse);
    console.log("Message sent:", mailResponse.messageId);

    return mailResponse;
  } catch (error) {
    console.error("Email send failed:", error);
    throw error;
  }
};
