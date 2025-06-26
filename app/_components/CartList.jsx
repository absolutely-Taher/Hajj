import CartListItem from "./CartListItem";

function CartList({ cart, role }) {
  const cartData = cart?.products;
  const itemsData = cart?.productsData;

  return (
    <ul className="col-span-2 space-y-6">
      {cartData.map((item, index) => (
        <CartListItem
          key={item.id}
          item={{
            ...item,
            supplierId: itemsData[index].supplierId,
            title: itemsData[index].title,
            slug: itemsData[index].slug,
            desc: itemsData[index].desc,
            appliedPrice: itemsData[index].appliedPrice,
            images: itemsData[index].images,
            minimumOrderQuantity: itemsData[index].minimumOrderQuantity,
            supplierData: itemsData[index].supplierData,
          }}
        />
      ))}
    </ul>
  );
}

export default CartList;
