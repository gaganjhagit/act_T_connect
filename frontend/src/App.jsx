
import { useState } from 'react';
import { Navbar, Container, Nav, Button, Carousel, Modal, Form } from 'react-bootstrap';
import axios from 'axios';

function App() {
 
  const [showModal, setShowModal] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleClose = () => setShowModal(false);
  const handleShow = () => {
    setShowModal(true);
    setIsLoginMode(true); 
    setErrors({});
  };

  const validateRegistration = () => {
    const newErrors = {};
    
    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = 'Confirm Password is required';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLoginMode) {
     
      axios.post('http://localhost:5000/login', { email, password })
        .then(result => {
          if (result.data === "Success") {
            alert("Login Successful! Welcome.");
            handleClose();
          } else {
            alert(result.data);
          }
        })
        .catch(err => console.log(err));
    } else {
      
      if (!validateRegistration()) {
        return;
      }
      
      axios.post('http://localhost:5000/register', { name, email, phone, password })
        .then(result => {
          alert("Registration Successful! Please Login now.");
          setIsLoginMode(true);
          setName('');
          setPhone('');
          setConfirmPassword('');
          setErrors({});
        })
        .catch(err => console.log(err));
    }
  };

  return (
    <div className="App">
      
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">My MERN App</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
            </Nav>
            {/* Login Button */}
            <Button variant="primary" onClick={handleShow}>Login / Signup</Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://placehold.co/800x400/orange/white?text=Slide+1"
              alt="First slide"
              height="400px"
            />
            <Carousel.Caption>
              <h3>First Slide Label</h3>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://placehold.co/800x400/blue/white?text=Slide+2"
              alt="Second slide"
              height="400px"
            />
            <Carousel.Caption>
              <h3>Second Slide Label</h3>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Container>
    
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{isLoginMode ? 'Login' : 'Register'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {!isLoginMode && (
              <>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Enter full name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    isInvalid={!!errors.name}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control 
                    type="tel" 
                    placeholder="Enter 10-digit phone number" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    isInvalid={!!errors.phone}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.phone}
                  </Form.Control.Feedback>
                </Form.Group>
              </>
            )}

            <Form.Group className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="Enter email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                isInvalid={!!errors.email}
                required
              />
              <Form.Control.Feedback type="invalid">
                {errors.email}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                isInvalid={!!errors.password}
                required
              />
              <Form.Control.Feedback type="invalid">
                {errors.password}
              </Form.Control.Feedback>
            </Form.Group>

            {!isLoginMode && (
              <Form.Group className="mb-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control 
                  type="password" 
                  placeholder="Confirm Password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  isInvalid={!!errors.confirmPassword}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.confirmPassword}
                </Form.Control.Feedback>
              </Form.Group>
            )}

            <Button variant="primary" type="submit" className="w-100">
              {isLoginMode ? 'Login' : 'Register'}
            </Button>
          </Form>
        </Modal.Body>
        <Modal.Footer>
        
          {isLoginMode ? (
            <p>
              Account nahi hai?{' '}
              <span 
                style={{ color: 'blue', cursor: 'pointer', fontWeight: 'bold' }} 
                onClick={() => {
                  setIsLoginMode(false);
                  setErrors({});
                }}
              >
                Register Karein
              </span>
            </p>
          ) : (
            <p>
              Already registered hain?{' '}
              <span 
                style={{ color: 'blue', cursor: 'pointer', fontWeight: 'bold' }} 
                onClick={() => {
                  setIsLoginMode(true);
                  setErrors({});
                }}
              >
                Login Karein
              </span>
            </p>
          )}
        </Modal.Footer>
      </Modal>

    </div>
  );
}

export default App;