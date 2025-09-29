import express from 'express'
// const mongoose = require('mongoose');
import mongoose from 'mongoose';
import Product from './modeule/prodeuct.module.js';
import productRouts from './routes/productRouts.js';
const app = express()
app.use(express.json());



app.use('/api/products',productRouts);



app.get('/',(req,res)=>{
    res.send("Hello from Node api server");
});




app.get('/api/products/:id',async(req,res)=>{
    try {
        const {id}=req.params;
        const products=await(Product.findById(id));
        res.status(200).json(products);
    } catch (error) {
        res.send({message:"Error in fetching product"});
    }
});


mongoose.connect('mongodb+srv://PayX-Wallet:BhargavDeviPrasadS@cluster0.tbz45oc.mongodb.net/data?retryWrites=true&w=majority&appName=Cluster0')
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((error)=>{
    console.log("Error in connecting to MongoDB",error);
});


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});