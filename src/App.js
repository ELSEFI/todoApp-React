import TodoList from "./Componants/TodoList";
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useState } from "react";
import { TodosContext } from "./Context/todoContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
});
const initialTodos = [];

function App() {
  const [todos, setTodos] = useState(initialTodos);
  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#191b1f",
          height: "100vh",
          direction: "rtl",
        }}
      >
        <TodosContext.Provider value={{ todos, setTodos }}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
