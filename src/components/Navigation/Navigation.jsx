import { NavLink } from "react-router";
import { useSelector } from "react-redux";
import clsx from "clsx";

import css from "./Navigation.module.css";

import { selectIsLoggedIn } from "../../redux/auth/selectors";

const classBuilder = ({ isActive }) => clsx(css.navbar, isActive && css.active);

const Navigation = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <>
      <NavLink to="/" className={classBuilder}>
        Home
      </NavLink>

      {isLoggedIn && (
        <NavLink to="/contacts" className={classBuilder}>
          Contacts
        </NavLink>
      )}
    </>
  );
};

export default Navigation;
