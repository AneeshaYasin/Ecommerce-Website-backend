import Usermodel from '../models/usermodel.js';
import User from '../models/usermodel.js'
import { accesstoken, comparePassword, hashPassword } from "../utils/helperfunc.js";
import { ResetpasswordEmail, SendContactMessage, sendLoginSuccessEmail } from '../utils/mailOptions.js';
import bcrypt from 'bcrypt'

export const Signupuser = async (req, res) => {
    try {
        const { UserName, Email, Password, Address, Phone, Role } = req.body
        if (!UserName || !Email || !Password || !Address || !Phone || !Role) {
            return res.status(400).json({ msg: "fields required" })
        }
        console.log(req.body)
        const user = await User.findOne({ Email })
        if (user) {
            return res.status(404).json("Email already exist")
        }
        const hashedPassword = await hashPassword(Password)
        console.log(hashedPassword)
        if (!hashedPassword) {
            return res.status(500).json({ message: "Error hashing password" });
        }
        const newuser = new User({ UserName, Email, Password: hashedPassword, Address, Phone, Avatar: `/uploads/${req.file.filename}`, Role })
        await newuser.save();
        res.status(201).json({ msg: "User signup successfully", newuser })
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Internal server error" })
    }
}
export const LoginUser = async (req, res) => {
    const { Email, Password } = req.body;

    try {
        const user = await User.findOne({ Email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await comparePassword(Password, user.Password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }
        const token = await accesstoken({
            id: user._id,
            email: user.Email,
            role: user.Role
        });

        try {
            await sendLoginSuccessEmail(user.Email);
        } catch (emailErr) {
            console.error("Email send failed:", emailErr.message);
        }

        res.status(200).json({
            message: "Login successful",
            user,
            token
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

export const Getuser = async (req, res) => {
    try {
        const finduser = await User.find({})
        res.status(200).json(finduser)
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Internal server error" })
    }
}

export const GetuserbyId = async (req, res) => {
    try {
        const { userId } = req.params;
        if (!userId) {
            res.status(400).json("userId required")
        }
        const getuser = await User.findById(userId)
        if (!getuser) {
            return res.status(404).json("user not found")
        }
        res.status(200).json(getuser)
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Internal server error" })
    }
}
export const Deleteuser = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findByIdAndDelete(userId);
        if (!user) {
            return res.status(404).json("user not found")
        }
        res.status(200).json("user deconsted successfully")
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Internal server error" })
    }
}

export const UpdateUser = async (req, res) => {
    const { userId } = req.params;
    try {
        const changes = req.body;
        if (!changes) {
            return res.status(404).json("Changes required")
        }
        if (req.file) {
            changes.Avatar = `/uploads/${req.file.filename}`;
        }
        const updateduser = await User.findByIdAndUpdate(userId, changes, { new: true });
        if (!updateduser) {
            return res.status(404).json("user not found")
        }
        res.status(200).json("user updated successfully")
    } catch (error) {
        console.log(error)
        res.status(500).json("internal server error")
    }
}

export const SendResetPasswordEmail = async (req, res) => {
    const { Email } = req.body;
    try {
        const user = await User.findOne({ Email });
        if (!user) {
            return res.status(404).json({ mesage: " admin not found with this email" });
        }
        const token = accesstoken({ id: user._id, email: Email });
        try {
            await ResetpasswordEmail(user.Email, token);
        } catch (emailErr) {
            console.error("Email send failed:", emailErr.message);
        }
        return res.status(200).json({ mesage: "email send sucessfully", token: token });
    } catch (error) {
        console.log(error.message);
        return res
            .status(500)
            .json({ message: "intervel server error", error: error.message });
    }
};

export const ChangePassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { newPassword } = req.body;
        // Token verify
        const decoded = await accesstoken(token);
        if (!decoded) {
            return res.status(400).json({ message: "Invalid or expired token" });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        // Update in DB
        const updatedUser = await User.findByIdAndUpdate(decoded.userId, { newPassword: hashedPassword }, { new: true }
        );
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "Password updated successfully" });
    } catch (error) {
        console.error("Error in changePassword:", error);
        res.status(500).json({ message: "Server error" });
    }
};


export const sendContactMessage = async (req, res) => {
    const { UserName, Email, Message } = req.body;

    try {
        // Call the separate mail function
        await SendContactMessage({ UserName, Email, Message });

        res.status(200).json({ message: 'Message sent successfully!' });
    } catch (error) {
        console.error("Error sending message: ", error);
        res.status(500).json({ message: 'Failed to send message. Please try again later.', error: error.message });
    }
};
