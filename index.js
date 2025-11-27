import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
mongoose.connect(process.env.DB)

import bodyParser from 'body-parser'
import cors from 'cors'
import ProductModel from './product.model.js'
import express from 'express'
const app = express()
app.listen(3000)


app.use(bodyParser.urlencoded({extended : false}))
app.use(bodyParser.json())
app.use(cors({
    origin:'http://localhost:5173'
}))


app.post('/product' , async (req, res) => {      
        try{
              const product = new ProductModel(req.body)
              await  product.save()
              res.json(product).status(200)
         }
        catch(err){
            console.log(res.json)
        }
})
app.get('/product/:id' , async (req, res) => {      
        try{
           
              const product = await ProductModel.findById(req.params.id)

              if(!product)
                 return res.status(404).json("product nit found")

              res.json(product).status(200)
         }
        catch(err){
            console.log(res.json)
        }
})
app.get('/product' , async (req, res) => {      
        try{
              const product = await ProductModel.find()
              res.json(product).status(200)
         }
        catch(err){
            console.log(res.json)
        }
})
app.put('/product/:id' , async (req, res) => {      
        try{
              const product = await ProductModel.findByIdAndUpdate(req.params.id , req.body , {new:true})
              res.json(product).status(200)
         }
        catch(err){
            console.log(res.json)
        }
})
app.delete('/product/:id' , async (req, res) => {      
        try{
              const product = await ProductModel.findByIdAndDelete(req.params.id)

              if(!product)
                 return res.status(404).json("product nit found")

              res.json(product).status(200)
         }
        catch(err){
            console.log(res.json)
        }
})