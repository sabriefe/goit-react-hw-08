import { Formik, Form, Field, ErrorMessage } from "formik";
import { useDispatch } from "react-redux";
import css from "./RegistrationForm.module.css";
import * as Yup from "yup";

import { register } from "../../redux/auth/operations";

const initialValues = {
  name: "",
  email: "",
  password: "",
};

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(register(values));
    actions.resetForm();
  };

  const schema = Yup.object({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string().min(6, "Minimum 6 characters").required("Required"),
  });

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={schema}
    >
      <Form className={css.form}>
        <label>Name</label>
        <Field name="name" />
        <ErrorMessage name="name" />

        <label>Email</label>
        <Field name="email" type="email" />
        <ErrorMessage name="email" />

        <label>Password</label>
        <Field name="password" type="password" />
        <ErrorMessage name="password" />

        <button type="submit">Register</button>
      </Form>
    </Formik>
  );
};

export default RegistrationForm;
