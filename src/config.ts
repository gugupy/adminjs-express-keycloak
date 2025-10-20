const keycloakConfig = {
  keycloakUrl: process.env.KEYCLOAK_URL || 'http://localhost:8080', // Your Keycloak server URL
  realm: process.env.KEYCLOAK_REALM || 'your-realm-name', // Your realm name
  clientId: process.env.KEYCLOAK_CLIENT_ID || 'your-client-id', // Your client ID
  clientSecret: process.env.KEYCLOAK_CLIENT_SECRET || 'your-client-secret', // Your client secret
  redirectUri: process.env.ADMINJS_REDIRECT_URI || 'http://localhost:3000/admin/login',
};

export default keycloakConfig;
