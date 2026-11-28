# ToDo LifeStyle

ToDo LifeStyle — приложение для спокойного планирования дня.

## Быстрый запуск

Для веб-версии:

```bash
npm install
npm start
```

Приложение откроется на http://localhost:3000.

Для desktop-версии в режиме разработки:

```powershell
npm install
npm run desktop:dev
```

Если появляется ошибка `Electron failed to install correctly`, значит Electron установлен без бинарника. Выполните в PowerShell из папки проекта:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm cache verify
npm install
npm run desktop:dev
```

Для создания Windows-установщика `.exe`:

```bash
npm run desktop:build
```

Готовый установщик появится в папке `dist/`.

## Варианты запуска

`npm start` запускает веб-версию в браузере.

`npm run desktop:dev` запускает React и Electron вместе в режиме разработки.

`npm run desktop:build` собирает production-веб-версию и Windows-установщик.
