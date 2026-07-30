const i18n = {
    es: {
        reviewMode: "Modo repaso",
        fastGame: "Juego rápido",
        basicOps: "Operaciones Básicas",
        multiTables: "Tablas de Multiplicar",
        back: "Atrás",
        next: "Siguiente",
        nextLevel: "Siguiente Nivel",
        phaseComplete: "Fase Completada",
        choosePowerup: "Elige un Comodín",
        basicOpsTitle: "Configurar Operaciones Básicas",
        addition: "Suma",
        subtraction: "Resta",
        multiplication: "Multiplicación",
        division: "División",
        numCount: "Cantidad de números:",
        digitCount: "Cantidad de dígitos:",
        digitCount1: "Dígitos 1er número:",
        digitCount2: "Dígitos 2do número:",
        factor1Digits: "Dígitos 1er factor:",
        factor2Digits: "Dígitos 2do factor:",
        dividendDigits: "Dígitos dividendo:",
        divisorDigits: "Dígitos divisor:",
        tablesTitle: "Seleccionar Tablas",
        combinedTitle: "Operaciones Combinadas",
        useBrackets: "Usar paréntesis/llaves",
        gameSettings: "Ajustes del Juego",
        startingLives: "Vidas Iniciales:",
        levelsCount: "Niveles (5-20):",
        timePerLevel: "Tiempo por nivel:",
        enemiesConfig: "Enemigos:",
        play: "¡Jugar!",
        goodJob: "¡Buen Trabajo!",
        operation: "Operación:",
        correctAnswer: "Respuesta:",
        correctAnswers: "Aciertos:",
        mistakes: "Equivocaciones:",
        remainingLives: "Vidas Restantes:",
        summary: "Resumen de Partida",
        mainMenu: "Menú Principal",
        playAgain: "Jugar de Nuevo",
        level: "Nivel",
        time: "Tiempo",
        lives: "Vidas",
        pause: "Pausar",
        victory: "¡Victoria!",
        gameOver: "Fin del Juego",
        outOfTime: "Se acabó el tiempo.",
        outOfLives: "Te quedaste sin vidas.",
        gameCompleted: "¡Has completado todos los niveles!",
        powerup_heal_name: "Curación",
        powerup_heal_desc: "Restaura automáticamente tu vida a 5 corazones.",
        powerup_shield_name: "Escudo protector",
        powerup_shield_desc: "Te protege de un golpe de los enemigos. Solo funciona durante esta fase.",
        powerup_speed_name: "Paso ágil",
        powerup_speed_desc: "Aumentara tu velocidad. Solo funcionara en la fase actual.",
        powerup_stun_name: "Cuerpo firme",
        powerup_stun_desc: "Permite golpear y detener a un enemigo. Tienes 3 intentos. Solo funciona en la fase actual.",
        powerup_extraLife_name: "Vidas extra",
        powerup_extraLife_desc: "Te cura la vida al máximo, además durante esta fase tendrás 7 vidas.",
        classicMode: "Clásico",
        lluviaMode: "Lluvia de operaciones",
        startGame: "Iniciar partida",
        createGame: "Crear partida",
        difficulty: "Dificultad",
        easy: "Fácil",
        medium: "Medio",
        hard: "Difícil",
        impossible: "Imposible",
        customGame: "Configurar Partida",
        timeLimit: "Tiempo (segundos):",
        errors: "Errores",
        hits: "Aciertos",
        fallingSpeed: "Velocidad de Caída:"
    },
    en: {
        reviewMode: "Review Mode",
        fastGame: "Fast Game",
        basicOps: "Basic Operations",
        multiTables: "Multiplication Tables",
        back: "Back",
        next: "Next",
        nextLevel: "Next Level",
        phaseComplete: "Phase Completed",
        choosePowerup: "Choose a Powerup",
        basicOpsTitle: "Configure Basic Operations",
        addition: "Addition",
        subtraction: "Subtraction",
        multiplication: "Multiplication",
        division: "Division",
        numCount: "Amount of numbers:",
        digitCount: "Amount of digits:",
        digitCount1: "1st number digits:",
        digitCount2: "2nd number digits:",
        factor1Digits: "1st factor digits:",
        factor2Digits: "2nd factor digits:",
        dividendDigits: "Dividend digits:",
        divisorDigits: "Divisor digits:",
        tablesTitle: "Select Tables",
        combinedTitle: "Combined Operations",
        useBrackets: "Use brackets/braces",
        gameSettings: "Game Settings",
        startingLives: "Starting Lives:",
        levelsCount: "Levels (5-20):",
        timePerLevel: "Time per level:",
        enemiesConfig: "Enemies:",
        play: "Play!",
        goodJob: "Good Job!",
        operation: "Operation:",
        correctAnswer: "Answer:",
        correctAnswers: "Correct:",
        mistakes: "Mistakes:",
        remainingLives: "Remaining Lives:",
        summary: "Match Summary",
        mainMenu: "Main Menu",
        playAgain: "Play Again",
        level: "Level",
        time: "Time",
        lives: "Lives",
        pause: "Pause",
        victory: "Victory!",
        gameOver: "Game Over",
        outOfTime: "Time's up.",
        outOfLives: "You ran out of lives.",
        gameCompleted: "You have completed all levels!",
        powerup_heal_name: "Healing",
        powerup_heal_desc: "Automatically restores your life to 5 hearts.",
        powerup_shield_name: "Protective Shield",
        powerup_shield_desc: "Protects you from one enemy hit. Only works during this phase.",
        powerup_speed_name: "Agile Step",
        powerup_speed_desc: "Increases your speed. Only works in the current phase.",
        powerup_stun_name: "Firm Body",
        powerup_stun_desc: "Allows you to hit and stop an enemy. You have 3 attempts. Only works in the current phase.",
        powerup_extraLife_name: "Extra Lives",
        powerup_extraLife_desc: "Heals you to max life, and during this phase you will have 7 lives.",
        classicMode: "Classic",
        lluviaMode: "Rain of Operations",
        startGame: "Start Game",
        createGame: "Create Game",
        difficulty: "Difficulty",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        impossible: "Impossible",
        customGame: "Custom Game",
        timeLimit: "Time (seconds):",
        errors: "Errors",
        hits: "Hits",
        fallingSpeed: "Falling Speed:"
    }
};

