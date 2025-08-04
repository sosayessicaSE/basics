import "./App.css";
import Button from "./components/Button";
import UserList from "./components/UserList";
import Conditional from "./components/ConditionalRendering";
import { useState } from "react";

function App() {
  const [currentPage, setCurrentPage] = useState("");

  const setThisPage = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      <Conditional changePage={setThisPage} />

      {currentPage == "emoji" ? <Button /> : <UserList />}
    </>
  );
}

export default App;
