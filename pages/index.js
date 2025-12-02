import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Lista de Produtos</title>
        <link rel="stylesheet" href="/style.css" />
      </Head>

      <h1>Lista de Produtos</h1>

      <form id="product-form">
        <input id="product-name" type="text" placeholder="Nome do produto" required />
        <button type="submit">Adicionar</button>
      </form>

      <ul id="product-list"></ul>

      <script src="/script.js"></script>
    </>
  );
}