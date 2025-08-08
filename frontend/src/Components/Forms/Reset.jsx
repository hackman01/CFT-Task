import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.css'
import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
function Reset() {

    const [password,setPassword] = useState('');
    const [confirmPassword,setConfirmPassword] = useState('');
    const {token} = useParams();
    const navigate = useNavigate();
    const handleReset = (e) => {
        e.preventDefault();
        if(password !== confirmPassword){
            alert('Passwords do not match');
            return;
        }
        axios.post('http://localhost:8000/api/reset-password/'+token, {password})
        .then((res) => {
            toast.success('Password reset successfully');
            navigate('/');
        })
        .catch((err) => {
            toast.error('Password reset failed');
        })
    }
  return (
    <Form className="form">
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>New Password</Form.Label>
        <Form.Control type="password" placeholder="Enter New Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Confirm Password</Form.Label>
        <Form.Control type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
      </Form.Group>
     <span className="d-flex justify-content-between">
     <Link to="/">Signin</Link>
     </span>
      <Button variant="primary" type="submit" onClick={handleReset}>
        Submit
      </Button>
    </Form>
  );
}

export default Reset;