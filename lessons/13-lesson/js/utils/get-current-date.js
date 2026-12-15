
export function renderDate(element) {
  const now = new Date();

  const nowDate = now.toLocaleString('ru', {
    day: '2-digit',
    month: 'long',
    weekday: 'long',
  });

  const nowTime = now.toLocaleString('ru', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  try {
    element.textContent = `${nowDate}, ${nowTime}`
  } catch (err) {
    console.error(err);
  }
};

export function realTimeUpdateDate(element) {
  setInterval(() => {
    renderDate(element)
  }, 1000);
};