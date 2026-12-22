export function createElement(tag, {
  id,
  classes = [],
  textContent,
  attributes = {},
  properties = {},
  dataset = {},
  styles = {},
  events = {},
  children = [],
} = {}) {
  const element = document.createElement(tag);

  // ID
  if (id) {
    element.id = id;
  }

  // CSS-классы
  const classList = Array.isArray(classes)
    ? classes
    : classes.split(/\s+/);

  element.classList.add(...classList.filter(Boolean));

  // Текстовое содержимое
  if (textContent !== undefined && textContent !== null) {
    element.textContent = textContent;
  }

  // HTML-атрибуты
  Object.entries(attributes).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      element.setAttribute(key, String(value));
    }
  });

  // DOM-свойства
  Object.assign(element, properties);

  // Data-атрибуты
  Object.assign(element.dataset, dataset);

  // Inline-стили
  Object.entries(styles).forEach(([key, value]) => {
    if (key.includes('-')) {
      element.style.setProperty(key, value);
    } else {
      element.style[key] = value;
    }
  });

  // Слушатели событий
  Object.entries(events).forEach(([event, listener]) => {
    if (typeof listener === 'function') {
      element.addEventListener(event, listener);
    } else {
      element.addEventListener(
        event,
        listener.handler,
        listener.options
      );
    }
  });

  // Вложенные элементы
  const childList = Array.isArray(children)
    ? children
    : [children];

  childList.forEach(child => {
    if (child !== null && child !== undefined &&
      typeof child !== 'boolean') {
      element.append(child);
    }
  });

  return element;
}