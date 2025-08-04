function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  // ✅ Toggle "done" on click
  span.onclick = function () {
    li.classList.toggle("done");
  };

  // ✅ Make task editable on double-click
  span.ondblclick = function () {
    const inputEdit = document.createElement("input");
    inputEdit.type = "text";
    inputEdit.value = span.textContent;
    inputEdit.className = "edit-input";

    // Save on Enter
    inputEdit.onkeydown = function (e) {
      if (e.key === "Enter") {
        saveEdit();
      }
    };

    // Save on blur (click away)
    inputEdit.onblur = function () {
      saveEdit();
    };

    function saveEdit() {
      const newText = inputEdit.value.trim();
      if (newText !== "") {
        span.textContent = newText;
      }
      li.replaceChild(span, inputEdit);
    }

    li.replaceChild(inputEdit, span);
    inputEdit.focus();
  };

  // ✅ Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
