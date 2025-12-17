# QA Automation Portfolio — Playwright (TypeScript)

## 🇧🇷 Português

Este repositório contém testes automatizados de interface (UI) desenvolvidos com **Playwright** e **TypeScript**.  
O projeto foi criado como parte do meu portfólio em **Qualidade de Software (QA)**, com foco em boas práticas, organização de testes e geração de relatórios.

### 🛠 Tecnologias Utilizadas
- Playwright Test
- TypeScript
- Node.js
- HTML Report (Playwright)

### 🌐 Aplicação Testada
- SauceDemo  
  https://www.saucedemo.com/

### ✅ Cenários Automatizados (UI)
- Login com usuário válido
- Login com credenciais inválidas (validação de mensagem de erro)

### ▶️ Como Executar o Projeto

Instalar dependências:
```bash
npm install

Executar todos os testes:

npx playwright test


Executar apenas os testes de login:

npx playwright test tests/ui/login.spec.ts


Abrir relatório HTML:

npx playwright show-report

📌 Observações

Este projeto tem como objetivo demonstrar:

Estrutura de testes automatizados

Clareza e legibilidade do código

Uso de relatórios para análise de resultados

Próximos passos planejados:

Inclusão de testes de API

Evolução do pipeline de CI

🇺🇸 English

This repository contains automated UI tests built with Playwright and TypeScript.
It was created as part of my QA portfolio to demonstrate test automation fundamentals, clean structure, and reporting.

🛠 Tech Stack

Playwright Test

TypeScript

Node.js

HTML Report (Playwright)

🌐 Application Under Test

SauceDemo
https://www.saucedemo.com/

✅ Automated Scenarios (UI)

Successful login

Invalid login with error message validation

▶️ How to Run the Project

Install dependencies:

npm install


Run all tests:

npx playwright test


Run login tests only:

npx playwright test tests/ui/login.spec.ts


Open HTML report:

npx playwright show-report

📌 Notes

This project focuses on:

Clean test structure

Readable and maintainable automation code

Test execution reporting

Next steps:

Add API tests

Improve CI pipeline