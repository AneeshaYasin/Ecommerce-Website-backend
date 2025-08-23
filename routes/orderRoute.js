import express from 'express'
import { CreateOrder, DeleteOrder, GetOrderById, GetAllOrders, UpdateOrder } from '../controllers/ordercontroller.js'
import { AuthenticateUser, authorizeRole } from '../middleware/middleware.js'


const orderRouter = express.Router()
orderRouter.post("/order", AuthenticateUser,  CreateOrder)
orderRouter.get("/allorders", AuthenticateUser, authorizeRole("Admin"), GetAllOrders)
orderRouter.get("/order/:orderId", AuthenticateUser, authorizeRole("Admin"), GetOrderById)
orderRouter.put("/update/order/:orderId", AuthenticateUser, authorizeRole("Admin"), UpdateOrder)
orderRouter.delete("/delete/order/:orderId", AuthenticateUser, authorizeRole("Admin"), DeleteOrder)

export default orderRouter