"use client";

import { useState, useMemo } from "react";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";
import AddProductForm from "../components/AddProductForm";

const INITIAL_PRODUCTS = [
  { id: 1, name: "Apple", category: "Fruits", price: 1.0, inStock: true },
  { id: 2, name: "Dragonfruit", category: "Fruits", price: 3.5, inStock: true },
  { id: 3, name: "Passionfruit", category: "Fruits", price: 2.75, inStock: false },
  { id: 4, name: "Spinach", category: "Vegetables", price: 1.5, inStock: true },
  { id: 5, name: "Pumpkin", category: "Vegetables", price: 4.0, inStock: false },
  { id: 6, name: "Peas", category: "Vegetables", price: 0.99, inStock: true },
];

// Bonus 2: sort directions cycle
const SORT_MODES = ["default", "asc", "desc"];
const SORT_LABELS = { default: "Sort: Default", asc: "Sort: Price ↑", desc: "Sort: Price ↓" };

export default function Home() {
  // Core state
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  // Bonus 2: sort
  const [sortMode, setSortMode] = useState("default");

  // Bonus 1: add product
  function handleAddProduct(newProduct) {
    setProducts((prev) => [...prev, newProduct]);
  }

  // Bonus 2: cycle sort mode
  function cycleSortMode() {
    setSortMode((prev) => {
      const idx = SORT_MODES.indexOf(prev);
      return SORT_MODES[(idx + 1) % SORT_MODES.length];
    });
  }

  // Compute sorted products for Bonus 2
  const sortedProducts = useMemo(() => {
    if (sortMode === "asc") return [...products].sort((a, b) => a.price - b.price);
    if (sortMode === "desc") return [...products].sort((a, b) => b.price - a.price);
    return products;
  }, [products, sortMode]);

  // Bonus 3: count matching products
  const matchingCount = useMemo(() => {
    return sortedProducts.filter((p) => {
      if (!p.name.toLowerCase().includes(filterText.toLowerCase())) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    }).length;
  }, [sortedProducts, filterText, inStockOnly]);

  return (
    <main className="main">
      {/* Header */}
      <header className="page-header">
        <div className="header-badge">Lab 7.08</div>
        <h1 className="page-title">🛒 Product Table</h1>
        <p className="page-subtitle">Thinking in React — Search &amp; Filter</p>
      </header>

      <div className="content-grid">
        {/* Left panel: controls + table */}
        <section className="panel panel-main">
          <div className="controls-row">
            <SearchBar
              filterText={filterText}
              inStockOnly={inStockOnly}
              onFilterTextChange={setFilterText}
              onInStockOnlyChange={setInStockOnly}
            />
            {/* Bonus 2: sort button */}
            <button
              id="sort-btn"
              className={`sort-btn sort-${sortMode}`}
              onClick={cycleSortMode}
              title="Click to cycle sort order"
            >
              {SORT_LABELS[sortMode]}
            </button>
          </div>

          <ProductTable
            products={sortedProducts}
            filterText={filterText}
            inStockOnly={inStockOnly}
          />

          {/* Bonus 3: product count */}
          <p className="product-count">
            Showing <strong>{matchingCount}</strong> of{" "}
            <strong>{products.length}</strong> product
            {products.length !== 1 ? "s" : ""}
          </p>
        </section>

        {/* Right panel: add form (Bonus 1) */}
        <aside className="panel panel-form">
          <AddProductForm onAddProduct={handleAddProduct} />
        </aside>
      </div>
    </main>
  );
}
