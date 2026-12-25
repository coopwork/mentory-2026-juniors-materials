
export async function getTodosRequest() {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos').then((res) => res.json());
  return response;
}

export async function createTodoRequest(data) {
  const body = JSON.stringify(data);
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos`, {
    method: 'POST',
    body,
  }).then((res) => res.json());
  return { ...data, ...response };
}

export async function updateTodoRequest(id, data) {
  const body = JSON.stringify(data);
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: 'PATCH',
    body,
  }).then((res) => res.json());
  return response?.data;
}

export async function deleteTodoRequest(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: 'DELETE'
  }).then((res) => res.json());
  return response?.data ?? id;
}


// GET
// POST
// PUT
// PATCH
// DELETE

// CRUD
// CREATE READ UPDATE DELETE