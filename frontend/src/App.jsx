import { Routes, Route } from "react-router-dom";

import "./App.css";
import User from "./Components/User/User";
import Adduser from "./Components/User/AddUser/Adduser";
import Updateuser from "./Components/Update/Updateuser";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/add" element={<Adduser />} />
        <Route path="/update/:id" element={<Updateuser />} />
      </Routes>
    </>
  );
}

export default App;