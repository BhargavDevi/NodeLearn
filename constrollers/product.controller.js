import Product from '../modeule/prodeuct.module.js';

export const getproducts = async (req, res) => {
    try {
        const products = await (Product.find({}));
        res.status(200).send(products);
    }
    catch (error) {
        res.status(500).send({ message: "Error in fetching products" });
    }
};

export const postproduct = async(req,res)=>{
    try {
        const product=await(Product.create(req.body));
        res.status(200).send(product);
    } catch (error) {
        res.status(500).send({message:"Error in creating product"});
    }
};

export const getproductbyid=async(req,res)=>{
    try {
        const {id}=req.params;
        const products=await(Product.findById(id));
        res.status(200).json(products);
    } catch (error) {
        res.send({message:"Error in fetching product"});
    }
};


export const putproduct=async(req,res)=>{
    try {
        const {id}=req.params;
        const product=await Product.findByIdAndUpdate(id,req.body);
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        const updatedProduct = await (Product.findById(id));
        res.status(200).json(updatedProduct);


    } catch (error) {
        res.status(500).json({message:"Error in updating product"});
    }
};

export const deleteproduct=async(req,res)=>{

    try {
        const {id}=req.params;
        const product=await Product.findByIdAndDelete(id);
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        const deletedproduct = await (Product.findById(id));
        res.status(200).json(deletedproduct);
    } catch (error) {
        res.status(500).json({message:"Error in deleting product"});
    }
};

