import express from 'express'
import { AuthenticateUser, authorizeRole } from '../middleware/middleware.js';
import { ChangePassword, Deleteuser, Getuser, GetuserbyId, LoginUser, sendContactMessage, SendResetPasswordEmail, Signupuser, UpdateUser } from '../controllers/usercontroller.js'
import upload from '../uploads/multer.js'

const userRouter = express.Router()

// Public routes
userRouter.post("/signup", upload.single("Avatar"), Signupuser)
userRouter.post("/login", LoginUser)
userRouter.post("/resetpass", SendResetPasswordEmail)
userRouter.post("/changepass/:token", ChangePassword)
userRouter.post('/contact', sendContactMessage)
// Admin only routes
userRouter.get("/allusers", AuthenticateUser, authorizeRole("Admin"), Getuser)
userRouter.delete("/delete/user/:userId", AuthenticateUser, authorizeRole("Admin"), Deleteuser)
// User or Admin routes
userRouter.get("/user/:userId", AuthenticateUser, authorizeRole("User", "Admin"), GetuserbyId)
userRouter.put("/update/user/:userId", AuthenticateUser, authorizeRole("User", "Admin"), upload.single("Avatar"), UpdateUser)

export default userRouter
