import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { validateEmail, validatePassword } from "../utils/validators";

const Login = () => {
  const { login, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to products
  if (token) navigate("/products");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validate email and password
    if (!validateEmail(email)) return alert("Enter a valid email address");
    if (!validatePassword(password))
      return alert("Password must be at least 4 characters long");

    // ✅ Skip API — accept any credentials
    try {
      setLoading(true);

      // Fake token
      const fakeToken = "dummy_token_" + new Date().getTime();

      // Fake user data
      const fakeUser = {
        id: 1,
        name: email.split("@")[0],
        email,
      };

      // Save to context
      login(fakeToken, fakeUser);

      // Redirect to products
      navigate("/products");
    } catch (err) {
      console.error(err);
      alert("Something went wrong, please try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-4 text-center">Login</h2>

        <label className="block mb-2 text-sm">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="you@example.com"
          className="w-full p-2 border rounded mb-3"
          required
        />

        <label className="block mb-2 text-sm">Password</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="your password"
          className="w-full p-2 border rounded mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded mb-3"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="text-sm text-gray-600 text-center">
          <p>You can enter any email and password to continue.</p>
        </div>
      </form>
    </div>
  );
};

export default Login;
