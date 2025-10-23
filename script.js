// =========================================================
// 1. LISTA DE USUÁRIOS (Dados Iniciais)
// =========================================================
const usuarios = [
    { nome: "Dinnifer Santos", idade: 18, genero: "Feminino" },
    { nome: "Calebe Andrade", idade: 15, genero: "Masculino" },
    { nome: "Aline Sousa", idade: 17, genero: "Feminino" },
    { nome: "Geovana Monteiro", idade: 18, genero: "Feminino" },
    { nome: "Keven Sales", idade: 17, genero: "Masculino" },
    { nome: "Jeovana Barbosa", idade: 20, genero: "Feminino" },
    { nome: "Isabel Nascimento", idade: 22, genero: "Feminino" },
    { nome: "Amanda Vitória", idade: 21, genero: "Feminino" },
    { nome: "Vitória Akylla", idade: 16, genero: "Feminino" },
    { nome: "Thalysson Daniel", idade: 17, genero: "Masculino"}
];

// FUNÇÃO PARA CRIAR E INSERIR A LISTA NO HTML

function criarListaHTML(titulo, listaDeUsuarios, elementoID) {
    const ul = document.createElement('ul');
    
    listaDeUsuarios.forEach(usuario => {
        const li = document.createElement('li');
        // Formata a string de exibição para cada usuário
        li.textContent = `${usuario.nome}, ${usuario.idade} anos, Gênero: ${usuario.genero}`;
        ul.appendChild(li);
    });

    const container = document.getElementById(elementoID);
    
    // Adiciona um título descritivo para a lista completa
    if (elementoID === 'lista-original') {
        const p = document.createElement('p');
        p.textContent = `Total de usuários: ${listaDeUsuarios.length}`;
        container.appendChild(p);
    }
    
    container.appendChild(ul);
}

// 2. LISTAS FILTRADAS POR GÊNERO

// Filtra a lista para obter apenas usuários masculinos
const usuariosMasculinos = usuarios.filter(usuario => usuario.genero === "Masculino");

// Filtra a lista para obter apenas usuários femininos
const usuariosFemininos = usuarios.filter(usuario => usuario.genero === "Feminino");


// 3. EXIBIÇÃO DAS LISTAS NO HTML

// Exibe a lista completa
criarListaHTML(
    "Lista Completa de Usuários", 
    usuarios, 
    "lista-original"
);

// Exibe a lista de usuários masculinos
criarListaHTML(
    "Usuários Masculinos", 
    usuariosMasculinos, 
    "lista-masculina"
);

// Exibe a lista de usuários femininos
criarListaHTML(
    "Usuários Femininos", 
    usuariosFemininos, 
    "lista-feminina"
);

console.log("As listas de usuários foram geradas e inseridas no HTML.");
