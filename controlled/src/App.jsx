import React, { useState } from "react";

function Validation() {
  const [formdata, setFormdata] = useState({
    name: "",
    password: "",
    email: "",
    mobile: ""
  });

  const handlechange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    console.log(formdata);
    alert("Form Submitted Successfully");
  };

  return (
    <>
      <form onSubmit={handlesubmit}>
        <label htmlFor="name">Name:</label>
        <input
          name="name"
          value={formdata.name}
          onChange={handlechange}
          type="text"
        />
        <br /><br />

        <label htmlFor="password">Password:</label>
        <input
          name="password"
          value={formdata.password}
          onChange={handlechange}
          type="password"
        />
        <br /><br />

        <label htmlFor="email">Email:</label>
        <input
          name="email"
          value={formdata.email}
          onChange={handlechange}
          type="email"
        />
        <br /><br />

        <label htmlFor="mobile">Mobile:</label>
        <input
          name="mobile"
          value={formdata.mobile}
          onChange={handlechange}
          type="text"
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Validation;