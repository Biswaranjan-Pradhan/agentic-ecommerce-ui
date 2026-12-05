import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Signin = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const { logIn } = useContext(AuthContext);

  const signInHandler = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    try {
      const response = await fetch("/api/v1/users/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: emailId,
          password,
        }),
      });
      const data = await response.json();
      const loginData = data.data;

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Signin Failed");
      }

      localStorage.setItem("token", loginData.accessToken);
      logIn(loginData.user);
      setEmailId("");
      setPassword("");
      navigate(loginData.user.role === "ADMIN" ? "/adminpanel" : "/");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again.",
      );
    }
  };
  return (
    <div>
      <div className="w-100 box-content min-h-200px mx-auto mt-8 max-w-md flex flex-col items-center justify-center bg-gray-100 border border-gray-300 rounded-lg p-8 shadow-md">
        <h2 className="text-2xl font-bold mb-6">Signin</h2>
        <form onSubmit={signInHandler} className="w-full">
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
          <div>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 hover:cursor-pointer"
            >
              Signin
            </button>
          </div>
          <p className="text-sm text-gray-600 text-left mt-4">
            Don't have account?{" "}
            <Link to="/signup" className="text-blue-500 hover:underline">
              Signup
            </Link>
          </p>
          <p className="text-sm text-red-500 text-left mt-4">{errorMessage}</p>
        </form>
      </div>
    </div>
  );
};

export default Signin;
