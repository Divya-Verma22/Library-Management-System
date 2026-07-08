import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Books from "./pages/Books";
import Users from "./pages/Users";
import Libraries from "./pages/Libraries";
import Borrows from "./pages/Borrows";


function App() {
  return (
    <Router>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/users" element={<Users />} />
          <Route path="/libraries" element={<Libraries />} />
          <Route path="/borrows" element={<Borrows />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;