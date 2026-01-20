// Database de perguntas por nível (banco expandido)
const questions = {
    fundamental1: [
        {
            question: "Quanto é 5 + 3?",
            options: ["6", "7", "8", "9"],
            correct: 2
        },
        {
            question: "Qual animal voa?",
            options: ["Cachorro", "Gato", "Pássaro", "Peixe"],
            correct: 2
        },
        {
            question: "Quantas patas tem um cachorro?",
            options: ["2", "3", "4", "5"],
            correct: 2
        },
        {
            question: "Qual é a cor do céu em um dia ensolarado?",
            options: ["Verde", "Azul", "Vermelho", "Amarelo"],
            correct: 1
        },
        {
            question: "Quanto é 10 - 4?",
            options: ["5", "6", "7", "8"],
            correct: 1
        },
        {
            question: "Qual destes é uma fruta?",
            options: ["Cenoura", "Alface", "Maçã", "Batata"],
            correct: 2
        },
        {
            question: "Quantos dedos temos em uma mão?",
            options: ["3", "4", "5", "6"],
            correct: 2
        },
        {
            question: "Qual é o primeiro dia da semana?",
            options: ["Segunda-feira", "Domingo", "Terça-feira", "Sábado"],
            correct: 1
        },
        {
            question: "Quanto é 2 x 3?",
            options: ["4", "5", "6", "7"],
            correct: 2
        },
        {
            question: "O que as plantas precisam para crescer?",
            options: ["Apenas ar", "Água e luz do sol", "Apenas terra", "Apenas vento"],
            correct: 1
        },
        {
            question: "Quanto é 7 + 5?",
            options: ["10", "11", "12", "13"],
            correct: 2
        },
        {
            question: "Qual animal late?",
            options: ["Gato", "Cachorro", "Vaca", "Pato"],
            correct: 1
        },
        {
            question: "Quantos meses tem um ano?",
            options: ["10", "11", "12", "13"],
            correct: 2
        },
        {
            question: "Qual é a forma do Sol?",
            options: ["Quadrado", "Triângulo", "Redondo", "Estrela"],
            correct: 2
        },
        {
            question: "Quanto é 9 - 3?",
            options: ["5", "6", "7", "8"],
            correct: 1
        },
        {
            question: "Qual destes é um vegetal?",
            options: ["Banana", "Laranja", "Brócolis", "Uva"],
            correct: 2
        },
        {
            question: "Quantas rodas tem uma bicicleta?",
            options: ["1", "2", "3", "4"],
            correct: 1
        },
        {
            question: "Qual é a cor da grama?",
            options: ["Azul", "Verde", "Vermelho", "Amarelo"],
            correct: 1
        },
        {
            question: "Quanto é 4 x 2?",
            options: ["6", "7", "8", "9"],
            correct: 2
        },
        {
            question: "Onde os peixes vivem?",
            options: ["Na árvore", "Na água", "No céu", "Na terra"],
            correct: 1
        },
        {
            question: "Quanto é 8 + 4?",
            options: ["10", "11", "12", "13"],
            correct: 2
        },
        {
            question: "Qual animal mia?",
            options: ["Cachorro", "Gato", "Porco", "Galinha"],
            correct: 1
        },
        {
            question: "Quantos lados tem um triângulo?",
            options: ["2", "3", "4", "5"],
            correct: 1
        },
        {
            question: "O que brilha no céu à noite?",
            options: ["Sol", "Nuvem", "Lua e estrelas", "Arco-íris"],
            correct: 2
        },
        {
            question: "Quanto é 15 - 7?",
            options: ["6", "7", "8", "9"],
            correct: 2
        }
    ],
    fundamental2: [
        {
            question: "Quanto é 15 x 8?",
            options: ["100", "110", "120", "130"],
            correct: 2
        },
        {
            question: "Qual é a capital do Brasil?",
            options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
            correct: 2
        },
        {
            question: "Quanto é 25% de 200?",
            options: ["25", "50", "75", "100"],
            correct: 1
        },
        {
            question: "Qual o processo em que as plantas produzem seu alimento?",
            options: ["Respiração", "Fotossíntese", "Transpiração", "Evaporação"],
            correct: 1
        },
        {
            question: "Quantos continentes existem no mundo?",
            options: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "Qual é o resultado de 144 ÷ 12?",
            options: ["10", "11", "12", "13"],
            correct: 2
        },
        {
            question: "Quem descobriu o Brasil?",
            options: ["Cristóvão Colombo", "Pedro Álvares Cabral", "Vasco da Gama", "Américo Vespúcio"],
            correct: 1
        },
        {
            question: "Qual é o menor número primo?",
            options: ["1", "2", "3", "5"],
            correct: 1
        },
        {
            question: "Quantos estados tem o Brasil?",
            options: ["24", "25", "26", "27"],
            correct: 3
        },
        {
            question: "Qual é a fórmula da água?",
            options: ["H2O", "CO2", "O2", "H2O2"],
            correct: 0
        },
        {
            question: "Quanto é 18 x 6?",
            options: ["98", "102", "108", "114"],
            correct: 2
        },
        {
            question: "Qual é o maior oceano do mundo?",
            options: ["Atlântico", "Índico", "Pacífico", "Ártico"],
            correct: 2
        },
        {
            question: "Quanto é 30% de 150?",
            options: ["35", "40", "45", "50"],
            correct: 2
        },
        {
            question: "Qual gás as plantas liberam na fotossíntese?",
            options: ["Nitrogênio", "Oxigênio", "Hidrogênio", "Carbônico"],
            correct: 1
        },
        {
            question: "Qual é o rio mais extenso do Brasil?",
            options: ["Rio São Francisco", "Rio Amazonas", "Rio Paraná", "Rio Tietê"],
            correct: 1
        },
        {
            question: "Qual é o resultado de 169 ÷ 13?",
            options: ["11", "12", "13", "14"],
            correct: 2
        },
        {
            question: "Em que ano o Brasil foi descoberto?",
            options: ["1492", "1500", "1550", "1600"],
            correct: 1
        },
        {
            question: "Qual é o próximo número primo após 7?",
            options: ["8", "9", "10", "11"],
            correct: 3
        },
        {
            question: "Qual é a língua oficial do Brasil?",
            options: ["Espanhol", "Português", "Inglês", "Francês"],
            correct: 1
        },
        {
            question: "Qual é a fórmula do gás carbônico?",
            options: ["H2O", "CO2", "O2", "N2"],
            correct: 1
        },
        {
            question: "Quanto é 12 x 12?",
            options: ["124", "134", "144", "154"],
            correct: 2
        },
        {
            question: "Qual é o menor país do mundo?",
            options: ["Mônaco", "Vaticano", "San Marino", "Liechtenstein"],
            correct: 1
        },
        {
            question: "Quanto é 40% de 250?",
            options: ["80", "90", "100", "110"],
            correct: 2
        },
        {
            question: "Qual planeta é conhecido como o planeta vermelho?",
            options: ["Vênus", "Marte", "Júpiter", "Saturno"],
            correct: 1
        },
        {
            question: "Quantos ossos tem o corpo humano adulto?",
            options: ["186", "196", "206", "216"],
            correct: 2
        }
    ],
    medio: [
        {
            question: "Qual é a derivada de x²?",
            options: ["x", "2x", "x²", "2x²"],
            correct: 1
        },
        {
            question: "Quem escreveu 'Dom Casmurro'?",
            options: ["José de Alencar", "Machado de Assis", "Jorge Amado", "Clarice Lispector"],
            correct: 1
        },
        {
            question: "Qual é a velocidade da luz no vácuo?",
            options: ["300.000 km/s", "150.000 km/s", "450.000 km/s", "600.000 km/s"],
            correct: 0
        },
        {
            question: "Qual organela celular é responsável pela respiração celular?",
            options: ["Núcleo", "Mitocôndria", "Ribossomo", "Lisossomo"],
            correct: 1
        },
        {
            question: "Qual é o valor de π (pi) aproximadamente?",
            options: ["2,14", "3,14", "4,14", "5,14"],
            correct: 1
        },
        {
            question: "Em que ano foi proclamada a República no Brasil?",
            options: ["1822", "1889", "1891", "1930"],
            correct: 1
        },
        {
            question: "Qual é a fórmula de Bhaskara?",
            options: ["x = -b ± √(b²-4ac) / 2a", "x = b ± √(b²+4ac) / 2a", "x = -b ± √(b²+4ac) / a", "x = b ± √(b²-4ac) / a"],
            correct: 0
        },
        {
            question: "Qual movimento literário surgiu no Brasil no século XX?",
            options: ["Romantismo", "Realismo", "Modernismo", "Naturalismo"],
            correct: 2
        },
        {
            question: "Qual é a Lei de Newton que relaciona força, massa e aceleração?",
            options: ["Primeira Lei", "Segunda Lei", "Terceira Lei", "Lei da Gravitação"],
            correct: 1
        },
        {
            question: "Quantos elétrons tem um átomo de Carbono?",
            options: ["4", "6", "8", "12"],
            correct: 1
        },
        {
            question: "Qual é a integral de 2x?",
            options: ["x²", "x² + C", "2x²", "2x² + C"],
            correct: 1
        },
        {
            question: "Quem pintou 'A Última Ceia'?",
            options: ["Michelangelo", "Leonardo da Vinci", "Rafael", "Donatello"],
            correct: 1
        },
        {
            question: "Qual é a constante de Planck (aproximadamente)?",
            options: ["6,63 × 10⁻³⁴ J·s", "3 × 10⁸ m/s", "9,8 m/s²", "1,6 × 10⁻¹⁹ C"],
            correct: 0
        },
        {
            question: "Em qual organela ocorre a fotossíntese?",
            options: ["Mitocôndria", "Cloroplasto", "Núcleo", "Retículo"],
            correct: 1
        },
        {
            question: "Qual é o limite de sen(x)/x quando x tende a 0?",
            options: ["0", "1", "∞", "Não existe"],
            correct: 1
        },
        {
            question: "Em que ano ocorreu a Proclamação da Independência do Brasil?",
            options: ["1808", "1822", "1889", "1500"],
            correct: 1
        },
        {
            question: "Qual é a raiz quadrada de 169?",
            options: ["11", "12", "13", "14"],
            correct: 2
        },
        {
            question: "Quem escreveu 'Os Lusíadas'?",
            options: ["Fernando Pessoa", "Camões", "Eça de Queirós", "Saramago"],
            correct: 1
        },
        {
            question: "Qual é a Primeira Lei da Termodinâmica?",
            options: ["Lei da Entropia", "Conservação da Energia", "Zero Absoluto", "Equilíbrio Térmico"],
            correct: 1
        },
        {
            question: "Quantos prótons tem um átomo de Oxigênio?",
            options: ["6", "7", "8", "9"],
            correct: 2
        },
        {
            question: "Qual é o valor de log₁₀(100)?",
            options: ["1", "2", "10", "100"],
            correct: 1
        },
        {
            question: "Quem propôs a Teoria da Relatividade?",
            options: ["Newton", "Einstein", "Galileu", "Hawking"],
            correct: 1
        },
        {
            question: "Qual é a função do RNA mensageiro?",
            options: ["Armazenar informação genética", "Transportar aminoácidos", "Copiar e transportar informação genética", "Produzir energia"],
            correct: 2
        },
        {
            question: "Qual elemento químico tem símbolo 'Au'?",
            options: ["Prata", "Ouro", "Alumínio", "Argônio"],
            correct: 1
        },
        {
            question: "Em que século viveu Shakespeare?",
            options: ["XIV", "XV", "XVI-XVII", "XVIII"],
            correct: 2
        }
    ]
};

