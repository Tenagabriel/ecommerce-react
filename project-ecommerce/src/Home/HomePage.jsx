import axios from "axios";
import { useEffect, useState } from "react";
import Headers from "../Components/Headers";
import HomeProducts from "./homeProducts";
import "./HomePage.css";

function HomePage({ cart, fetchCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };

    fetchData();
  }, []);

  return (
    <>
      <Headers cart={cart} />

      <HomeProducts products={products} fetchCart={fetchCart} />
    </>
  );
}

export default HomePage;
