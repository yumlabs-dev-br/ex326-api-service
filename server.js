const express = require('express');
const app = express();
app.use(express.json());

// Backend de exemplo
app.get('/api/usuarios', (req, res) => res.json([{ id: 1, nome: 'Ana' }]));
app.get('/api/produtos', (req, res) => res.json([{ id: 1, nome: 'Produto' }]));
app.post('/api/pedidos', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.get('/api/config', (req, res) => res.json({ tema: 'dark', idioma: 'pt-BR' }));

// BUG: código cliente simulado (frontend) com fetch espalhado
// Em produção este seria código React/Vue, mas simulamos no Node para testar
// TODO: extrair toda lógica de fetch para uma ApiService class/module
const clienteEspalhado = {
  getUsuarios: async () => {
    const r = await fetch('http://localhost:3000/api/usuarios'); // URL hardcoded
    return r.json(); // sem verificação de r.ok
  },
  getProdutos: async () => {
    const r = await fetch('http://localhost:3000/api/produtos'); // URL duplicada
    return r.json(); // sem verificação de r.ok
  },
  criarPedido: async (dados) => {
    const r = await fetch('http://localhost:3000/api/pedidos', { // URL duplicada
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(dados)
    });
    return r.json();
  },
};

// Endpoint de teste que demonstra o problema
app.get('/teste-cliente', async (req, res) => {
  const usuarios = await clienteEspalhado.getUsuarios();
  const produtos = await clienteEspalhado.getProdutos();
  res.json({ usuarios, produtos });
});

app.listen(3000);
