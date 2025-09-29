import express from 'express';
const router = express.Router();
import Product from '../modeule/prodeuct.module.js';   
import { getproducts } from '../constrollers/product.controller.js';
import { postproduct } from '../constrollers/product.controller.js';
import { getproductbyid } from '../constrollers/product.controller.js';
import { putproduct } from '../constrollers/product.controller.js';
import { deleteproduct } from '../constrollers/product.controller.js';


router.get('/', getproducts);
router.post('/', postproduct);
router.get("/:id", getproductbyid);
router.put("/:id", putproduct);
router.delete("/:id", deleteproduct);

export default router;