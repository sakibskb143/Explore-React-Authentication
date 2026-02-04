import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Link } from "react-router";

const SignUp = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [showpassword, setShowpassword] = useState(false);

  const handleEmail = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const email = formData.get("email");
    const password = formData.get("password");
    const terms = formData.get("terms") === "on";
    const name = formData.get('name');
    const photoURL = formData.get('photoURL');


    console.log(email, password, terms,name,photoURL);

    // password validation
    // const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    // if (!passRegex.test(password)) {
    //   setErrorMessage(
    //     "Password must be at least 6 characters and contain at least one letter and one number.",
    //   );
    //   return;
    // }
    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    if (!/[A-Za-z]/.test(password)) {
      setErrorMessage("Password must contain at least one letter.");
      return;
    }

    if (!/\d/.test(password)) {
      setErrorMessage("Password must contain at least one number.");
      return;
    }

    //create user
    setSuccess(false);
    setErrorMessage("");

    if (!terms) {
      setErrorMessage("Please agree with all terms & conditions.");
      return;
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("User created:", result.user);

        // Use result.user instead of auth.currentUser
        sendEmailVerification(result.user)
          .then(() => {
            alert("Verification email sent! Please check your inbox.");
            setSuccess(true);
          })
          .catch((error) => {
            console.log("Verification email error:", error);
            setErrorMessage("Failed to send verification email.");
          });

         // profile update
         const profile = {
            displayName : name ,
            photoURL:photoURL
         }

         updateProfile(result.user,profile)
         .then(()=>{
              console.log("User Profile Update.")
         }).catch((error)=>{
            console.log(error)
         })

      })
      .catch((error) => {
        console.log("Sign up error:", error.message);
        setErrorMessage(error.message);
      });
  };

  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Please Sign Up!</h1>
        <form onSubmit={handleEmail} className="fieldset">
          <label className="label">User Name</label>
          <input
            type="text"
            className="input"
            placeholder="User Name"
            name="name"
          />
          <label className="label">Photo URL</label>
          <input
            type="url"
            className="input"
            placeholder="Photo URL"
            name="photoURL"
          />
          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            name="email"
          />
          <label className="label">Password</label>
          <div className="relative">
            <input
              type={showpassword ? "text" : "password"}
              className="input pr-12 w-full"
              placeholder="Password"
              name="password"
            />

            <button
              onClick={() => setShowpassword(!showpassword)}
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
            >
              {showpassword ? (
                <IoIosEyeOff size={20} />
              ) : (
                <IoIosEye size={20} />
              )}
            </button>
          </div>

          
          <label className="label">
            <input type="checkbox" className="checkbox" name="terms" />
            Agreed all terms & condition
          </label>
          <button className="btn btn-neutral mt-4">SignUp</button>
        </form>
        <div>
          {errorMessage && <p className="text-red-500">{errorMessage}</p>}
          {success && (
            <p className="text-green-500">SignUp is Successfully Complete</p>
          )}
        </div>
        <div>
          <p>
            Already have an account? Please{" "}
            <Link className="text-blue-500 underline" to={"/login"}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
