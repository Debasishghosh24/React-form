import { useState } from "react";

function Form() {
  const [values, setValues] = useState({
    firstname: "",
    lastname: "",
    email: "",
    gender: "",
    subject: "",
    about: "",
    password:"",
    confirmPassword: "",
  });

  

  const handleChange = (e) => {
    console.log(e.target.name);
    console.log(e.target.value);
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(values.password !== values.confirmPassword){
      alert("The password Does not Match ... please confirm correct password");
      return;
    }

    console.log(values);
    resetFn();
  };

  const resetFn = () => {
    setValues({
      firstname: "",
      lastname: "",
      email: "",
      gender: "",
      subject: "",
      about: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="bg-white rounded-2xl p-5 max-w-lg mx-auto xl:mt-10  border border-gray-100">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Form In React
      </h1>

      <form className="flex flex-col gap-4 text-left" onSubmit={handleSubmit}>
        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="firstname">
            First Name*
          </label>
          <input
            className="border p-2 rounded-md focus:outline-blue-500"
            type="text"
            placeholder="Enter First Name"
            name="firstname"
            value={values.firstname}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="lastname">
            Last Name*
          </label>
          <input
            className="border p-2 rounded-md focus:outline-blue-500"
            type="text"
            placeholder="Enter Last Name"
            name="lastname"
            value={values.lastname}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="email">
            Email*
          </label>
          <input
            className="border p-2 rounded-md focus:outline-blue-500"
            type="email"
            placeholder="Enter Email"
            onChange={handleChange}
            name="email"
            value={values.email}
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" required>
            Gender
          </label>
          <div className="flex gap-4">
            <label>
              <input
                type="radio"
                name="gender"
                className="mr-1"
                onChange={handleChange}
              />{" "}
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                className="mr-1"
                onChange={handleChange}
              />{" "}
              Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                className="mr-1"
                onChange={handleChange}
              />{" "}
              Others
            </label>
          </div>
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="subject">
            Hobbies
          </label>
          <select
            className="border p-2 rounded-md bg-white"
            name="subject"
            value={values.subject}
            onChange={handleChange}
            required
          >
            <option>Please select your Hobbies</option>
            <option value="frontend">Frontend Developer</option>
            <option value="backend">Backend Developer</option>
            <option value="ai">AI Developer</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="about">
            About
          </label>
          <textarea
            className="border p-2 rounded-md"
            name="about"
            value={values.about}
            rows="4"
            placeholder="Enter description"
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="email">
            Password*
          </label>
          <input
            className="border p-2 rounded-md focus:outline-blue-500"
            type="password"
            placeholder="Enter Password"
            onChange={handleChange}
            name="password"
            value={values.password}
            required
          />

        
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="email">
            Confirm Password*
          </label>
          <input
            className="border p-2 rounded-md focus:outline-blue-500"
            type="password"
            placeholder="Enter Password"
            onChange={handleChange}
            name="confirmPassword"
            value={values.confirmPassword}
            required
          />
          </div>

        <div className="flex gap-4 mt-4">
          <button
            type="button"
            className="flex-1 bg-gray-200 py-2 rounded-md hover:bg-gray-300 transition"
            onClick={resetFn}
          >
            Reset
          </button>
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default Form;
