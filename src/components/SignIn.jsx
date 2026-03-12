import { useState } from "react";
import "./SignIn.css";
function SignIn(){

// Updated state to include username and confirmPassword
const [form, setForm] = useState ({
  email:'',
  password:'',
  confirmPassword:'', // Added field
  username:''         // Added field
});

// e is the event obj created by react when the input changes
function handleChange(e){
  const {name , value} = e.target;
  // This line uses obj destructing
  // e.target refers to the input element that triggered the event
  // from that input, we extract 2 properties name&value

  setForm( (prev) => ({ // prev represents the previous state
    ...prev, // spread operator, copies all the previous values into the new obj
    [name]: value // computed property name
    // update the property that matches the input's name
  }));
}

function handleSubmit(e){
  e.preventDefault();

  // Simple validation to check if passwords match
  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  console.log("The sign up data:", form);
  // Proceed with form submission (e.g., API call)
}

return (
  <form onSubmit={handleSubmit}>
    <h3>Sign up form</h3>

    <input
      name="username" // Added Username input
      value={form.username}
      onChange={handleChange}
      placeholder="Enter your username"
      required
    />

    <input
      name="email"
      value={form.email}
      onChange={handleChange}
      placeholder="Enter your email"
      type="email"
      required
    />

    <input
      name="password"
      type="password"
      value={form.password}
      onChange={handleChange}
      placeholder="Enter password"
      required
    />

    <input
      name="confirmPassword" // Added Confirm Password input
      type="password"
      value={form.confirmPassword}
      onChange={handleChange}
      placeholder="Confirm password"
      required
    />

    <button type="submit">
      SIGN UP
    </button>
  </form>
);
}

export default SignIn;
