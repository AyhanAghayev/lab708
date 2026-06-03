function ProductCategoryRow({ category }) {
  return (
    <tr className="category-row">
      <th colSpan="2" className="category-header">
        {category}
      </th>
    </tr>
  );
}

export default ProductCategoryRow;
