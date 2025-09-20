import { Cliente, ClienteService } from "./classes.js";
import { criarElementoCliente, validarCampos } from "./utils.js";

// URL da API CrudCrud
const API_URL = "https://crudcrud.com/api/8bfba859c76d481a8e158dda72228f24/clientes";
const clienteService = new ClienteService(API_URL);

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("clienteForm");
  const listaClientes = document.getElementById("listaClientes");

  // Renderizar clientes
  async function renderClientes() {
    listaClientes.innerHTML = "";
    const clientes = await clienteService.listar();

    // Programação funcional: usar map()
    clientes.map((cliente) => {
      const li = criarElementoCliente(cliente);
      listaClientes.appendChild(li);
    });
  }

  // Capturar submit do formulário
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!validarCampos(nome, email)) {
      alert("Por favor, insira um nome válido e um e-mail correto.");
      return;
    }

    const novoCliente = new Cliente(nome, email);
    await clienteService.cadastrar(novoCliente);

    form.reset();
    await renderClientes();
  });

  // Delegação de evento para excluir
  listaClientes.addEventListener("click", async (e) => {
    if (e.target.tagName === "BUTTON") {
      const id = e.target.getAttribute("data-id");
      const excluido = await clienteService.excluir(id);

      if (excluido) {
        await renderClientes();
      } else {
        alert("Erro ao excluir cliente.");
      }
    }
  });

  renderClientes();
});
