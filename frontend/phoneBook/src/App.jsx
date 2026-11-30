import { Route, Routes } from "react-router"
import AddNew from "./Components/AddNew"
import { useEffect, useState } from "react"
import Contacts from "./Components/Contacts"

const App = () => {

  const[refresh, setRefresh] = useState(false)
  const[contact, setContact] = useState([]);
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/persons/")
    .then((resp) => resp.json())
    .then((resp) => setContact(resp));
  },[refresh])

  return (
    <div className="">
      <Routes>
        <Route path="/" element={<Contacts data={contact} />} />
        <Route path="/add-new" element={<AddNew />} />
      </Routes>
    </div>
  )
}

export default App