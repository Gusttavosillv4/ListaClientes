// URL base do CrudCrud
const API_URL = "https://crudcrud.com/api/8bfba859c76d481a8e158dda72228f24/clientes";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("clienteForm");
    const listaClientes = document.getElementById("listaClientes");

    // Carregar lista de clientes
    async function carregarClientes() {
        listaClientes.innerHTML = "";
        const response = await fetch(API_URL);
        const clientes = await response.json();

        clientes.forEach(cliente => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span>${cliente.nome} - ${cliente.email}</span>
                <button data-id="${cliente._id}">Excluir</button>
            `;
            listaClientes.appendChild(li);
        });
    }

    // Cadastrar cliente
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome: nome, email: email })
        });

        if (response.ok) {
            alert("Cliente cadastrado com sucesso!");
            form.reset();
            carregarClientes();
        } else {
            alert("Erro ao cadastrar cliente!");
        }
    });

    // Excluir cliente
    listaClientes.addEventListener("click", async (e) => {
        if (e.target.tagName === "BUTTON") {
            const id = e.target.getAttribute("data-id");
            const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

            if (response.ok) {
                alert("Cliente removido!");
                carregarClientes();
            } else {
                alert("Erro ao excluir cliente!");
            }
        }
    });

    carregarClientes();
});