let currentLang = 'es';

const powerupsList = [
    { id: 'heal', img: 'Imagen 1.jpg', nameKey: 'powerup_heal_name', descKey: 'powerup_heal_desc' },
    { id: 'shield', img: 'Imagen 2.jpg', nameKey: 'powerup_shield_name', descKey: 'powerup_shield_desc' },
    { id: 'speed', img: 'Imagen 3.jpg', nameKey: 'powerup_speed_name', descKey: 'powerup_speed_desc' },
    { id: 'stun', img: 'Imagen 4.jpg', nameKey: 'powerup_stun_name', descKey: 'powerup_stun_desc' },
    { id: 'extraLife', img: 'Imagen 5.jpg', nameKey: 'powerup_extraLife_name', descKey: 'powerup_extraLife_desc' }
];

const app = {
    state: {
        mode: null, // 'basic', 'tables', 'combined', 'fast'
        config: {},
        levels: 5,
        timePerLevel: 30,
        enemiesMode: 'prog',
        fastGamePhase: 1,
        fastGameLevelInPhase: 1,
        activePowerups: [],
        lluviaBasicSpeed: 5,
        lluviaTablesSpeed: 5
    },

    init() {
        this.renderTablesGrid();
        this.applyTranslations();
        this.setSpeedValue('basic', 5);
        this.setSpeedValue('tables', 5);
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                if (document.getElementById('screen-level-complete').classList.contains('active')) {
                    this.goToNextLevel();
                } else if (document.getElementById('screen-phase-summary').classList.contains('active')) {
                    this.showPowerupSelection();
                } else if (document.getElementById('screen-powerups').classList.contains('active') && this.selectedPowerupId) {
                    this.startNextPhase();
                }
            }
        });
    },

    toggleLanguage() {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        const btn = document.getElementById('lang-toggle');
        btn.textContent = currentLang === 'es' ? '🇺🇸 English' : '🇪🇸 Español';
        this.applyTranslations();
        this.renderTablesGrid();
    },

    applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18n[currentLang] && i18n[currentLang][key]) {
                el.textContent = i18n[currentLang][key];
            }
        });
        
        document.querySelectorAll('.powerup-title').forEach(el => {
            if (el.dataset.i18nKey && i18n[currentLang][el.dataset.i18nKey]) {
                el.textContent = i18n[currentLang][el.dataset.i18nKey];
            }
        });
        document.querySelectorAll('.powerup-desc').forEach(el => {
            if (el.dataset.i18nKey && i18n[currentLang][el.dataset.i18nKey]) {
                el.textContent = i18n[currentLang][el.dataset.i18nKey];
            }
        });
    },

    navigate(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    },

    toggleConfig(op) {
        const isChecked = document.getElementById(`chk-${op}`).checked;
        const panel = document.getElementById(`config-${op}`);
        if (isChecked) {
            panel.classList.remove('hidden');
        } else {
            panel.classList.add('hidden');
        }
    },

    renderTablesGrid() {
        const grids = document.querySelectorAll('.tables-grid');
        grids.forEach(grid => {
            grid.innerHTML = '';
            for (let i = 1; i <= 10; i++) {
                const div = document.createElement('div');
                div.className = 'table-chk';
                if (i === 1) div.classList.add('selected');
                div.textContent = currentLang === 'es' ? `Tabla del ${i}` : `Table of ${i}`;
                div.dataset.table = i;
                div.onclick = () => div.classList.toggle('selected');
                grid.appendChild(div);
            }
        });
    },

    adjustSpeed(prefix, dir) {
        let currentSpeed = prefix === 'basic' ? this.state.lluviaBasicSpeed : this.state.lluviaTablesSpeed;
        let newSpeed = currentSpeed + dir;
        if (newSpeed < 1) newSpeed = 1;
        if (newSpeed > 10) newSpeed = 10;
        this.setSpeedValue(prefix, newSpeed);
    },

    setSpeedValue(prefix, value) {
        if (prefix === 'basic') {
            this.state.lluviaBasicSpeed = value;
        } else {
            this.state.lluviaTablesSpeed = value;
        }

        const bar = document.getElementById(`lluvia-${prefix}-speed-bar`);
        if (!bar) return;

        const segments = bar.querySelectorAll('.speed-segment');
        segments.forEach(segment => {
            const val = parseInt(segment.dataset.val);
            if (val < value) {
                segment.className = 'speed-segment filled';
            } else if (val === value) {
                segment.className = 'speed-segment active-val';
            } else {
                segment.className = 'speed-segment';
            }
        });
    },

    goToFinalConfig(mode) {
        this.state.mode = mode;
        this.state.config = {};

        if (mode === 'basic') {
            const useAdd = document.getElementById('chk-add').checked;
            const useSub = document.getElementById('chk-sub').checked;
            const useMul = document.getElementById('chk-mul').checked;
            const useDiv = document.getElementById('chk-div').checked;

            if (!useAdd && !useSub && !useMul && !useDiv) {
                alert("Selecciona al menos una operación");
                return;
            }

            if (useAdd) {
                this.state.config.add = {
                    count: parseInt(document.getElementById('add-count').value) || 2,
                    digits: parseInt(document.getElementById('add-digits').value) || 1
                };
            }
            if (useSub) {
                this.state.config.sub = {
                    digits1: parseInt(document.getElementById('sub-digits-1').value) || 1,
                    digits2: parseInt(document.getElementById('sub-digits-2').value) || 1
                };
            }
            if (useMul) {
                this.state.config.mul = {
                    digits1: parseInt(document.getElementById('mul-digits-1').value) || 1,
                    digits2: parseInt(document.getElementById('mul-digits-2').value) || 1
                };
            }
            if (useDiv) {
                this.state.config.div = {
                    dividendDigits: parseInt(document.getElementById('div-dividend').value) || 2,
                    divisorDigits: parseInt(document.getElementById('div-divisor').value) || 1,
                    exact: true
                };
            }
        } else if (mode === 'tables') {
            const selected = Array.from(document.querySelectorAll('#screen-tables .table-chk.selected')).map(el => parseInt(el.dataset.table));
            if (selected.length === 0) {
                alert("Selecciona al menos una tabla");
                return;
            }
            this.state.config.tables = selected;
        } else if (mode === 'combined') {
            const useAdd = document.getElementById('chk-comb-add').checked;
            const useSub = document.getElementById('chk-comb-sub').checked;
            const useMul = document.getElementById('chk-comb-mul').checked;
            const useDiv = document.getElementById('chk-comb-div').checked;

            if (!useAdd && !useSub && !useMul && !useDiv) {
                alert("Selecciona al menos una operación");
                return;
            }

            this.state.config.combined = {
                ops: [],
                count: parseInt(document.getElementById('comb-count').value) || 3,
                useBrackets: document.getElementById('chk-brackets').checked
            };

            if (useAdd) this.state.config.combined.ops.push('+');
            if (useSub) this.state.config.combined.ops.push('-');
            if (useMul) this.state.config.combined.ops.push('*');
            if (useDiv) this.state.config.combined.ops.push('/');
        }

        let maxLevels = 20;
        let levelsLabel = "Niveles (5-20):";
        
        if (mode === 'tables') {
            maxLevels = this.state.config.tables.length * 11;
            levelsLabel = `Niveles (Máx ${maxLevels}):`;
        }

        const levelsInput = document.getElementById('game-levels');
        if (levelsInput) {
            levelsInput.max = maxLevels;
            if (parseInt(levelsInput.value) > maxLevels) {
                levelsInput.value = maxLevels;
            }
            const levelsSpan = levelsInput.parentElement.querySelector('span');
            if (levelsSpan) {
                levelsSpan.textContent = levelsLabel;
            }
        }

        this.navigate('screen-final-config');
    },

    goBackFromFinal() {
        if (this.state.mode === 'basic') this.navigate('screen-basic-ops');
        else if (this.state.mode === 'tables') this.navigate('screen-tables');
        else if (this.state.mode === 'combined') this.navigate('screen-combined');
    },

    setEnemies(val) {
        this.state.enemiesMode = val;
        const ids = ['btn-enemy-0', 'btn-enemy-2', 'btn-enemy-3', 'btn-enemy-4', 'btn-enemy-5', 'btn-enemy-prog'];
        ids.forEach(id => {
            let el = document.getElementById(id);
            if(el) el.classList.remove('selected');
        });
        if (val === 'prog') document.getElementById('btn-enemy-prog').classList.add('selected');
        else document.getElementById(`btn-enemy-${val}`).classList.add('selected');
    },

    setTime(val) {
        this.state.timePerLevel = val;
        const ids = [0, 30, 45, 60, 75, 90, 105, 120];
        ids.forEach(time => {
            let el = document.getElementById(`btn-time-${time}`);
            if(el) el.classList.remove('selected');
        });
        let selectedEl = document.getElementById(`btn-time-${val}`);
        if(selectedEl) selectedEl.classList.add('selected');
    },

    enforceConstraints() {
        let sub1 = document.getElementById('sub-digits-1');
        let sub2 = document.getElementById('sub-digits-2');
        if (sub1 && sub2) {
            if (parseInt(sub2.value) > parseInt(sub1.value)) sub2.value = sub1.value;
            sub2.max = sub1.value;
        }

        let mul1 = document.getElementById('mul-digits-1');
        let mul2 = document.getElementById('mul-digits-2');
        if (mul1 && mul2) {
            if (parseInt(mul2.value) > parseInt(mul1.value)) mul2.value = mul1.value;
            mul2.max = mul1.value;
        }

        let div1 = document.getElementById('div-dividend');
        let div2 = document.getElementById('div-divisor');
        if (div1 && div2) {
            if (parseInt(div2.value) > parseInt(div1.value)) div2.value = div1.value;
            div2.max = div1.value;
        }
    },

    toggleLluviaConfig(op) {
        const isChecked = document.getElementById(`chk-lluvia-${op}`).checked;
        const panel = document.getElementById(`config-lluvia-${op}`);
        if (isChecked) {
            panel.classList.remove('hidden');
        } else {
            panel.classList.add('hidden');
        }
    },

    enforceLluviaConstraints() {
        let sub1 = document.getElementById('lluvia-sub-digits-1');
        let sub2 = document.getElementById('lluvia-sub-digits-2');
        if (sub1 && sub2) {
            if (parseInt(sub2.value) > parseInt(sub1.value)) sub2.value = sub1.value;
            sub2.max = sub1.value;
        }

        let mul1 = document.getElementById('lluvia-mul-digits-1');
        let mul2 = document.getElementById('lluvia-mul-digits-2');
        if (mul1 && mul2) {
            if (parseInt(mul2.value) > parseInt(mul1.value)) mul2.value = mul1.value;
            mul2.max = mul1.value;
        }

        let div1 = document.getElementById('lluvia-div-dividend');
        let div2 = document.getElementById('lluvia-div-divisor');
        if (div1 && div2) {
            if (parseInt(div2.value) > parseInt(div1.value)) div2.value = div1.value;
            div2.max = div1.value;
        }
    },

    startLluviaGame(difficulty) {
        this.state.mode = 'lluvia';
        this.state.usedQuestions = [];
        this.state.stats = { correct: 0, wrong: 0, history: [] };

        document.getElementById('ui-layer').classList.remove('active');
        document.getElementById('lluvia-game-layer').classList.remove('hidden');
        
        if (window.lluviaGame) {
            window.lluviaGame.start(difficulty);
        }
    },

    startCustomLluviaGame() {
        const useAdd = document.getElementById('chk-lluvia-add').checked;
        const useSub = document.getElementById('chk-lluvia-sub').checked;
        const useMul = document.getElementById('chk-lluvia-mul').checked;
        const useDiv = document.getElementById('chk-lluvia-div').checked;

        if (!useAdd && !useSub && !useMul && !useDiv) {
            alert("Selecciona al menos una operación");
            return;
          }

        const livesInput = document.getElementById('lluvia-lives');
        let lives = parseInt(livesInput.value) || 5;
        if (lives < 1) lives = 1;
        if (lives > 10) lives = 10;

        const timeInput = document.getElementById('lluvia-time');
        let time = parseInt(timeInput.value) || 90;
        if (time < 10) time = 10;
        if (time > 600) time = 600;

        const config = {
            ops: [],
            lives: lives,
            time: time,
            speed: this.state.lluviaBasicSpeed || 5
        };

        if (useAdd) {
            config.ops.push('add');
            config.add = {
                count: parseInt(document.getElementById('lluvia-add-count').value) || 2,
                digits: parseInt(document.getElementById('lluvia-add-digits').value) || 1
            };
        }
        if (useSub) {
            config.ops.push('sub');
            config.sub = {
                digits1: parseInt(document.getElementById('lluvia-sub-digits-1').value) || 1,
                digits2: parseInt(document.getElementById('lluvia-sub-digits-2').value) || 1
            };
        }
        if (useMul) {
            config.ops.push('mul');
            config.mul = {
                digits1: parseInt(document.getElementById('lluvia-mul-digits-1').value) || 1,
                digits2: parseInt(document.getElementById('lluvia-mul-digits-2').value) || 1
            };
        }
        if (useDiv) {
            config.ops.push('div');
            config.div = {
                dividendDigits: parseInt(document.getElementById('lluvia-div-dividend').value) || 2,
                divisorDigits: parseInt(document.getElementById('lluvia-div-divisor').value) || 1
            };
        }

        this.state.mode = 'lluvia';
        this.state.usedQuestions = [];
        this.state.stats = { correct: 0, wrong: 0, history: [] };

        document.getElementById('ui-layer').classList.remove('active');
        document.getElementById('lluvia-game-layer').classList.remove('hidden');

        if (window.lluviaGame) {
            window.lluviaGame.start(config);
        }
    },

    startCustomLluviaTablesGame() {
        const selected = Array.from(document.querySelectorAll('#lluvia-tables-grid .table-chk.selected')).map(el => parseInt(el.dataset.table));
        if (selected.length === 0) {
            alert(currentLang === 'es' ? "Selecciona al menos una tabla" : "Select at least one table");
            return;
        }

        const livesInput = document.getElementById('lluvia-tables-lives');
        let lives = parseInt(livesInput.value) || 5;
        if (lives < 1) lives = 1;
        if (lives > 10) lives = 10;

        const timeInput = document.getElementById('lluvia-tables-time');
        let time = parseInt(timeInput.value) || 90;
        if (time < 10) time = 10;
        if (time > 600) time = 600;

        const config = {
            mode: 'tables',
            tables: selected,
            lives: lives,
            time: time,
            speed: this.state.lluviaTablesSpeed || 5
        };

        this.state.mode = 'lluvia';
        this.state.usedQuestions = [];
        this.state.stats = { correct: 0, wrong: 0, history: [] };

        document.getElementById('ui-layer').classList.remove('active');
        document.getElementById('lluvia-game-layer').classList.remove('hidden');

        if (window.lluviaGame) {
            window.lluviaGame.start(config);
        }
    },

    startFastGameSetup() {
        this.state.mode = 'fast';
        this.state.fastGamePhase = 0;
        this.state.fastGameLevelInPhase = 1;
        this.state.activePowerups = [];
        this.state.levels = 60; // 6 phases * 10 levels
        this.state.startingLives = 5;
        this.state.usedQuestions = [];
        this.state.stats = { correct: 0, wrong: 0, history: [] };

        this.showPowerupSelection();
    },

    showPhaseSummary() {
        document.getElementById('game-layer').classList.add('hidden');
        document.getElementById('ui-layer').classList.add('active');
        this.navigate('screen-phase-summary');

        const historyList = document.getElementById('phase-history');
        historyList.innerHTML = '';
        if (this.state.stats && this.state.stats.history) {
            // Get only the last 10
            const phaseHistory = this.state.stats.history.slice(-10);
            phaseHistory.forEach(item => {
                const li = document.createElement('li');
                li.style.padding = '0.5rem 0';
                li.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                li.innerHTML = `<span>${item.q}</span> = <strong style="color: var(--tertiary);">${item.a}</strong>`;
                historyList.appendChild(li);
            });
        }
    },

    showPowerupSelection() {
        this.selectedPowerupId = null;
        document.getElementById('powerup-nav').style.display = 'none';
        
        const phaseTitle = document.getElementById('powerup-phase-title');
        if (phaseTitle) {
            phaseTitle.textContent = `Fase ${this.state.fastGamePhase + 1}`;
        }
        
        const backBtn = document.getElementById('btn-back-powerups');
        if (backBtn) {
            if (this.state.fastGamePhase === 0) {
                backBtn.style.display = 'block';
            } else {
                backBtn.style.display = 'none';
            }
        }
        
        const container = document.getElementById('powerup-options');
        container.innerHTML = '';
        
        let available = [...powerupsList];
        let chosen = [];
        for(let i=0; i<3; i++) {
            let idx = Math.floor(Math.random() * available.length);
            chosen.push(available[idx]);
            available.splice(idx, 1);
        }

        chosen.forEach(p => {
            const card = document.createElement('div');
            card.className = 'powerup-card';
            card.onclick = () => {
                document.querySelectorAll('.powerup-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.selectedPowerupId = p.id;
                document.getElementById('powerup-nav').style.display = 'flex';
            };

            const img = document.createElement('img');
            img.src = p.img;
            img.className = 'powerup-img';
            img.onerror = () => { img.src = 'img/arrow.jpg'; };

            const title = document.createElement('div');
            title.className = 'powerup-title';
            title.dataset.i18nKey = p.nameKey;
            title.textContent = i18n[currentLang][p.nameKey];

            const desc = document.createElement('div');
            desc.className = 'powerup-desc';
            desc.dataset.i18nKey = p.descKey;
            desc.textContent = i18n[currentLang][p.descKey];

            card.appendChild(img);
            card.appendChild(title);
            card.appendChild(desc);
            container.appendChild(card);
        });

        this.navigate('screen-powerups');
    },

    startNextPhase() {
        if (!this.selectedPowerupId) return;
        
        this.state.fastGamePhase++;
        this.state.fastGameLevelInPhase = 1;
        this.state.activePowerups.push(this.selectedPowerupId);
        
        document.getElementById('ui-layer').classList.remove('active');
        document.getElementById('game-layer').classList.remove('hidden');
        if (window.game) {
            if (this.state.fastGamePhase === 1) {
                window.game.start(this.state);
            } else {
                window.game.loadLevel();
                window.game.paused = false;
            }
            window.game.applyPowerup(this.selectedPowerupId);
        }
    },

    startGame() {
        const levelsInput = document.getElementById('game-levels');
        let maxLevels = parseInt(levelsInput.max) || 20;
        let levels = parseInt(levelsInput.value) || 5;
        
        if (levels < 5 && maxLevels >= 5) levels = 5;
        else if (levels < 1) levels = 1;
        if (levels > maxLevels) levels = maxLevels;

        const livesInput = document.getElementById('game-lives');
        let startingLives = parseInt(livesInput.value) || 5;
        if (startingLives < 1) startingLives = 1;
        if (startingLives > 10) startingLives = 10;

        let time = this.state.timePerLevel;

        this.state.levels = levels;
        this.state.startingLives = startingLives;
        this.state.timePerLevel = time;
        this.state.usedQuestions = []; // Reset for new game
        this.state.stats = { correct: 0, wrong: 0, history: [] };

        // Hide UI and show Game
        document.getElementById('ui-layer').classList.remove('active');
        document.getElementById('game-layer').classList.remove('hidden');

        // Start game engine
        if (window.game) {
            window.game.start(this.state);
        }
    },

    showLevelComplete(question, answer) {
        document.getElementById('game-layer').classList.add('hidden');
        document.getElementById('ui-layer').classList.add('active');
        this.navigate('screen-level-complete');

        document.getElementById('level-complete-op').textContent = question;
        document.getElementById('level-complete-ans').textContent = answer;
    },

    goToNextLevel() {
        if (this.state.mode === 'fast') {
            this.state.fastGameLevelInPhase++;
            if (this.state.fastGameLevelInPhase > 10) {
                if (window.game) {
                    window.game.clearPhasePowerups();
                }
                this.showPhaseSummary();
                return;
            }
        }

        document.getElementById('ui-layer').classList.remove('active');
        document.getElementById('game-layer').classList.remove('hidden');
        if (window.game) {
            window.game.resumeNextLevel();
        }
    },

    showResult(won, reason) {
        document.getElementById('game-layer').classList.add('hidden');
        document.getElementById('lluvia-game-layer').classList.add('hidden');
        document.getElementById('ui-layer').classList.add('active');
        this.navigate('screen-result');

        const title = document.getElementById('result-title');
        const msg = document.getElementById('result-message');

        if (won) {
            title.textContent = "¡Victoria!";
            title.style.color = 'var(--secondary)';
        } else {
            title.textContent = "Fin del Juego";
            title.style.color = 'var(--primary)';
        }

        const reasons = {
            outOfTime: "Se acabó el tiempo.",
            outOfLives: "Te quedaste sin vidas.",
            gameCompleted: "¡Has completado todos los niveles!"
        };

        if (!won && (reason === 'outOfTime' || reason === 'outOfLives')) {
            if (this.state.mode === 'lluvia') {
                msg.textContent = reasons[reason] || '';
            } else if (window.game) {
                let compLevels = window.game.currentLevel - 1;
                let totalLevels = window.game.state.levels;
                let extra = ` Completaste ${compLevels} de ${totalLevels} niveles.`;
                msg.textContent = (reasons[reason] || '') + extra;
            }
        } else {
            msg.textContent = reasons[reason] || '';
        }

        // Populating Stats
        if (this.state.stats) {
            document.getElementById('stat-correct').textContent = this.state.stats.correct;
            document.getElementById('stat-wrong').textContent = this.state.stats.wrong;
            if (this.state.mode === 'lluvia' && window.lluviaGame) {
                document.getElementById('stat-lives').textContent = window.lluviaGame.lives;
            } else if (window.game) {
                document.getElementById('stat-lives').textContent = window.game.lives;
            }

            const historyList = document.getElementById('stat-history');
            historyList.innerHTML = '';
            this.state.stats.history.forEach(item => {
                const li = document.createElement('li');
                li.style.padding = '0.5rem 0';
                li.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                li.innerHTML = `<span>${item.q}</span> = <strong style="color: var(--tertiary);">${item.a}</strong>`;
                historyList.appendChild(li);
            });
        }
    },

    playAgain() {
        this.state.usedQuestions = [];
        this.state.stats = { correct: 0, wrong: 0, history: [] };
        
        if (this.state.mode === 'lluvia') {
            document.getElementById('ui-layer').classList.remove('active');
            document.getElementById('lluvia-game-layer').classList.remove('hidden');
            if (window.lluviaGame) {
                window.lluviaGame.start(window.lluviaGame.initialDifficultyOrConfig);
            }
            return;
        }

        if (this.state.mode === 'fast') {
            document.getElementById('game-layer').classList.add('hidden');
            document.getElementById('ui-layer').classList.add('active');
            this.startFastGameSetup();
            return;
        }

        document.getElementById('ui-layer').classList.remove('active');
        document.getElementById('game-layer').classList.remove('hidden');
        
        if (window.game) {
            window.game.start(this.state);
        }
    },

    resetToMain() {
        document.getElementById('game-layer').classList.add('hidden');
        document.getElementById('lluvia-game-layer').classList.add('hidden');
        document.getElementById('ui-layer').classList.add('active');
        if (window.game && window.game.gameLoopRef) {
            cancelAnimationFrame(window.game.gameLoopRef);
            window.game.gameLoopRef = null;
        }
        if (window.lluviaGame && window.lluviaGame.gameLoopRef) {
            cancelAnimationFrame(window.lluviaGame.gameLoopRef);
            window.lluviaGame.gameLoopRef = null;
        }
        this.navigate('screen-main');
    }
};

window.onload = () => {
    app.init();
};
