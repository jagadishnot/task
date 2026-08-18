import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      setLoading(true);
      setError("");

      // Get currently logged-in user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      // Check authentication error
      if (userError) {
        throw userError;
      }

      // User is not logged in
      if (!user) {
        navigate("/login", { replace: true });
        return;
      }

      // Get user's profile from profiles table
      const {
        data: profileData,
        error: profileError,
      } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profileError) {
        throw profileError;
      }

      // Save profile data
      setProfile(profileData);

    } catch (error) {
      console.error("Profile error:", error);

      setError(
        "Unable to load your profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      // Redirect to login
      navigate("/login", { replace: true });

    } catch (error) {
      console.error("Logout error:", error);

      setError("Unable to logout. Please try again.");

      setLoggingOut(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-card">
          <h2>Loading...</h2>
          <p>Getting your account details.</p>
        </div>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-card">

          <h2>Something went wrong</h2>

          <p className="error-message">
            {error}
          </p>

          <button onClick={getProfile}>
            Try Again
          </button>

          <button
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>

        </div>
      </div>
    );
  }

  // Profile not found
  if (!profile) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-card">

          <h2>Profile Not Found</h2>

          <p>
            We couldn't find your profile information.
          </p>

          <button onClick={() => navigate("/login")}>
            Go to Login
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">

      <div className="dashboard-card">

        {/* Welcome */}
        <h1>
          Welcome, {profile.full_name} 👋
        </h1>

        <p>
          You are successfully logged in.
        </p>

        <hr />

        {/* User Details */}
        <h2>User Details</h2>

        <div className="user-details">

          <div className="detail-row">
            <strong>Name</strong>
            <span>
              {profile.full_name}
            </span>
          </div>

          <div className="detail-row">
            <strong>Email</strong>
            <span>
              {profile.email}
            </span>
          </div>

          <div className="detail-row">
            <strong>Role</strong>
            <span>
              {profile.role}
            </span>
          </div>

          <div className="detail-row">
            <strong>User ID</strong>
            <span>
              {profile.id}
            </span>
          </div>

          <div className="detail-row">
            <strong>Account Created</strong>
            <span>
              {profile.created_at
                ? new Date(
                    profile.created_at
                  ).toLocaleString()
                : "Not available"}
            </span>
          </div>

        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut
            ? "Logging out..."
            : "Logout"}
        </button>

      </div>

    </div>
  );
}

export default Dashboard;