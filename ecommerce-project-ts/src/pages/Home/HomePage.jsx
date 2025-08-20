import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Headers from "../../Components/Headers.tsx";
import HomeProducts from "./homeProducts";
import "./HomePage.css";


function HomePage({ cart, fetchCart }) {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  useEffect(() => {
    const fetchData = async () => {
      const urlPath = search
        ? `/api/products?search=${search}`
        : "/api/products";
      const response = await axios.get(urlPath);
      setProducts(response.data);
    };

    fetchData();
  }, [search]);

  return (
    <>
      <Headers cart={cart} />

      <HomeProducts products={products} fetchCart={fetchCart} search={search} />
    </>
  );
}

export default HomePage;
