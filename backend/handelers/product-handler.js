// const Product = require("./../db/product");

// async function addProduct(model) {
//     let product = new Product({
//         ...model
//     })
//     await product.save();
//     return product.toObject();
// }

// async function updateProduct(id,model) {
//     await Product.findByIdAndUpdate(id, model);
// }

// async function deleteProduct(id) {
//     await Product.findByIdAndDelete(id);
// }

// async function getAllProduct() {
//     let products = await Product.find();
//     return products.map(x => x.toObject());
// }

// async function getProduct(id) {
//     let product = await Product.findById(id);
//     return product.toObject();
// }

// async function getNewProduct() {
//     let NewProduct = await Product.find({
//         isNewModel: true
//     });
//     return NewProduct.map(x => x.toObject());
// }

// // for searching product from search bar

// async function getProductForListing(searchTerm, categoryId, page, pageSize, sortBy, sortOrder) {
//     if (!sortBy) {
//         sortBy='price'
//     }
//     if (!sortOrder) {
//         sortOrder = -1;
//     }
//     let queryFilter = {};
//     if (searchTerm) {
//         queryFilter.$or = [
//             {
//                 name : { $regex: '.*' + searchTerm + '.*' },
//             },
//             {
//                 discription : { $regex: '.*' + searchTerm + '.*' },
//             }
//         ]
//     }
//     if (categoryId) {
//         queryFilter.categoryId = categoryId;
//     }
//     const products = await Product.find(queryFilter)
//         .sort({
//         [sortBy]:+sortOrder,
//         })
//         .skip((+page - 1) * +pageSize)
//         .limit(+pageSize);
//     return products.map(x=>x.toObject())
// }

// module.exports = { addProduct, updateProduct, deleteProduct, getAllProduct, getProduct, getNewProduct, getProductForListing }

const Product = require("./../db/product");
const mongoose = require("mongoose");

async function addProduct(model) {
    let product = new Product({
        ...model
    })
    await product.save();
    return product.toObject();
}

async function updateProduct(id,model) {
    await Product.findByIdAndUpdate(id, model);
}

async function deleteProduct(id) {
    await Product.findByIdAndDelete(id);
}

async function getAllProduct() {
    let products = await Product.find();
    return products.map(x => x.toObject());
}

async function getProduct(id) {
    let product = await Product.findById(id);
    return product.toObject();
}

async function getNewProduct() {
    let NewProduct = await Product.find({
        isNewModel: true
    });
    return NewProduct.map(x => x.toObject());
}

// for searching product from search bar

async function getProductForListing(searchTerm, categoryId, page, pageSize, sortBy, sortOrder) {
    if (!sortBy) {
        sortBy='price'
    }
    if (!sortOrder) {
        sortOrder = -1;
    }
    let queryFilter = {};
    if (searchTerm) {
        queryFilter.$or = [
            {
                name : { $regex: '.*' + searchTerm + '.*' },
            },
            {
                discription : { $regex: '.*' + searchTerm + '.*' },
            }
        ]
    }
    if (categoryId) {
        queryFilter.categoryId = categoryId;
    }
    const products = await Product.find(queryFilter)
        .sort({
        [sortBy]:+sortOrder,
        })
        .skip((+page - 1) * +pageSize)
        .limit(+pageSize);
    return products.map(x=>x.toObject())
}

// update stock

async function updateStock(productId, purchasedQuantity) {
    try {
        console.log("Received productId:", productId); // Debugging log

        // Validate and convert productId to ObjectId
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            console.error("Invalid ObjectId received:", productId);
            return { success: false, message: "Invalid product ID format" };
        }

        const product = await Product.findById(productId);

        if (!product) {
            return { success: false, message: "Product not found" };
        }

        if (product.stock < purchasedQuantity) {
            return { success: false, message: "Not enough stock available" };
        }

        product.stock -= purchasedQuantity;
        await product.save();

        return { success: true, message: "Stock updated successfully", stock: product.stock };
    } catch (error) {
        console.error("Error updating stock:", error);
        return { success: false, message: "Error updating stock" };
    }
}
module.exports = { addProduct, updateProduct, deleteProduct, getAllProduct, getProduct, getNewProduct, getProductForListing ,updateStock}
