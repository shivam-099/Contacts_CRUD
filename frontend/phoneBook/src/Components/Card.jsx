import { IoCallOutline } from "react-icons/io5";
import { Link } from "react-router";
import Details from "./Details";

const Card = ({data}) => {
  return (
    <div className="">
      {
        data.map((person, index) => (
          <div key={index} className="flex items-center justify-between px-2 border rounded-xl py-2 px-3 mb-3">
              <Link to={`/details/${person.id}`} element={<Details />} className="flex items-center gap-5">
                <div className="py-2.5 px-4 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {person.image ? (
                    <img src={person.image} alt={person.firstName} className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                      {person.firstName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <section key={index} className="text-gray-900 flex flex-col">
                  <p className="font-semibold px-1">{person.firstName}</p>
                  <h3 className="font-bold">{person.number}</h3>
                </section>       
              </Link>
              <button><IoCallOutline className="text-2xl"/></button>
          </div>
        ))
      }
    </div>
  )
}

export default Card