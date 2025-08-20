import Product from "./product";

function HomeProducts({ products, fetchCart }) {
  return (
    <div className="home-page">
      <div className="products-grid">
         {products.map((product) => {
            return (
                <Product key={product.id} product={product} fetchCart={fetchCart} />
            )
         })}
      </div>
    </div>
  );
}

export default HomeProducts;
