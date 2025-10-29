import React from 'react';
import { Card } from 'react-bootstrap';
import product from '../Product';

const Description = () => {
  return (
    <Card.Text className="text-dark lh-base">
      {product.description}
    </Card.Text>
  );
};

export default Description;