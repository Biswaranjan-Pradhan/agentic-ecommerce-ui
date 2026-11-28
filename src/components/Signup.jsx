import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [fName, setFname] = useState("");
  const [lName, setLname] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const signUpHandler = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);

    const userDetails = {
      firstName: fName,
      lastName: lName,
      email: emailId,
      password,
    };

    try {
      const response = await fetch("/api/v1/users/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(userDetails)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      navigate("/signin");
      setSuccess("Account created successfully.");
      setPassword("");
      setEmailId("");
      setFname("");
      setLname("");
      setEmailId("");
      setPassword("");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to sign up. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-100 box-content min-h-200px mx-auto mt-8 max-w-md flex flex-col items-center justify-center bg-gray-100 border border-gray-300 rounded-lg p-8 shadow-md">
      <h2 className="text-2xl font-bold mb-6">Signup</h2>
      <form onSubmit={signUpHandler} className="w-full">
        <div className="mb-4">
          <label>First Name</label>
          <input
            type="text"
            value={fName}
            required
            className="border border-gray-300 rounded px-3 py-2 w-full"
            onChange={(e) => {
              setFname(e.target.value);
            }}
          />
        </div>
        <div className="mb-4">
          <label>Last Name</label>
          <input
            type="text"
            value={lName}
            required
            className="border border-gray-300 rounded px-3 py-2 w-full"
            onChange={(e) => {
              setLname(e.target.value);
            }}
          />
        </div>
        <div className="mb-4">
          <label>Email</label>
          <input
            type="email"
            value={emailId}
            required
            className="border border-gray-300 rounded px-3 py-2 w-full"
            onChange={(e) => {
              setEmailId(e.target.value);
            }}
          />
        </div>
        <div className="mb-4">
          <label>Password</label>
          <input
            type="password"
            value={password}
            required
            className="border border-gray-300 rounded px-3 py-2 w-full"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>
        <div className="mb-4">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-500" disabled={isSubmitting}>
            {isSubmitting ? "Signing up..." : "Signup"}
          </button>
        </div>
        <p className="text-sm text-gray-600 text-left mt-4">
          Already have an account? <Link to="/signin" className="text-blue-500 hover:underline">
            Signin
          </Link>
        </p>
        <p className="text-sm text-red-500 text-left mt-4"> {error && <p role="alert">{error}</p>}</p>
        
        {success && <p role="status">{success}</p>}
      </form>
    </div>
  );
};

export default Signup;
