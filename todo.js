class TodoApp {
  //add a todo item to the list and save it to localStorage
  addTodo(text) {
    if (text.trim() === "") return;

    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push({ text });

    localStorage.setItem("todos", JSON.stringify(todos));
    this.showTodos();
  }
  //display the list of todo items from localStorage
  showTodos() {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    const list = document.getElementById("todoList");

    list.innerHTML = ""; // clear old rows

    todos.forEach((todo, index) => {
      // create table cells for task, status, and actions
      const tr = document.createElement("tr");
      const taskTd = document.createElement("td");

      // create an input field for the task text, initially readonly
      const input = document.createElement("input");
      input.type = "text";
      input.value = todo.text;
      input.readOnly = true;  // start as readonly
      taskTd.appendChild(input);

      // status is hardcoded as "Pending" for now
      const statusTd = document.createElement("td");
      statusTd.textContent = "Pending";

      // create action buttons for delete and edit
      const actionTd = document.createElement("td");
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";

      // set up event handlers for delete and edit buttons
      deleteBtn.onclick = () => {
        this.deleteTodo(todo.text,index);
      };
      editBtn.onclick = () => {
        this.editTodo(index);
      }

      // when the input loses focus, save the edited text and make it readonly again
      input.onblur = () => {
        input.readOnly = true;
        const todos = JSON.parse(localStorage.getItem("todos")) || [];
        todos[index].text = input.value.trim();
        localStorage.setItem("todos", JSON.stringify(todos));
      };

      // append buttons to action cell
      actionTd.appendChild(deleteBtn);
      actionTd.appendChild(editBtn);

      // append cells to the row
      tr.appendChild(taskTd);
      tr.appendChild(statusTd);
      tr.appendChild(actionTd);

      // append the row to the table
      list.appendChild(tr);
    });
  }

  //delete a todo item from the list and update localStorage
  deleteTodo(text,index) {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.splice(index, 1); // remove the todo at the specified index
    localStorage.setItem("todos", JSON.stringify(todos));
    this.showTodos(); // refresh the todo list
  }

  // filter out the todo to delete and save the updated list
  editTodo(index) {
    const todoInputs = document.querySelectorAll("#todoList input");
    const input = todoInputs[index];
    input.readOnly = false; // make editable
    input.focus();
  }
}

// initialize the app and set up event listeners
const app = new TodoApp();
app.showTodos(); // show todos

// add event listener for the add button
document.getElementById("addBtn").addEventListener("click", () => {
  const input = document.getElementById("todoInput");
  app.addTodo(input.value);
  input.value = "";
});


