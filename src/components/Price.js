import React from 'react';
import { Badge } from 'react-bootstrap';
import product from '../Product';

const Price = () => {
  return (
    <div className="my-3">
      <Badge bg="success" className="fs-5 p-3">
        {product.price} FCFA
      </Badge>
      <span className="text-muted ms-2">TTC</span>
    </div>
  );
};

export default Price;