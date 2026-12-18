const STORAGE_KEY = 'focus-theme';

function readTheme() {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return value === 'light' || value === 'dark' ? value : null;
    } catch {
        return null;
    }
}

export function initTheme() {
    const root = document.documentElement;
    const button = document.querySelector('[data-action="toggle-theme"]');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let userTheme = readTheme();

    function applyTheme(theme) {
        root.dataset.theme = theme;
        button.setAttribute('aria-pressed', String(theme === 'dark'));
        button.title = theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему';
    }

    function getSystemTheme() {
        return systemTheme.matches ? 'dark' : 'light';
    }

    applyTheme(userTheme ?? getSystemTheme());

    button.addEventListener('click', () => {
        userTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(userTheme);
        try {
            localStorage.setItem(STORAGE_KEY, userTheme);
        } catch {
            // Даже без доступа к хранилищу переключатель работает до перезагрузки.
        }
    });

    systemTheme.addEventListener('change', () => {
        if (userTheme === null) applyTheme(getSystemTheme());
    });
}
