import { useState } from "react";

function Form() {
  const [values, setValues] = useState({
    firstname: "",
    lastname: "",
    email: "",
    gender: "",
    subject: "",
    about: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    console.log(e.target.name);
    console.log(e.target.value);
    setValues({ ...values, [e.target.name]: e.target.value });
    setError({...error , [error.firstname ] : ""})
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (values.firstname === "" ) {
      newErrors.firstname = "Please Enter Your First Name";
    }else if 
      (values.firstname.length < 3) {
        newErrors.firstname = "filled atleast 3 character";
      }
    

    if (values.lastname === "") {
      newErrors.lastname = "Please Enter Your Last Name";
    }

    if (!values.email.includes("@")) {
      newErrors.email = "Please Enter Correct Email";
    }

    if (!values.gender) {
      newErrors.gender = "Please Select Your Gender";
    }

    if (values.subject === "") {
      newErrors.subject = "Please Select a Hobby";
    }

    if (values.password === "") {
      newErrors.password = "Please Add Password";
    } else if (values.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if(values.confirmPassword === "") {
      newErrors.confirmPassword = "please Match Confirm Password";
    }

    else if (values.password !== values.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setError(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    console.log(values);
    alert("Form Submitted Successfully");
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
            className={`border p-2 rounded-md focus:outline-blue-500 ${
              error.firstname ? "border-red-500" : "border-gray-300"
            }`}
            type="text"
            placeholder="Enter First Name"
            name="firstname"
            value={values.firstname}
            onChange={handleChange}
          />
          {error.firstname && (
            <p className="text-red-500 text-sm mt-1">{error.firstname}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="lastname">
            Last Name*
          </label>
          <input
            className={`border p-2 rounded-md focus:outline-blue-500 ${error.lastname? "border-red-500" : "border-gray-300"}`}
            type="text"
            placeholder="Enter Last Name"
            name="lastname"
            value={values.lastname}
            onChange={handleChange}
          />
          {error.lastname && (<p className="text-red-500 text-sm mt-1">{error.lastname}</p>)}
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="email">
            Email*
          </label>
          <input
            className={`border p-2 rounded-md focus:outline-blue-500 ${error.email? "border-red-500" : "border-gray-300"}`}
            type="text"
            placeholder="Enter Email"
            onChange={handleChange}
            name="email"
            value={values.email}
          />
          {error.email && (<p className="text-red-500 text-sm mt-1">{error.email}</p>)}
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
                value="Male"
                checked={values.gender === "Male"}
                className="mr-1"
                onChange={handleChange}
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={values.gender === "Female"}
                className="mr-1"
                onChange={handleChange}
              />
              Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="others"
                checked={values.gender === "others"}
                className="mr-1"
                onChange={handleChange}
              />
              Others
            </label>
            {error.gender && (<p className=" text-red-500 text-sm mt-1">{error.gender}</p>)}
          </div>
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="subject">
            Hobbies
          </label>
          <select
            className={`border p-2 rounded-md bg-white ${error.subject? "border-red-500" : "border-gray-300"}`}
            name="subject"
            value={values.subject}
            onChange={handleChange}
          >
            <option>Please select your Hobbies</option>
            <option value="frontend">Frontend Developer</option>
            <option value="backend">Backend Developer</option>
            <option value="ai">AI Developer</option>
          </select>
          {error.subject && <p className="text-sm text-red-500 mt-1">{error.subject}</p>}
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
            className={`border p-2 rounded-md focus:outline-blue-500 ${error.password ? "border-red-500" : "border-gray-300"}`}
            type="password"
            placeholder="Enter Password"
            onChange={handleChange}
            name="password"
            value={values.password}
          />
          {error.password && <p className="text-red-500 text-sm mt-1">{error.password}</p>}
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1" htmlFor="email">
            Confirm Password*
          </label>
          <input
            className={`border p-2 rounded-md focus:outline-blue-500 ${error.confirmPassword ? "border-red-500" : "border-gray-300"}`}
            type="password"
            placeholder="Enter Password"
            onChange={handleChange}
            name="confirmPassword"
            value={values.confirmPassword}
          />
          {error.confirmPassword && <p className="text-red-500 text-sm mt-1">{error.confirmPassword}</p>}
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
