import KeycloakAuthProvider from '@gugupy/adminjs-keycloak';

import keycloakConfig from '../config.js';

import componentLoader from './component-loader.js';

const provider = new KeycloakAuthProvider({
  componentLoader,
  keycloakConfig,
});

export default provider;
