import { initTheme } from './theme.js';
import { initTodo } from './todo/index.js';
import { realTimeUpdateDate } from './utils/get-current-date.js';


initTheme();
initTodo();

realTimeUpdateDate(document.querySelector('time[data-current-date]'));
