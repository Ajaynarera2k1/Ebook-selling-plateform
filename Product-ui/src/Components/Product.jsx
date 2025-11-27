import axios from "axios";
import React from "react";
import { useState } from "react";
import { useEffect ,usestae} from "react";
axios.defaults.baseURL = "http://localhost:3000"

const Product = () => {
    const[products , setProducts] = useState([])

    useEffect(()=> {
           fetcher()
    }, [])

    const createProduct = async (e) => {
        try{
                e.preventDefault()
         const data = {
             title : e.target[0].value,
             price : e.target[1].value,
             discount : e.target[2].value,
             description : e.target[3].value,
         }
         const res = await axios.post('/Product' , data )

         console.log(res.data)
        }
        catch(err){
            alert(err.response.data ?  err.response.data.message : err.message)
        }
        
    }

    const fetcher = async () => {
        try{ 
            const {data} = await axios.get('/product')
            console.log(data)
        }
        catch(err){
            alert(err.response.data ?  err.response.data.message : err.message)
        }
           
    }

	return (
	<div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
  <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
    

    {/* left BOX – CONTACT / PRODUCT FORM */}
    <div className="w-full bg-white rounded-md shadow-xl shadow-rose-600/40 ring-2 ring-indigo-600 p-6">
      <h1 className="text-3xl font-semibold text-center text-indigo-700 underline uppercase decoration-wavy">
        Contact Form
      </h1>
      <form className="mt-6" onSubmit={createProduct}>
        <div className="mb-4">
          <label className="block">
            <span className="text-gray-700">Title</span>
            <input
              type="text"
              name="name"
              className="
                w-full
                block bg-white px-4 py-2 mt-2
                border border-gray-300
                rounded-md focus:border-indigo-400 focus:ring-indigo-300
                focus:outline-none focus:ring focus:ring-opacity-40
                shadow-sm
              "
              placeholder="Product title"
            />
          </label>
        </div>

        <div className="mb-4">
          <label className="block">
            <span className="text-gray-700">Price</span>
            <input
              name="number"
              type="number"
              className="
                block
                w-full
                mt-2 bg-white px-4 py-2
                border border-gray-300
                rounded-md
                shadow-sm
                focus:border-indigo-400 focus:ring-indigo-300 focus:outline-none focus:ring focus:ring-opacity-40
              "
              placeholder="877"
              required
            />
          </label>
        </div>

        <div className="mb-4">
          <label className="block">
            <span className="text-gray-700">Discount</span>
            <input
              name="discount"
              type="number"
              className="
                block
                w-full
                mt-2 bg-white px-4 py-2
                border border-gray-300
                rounded-md
                shadow-sm
                focus:border-indigo-400 focus:ring-indigo-300 focus:outline-none focus:ring focus:ring-opacity-40
              "
              placeholder="40"
              required
            />
          </label>
        </div>

        <div className="mb-6">
          <label className="block">
            <span className="text-gray-700">Description</span>
            <textarea
              name="message"
              className="
                block
                w-full bg-white
                mt-2 px-4 py-3
                border border-gray-300
                rounded-md
                shadow-sm
                focus:border-indigo-400 focus:ring-indigo-300 focus:outline-none focus:ring focus:ring-opacity-40
              "
              rows="5"
            ></textarea>
          </label>
        </div>

        <div className="mb-2">
          <button
            // onClick={() => {
            // }}
            type="submit"
            className="
              h-10
              w-full
              px-5
              text-indigo-100
              bg-indigo-700
              rounded-lg
              transition-colors
              duration-150
              focus:shadow-outline
              hover:bg-indigo-800
            "
          >
           Submit
          </button>
        </div>
      </form>
    </div>
      
      {/* Right BOX (you can put anything here) */}
     <div className="bg-white rounded-md shadow-xl shadow-rose-600/40 ring-2 ring-indigo-600 p-6 flex flex-col h-54 w-86">
{
  products.map((item, index) =>  {
   return <div key={index}>
      <h2 className="text-3xl font-semibold text-indigo-700 mb-4">{item}</h2>
      <div className="space-x-6">
        <label className="font-medium text-lg">₹</label>
        <del className="text-gray-600">999</del>
        <label className="text-slate-800">25</label>
      </div>

      <p className="text-gray-600 mb-2">
        Add a short description or some content here. This box will show on the
        left on desktop and above the form on mobile.
      </p>
    </div>
})
}
     
     
    </div>
  </div>
</div>

	);
};

export default Product;