// Lista de perguntas
var questions = [
    {
        question: "O que é um data center",
        options: ["Um data center é um aplicativo instalado no celular que serve para otimizar o desempenho da bateria usando inteligência artificial.", "Um data center é um tipo de banco subterrâneo usado para armazenar cofres digitais de criptomoedas físicos.", "Um data center é uma instalação física que abriga servidores, sistemas de armazenamento e infraestrutura de rede para processar, armazenar e distribuir dados.", "Um data center é um centro de pesquisa climática usado exclusivamente para estudar a formação de nuvens e controlar padrões meteorológicos."],
        correct: 2
    },
    {
        question: "Para que serve um servidor?",
        options: ["Um servidor serve para aumentar automaticamente a velocidade da internet dos usuários conectados a ele.", "Um servidor serve para converter sinais elétricos em ondas sonoras para amplificar o volume de dispositivos.", "Um servidor serve para fornecer serviços, dados ou recursos a outros computadores em uma rede, como hospedar sites, armazenar arquivos e executar aplicações.", "Um servidor serve para armazenar perfumes digitais usados em aplicativos de realidade aumentada."],
        correct: 2
    },
    {
        question: "Qual é a ordem?(Do maior para o menor)",
        options: ["Big Data, Servidor, Data Center", "Servidor, Data Center, Big Data", "Data Center, Big Data, Servidor", "Data Center, Servidor, Big Data"],
        correct: 3
    },
    {
        question: "Quais são os malefícios do Data Center?",
        options: ["Data centers podem causar interferência magnética suficiente para desmagnetizar cartões de crédito de pessoas que moram perto.", "Data centers de porte médio podem consumir até 110 milhões de galões de água por ano para refrigeração, o equivalente ao consumo anual de cerca de 1.000 casas.", "Data centers aquecem o solo ao redor a ponto de alterar a temperatura do subsolo e afetar raízes de plantas.", "Data centers emitem ondas sonoras de alta frequência capazes de atrapalhar sinais de Wi-Fi doméstico em bairros próximos."],
        correct: 1
    },
    {
        question: "É correto afirmar que:Fazer perguntas para IA pode consumir água o suficiente para abastecer cidades brasileiras",
        options: ["Verdadeiro", "Falso"],
        correct: 0
    },
    {
        question: "Utilizando a evaporação da água para remover calor, quanto % da água evapora?",
        options: ["20%", "80%", "60%", "40%"],
        correct: 1
    },
    {
        question: "Quantos litros de água pode gastar com 20 a 50 perguntas para o chat GPT?",
        options: ["200 Milhões", "100 Milhões", "50 Milhões", "25 Milhões"],
        correct: 0
    },
    {
        question: "Sem resfriamento a que temperatura pode chegar um data center?",
        options: ["35C", "67C", "100C", "50C"],
        correct: 3
    },
    {
        question: "Qual o principal modelo de resfriamento usado pelos Data Centers?",
        options: ["Absorção", "Evaporativo", "Expansão de gás", "Convectivo"],
        correct: 1
    },
    {
        question: "O treinamento da IA consome água?",
        options: ["Verdadeiro", "Falso"],
        correct: 0
    }
];

// Variáveis de controle
var currentQuestion = 0;
var score = 0;
var answered = false;

// Pegando elementos do HTML 
var questionEl = document.getElementById('perguntinhas');
var optionsEl = document.getElementById('opcoes');
var nextBtn = document.getElementById('mantD');
var questionCounter = document.getElementById('perguntasC');
var scoreDisplay = document.getElementById('pontosD');
var progressBar = document.getElementById('progressoBar');
var quizScreen = document.getElementById('quizM');
var resultScreen = document.getElementById('resultadoss');
var finalScore = document.getElementById('finalll');
var percentage = document.getElementById('percentual');
var restartBtn = document.getElementById('restartA');

// Carrega a pergunta atual
function loadQuestion() {
    var current = questions[currentQuestion];

    // Texto da pergunta
    questionEl.textContent = current.question;

    // Contador (Pergunta)
    questionCounter.textContent = 'Pergunta ' + (currentQuestion + 1) + ' de ' + questions.length;

    // Barra de progresso
    progressBar.style.width = ((currentQuestion + 1) / questions.length * 100) + '%';

    // Limpa opções anteriores
    optionsEl.innerHTML = '';

    // Cria cada opção
    current.options.forEach(function (option, index) {
        var optionDiv = document.createElement('div');
        optionDiv.className = 'opcao';
        optionDiv.innerHTML = '<span>' + option + '</span><span class="icon"></span>';

        optionDiv.onclick = function () {
            selectAnswer(index, optionDiv);
        };

        optionsEl.appendChild(optionDiv);
    });

    answered = false;
    nextBtn.classList.remove('show'); // Esconde botão "Próxima"
}

// Quando o usuário clica numa resposta
function selectAnswer(index, optionElement) {
    if (answered) return; // Evita clicar duas vezes

    answered = true;
    var current = questions[currentQuestion];
    var allOptions = document.querySelectorAll('.opcao');

    // Desabilita todas
    allOptions.forEach(function (opt) {
        opt.classList.add('disabled');
    });

    // Acertou
    if (index === current.correct) {
        optionElement.classList.add('correta');
        optionElement.querySelector('.icon').textContent = '✓';
        score++;
        scoreDisplay.textContent = 'Pontuação: ' + score;

    } else {
        // Errou
        optionElement.classList.add('incorreta');
        optionElement.querySelector('.icon').textContent = '✗';

        // Marca a certa
        allOptions[current.correct].classList.add('correta');
        allOptions[current.correct].querySelector('.icon').textContent = '✓';
    }

    nextBtn.classList.add('show'); // Mostra botão “Próxima”
}

// Vai para a próxima pergunta
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Tela final
function showResults() {
    quizScreen.classList.add('hide');
    resultScreen.classList.add('show');

    finalScore.textContent = score + '/' + questions.length;

    var percent = (score / questions.length) * 100;
    percentage.textContent = 'Você acertou ' + percent.toFixed(0) + '% das perguntas!';
}

// Reinicia o jogo
function restartGame() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    scoreDisplay.textContent = 'Pontuação: 0';

    quizScreen.classList.remove('hide');
    resultScreen.classList.remove('show');

    loadQuestion();
}

// Eventos
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartGame);

// Inicializa o quiz
loadQuestion();

