import { RiSettingsLine } from "react-icons/ri";

const Header = () => {
  return (
    <div>
        <header className="w-full h-16  shadow-[0_4px_5px_-3px_rgba(0,0,0,0.2)] px-2 flex justify-between items-end pb-2.5"> 
            <h1 className="text-3xl font-bold text-gray-700">My <span className="text-blue-600">Contact</span></h1>
            <RiSettingsLine className="text-3xl font-bold " />
        </header>
    </div>
  )
}

export default Header