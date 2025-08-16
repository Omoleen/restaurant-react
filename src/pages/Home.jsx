import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { getFoodItems } from '../services/api';

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        console.log('Fetching food items...');
        const items = await getFoodItems();
        console.log('Received food items:', items);
        // Filter for available items and take the first 3
        const featured = items
          .filter(item => item.isAvailable)
          .slice(0, 3);
        setFeaturedItems(featured);
      } catch (error) {
        console.error('Error fetching featured items:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedItems();
  }, []);

  return (
    <div>
      {/* Hero section */}
      <section className="bg-light py-5 text-center">
        <Container>
          <h1 className="display-4 mb-4">Welcome to Our Restaurant</h1>
          <p className="lead mb-5">
            Experience the finest dining with our carefully crafted menu and exceptional service.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Button as={Link} to="/menu" variant="primary">
              View Menu
            </Button>
            <Button as={Link} to="/contact" variant="outline-primary">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>

      {/* Featured items section */}
      <section className="py-5">
        <Container>
          <h2 className="mb-4">Featured Items</h2>
          {loading ? (
            <p>Loading featured items...</p>
          ) : (
            <Row>
              {featuredItems.map((item) => (
                <Col key={item._id} md={4} className="mb-4">
                  <Card>
                    <div className="card-img-placeholder">
                      {item.name}
                    </div>
                    <Card.Body>
                      <Card.Title>{item.name}</Card.Title>
                      <Card.Text>
                        <div className="mb-2">{item.category}</div>
                        <div className="h5">${item.price}</div>
                        {!item.isAvailable && (
                          <div className="text-danger">Not Available</div>
                        )}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>
    </div>
  );
} 