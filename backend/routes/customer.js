const express = require("express");
const { getNewProduct, getProductForListing, getProduct } = require("../handelers/product-handler");
const { getCategory } = require("../handelers/category-handler");
const { getWishlist, addToWishlist, removeFromWishlist } = require("./../handelers/wishlist-handler");
const { getCartItems, addToCart, removefromCart, clearCart } = require("./../handelers/shopping-cart-handler");
const { addOrders, getCustomerOrders } = require("./../handelers/order-handler")
const router = express.Router();
const User = require("./../db/user");


router.get("/new-product", async (req, res) => {
    const products = await getNewProduct();
    res.send(products);
})

router.get("/category", async (req, res) => {
    const categories = await getCategory();
    res.send(categories);
});

router.get("/products", async (req, res) => {
    const { searchTerm, categoryId, sortBy, sortOrder, pageSize, page } = req.query;
    const products = await getProductForListing(
        searchTerm, categoryId, page, pageSize, sortBy, sortOrder
    );
    res.send(products);
});

router.get("/product/:id", async (req, res) => {
    const id = req.params["id"];
    const product = await getProduct(id);
    res.send(product);
})

router.get("/wishlists", async (req, res) => {
    // console.log(req.user);
    const userId = req.user.id;
    const items = await getWishlist(userId)
    res.send(items);
})

router.post("/wishlists/:id", async (req, res) => {
    // console.log(req.user);
    const userId = req.user.id;
    const productId = req.params.id;
    const item = await addToWishlist(userId, productId)
    res.send(item);
})

router.delete("/wishlists/:id", async (req, res) => {
    // console.log(req.user);
    const userId = req.user.id;
    const productId = req.params.id;
    const item = await removeFromWishlist(userId, productId)
    res.send({ message: "ok" });
})

router.get("/carts", async (req, res) => {
    // console.log(req.user);
    const userId = req.user.id;
    const items = await getCartItems(userId)
    res.send(items);
});

router.post("/carts/:id", async (req, res) => {
    // console.log(req.user);
    const userId = req.user.id;
    const productId = req.params.id;
    const quantity = req.body.quantity;
    const items = await addToCart(userId, productId, quantity)
    res.send(items);
});

router.delete("/carts/:id", async (req, res) => {
    // console.log(req.user);
    const userId = req.user.id;
    const productId = req.params.id;
    const items = await removefromCart(userId, productId)
    res.send(items);
});

router.post("/orders", async (req, res) => {
    const userId = req.user.id;
    const order = req.body;
    await addOrders(userId, order);
    await clearCart(userId)
    return res.send({
        message: "Order created"
    })
})

router.get("/orders", async (req, res) => {
    const userId = req.user.id;
    const orders = await getCustomerOrders(userId);
    return res.send(orders)
})

// API to get total customer count
router.get('/count', async (req, res) => {
    try {
      const totalCustomers = await User.countDocuments(); // Fetch count
      console.log(`✅ Total Customers from DB: ${totalCustomers}`); // Debugging
      res.json({ totalCustomers });
    } catch (error) {
      console.error('❌ Error fetching customer count:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
                                                                                                                      