// Variáveis globais
let currentUser = null;
let currentLevel = null;
let currentQuestionIndex = 0;
let score = 0;
let currentQuestions = [];

// Elementos do DOM
const loginScreen = document.getElementById('loginScreen');
const levelScreen = document.getElementById('levelScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');

const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const welcomeMsg = document.getElementById('welcomeMsg');
const userNameQuiz = document.getElementById('userNameQuiz');
const logoutBtn = document.getElementById('logoutBtn');
const backToLevels = document.getElementById('backToLevels');
const backToLevelsFromResult = document.getElementById('backToLevelsFromResult');

const levelCards = document.querySelectorAll('.level-card');
const quizTitle = document.getElementById('quizTitle');
const currentQuestionEl = document.getElementById('currentQuestion');
const totalQuestionsEl = document.getElementById('totalQuestions');
const scoreEl = document.getElementById('score');
const progressBar = document.getElementById('progressBar');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const nextBtn = document.getElementById('nextBtn');

const finalScore = document.getElementById('finalScore');
const resultMessage = document.getElementById('resultMessage');
const retryBtn = document.getElementById('retryBtn');

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
    checkLogin();
});

// Verificar se usuário está logado
function checkLogin() {
    const savedUser = localStorage.getItem('quizUser');
    if (savedUser) {
        currentUser = savedUser;
        showLevelScreen();
    } else {
        showLoginScreen();
    }
}

