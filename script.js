const nameInput = document.getElementById('nome');
const btnInput  = document.querySelector('.btn--search');
const card      = document.querySelector('.card');
const fillCamp  = document.getElementById('fill');
const NaName    = document.getElementById('NaName');
const dataInput = document.querySelector('.data');
const dataName  = document.getElementById('nameData');
const ageData   = document.getElementById('ageData');

// lista de nomes válidos e suas idades
const POLITICOS = {
  'fred linhares': { nome: 'Fred Linhares', idade: 45 }
};

btnInput.addEventListener('click', function () {
  const nameTyped = nameInput.value.trim().toLowerCase();

  // 1️⃣ Campo vazio
  if (!nameTyped) {
    fillCamp.classList.remove('hidden'); // mostra "Preencha"
    NaName.classList.add('hidden');      // esconde "não encontrado"
    dataInput.classList.add('hidden');   // esconde área de dados
    return;
  }

  // 2️⃣ Nome válido
  if (POLITICOS[nameTyped]) {
    card.style.height = '500px'; 
    fillCamp.classList.add('hidden');
    NaName.classList.add('hidden');
    dataInput.classList.remove('hidden'); // mostra área
    dataName.textContent = POLITICOS[nameTyped].nome;
    ageData.textContent  = POLITICOS[nameTyped].idade + ' anos';
    return;
  }

  // 3️⃣ Nome inválido
  NaName.classList.remove('hidden'); // mostra "não encontrado"
  fillCamp.classList.add('hidden');  // esconde "Preencha"
  dataInput.classList.add('hidden'); // esconde área de dados
});
