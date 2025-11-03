document.addEventListener("DOMContentLoaded", () => {
  let input = document.querySelector("input");
  let addbtn = document.querySelector(".add-btn");
  let NumberOfTasks = document.querySelector(".Title-tasks-section");
  let container = document.querySelector(".Result-tasks-section");
  let containerDone = document.querySelector(".result-done-section");
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let Order = 0;
  let taskaya;
  let Num = 0;
  let offsetX, offsetY;
  let isDragging = false;
  let group;
  (() => {
    if (tasks.length != 0) {
      for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].status != "Done") {
          const element = `<div class="task pinding" Order='${tasks[i].order}'>
          <p>${tasks[i].task}</p>
          <div class="icons">
          <span class="check" Order='${tasks[i].order}'>✔</span>
          <span class="delete" Order='${tasks[i].order}'>🗑</span>
          </div>
          </div>`;
          container.innerHTML += element;
          Num++;
        } else {
          const Element = `<div class="task done">
          <p><s>${tasks[i].task}</s></p>
          </div>`;
          containerDone.innerHTML += Element;
        }
      }
      document.querySelector(
        ".Title-tasks-section"
      ).textContent = `Tasks to do - ${Num}`;
      document.querySelector(".tasks-Done-section").textContent = `Done - ${
        tasks.length - Num
      }`;
    }
  })();
  function InsertData() {
    if (tasks.length >= 0) Order = tasks.length + 1;
    const ID = Date.now();
    const Task = input.value;
    const element = `<div class="task pinding" Order='${Order}'>
    <p>${Task}</p>
    <div class="icons">
    <span class="check" Order='${Order}'>✔</span>
    <span class="delete" Order='${Order}'>🗑</span>
    </div>
    </div>`;
    const data = {
      id: ID,
      task: Task,
      order: Order,
      status: "not Done",
    };
    tasks.push(data);
    SaveData();
    container.innerHTML += element;
    let CountEle = document.querySelectorAll(".task[Order]").length;
    document.querySelector(
      ".Title-tasks-section"
    ).textContent = `Tasks to do - ${CountEle}`;
  }

  function SaveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function DeleteData(element) {
    let OrderElement = element.getAttribute("Order");
    tasks = tasks.filter((task) => OrderElement != task.order);
    document.querySelector(`.task`).remove();
    SaveData();
    let CountEle = document.querySelectorAll(".task[Order]").length;
    document.querySelector(
      ".Title-tasks-section"
    ).textContent = `Tasks to do - ${CountEle}`;
  }

  function CheckData(element) {
    let OrderElement = element.getAttribute("Order");
    taskaya = tasks.filter((task) => OrderElement == task.order);
    taskaya[0].status = "Done";
    let Text = document.querySelector(`.task`).children[0].textContent;
    const Ele = `<div class="task done">
        <p><s>${Text}</s></p>
      </div>`;
    document.querySelector(`.task`).remove();
    SaveData();
    containerDone.innerHTML += Ele;
    let CheckTasks = document.querySelectorAll(".task.done").length;
    document.querySelector(
      ".tasks-Done-section"
    ).textContent = `Done - ${CheckTasks}`;
    document.querySelector(
      ".Title-tasks-section"
    ).textContent = `Tasks to do - ${tasks.length - CheckTasks}`;
  }

  addbtn.addEventListener("click", InsertData);
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      DeleteData(e.target);
    } else if (e.target.classList.contains("check")) {
      CheckData(e.target);
    }
  });
});
