import { FiSearch } from "react-icons/fi";

const Search = () => {
  return (
    <div className="py-1 flex rounded-full border w-full items-center justify-between px-7 bg-gray-50 mt-20">
        <input type="text" placeholder="Search Here ..." className="w-full py-2 font-semibold outline-none bg-gray-50"/>
        <FiSearch className="text-xl"/>
    </div>
  )
}

export default Search