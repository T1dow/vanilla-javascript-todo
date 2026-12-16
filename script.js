
const STORAGE_KEY = 'my_todos';
const inputFieldEl = document.querySelector('.textarea')
const addButton = document.querySelector('.add__button');
const check = document.querySelector('.checkbox');
const todosContainer = document.querySelector('.main')
const deleteBtn = document.querySelector('.delete__todos')

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY))||[
    {id:1, task:"Learning JSON.stringfy() and JSON.parse", complete:true},
    {id:2, task:"Build a JavaScript ToDO app", complete: false}
]


addButton.addEventListener('click', function(){
    let text = inputFieldEl.value.trim();
    if(!text) return

    todos.push({
        id:Date.now(),
        task:text,
        complete:false
    })

    inputFieldEl.value = '';
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
            renderList();



    })

function renderList(){
    let html = '';

    todos.forEach(todo => {
    html +=
        `<div class="todos__container">
          <input type="checkbox" onchange="toggleTodo(${todo.id})" name="" class="checkbox"  ${todo.complete? 'checked':''}>
          ${!todo.complete? ` <P class="complete"> ${todo.task} </P>`:`<P class="uncomplete"> ${todo.task} </P>`}           
            <button class="delete__todos" onclick="deleteTodo(${todo.id})">Delete Todo</button>
             </div>
        `
    });
    todosContainer.innerHTML = html || `<p>Empty</>`
}

renderList();
function toggleTodo(id){
    todos = todos.map((todo)=>
        todo.id === id? {...todo, complete:!todo.complete}:todo
       

    )
     localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
            renderList();

}

function deleteTodo(id){
    todos = todos.filter(todo => todo.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
            renderList();

}

