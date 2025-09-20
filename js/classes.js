// Definição das classes

export class Cliente {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
  }
}

export class ClienteService {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  async listar() {
    const response = await fetch(this.apiUrl);
    return response.json();
  }

  async cadastrar(cliente) {
    const response = await fetch(this.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente),
    });
    return response.json();
  }

  async excluir(id) {
    const response = await fetch(`${this.apiUrl}/${id}`, { method: "DELETE" });
    return response.ok;
  }
}
