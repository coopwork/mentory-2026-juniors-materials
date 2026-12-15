import { initTheme } from './theme.js';
import { createTodoElement, listenCreateTodoForm } from './todo/create-todo-element.js';
import { realTimeUpdateDate } from './utils/get-current-date.js'



try {
  console.log('1 - - - dawdawdawa');
  const elem = document.querySelector('.dwadawdawdawdawaw');
  elem.addEventListener('click', () => { });
  console.log('2 - - - dawdawdawa');
} catch (err) {
  console.error('ERROR!!! ', err);
}

initTheme();

listenCreateTodoForm(document.querySelector('.todo-form__fields[data-task-form]'));

realTimeUpdateDate(document.querySelector('time[data-current-date]'));