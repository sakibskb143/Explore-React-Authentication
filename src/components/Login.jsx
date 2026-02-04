import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import React, { useRef, useState } from "react";
import { auth } from "../firebase/firebase.init";
import { Link } from "react-router";

const Login = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const emailref = useRef()
  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);

    //reset
    setErrorMessage("");
    setSuccess(false);

    //login user
    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        if (!result.user.emailVerified) {
          alert("Please Verify your Email address.");
        } else {
          setSuccess(true);
        }
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(error.message);
      });
  };

  const handleforgetPassword =()=>{
   
    const email = emailref.current.value ;
    console.log(emailref.current.value)
    console.log(email)
    setErrorMessage('')

    // send reset password email
    sendPasswordResetEmail(auth, email)
    .then(()=>{
        alert("A password reset email is sent.Please check you email")
    }).catch((error)=>{
        setErrorMessage(error.message)
    })
   
  }

  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleLogin} className="fieldset">
          <h1 className="text-3xl font-bold">Login now!</h1>
          <label className="label" >Email</label>
          <input
            type="email"
            className="input"
            name="email"
            placeholder="Email"
            ref={emailref}
          />
          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            name="password"
            placeholder="Password"
          />
          <div>
            <a onClick={handleforgetPassword } className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
        <div>
          {errorMessage && <p className="text-red-500">{errorMessage}</p>}
          {success && (
            <p className="text-green-500">User logged in Successfully</p>
          )}
          <p>
            Don’t you have an account?
            <Link className="text-blue-500 underline" to={"/signUp"}>
              Sign up
            </Link>{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
<h1>This is Login</h1>;
