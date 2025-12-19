import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = (props) => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: credentials.email,
                password: credentials.password
            }),
        });

        const json = await response.json();
        console.log(json);

        if (json.success) {
            // Save token and redirect
            localStorage.setItem('token', json.authtoken);
            navigate('/');
            props.showAlert("LoggedIn Successfully", "success");
        } else {
            props.showAlert("Invalid Credentials", "danger");
        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
            <div className="card p-4 shadow-lg" style={{ width: "380px", borderRadius: "12px" }}>

                <h3 className="text-center mb-4">Login</h3>

                <form onSubmit={handleSubmit} >
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input 
                            type="email"
                            className="form-control"
                            value={credentials.email}
                            onChange={onChange}
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input 
                            type="password"
                            className="form-control"
                            value={credentials.password}
                            onChange={onChange}
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input" id="notRobot" />
                        <label className="form-check-label" htmlFor="notRobot">I am not a robot 🤖</label>
                    </div>

                    <button type="submit" className="btn btn-primary w-100" style={{ borderRadius: "6px" }}>
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
