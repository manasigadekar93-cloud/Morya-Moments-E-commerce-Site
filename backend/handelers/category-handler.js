const Category = require("./../db/categoris");


async function addCategory(model) { 
    let category = new Category({
        name:model.name,
    });
    await category.save();
    return category.toObject();
}

async function getCategory(model) { 
    let categoris = await Category.find();
    return categoris.map((c) => c.toObject());
    
}

async function getCategoryById(id) { 
    let category = await Category.findById(id);
    return category.toObject();
    
}

async function updateCategory(id, model) { 
    await Category.findOneAndUpdate({ _id: id }, model );
    return;
}

async function deleteCategory(id, model) { 
    await Category.findByIdAndDelete( id );
    return;
}

module.exports = { addCategory,updateCategory,deleteCategory,getCategory,getCategoryById };