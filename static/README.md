# Оформление сайта

| Что | Где |
|---|---|
| Цвета, шрифты, размеры | `css/main.css`, блок `:root` в начале файла |
| Знак в шапке | `css/main.css`, класс `.brand-mark` |
| Иконка во вкладке браузера | `img/favicon.svg` |
| Фото на главной | `img/photos/home-students.jpg`, подключено в `pages/templates/pages/home.html` |
| Макет главной | `css/home.css` |
| Макеты внутренних страниц | `css/sections.css` |
| Другие фото | `img/photos/` |
| Скрипты | `js/main.js` |

Общий каркас страниц: `templates/base.html`, шапка и подвал: `templates/includes/`.

В шаблоне картинка подключается так:

```django
{% load static %}
<img src="{% static 'img/photos/students.jpg' %}" alt="Описание фото">
```

Сюда кладутся файлы оформления, которые хранятся в Git.
Фото, которые загружают через админку (например, логотипы вузов),
попадают в папку `media/` и в Git не добавляются.
