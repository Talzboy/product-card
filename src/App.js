import React from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

const firstName = 'Sala';

function App() {
  return (
    <Container className="my-5">
      <Card className="shadow-lg product-card border-0">
        <Card.Header className="bg-gradient text-white text-uppercase text-center py-3">
          Spotlight Product
        </Card.Header>
        <Image />
        <Card.Body>
          <Card.Title className="display-6 text-primary mb-3">
            <Name />
          </Card.Title>
          <Card.Text className="lead mb-4">
            <Description />
          </Card.Text>
          <Card.Text className="h4 text-success mb-3">
            <Price />
          </Card.Text>
          <Button variant="outline-primary" className="shadow-sm">
            Add to Cart
          </Button>
        </Card.Body>
        <Card.Footer className="text-center text-muted py-3">
          {firstName ? `Hello, ${firstName}!` : 'Hello, there!'}
        </Card.Footer>
      </Card>

      {firstName ? (
        <div className="text-center mt-4">
          <img
            className="greeting-image rounded"
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=650&q=80"
            alt="Welcome illustration"
          />
        </div>
      ) : null}
    </Container>
  );
}

export default App;
