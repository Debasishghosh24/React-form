import { useState } from "react"

function Form () {

    const [values, setValues] = useState({
        firstname: '',
        lastname: '',
        email: '',
        gender: '',
        subject: '',
        about: '',

    }) 

    const handleChange = (e) => {
        console.log(e.target.value);
        console.log(e.target.name);
        setValues({...values, [e.target.name]:[e.target.value]})

    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(values)
        
    }

    const resetFn =  () => {
        setValues({firstname: '', lastname: '', email: ''})
    }

    return (
        <div className="bg-white rounded-2xl p-5 max-w-lg mx-auto mt-10  border border-gray-100">
            <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Form In React</h1>

            
            <form className="flex flex-col gap-4 text-left" onSubmit={handleSubmit}>
                
                <div className="flex flex-col">
                    <label className="font-semibold mb-1" htmlFor="firstname">First Name*</label>
                    <input className="border p-2 rounded-md focus:outline-blue-500" type="text" placeholder="Enter First Name"  name="firstname" value={values.firstname} onChange={(e) => handleChange(e)} required/>
                </div>

                <div className="flex flex-col">
                    <label className="font-semibold mb-1" htmlFor="lastname">Last Name*</label>
                    <input className="border p-2 rounded-md focus:outline-blue-500" type="text" placeholder="Enter Last Name" name="lastname" value={values.lastname} onChange={(e) => handleChange(e)} required/>
                </div>

                <div className="flex flex-col">
                    <label className="font-semibold mb-1" htmlFor="email">Email*</label>
                    <input className="border p-2 rounded-md focus:outline-blue-500" type="email" placeholder="Enter Email" onChange={(e) => handleChange(e)} name="email" value={values.email} required/>
                </div>

                <div className="flex flex-col">
                    <label className="font-semibold mb-1" required>Gender</label>
                    <div className="flex gap-4">
                        <label><input type="radio" name="gender" className="mr-1" onChange={(e) => handleChange(e)} /> Male</label>
                        <label><input type="radio" name="gender" className="mr-1"onChange={(e) => handleChange(e)}/> Female</label>
                         <label><input type="radio" name="gender" className="mr-1"onChange={(e) => handleChange(e)}/> Others</label>

                    </div>
                </div>

                <div className="flex flex-col">
                    <label className="font-semibold mb-1" htmlFor="subject">Hobbies</label>
                    <select className="border p-2 rounded-md bg-white" name="subject" onChange={(e) => handleChange(e)} required>
                        <option value='frontend'>Frontend Developer</option>
                        <option value='backend'>Backend Developer</option>
                        <option value='ai'>AI Developer</option>
                    </select>
                </div>

                <div className="flex flex-col">
                    <label className="font-semibold mb-1" htmlFor="about">About</label>
                    <textarea className="border p-2 rounded-md" name="about" rows="4" placeholder="Enter description" onChange={(e) => handleChange(e)}></textarea>
                </div>

                <div className="flex gap-4 mt-4">
                    <button type="button" className="flex-1 bg-gray-200 py-2 rounded-md hover:bg-gray-300 transition" onClick={resetFn} >Reset</button>
                    <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">Submit</button>
                </div>
            </form>
        </div>
    )
}

export default Form