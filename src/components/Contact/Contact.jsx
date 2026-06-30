import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contacts/operations.js";
import css from "./Contact.module.css";
import { FaUserTie } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";

const Contact = ({ contact }) => {
  const dispatch = useDispatch();

  return (
    <li className={css.item}>
      <div className={css.textcon}>
        <p>
          <FaUserTie />
          {contact.name}
        </p>
        <p>
          <FaPhone />
          {contact.number}
        </p>
      </div>
      <button type="button" onClick={() => dispatch(deleteContact(contact.id))}>
        Delete
      </button>
    </li>
  );
};

export default Contact;
