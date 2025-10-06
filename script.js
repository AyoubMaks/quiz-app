// Quiz Questions Database
const quizQuestions = [
    // Personnalités Célèbres
    {
        question: "Qui a peint la célèbre œuvre 'La Nuit étoilée' ?",
        answers: [
            "Pablo Picasso",
            "Vincent van Gogh",
            "Léonard de Vinci",
            "Claude Monet"
        ],
        correct: 1,
        category: "Personnalités Célèbres"
    },
    {
        question: "Quel célèbre scientifique a développé la théorie de la relativité ?",
        answers: [
            "Isaac Newton",
            "Galilée",
            "Albert Einstein",
            "Stephen Hawking"
        ],
        correct: 2,
        category: "Personnalités Célèbres"
    },
    
    // Culture Générale
    {
        question: "Quelle est la langue la plus parlée au monde par le nombre de locuteurs natifs ?",
        answers: [
            "Anglais",
            "Espagnol",
            "Chinois Mandarin",
            "Hindi"
        ],
        correct: 2,
        category: "Culture Générale"
    },
    {
        question: "Quel instrument a 88 touches ?",
        answers: [
            "Orgue",
            "Piano",
            "Clavecin",
            "Accordéon"
        ],
        correct: 1,
        category: "Culture Générale"
    },
    
    // Sports
    {
        question: "Combien de joueurs sont sur le terrain dans une équipe de basketball ?",
        answers: [
            "4",
            "5",
            "6",
            "7"
        ],
        correct: 1,
        category: "Sports"
    },
    {
        question: "Dans quel sport effectue-t-on un slam dunk ?",
        answers: [
            "Volley-ball",
            "Tennis",
            "Basket-ball",
            "Baseball"
        ],
        correct: 2,
        category: "Sports"
    },
    
    // Histoire
    {
        question: "En quelle année s'est terminée la Seconde Guerre mondiale ?",
        answers: [
            "1944",
            "1945",
            "1946",
            "1947"
        ],
        correct: 1,
        category: "Histoire"
    },
    {
        question: "Qui a été la première personne à marcher sur la lune ?",
        answers: [
            "Buzz Aldrin",
            "Neil Armstrong",
            "John Glenn",
            "Alan Shepard"
        ],
        correct: 1,
        category: "Histoire"
    },
    
    // Types de Voitures
    {
        question: "Quel constructeur automobile produit le modèle 'Mustang' ?",
        answers: [
            "Chevrolet",
            "Ford",
            "Dodge",
            "Toyota"
        ],
        correct: 1,
        category: "Voitures"
    },
    {
        question: "Que signifie 'SUV' ?",
        answers: [
            "Super Utility Vehicle",
            "Sport Utility Vehicle",
            "Standard Urban Vehicle",
            "Special Use Vehicle"
        ],
        correct: 1,
        category: "Voitures"
    },
    
    // Informations Générales
    {
        question: "Quelle est la plus grande planète de notre système solaire ?",
        answers: [
            "Saturne",
            "Neptune",
            "Jupiter",
            "Terre"
        ],
        correct: 2,
        category: "Informations Générales"
    },
    {
        question: "Combien y a-t-il de continents ?",
        answers: [
            "5",
            "6",
            "7",
            "8"
        ],
        correct: 2,
        category: "Informations Générales"
    },
    
    // Capitales de Pays
    {
        question: "Quelle est la capitale de l'Australie ?",
        answers: [
            "Sydney",
            "Melbourne",
            "Canberra",
            "Perth"
        ],
        correct: 2,
        category: "Géographie"
    },
    {
        question: "Quelle est la capitale du Japon ?",
        answers: [
            "Osaka",
            "Tokyo",
            "Kyoto",
            "Hiroshima"
        ],
        correct: 1,
        category: "Géographie"
    },
    {
        question: "Quelle est la capitale du Brésil ?",
        answers: [
            "São Paulo",
            "Rio de Janeiro",
            "Brasília",
            "Salvador"
        ],
        correct: 2,
        category: "Géographie"
    },
    
    // Questions Supplémentaires pour la Variété
    {
        question: "Quel est le plus grand océan ?",
        answers: [
            "Océan Atlantique",
            "Océan Indien",
            "Océan Arctique",
            "Océan Pacifique"
        ],
        correct: 3,
        category: "Informations Générales"
    },
    {
        question: "Qui a écrit le roman '1984' ?",
        answers: [
            "Aldous Huxley",
            "George Orwell",
            "Ray Bradbury",
            "H.G. Wells"
        ],
        correct: 1,
        category: "Culture Générale"
    },
    {
        question: "Quel pays a organisé les Jeux olympiques d'été de 2016 ?",
        answers: [
            "Chine",
            "Royaume-Uni",
            "Brésil",
            "Russie"
        ],
        correct: 2,
        category: "Sports"
    },
    {
        question: "Quelle est la capitale du Canada ?",
        answers: [
            "Toronto",
            "Vancouver",
            "Montréal",
            "Ottawa"
        ],
        correct: 3,
        category: "Géographie"
    },
    {
        question: "Quelle marque de voiture de luxe a un logo de cheval cabré ?",
        answers: [
            "Lamborghini",
            "Ferrari",
            "Porsche",
            "Maserati"
        ],
        correct: 1,
        category: "Voitures"
    }
];

