import { MdAdd } from "react-icons/md";
import { MdFavoriteBorder } from "react-icons/md";
import { FaRegUserCircle } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div className="bg-blue-50 h-12 flex justify-between items-center px-7 text-gray-700">
        <div className="flex flex-col items-center">
            <MdFavoriteBorder className="text-xl"/>
            <span className="text-xs">Favorite</span>
        </div>
        <div className="w-fit p-3 overflow">
            <Link to="/add-new">
                <MdAdd className="text-[56px] rounded-full p-2 -mt-8 bg-blue-600 text-white "/>
            </Link>
        </div>
        <div className="flex flex-col items-center">
            <FaRegUserCircle className="text-xl text-blue-500"/>
            <span className="text-xs text-blue-500">Contact</span>
        </div>
    </div>
  )
}

export default Footer