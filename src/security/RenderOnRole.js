import SecurityService from "./SecurityService";
import PropTypes from 'prop-types'
//import UserService from "./UserService";
import NotAllowed from "./NotAllowed";

const RenderOnRole = ({ roles, showNotAllowed, children }) => (
  
    SecurityService.hasRole(roles)) ? children : showNotAllowed ? <NotAllowed/> : null;

RenderOnRole.propTypes = {
  roles: PropTypes.arrayOf(PropTypes.string).isRequired,
}

export default RenderOnRole