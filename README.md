# Cypress E2E Tests — AST Lab, Part B

End-to-end UI tests against **https://www.saucedemo.com** using Cypress.

## Requirements
- Node.js 18+ and npm
- Internet access (Cypress downloads its test runner on first install)

## Setup
```
cd cart-cypress
npm install
```
The first `npm install` downloads the Cypress binary (~existing install may cache it). If it is slow, that is normal the first time only.

## Running the tests

Interactive (watch them run in a real browser):
```
npx cypress open
```
Then choose **E2E Testing** -> a browser -> click a spec.

Headless (good for the terminal screenshot the brief asks for):
```
npx cypress run
```

## What is covered

### Task 1 — UI Test Suite (`login.cy.js`, `navigation.cy.js`, `form.cy.js`)
- Login Test 1: valid login lands on the inventory page
- Login Test 2: wrong password shows an error
- Login Test 3: empty fields show a validation message
- Navigation Test 1: burger menu reveals the About link
- Navigation Test 2: visit cart, then back to products
- Form Test 1: complete checkout -> "Thank you for your order!"

Every test uses `cy.visit()`, `cy.get()` and `cy.should()`.

### Task 2 — Assertions, Aliases & Custom Commands (`assertions.cy.js`, `support/commands.js`)
- 3 assertion types on different elements: `be.visible`, `have.text`, `have.attr`
- A negative assertion: `not.exist`
- Alias practice: `.as('firstItem')` then `cy.get('@firstItem')`
- Custom command: `cy.login(user, pass)` in `support/commands.js`
- `beforeEach` hook that logs in before each test

## Login for saucedemo.com
- Username: `standard_user`
- Password: `secret_sauce`

## Task 2 reflection

While building the Task 2 assertions, I hit a failing test that confused me at first: my `have.attr`
assertion on the shopping-cart link kept timing out even though the element was clearly visible on the
page. Instead of guessing, I read the Cypress error message carefully — it said the element had no `href`
attribute at all, so my assumption about the page's markup had been wrong. I looked at how SauceDemo
structures its elements and found it provides dedicated `data-test` attributes specifically for automated
testing. I changed the assertion to check `data-test` instead of `href`, and the test passed. The lesson I
took away is to anchor assertions on stable, test-friendly attributes and to trust the actual error message
rather than assume why a test is failing.

## Folder structure
```
cart-cypress/
├── package.json
├── cypress.config.js
├── README.md
└── cypress/
    ├── e2e/
    │   ├── login.cy.js          # Task 1
    │   ├── navigation.cy.js     # Task 1
    │   ├── form.cy.js           # Task 1
    │   └── assertions.cy.js     # Task 2
    └── support/
        ├── commands.js          # custom cy.login() command (Task 2)
        └── e2e.js               # loads commands.js
```