// Quiz State Management
class QuizApp {
    constructor() {
        this.questions = [...quizQuestions];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedAnswer = null;
        this.userAnswers = [];
        this.isAnswered = false;
        
        // DOM Elements
        this.startScreen = document.getElementById('startScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.resultsScreen = document.getElementById('resultsScreen');
        this.startBtn = document.getElementById('startBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.restartBtn = document.getElementById('restartBtn');
        this.shareBtn = document.getElementById('shareBtn');
        
        // Quiz Elements
        this.progressFill = document.getElementById('progressFill');
        this.currentQuestionSpan = document.getElementById('currentQuestion');
        this.totalQuestionsSpan = document.getElementById('totalQuestions');
        this.questionNumber = document.getElementById('questionNumber');
        this.questionText = document.getElementById('questionText');
        this.answersContainer = document.getElementById('answersContainer');
        this.currentScoreSpan = document.getElementById('currentScore');
        
        // Results Elements
        this.finalScore = document.getElementById('finalScore');
        this.resultsTotalQuestionsSpan = document.getElementById('resultsTotalQuestions');
        this.resultsTitle = document.getElementById('resultsTitle');
        this.resultsMessage = document.getElementById('resultsMessage');
        this.correctAnswers = document.getElementById('correctAnswers');
        this.wrongAnswers = document.getElementById('wrongAnswers');
        this.percentage = document.getElementById('percentage');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateTotalQuestions();
        this.shuffleQuestions();
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
        this.shareBtn.addEventListener('click', () => this.shareScore());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.quizScreen.classList.contains('active')) {
                if (e.key >= '1' && e.key <= '4') {
                    const answerIndex = parseInt(e.key) - 1;
                    this.selectAnswer(answerIndex);
                } else if (e.key === 'Enter' && !this.nextBtn.disabled) {
                    this.nextQuestion();
                }
            }
        });
    }
    
    shuffleQuestions() {
        // Shuffle questions for variety
        for (let i = this.questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
        }
    }
    
    updateTotalQuestions() {
        if (this.totalQuestionsSpan) {
            this.totalQuestionsSpan.textContent = this.questions.length;
        }
        if (this.resultsTotalQuestionsSpan) {
            this.resultsTotalQuestionsSpan.textContent = this.questions.length;
        }
    }
    
    startQuiz() {
        this.showScreen('quiz');
        this.displayQuestion();
        this.updateProgress();
        this.addAnimation(this.quizScreen, 'fade-in');
    }
    
    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        
        // Update question info
        this.questionNumber.textContent = this.currentQuestionIndex + 1;
        if (this.currentQuestionSpan) {
            this.currentQuestionSpan.textContent = this.currentQuestionIndex + 1;
        }
        this.questionText.innerHTML = `
            <span class="question-category">${question.category}</span>
            ${question.question}
        `;
        
        // Clear previous answers
        this.answersContainer.innerHTML = '';
        
        // Create answer options
        question.answers.forEach((answer, index) => {
            const answerElement = this.createAnswerElement(answer, index);
            this.answersContainer.appendChild(answerElement);
        });
        
        // Reset state
        this.selectedAnswer = null;
        this.isAnswered = false;
        this.nextBtn.disabled = true;
        
        // Add animation
        this.addAnimation(this.answersContainer, 'slide-in');
    }
    
    createAnswerElement(answer, index) {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';
        answerDiv.setAttribute('data-index', index);
        
        const answerLetter = document.createElement('div');
        answerLetter.className = 'answer-letter';
        answerLetter.textContent = String.fromCharCode(65 + index); // A, B, C, D
        
        const answerText = document.createElement('div');
        answerText.className = 'answer-text';
        answerText.textContent = answer;
        
        answerDiv.appendChild(answerLetter);
        answerDiv.appendChild(answerText);
        
        answerDiv.addEventListener('click', () => this.selectAnswer(index));
        
        return answerDiv;
    }
    
    selectAnswer(index) {
        if (this.isAnswered) return;
        
        // Remove previous selection
        const previousSelected = this.answersContainer.querySelector('.selected');
        if (previousSelected) {
            previousSelected.classList.remove('selected');
        }
        
        // Select new answer
        const answerElements = this.answersContainer.querySelectorAll('.answer-option');
        answerElements[index].classList.add('selected');
        
        this.selectedAnswer = index;
        this.nextBtn.disabled = false;
        
        // Add click animation
        this.addAnimation(answerElements[index], 'pulse');
    }
    
    nextQuestion() {
        if (this.selectedAnswer === null) return;
        
        this.checkAnswer();
        
        setTimeout(() => {
            this.currentQuestionIndex++;
            
            if (this.currentQuestionIndex < this.questions.length) {
                this.displayQuestion();
                this.updateProgress();
            } else {
                this.showResults();
            }
        }, 1500);
    }
    
    checkAnswer() {
        const question = this.questions[this.currentQuestionIndex];
        const answerElements = this.answersContainer.querySelectorAll('.answer-option');
        const isCorrect = this.selectedAnswer === question.correct;
        
        // Store user answer
        this.userAnswers.push({
            questionIndex: this.currentQuestionIndex,
            selectedAnswer: this.selectedAnswer,
            correctAnswer: question.correct,
            isCorrect: isCorrect
        });
        
        // Update score
        if (isCorrect) {
            this.score++;
            this.updateCurrentScore();
        }
        
        // Show correct/incorrect answers
        answerElements.forEach((element, index) => {
            element.classList.add('disabled');
            
            if (index === question.correct) {
                element.classList.add('correct');
            } else if (index === this.selectedAnswer && !isCorrect) {
                element.classList.add('wrong');
            }
        });
        
        this.isAnswered = true;
        
        // Update button text
        if (this.currentQuestionIndex === this.questions.length - 1) {
            this.nextBtn.innerHTML = '<i class="fas fa-flag-checkered"></i> Voir les Résultats';
        }
        
        // Show feedback animation
        this.showAnswerFeedback(isCorrect);
    }
    
    showAnswerFeedback(isCorrect) {
        const feedbackElement = document.createElement('div');
        feedbackElement.className = `message ${isCorrect ? 'success' : 'error'}`;
        feedbackElement.textContent = isCorrect ? 'Correct ! Bien joué !' : 'Incorrect. Bonne chance la prochaine fois !';
        
        this.answersContainer.appendChild(feedbackElement);
        this.addAnimation(feedbackElement, 'fade-in');
        
        setTimeout(() => {
            feedbackElement.remove();
        }, 1200);
    }
    
    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
    }
    
    updateCurrentScore() {
        this.currentScoreSpan.textContent = this.score;
        this.addAnimation(this.currentScoreSpan, 'pulse');
    }
    
    showResults() {
        this.showScreen('results');
        this.calculateResults();
        this.displayResults();
        this.addAnimation(this.resultsScreen, 'fade-in');
    }
    
    calculateResults() {
        const totalQuestions = this.questions.length;
        const correctCount = this.score;
        const wrongCount = totalQuestions - correctCount;
        const percentageScore = Math.round((correctCount / totalQuestions) * 100);
        
        // Update results
        this.finalScore.textContent = correctCount;
        this.correctAnswers.textContent = correctCount;
        this.wrongAnswers.textContent = wrongCount;
        this.percentage.textContent = `${percentageScore}%`;
        
        // Set results message based on score
        let title, message;
        if (percentageScore >= 90) {
            title = "Exceptionnel ! 🏆";
            message = "Vous êtes un maître du quiz ! Performance parfaite !";
        } else if (percentageScore >= 80) {
            title = "Excellent ! 🌟";
            message = "Excellent travail ! Vous maîtrisez vraiment vos sujets !";
        } else if (percentageScore >= 70) {
            title = "Bien Joué ! 👍";
            message = "Bon travail ! Vous êtes sur la bonne voie !";
        } else if (percentageScore >= 60) {
            title = "Pas Mal ! 📚";
            message = "Effort correct ! Continuez à étudier et vous vous améliorerez !";
        } else {
            title = "Continuez ! 💪";
            message = "N'abandonnez pas ! C'est en forgeant qu'on devient forgeron !";
        }
        
        this.resultsTitle.textContent = title;
        this.resultsMessage.textContent = message;
    }
    
    displayResults() {
        // Animate score circle
        setTimeout(() => {
            this.addAnimation(document.querySelector('.score-circle'), 'scaleIn');
        }, 300);
        
        // Animate stats
        setTimeout(() => {
            const statItems = document.querySelectorAll('.stat-item');
            statItems.forEach((item, index) => {
                setTimeout(() => {
                    this.addAnimation(item, 'fade-in');
                }, index * 200);
            });
        }, 600);
    }
    
    restartQuiz() {
        // Reset quiz state
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedAnswer = null;
        this.userAnswers = [];
        this.isAnswered = false;
        
        // Reset UI
        this.currentScoreSpan.textContent = '0';
        this.nextBtn.innerHTML = 'Question Suivante <i class="fas fa-arrow-right"></i>';
        this.nextBtn.disabled = true;
        
        // Shuffle questions again
        this.shuffleQuestions();
        
        // Show start screen
        this.showScreen('start');
        this.addAnimation(this.startScreen, 'fade-in');
    }
    
    shareScore() {
        const totalQuestions = this.questions.length;
        const percentage = Math.round((this.score / totalQuestions) * 100);
        const shareText = `Je viens de marquer ${this.score}/${totalQuestions} (${percentage}%) au Quiz de Culture Générale ! 🌍🧠 Sujets inclus : Personnalités Célèbres, Culture, Sports, Histoire, Voitures et Géographie. Pouvez-vous battre mon score ?`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Résultats du Quiz de Culture Générale',
                text: shareText,
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                this.showTemporaryMessage('Score copié dans le presse-papiers !');
            }).catch(() => {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = shareText;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                this.showTemporaryMessage('Score copié dans le presse-papiers !');
            });
        }
    }
    
    showTemporaryMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.className = 'message success';
        messageElement.textContent = message;
        messageElement.style.position = 'fixed';
        messageElement.style.top = '20px';
        messageElement.style.left = '50%';
        messageElement.style.transform = 'translateX(-50%)';
        messageElement.style.zIndex = '9999';
        
        document.body.appendChild(messageElement);
        this.addAnimation(messageElement, 'fade-in');
        
        setTimeout(() => {
            messageElement.remove();
        }, 3000);
    }
    
    showScreen(screenName) {
        // Hide all screens
        this.startScreen.classList.remove('active');
        this.quizScreen.classList.remove('active');
        this.resultsScreen.classList.remove('active');
        
        this.startScreen.style.display = 'none';
        this.quizScreen.style.display = 'none';
        this.resultsScreen.style.display = 'none';
        
        // Show selected screen
        switch (screenName) {
            case 'start':
                this.startScreen.style.display = 'block';
                this.startScreen.classList.add('active');
                break;
            case 'quiz':
                this.quizScreen.style.display = 'block';
                this.quizScreen.classList.add('active');
                break;
            case 'results':
                this.resultsScreen.style.display = 'block';
                this.resultsScreen.classList.add('active');
                break;
        }
    }
    
    addAnimation(element, animationClass) {
        element.classList.remove(animationClass);
        void element.offsetWidth; // Trigger reflow
        element.classList.add(animationClass);
        
        // Remove animation class after animation completes
        setTimeout(() => {
            element.classList.remove(animationClass);
        }, 500);
    }
}

// Initialize Quiz App
document.addEventListener('DOMContentLoaded', () => {
    const quiz = new QuizApp();
    
    // Add some fun console messages
    console.log('🌍 Quiz de Culture Générale chargé avec succès !');
    console.log('💡 Astuce : Vous pouvez utiliser les raccourcis clavier !');
    console.log('   - Appuyez sur 1-4 pour sélectionner les réponses');
    console.log('   - Appuyez sur Entrée pour passer à la question suivante');
    console.log('📚 Sujets : Personnalités Célèbres, Culture, Sports, Histoire, Voitures, Géographie');
    
    // Add loading animation
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(element => {
        setTimeout(() => {
            element.style.display = 'none';
        }, 1000);
    });
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Application quiz chargée en ${Math.round(loadTime)}ms`);
});

// Add some Easter eggs
const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.keyCode === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            console.log('🎉 Code Konami activé ! Vous avez trouvé l\'œuf de Pâques !');
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 3000);
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});