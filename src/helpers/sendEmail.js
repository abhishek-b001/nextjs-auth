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
    let transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASSWORD,
      },
    });

    const mailOptions = {
      from: "test@gmail.com",
      to: email,
      subject:
        emailType == "VERIFY" ? "Verify your email" : "Reset your password",
      html: `
        <p>
            Click 
            <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">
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
    console.log("Message sent:", mailResponse.id);

    return mailResponse;
  } catch (error) {
    console.log(error);
  }
};
