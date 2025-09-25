const express = require("express");
const cors = require("cors");
require("dotenv").config();



const connectDB = require("./config/db");
const productRoutes = require("./router/product.router");
const cartRoutes = require("./router/cart.router")


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connection
connectDB();

// Routing
app.use("/api/products", productRoutes)
app.use("/api/cart", cartRoutes);




const PORT = process.removeListener.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))