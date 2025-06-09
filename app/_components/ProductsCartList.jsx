import ProductsCartListItem from "./ProductsCartListItem";

function ProductsCartList({ cart, onClick }) {
  return (
    <ul className="divide-y">
      {cart.productsData.map((product, index) => (
        <ProductsCartListItem
          key={product.id}
          item={cart.products[index]}
          product={product}
          onClick={onClick}
        />
      ))}
    </ul>
  );
}

export default ProductsCartList;
