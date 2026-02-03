 // Bible Quiz Questions - Covering all 66 books
        const quizQuestions = [
            // Genesis
            { question: "Who was the first man created by God?", options: ["Moses", "Adam", "Noah", "Abraham"], correct: 1, book: "Genesis" },
            { question: "How many days did God take to create the world?", options: ["5", "6", "7", "8"], correct: 1, book: "Genesis" },
            { question: "Who built the ark?", options: ["Moses", "Abraham", "Noah", "Joseph"], correct: 2, book: "Genesis" },
            
            // Exodus
            { question: "Who led the Israelites out of Egypt?", options: ["Aaron", "Moses", "Joshua", "David"], correct: 1, book: "Exodus" },
            { question: "How many plagues did God send on Egypt?", options: ["7", "10", "12", "15"], correct: 1, book: "Exodus" },
            
            // Leviticus
            { question: "Which book contains laws about sacrifices and offerings?", options: ["Genesis", "Exodus", "Leviticus", "Numbers"], correct: 2, book: "Leviticus" },
            
            // Numbers
            { question: "How many spies did Moses send to Canaan?", options: ["10", "12", "15", "20"], correct: 1, book: "Numbers" },
            
            // Deuteronomy
            { question: "Who wrote the book of Deuteronomy?", options: ["Moses", "Joshua", "David", "Solomon"], correct: 0, book: "Deuteronomy" },
            
            // Joshua
            { question: "Who succeeded Moses as leader of Israel?", options: ["Aaron", "Caleb", "Joshua", "Samuel"], correct: 2, book: "Joshua" },
            { question: "Which city's walls fell down after Israel marched around it?", options: ["Jerusalem", "Jericho", "Babylon", "Nineveh"], correct: 1, book: "Joshua" },
            
            // Judges
            { question: "Who was the strongest judge of Israel?", options: ["Gideon", "Samson", "Deborah", "Samuel"], correct: 1, book: "Judges" },
            
            // Ruth
            { question: "Ruth was the great-grandmother of which king?", options: ["Saul", "Solomon", "David", "Hezekiah"], correct: 2, book: "Ruth" },
            
            // 1 Samuel
            { question: "Who was the first king of Israel?", options: ["David", "Solomon", "Saul", "Samuel"], correct: 2, book: "1 Samuel" },
            { question: "Who killed Goliath?", options: ["Saul", "Jonathan", "David", "Samuel"], correct: 2, book: "1 Samuel" },
            
            // 2 Samuel
            { question: "Who was David's best friend?", options: ["Absalom", "Solomon", "Jonathan", "Nathan"], correct: 2, book: "2 Samuel" },
            
            // 1 Kings
            { question: "Who was the wisest king of Israel?", options: ["David", "Solomon", "Saul", "Hezekiah"], correct: 1, book: "1 Kings" },
            { question: "Who was taken to heaven in a chariot of fire?", options: ["Elisha", "Elijah", "Moses", "Enoch"], correct: 1, book: "2 Kings" },
            
            // Job
            { question: "Who lost everything but remained faithful to God?", options: ["Abraham", "Job", "Joseph", "Daniel"], correct: 1, book: "Job" },
            
            // Psalms
            { question: "Who wrote most of the Psalms?", options: ["Solomon", "Moses", "David", "Asaph"], correct: 2, book: "Psalms" },
            { question: "Which Psalm begins with 'The Lord is my shepherd'?", options: ["Psalm 1", "Psalm 23", "Psalm 100", "Psalm 150"], correct: 1, book: "Psalms" },
            
            // Proverbs
            { question: "Who wrote most of the Proverbs?", options: ["David", "Solomon", "Moses", "Daniel"], correct: 1, book: "Proverbs" },
            
            // Isaiah
            { question: "Which prophet prophesied about the virgin birth?", options: ["Jeremiah", "Isaiah", "Ezekiel", "Daniel"], correct: 1, book: "Isaiah" },
            
            // Jeremiah
            { question: "Who was known as the weeping prophet?", options: ["Isaiah", "Ezekiel", "Jeremiah", "Hosea"], correct: 2, book: "Jeremiah" },
            
            // Daniel
            { question: "Who was thrown into the lions' den?", options: ["Shadrach", "Daniel", "Ezekiel", "Joseph"], correct: 1, book: "Daniel" },
            { question: "Who were thrown into the fiery furnace?", options: ["Daniel and friends", "Shadrach, Meshach, Abednego", "The three kings", "The prophets"], correct: 1, book: "Daniel" },
            
            // Jonah
            { question: "Which prophet was swallowed by a great fish?", options: ["Elijah", "Elisha", "Jonah", "Hosea"], correct: 2, book: "Jonah" },
            
            // Matthew
            { question: "Who wrote the first Gospel?", options: ["Mark", "Luke", "Matthew", "John"], correct: 2, book: "Matthew" },
            { question: "Where was Jesus born?", options: ["Nazareth", "Jerusalem", "Bethlehem", "Capernaum"], correct: 2, book: "Matthew" },
            
            // Mark
            { question: "Which Gospel is the shortest?", options: ["Matthew", "Mark", "Luke", "John"], correct: 1, book: "Mark" },
            
            // Luke
            { question: "Who was a physician and wrote a Gospel?", options: ["Matthew", "Mark", "Luke", "John"], correct: 2, book: "Luke" },
            { question: "What is the parable of the lost son also called?", options: ["Good Samaritan", "Prodigal Son", "Lost Sheep", "Sower"], correct: 1, book: "Luke" },
            
            // John
            { question: "Which Gospel begins with 'In the beginning was the Word'?", options: ["Matthew", "Mark", "Luke", "John"], correct: 3, book: "John" },
            { question: "How many disciples did Jesus have?", options: ["10", "12", "15", "7"], correct: 1, book: "John" },
            
            // Acts
            { question: "Who wrote the Book of Acts?", options: ["Paul", "Peter", "Luke", "John"], correct: 2, book: "Acts" },
            { question: "On which day did the Holy Spirit come?", options: ["Easter", "Christmas", "Pentecost", "Passover"], correct: 2, book: "Acts" },
            { question: "Who was the first Christian martyr?", options: ["Peter", "Paul", "Stephen", "James"], correct: 2, book: "Acts" },
            
            // Romans
            { question: "Who wrote the letter to the Romans?", options: ["Peter", "Paul", "John", "James"], correct: 1, book: "Romans" },
            
            // 1 Corinthians
            { question: "Which chapter in 1 Corinthians is known as the 'Love Chapter'?", options: ["Chapter 11", "Chapter 12", "Chapter 13", "Chapter 14"], correct: 2, book: "1 Corinthians" },
            
            // Galatians
            { question: "What are the fruit of the Spirit mentioned in Galatians?", options: ["Love, Joy, Peace...", "Faith, Hope, Love", "Wisdom, Knowledge", "Gifts, Talents"], correct: 0, book: "Galatians" },
            
            // Ephesians
            { question: "Put on the whole _____ of God (Ephesians 6)", options: ["Armor", "Shield", "Helmet", "Sword"], correct: 0, book: "Ephesians" },
            
            // Philippians
            { question: "Which book says 'I can do all things through Christ'?", options: ["Romans", "Philippians", "Colossians", "Ephesians"], correct: 1, book: "Philippians" },
            
            // 1 Timothy
            { question: "Who was Paul's young protégé?", options: ["Titus", "Timothy", "Silas", "Barnabas"], correct: 1, book: "1 Timothy" },
            
            // Hebrews
            { question: "What is faith according to Hebrews 11:1?", options: ["Belief in God", "Substance of things hoped for", "Trust", "Prayer"], correct: 1, book: "Hebrews" },
            
            // James
            { question: "Faith without _____ is dead", options: ["Love", "Hope", "Works", "Prayer"], correct: 2, book: "James" },
            
            // 1 Peter
            { question: "Who denied Jesus three times?", options: ["Judas", "Thomas", "Peter", "John"], correct: 2, book: "1 Peter" },
            
            // Revelation
            { question: "Who wrote the Book of Revelation?", options: ["Peter", "Paul", "John", "James"], correct: 2, book: "Revelation" },
            { question: "How many seals are in the Book of Revelation?", options: ["5", "7", "10", "12"], correct: 1, book: "Revelation" },
            { question: "What is the number of the beast?", options: ["616", "666", "777", "888"], correct: 1, book: "Revelation" },
            { question: "What is the name of the new city in Revelation?", options: ["New Jerusalem", "Holy City", "Zion", "Heaven"], correct: 0, book: "Revelation" }
        ];

        let currentQuestion = 0;
        let score = 0;
        let bornAgainChecked = false;

        // Show/Hide Sections
        function showSection(sectionId) {
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(sectionId).classList.add('active');
        }

        // Born Again Check
        function checkBornAgain() {
            if (!bornAgainChecked) {
                document.getElementById('bornAgainModal').classList.add('active');
            } else {
                startQuiz();
            }
        }

        function bornAgainYes() {
            bornAgainChecked = true;
            document.getElementById('bornAgainModal').classList.remove('active');
            startQuiz();
        }

        function bornAgainNo() {
            alert("Let's talk about accepting Jesus! I'll connect you to WhatsApp.");
            window.open('https://wa.me/233556915283?text=Hello!%20I%20want%20to%20know%20more%20about%20being%20born%20again.', '_blank');
            document.getElementById('bornAgainModal').classList.remove('active');
        }

        // Start Quiz
        function startQuiz() {
            currentQuestion = 0;
            score = 0;
            shuffleArray(quizQuestions);
            showSection('quiz');
            displayQuestion();
        }

        // Shuffle Array
        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        }

        // Display Question
        function displayQuestion() {
            if (currentQuestion >= quizQuestions.length) {
                showResults();
                return;
            }

            const q = quizQuestions[currentQuestion];
            document.getElementById('question').textContent = `${currentQuestion + 1}. ${q.question}`;
            document.getElementById('score').textContent = score;
            document.getElementById('total').textContent = quizQuestions.length;
            
            const progress = ((currentQuestion) / quizQuestions.length) * 100;
            document.getElementById('progress').style.width = progress + '%';

            const optionsContainer = document.getElementById('options');
            optionsContainer.innerHTML = '';

            q.options.forEach((option, index) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = option;
                btn.onclick = () => selectAnswer(index);
                optionsContainer.appendChild(btn);
            });
        }

        // Select Answer
        function selectAnswer(selected) {
            const q = quizQuestions[currentQuestion];
            const buttons = document.querySelectorAll('.option-btn');
            
            buttons.forEach(btn => btn.disabled = true);

            if (selected === q.correct) {
                buttons[selected].classList.add('correct');
                score++;
            } else {
                buttons[selected].classList.add('wrong');
                buttons[q.correct].classList.add('correct');
            }

            setTimeout(() => {
                currentQuestion++;
                displayQuestion();
            }, 1500);
        }

        // Show Results
        function showResults() {
            showSection('results');
            const percentage = (score / quizQuestions.length) * 100;
            document.getElementById('finalScore').textContent = `${score}/${quizQuestions.length}`;
            
            let message = '';
            if (percentage >= 90) {
                message = "🌟 Outstanding! You're a Bible Scholar! 🌟";
            } else if (percentage >= 70) {
                message = "📖 Great Job! You know your Bible well! 📖";
            } else if (percentage >= 50) {
                message = "👍 Good Effort! Keep studying God's Word! 👍";
            } else {
                message = "📚 Keep Reading! There's so much to learn! 📚";
            }
            
            document.getElementById('resultMessage').textContent = message;
        }

        // Restart Quiz
        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            showSection('welcome');
        }

        // Open WhatsApp
        function openWhatsApp() {
            window.open('https://wa.me/233556915283?text=Hello!%20I%20found%20you%20through%20Divinetech%20Bible%20Quiz.', '_blank');
        }