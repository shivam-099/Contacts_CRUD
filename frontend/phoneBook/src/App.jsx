import { Route, Routes } from "react-router"
import AddNew from "./Components/AddNew"
import { useEffect, useState } from "react"
import Contacts from "./Components/Contacts"
import Details from "./Components/Details"

const App = () => {

  const[refresh, setRefresh] = useState(false)
  const[contact, setContact] = useState([]);
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/persons/")
    .then((resp) => resp.json())
    .then((resp) => setContact(resp));
  },[refresh])

  const handleDelete = (id) => {
    fetch(`http://127.0.0.1:8000/api/persons/${id}/`,{
      method:"DELETE"
    }).then(resp => setRefresh(!refresh));
  } 

  const newContact = (image, firstName ,surName, number, email, address) => {
    fetch("http://127.0.0.1:8000/api/persons/",{
      method:"POST",
      body:JSON.stringify({image,firstName,surName,number,email,address}),
      headers:{
        "Content-Type" : "application/json"
      }
    }).then(resp => resp.json()).then(resp => setRefresh(!refresh))
  }


  return (
    <div className="">
      <Routes>
        <Route path="/" element={<Contacts data={contact} />} />
        <Route path="/add-new" element={<AddNew onSave={newContact} />} />
        <Route path="/details/:id" element={<Details data={contact} onDelete={handleDelete} />} />
      </Routes>
    </div>
  )
}

export default App