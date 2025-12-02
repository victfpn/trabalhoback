# 🛒 Todo List de Produtos — Next.js + Frontend HTML

Este projeto é uma lista simples de produtos, com:

* Backend usando **Next.js API Routes**
* Frontend (HTML + CSS + JS) consumindo as rotas via `fetch()`
* Armazenamento em memória (array) no backend

---

## 📁 Estrutura do Projeto

```
/
├── pages/
│   ├── index.js
│   └── api/
│       └── products.js
├── public/
│   ├── style.css
│   └── script.js
├── package.json
└── README.md
```

---

## 🚀 Como rodar o projeto

### 1️⃣ **Instale o Node.js**

Se ainda não tem o Node instalado:

[https://nodejs.org](https://nodejs.org)
Versão recomendada: **18+**

---

### 2️⃣ **Instale as dependências**

Dentro da pasta do projeto rode:

```bash
npm install
```

Isso instalará:

* next
* react
* react-dom
* uuid

---

### 3️⃣ **Rode o servidor de desenvolvimento**

```bash
npm run dev
```

Se tudo der certo, o Next.js iniciará em:

👉 [http://localhost:3000/](http://localhost:3000/)

---

## 🌐 Como acessar o frontend

Depois de rodar `npm run dev`, abra no navegador:

```
http://localhost:3000
```

### ❗ Não tente acessar:

* `/pages/index.js`
* `/public/style.css`

Essas rotas não existem no Next.js.

---

## 🔧 API Endpoints

### **GET /api/products**

Retorna a lista de produtos.

### **POST /api/products**

Adiciona um novo produto.
Body esperado (JSON):

```json
{
  "name": "Nome do produto"
}
```

---

## 🧠 Funcionamento

1. O usuário preenche o nome de um produto.
2. O `script.js` envia `POST /api/products`.
3. O backend adiciona o produto no array em memória.
4. O frontend faz `GET /api/products` para atualizar a lista exibida.

---

## 📌 Observações importantes

* A pasta **public** serve arquivos estáticos automaticamente.

  * Acesse `/style.css` e `/script.js` diretamente.
* O arquivo **index.js** não deve conter `<html>`, `<head>` ou `<body>` diretamente.
* O backend é simples e não persiste dados quando o servidor reinicia.

---

## ✔️ Pronto!

Seu projeto estará funcionando com:

* Frontend estático
* API REST
* Armazenamento em memória

Se quiser adicionar persistência em arquivo JSON, transformar em app completo ou gerar um ZIP finalizado, posso fazer também!
