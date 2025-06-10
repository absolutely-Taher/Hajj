import CartListItem from "./CartListItem";

function CartList({ cart }) {
  const cartData = cart.products;
  const productsData = cart.productsData;

  return (
    <ul className="col-span-2 space-y-6">
      {cartData.map((item, index) => (
        <CartListItem
          key={item.id}
          item={{
            ...item,
            supplierId: productsData[index].supplierId,
            title: productsData[index].title,
            slug: productsData[index].slug,
            desc: productsData[index].desc,
            appliedPrice: productsData[index].appliedPrice,
            images: productsData[index].images,
            minimumOrderQuantity: productsData[index].minimumOrderQuantity,
            supplierData: productsData[index].supplierData,
          }}
        />
      ))}
    </ul>
  );
}

export default CartList;
