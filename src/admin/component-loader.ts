import { ComponentLoader } from 'adminjs';

const componentLoader = new ComponentLoader();

componentLoader.override('Login', '../components/login/index.js');

export default componentLoader;
