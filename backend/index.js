const express = require('express');
const mongoose = require('mongoose');
const Razorpay = require("razorpay");
const dotenv = require("dotenv");
require('dotenv').config();  // Load environment variables
// const router = require('./myRoute');
const cors = require("cors");
const app = express();
const port = 3000;
const categoryRoutes = require("./routes/category");
const productRoutes = require("./routes/product");
const customerRoutes = require("./routes/customer");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/order");
const reviewRoutes = require("./routes/review");

// for  report
const User = require('./db/user');
const Product = require('./db/product');
const Order = require('./db/order')
// 

// for payment method 
// const dotenv = require("dotenv");
// dotenv.config();
// const paymentRoutes = require("./routes/payment");

//
// for payment method 
// app.use("/api/payment", paymentRoutes);
//

const { verifyToken,isAdmin } = require('./middleware/auth-middleware');

app.use(cors());
app.use(express.json());

app.get ("/",(req,res) => {
    res.send("Home");
})

app.use("/category", verifyToken, isAdmin, categoryRoutes);
app.use("/orders", verifyToken, orderRoutes);
app.use("/products", verifyToken, productRoutes);//isAdmin cancelled
app.use("/customer", verifyToken, customerRoutes);
app.use("/wishlists", verifyToken, customerRoutes);
app.use("/review", reviewRoutes);
app.use("/auth", authRoutes);

//img upload
app.use('/proImages', express.static('D:/proImages'));

app.get('/get-image/:filename', (req, res) => {
    const filename = req.params.filename;
    res.sendFile(path.join('D:/proImages', filename));
});

//

app.listen(port, function (error) {
        if (error) {
            console.log('error');
        }
        else {
            console.log("Server Started");
        }
    });

// API for user report
// ✅ GET Users with Filtering (Gender & City)
app.get('/users', async (req, res) => {
    try {
      let query = {};
  
      // ✅ Apply filters if provided
      if (req.query.gender) query.gender = req.query.gender;
      if (req.query.city) query.city = { $regex: req.query.city, $options: 'i' }; // Case-insensitive search
  
    //   console.log('Filter Query:', query); // ✅ Debugging
  
      const users = await User.find(query);
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  });
//

// API for product report
app.get('/productsReport', async (req, res) => {
  try {
    console.log('Received Query Params:', req.query); // ✅ Log incoming params

    let query = {};

    // ✅ Apply filters if present
    // if (req.query.category) query.category = req.query.category;
    if (req.query.prodId) query.prodId = { $regex: req.query.prodId, $options: 'i' };
    // if (req.query.DhotarColor) query.DhotarColor = req.query.DhotarColor;
    if (req.query.DhotarColor) query.DhotarColor = { $regex: req.query.DhotarColor, $options: 'i' };
    // if (req.query.UparnColor) query.UparnColor = req.query.UparnColor;
    if (req.query.UparnColor) query.UparnColor = { $regex: req.query.UparnColor, $options: 'i' };
    if (req.query.isNewModel) query.isNewModel = req.query.isNewModel === 'true';

  // Handle minPrice and maxPrice correctly
 // ✅ Correct Price Filter
    if (req.query.minPrice && !isNaN(req.query.minPrice)) {
      query.Price = { $gte: Number(req.query.minPrice) };
    }
    if (req.query.maxPrice && !isNaN(req.query.maxPrice)) {
      if (!query.Price) query.Price = {};
      query.Price.$lte = Number(req.query.maxPrice);
    }


    console.log('Generated MongoDB Query:', JSON.stringify(query, null, 2)); // ✅ Debug MongoDB query

    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
});

// API for order report
app.get('/ordersReport', async (req, res) => {
  try {
    console.log('Received Query Params:', req.query); 

    let query = {};
 // Filter by customer name (Case-insensitive search)
 if (req.query.customerName) {
  const users = await User.find({
    name: { $regex: req.query.customerName, $options: "i" }, // Case-insensitive search
  });

  const userIds = users.map(user => user._id); // Get user IDs matching the name
  query.userId = { $in: userIds }; // Filter orders where userId is in the matched users
}
    // if (req.query.paymentType) query.paymentType = req.query.paymentType;
    if (req.query.paymentType) query.paymentType = { $regex: req.query.paymentType, $options: 'i' };

    // if (req.query.status) query.status = req.query.status;
    if (req.query.status) query.status = { $regex: req.query.status, $options: 'i' };


    // Filter by a single date (ignoring time)
    if (req.query.date) {
      const date = new Date(req.query.date);
      const nextDay = new Date(date);
      nextDay.setDate(date.getDate() + 1);

      query.date = {
        $gte: date, // Start of the given day
        $lt: nextDay, // Before the next day starts
      };
    }

    console.log('Generated MongoDB Query:', JSON.stringify(query, null, 2)); 

    // 🔥 Populate userId field with user details
    const orders = await Order.find(query).populate("userId", "name email mobileNo");

    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
});

// API for selling report
app.get("/sellingReport", async (req, res) => {
  try {
    console.log("Received Query Params:", req.query);

    let query = {};
    if (req.query.userId) query.userId = req.query.userId;
    if (req.query.paymentType) query.paymentType = req.query.paymentType;
    if (req.query.status) query.status = req.query.status;
    if (req.query.date) {
      let startOfDay = new Date(req.query.date);
      startOfDay.setHours(0, 0, 0, 0);
      let endOfDay = new Date(req.query.date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    }

    console.log("Generated MongoDB Query:", JSON.stringify(query, null, 2));

    // Fetch orders with user details
    const orders = await Order.find(query).populate("userId");

    // Process and format the orders with item details
    const processedOrders = await Promise.all(
      orders.map(async (order) => {
        let totalOrderPrice = 0;

        const items = order.items.map((item) => {
          try {
            console.log("Processing Item:", item);

            let product = item.product ? item.product : null;

            if (!product) {
              console.warn("❌ Product not found in item:", item);
              return {
                itemName: "Unknown Item",
                quantity: item.quantity || 1,
                price: 0,
                totalPrice: 0,
              };
            }

            console.log(`✅ Product Found: ${product.name}, Price: ${product.Price}`);

            let itemName = product.name;
            let price = product.Price;
            let quantity = item.quantity || 1;
            let totalPrice = price * quantity;

            totalOrderPrice += totalPrice;

            return {
              itemName,
              quantity,
              price,
              totalPrice,
            };
          } catch (error) {
            console.error("Error processing item:", error);
            return {
              itemName: "Unknown Item",
              quantity: item.quantity || 1,
              price: 0,
              totalPrice: 0,
            };
          }
        });

        return {
          userName: order.userId?.fullName || "N/A",
          userEmail: order.userId?.email || "N/A",
          userMobile: order.userId?.mobileNo || "N/A",
          date: order.date,
          status: order.status,
          paymentType: order.paymentType,
          totalOrderPrice,
          items,
        };
      })
    );

    console.log("Processed Orders:", JSON.stringify(processedOrders, null, 2));
    res.json(processedOrders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

//

async function db() {
        try {
            const res = await mongoose.connect("mongodb://127.0.0.1:27017/class_Project_New");
            console.log(res.STATES.connected);
        }
        catch (error) {
            console.log(error.message);
        }
    }

db();

