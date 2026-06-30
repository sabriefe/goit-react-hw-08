import { Formik, Field, Form, ErrorMessage } from "formik";
import { useId } from "react";
import { useDispatch } from "react-redux";
import * as Yup from "yup";

import { logIn } from "../../redux/auth/operations";

import css from "./LoginForm.module.css";

const initialValues = {
  email: "",
  password: "",
};

const LoginForm = () => {
  const dispatch = useDispatch();

  const email = useId();

  const password = useId();

  const handler = (values, actions) => {
    dispatch(logIn(values));

    actions.resetForm();
  };

  const FeedbackSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Required!"),

    password: Yup.string().required("Required!"),
  });

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handler}
      validationSchema={FeedbackSchema}
    >
      <Form className={css.form}>
        <label htmlFor={email}>Email</label>

        <Field id={email} type="email" name="email" />

        <ErrorMessage name="email" component="span" />

        <label htmlFor={password}>Password</label>

        <Field id={password} type="password" name="password" />

        <ErrorMessage name="password" component="span" />

        <button className={css.btn} type="submit">
          Log In
        </button>
      </Form>
    </Formik>
  );
};

export default LoginForm;
