class LluviaGame {
    constructor() {
        this.board = document.getElementById('lluvia-board');
        this.fallArea = document.getElementById('lluvia-fall-area');
        this.answersContainer = document.getElementById('lluvia-answers-container');
        
        this.lives = 5;
        this.timer = 60;
        this.aciertos = 0;
        this.errores = 0;
        
        this.paused = false;
        this.gameLoopRef = null;
        this.lastTime = 0;
        
        this.currentProblem = null;
        this.operationCard = null;
        
        this.operationY = 0; // vertical percentage position (0 to 100)
        this.speed = 10; // percentage per second
        
        this.initialDifficultyOrConfig = null;
        this.dragState = {
            isDragging: false,
            activeBox: null,
            startX: 0,
            startY: 0,
            offsetX: 0,
            offsetY: 0,
            pointerId: null
        };
        
        this.bindEvents();
    }

    bindEvents() {
        // We will bind drag events to the answer boxes
        const boxes = document.querySelectorAll('.lluvia-answer-box');
        boxes.forEach(box => {
            box.addEventListener('pointerdown', (e) => this.handlePointerDown(e, box));
        });

        window.addEventListener('pointermove', (e) => this.handlePointerMove(e));
        window.addEventListener('pointerup', (e) => this.handlePointerUp(e));
        window.addEventListener('pointercancel', (e) => this.handlePointerUp(e));
        
        // Listen to window resizing to keep bounds fresh
        window.addEventListener('resize', () => {
            if (this.dragState.isDragging) {
                this.cancelDrag();
            }
        });
    }

    start(difficultyOrConfig) {
        this.initialDifficultyOrConfig = difficultyOrConfig;
        
        // Reset stats
        this.lives = 5;
        this.aciertos = 0;
        this.errores = 0;
        this.paused = false;
        
        // Clear variables
        this.currentProblem = null;
        if (this.operationCard) {
            this.operationCard.remove();
            this.operationCard = null;
        }
        
        // Determine Lives & Time & Speed by Difficulty
        if (typeof difficultyOrConfig === 'string') {
            const diff = difficultyOrConfig; // 'facil', 'medio', 'dificil', 'imposible'
            if (diff === 'facil') {
                this.lives = 5;
                this.timer = 60;
                this.speed = 8; // ~12.1 seconds to fall
            } else if (diff === 'medio') {
                this.lives = 5;
                this.timer = 90;
                this.speed = 6; // ~16.2 seconds to fall
            } else if (diff === 'dificil') {
                this.lives = 5;
                this.timer = 105;
                this.speed = 5; // ~19.4 seconds to fall
            } else if (diff === 'imposible') {
                this.lives = 5;
                this.timer = 120;
                this.speed = 4; // ~24.3 seconds to fall
            }
        } else {
            // Custom Config
            const config = difficultyOrConfig;
            this.lives = config.lives || 5;
            this.timer = config.time || 90;
            if (config.speed) {
                // config.speed is 1 to 10
                // Map 1 to physics speed 2 (~48.5s to fall)
                // Map 5 to physics speed 6 (~16.2s to fall, default)
                // Map 10 to physics speed 11 (~8.8s to fall, fast but readable)
                this.speed = config.speed + 1;
            } else {
                this.speed = 6;
            }
        }
        
        // Configure App state
        app.state.mode = 'lluvia';
        app.state.stats = { correct: 0, wrong: 0, history: [] };
        
        // Pause button reset text
        const pauseBtn = document.getElementById('lluvia-btn-pause');
        if (pauseBtn) {
            pauseBtn.textContent = currentLang === 'es' ? 'Pausar' : 'Pause';
        }
        
        this.updateHUD();
        this.nextQuestion();
        
        // Set start countdown (5 seconds)
        this.countdownTimer = 5;
        const overlay = document.getElementById('lluvia-countdown-overlay');
        const numberEl = document.getElementById('lluvia-countdown-number');
        if (overlay) overlay.classList.remove('hidden');
        if (numberEl) numberEl.textContent = '5';
        
        // Start game loop
        if (this.gameLoopRef) {
            cancelAnimationFrame(this.gameLoopRef);
        }
        this.lastTime = performance.now();
        this.gameLoopRef = requestAnimationFrame((t) => this.loop(t));
    }

