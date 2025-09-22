// script.js

// Question bank with at least 25 questions
const questions = [
    // Blockchain Basics (Easy)
    {
        question: "What is a blockchain?",
        options: ["A decentralized ledger", "A centralized database", "A cloud storage service", "A social media platform"],
        correct: 0,
        explanation: "A blockchain is a distributed database or ledger shared among a computer network's nodes, ensuring transparency and security.",
        link: "https://en.wikipedia.org/wiki/Blockchain",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "What is staking in blockchain?",
        options: ["Locking assets to support network operations", "Trading cryptocurrencies", "Mining new blocks", "Lending money"],
        correct: 0,
        explanation: "Staking involves locking up cryptocurrency to support the security and operations of a blockchain network, often earning rewards.",
        link: "https://en.wikipedia.org/wiki/Proof_of_stake",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "True or False: Proof of Stake is more energy-efficient than Proof of Work.",
        options: ["True", "False"],
        correct: 0,
        explanation: "Proof of Stake requires less energy as it selects validators based on staked amounts rather than computational power.",
        link: "https://en.wikipedia.org/wiki/Proof_of_stake",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "What is a smart contract?",
        options: ["Self-executing code on the blockchain", "A legal document", "An AI assistant", "A type of virus"],
        correct: 0,
        explanation: "Smart contracts are programs that run automatically when predetermined conditions are met.",
        link: "https://en.wikipedia.org/wiki/Smart_contract",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "What does decentralization mean in blockchain?",
        options: ["No single point of control", "Central authority management", "Government oversight", "Bank-exclusive access"],
        correct: 0,
        explanation: "Decentralization distributes control across a network, reducing single points of failure.",
        link: "https://en.wikipedia.org/wiki/Decentralization",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "What is a crypto wallet?",
        options: ["A tool to store private keys", "A physical money holder", "A bank account", "A credit card"],
        correct: 0,
        explanation: "A crypto wallet manages private keys for accessing and transacting with cryptocurrencies.",
        link: "https://en.wikipedia.org/wiki/Cryptocurrency_wallet",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "What is a block in blockchain?",
        options: ["A group of transactions", "A single transaction", "A user profile", "An advertisement"],
        correct: 0,
        explanation: "A block is a collection of transactions bundled together and added to the chain.",
        link: "https://en.wikipedia.org/wiki/Blockchain",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "What is consensus in blockchain?",
        options: ["Mechanism for network agreement", "A disagreement protocol", "Voting only", "A lottery system"],
        correct: 0,
        explanation: "Consensus ensures all nodes agree on the state of the ledger.",
        link: "https://en.wikipedia.org/wiki/Consensus_(computer_science)",
        category: "blockchain_basics",
        difficulty: "easy"
    },
    {
        question: "What is Ethereum?",
        options: ["A blockchain platform for smart contracts", "A cryptocurrency only", "A digital wallet", "An exchange"],
        correct: 0,
        explanation: "Ethereum is a decentralized platform that enables smart contracts and dApps.",
        link: "https://ethereum.org/",
        category: "blockchain_basics",
        difficulty: "easy"
    },

    // Restaking Concepts (Medium)
    {
        question: "What is restaking?",
        options: ["Reusing staked assets for multiple networks", "Unstaking assets", "Staking new assets", "Borrowing against stakes"],
        correct: 0,
        explanation: "Restaking allows staked assets to provide security to additional networks beyond the primary one.",
        link: "https://docs.symbiotic.fi/intro/stake/",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "What is shared security in restaking?",
        options: ["Security bootstrapped from restaked assets", "Individual network security", "No security model", "Centralized security"],
        correct: 0,
        explanation: "Shared security uses restaked collateral to secure multiple decentralized networks efficiently.",
        link: "https://docs.symbiotic.fi/",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "What is a key benefit of restaking?",
        options: ["Capital efficiency", "Reduced rewards", "Higher energy use", "Centralization"],
        correct: 0,
        explanation: "Restaking maximizes the utility of staked capital by securing multiple protocols.",
        link: "https://docs.symbiotic.fi/intro/stake/",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "What is slashing in staking?",
        options: ["Penalty for misbehavior", "A reward mechanism", "A deposit process", "A withdrawal"],
        correct: 0,
        explanation: "Slashing reduces a validator's stake as punishment for faulty behavior.",
        link: "https://docs.symbiotic.fi/modules/counterparties/networks",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "What is APY in staking?",
        options: ["Annual Percentage Yield", "Average Price Yearly", "All Purpose Yield", "Annual Profit Yield"],
        correct: 0,
        explanation: "APY represents the annual rate of return on staked assets, including compounding.",
        link: "https://en.wikipedia.org/wiki/Annual_percentage_yield",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "What is collateral in restaking?",
        options: ["The staked asset providing security", "A loan against stakes", "An interest payment", "A transaction fee"],
        correct: 0,
        explanation: "Collateral is the token deposited into vaults to back network security.",
        link: "https://docs.symbiotic.fi/modules/vault/introduction/",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "True or False: Restaking can increase risks like cross-slashing.",
        options: ["True", "False"],
        correct: 0,
        explanation: "Restaking exposes assets to slashing risks from multiple networks.",
        link: "https://docs.symbiotic.fi/intro/stake/",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "What role do operators play in restaking?",
        options: ["Running network infrastructure", "Depositing assets", "Creating vaults", "Managing APY"],
        correct: 0,
        explanation: "Operators run nodes and validate for networks using restaked collateral.",
        link: "https://docs.symbiotic.fi/modules/counterparties/operators/",
        category: "restaking",
        difficulty: "medium"
    },
    {
        question: "What is an epoch in staking?",
        options: ["A time period for accounting and updates", "A reward distribution", "A slashing event", "A deposit limit"],
        correct: 0,
        explanation: "Epochs are fixed intervals for stake updates, slashing, and rewards.",
        link: "https://docs.symbiotic.fi/handbooks/vaults-handbook/",
        category: "restaking",
        difficulty: "medium"
    },

    // Symbiotic Specific (Hard)
    {
        question: "What is Symbiotic?",
        options: ["A restaking platform for shared security", "A cryptocurrency exchange", "A digital wallet", "A blockchain game"],
        correct: 0,
        explanation: "Symbiotic is a universal staking framework for decentralized networks to bootstrap sovereign ecosystems.",
        link: "https://symbiotic.fi/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "What is a vault in Symbiotic?",
        options: ["Delegation and restaking management layer", "A crypto wallet", "A trading tool", "A mining device"],
        correct: 0,
        explanation: "Vaults handle accounting, delegation, and slashing for restaked collateral.",
        link: "https://docs.symbiotic.fi/modules/vault/introduction/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "True or False: Symbiotic core contracts are immutable.",
        options: ["True", "False"],
        correct: 0,
        explanation: "Symbiotic uses immutable core contracts for permissionless operations.",
        link: "https://symbiotic.fi/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "What do operators do in Symbiotic?",
        options: ["Run infrastructure for networks", "Deposit collateral", "Create vaults", "Set APY"],
        correct: 0,
        explanation: "Operators opt into vaults and networks to provide services using restaked stakes.",
        link: "https://docs.symbiotic.fi/modules/counterparties/operators/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "What are networks in Symbiotic?",
        options: ["Protocols sourcing security via restaking", "Social media networks", "Internet providers", "TV channels"],
        correct: 0,
        explanation: "Networks use Symbiotic to source operators and economic security.",
        link: "https://docs.symbiotic.fi/modules/counterparties/networks",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "How many delegation models does Symbiotic support for vaults?",
        options: ["4", "2", "6", "1"],
        correct: 0,
        explanation: "Symbiotic has four models: FullRestake, NetworkRestake, OperatorSpecific, OperatorNetworkSpecific.",
        link: "https://docs.symbiotic.fi/handbooks/vaults-handbook/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "What is the collateral in Symbiotic vaults?",
        options: ["An ERC20-compatible token", "An NFT", "Physical assets", "Stocks"],
        correct: 0,
        explanation: "Vaults use a single predefined ERC20 token as collateral.",
        link: "https://docs.symbiotic.fi/modules/vault/introduction/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "True or False: Symbiotic supports Bitcoin-related partners like iBTC.",
        options: ["True", "False"],
        correct: 0,
        explanation: "Symbiotic's ecosystem includes Bitcoin partners such as iBTC and Lombard.",
        link: "https://symbiotic.fi/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "What is veto slashing in Symbiotic?",
        options: ["Slashing with a review period", "Instant slashing", "No slashing", "Reward distribution"],
        correct: 0,
        explanation: "Veto slashing allows resolvers to review and potentially veto slashing requests.",
        link: "https://docs.symbiotic.fi/handbooks/vaults-handbook/",
        category: "symbiotic",
        difficulty: "hard"
    },
    {
        question: "What is the purpose of subnetworks in Symbiotic?",
        options: ["Diversify staking mechanics within a network", "Create new blockchains", "Manage APY", "Handle deposits only"],
        correct: 0,
        explanation: "Subnetworks allow different staking rules within the same network.",
        link: "https://docs.symbiotic.fi/modules/counterparties/networks",
        category: "symbiotic",
        difficulty: "hard"
    }
];

