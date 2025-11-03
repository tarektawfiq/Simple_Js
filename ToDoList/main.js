document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector("input");
  const addBtn = document.querySelector(".add-btn");
  const titleTasks = document.querySelector(".Title-tasks-section");
  const containerToDo = document.querySelector(".Result-tasks-section");
  const containerDone = document.querySelector(".result-done-section");
  const titleDone = document.querySelector(".tasks-Done-section");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function renderTasks() {
    containerToDo.innerHTML = "";
    containerDone.innerHTML = "";
    let pendingCount = 0;

    tasks.forEach(task => {
      const div = document.createElement("div");
      div.className = `task ${task.status === "Done" ? "done" : "pinding"}`;
      div.draggable = true;
      div.dataset.id = task.id;
      div.innerHTML = `
        <p>${task.status === "Done" ? `<s>${task.task}</s>` : task.task}</p>
        <div class="icons">
          ${task.status !== "Done" ? `<span class="check" data-id="${task.id}">✔</span>` : ""}
          <span class="delete" data-id="${task.id}">🗑</span>
        </div>`;

      if (task.status === "Done") {
        containerDone.appendChild(div);
      } else {
        containerToDo.appendChild(div);
        pendingCount++;
      }
    });

    titleTasks.textContent = `Tasks to do - ${pendingCount}`;
    titleDone.textContent = `Done - ${tasks.length - pendingCount}`;
  }

  function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function addTask() {
    const text = input.value.trim();
    if (!text) return;
    const newTask = {
      id: Date.now(),
      task: text,
      status: "not Done"
    };
    tasks.push(newTask);
    saveData();
    renderTasks();
    input.value = "";
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id != id);
    saveData();
    renderTasks();
  }

  function checkTask(id) {
    const task = tasks.find(t => t.id == id);
    if (task) task.status = "Done";
    saveData();
    renderTasks();
  }

  let draggedEl = null;

  document.addEventListener("dragstart", (e) => {
    if (e.target.classList.contains("task")) {
      draggedEl = e.target;
      e.target.classList.add("dragging");
    }
  });

  document.addEventListener("dragend", (e) => {
    if (e.target.classList.contains("task")) {
      e.target.classList.remove("dragging");
      draggedEl = null;
      saveData();
      renderTasks();
    }
  });
  [containerToDo, containerDone].forEach(container => {
    container.addEventListener("dragover", (e) => {
      e.preventDefault();
      const afterElement = getDragAfterElement(container, e.clientY);
      const draggable = document.querySelector(".dragging");
      if (afterElement == null) {
        container.appendChild(draggable);
      } else {
        container.insertBefore(draggable, afterElement);
      }
    });

    container.addEventListener("drop", (e) => {
      if (!draggedEl) return;
      const id = draggedEl.dataset.id;
      const task = tasks.find(t => t.id == id);
      if (container === containerDone) {
        task.status = "Done";
      } else {
        task.status = "not Done";
      }
      updateOrder();
      saveData();
      renderTasks();
    });
  });

  function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll(".task:not(.dragging)")];
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }

  function updateOrder() {
    const allTasks = [...containerToDo.querySelectorAll(".task"), ...containerDone.querySelectorAll(".task")];
    tasks = allTasks.map(el => {
      const task = tasks.find(t => t.id == el.dataset.id);
      if (el.parentElement === containerDone) task.status = "Done";
      else task.status = "not Done";
      return task;
    });
  }

  addBtn.addEventListener("click", addTask);

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      deleteTask(e.target.dataset.id);
    } else if (e.target.classList.contains("check")) {
      checkTask(e.target.dataset.id);
    }
  });
  renderTasks();
});