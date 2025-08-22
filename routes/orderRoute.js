import express from 'express'
import { CreateOrder, DeleteOrder, GetOrderById, GetAllOrders, UpdateOrder } from '../controllers/ordercontroller.js'
import { AuthenticateUser, authorizeRole } from '../middleware/middleware.js'


const orderRouter = express.Router()
orderRouter.post("/order", AuthenticateUser, authorizeRole("User"), CreateOrder)
orderRouter.get("/allorders", AuthenticateUser, authorizeRole("User"), GetAllOrders)
orderRouter.get("/order/:orderId", AuthenticateUser, authorizeRole("User"), GetOrderById)
orderRouter.put("/update/order/:orderId", AuthenticateUser, authorizeRole("User"), UpdateOrder)
orderRouter.delete("/delete/order/:orderId", AuthenticateUser, authorizeRole("User"), DeleteOrder)

export default orderRouter