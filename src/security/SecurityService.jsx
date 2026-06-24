import Keycloak from "keycloak-js";

const keycloakConfig = {
  url: 'http://localhost:8177/auth',
  realm: 'GDE_Login_Simulation',
  clientId: 'gde_client',
  clientSecret: 'dkQYofxWJxfz8ofG5FKrnFCVbYwRI6gc',      
};
const kc = new Keycloak(keycloakConfig);


//const initKeycloak = (onAuthenticatedCallback) => {
  await kc.init({ onLoad: 'login-required',  pkceMethod: 'S256',
  })
    .then((authenticated) => {
      if (!authenticated) {
        console.log("user is not authenticated..!");
      }
     else
     {
      console.log("user is authenticated..!", kc.token);
     }
      //onAuthenticatedCallback();
    })
    .catch(console.error);

const doLogin = kc.login;
let idempiereSecurityToken = null;

const doLogout = kc.logout;

const getToken = () => kc.token;

const getTokenParsed = () => kc.tokenParsed;

const isLoggedIn = () => !!kc.token;

const updateToken = (successCallback) =>
  kc.updateToken(5)
    .then(successCallback)
    .catch(doLogin);

const getUsername = () => kc.tokenParsed?.name;
const getEmail = () => kc.tokenParsed?.email;
const getTenant = () => kc.tokenParsed?.tenant_owner;
const hasRole = (roles) => roles.some((role) => kc.hasRealmRole(role));
const hasEmail = (emails) => emails.some((email) => getEmail(email));

const SecurityService = {
  //initKeycloak,
  idempiereSecurityToken,
  doLogin,
  doLogout,
  isLoggedIn,
  getToken,
  getTokenParsed,
  updateToken,
  getUsername,
  hasRole,
  getEmail,
  hasEmail,
  getTenant,
};
export default SecurityService;