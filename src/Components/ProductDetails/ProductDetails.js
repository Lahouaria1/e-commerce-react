
// src/Components/ProductDetails/ProductDetails.js

import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useProductContext } from "../../context/ProductContext";
import "./ProductDetails.css";

const MAX_QUANTITY = 99;

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProductContext();

  const product = Array.isArray(products)
    ? products.find((item) => String(item.id) === String(id))
    : null;

  if (!product) {
    return (
      <main className="pd-not-found">
        <h1>Product not found</h1>

        <p>
          Sorry, we couldn't find the product you're looking for.
        </p>

        <Link to="/shop" className="pd-primary-button">
          Back to Shop
        </Link>
      </main>
    );
  }

  return (
    <ProductContent
      key={product.id}
      product={product}
      addToCart={addToCart}
      navigate={navigate}
    />
  );
}

function ProductContent({ product, addToCart, navigate }) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [imageError, setImageError] = useState(false);

  const price = Number(product.newPrice);

  const validPrice =
    product.newPrice !== null &&
    product.newPrice !== undefined &&
    String(product.newPrice).trim() !== "" &&
    Number.isFinite(price) &&
    price >= 0;

  const ratingValue = Number(product.rating);

  const rating = Number.isFinite(ratingValue)
    ? Math.min(5, Math.max(0, ratingValue))
    : 0;

  const handleIncrease = () => {
    setQuantity((previous) =>
      Math.min(MAX_QUANTITY, previous + 1)
    );
    setMessage("");
  };

  const handleDecrease = () => {
    setQuantity((previous) =>
      Math.max(1, previous - 1)
    );
    setMessage("");
  };

  const handleAddToCart = () => {
    if (!validPrice || typeof addToCart !== "function") {
      setMessage("This product is currently unavailable.");
      return false;
    }

    addToCart({
      ...product,
      newPrice: price,
      quantity,
    });

    setMessage("Product added to your cart.");

    return true;
  };

  const handleCheckout = () => {
    if (handleAddToCart()) {
      navigate("/checkout");
    }
  };

  return (
    <main className="pd-page">

      {/* Breadcrumb */}

      <nav className="pd-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop">Shop</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="pd-container">

        {/* Product Image */}

        <div className="pd-image-wrapper">
          {!imageError && product.imgUrl ? (
            <img
              src={product.imgUrl}
              alt={product.name || "Product image"}
              className="pd-image"
              decoding="async"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="pd-image-placeholder">
              Image unavailable
            </div>
          )}
        </div>

        {/* Product Information */}

        <div className="pd-information">

          <span className="pd-category">
            {product.category || "Our Collection"}
          </span>

          <h1 className="pd-title">
            {product.name}
          </h1>

          {/* Rating */}

          <div
            className="pd-rating"
            aria-label={`Rated ${rating} out of 5 stars`}
          >
            <span className="pd-stars" aria-hidden="true">
              {"★".repeat(Math.round(rating))}
              {"☆".repeat(5 - Math.round(rating))}
            </span>

            <span className="pd-rating-value">
              {rating.toFixed(1)} / 5
            </span>
          </div>

          {/* Price */}

          <p className="pd-price">
            {validPrice
              ? formatPrice(price)
              : "Price unavailable"}
          </p>

          {/* Description */}

          <p className="pd-description">
            {product.description ||
              "Explore this product from our collection."}
          </p>

          <div className="pd-divider" />

          {/* Quantity */}

          <div className="pd-quantity-section">

            <span className="pd-quantity-label">
              Quantity
            </span>

            <div className="pd-quantity-selector">

              <button
                type="button"
                className="pd-quantity-button"
                onClick={handleDecrease}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <output
                className="pd-quantity-value"
                aria-live="polite"
                aria-label="Selected quantity"
              >
                {quantity}
              </output>

              <button
                type="button"
                className="pd-quantity-button"
                onClick={handleIncrease}
                disabled={quantity >= MAX_QUANTITY}
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>
          </div>

          {/* Subtotal */}

          <div className="pd-subtotal">
            <span>Subtotal</span>

            <strong>
              {validPrice
                ? formatPrice(price * quantity)
                : "Unavailable"}
            </strong>
          </div>

          {/* Action Buttons */}

          <div className="pd-actions">

            <button
              type="button"
              className="pd-primary-button"
              onClick={handleAddToCart}
              disabled={!validPrice}
            >
              Add to Cart
            </button>

            <button
              type="button"
              className="pd-secondary-button"
              onClick={handleCheckout}
              disabled={!validPrice}
            >
              Checkout
            </button>

          </div>

          {/* Feedback */}

          <div
            className="pd-feedback"
            role="status"
            aria-live="polite"
          >
            {message}
          </div>

          {/* Demo Notice */}

          <div className="pd-demo-notice">
            <strong>Demo Store</strong>

            <p>
              This store is an educational frontend project.
              No real purchases or payments are processed.
            </p>
          </div>

          <Link to="/shop" className="pd-back-link">
            ← Continue Shopping
          </Link>

        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
