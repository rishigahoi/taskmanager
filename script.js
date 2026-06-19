const taskbtn = document.querySelector("#taskbtn");
const formDiv = document.querySelector(".form");
const closebtn = document.querySelector("#close");
const form = document.querySelector("form");
const parent = document.querySelector(".parent")
const searchbox = document.querySelector(".search-box");
const input = document.querySelector("#input")
const taskArr = [];

let updateIndex = null;

let UI = () => {
    parent.innerHTML = "";
    taskArr.forEach((element, index) => {
        if (element.status === "DONE") {
            parent.innerHTML = `<div class="box1">
                <div class="box1-top">
                    <h1>${element.title}</h1>
                    <span class="f-1">
                        <p>${element.status}</p>
                    </span>
                </div>
                <p>${element.description}</p>
                <div class="box1-btn">
                    <button onclick="edit('${element.title}')">EDIT</button>
                    <button >COMPLETE</button>
                    <button onclick="deleted(${index})">DELETE</button>
                </div>
            </div>`
        }
        else {
            parent.innerHTML += `<div class="box1">
                <div class="box1-top">
                    <h1>${element.title}</h1>
                    <span class="dummy">
                        <p>${element.status}</p>
                    </span>
                </div>
                <p>${element.description}</p>
                <div class="box1-btn">
                    <button onclick="edit('${element.title}')">EDIT</button>
                    <button onclick="complete('${element.title}')">COMPLETE</button>
                    <button onclick="deleted(${index})">DELETE</button>
                </div>
            </div>`
        }
    });
}

taskbtn.addEventListener("click", () => {
    formDiv.style.display = "flex";
})
closebtn.addEventListener("click", () => {
    formDiv.style.display = "none";
})

form.addEventListener("submit", (event) => {
    event.preventDefault();

    let title = event.target[0].value;
    let status = event.target[1].value;
    let description = event.target[2].value;

    if (title.trim() === "" || status === "" || description.trim() === "") {
        alert("PLEASE FILL ALL THE FIELDS");
        return;
    }

    let obj = {
        title,
        status,
        description
    };

    if (updateIndex !== null) {
        taskArr[updateIndex] = obj;
        updateIndex = null;
    }
    else {
        taskArr.push(obj);
    }
    UI();
    form.reset();
    formDiv.style.display = "none";
});
const edit = (args) => {
    formDiv.style.display = "flex"

    let task = taskArr.find((element) => element.title === args);

    updateIndex = taskArr.findIndex((element) => element.title === args)

    form[0].value = task.title;
    form[1].value = task.status;
    form[2].value = task.description;
}

const deleted = (index) => {
    taskArr.splice(index, 1)
    UI();
}

const complete = (args) => {

    let task = taskArr.findIndex((element) => element.title === args);
    taskArr[task].status = "DONE";
    UI();
}