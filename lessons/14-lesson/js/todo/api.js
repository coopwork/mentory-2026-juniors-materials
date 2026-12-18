
export async function getTodosRequest() {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos').then((res) => res.json());
  return response;
}

export async function deleteTodoRequest(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: 'DELETE'
  }).then((res) => res.json());
  return response;
}


// GET
// POST
// PUT
// PATCH
// DELETE

// CRUD
// CREATE READ UPDATE DELETE