const list = document.querySelector<HTMLUListElement>("#list");
const form = document.querySelector<HTMLFormElement>("#form");
const input = document.querySelector<HTMLInputElement>("#input");


form?.addEventListener("submit", e => {
  e.preventDefault();

  if(input?.value == "" || input?.value == null ) return;

  
})


export {};
