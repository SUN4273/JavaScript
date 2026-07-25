const todoList = [];

renderTodoList();

function renderTodoList() {
  let todoListHtml = '';

  for (let i = 0; i < todoList.length; i++) {

    let html = `<p>${todoList[i]}</p>`;
    todoListHtml += html;
  }

  document.querySelector('.js-todoHtml-list').innerHTML = todoListHtml;

}

function addTodo() {
  const inputElement = document.querySelector('.js-todoOne');
  const name = inputElement.value;
  todoList.push(name);
  // console.log(todoList);

  inputElement.value = '';

  renderTodoList();

}