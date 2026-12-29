
// src/Components/ProductList/ProductList.js

import React from "react";
import CardItem from "../CardItem/CardItem";
import { FiShoppingBag } from "react-icons/fi";

import "./ProductList.css";

function ProductList({ products = [], addToCart }) {
  const validProducts = Array.isArray(products)
    ? products.filter(
        (product) =>
          product &&
          product.id !== undefined &&
          product.id !== null
      )
    : [];

  return (
    <section
      className="product-list-section"
      aria-label="Product collection"
    >
      <header className="product-list-header">
        <span className="product-list-eyebrow">
          Discover our collection
        </span>

        <h1 className="product-list-title">
          Find Your Favorites
        </h1>

        <p className="product-list-description">
          Explore our collection and discover
          something you love.
        </p>

        <div className="product-list-divider" />
      </header>

      {validProducts.length > 0 ? (
        <>
          <div className="product-list-toolbar">
            <span className="product-list-count">
              {validProducts.length}{" "}
              {validProducts.length === 1
                ? "product"
                : "products"}
            </span>
          </div>

          <div className="product-list">
            {validProducts.map((product) => (
              <CardItem
                key={product.id}
                id={product.id}
                src={product.imgUrl || product.src}
                name={
                  product.name ||
                  product.description ||
                  "Product"
                }
                category={product.category}
                newPrice={product.newPrice}
                oldPrice={product.oldPrice}
                rating={product.rating}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="product-list-empty">
          <FiShoppingBag aria-hidden="true" />

          <h2>No products available</h2>

          <p>
            Our collection is currently unavailable.
          </p>
        </div>
      )}
    </section>
  );
}

export default ProductList;
