import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react'
import * as yup from 'yup';

const App = () => {

  const [User, setUser] = useState({
    username: "",
    email: "",
    password: "",

  })
  const [allUser, setAllUser] = useState([])

  const Schema = yup.object({
    username: yup.string("Must be String").required("username must be required.."),
    email: yup.string("Must be String").required("email must be required..").email("not a valid email"),
    password: yup.string("Must be String").required("password must be required..")
      .matches(/[A-Z]/, "must be on uppercase character")
      .matches(/[a-z]/, "must be on lowercase character")
      .matches(/\d/, "must be one number")
      .matches(/[!@#$%^&*]/, "Must be one special charcater")
      .min(8, "at least 8 character"),
  })

  const formik = useFormik({
    initialValues: User,
    validationSchema: Schema,
    onSubmit: (values, { resetForm }) => {
      console.log("Submit", values)
      setAllUser([...allUser, values])
      setTimeout(() => {
        // nav("/")
      }, 2000)
      resetForm()
    }
  })

  // console.log("Formik : ", formik)

  useEffect(() => {
    console.log(allUser)
  }, [allUser])


  // console.log(formik.touched)

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <input
          type="text"
          name='username'
          placeholder='Enter your username'
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} />
        {formik.touched.username
          &&
          formik.errors.username &&
          <p style={{ color: "red" }}>{formik.errors.username}</p>
        }

        <br></br>

        <input
          type="email"
          name='email'
          placeholder='Enter your email'
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} />
        {formik.touched.email
          &&
          formik.errors.email &&
          <p style={{ color: "red" }}>{formik.errors.email}</p>
        }

        <br></br>
        <input
          type="password"
          name='password'
          placeholder='Enter your password'
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password
          &&
          formik.errors.password &&
          <p style={{ color: "red" }}>{formik.errors.password}</p>
        }
        <br></br>

        <button type='submit'>Submit</button>
      </form>
      <button onClick={() => {
        formik.resetForm()
      }}>Reset</button>
    </div>
  )
}

export default App
