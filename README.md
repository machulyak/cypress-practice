# cypress-practice

Навчальний проєкт із Cypress E2E-тестами та Jest unit-тестами.

## Встановлення залежностей

```powershell
npm install
```

## Інтерактивний запуск

```powershell
npm run cypress:open
```

У Cypress обери браузер, а потім відкрий `smoke.cy.js`.

## Запуск усіх тестів у терміналі

```powershell
npm test
```

Команда запускає Jest-тести.

## Запуск Cypress E2E-тестів

```powershell
npm run test:e2e
```

E2E-тести відвідують `example.cypress.io`, тому потрібен доступ до інтернету.
