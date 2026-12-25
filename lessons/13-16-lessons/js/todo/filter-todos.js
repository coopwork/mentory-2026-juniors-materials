import { todos_list } from "./index.js";
import { renderTodos } from "./render-todo.js";

export function filterTodos(parent) {
  const search_input = document.querySelector('[data-search]');
  const params = {
    search: '',
    status: 'all',
    sort: 'id-asc',
  };

  function updateFromParams() {
    const searchedTodos = todos_list.filter(
      (todo) => (todo.title
        .toLowerCase()
        .includes(params.search.trim().toLowerCase()))
    );

    const filteredStatusTodos =
      params.status === 'all'
        ? searchedTodos
        : searchedTodos.filter(todo => {
          const statuses = {
            active: false,
            completed: true,
          }
          if (todo.completed === statuses[params.status]) {
            return todo
          }
        })

    const sortedTodos =
      params.sort === 'id-asc'
        ? filteredStatusTodos
        : filteredStatusTodos.toSorted((a, b) => {

          if (params.sort.startsWith('id')) {
            return params.sort.includes('desc')
              ? b.id - a.id
              : a.id - b.id
          }
          if (params.sort.startsWith('title')) {
            return params.sort.includes('desc')
              ? a.title.localeCompare(b.title)
              : b.title.localeCompare(a.title)
          }
        });

    renderTodos(parent, sortedTodos);

  }

  search_input.addEventListener('input', (event) => {
    const { value } = event.target;
    params.search = value;
    updateFromParams();
  });

  const status_buttons = document.querySelectorAll('[data-filter][aria-pressed]');
  status_buttons.forEach((stat_btn) => {
    stat_btn.addEventListener('click', () => {
      status_buttons.forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
      stat_btn.setAttribute('aria-pressed', 'true');
      params.status = stat_btn.getAttribute('data-filter');
      updateFromParams();
    });
  });

  const sort_select = document.querySelector('select[data-sort]');
  sort_select.addEventListener('change', (event) => {
    const { value } = event.target;
    params.sort = value;
    updateFromParams();
  });


  renderTodos(parent)
}