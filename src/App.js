
import React from 'react';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image' 

const firstName = "Hashpro";

function App() {
  return (
    <div className="App">
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            {/* Carte du produit */}
            <Card 
              className="shadow-lg border-0 product-card"
              style={{ 
                borderRadius: '15px',
                overflow: 'hidden'
              }}
            >
              <Image />
              <Card.Body className="p-4">
                <Name />
                <Price />
                <Description />
                <div className="mt-4">
                  <button className="btn btn-primary btn-lg w-100">
                    Ajouter au panier
                  </button>
                </div>
              </Card.Body>
            </Card>


            {/* Salutation */}
            <div className="text-center mt-4">
              {firstName ? (
                <>
                  <Alert variant="success" className="custom-alert">
                    <h4>Hello, {firstName} !</h4>
                    <p className="mb-0">Merci de visiter notre boutique !</p>
                  </Alert>
                  <img 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdwnTiopS7BaAN8DWsRWk06MKnxSAI3UIn_w&s" 
                    alt="Welcome"
                    className="welcome-image mt-3"
                    style={{
                      width: '150px',
                      height: '150px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '4px solid #0d6efd'
                    }}
                  />
                </>
              ) : (
                <Alert variant="warning" className="custom-alert">
                  <h4>👋 Hello, there !</h4>
                  <p className="mb-0">Bienvenue sur notre site !</p>
                </Alert>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;