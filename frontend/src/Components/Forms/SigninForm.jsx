import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.css'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
function SigninForm() {

  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();
  const handleSignin = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8000/api/signin', {email, password})
    .then((res) => {
      console.log(res.data);
      toast.success('Signin successfully');
      navigate(`/dashboard/${res.data.user.first_name}`);
    })
    .catch((err) => {
      toast.error(err.response.data.message);
      console.log(err);
    })
  }
  return (
    <Form className="form">
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
      </Form.Group>
     <span className="d-flex justify-content-between">
     <Link to="/signup">Don't have an account?</Link>
     <Link to="/forgot-password">Forgot Password?</Link>
     </span>
      <Button variant="primary" type="submit" onClick={handleSignin}>
        Submit
      </Button>
    </Form>
  );
}

export default SigninForm;