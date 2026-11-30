import { MdAdd } from "react-icons/md";
import { Link } from "react-router";

const AddNew = () => {
  return (
    <div className="h-screen px-7 py-5">

      <div className="h-48 flex flex-col items-center justify-center">
        <MdAdd className="text-5xl rounded-full p-2 bg-blue-600 text-white "/>
        <p className="text-xl font-bold text-gray-600 pt-3">Add New Contact</p>
      </div>

      <section className="flex flex-col gap-3.5">
        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Name :</label>
          <input type="text" placeholder="Enter Full Name" className="text-md border rounded-md  px-4 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Surname :</label>
          <input type="text" placeholder="Enter Surname" className="text-md border rounded-md  px-4 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Phone :</label>
          <input type="text" placeholder="Enter Contact Number" className="text-md border rounded-md  px-4 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Email :</label>
          <input type="text" placeholder="Enter Email Address" className="text-md border rounded-md  px-4 py-2.5 outline-none text-gray-700"/>
        </div>

        <div className="flex items-center gap-3 justify-between">
          <label className="text-md font-semibold text-gray-600 py-2">Address :</label>
          <input type="text" placeholder="Enter Address" className="text-md border rounded-md  px-4 py-2.5 outline-none text-gray-700"/>
        </div>
      </section>

      <div className="pt-8">
        <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold">Save Contact</button>
        <Link to="/">
          <button type="submit" className="w-full py-3 rounded-xl text-blue-600 font-bold border border-blue-600 mt-4">Back to Contact List</button>
        </Link>
      </div>
    </div>
  );
};

export default AddNew;
