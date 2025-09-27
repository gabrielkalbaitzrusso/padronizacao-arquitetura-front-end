import React from 'react';
import Button from '../common/Button';
import '../../styles/ProductCard.css';

const ProductCard = ({ product, onDetailsClick }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <Button onClick={() => onDetailsClick(product.id)} variant="primary">
          Ver Detalhes
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
