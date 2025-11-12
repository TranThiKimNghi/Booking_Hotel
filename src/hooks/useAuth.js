import { useState, useEffect } from "react";
import keycloak, { initKeycloak } from "@/config/keycloak";

export default function useAuth() {
  const [authenticated, setAuthenticated] = useState(null);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    initKeycloak()
      .then((auth) => {
        setAuthenticated(auth);
        if (auth) keycloak.loadUserProfile().then(setUserProfile);
      })
      .catch((err) => {
        console.error("Keycloak init failed:", err);
        setAuthenticated(false);
      });
  }, []);

  const login = () => keycloak.login({ redirectUri: window.location.origin });
  const logout = () => keycloak.logout({ redirectUri: window.location.origin });

  return { authenticated, userProfile, login, logout };
}
