import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaUserSecret } from 'react-icons/fa';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const signup = async () => {
    await axios.post('http://localhost:5000/signup', {
      email,
      password
    });

    alert('AGENT REGISTERED');
  };

  const login = async () => {
    try {
      const response = await axios.post('http://localhost:5000/login', {
        email,
        password
      });

      localStorage.setItem('token', response.data.token);

      navigate('/dashboard');
    } catch (error) {
      alert('ACCESS DENIED');
    }
  };

  return (
    <div className="container">
      <div className="overlay"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="login-card"
      >
        <FaUserSecret className="icon" />

        <h1>BLACKSITE</h1>

        <p>CLASSIFIED AGENT ACCESS</p>

        <input
          type="email"
          placeholder="Agent Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>ENTER HQ</button>

        <button className="signup-btn" onClick={signup}>
          REGISTER AGENT
        </button>
      </motion.div>
    </div>
  );
}

export default Login;
