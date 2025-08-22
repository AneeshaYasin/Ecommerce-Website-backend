import express from 'express'
import { CreateShipping, DeleteShipAddress, GetAllShippings, GetShippingById, UpdateShipping } from '../controllers/shippingcontroller.js'
import { AuthenticateUser, authorizeRole } from '../middleware/middleware.js'

const shippingRouter = express.Router()
shippingRouter.post("/shipping", AuthenticateUser, authorizeRole("User"), CreateShipping)
shippingRouter.get("/allShippingAddress", AuthenticateUser, authorizeRole("Admin"), GetAllShippings)
shippingRouter.get("/shipping/:shippingId", AuthenticateUser, authorizeRole("User", "Admin"), GetShippingById)
shippingRouter.put("/update/shipping/:shippingId", AuthenticateUser, authorizeRole("User", "Admin"), UpdateShipping)
shippingRouter.delete("/delete/shipping/:shippingId", AuthenticateUser, authorizeRole("User", "Admin"), DeleteShipAddress)

export default shippingRouter