// Mostrar telas
function showLoginScreen() {
    hideAllScreens();
    loginScreen.classList.remove('hidden');
}

function showLevelScreen() {
    hideAllScreens();
    levelScreen.classList.remove('hidden');
    welcomeMsg.textContent = `Olá, ${currentUser}!`;
}

function showQuizScreen() {
    hideAllScreens();
    quizScreen.classList.remove('hidden');
    userNameQuiz.textContent = currentUser;
}

function showResultScreen() {
    hideAllScreens();
    resultScreen.classList.remove('hidden');
}

function hideAllScreens() {
    loginScreen.classList.add('hidden');
    levelScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
}

// Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    if (username) {
        currentUser = username;
        localStorage.setItem('quizUser', username);
        showLevelScreen();
    }
});

// Logout
logoutBtn.addEventListener('click', () => {
    if (confirm('Deseja realmente sair?')) {
        localStorage.removeItem('quizUser');
        currentUser = null;
        usernameInput.value = '';
        showLoginScreen();
    }
});

// Seleção de nível
levelCards.forEach(card => {
    card.addEventListener('click', () => {
        const level = card.dataset.level;
        startQuiz(level);
    });
});

// Iniciar quiz
function startQuiz(level) {
    currentLevel = level;
    currentQuestionIndex = 0;
    score = 0;
    
    // Copiar todas as perguntas do nível
    const allQuestions = [...questions[level]];
    
    // Embaralhar todas as perguntas
    allQuestions.sort(() => Math.random() - 0.5);
    
    // Selecionar apenas 10 perguntas aleatórias
    currentQuestions = allQuestions.slice(0, 10);
    
    // Configurar títulos
    const titles = {
        fundamental1: '📚 Ensino Fundamental I',
        fundamental2: '📖 Ensino Fundamental II',
        medio: '🎯 Ensino Médio'
    };
    
    quizTitle.textContent = titles[level];
    totalQuestionsEl.textContent = currentQuestions.length;
    scoreEl.textContent = score;
    
    showQuizScreen();
    loadQuestion();
}

