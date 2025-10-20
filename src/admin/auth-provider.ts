import KeycloakAuthProvider, { authenticateKeycloak } from '@gugupy/adminjs-keycloak';

import keycloakConfig from '../config.js';

import componentLoader from './component-loader.js';

const provider = new KeycloakAuthProvider({
  componentLoader,
  authenticate: authenticateKeycloak,
  keycloakConfig,
});

export default provider;