    nextQuestion() {
        // Clear operation card
        if (this.operationCard) {
            this.operationCard.remove();
        }
        
        // Enable all answer boxes
        const boxes = document.querySelectorAll('.lluvia-answer-box');
        boxes.forEach(box => {
            box.classList.remove('wrong-choice');
            box.style.position = '';
            box.style.left = '';
            box.style.top = '';
            box.style.width = '';
            box.style.height = '';
        });
        
        // Generate problem
        this.currentProblem = mathEngine.generateLluviaProblem(this.initialDifficultyOrConfig);
        
        // Create new falling operation card
        this.operationCard = document.createElement('div');
        this.operationCard.className = 'lluvia-operation-card';
        this.operationCard.textContent = this.currentProblem.question;
        
        // Set initial position
        this.operationY = -15; // Start slightly above the top
        this.operationCard.style.top = this.operationY + '%';
        
        // Randomized horizontal position
        const randomLeft = Math.floor(Math.random() * 60) + 20; // 20% to 80% to keep it safe within container bounds
        this.operationCard.style.left = randomLeft + '%';
        
        this.fallArea.appendChild(this.operationCard);
        
        // Populate answers
        for (let i = 0; i < 3; i++) {
            const box = document.getElementById(`lluvia-ans-box-${i}`);
            if (box) {
                box.textContent = this.currentProblem.options[i];
                box.dataset.val = this.currentProblem.options[i];
            }
        }
    }

    loop(timestamp) {
        if (app.state.mode !== 'lluvia') {
            this.gameLoopRef = null;
            return;
        }

        const dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        this.update(dt);
        
        if (this.lives > 0 && this.timer > 0) {
            this.gameLoopRef = requestAnimationFrame((t) => this.loop(t));
        }
    }

    update(dt) {
        if (this.countdownTimer > 0) {
            this.countdownTimer -= dt;
            const overlay = document.getElementById('lluvia-countdown-overlay');
            const numberEl = document.getElementById('lluvia-countdown-number');
            
            if (this.countdownTimer <= 0) {
                this.countdownTimer = 0;
                if (overlay) overlay.classList.add('hidden');
                this.paused = false;
                this.lastTime = performance.now(); // reset delta time to avoid large jumps
            } else {
                if (overlay) overlay.classList.remove('hidden');
                if (numberEl) {
                    numberEl.textContent = Math.ceil(this.countdownTimer);
                }
            }
            return;
        }

        if (this.paused) return;

        // Count down time
        this.timer -= dt;
        if (this.timer <= 0) {
            this.timer = 0;
            this.updateHUD();
            this.endGame(true, 'outOfTime'); // Survived the duration = victory!
            return;
        }

        // Falling operation physics
        if (this.operationCard) {
            this.operationY += this.speed * dt;
            this.operationCard.style.top = this.operationY + '%';
            
            // Check if card hit bottom (around 82% to 90% of screen height)
            if (this.operationY >= 82) {
                this.handleOperationMiss();
            }
        }

        this.updateHUD();
    }

    handleOperationMiss() {
        this.errores++;
        app.state.stats.wrong++;
        app.state.stats.history.push({ q: this.currentProblem.question, a: this.currentProblem.answer });
        
        // Visual flash for error
        if (this.operationCard) {
            this.operationCard.classList.add('wrong-flash');
        }
        
        this.lives--;
        
        if (this.lives <= 0) {
            this.lives = 0;
            this.updateHUD();
            this.endGame(false, 'outOfLives');
        } else {
            // Delay next question slightly so user sees the mistake
            this.paused = true;
            setTimeout(() => {
                this.paused = false;
                this.nextQuestion();
            }, 500);
        }
    }

