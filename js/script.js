// Arquivo: js/script.js
// Lista de tarefas simples utilizando DOM, eventos e validação

const tarefas = [];

// Seleções do DOM
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const feedback = document.querySelector('#feedback');
const countSpan = document.querySelector('#count');

// Valida uma tarefa: retorna objeto {ok: boolean, message: string}
function validarTarefa(texto) {
  if (!texto || texto.trim() === '') {
    return { ok: false, message: 'A tarefa não pode ficar vazia.' };
  }
  if (texto.trim().length < 2) {
    return { ok: false, message: 'A tarefa deve ter ao menos 2 caracteres.' };
  }
  return { ok: true };
}

// Renderiza a lista de tarefas a partir do array `tarefas`
function renderTarefas() {
  // limpa lista
  list.innerHTML = '';

  tarefas.forEach((t, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = t;

    const btn = document.createElement('button');
    btn.className = 'btn-remove';
    btn.textContent = 'Remover';
    btn.addEventListener('click', () => {
      removerTarefa(index);
    });

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });

  countSpan.textContent = tarefas.length;
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  renderTarefas();
}

// Tratamento do submit
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const valor = input.value;
  const resultado = validarTarefa(valor);

  if (!resultado.ok) {
    feedback.textContent = resultado.message;
    feedback.classList.remove('hidden');
    input.classList.add('input-error');
    return;
  }

  // Limpar feedback
  feedback.textContent = '';
  feedback.classList.add('hidden');

  // Adicionar tarefa ao array e re-render
  tarefas.push(valor.trim());
  renderTarefas();

  // Limpar input e focar
  input.value = '';
  input.focus();
});

// Remover feedback quando o usuário começa a digitar
input.addEventListener('input', () => {
  if (feedback.textContent) {
    const resultado = validarTarefa(input.value);
    if (resultado.ok) {
      feedback.textContent = '';
      feedback.classList.add('hidden');
    }
  }
});

// Render inicial
renderTarefas();
