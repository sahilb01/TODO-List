const addtodoBtn = document.getElementById("addTodoBtn")

const input = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining = document.getElementById("remaining-count")
const clearCompleted = document.getElementById("clearCompletedBtn")

let currentFilter = "all";
const active = document.getElementById("activebtn")
const all = document.getElementById("all")
const completed = document.getElementById("completed")
let todoText;//this should be populated when add btn clicked
//if we have todos in local storage , we will read it
let todosString = localStorage.getItem("todos")
let todos = [];
if (todosString) {
    todos = JSON.parse(todosString)
    remaining.innerHTML = todos.filter((item) => {
        return item.isCompleted != true;
    }).length
}

active.addEventListener("click", () => {
    currentFilter="active"
    active.classList.add("active")
    all.classList.remove("active")
    completed.classList.remove("active")

    populateTodos();
})
//Handle Completed
completed.addEventListener("click", () => {
    currentFilter="completed"
    completed.classList.add("active")
    all.classList.remove("active")
    active.classList.remove("active")

    populateTodos();

})
all.addEventListener("click", () => {
    currentFilter="all"
    all.classList.add("active")
    completed.classList.remove("active")
    active.classList.remove("active")

    populateTodos();

})
const populateTodos = () => {
    let filteredTodos = todos;
    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.isCompleted)
    }
    else if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.isCompleted)
    }
    let string = ""
    for (const items of filteredTodos) {
        string += `<li id="${items.id}" class="todo-item ${items.isCompleted ? "completed" : ""}">
                    <input type="checkbox" class="todo-checkbox"  ${items.isCompleted ? "checked" : ""}>
                    <span class="todo-text">${items.title}</span>
                    <button class="delete-btn">×</button>
                </li>`
    }
    todoListUl.innerHTML = string






    const todoCheckBoxes = document.querySelectorAll(".todo-checkbox")
    todoCheckBoxes.forEach((element) => {
        element.addEventListener("click", (e) => {
            // console.log(e.target.checked)
            if (e.target.checked) {
                element.parentNode.classList.add("completed")

                //Grab this todo from todos array and update todos array to set this todos isCompleted as true
                todos = todos.map(todo => {
                    // console.log("todo-"+todo.id,element.parentNode.id)
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => {
                    return item.isCompleted != true;
                }).length
                localStorage.setItem("todos", JSON.stringify(todos))


            }
            else {
                todos = todos.map(todo => {
                    // console.log("todo-"+todo.id,element.parentNode.id)
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => {
                    return item.isCompleted != true;
                }).length
                localStorage.setItem("todos", JSON.stringify(todos))
                element.parentNode.classList.remove("completed")
            }
        })

    })
    //Handle Active


    //Handle Clear

    clearCompleted.addEventListener("click", () => {
        todos = todos.filter((todo) => todo.isCompleted == false)
        populateTodos();
        localStorage.setItem("todos", JSON.stringify(todos))
    })


    //Handle delete buttons
    let deletebtn = document.querySelectorAll(".delete-btn")

    deletebtn.forEach((element) => {
        element.addEventListener("click", (e) => {
            const confrimation = confirm("Do You want to delete this todo?")
            if (confrimation) {
                console.log(e.target.parentNode.id)
                todos = todos.filter((todo) => {
                    return (todo.id) != (e.target.parentNode.id)
                })
                remaining.innerHTML = todos.filter((item) => {
                    return item.isCompleted != true;
                }).length
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodos();
            }

        })
    })


}




addtodoBtn.addEventListener("click", () => {

    todoText = input.value
    if (todoText.trim().length < 4) {
        alert("You cannot add todo that small")
        return
    }
    input.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }

    todos.push(todo)
    remaining.innerHTML = todos.filter((item) => {
        return item.isCompleted != true;
    }).length
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos();
})

populateTodos();
