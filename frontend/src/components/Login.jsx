import { useState, useEffect } from "react";

function LoginPage({ navigateTo, onLogin }) {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        
        // Send login request to backend
        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `username=${encodeURIComponent(formData.username)}&password=${encodeURIComponent(formData.password)}`
        })
        .then(response => {
            if (response.redirected) {
                window.location.href = response.url;
            } else {
                return response.text();
            }
        })
        .then(data => {
            if (data === 'Invalid credentials') {
                setError('Invalid username or password');
            } else if (data) {
                onLogin({ username: formData.username });
            }
        })
        .catch(error => {
            console.error('Login error:', error);
            setError('Login failed. Please try again.');
        });
    };

    return (
        <div className="auth-container">
            <h2>Login to Your Account</h2>
            {error && <div style={{color: 'red', marginBottom: '15px'}}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input 
                        type="text" 
                        id="username" 
                        name="username" 
                        value={formData.username}
                        onChange={handleChange}
                        required 
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        value={formData.password}
                        onChange={handleChange}
                        required 
                    />
                </div>
                <button type="submit" className="auth-submit">Login</button>
            </form>
            <div className="auth-link">
                Don't have an account? <a href="#" onClick={() => navigateTo('register')}>Register here</a>
            </div>
        </div>
    );
}

export default LoginPage
