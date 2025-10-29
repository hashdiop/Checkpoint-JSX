// src/components/Name.js
import React from 'react';
import { Card } from 'react-bootstrap';
import product from '../Product';

const Name = () => {
  return (
    <Card.Title className="text-primary fw-bold fs-2">
      {product.name}
    </Card.Title>
  );
};

export default Name;