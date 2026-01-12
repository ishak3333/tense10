// Main Application Controller
class TenseMasterApp {
    constructor() {
        this.currentLanguage = 'en';
        this.currentSection = 'dashboard';
        this.currentFilter = 'all';
        this.practiceMode = 'fill';
        this.score = 0;
        this.streak = 0;
        this.currentQuestionIndex = 0;
        
        this.init();
    }
    
    init() {
        // Initialize data
        initializeData();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Load initial content
        this.loadDashboard();
        this.updateLanguageDisplay();
    }
    
    setupEventListeners() {
        // Language toggle
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.toggleLanguage(e.target.dataset.lang);
            });
        });
        
        // Menu toggle
        document.getElementById('menuBtn')?.addEventListener('click', () => {
            document.getElementById('sidebarMenu').classList.add('active');
        });
        
        document.getElementById('closeMenu')?.addEventListener('click', () => {
            document.getElementById('sidebarMenu').classList.remove('active');
        });
        
        // Navigation
        document.querySelectorAll('.nav-item, .menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const target = item.getAttribute('href').substring(1);
                this.navigateTo(target);
                document.getElementById('sidebarMenu').classList.remove('active');
            });
        });
        
        // Section tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.category;
                this.loadTenses();
            });
        });
        
        // Practice mode selector
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.practiceMode = btn.dataset.mode;
                this.loadPractice();
            });
        });
        
        // File upload
        document.getElementById('uploadSelectBtn')?.addEventListener('click', () => {
            document.getElementById('fileInput').click();
        });
        
        document.getElementById('fileInput')?.addEventListener('change', (e) => {
            this.handleFileUpload(e.target.files[0]);
        });
        
        // Drag and drop for file upload
        const uploadArea = document.getElementById('uploadArea');
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#4361ee';
            uploadArea.style.background = 'rgba(67, 97, 238, 0.05)';
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = '';
            uploadArea.style.background = '';
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '';
            uploadArea.style.background = '';
            if (e.dataTransfer.files.length) {
                this.handleFileUpload(e.dataTransfer.files[0]);
            }
        });
        
        // AI Chat
        document.getElementById('sendMessage')?.addEventListener('click', () => {
            this.sendMessage();
        });
        
        document.getElementById('chatInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        document.querySelectorAll('.quick-question').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = btn.dataset.question;
                document.getElementById('chatInput').value = question;
                this.sendMessage();
            });
        });
        
        // Practice controls
        document.getElementById('checkBtn')?.addEventListener('click', () => {
            this.checkAnswer();
        });
        
        document.getElementById('hintBtn')?.addEventListener('click', () => {
            this.showHint();
        });
        
        document.getElementById('nextBtn')?.addEventListener('click', () => {
            this.nextQuestion();
        });
        
        // Quick access cards
        document.querySelectorAll('.access-card').forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const target = card.getAttribute('href').substring(1);
                this.navigateTo(target);
            });
        });
    }
    
    toggleLanguage(lang) {
        this.currentLanguage = lang;
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        this.updateLanguageDisplay();
        this.updateContent();
    }
    
    updateLanguageDisplay() {
        // Update all language-specific elements
        document.querySelectorAll('.en-text').forEach(el => {
            el.style.display = this.currentLanguage === 'en' ? 'block' : 'none';
        });
        
        document.querySelectorAll('.bn-text').forEach(el => {
            el.style.display = this.currentLanguage === 'bn' ? 'block' : 'none';
        });
    }
    
    navigateTo(section) {
        // Update navigation
        document.querySelectorAll('.nav-item, .menu-item').forEach(item => {
            item.classList.remove('active');
        });
        
        document.querySelectorAll(`[href="#${section}"]`).forEach(item => {
            item.classList.add('active');
        });
        
        // Update sections
        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        
        document.getElementById(section)?.classList.add('active');
        this.currentSection = section;
        
        // Load section content
        this.updateContent();
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
    
    updateContent() {
        switch(this.currentSection) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'tenses':
                this.loadTenses();
                break;
            case 'passive':
                this.loadPassive();
                break;
            case 'verb-rules':
                this.loadVerbRules();
                break;
            case 'practice':
                this.loadPractice();
                break;
            case 'exercises':
                this.loadExercises();
                break;
            case 'upload':
                this.loadUpload();
                break;
            case 'ai-assistant':
                this.loadAIAssistant();
                break;
        }
    }
    
    loadDashboard() {
        // Update progress bar
        const progress = 75;
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
        
        // Update progress circle
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            const circumference = 2 * Math.PI * 25;
            const offset = circumference - (progress / 100) * circumference;
            progressFill.style.strokeDashoffset = offset;
        }
    }
    
    loadTenses() {
        const container = document.getElementById('tensesContainer');
        if (!container) return;
        
        container.innerHTML = '';
        
        // Filter tenses
        let tenses = appData.tenses;
        if (this.currentFilter !== 'all') {
            tenses = tenses.filter(t => t.category === this.currentFilter);
        }
        
        // Create tense cards
        tenses.forEach(tense => {
            const card = document.createElement('div');
            card.className = 'tense-card';
            card.innerHTML = `
                <div class="card-header ${tense.category}-header" style="background: ${tense.color}">
                    <h3>${this.currentLanguage === 'en' ? tense.name : tense.bengaliName}</h3>
                    <p class="category">${this.currentLanguage === 'en' ? tense.category.charAt(0).toUpperCase() + tense.category.slice(1) + ' Tense' : 
                        tense.category === 'present' ? 'বর্তমান কাল' : 
                        tense.category === 'past' ? 'অতীত কাল' : 'ভবিষ্যৎ কাল'}</p>
                </div>
                <div class="card-content">
                    <div class="structure-box">
                        ${tense.structure}
                    </div>
                    <div class="rules-list">
                        <h4><i class="fas fa-ruler"></i> ${this.currentLanguage === 'en' ? 'Usage' : 'ব্যবহার'}</h4>
                        <ul>
                            ${tense.usage.map(u => `
                                <li>${this.currentLanguage === 'en' ? u.en : u.bn}</li>
                            `).join('')}
                        </ul>
                    </div>
                    <div class="examples-list">
                        <h4><i class="fas fa-list-ul"></i> ${this.currentLanguage === 'en' ? 'Examples' : 'উদাহরণ'}</h4>
                        <div class="example-item">
                            ${tense.examples.map((ex, i) => `
                                <div class="example-en">${i+1}. ${ex.en}</div>
                                <div class="example-bn">${ex.bn}</div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="passive-box">
                        <strong>${this.currentLanguage === 'en' ? 'Passive Form:' : 'কর্মবাচ্য রূপ:'}</strong><br>
                        ${tense.passiveStructure}
                    </div>
                </div>
                <div class="card-footer">
                    <span>${this.currentLanguage === 'en' ? 'Click for details' : 'বিস্তারিত দেখতে ক্লিক করুন'}</span>
                    <button class="view-btn" onclick="app.showTenseDetail(${tense.id})">
                        <i class="fas fa-expand-alt"></i>
                        ${this.currentLanguage === 'en' ? 'View Details' : 'বিস্তারিত দেখুন'}
                    </button>
                </div>
            `;
            
            container.appendChild(card);
        });
    }
    
    loadVerbRules() {
        const container = document.getElementById('verbRulesContainer');
        if (!container) return;
        
        container.innerHTML = '';
        
        appData.verbRules.forEach(rule => {
            const card = document.createElement('div');
            card.className = 'rule-card';
            card.innerHTML = `
                <div class="card-header" style="background: linear-gradient(135deg, #4cc9f0, #4895ef)">
                    <h3>${this.currentLanguage === 'en' ? rule.title : rule.bengaliTitle}</h3>
                </div>
                <div class="card-content">
                    <p><strong>${this.currentLanguage === 'en' ? rule.description.en : rule.description.bn}</strong></p>
                    
                    <div class="examples-list">
                        <h4><i class="fas fa-check-circle"></i> ${this.currentLanguage === 'en' ? 'Correct Examples' : 'সঠিক উদাহরণ'}</h4>
                        <div class="example-item">
                            ${rule.examples.map((ex, i) => `
                                <div class="example-en">${i+1}. ${ex.en}</div>
                                <div class="example-bn">${ex.bn}</div>
                            `).join('')}
                        </div>
                    </div>
                    
                    ${rule.commonMistakes ? `
                    <div class="notes-list">
                        <h4><i class="fas fa-exclamation-triangle"></i> ${this.currentLanguage === 'en' ? 'Common Mistakes' : 'সাধারণ ভুল'}</h4>
                        <div class="example-item">
                            ${rule.commonMistakes.map((mistake, i) => `
                                <div class="example-en">${mistake.en}</div>
                                <div class="example-bn">${mistake.bn}</div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                </div>
            `;
            
            container.appendChild(card);
        });
    }
    
    loadPractice() {
        const container = document.getElementById('practiceContent');
        if (!container) return;
        
        container.innerHTML = '';
        this.currentQuestionIndex = 0;
        
        const questions = appData.practiceQuestions[this.practiceMode];
        if (!questions || questions.length === 0) return;
        
        const question = questions[this.currentQuestionIndex];
        
        if (this.practiceMode === 'fill') {
            container.innerHTML = `
                <div class="practice-question">
                    <p>${question.question}</p>
                    <input type="text" class="answer-input" id="practiceAnswer" 
                           placeholder="${this.currentLanguage === 'en' ? 'Type your answer here...' : 'এখানে আপনার উত্তর টাইপ করুন...'}">
                </div>
                <div class="feedback" id="feedback"></div>
            `;
        } else if (this.practiceMode === 'identify') {
            container.innerHTML = `
                <div class="practice-question">
                    <p>${question.question}</p>
                    <div class="options-grid">
                        ${question.options.map((opt, i) => `
                            <button class="option-btn" data-answer="${opt}">${opt}</button>
                        `).join('')}
                    </div>
                </div>
                <div class="feedback" id="feedback"></div>
            `;
            
            // Add event listeners to option buttons
            container.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    container.querySelectorAll('.option-btn').forEach(b => {
                        b.classList.remove('selected');
                    });
                    btn.classList.add('selected');
                });
            });
        }
        
        // Update practice title
        const titles = {
            fill: { en: 'Fill in the Blanks', bn: 'শূন্যস্থান পূরণ' },
            convert: { en: 'Active to Passive', bn: 'কর্তৃবাচ্য থেকে কর্মবাচ্য' },
            identify: { en: 'Identify the Tense', bn: 'কাল চিহ্নিত করুন' },
            random: { en: 'Random Practice', bn: 'এলোমেলো অনুশীলন' }
        };
        
        document.getElementById('practiceTitle').textContent = titles[this.practiceMode].en;
        document.getElementById('practiceTitleBn').textContent = titles[this.practiceMode].bn;
    }
    
    checkAnswer() {
        const questions = appData.practiceQuestions[this.practiceMode];
        const question = questions[this.currentQuestionIndex];
        const feedback = document.getElementById('feedback');
        
        if (this.practiceMode === 'fill') {
            const answer = document.getElementById('practiceAnswer').value.trim();
            if (!answer) {
                this.showNotification(this.currentLanguage === 'en' ? 'Please enter an answer' : 'দয়া করে একটি উত্তর লিখুন', 'warning');
                return;
            }
            
            if (answer.toLowerCase() === question.answer.toLowerCase()) {
                feedback.innerHTML = `
                    <h4><i class="fas fa-check-circle"></i> ${this.currentLanguage === 'en' ? 'Correct!' : 'সঠিক!'}</h4>
                    <p>${this.currentLanguage === 'en' ? 'Well done! Your answer is correct.' : 'অভিনন্দন! আপনার উত্তর সঠিক।'}</p>
                `;
                feedback.className = 'feedback correct';
                this.score += 10;
                this.streak += 1;
            } else {
                feedback.innerHTML = `
                    <h4><i class="fas fa-times-circle"></i> ${this.currentLanguage === 'en' ? 'Incorrect' : 'ভুল'}</h4>
                    <p>${this.currentLanguage === 'en' ? 'Correct answer: ' : 'সঠিক উত্তর: '} <strong>${question.answer}</strong></p>
                `;
                feedback.className = 'feedback incorrect';
                this.streak = 0;
            }
        } else if (this.practiceMode === 'identify') {
            const selected = document.querySelector('.option-btn.selected');
            if (!selected) {
                this.showNotification(this.currentLanguage === 'en' ? 'Please select an option' : 'দয়া করে একটি অপশন নির্বাচন করুন', 'warning');
                return;
            }
            
            if (selected.dataset.answer === question.answer) {
                feedback.innerHTML = `
                    <h4><i class="fas fa-check-circle"></i> ${this.currentLanguage === 'en' ? 'Correct!' : 'সঠিক!'}</h4>
                    <p>${this.currentLanguage === 'en' ? 'Well done! Your answer is correct.' : 'অভিনন্দন! আপনার উত্তর সঠিক।'}</p>
                `;
                feedback.className = 'feedback correct';
                this.score += 10;
                this.streak += 1;
            } else {
                feedback.innerHTML = `
                    <h4><i class="fas fa-times-circle"></i> ${this.currentLanguage === 'en' ? 'Incorrect' : 'ভুল'}</h4>
                    <p>${this.currentLanguage === 'en' ? 'Correct answer: ' : 'সঠিক উত্তর: '} <strong>${question.answer}</strong></p>
                `;
                feedback.className = 'feedback incorrect';
                this.streak = 0;
            }
        }
        
        // Update score display
        document.getElementById('score').textContent = `Score: ${this.score}`;
        document.getElementById('streak').textContent = `Streak: ${this.streak}`;
        
        feedback.style.display = 'block';
    }
    
    showHint() {
        const questions = appData.practiceQuestions[this.practiceMode];
        const question = questions[this.currentQuestionIndex];
        
        this.showNotification(
            this.currentLanguage === 'en' ? `Hint: ${question.hint}` : `ইঙ্গিত: ${question.hint}`,
            'info'
        );
    }
    
    nextQuestion() {
        const questions = appData.practiceQuestions[this.practiceMode];
        this.currentQuestionIndex = (this.currentQuestionIndex + 1) % questions.length;
        this.loadPractice();
    }
    
    showTenseDetail(tenseId) {
        const tense = appData.tenses.find(t => t.id === tenseId);
        if (!tense) return;
        
        const modal = document.getElementById('modalOverlay');
        const container = document.getElementById('modalContainer');
        
        container.innerHTML = `
            <div class="modal-header">
                <h3>${this.currentLanguage === 'en' ? tense.name : tense.bengaliName}</h3>
                <button class="modal-close" onclick="this.parentElement.parentElement.parentElement.classList.remove('active')">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-content">
                <div class="structure-box">
                    <strong>${this.currentLanguage === 'en' ? 'Structure:' : 'গঠন:'}</strong><br>
                    ${tense.structure}
                </div>
                
                <div class="passive-box">
                    <strong>${this.currentLanguage === 'en' ? 'Passive Form:' : 'কর্মবাচ্য রূপ:'}</strong><br>
                    ${tense.passiveStructure}
                </div>
                
                <div class="rules-list">
                    <h4><i class="fas fa-ruler"></i> ${this.currentLanguage === 'en' ? 'Usage' : 'ব্যবহার'}</h4>
                    <ul>
                        ${tense.usage.map(u => `
                            <li>${this.currentLanguage === 'en' ? u.en : u.bn}</li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="examples-list">
                    <h4><i class="fas fa-list-ul"></i> ${this.currentLanguage === 'en' ? 'Examples' : 'উদাহরণ'}</h4>
                    ${tense.examples.map((ex, i) => `
                        <div class="example-item">
                            <div class="example-en">${ex.en}</div>
                            <div class="example-bn">${ex.bn}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="examples-list">
                    <h4><i class="fas fa-exchange-alt"></i> ${this.currentLanguage === 'en' ? 'Passive Examples' : 'কর্মবাচ্য উদাহরণ'}</h4>
                    ${tense.passiveExamples.map((ex, i) => `
                        <div class="example-item">
                            <div class="example-en">${ex.en}</div>
                            <div class="example-bn">${ex.bn}</div>
                        </div>
                    `).join('')}
                </div>
                
                ${tense.notes.length > 0 ? `
                <div class="notes-list">
                    <h4><i class="fas fa-lightbulb"></i> ${this.currentLanguage === 'en' ? 'Important Notes' : 'গুরুত্বপূর্ণ নোট'}</h4>
                    <ul>
                        ${tense.notes.map(n => `
                            <li>${this.currentLanguage === 'en' ? n.en : n.bn}</li>
                        `).join('')}
                    </ul>
                </div>
                ` : ''}
            </div>
        `;
        
        modal.classList.add('active');
    }
    
    handleFileUpload(file) {
        if (!file) return;
        
        const allowedTypes = ['text/html', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        
        if (!allowedTypes.some(type => file.type.includes(type.replace('application/', '').replace('text/', '')))) {
            this.showNotification(
                this.currentLanguage === 'en' ? 'Please upload HTML, PDF, or DOCX files only' : 'দয়া করে শুধুমাত্র HTML, PDF, বা DOCX ফাইল আপলোড করুন',
                'error'
            );
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            this.showNotification(
                this.currentLanguage === 'en' ? 'File uploaded successfully!' : 'ফাইল সফলভাবে আপলোড হয়েছে!',
                'success'
            );
            
            // Add to uploaded files list
            this.addToUploadedFiles(file);
        };
        
        reader.readAsDataURL(file);
    }
    
    addToUploadedFiles(file) {
        const filesList = document.getElementById('filesList');
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        
        const fileIcon = file.type.includes('html') ? 'fa-code' : 
                        file.type.includes('pdf') ? 'fa-file-pdf' : 'fa-file-word';
        
        fileItem.innerHTML = `
            <div class="file-icon">
                <i class="fas ${fileIcon}"></i>
            </div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${this.formatFileSize(file.size)} • ${new Date().toLocaleDateString()}</div>
            </div>
        `;
        
        filesList.insertBefore(fileItem, filesList.firstChild);
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addChatMessage(message, 'user');
        
        // Clear input
        input.value = '';
        
        // Get AI response
        setTimeout(() => {
            const response = this.getAIResponse(message);
            this.addChatMessage(response, 'ai');
        }, 1000);
    }
    
    addChatMessage(message, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `${sender}-message`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
            </div>
            <span class="message-time">${time}</span>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    getAIResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // AI responses based on common questions
        if (lowerMessage.includes('present perfect') && lowerMessage.includes('past simple')) {
            return this.currentLanguage === 'en' 
                ? `Present Perfect vs Past Simple:\n\n1. Present Perfect: Use when time is not specified or action has present result.\n   Example: "I have finished my work."\n\n2. Past Simple: Use when specific past time is mentioned.\n   Example: "I finished my work yesterday."\n\nRemember: No specific time = Present Perfect | Specific time = Past Simple`
                : `বর্তমান পূর্ণ বনাম অতীত সাধারণ:\n\n১. বর্তমান পূর্ণ: সময় নির্দিষ্ট না থাকলে বা কাজের বর্তমান ফলাফল থাকলে ব্যবহার করুন।\n   উদাহরণ: "আমি আমার কাজ শেষ করেছি।"\n\n২. অতীত সাধারণ: নির্দিষ্ট অতীত সময় উল্লেখ থাকলে ব্যবহার করুন।\n   উদাহরণ: "আমি গতকাল আমার কাজ শেষ করেছিলাম।"\n\nমনে রাখবেন: নির্দিষ্ট সময় নেই = বর্তমান পূর্ণ | নির্দিষ্ট সময় আছে = অতীত সাধারণ`;
        }
        
        if (lowerMessage.includes('passive')) {
            return this.currentLanguage === 'en'
                ? `Passive Voice Rules:\n\n1. Structure: Object + be + V3 + by + Subject\n2. Change the object to subject position\n3. Add appropriate form of 'be' according to tense\n4. Use past participle (V3) of main verb\n5. Add 'by' + original subject (optional if not important)\n\nExample (Present Simple):\nActive: He writes a letter.\nPassive: A letter is written by him.`
                : `কর্মবাচ্য নিয়ম:\n\n১. গঠন: কর্ম + be + V3 + by + কর্তা\n২. কর্মকে কর্তার অবস্থানে নিয়ে আসুন\n৩. কাল অনুযায়ী 'be' এর উপযুক্ত রূপ যোগ করুন\n৪. প্রধান verb এর past participle (V3) ব্যবহার করুন\n৫. 'by' + মূল কর্তা যোগ করুন (গুরুত্বপূর্ণ না হলে ঐচ্ছিক)\n\nউদাহরণ (বর্তমান সাধারণ):\nকর্তৃবাচ্য: সে একটি চিঠি লেখে।\nকর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হয়।`;
        }
        
        if (lowerMessage.includes('modal') || lowerMessage.includes('verb form')) {
            return this.currentLanguage === 'en'
                ? `Verb Form After Modal Verbs:\n\nAfter modal verbs (can, could, may, might, shall, should, will, would, must), always use BASE FORM (V1) of the verb.\n\nCorrect: He can speak English.\nIncorrect: He can speaks English.\n\nCorrect: You should study regularly.\nIncorrect: You should to study regularly.`
                : `Modal Verbs এর পর ক্রিয়ার রূপ:\n\nModal verbs (can, could, may, might, shall, should, will, would, must) এর পরে, সর্বদা verb এর BASE FORM (V1) ব্যবহার করুন।\n\nসঠিক: সে ইংরেজি বলতে পারে।\nভুল: সে ইংরেজি বলতে পারে।\n\nসঠিক: তোমার নিয়মিত পড়াশোনা করা উচিত।\nভুল: তোমার নিয়মিত পড়াশোনা করা উচিত।`;
        }
        
        // Default response
        return this.currentLanguage === 'en'
            ? `I understand you're asking about "${message}". For detailed explanations, please check the specific sections:\n\n• Tenses: Complete tense structures with examples\n• Verb Rules: Right form of verbs with common mistakes\n• Practice: Interactive exercises to test your knowledge\n\nIs there anything specific you'd like to know about tenses, passive voice, or verb rules?`
            : `আমি বুঝতে পেরেছি আপনি "${message}" সম্পর্কে জিজ্ঞাসা করছেন। বিস্তারিত ব্যাখ্যার জন্য, দয়া করে নির্দিষ্ট সেকশনগুলি চেক করুন:\n\n• কাল: উদাহরণসহ সম্পূর্ণ কাল গঠন\n• ক্রিয়ার নিয়ম: সাধারণ ভুলসহ ক্রিয়ার সঠিক রূপ\n• অনুশীলন: আপনার জ্ঞান যাচাই করার জন্য ইন্টারেক্টিভ অনুশীলনী\n\nকাল, কর্মবাচ্য, বা ক্রিয়ার নিয়ম সম্পর্কে আপনার কোন নির্দিষ্ট কিছু জানার আছে?`;
    }
    
    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const text = document.getElementById('notificationText');
        
        // Set icon based on type
        const icon = notification.querySelector('i');
        icon.className = type === 'success' ? 'fas fa-check-circle' :
                        type === 'error' ? 'fas fa-times-circle' :
                        'fas fa-info-circle';
        
        // Set color based on type
        notification.style.background = type === 'success' ? '#06d6a0' :
                                       type === 'error' ? '#ef476f' :
                                       '#4cc9f0';
        
        text.textContent = message;
        notification.classList.add('active');
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            notification.classList.remove('active');
        }, 3000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TenseMasterApp();
});