import { NavLink } from "react-router";
import clsx from "clsx";
import css from "../Navigation/Navigation.module.css";

const classBuilder = ({ isActive }) => {
  return clsx(css.navbar, isActive && css.active);
};

const AuthNav = () => {
  return (
    <>
      <NavLink to="/register" className={classBuilder}>
        Register
      </NavLink>

      <NavLink to="/login" className={classBuilder}>
        Login
      </NavLink>
    </>
  );
};

export default AuthNav;
