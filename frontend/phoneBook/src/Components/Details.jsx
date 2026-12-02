import { Link, useParams } from "react-router";

const Details = ({data, onDelete}) => {
    
    const { id } = useParams();
    const selectedPerson = data.find (
        (item) => item.id === Number(id)
    );

    const handleDelete = (id) => {
        onDelete(id);
        alert(`delete successfully for id ${id}`)
    }

  return (
    <div className="p-5 h-screen space-y-5">
        <header className="w-full h-16 border-b px-2 flex justify-between items-end pb-2.5"> 
            <h1 className="text-3xl font-bold text-gray-700">Contact <span className="text-blue-600">Details</span></h1>
        </header>
        <div className="flex flex-col items-center justify-center space-y-5">
            <div className="bg-blue-100/50 w-full rounded-xl">
                <div className="h-28 flex items-center justify-center text-white font-bold">
                  {selectedPerson?.image ? (
                    <img src={selectedPerson?.image} alt={selectedPerson?.firstName} className="w-16 h-16 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                      {selectedPerson?.firstName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
            </div>
            <table className="bg-blue-100/50 rounded-xl w-full">
                <div className="p-10 text-xl flex flex-col gap-4">
                    <tr className="flex justify-between">
                        <th className="text-gray-700 text-lg">Name :</th>
                        <td className="font-semibold text-left">{selectedPerson?.firstName}</td>
                    </tr>
                    <tr className="flex justify-between">
                        <th className="text-gray-700 text-lg">Surname :</th>
                        <td className="font-semibold text-left">{selectedPerson?.surName}</td>
                    </tr>
                    <tr className="flex justify-between">
                        <th className="text-gray-700 text-lg">Number :</th>
                        <td className="font-semibold text-left">{selectedPerson?.number}</td>
                    </tr>
                    <tr className="flex justify-between">
                        <th className="text-gray-700 text-lg">Email :</th>
                        <td className="font-semibold text-left">{selectedPerson?.email}</td>
                    </tr>
                    <tr className="flex justify-between">
                        <th className="text-gray-700 text-lg">Address :</th>
                        <td className="font-semibold text-left">{selectedPerson?.address}</td>
                    </tr>
                </div>
            </table>
            <div className="w-full ">
                <button onClick={() => handleDelete(selectedPerson.id)} className="bg-rose-400 hover:bg-rose-500 py-2.5 w-full rounded-lg text-white font-bold">Delete Contact </button>
                <Link to="/">
                    <button className="border border-blue-400 mt-2 py-2.5 w-full rounded-lg text-blue-500 font-bold">Back to Contact List</button>
                </Link>
            </div>
        </div>
    </div>
  )
}

export default Details