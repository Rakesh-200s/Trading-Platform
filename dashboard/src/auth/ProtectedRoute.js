
import React, { useEffect, useState } from "react";

const ProtectedRoute = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      try {
        const response = await fetch(
          "http://localhost:3002/auth/verify",
          {
            credentials: "include",
          }
        );

        if (!response.ok) {
          setAuthenticated(false);
          return;
        }

        const data = await response.json();
        setAuthenticated(data.authenticated === true);
      } catch (error) {
        console.error("Authentication check failed:", error);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, []);

  useEffect(() => {
    if (!loading && !authenticated) {
      window.location.replace("http://localhost:3000/login");
    }
  }, [loading, authenticated]);

  if (loading || !authenticated) {
    return <h2>Checking authentication...</h2>;
  }

  return children;
};

export default ProtectedRoute;
