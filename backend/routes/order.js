// const express = require("express");
// const router = express.Router();
// const Razorpay = require("razorpay");
// const { getOrders,createPaymentOrder } = require("./../handelers/order-handler");

// router.get("", async (req, res) => {
//     const orders = await getOrders();
//     res.send(orders);
// });

// router.post("/create-payment", async (req, res) => {
//     try {
//         const { amount } = req.body;
//         const order = await createPaymentOrder(amount);
//         res.json(order);
//     } catch (error) {
//         res.status(500).send("Error creating Razorpay order");
//     }
// });

// //update stock

// router.post('/customer/orders', async (req, res) => {
//     try {
//         const { items, paymentType, address, totalAmount } = req.body;

//         // Check stock before placing order
//         for (let item of items) {
//             const stockUpdate = await updateStock(item.product._id, item.quantity);
//             if (!stockUpdate.success) {
//                 return res.status(400).json({ message: stockUpdate.message });
//             }
//         }

//         // Save order in DB (assuming Order model exists)
//         const order = new Order({
//             items,
//             paymentType,
//             address,
//             totalAmount,
//             date: new Date(),
//         });

//         await order.save();

//         res.json({ success: true, message: "Order placed successfully!" });
//     } catch (error) {
//         console.error("Error placing order:", error);
//         res.status(500).json({ success: false, message: "Error placing order" });
//     }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const { getOrders, createPaymentOrder ,updateOrderStatus} = require("./../handelers/order-handler");
const{updateStock}=require("./../handelers/product-handler")
const Product = require("../db/product"); // Ensure Product model is imported
const Order = require("../db/order"); // Ensure Order model is imported

// Get all orders
router.get("", async (req, res) => {
    const orders = await getOrders();
    res.send(orders);
});

router.post("/:id", async (req, res) => {
    const id = req.params.id;
    const status = req.body.status;
    await updateOrderStatus(id,status);
    res.send({message:"updated"});
})

// Create Razorpay Payment Order
router.post("/create-payment", async (req, res) => {
    try {
        const { amount } = req.body;
        const order = await createPaymentOrder(amount);
        res.json(order);
    } catch (error) {
        console.error("❌ Error creating Razorpay order:", error);
        res.status(500).send("Error creating Razorpay order");
    }
});

// 🔹 **Update Stock Function**
// async function updateStock(productId, purchasedQuantity) {
//     try {
//         const product = await Product.findById(productId);

//         if (!product) {
//             return { success: false, message: "Product not found" };
//         }

//         if (product.stock < purchasedQuantity) {
//             return { success: false, message: "Not enough stock available" };
//         }

//         // Reduce stock and save
//         product.stock -= purchasedQuantity;
//         await product.save();

//         return { success: true, message: "Stock updated successfully" };
//     } catch (error) {
//         console.error("❌ Stock update error:", error);
//         return { success: false, message: "Error updating stock" };
//     }
// }

// // 🔹 **Handle Order Placement & Stock Update**
// router.post('/customer/orders', async (req, res) => {
//     try {
//         const { items, paymentType, address, totalAmount } = req.body;

//         // 🔹 Check stock before placing order
//         for (let item of items) {
//             const stockUpdate = await updateStock(item.product._id, item.quantity);
//             if (!stockUpdate.success) {
//                 return res.status(400).json({ success: false, message: stockUpdate.message });
//             }
//         }

//         // 🔹 Save order in the database
//         const order = new Order({
//             items,
//             paymentType,
//             address,
//             totalAmount,
//             date: new Date(),
//         });

//         await order.save();

//         res.json({ success: true, message: "✅ Order placed successfully!" });
//     } catch (error) {
//         console.error("❌ Error placing order:", error);
//         res.status(500).json({ success: false, message: "Error placing order" });
//     }
// });

router.put("/updateStock", async (req, res) => {
    try {
        const { productId, purchasedQuantity } = req.body;

        console.log("Received productId in API route:", productId); // Debugging log

        const stockUpdate = await updateStock(productId, purchasedQuantity);

        if (!stockUpdate.success) {
            return res.status(400).json({ message: stockUpdate.message });
        }

        res.json({ success: true, message: "Stock updated successfully!" });
    } catch (error) {
        console.error("Error updating stock:", error);
        res.status(500).json({ success: false, message: "Error updating stock" });
    }
});

router.get('/count', async (req, res) => {
    try {
      const totalOrders = await Order.countDocuments(); // Fetch count
      console.log(`✅ Total Orders from DB: ${totalOrders}`); // Debugging
      res.json({ totalOrders });
    } catch (error) {
      console.error('❌ Error fetching Orders count:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;



// const express = require("express");
// const router = express.Router();
// const Razorpay = require("razorpay");
// const { getOrders, createPaymentOrder } = require("./../handelers/order-handler");
// const { updateStock } = require("./../handelers/product-handler"); // Import stock update

// router.get("", async (req, res) => {
//     const orders = await getOrders();
//     res.send(orders);
// });

// router.post("/create-payment", async (req, res) => {
//     try {
//         const { amount } = req.body;
//         const order = await createPaymentOrder(amount);
//         res.json(order);
//     } catch (error) {
//         res.status(500).send("Error creating Razorpay order");
//     }
// });

// // Confirm Payment & Reduce Stock
// router.post("/confirm-payment", async (req, res) => {
//     try {
//         const { userId, productId, quantity, orderId, paymentId, status } = req.body;

//         if (!userId || !productId || !quantity || !orderId || !paymentId || !status) {
//             return res.status(400).json({ success: false, message: "Missing required fields" });
//         }

//         // Step 1: Verify Payment (Optional: You can call Razorpay API to verify)
//         if (status !== "success") {
//             return res.status(400).json({ success: false, message: "Payment failed" });
//         }

//         // Step 2: Reduce stock after payment success
//         const stockUpdate = await updateStock(productId, quantity);
//         if (!stockUpdate.success) {
//             return res.status(400).json(stockUpdate);
//         }

//         // Step 3: Save order details
//         await addOrders(userId, {
//             productId,
//             quantity,
//             orderId,
//             paymentId,
//             status: "Paid",
//         });

//         res.json({
//             success: true,
//             message: "Payment confirmed, stock updated, and order saved",
//             updatedStock: stockUpdate.updatedStock,
//         });

//     } catch (error) {
//         console.error("Error confirming payment:", error);
//         res.status(500).json({ success: false, message: "Error confirming payment" });
//     }
// });

// module.exports = router;