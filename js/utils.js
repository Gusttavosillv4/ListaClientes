// Funções auxiliares (funções puras sempre que possível)

export function criarElementoCliente(cliente) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${cliente.nome} - ${cliente.email}</span>
    <button data-id="${cliente._id}">Excluir</button>
  `;
  return li;
}

export function validarCampos(nome, email) {
  if (!nome || !email) return false;
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return emailValido;
}
