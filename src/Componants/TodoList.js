import * as React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Divider from "@mui/material/Divider";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import { v4 as uuidv4 } from "uuid";
import { useState, useContext, useEffect } from "react";
import { TodosContext } from "../Context/todoContext";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodoType, setdisplayedTodoType] = useState("all");
  function handelChoose(v) {
    setdisplayedTodoType(v.target.value);
  }
  const completedTodos = todos.filter((t) => {
    return t.isComplete;
  });
  const nomCompletedTodos = todos.filter((t) => {
    return !t.isComplete;
  });
  let todosToBeRenderd = todos;
  if (displayedTodoType === "non-completed") {
    todosToBeRenderd = nomCompletedTodos;
  } else if (displayedTodoType === "completed") {
    todosToBeRenderd = completedTodos;
  }
  const todoJsx = todosToBeRenderd.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);

  function handelAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isComplete: false,
    };
    const updateTodos = [...todos, newTodo];
    setTodos(updateTodos);
    localStorage.setItem("todos", JSON.stringify(updateTodos));
    setTitleInput("");
  }
  return (
    <Container maxWidth="sm">
      <Card
        sx={{ minWidth: 275 }}
        style={{ maxHeight: "90vh", overflow: "auto" }}
      >
        <CardContent>
          <Typography variant="h2" style={{ fontWeight: "bold" }}>
            مهامي
          </Typography>
          <Divider />

          {/* Buttonn */}
          <ToggleButtonGroup
            style={{
              direction: "ltr",
              marginTop: "25px",
            }}
            value={displayedTodoType}
            exclusive
            onChange={handelChoose}
            aria-label="text alignment"
          >
            <ToggleButton value="non-completed">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز </ToggleButton>
            <ToggleButton value="all">الكل </ToggleButton>
          </ToggleButtonGroup>
          {/*============ Buttonn======== */}

          {/* TODO */}
          {todoJsx}

          {/*=== TODO ===*/}

          <Grid container spacing={2} style={{ marginTop: "10px" }}>
            <Grid size={8}>
              <TextField
                id="outlined-basic"
                label="اضافة مهمة"
                variant="outlined"
                value={titleInput}
                onChange={(v) => {
                  setTitleInput(v.target.value);
                }}
                style={{ width: "100%" }}
              />
            </Grid>
            <Grid size={4}>
              <Button
                style={{ width: "100%", height: "100%" }}
                variant="contained"
                onClick={handelAddClick}
                disabled={titleInput.length === 0}
              >
                اضافة
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}
