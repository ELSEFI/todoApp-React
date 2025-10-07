import * as React from "react";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { useContext } from "react";
import { TodosContext } from "../Context/todoContext";

export default function Todo({ todo }) {
  const [showDelteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updateTodo, setUpdateTodo] = useState({
    title: todo.title,
    details: "",
  });
  const { todos, setTodos } = useContext(TodosContext);
  // Handeled Function
  function handelCompleteTodo() {
    const UpdatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        t.isComplete = !t.isComplete;
      }
      return t;
    });
    setTodos(UpdatedTodos);
    localStorage.setItem("todos", JSON.stringify(UpdatedTodos));
  }

  function handelDeleteTodo() {
    setShowDeleteDialog(true);
    // alert("hello");
  }

  function handelUpdateTodo() {
    setShowUpdateDialog(true);
    // alert("hello");
  }

  function handelCloseDelete() {
    setShowDeleteDialog(false);
  }
  function handelCloseUpdate() {
    setShowUpdateDialog(false);
  }

  function handelConfirmationDeleteTodo() {
    const deleteTodo = todos.filter((t) => {
      return t.id !== todo.id;
    });
    setTodos(deleteTodo);
    localStorage.setItem("todos", JSON.stringify(deleteTodo));
  }
  function handelConfirmationUpdateTodo() {
    const updatedTodo = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, title: updateTodo.title, details: updateTodo.details };
      } else {
        return t;
      }
    });
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));

    setShowUpdateDialog(false);
  }

  // Handeled Function
  return (
    <>
      {/* Update Todo */}
      <Dialog
        open={showUpdateDialog}
        onClose={handelCloseUpdate}
        style={{ direction: "rtl" }}
        // onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"تعديل مهمة"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
            value={updateTodo.title}
            onChange={(v) => {
              setUpdateTodo({ ...updateTodo, title: v.target.value });
            }}
          />
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={updateTodo.details}
            onChange={(v) => {
              setUpdateTodo({ ...updateTodo, details: v.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handelCloseUpdate}> اغلاق </Button>
          <Button onClick={handelConfirmationUpdateTodo} autoFocus>
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      {/* ===Update Todo=== */}

      {/* Delete Todo */}
      <Dialog
        open={showDelteDialog}
        onClose={handelCloseDelete}
        style={{ direction: "rtl" }}
        // onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل متأكد من حذف هذه المهمة؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لن تستطيع الاسترجاع بعد الحذف
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handelCloseDelete}> اغلاق </Button>
          <Button onClick={handelConfirmationDeleteTodo} autoFocus>
            نعم, متأكد
          </Button>
        </DialogActions>
      </Dialog>
      {/* ===Delete Todo=== */}
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          backgroundColor: "#283593",
          color: "white",
          marginTop: 5,
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                variant="h5"
                style={{
                  textAlign: "right",
                  textDecoration: todo.isComplete ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography variant="h6" style={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>
            {/* ACTION BUTTON */}
            <Grid
              size={4}
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <IconButton
                onClick={() => {
                  handelCompleteTodo();
                }}
                className="iconButton"
                aria-label="delete"
                style={{
                  border: "solid 3px #8bc34a",
                  color: todo.isComplete ? "white" : "#8bc34a",
                  background: todo.isComplete ? "#8bc34a" : "white",
                }}
              >
                <CheckIcon />
              </IconButton>

              <IconButton
                onClick={handelUpdateTodo}
                className="iconButton"
                aria-label="delete"
                style={{
                  border: "solid 3px #1769aa",
                  color: "#1769aa",
                  background: "white",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              <IconButton
                onClick={handelDeleteTodo}
                className="iconButton"
                aria-label="delete"
                style={{
                  border: "solid 3px #b23c17",
                  color: "#b23c17",
                  background: "white",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
            {/* ====ACTION BUTTON==== */}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