// Carregar pergunta
function loadQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        showResults();
        return;
    }
    
    const question = currentQuestions[currentQuestionIndex];
    
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    questionText.textContent = question.question;
    
    // Atualizar barra de progresso
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressBar.style.width = progress + '%';
    
    // Limpar opções anteriores
    optionsContainer.innerHTML = '';
    
    // Criar opções
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        optionDiv.textContent = option;
        optionDiv.dataset.index = index;
        
        optionDiv.addEventListener('click', () => selectOption(optionDiv, index, question.correct));
        
        optionsContainer.appendChild(optionDiv);
    });
    
    nextBtn.style.display = 'none';
}

// Selecionar opção
function selectOption(selectedDiv, selectedIndex, correctIndex) {
    const allOptions = document.querySelectorAll('.option');
    
    // Desabilitar todas as opções
    allOptions.forEach(opt => {
        opt.classList.add('disabled');
        opt.style.pointerEvents = 'none';
    });
    
    // Marcar resposta correta e incorreta
    if (selectedIndex === correctIndex) {
        selectedDiv.classList.add('correct');
        score += 10;
        scoreEl.textContent = score;
    } else {
        selectedDiv.classList.add('incorrect');
        allOptions[correctIndex].classList.add('correct');
    }
    
    // Mostrar botão próxima
    nextBtn.style.display = 'block';
}

// Próxima pergunta
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    loadQuestion();
});

// Mostrar resultados
function showResults() {
    const totalQuestions = currentQuestions.length;
    const maxScore = totalQuestions * 10;
    const percentage = (score / maxScore) * 100;
    
    finalScore.textContent = `${score} / ${maxScore}`;
    
    let message = '';
    if (percentage >= 90) {
        message = '🏆 Excelente! Você é um gênio!';
    } else if (percentage >= 70) {
        message = '🌟 Muito bom! Continue assim!';
    } else if (percentage >= 50) {
        message = '👍 Bom trabalho! Pode melhorar!';
    } else {
        message = '💪 Não desista! Tente novamente!';
    }
    
    resultMessage.textContent = message;
    showResultScreen();
}

// Tentar novamente
retryBtn.addEventListener('click', () => {
    startQuiz(currentLevel);
});

// Voltar aos níveis
backToLevels.addEventListener('click', () => {
    showLevelScreen();
});

backToLevelsFromResult.addEventListener('click', () => {
    showLevelScreen();
});
