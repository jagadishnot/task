import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // Basic validation
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      // --------------------------------
      // 1. Create user in Supabase Auth
      // --------------------------------

      const {
        data,
        error: signUpError,
      } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password: password,
      });

      if (signUpError) {
        const errorMessage = signUpError.message.toLowerCase();

        if (
          errorMessage.includes("already") ||
          errorMessage.includes("registered") ||
          errorMessage.includes("exists")
        ) {
          setError(
            "User already exists. Please login."
          );
        } else {
          setError(signUpError.message);
        }

        return;
      }

      const user = data.user;

      if (!user) {
        setError("Registration failed. Please try again.");
        return;
      }

      // --------------------------------
      // 2. Create profile in database
      // --------------------------------

      const {
        error: profileError,
      } = await supabase
        .from("profiles")
        .insert({
          id: user.id,
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          role: "user",
        });

      if (profileError) {
        console.error(
          "Profile creation error:",
          profileError
        );

        setError(
          "Account was created, but profile creation failed."
        );

        return;
      }

      // --------------------------------
      // 3. Registration successful
      // --------------------------------

      setMessage(
        "Registration successful! Redirecting to login..."
      );

      // Clear form
      setFullName("");
      setEmail("");
      setPassword("");

      // Go to login after a short delay
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.error(
        "Registration error:",
        error
      );

      setError(
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        {/* Header */}
        <h1>Create Account</h1>

        <p>Register to continue</p>

        {/* Registration Form */}
        <form onSubmit={handleRegister}>

          {/* Full Name */}
          <div className="form-group">

            <label htmlFor="fullName">
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
              required
              disabled={loading}
            />

          </div>

          {/* Email */}
          <div className="form-group">

            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              disabled={loading}
            />

          </div>

          {/* Password */}
          <div className="form-group">

            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              minLength={6}
              required
              disabled={loading}
            />

            <small>
              Password must be at least 6 characters.
            </small>

          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Register"}
          </button>

        </form>

        {/* Success Message */}
        {message && (
          <p className="success-message">
            {message}
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {/* Login Link */}
        <div className="auth-switch">

          <p>
            Already have an account?{" "}

            <button
              type="button"
              onClick={() => navigate("/login")}
              disabled={loading}
            >
              Login
            </button>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;