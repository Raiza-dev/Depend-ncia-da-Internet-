// JS base para Saúde Digital

// Login
function loginUser(){
 const name = document.getElementById('username').value.trim();
 const type = document.getElementById('userType').value;

 if(!name || !type){
   alert("Preencha seu nome e escolha o perfil");
   return;
 }

 // Salvar usuário
 localStorage.setItem('userName', name);
 localStorage.setItem('userType', type);

 // Ocultar tela de login e ir para Home
 document.getElementById('login').classList.remove('active');
 showPage('home');

 alert(`Bem-vindo(a), ${name}!`);
}

// Permissão para criar eventos
function controlarPermissaoEventos(){
 const type = localStorage.getItem('userType');
 const formEvento = document.getElementById('formEvento');

 if(formEvento && type !== 'instituicao'){
   formEvento.style.display = 'none';
 }
}

// Rodar controle ao abrir o site
window.onload = controlarPermissaoEventos;



function showPage(id){
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
 document.getElementById(id).classList.add('active');
}

const eventos = JSON.parse(localStorage.getItem('eventos')||"[]");
const lista=document.getElementById('listaEventos');

function renderEventos(){
 lista.innerHTML="";
 eventos.forEach((ev,i)=>{
  const li=document.createElement('li');
  li.innerHTML=`${ev.nome} - ${ev.data} - ${ev.local} <button data-confirm onclick="confirmar(${i})">Confirmar</button>`;
  lista.appendChild(li);
 });
}
renderEventos();

// criar evento
const form=document.getElementById('formEvento');
form.onsubmit=e=>{
 e.preventDefault();
 eventos.push({nome:eventoNome.value, data:eventoData.value, local:eventoLocal.value});
 localStorage.setItem('eventos',JSON.stringify(eventos));
 renderEventos();
 form.reset();
};

// confirmar
function confirmar(i){
 alert("Presença confirmada no evento: "+eventos[i].nome);
}

// avaliação digital
function calcularUso(){
 const h=+horas.value, r=+redes.value;
 const pct = ((r/h)*100).toFixed(0);
 resultado.textContent = `Você passa ${pct}% do seu tempo online em redes sociais.`;
}
    


                                                                                                                        