import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.css'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
function SignupForm() {
    const [first_name,setFirstName] = useState('');
    const [last_name,setLastName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const navigate = useNavigate();
    const handleSignup = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8000/api/signup', {first_name, last_name, email, password})
        .then((res) => {
            toast.success('Signup successfully');
            navigate('/');
        })
        .catch((err) => {
            toast.error(err.response.data.message);
        })
    }
    return (
        <Form className="form">
            <Form.Group className="mb-3" controlId="formBasicFirstName">
                <Form.Label>First Name</Form.Label>
                <Form.Control type="text" placeholder="Enter First Name" value={first_name} onChange={(e) => setFirstName(e.target.value)}/>
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicLastName">
                <Form.Label>Last Name</Form.Label>
                <Form.Control type="text" placeholder="Enter Last Name" value={last_name} onChange={(e) => setLastName(e.target.value)}/>
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            </Form.Group>
            <Link to="/">Already have an account?</Link>
            <Button variant="primary" type="submit" onClick={handleSignup}>
                Submit
            </Button>
        </Form>
    );
}

export default SignupForm;