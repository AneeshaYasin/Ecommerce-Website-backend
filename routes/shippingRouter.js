import express from 'express'
import { CreateShipping, DeleteShipAddress, GetAllShippings, GetShippingById, UpdateShipping } from '../controllers/shippingcontroller.js'
import { AuthenticateUser, authorizeRole } from '../middleware/middleware.js'

const shippingRouter = express.Router()
shippingRouter.post("/shipping", AuthenticateUser, authorizeRole("User"), CreateShipping)
shippingRouter.get("/allShippingAddress", AuthenticateUser,  GetAllShippings)
shippingRouter.get("/shipping/:shippingId", AuthenticateUser, authorizeRole("User"), GetShippingById)
shippingRouter.put("/update/shipping/:shippingId", AuthenticateUser, authorizeRole("User"), UpdateShipping)
shippingRouter.delete("/delete/shipping/:shippingId", AuthenticateUser, authorizeRole("User"), DeleteShipAddress)

export default shippingRouter
