import Link from "next/link";

function ProductsCartListItem({ item, product, onClick }) {
  return (
    <li key={product.id} className="">
      <Link
        href={`/kitchen/supplies/${product.slug}`}
        className="hover:bg-gray-100 flex items-center gap-3 p-3"
        onClick={onClick}
      >
        <img
          src={product.images[0].secure_url || "/default-image.svg"}
          alt={product.title}
          className="w-12 h-12 rounded border object-cover"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-800 truncate block">
              {product.title}
            </span>
          </div>
          <div className="text-sm font-bold text-primary-500 mt-1">
            <span>{product.appliedPrice} ر.س</span>
            <span className="text-xs text-gray-500 mr-1 align-bottom">
              {item.quantity || 1}x
            </span>
          </div>
        </div>
      </Link>
      {/* <button
                onClick={() => handleRemove(item.id)}
                className="text-gray-400 hover:text-red-500 p-1"
                title="إزالة من السلة"
                aria-label="إزالة من السلة"
              >
                <FontAwesomeIcon icon={faTrash} />
              </button> */}
    </li>
  );
}

export default ProductsCartListItem;
