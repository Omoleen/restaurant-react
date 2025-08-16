import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ButtonGroup } from 'react-bootstrap';
import { getFoodItems } from '../services/api';

export default function Menu() {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        const items = await getFoodItems();
        setFoodItems(items);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(items.map(item => item.category))];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error('Error fetching food items:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItems();
  }, []);

  const filteredItems = selectedCategory === 'all'
    ? foodItems
    : foodItems.filter(item => item.category === selectedCategory);

  return (
    <div className="py-5">
      <Container>
        <h1 className="mb-4">Our Menu</h1>
        
        {/* Category filter */}
        <div className="mb-4">
          <ButtonGroup>
            <Button
              variant={selectedCategory === 'all' ? 'primary' : 'outline-primary'}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'primary' : 'outline-primary'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </ButtonGroup>
        </div>

        {loading ? (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <Row>
            {filteredItems.map((item) => (
              <Col key={item._id} md={4} className="mb-4">
                <Card>
                  <div className="card-img-placeholder">
                    {item.name}
                  </div>
                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>
                    <Card.Text>
                      <div className="mb-2">{item.description}</div>
                      <div className="text-muted mb-2">{item.category}</div>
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
    </div>
  );
} 