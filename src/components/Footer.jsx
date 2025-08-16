import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="bg-light py-4 mt-auto">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Restaurant Name. All rights reserved.
            </p>
          </Col>
          <Col md={6}>
            <nav className="d-flex justify-content-center justify-content-md-end gap-4">
              <Link to="/about" className="nav-link">
                About Us
              </Link>
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
              <a href="tel:+1234567890" className="nav-link">
                (123) 456-7890
              </a>
            </nav>
          </Col>
        </Row>
      </Container>
    </footer>
  );
} 