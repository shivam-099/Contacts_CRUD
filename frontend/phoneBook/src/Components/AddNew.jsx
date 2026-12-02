import { useState } from "react";
import { MdAdd } from "react-icons/md";
import { Link } from "react-router";

const AddNew = ({onSave}) => {
  // const[image,setImage] = useState("");
  const[firstName,setFirstName] = useState("");
  const[surName,setSurName] = useState("");
  const[number,setNumber] = useState("");
  const[email,setEmail] = useState("");
  const[address,setAddress] = useState("");

  const newContact = () => {
    try {
      onSave(firstName, surName, number, email, address);
    }
    catch(err) {
      alert("something went wrong !");
    }
    alert("save successfully");
    clearForm();
  }

  const clearForm = () => {
    // setImage("");
    setFirstName("");
    setSurName("");
    setNumber("");
    setEmail("");
    setAddress("");
  }

  return (
    <div className="h-screen px-7 ">

      <div className="h-48 flex flex-col items-center justify-center">
        <MdAdd className="text-5xl rounded-full p-2 bg-blue-600 text-white "/>
        <p className="text-xl font-bold text-gray-600 pt-3">Add New Contact</p>
      </div>

      <section className="flex flex-col gap-3.5">

        {/* <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Image :</label>
          <input type="file" placeholder="Enter Full Name" id="image" accept="image/*"
    onChange={(e) => setImage(e.target.files[0])} className="w-[225px] text-md border rounded-md px-4 py-2 outline-none text-gray-700"/>
        </div> */}

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Name<span className="text-rose-300">*</span> :</label>
          <input type="text" placeholder="Enter Full Name" id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="text-md border rounded-md px-2 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Surname<span className="text-rose-300">*</span> :</label>
          <input type="text" placeholder="Enter Surname" id="surName" value={surName} onChange={(e) => setSurName(e.target.value)} className="text-md border rounded-md  px-2 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Phone<span className="text-rose-300">*</span> :</label>
          <input type="text" placeholder="Enter Contact Number" id="number" value={number} onChange={(e) => setNumber(e.target.value)} className="text-md border rounded-md  px-2 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Email<span className="text-rose-300">*</span> :</label>
          <input type="text" placeholder="Enter Email Address" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="text-md border rounded-md  px-2 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Address :</label>
          <textarea type="text" rows={2} placeholder="Enter Address" id="address" value={address} onChange={(e) => setAddress(e.target.value)} className="text-md border rounded-md px-4 py-2.5 outline-none text-gray-700"/>
        </div>
      </section>

      <div className="pt-8 ">
        <button type="submit" onClick={newContact} className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold">Save Contact</button>
        <Link to="/">
          <button type="submit" className="w-full py-3 rounded-xl text-blue-600 font-bold border border-blue-600 mt-2">Back to Contact List</button>
        </Link>
      </div>
    </div>
  );
};

export default AddNew;
