import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.css'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import axios from 'axios';
function ForgotForm() {

    const [email,setEmail] = useState('');
    const handleForgot = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8000/api/forgot-password', {email})
        .then((res) => {
            toast.success(res.data.message);
            return;
        })
        .catch((err) => {
            toast.error(err.response.data.message);
        })
    }
  return (
    <Form className="form">
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Form.Group>
     <span className="d-flex justify-content-between">
     <Link to="/">Signin</Link>
     </span>
      <Button variant="primary" type="submit" onClick={handleForgot}>
        Submit
      </Button>
    </Form>
  );
}

export default ForgotForm;