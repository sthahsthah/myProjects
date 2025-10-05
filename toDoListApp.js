const formEl = document.querySelector(".form");
const inputEl = document.querySelector(".input");
const ulEl = document.querySelector(".list");

formEl.addEventListener("submit", (event) => {
    console.log(inputEl.value);
    event.preventDefault();
    toDoList();
});

function toDoList(){

    if(inputEl.value != ""){

    
    
    let newTask = inputEl.value;
    const liEl = document.createElement("li");
    liEl.innerText = newTask;
    ulEl.appendChild(liEl);
    inputEl.value = "";
    const btnCheckEl = document.createElement("div");
    btnCheckEl.innerHTML = `
    <i class="fa-solid fa-square-check">
    `;
    liEl.appendChild(btnCheckEl);

    const btnRemoveEl = document.createElement("div");
    btnRemoveEl.innerHTML = `
    <i class="fa-solid fa-trash">
    `;
    liEl.appendChild(btnRemoveEl);


    btnCheckEl.addEventListener("click", () =>{
        liEl.classList.toggle("checked");

    })

    btnRemoveEl.addEventListener("click", () =>{
        liEl.remove("list");
    })
}else{
    alert("No task entered, please enter your task");
    return;
}
}