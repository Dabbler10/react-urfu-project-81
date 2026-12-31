# Генератор форм на Typescript

[![hexlet-check](https://github.com/Dabbler10/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Dabbler10/react-urfu-project-81/actions)

[![CI](https://github.com/Dabbler10/react-urfu-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/Dabbler10/react-urfu-project-81/actions/workflows/ci.yml)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- TypeScript, Node.js 22, Vitest, ESLint

## Установка

Понадобится Node.js 22 и npm.

```bash
git clone https://github.com/Dabbler10/react-urfu-project-81.git
cd react-urfu-project-81
npm ci
npm run build
```

## Использование

```js
import HexletCode from '@hexlet/code';

const data = { name: 'rob', job: 'hexlet' };
const html = HexletCode.formFor(data, { url: '/users' }, (form) => {
  form.input('name');
  form.input('job', { as: 'textarea' });
  form.submit('Save');
});
console.log(html);
```

## Проверка

Запустите `npm run lint` и `npm run coverage`. Если установлен GNU Make, используйте
`make lint` и `make test-coverage`. Минимальное покрытие по каждому показателю — 90%.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
