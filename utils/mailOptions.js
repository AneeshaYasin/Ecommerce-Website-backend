import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config()

export async function sendLoginSuccessEmail(userEmail) {
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "muskkaan24@gmail.com",
            pass: process.env.PASS
        }

    });
    console.log(process.env.PASS)
    let mailOptions = {
        from: 'muskkaan24@gmail.com',
        to: userEmail,
        subject: "Login Successful",
        text: "you are logged In successfully",
        html: `<p>Hello,</p>
               <p>You have successfully logged in at <b>${new Date().toLocaleString()}</b></p>`
    };
    return transporter.sendMail(mailOptions);
}

export async function ResetpasswordEmail(userEmail, token) {
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "muskkaan24@gmail.com",
            pass: process.env.PASS
        }

    });
    console.log(process.env.PASS)
    let mailOptions = {
        from: 'muskkaan24@gmail.com',
        to: userEmail,
        subject: "Reset Password",
        html: `Here is your reset password link: 
       <a href="${process.env.FRONTEND_URL}/reset-password/${token}">
         Reset Password
       </a>`
    };
    return transporter.sendMail(mailOptions);
}

export async function SendContactMessage({ UserName, Email, Message }) {
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "muskkaan24@gmail.com",
            pass: process.env.PASS,
        },
    });

    if (!process.env.HOST_MAIL) {
        throw new Error("HOST_MAIL is not defined in .env");
    }

    let mailOptions = {
        from: `"${UserName}" <${Email}>`, 
        to: process.env.HOST_MAIL,       
        subject: `New Contact Message from ${UserName}`,
        text: `Name: ${UserName}\nEmail: ${Email}\nMessage: ${Message}`,
    };

    return transporter.sendMail(mailOptions);
}