// Shuffle function
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Global variables
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timerId;
let isDarkMode = true;

// Start quiz
document.getElementById('start').addEventListener('click', startQuiz);

function startQuiz() {
    const category = document.getElementById('category').value;
    const difficulty = document.getElementById('difficulty').value;

    currentQuestions = questions.filter(q => 
        (category === 'all' || q.category === category) &&
        (difficulty === 'all' || q.difficulty === difficulty)
    );

    if (currentQuestions.length === 0) {
        alert('No questions available for the selected filters. Using all questions.');
        currentQuestions = questions;
    }

    // Shuffle and select 10 questions for the quiz
    currentQuestions = shuffle(currentQuestions.slice()).slice(0, 10);

    if (currentQuestions.length === 0) {
        alert('Error: No questions available.');
        return;
    }

    currentIndex = 0;
    score = 0;

    document.getElementById('menu').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    document.getElementById('result').style.display = 'none';

    showQuestion();
}

// Show current question
function showQuestion() {
    if (currentIndex >= currentQuestions.length) {
        endQuiz();
        return;
    }

    const q = currentQuestions[currentIndex];
    const card = document.querySelector('.card');
    card.style.opacity = '0';
    setTimeout(() => {
        document.getElementById('question').textContent = q.question;
        const optionsDiv = document.getElementById('options');
        optionsDiv.innerHTML = '';
        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.textContent = opt;
            btn.setAttribute('aria-label', `Option ${opt}`);
            btn.addEventListener('click', () => checkAnswer(i));
            optionsDiv.appendChild(btn);
        });
        updateProgress();
        document.getElementById('score').textContent = `Score: ${score}`;
        card.style.opacity = '1';
        card.style.transform = 'scale(1.05)';
        setTimeout(() => { card.style.transform = 'scale(1)'; }, 300);
        startTimer();
    }, 500);
}

