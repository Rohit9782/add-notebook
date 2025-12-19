import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Signup1 = (props) => {
  const [credentials, setCredentials] = useState({ name: '', email: '', password: '', cpassword: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {name, email, password} = credentials;
    const response = await fetch('http://localhost:5000/api/auth/createuser', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({name, email, password}),
    });

    const json = await response.json();
    console.log(json);

    if (json.success) {
      // Save token and redirect
      localStorage.setItem('token', json.authtoken);
      navigate('/');
      props.showAlert("Account Created Successfully", "success");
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
        <h3 className="text-center mb-4">SignUp</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="name"
              className="form-control"
              // value={credentials.email}
              onChange={onChange}
              id="name"
              name="name"
              placeholder="Enter your Name"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              // value={credentials.email}
              onChange={onChange}
              id="email"
              name="email"
              placeholder="Enter your Email"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              // value={credentials.password}
              onChange={onChange}
              id="password"
              name="password"
              placeholder="Enter your password" minLength={5}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="cpassword" className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              // value={credentials.password}
              onChange={onChange}
              id="cpassword"
              name="cpassword"
              placeholder="Confirm your password" minLength={5}
              required
            />
          </div>

          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="notRobot" />
            <label className="form-check-label" htmlFor="notRobot">I am not a robot 🤖</label>
          </div>

          <button type="submit" className="btn btn-primary w-100" style={{ borderRadius: "6px" }}>
            SignUp
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup1
