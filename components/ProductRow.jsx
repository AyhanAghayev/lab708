function ProductRow({ product }) {
  const nameStyle = product.inStock ? {} : { color: "red" };

  return (
    <tr className="product-row">
      <td style={nameStyle} className="product-name">
        {product.name}
      </td>
      <td className="product-price">${product.price.toFixed(2)}</td>
    </tr>
  );
}

export default ProductRow;
