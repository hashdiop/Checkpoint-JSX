// src/components/Image.js
import React from 'react';
import { Card } from 'react-bootstrap';
import product from '../Product';

const Image = () => {
  return (
    <Card.Img 
      variant="top" 
      src={product.image}
      style={{ 
        height: '300px', 
        objectFit: 'cover',
        borderRadius: '10px 10px 0 0'
      }}
    />
  );
};

export default Image;