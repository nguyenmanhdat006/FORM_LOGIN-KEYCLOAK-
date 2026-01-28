import { useEffect, useState } from "react";
import keycloak from "./keycloak";

export default function AuthProvider({ children }) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    keycloak // ham khoi tao Keycloak Authentication Flow
      .init({
        onLoad: "check-sso",
        pkceMethod: "S256",
        checkLoginIframe: false,
      })
      .then(() => {
        setInitialized(true);
      })
      .catch((err) => {
        console.error("Keycloak init failed", err);
      });

    const refreshToken = setInterval(() => {
      if (keycloak.token) {
        keycloak.updateToken(30).catch(() => {
          keycloak.logout();
        });
      }
    }, 10000);

    return () => clearInterval(refreshToken);
  }, []);

  if (!initialized) {
    return <div>Authenticating...</div>;
  }

  return children;
}