    updateHUD() {
        // Vidas
        let hearts = '';
        for (let i = 0; i < this.lives; i++) hearts += '❤️';
        const livesEl = document.getElementById('lluvia-hud-lives');
        if (livesEl) livesEl.textContent = hearts || '💀';
        
        // Tiempo
        const timeEl = document.getElementById('lluvia-hud-time');
        if (timeEl) {
            let timeInt = Math.ceil(this.timer);
            let mins = Math.floor(timeInt / 60);
            let secs = timeInt % 60;
            timeEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        }
        
        // Aciertos / Errores
        const hitsEl = document.getElementById('lluvia-hud-hits');
        if (hitsEl) hitsEl.textContent = this.aciertos;
        
        const errorsEl = document.getElementById('lluvia-hud-errors');
        if (errorsEl) errorsEl.textContent = this.errores;
    }

    togglePause() {
        if (this.countdownTimer > 0) {
            if (this.paused) {
                // Cancel unpause countdown and go back to paused state
                this.countdownTimer = 0;
                const overlay = document.getElementById('lluvia-countdown-overlay');
                if (overlay) overlay.classList.add('hidden');
                
                const pauseBtn = document.getElementById('lluvia-btn-pause');
                if (pauseBtn) pauseBtn.textContent = currentLang === 'es' ? 'Reanudar' : 'Resume';
                if (this.operationCard) this.operationCard.style.opacity = '0.4';
            }
            return;
        }

        if (this.paused) {
            // Unpausing: trigger a 3-second countdown!
            this.countdownTimer = 3;
            const overlay = document.getElementById('lluvia-countdown-overlay');
            const numberEl = document.getElementById('lluvia-countdown-number');
            if (overlay) overlay.classList.remove('hidden');
            if (numberEl) numberEl.textContent = '3';
            
            const pauseBtn = document.getElementById('lluvia-btn-pause');
            if (pauseBtn) pauseBtn.textContent = currentLang === 'es' ? 'Pausar' : 'Pause';
            if (this.operationCard) this.operationCard.style.opacity = '1';
        } else {
            // Pausing: pause immediately
            this.paused = true;
            const pauseBtn = document.getElementById('lluvia-btn-pause');
            if (pauseBtn) pauseBtn.textContent = currentLang === 'es' ? 'Reanudar' : 'Resume';
            if (this.operationCard) this.operationCard.style.opacity = '0.4';
        }
    }

    endGame(won, reason) {
        if (this.gameLoopRef) {
            cancelAnimationFrame(this.gameLoopRef);
            this.gameLoopRef = null;
        }
        
        // Update global state before calling showResult
        app.state.stats.correct = this.aciertos;
        app.state.stats.wrong = this.errores;
        
        app.showResult(won, reason);
    }

    // Drag and Drop Logic
    handlePointerDown(e, box) {
        if (this.paused || box.classList.contains('wrong-choice') || this.dragState.isDragging) return;
        
        // Capture initial dimensions and layout offset
        const rect = box.getBoundingClientRect();
        
        this.dragState.isDragging = true;
        this.dragState.activeBox = box;
        this.dragState.pointerId = e.pointerId;
        this.dragState.startX = e.clientX;
        this.dragState.startY = e.clientY;
        
        // Store offset from box top-left corner
        this.dragState.offsetX = e.clientX - rect.left;
        this.dragState.offsetY = e.clientY - rect.top;
        
        // Set drag visual properties (fixed position so it can move out of its relative container)
        box.classList.add('dragging');
        box.style.width = rect.width + 'px';
        box.style.height = rect.height + 'px';
        box.style.position = 'fixed';
        box.style.left = (e.clientX - this.dragState.offsetX) + 'px';
        box.style.top = (e.clientY - this.dragState.offsetY) + 'px';
        
        box.setPointerCapture(e.pointerId);
        e.preventDefault();
    }

    handlePointerMove(e) {
        if (!this.dragState.isDragging || e.pointerId !== this.dragState.pointerId) return;
        
        const box = this.dragState.activeBox;
        box.style.left = (e.clientX - this.dragState.offsetX) + 'px';
        box.style.top = (e.clientY - this.dragState.offsetY) + 'px';
    }

