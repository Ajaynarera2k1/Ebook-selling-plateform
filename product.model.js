import { Schema , model } from "mongoose";

const productSchema = new Schema({
            title:{
                 type:String,
                 required:true,
                 trim:true,
            },
            description:{
                 type:String,
                 required:true,
                 trim:true,
            },
            price:{
                 type:Number,
                 required:true,
            },
            discount:{
                 type:Number,
                 required:true,
                 default:0
            }
},{timestamps:true})

const ProductModel = model('Product' , productSchema)

export default ProductModel;