// Start timer
function startTimer() {
    let timeLeft = 20;
    document.getElementById('timer').textContent = `Time left: ${timeLeft}s`;
    timerId = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = `Time left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timerId);
            handleTimeout();
        }
    }, 1000);
}

// Check answer
function checkAnswer(selected) {
    clearInterval(timerId);
    const correct = currentQuestions[currentIndex].correct;
    const isCorrect = selected === correct;
    if (isCorrect) {
        score++;
    }
    showFeedback(isCorrect);
}

// Handle timeout
function handleTimeout() {
    showFeedback(false, true);
}

// Show feedback and learn more
function showFeedback(isCorrect, isTimeout = false) {
    const message = isTimeout ? 'Time out!' : (isCorrect ? 'Correct!' : 'Incorrect!');
    alert(message); // Could be replaced with animated modal for better UX

    // Show learn more modal
    const q = currentQuestions[currentIndex];
    document.getElementById('explanation').textContent = q.explanation;
    const linkElem = document.getElementById('link');
    linkElem.href = q.link;
    linkElem.textContent = 'Learn More';
    document.getElementById('learn-more').style.display = 'flex';

    currentIndex++;
    // Close modal listener
    document.querySelector('.close').addEventListener('click', closeModal, { once: true });
}

function closeModal() {
    document.getElementById('learn-more').style.display = 'none';
    showQuestion();
}

// Update progress bar
function updateProgress() {
    const progress = (currentIndex / currentQuestions.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
}

// End quiz
function endQuiz() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('result').style.display = 'block';
    document.getElementById('final-score').textContent = `${score} / ${currentQuestions.length}`;

    saveHighScore(score);
    showLeaderboard();
    showScoreChart();
}

// Save high score to local storage
function saveHighScore(newScore) {
    let scores = JSON.parse(localStorage.getItem('symbiotic_trivia_scores')) || [];
    scores.push(newScore);
    scores.sort((a, b) => b - a);
    scores = scores.slice(0, 10);
    localStorage.setItem('symbiotic_trivia_scores', JSON.stringify(scores));
}

// Show leaderboard
function showLeaderboard() {
    const scores = JSON.parse(localStorage.getItem('symbiotic_trivia_scores')) || [];
    const list = document.getElementById('leaderboard-list');
    list.innerHTML = '';
    scores.forEach(s => {
        const li = document.createElement('li');
        li.textContent = s;
        list.appendChild(li);
    });
}

// Show score trends chart
function showScoreChart() {
    const scores = JSON.parse(localStorage.getItem('symbiotic_trivia_scores')) || [];
    if (scores.length === 0) return;

    const ctx = document.getElementById('chart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: scores.map((_, i) => `Attempt ${i + 1}`),
            datasets: [{
                label: 'Scores',
                data: scores,
                borderColor: '#00ff00',
                backgroundColor: 'rgba(0, 255, 0, 0.2)',
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// Retry button
document.getElementById('retry').addEventListener('click', () => {
    document.getElementById('result').style.display = 'none';
    document.getElementById('menu').style.display = 'block';
});

// Share score
document.getElementById('share').addEventListener('click', () => {
    const text = `My Symbiotic Trivia Score: ${score} / ${currentQuestions.length}!`;
    navigator.clipboard.writeText(text).then(() => {
        alert('Score copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy score.');
    });
});

// Toggle light/dark mode
document.getElementById('toggle-mode').addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('light', !isDarkMode);
});

// Initial leaderboard load
showLeaderboard();