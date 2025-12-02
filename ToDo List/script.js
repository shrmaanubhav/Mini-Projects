function addTask() {
  let taskInput = document.getElementById("task");
  let taskText = taskInput.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");
  li.textContent = taskText;
  li.ondblclick = function () {
    this.remove();
  };

  document.getElementById("tasklist").appendChild(li);
  taskInput.value = "";
}
