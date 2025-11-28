import axios from "axios";
import React, { useEffect, useState } from "react";

axios.defaults.baseURL = "http://localhost:3000";

const Product = () => {
  const [products, setProducts] = useState([]);
  const[mutate , setMutate] = useState(0)

  useEffect(() => {
    fetcher();
  }, [mutate]);

  const createProduct = async (e) => {
    e.preventDefault();
    try {
      const data = {
        title: e.target[0].value,
        price: e.target[1].value,
        discount: e.target[2].value,
        description: e.target[3].value,
      };

      await axios.post("/product", data);
      setMutate(mutate +1)
      // fetcher(); // refresh list
      e.target.reset();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const fetcher = async () => {
    try {
      const { data } = await axios.get("/product");
      setProducts(data);

    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const deleteProduct = async (id) => {
        const {data} = await axios.delete(`/product/${id}`)
        setMutate(mutate-1)
  }
  const updateProduct = async (id) => {
        const {data} = await axios.update(`/product/${id}`)
        setMutate(mutate-1)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT — PRODUCT FORM */}
        <div className="w-full bg-white rounded-md shadow-xl ring-2 ring-indigo-600 p-6">
          <h1 className="text-3xl font-semibold text-center text-indigo-700 underline decoration-wavy">
            Create Product
          </h1>

          <form className="mt-6" onSubmit={createProduct}>
            <div className="mb-4">
              <label className="block">
                <span className="text-gray-700">Title</span>
                <input
                  type="text"
                  className="w-full block bg-white px-4 py-2 mt-2 border border-gray-300 rounded-md shadow-sm focus:border-indigo-400 focus:ring-indigo-300 focus:outline-none"
                  placeholder="Product title"
                  required
                />
              </label>
            </div>

            <div className="mb-4">
              <label className="block">
                <span className="text-gray-700">Price</span>
                <input
                  type="number"
                  className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:border-indigo-400 focus:ring-indigo-300"
                  placeholder="1000"
                  required
                />
              </label>
            </div>

            <div className="mb-4">
              <label className="block">
                <span className="text-gray-700">Discount (%)</span>
                <input
                  type="number"
                  className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:border-indigo-400 focus:ring-indigo-300"
                  placeholder="25"
                  required
                />
              </label>
            </div>

            <div className="mb-6">
              <label className="block">
                <span className="text-gray-700">Description</span>
                <textarea
                  rows="4"
                  className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:border-indigo-400 focus:ring-indigo-300"
                  placeholder="Product description..."
                  required
                ></textarea>
              </label>
            </div>

            <button
              type="submit"
              className="w-full h-10 px-5 text-indigo-100 bg-indigo-700 rounded-lg hover:bg-indigo-800 transition-colors"
            >
              Submit
            </button>
          </form>
        </div>

        {/* RIGHT — PRODUCT LIST */}
       <div className="bg-white rounded-md shadow-xl p-6">
  <h1 className="text-3xl font-semibold text-indigo-700 mb-6 underline decoration-wavy">
    Product List
  </h1>

  {products.length === 0 ? (
    <p className="text-gray-500 text-center">No products found.</p>
  ) : (
    <div className="space-y-6">
      {products.map((item) => (
        <div
          key={item._id}
          className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold text-indigo-700">
            {item.title}
          </h2>

          <div className="flex items-center gap-4 mt-2">
            <span className="font-semibold text-xl">
              ₹ {item.price - (item.price * item.discount) / 100}
            </span>
            <span className="text-gray-500 line-through">
              {item.price}
            </span>
            <span className="text-gray-500">{item.discount}% OFF</span>
          </div>

          <span className="text-xl">{item.description}</span>

          {/* Buttons Section */}
          <div className="flex gap-4 mt-4">
            <button className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-4 py-2 rounded-lg" onClick={deletProduct}>
              Delete
            </button>

            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg" onClick={updateProduct}>
              Update
            </button>
          </div>
        </div>
      ))}
    </div>
  )}
</div>


      </div>
    </div>
  );
};

export default Product;
