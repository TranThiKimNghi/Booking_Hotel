// src/config/keycloak.js
import Keycloak from "keycloak-js";

// Khởi tạo một instance duy nhất
const keycloak = new Keycloak({
  url: "http://localhost:8080",
  realm: "homewise-realm",
  clientId: "homewise-client",
});

// Thêm promise init để các component chờ
let keycloakInitialized = false;
export function initKeycloak() {
  if (!keycloakInitialized) {
    keycloakInitialized = true;
    return keycloak.init({ onLoad: "check-sso", flow: "standard" });
  } 
  // Nếu đã init, trả về promise resolve ngay
  return Promise.resolve(keycloak.authenticated);
}

export default keycloak;
