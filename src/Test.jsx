import React, { useEffect, useState } from 'react'

const App = () => {
    const [User, setUser] = useState({
        username: "",
        email: "",
        password: "",
        gender: "",

    })
    // const [username, setUsername] = useState("");
    // const [Cityname, setCityname] = useState("");
    // function handleChange(e) {
    //   console.log(e.target.name + " = " + e.target.value)
    //   // console.log()
    //   // setUsername(e.target.value)
    // }
    // function handleSelect(e) {
    //   setCityname(e.target.value)
    // }
    function handleChange(e) {
        console.log(e.target.name + " = " + e.target.value)
        setUser({ ...User, [e.target.name]: e.target.value })
    }
    useEffect(() => {
        console.log(User)
    }, [User])
    return (
        <div>
            <input
                type="text"
                name='username'
                placeholder='Enter your username'
                onChange={handleChange} />

            <br></br>

            <input
                type="email"
                name='email'
                placeholder='Enter your email'
                onChange={handleChange} />

            <br></br>
            <input
                type="password"
                name='password'
                placeholder='Enter your password'
                onChange={handleChange} />
            <br></br>
            <input type="radio" name='gender' value={"male"} onChange={handleChange} id='male' />
            <label htmlFor="male">Male</label>
            <input type="radio" name='gender' value={"female"} onChange={handleChange} id='female' />
            <label htmlFor="female">Female</label>

            {/* <input type="radio" name='gender' value={"male"} onChange={(e) => {
        console.log(e.target.name + " = " + e.target.value)
      }} id='male' />
      <label htmlFor="male">Male</label>
      <input type="radio" name='gender' value={"female"} onChange={handleChange} id='female' />
      <label htmlFor="female">Female</label> */}
            {/* <input type="text" name='username' onChange={handleChange} />
      <select name="city" id="" onChange={handleSelect}>
        <option value="" hidden>select the city</option>
        <option value="surat"  >surat</option>
        <option value="surat1"  >surat1</option>
        <option value="surat2"  >surat2</option>
        <option value="surat3"  >surat3</option>
      </select> */}

        </div>
    )
}

export default App
