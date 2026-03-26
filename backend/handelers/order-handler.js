const Order = require("./../db/order");

async function addOrders(userId, orderModel) {
    let order = new Order({
        ...orderModel,
        userId: userId,
        status:"inprogress"
    })
    await order.save();
}

async function getCustomerOrders(userId){
    let orders = await Order.find({ userId: userId });
    return orders.map(x => x.toObject());
}

async function getOrders() {
    let orders = await Order.find();
    return orders.map((x) => x.toObject());
}

async function updateOrderStatus(id,status) {
    await Order.findByIdAndUpdate(id, {
        status:status
    })
}

module.exports={addOrders,getCustomerOrders,getOrders,updateOrderStatus}


// const Order = require("./../db/order");
// const Razorpay = require("razorpay");

// async function addOrders(userId, orderModel) {
//     let order = new Order({
//         ...orderModel,
//         userId: userId,
//         status:"inprogress"
//     })
//     await order.save(); 
// }

// async function getCustomerOrders(userId){
//     let orders = await Order.find({ userId: userId });
//     return orders.map(x => x.toObject());
// }

// async function getOrders() {
//     let orders = await Order.find();
//     return orders.map((x) => x.toObject());
// }

// const razorpay = new Razorpay({
//     key_id: "YOUR_RAZORPAY_KEY_ID",
//     key_secret: "YOUR_RAZORPAY_SECRET",
// });

// async function createPaymentOrder(amount, currency = "INR") {
//     const options = {
//         amount: amount * 100, // Razorpay takes amount in paise (1 INR = 100 paise)
//         currency: currency,
//         payment_capture: 1,
//     };

//     try {
//         const response = await razorpay.orders.create(options);
//         return response;
//     } catch (error) {
//         console.error("Error creating Razorpay order:", error);
//         throw error;
//     }
// }

// async function updateStock(id, purchasedQuantity) {
//     try {
//         const result = await Product.findByIdAndUpdate(
//             id,
//             { $inc: { stock: -purchasedQuantity } }, // Reduce stock
//             { new: true } // Return the updated document
//         );

//         if (!result) {
//             return { success: false, message: "Product not found" };
//         }

//         return { success: true, message: "Stock updated successfully", updatedStock: result.stock };
//     } catch (error) {
//         console.error("Error updating stock:", error);
//         return { success: false, message: "Error updating stock" };
//     }
// }

// module.exports={addOrders,getCustomerOrders,getOrders,createPaymentOrder,updateStock}