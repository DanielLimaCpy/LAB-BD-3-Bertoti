// URL da nossa API Spring Boot
const API_URL = 'http://localhost:8080/filmes'; // Atualizado para /filmes

// Referências para os elementos do HTML
const form = document.getElementById('form-filme');
const lista = document.getElementById('lista-filmes');
const inputId = document.getElementById('filme-id');
const inputNome = document.getElementById('filme-nome');
const btnCancelar = document.getElementById('btn-cancelar');

// --- FUNÇÕES PRINCIPAIS ---

// 1. Carrega todos os filmes da API e os exibe na lista
async function carregarFilmes() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar filmes');

        const filmes = await response.json();
        lista.innerHTML = ''; // Limpa a lista

        filmes.forEach(f => {
            // Cria um item <li> para cada filme
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${f.nome}</span>
                <div>
                    <button class="edit" onclick="prepararEdicao('${f.id}', '${f.nome}')">Editar</button>
                    <button class="delete" onclick="deletarFilme('${f.id}')">Excluir</button>
                </div>
            `;
            lista.appendChild(li);
        });
    } catch (error) {
        console.error('Erro ao carregar:', error);
    }
}

// 2. Salva (Cria um novo ou Atualiza um existente)
async function salvarFilme(event) {
    event.preventDefault(); // Impede o formulário de recarregar a página

    const id = inputId.value;
    const nome = inputNome.value;

    if (!nome) { // Validação simples
        alert('O nome não pode ser vazio.');
        return;
    }

    const filme = { nome: nome };

    const isAtualizacao = !!id; // Verifica se é uma atualização (se tem ID)
    const url = isAtualizacao ? `${API_URL}/${id}` : API_URL;
    const method = isAtualizacao ? 'PUT' : 'POST';

    try {
        await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(filme)
        });

        resetarFormulario();
        await carregarFilmes(); // Recarrega a lista
    } catch (error) {
        console.error('Erro ao salvar:', error);
    }
}

// 3. Deleta um filme
async function deletarFilme(id) {
    if (confirm('Tem certeza que quer excluir este filme?')) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            await carregarFilmes(); // Recarrega a lista
        } catch (error) {
            console.error('Erro ao deletar:', error);
        }
    }
}

// --- FUNÇÕES AUXILIARES ---

// 4. Prepara o formulário para editar um item
function prepararEdicao(id, nome) {
    inputId.value = id;      // Preenche o ID (oculto)
    inputNome.value = nome;  // Coloca o nome no campo de texto
    btnCancelar.style.display = 'inline-block'; // Mostra o botão "Cancelar"
}

// 5. Limpa o formulário e volta ao modo "Adicionar"
function resetarFormulario() {
    form.reset(); // Limpa os campos
    inputId.value = ''; // Limpa o ID oculto
    btnCancelar.style.display = 'none'; // Esconde o "Cancelar"
}

// --- INICIALIZAÇÃO ---

// Define o que acontece quando o formulário é enviado (clique no "Salvar")
form.addEventListener('submit', salvarFilme);

// Define o que acontece quando o botão "Cancelar" é clicado
btnCancelar.addEventListener('click', resetarFormulario);

// Carrega os filmes assim que a página termina de carregar
document.addEventListener('DOMContentLoaded', carregarFilmes);