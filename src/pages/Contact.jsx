import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="py-5">
      <Container>
        <Row className="justify-content-center mb-5">
          <Col md={8} className="text-center">
            <h1 className="display-4 mb-4">Contact Us</h1>
            <p className="lead">
              Have questions or want to make a reservation? Get in touch with us!
            </p>
          </Col>
        </Row>

        <Row>
          {/* Contact Information */}
          <Col md={5} className="mb-4 mb-md-0">
            <Card>
              <Card.Body>
                <h2 className="h4 mb-4">Restaurant Information</h2>
                
                <div className="mb-4">
                  <h3 className="h5">Location</h3>
                  <p className="mb-0">
                    123 Restaurant Street<br />
                    Toronto, ON M1M 1M1<br />
                    Canada
                  </p>
                </div>

                <div className="mb-4">
                  <h3 className="h5">Hours</h3>
                  <dl className="mb-0">
                    <dt>Mon-Fri:</dt>
                    <dd>11:00 AM - 10:00 PM</dd>
                    <dt>Sat-Sun:</dt>
                    <dd className="mb-0">10:00 AM - 11:00 PM</dd>
                  </dl>
                </div>

                <div>
                  <h3 className="h5">Contact</h3>
                  <dl className="mb-0">
                    <dt>Phone:</dt>
                    <dd>
                      <a href="tel:+1234567890" className="text-decoration-none">
                        (123) 456-7890
                      </a>
                    </dd>
                    <dt>Email:</dt>
                    <dd className="mb-0">
                      <a href="mailto:contact@restaurant.com" className="text-decoration-none">
                        contact@restaurant.com
                      </a>
                    </dd>
                  </dl>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Form */}
          <Col md={7}>
            <Card>
              <Card.Body>
                <h2 className="h4 mb-4">Send us a Message</h2>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Button type="submit" variant="primary" size="lg">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
} 