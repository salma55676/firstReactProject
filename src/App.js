import product1 from "./assets/products/product1.jpg";
import product2 from "./assets/products/product2.jpg";
import product3 from "./assets/products/product3.jpg";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navbar, Container, Nav, Row, Col, Card } from "react-bootstrap";

export default function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="light" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="/">My Store</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="/">Home</Nav.Link>
                <Nav.Link href="/products">Products</Nav.Link>
                <Nav.Link href="/about">About</Nav.Link>
                <Nav.Link href="/contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <Container>
          <h1 className="mb-4">Welcome to My Store</h1>
          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card>
               <Card.Img variant="top" src={product1} />

                <Card.Body>
                  <Card.Title>Wireless Headphones</Card.Title>
                  <Card.Text>
                    Experience immersive sound with these sleek wireless headphones. Designed for comfort and long listening sessions, they feature noise isolation, crystal-clear audio, and a modern minimalist design perfect for both work and leisure. Price: $19.99
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card>
                <Card.Img variant="top" src={product2} />

                <Card.Body>
                  <Card.Title>Sports Sneakers</Card.Title>
                  <Card.Text>
                    These lightweight sports sneakers combine style and performance. With a breathable mesh upper and cushioned sole, they provide all-day comfort whether you're heading out for a casual walk or an intense workout. Price: $24.99
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card>
                <Card.Img variant="top" src={product3} />

                <Card.Body>
                  <Card.Title>Smart Watch</Card.Title>
                  <Card.Text>
                    Stay connected and track your health with this stylish smart watch. Featuring fitness monitoring, real-time notifications, and a sleek digital display, it's the perfect blend of technology and elegance. Price: $29.99
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
