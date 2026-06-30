import { useId } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/contacts/operations";
import css from "./ContactForm.module.css";

const ContactForm = () => {
  const dispatch = useDispatch();
  const formId = useId();

  const handler = (e) => {
    e.preventDefault();

    const form = e.target;

    const contact = {
      name: form.elements.name.value.trim(),
      number: form.elements.number.value,
    };
    if (contact.name === "" || contact.number === "") return;
    dispatch(addContact(contact));

    form.reset();
  };

  return (
    <form onSubmit={handler} className={css.form}>
      <label htmlFor={`${formId}-name`}>Name</label>
      <input id={`${formId}-name`} type="text" name="name" />

      <label htmlFor={`${formId}-number`}>Number</label>
      <input id={`${formId}-number`} type="tel" name="number" />

      <button type="submit">Add contact</button>
    </form>
  );
};

export default ContactForm;
