const express = require("express");
const { addProduct, updateProduct, deleteProduct, getAllProduct, getProduct } = require("../handelers/product-handler");
const router = express.Router();
const Product = require("./../db/product");


router.post("/", async (req, res) => {
    let model = req.body;
    let product = await addProduct(model);
    res.send(product);
});

router.put("/:id", async (req, res) => {
    let model = req.body;
    let id = req.params["id"];
    await updateProduct(id, model);
    res.send({ message: "updated" });
});

router.delete("/:id", async (req, res) => {
    let id = req.params["id"];
    await deleteProduct(id);
    res.send({ message: "deleted" });
});

router.get("/:id", async (req, res) => {
    let id = req.params["id"];
    let product = await getProduct(id);
    res.send(product);
});

router.get("/", async (req, res) => {
    let products = await getAllProduct();
    res.send(products);
});

// 🔹 Update stock after purchase
router.put("/updateStock", async (req, res) => {
    const { productId, purchasedQuantity } = req.body;

    try {
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        if (product.stock < purchasedQuantity) {
            return res.status(400).json({ success: false, message: "Not enough stock available" });
        }

        product.stock -= purchasedQuantity;
        await product.save();

        return res.json({ success: true, message: "Stock updated", stock: product.stock });
    } catch (error) {
        console.error("Stock update error:", error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
});


// router.get('/totalPro/count', async (req, res) => {
//     try {
//       const totalProducts = await Product.countDocuments(); // ✅ Count documents properly
//       res.json({ totalProducts });
//     } catch (error) {
//       console.error('❌ Error fetching product count:', error);
//       res.status(500).json({ error: 'Server error while fetching product count' });
//     }
//   });

  router.get('/totalPro/count', async (req, res) => {
    try {
        console.log("🛠 Checking Product Model:", Product); // Log the Product model

        if (!Product) {
            console.error("❌ Product model is not loaded!");
            return res.status(500).json({ error: "Product model not found!" });
        }

        console.log("📢 Fetching product count...");
        const totalProducts = await Product.countDocuments();
        console.log("✅ Product Count Retrieved:", totalProducts);

        res.json({ totalProducts });
    } catch (error) {
        console.error('❌ Error fetching product count:', error);
        res.status(500).json({ error: 'Server error while fetching product count' });
    }
});
  

module.exports = router;