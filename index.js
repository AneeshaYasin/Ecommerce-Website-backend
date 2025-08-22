// import os from 'os'
// import fs from 'fs'

import express from "express"
import connectDB from "./db/database.js";
import userroute from './routes/userRoute.js'
import productroute from './routes/productRoute.js'
import blogroute from './routes/blogRoute.js'
import shippingroute from "./routes/shippingRouter.js";
import reviewroute from "./routes/reviewRoute.js";
import wishlistroute from "./routes/wishlistRoute.js";
import addtocartroute from "./routes/addtocartRoute.js";
import orderroute from "./routes/orderRoute.js";
import categoryroute from "./routes/categoryRoute.js";
import cors from 'cors'
import { fileURLToPath } from "url";
import path from 'path'


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express()

app.use(express.json())
app.use(cors())

connectDB()

const port = process.env.PORT || 5000;



app.listen(port, () => {
    console.log(`Server is up and running on port ${port}`)
})

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/v1", userroute)
app.use("/api/v1", productroute)
app.use("/api/v1", blogroute)
app.use("/api/v1", shippingroute)
app.use("/api/v1", reviewroute)
app.use("/api/v1", wishlistroute)
app.use("/api/v1", orderroute)
app.use("/api/v1", addtocartroute)
app.use("/api/v1", categoryroute)

















// console.log(os.freemem()) //free memory
// console.log(os.arch()) //architecture of our os like 64bit
// console.log(os.totalmem()) //total memory
// console.log(os.hostname())// system's hostname
// console.log(os.platform())//to check with platform we use means which os we use
// console.log(os.userInfo())// system's name


// //async
// console.log("starting fs")//first run this

// fs.writeFileSync("muskan.txt", "Muskan is a good girl") //then whenever the file is created it stops here for file
// console.log("ending")// after file created it runs

// //synchronous
// console.log("starting")// first run this
// fs.writeFile("muskan.text2", "Im a Full stack devloper", () => {
//     console.log("done")//its not wait here for file creation its run next then after that it runs
//     fs.readFile("muskan.txt", (error, data) => {
//         console.log(error, data.toString()) //use to read file data in string( readable form)
//     })
// })
// fs.appendFile("muskan.txt2", "muskkaaann", (e, d) => {
// console.log(d,e)
// })
// console.log("ending")