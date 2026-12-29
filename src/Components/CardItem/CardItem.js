
// src/Components/CardItem/CardItem.js

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiShoppingBag,
  FiEye,
  FiArrowRight,
  FiImage,
} from "react-icons/fi";

import {
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
} from "react-icons/fa";

import "./CardItem.css";

/* ========================================
   Price Formatter
======================================== */

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const isValidPrice = (value) =>
  value !== null &&
  value !== undefined &&
  String(value).trim() !== "" &&
  Number.isFinite(Number(value)) &&
  Number(value) >= 0;

/* ========================================
   Product Card
======================================== */

function CardItem({
  id,
  src,
  name,
  category,
  newPrice,
  oldPrice,
  rating,
  onAddToCart,
}) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [imageError, setImageError] = useState(false);

  const navigate = useNavigate();

  const productName = name || "Product";

  const validId =
    id !== null &&
    id !== undefined &&
    String(id).trim() !== "";

  const productUrl = validId
    ? `/product-details/${encodeURIComponent(String(id))}`
    : "/shop";

  const validPrice = isValidPrice(newPrice);

  const currentPrice = validPrice
    ? Number(newPrice)
    : 0;

  const previousPrice = isValidPrice(oldPrice)
    ? Number(oldPrice)
    : 0;

  const ratingValue = Number(rating);

  const safeRating = Number.isFinite(ratingValue)
    ? Math.min(5, Math.max(0, ratingValue))
    : 0;

  const hasDiscount =
    validPrice && previousPrice > currentPrice;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((previousPrice - currentPrice) / previousPrice) * 100
      )
    : 0;

  const canAddToCart =
    validId &&
    validPrice &&
    typeof onAddToCart === "function";

  /* ========================================
     Add to Cart
  ======================================== */

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!canAddToCart) return;

    onAddToCart({
      id,
      src,
      imgUrl: src,
      name: productName,
      category,
      newPrice: currentPrice,
      rating: safeRating,
      quantity: 1,
    });

    navigate("/cart");
  };

  /* ========================================
     Favorite Toggle
  ======================================== */

  const handleFavoriteToggle = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsFavorited((previous) => !previous);
  };

  /* ========================================
     Rating Stars
  ======================================== */

  const renderRating = () =>
    Array.from({ length: 5 }, (_, index) => {
      const remainingRating = safeRating - index;

      if (remainingRating >= 1) {
        return <FaStar key={index} />;
      }

      if (remainingRating >= 0.5) {
        return <FaStarHalfAlt key={index} />;
      }

      return <FaRegStar key={index} />;
    });

  return (
    <article className="item-card">

      {/* ====================================
          Product Image
      ==================================== */}

      <div className="card-image-wrapper">

        <Link
          to={productUrl}
          className="card-image-link"
          aria-label={`View ${productName}`}
        >
          {src && !imageError ? (
            <img
              src={src}
              alt={productName}
              className="card-product-image"
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="card-image-placeholder">
              <FiImage aria-hidden="true" />
              <span>Image unavailable</span>
            </div>
          )}
        </Link>

        {/* Discount Badge */}

        {hasDiscount && discountPercentage > 0 && (
          <span className="card-discount-badge">
            -{discountPercentage}%
          </span>
        )}

        {/* ====================================
            Product Action Icons
        ==================================== */}

        <div className="card-icons">

          {/* Original Favorite Heart */}

          <button
            type="button"
            className={`card-icon-button icon-heart ${
              isFavorited ? "favorited" : ""
            }`}
            onClick={handleFavoriteToggle}
            aria-pressed={isFavorited}
            aria-label={
              isFavorited
                ? `Remove ${productName} from favorites`
                : `Add ${productName} to favorites`
            }
            title={
              isFavorited
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            <span aria-hidden="true">
              {isFavorited ? "❤️" : "🤍"}
            </span>
          </button>

          {/* View Product */}

          <Link
            to={productUrl}
            className="card-icon-button icon-eye"
            aria-label={`View details for ${productName}`}
            title="View product"
          >
            <FiEye aria-hidden="true" />
          </Link>

          {/* Add to Cart */}

          <button
            type="button"
            className="card-icon-button icon-cart"
            onClick={handleAddToCart}
            disabled={!canAddToCart}
            aria-label={`Add ${productName} to cart`}
            title="Add to cart"
          >
            <FiShoppingBag aria-hidden="true" />
          </button>

        </div>
      </div>

      {/* ====================================
          Product Information
      ==================================== */}

      <div className="card-product-info">

        {/* Category */}

        <p className="card-category">
          {category || "Our Collection"}
        </p>

        {/* Product Name */}

        <h4 className="card-product-name">
          <Link to={productUrl}>
            {productName}
          </Link>
        </h4>

        {/* Product Rating */}

        <div
          className="rating"
          aria-label={`Rated ${safeRating} out of 5 stars`}
        >
          <span
            className="card-rating-stars"
            aria-hidden="true"
          >
            {renderRating()}
          </span>

          <span className="card-rating-value">
            {safeRating.toFixed(1)}
          </span>
        </div>

        {/* Product Prices */}

        <div className="price">

          <span className="card-current-price">
            {validPrice
              ? currencyFormatter.format(currentPrice)
              : "Price unavailable"}
          </span>

          {hasDiscount && (
            <span className="old-price">
              {currencyFormatter.format(previousPrice)}
            </span>
          )}

        </div>

        {/* View Details Button */}

        <div className="card-buttons">
          <Link
            to={productUrl}
            className="card-details-button"
          >
            <span>View Details</span>

            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

      </div>
    </article>
  );
}

export default CardItem;
