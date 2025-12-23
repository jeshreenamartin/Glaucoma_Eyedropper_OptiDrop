import { useState, useEffect } from "react";

function RegisterPage({ navigateTo }) {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: ''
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
        
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        
        setError('');
        
        // Send registration request to backend
        fetch('/api/register', {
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
            if (data === 'Username already exists!') {
                setError('Username already exists');
            } else if (!response.redirected) {
                navigateTo('login');
            }
        })
        .catch(error => {
            console.error('Registration error:', error);
            setError('Registration failed. Please try again.');
        });
    };

    return (
        <div className="auth-container">
            <h2>Create an Account</h2>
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
                <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input 
                        type="password" 
                        id="confirmPassword" 
                        name="confirmPassword" 
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required 
                    />
                </div>
                <button type="submit" className="auth-submit">Register</button>
            </form>
            <div className="auth-link">
                Already have an account? <a href="#" onClick={() => navigateTo('login')}>Login here</a>
            </div>
        </div>
    );
}

export default RegisterPage