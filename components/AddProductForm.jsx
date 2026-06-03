"use client";

import { useState } from "react";

function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Fruits");
  const [price, setPrice] = useState("");
  const [inStock, setInStock] = useState(true);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Product name is required.");
      return;
    }
    if (!price || isNaN(parseFloat(price)) || parseFloat(price) < 0) {
      setError("Please enter a valid price.");
      return;
    }
    setError("");
    onAddProduct({
      id: Date.now(),
      name: name.trim(),
      category,
      price: parseFloat(parseFloat(price).toFixed(2)),
      inStock,
    });
    setName("");
    setPrice("");
    setInStock(true);
  }

  return (
    <div className="add-form-card">
      <h2 className="add-form-title">➕ Add New Product</h2>
      {error && <p className="form-error">{error}</p>}
      <form onSubmit={handleSubmit} className="add-form" noValidate>
        <div className="form-row">
          <label htmlFor="new-name" className="form-label">
            Name
          </label>
          <input
            id="new-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Mango"
            className="form-input"
          />
        </div>
        <div className="form-row">
          <label htmlFor="new-category" className="form-label">
            Category
          </label>
          <select
            id="new-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-input"
          >
            <option value="Fruits">Fruits</option>
            <option value="Vegetables">Vegetables</option>
          </select>
        </div>
        <div className="form-row">
          <label htmlFor="new-price" className="form-label">
            Price ($)
          </label>
          <input
            id="new-price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 1.99"
            step="0.01"
            min="0"
            className="form-input"
          />
        </div>
        <div className="form-row form-row-checkbox">
          <label htmlFor="new-instock" className="form-label">
            In Stock
          </label>
          <input
            id="new-instock"
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="checkbox-input"
          />
        </div>
        <button type="submit" className="submit-btn">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProductForm;