    handlePointerUp(e) {
        if (!this.dragState.isDragging || e.pointerId !== this.dragState.pointerId) return;
        
        const box = this.dragState.activeBox;
        box.releasePointerCapture(e.pointerId);
        
        box.classList.remove('dragging');
        
        // Check click/tap distance
        const dist = Math.hypot(e.clientX - this.dragState.startX, e.clientY - this.dragState.startY);
        if (dist < 5 && this.operationCard) {
            this.flyToOperation(box);
            this.dragState.isDragging = false;
            this.dragState.activeBox = null;
            this.dragState.pointerId = null;
            return;
        }
        
        // Check collision before restoring styles
        const targetCard = this.operationCard;
        let answerChecked = false;
        
        if (targetCard) {
            const boxRect = box.getBoundingClientRect();
            const cardRect = targetCard.getBoundingClientRect();
            
            // Check overlap
            const overlap = (
                boxRect.left < cardRect.right &&
                boxRect.right > cardRect.left &&
                boxRect.top < cardRect.bottom &&
                boxRect.bottom > cardRect.top
            );
            
            if (overlap) {
                answerChecked = true;
                const valueSelected = parseInt(box.dataset.val);
                this.checkAnswer(valueSelected, box);
            }
        }
        
        // Reset layout styles to snap back
        if (!answerChecked || box.classList.contains('wrong-choice')) {
            box.style.position = '';
            box.style.left = '';
            box.style.top = '';
            box.style.width = '';
            box.style.height = '';
        }
        
        this.dragState.isDragging = false;
        this.dragState.activeBox = null;
        this.dragState.pointerId = null;
    }

    flyToOperation(box) {
        if (!this.operationCard) return;
        
        this.paused = true; // Temporarily pause game loop update/physics
        box.classList.add('flying');
        
        const cardRect = this.operationCard.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();
        
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;
        
        const targetLeft = cardCenterX - boxRect.width / 2;
        const targetTop = cardCenterY - boxRect.height / 2;
        
        box.style.left = targetLeft + 'px';
        box.style.top = targetTop + 'px';
        
        setTimeout(() => {
            box.classList.remove('flying');
            const valueSelected = parseInt(box.dataset.val);
            
            // Resume update loop
            this.paused = false;
            
            this.checkAnswer(valueSelected, box);
            
            // If incorrect or game ended, snap back
            if (box.classList.contains('wrong-choice') || this.lives <= 0) {
                box.style.position = '';
                box.style.left = '';
                box.style.top = '';
                box.style.width = '';
                box.style.height = '';
            }
        }, 400);
    }

    cancelDrag() {
        if (!this.dragState.isDragging) return;
        const box = this.dragState.activeBox;
        box.classList.remove('dragging');
        box.style.position = '';
        box.style.left = '';
        box.style.top = '';
        box.style.width = '';
        box.style.height = '';
        
        this.dragState.isDragging = false;
        this.dragState.activeBox = null;
        this.dragState.pointerId = null;
    }

    checkAnswer(valueSelected, boxElement) {
        if (valueSelected === this.currentProblem.answer) {
            // Correct Answer!
            this.aciertos++;
            app.state.stats.correct++;
            app.state.stats.history.push({ q: this.currentProblem.question, a: this.currentProblem.answer });
            
            // Visual success effect
            if (this.operationCard) {
                this.operationCard.classList.add('correct-flash');
            }
            
            // Go to next level
            this.paused = true;
            setTimeout(() => {
                this.paused = false;
                this.nextQuestion();
            }, 400);
        } else {
            // Wrong Answer!
            this.errores++;
            app.state.stats.wrong++;
            
            // Mark box as wrong
            boxElement.classList.add('wrong-choice');
            
            // Shake operation card
            if (this.operationCard) {
                this.operationCard.classList.add('wrong-flash');
                setTimeout(() => {
                    if (this.operationCard) this.operationCard.classList.remove('wrong-flash');
                }, 400);
            }
            
            this.lives--;
            this.updateHUD();
            
            if (this.lives <= 0) {
                this.lives = 0;
                this.updateHUD();
                this.endGame(false, 'outOfLives');
            }
        }
    }
}

window.lluviaGame = new LluviaGame();
