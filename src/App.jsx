import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import FormPage from "./pages/FormPage";
import ListPage from "./pages/ListPage";
import EditPage from "./pages/EditPage";
import "./App.css";

function App() {
  const [entries, setEntries] = useState([]);

  return (
    <Routes>
      <Route
        path="/"
        element={<FormPage entries={entries} setEntries={setEntries} />}
      />
      <Route
        path="/list"
        element={<ListPage entries={entries} setEntries={setEntries} />}
      />
      <Route
        path="/edit/:index"
        element={<EditPage entries={entries} setEntries={setEntries} />}
      />
    </Routes>
  );
}

export default App;
