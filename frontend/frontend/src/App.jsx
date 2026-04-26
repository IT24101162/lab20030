import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState("");

  const API_URL = "http://localhost:5000/api/products";

  const getProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API_URL, {
        name,
        price,
        quantity,
        discountPercentage
      });

      setName("");
      setPrice("");
      setQuantity("");
      setDiscountPercentage("");

      getProducts();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Product Manager</h1>

      <h2>Add Product</h2>

      <form onSubmit={addProduct}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Discount Percentage"
          value={discountPercentage}
          onChange={(e) => setDiscountPercentage(e.target.value)}
        />
        <br /><br />

        <button type="submit">Add Product</button>
      </form>

      <hr />

      <h2>Product List</h2>

      {products.map((product) => (
        <div key={product._id} style={{ border: "1px solid black", padding: "10px", marginBottom: "10px" }}>
          <p><b>Name:</b> {product.name}</p>
          <p><b>Price:</b> Rs. {product.price}</p>
          <p><b>Quantity:</b> {product.quantity}</p>
          <p><b>Discount:</b> {product.discountPercentage}%</p>
        </div>
      ))}
    </div>
  );
}

export default App;