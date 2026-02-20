const tarefas=[];const $=s=>document.querySelector(s);
const form=$('#task-form'),input=$('#task-input'),list=$('#task-list'),fb=$('#feedback'),count=$('#count');
function validarTarefa(t){if(!t||t.trim()==='')return {ok:false,msg:'A tarefa não pode ficar vazia.'};return {ok:true}}
function renderTarefas(){list.innerHTML=tarefas.map((t,i)=>`<li><span>${t}</span><button data-i="${i}">Remover</button></li>`).join('');count.textContent=tarefas.length}
form.addEventListener('submit',e=>{e.preventDefault();const v=input.value;const r=validarTarefa(v);if(!r.ok){fb.textContent=r.msg;return}fb.textContent='';tarefas.push(v.trim());renderTarefas();input.value='';input.focus()})
list.addEventListener('click',e=>{if(e.target.tagName==='BUTTON'){tarefas.splice(+e.target.dataset.i,1);renderTarefas()}})
input.addEventListener('input',()=>{if(fb.textContent)fb.textContent=''});
renderTarefas();