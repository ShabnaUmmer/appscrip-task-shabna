import React from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import './ProductCard.css';

class ProductCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isWishlisted: false,
      imageLoaded: false,
      imageError: false
    };
  }

  handleWishlistToggle = () => {
    this.setState(prevState => ({
      isWishlisted: !prevState.isWishlisted
    }));
  };

  handleImageLoad = () => {
    this.setState({ imageLoaded: true });
  };

  handleImageError = () => {
    this.setState({ imageError: true });
  };

  handleSeePricing = () => {
    alert("Please login to see pricing and add items to wishlist");
  };

  render() {
    const { product } = this.props;
    const { isWishlisted, imageLoaded, imageError } = this.state;

    if (!product) return null;

    return (
      <div className="product-card">
        {/* Image Container */}
        <div className="product-image-container">
          {!imageLoaded && !imageError && (
            <div className="image-placeholder">Loading...</div>
          )}
          {imageError ? (
            <div className="image-error">Image not available</div>
          ) : (
            <img 
              src={product.image} 
              alt={product.title} 
              className="product-image" 
              onLoad={this.handleImageLoad}
              onError={this.handleImageError}
              style={{ display: imageLoaded ? 'block' : 'none' }}
            />
          )}
        </div>

        {/* Product Details and Action */}
        <div className="product-details">
          {/* Product Title */}
          <h3 className="product-title" title={product.title}>
            {product.title}
          </h3>
          
          {/* Price/Action Row */}
          <div className="product-action-row">
            <p 
              className="product-price-link"
              onClick={this.handleSeePricing}
              title="Click to see pricing"
            >
            <span className='sign-in'> Sign in </span>or create an account to see pricing
            </p>
            
            {/* Favorite/Wishlist Icon */}
            <div 
              className={`wishlist-icon ${isWishlisted ? 'wishlisted' : ''}`}
              onClick={this.handleWishlistToggle}
              title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {isWishlisted ? <FaHeart /> : <FaRegHeart />}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ProductCard;