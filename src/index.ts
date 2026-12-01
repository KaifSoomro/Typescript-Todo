// import { v4 as uuidV4 } from "uuid";

type Task = {
  id: number,
  title: string,
  completed: boolean,
  createdAt: Date
}

const list = document.querySelector<HTMLUListElement>("#list");
const button = document.querySelector<HTMLButtonElement>("#button");
const input = document.querySelector<HTMLInputElement>("#input");


button?.addEventListener("click", (e) => {
  e.preventDefault();
  
  if(input?.value == "" || input?.value == null ) return;

  const newTask = {
    id: Math.random()*23124,
    title: input.value,
    completed: false,
    createdAt: new Date()
  }

  addNewTask(newTask);
  input.value = "";
})


function addNewTask(task: Task){
  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkBox = document.createElement("input");

  checkBox.type = "checkbox";

  label.append(checkBox, task.title);
  item.append(label);
  list?.append(item);
}


export {};
