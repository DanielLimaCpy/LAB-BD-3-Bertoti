
const API_URL = 'http://localhost:8080/filmes'; 

const form = document.getElementById('form-filme');
const lista = document.getElementById('lista-filmes');
const inputId = document.getElementById('filme-id');
const inputNome = document.getElementById('filme-nome');
const btnCancelar = document.getElementById('btn-cancelar');

async function carregarFilmes() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar filmes');

        const filmes = await response.json();
        lista.innerHTML = ''; 

        filmes.forEach(f => {
            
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

async function salvarFilme(event) {
    event.preventDefault(); 

    const id = inputId.value;
    const nome = inputNome.value;

    if (!nome) {
        alert('O nome não pode ser vazio.');
        return;
    }

    const filme = { nome: nome };

    const isAtualizacao = !!id; 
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
        await carregarFilmes(); 
    } catch (error) {
        console.error('Erro ao salvar:', error);
    }
}


async function deletarFilme(id) {
    if (confirm('Tem certeza que quer excluir este filme?')) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            await carregarFilmes(); 
        } catch (error) {
            console.error('Erro ao deletar:', error);
        }
    }
}

function prepararEdicao(id, nome) {
    inputId.value = id;  
    inputNome.value = nome;  
    btnCancelar.style.display = 'inline-block'; 
}


function resetarFormulario() {
    form.reset(); 
    inputId.value = ''; 
    btnCancelar.style.display = 'none';
}


form.addEventListener('submit', salvarFilme);


btnCancelar.addEventListener('click', resetarFormulario);


document.addEventListener('DOMContentLoaded', carregarFilmes);