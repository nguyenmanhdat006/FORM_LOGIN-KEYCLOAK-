// src/configurations/configuration.js
export const CONFIG = {
  API_GATEWAY: "http://localhost:8000/api/v1",

  // ===== KEYCLOAK =====
  KEYCLOAK_URL: "http://localhost:8081",
  KEYCLOAK_REALM: "nguyendat",
  KEYCLOAK_CLIENT_ID: "react_client",
};

export const API = {
  REGISTRATION: "/auth/register",

  // ví dụ API bảo vệ
  PROFILE: "/profile",
};
