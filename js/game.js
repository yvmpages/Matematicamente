class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.lastTime = 0;
        this.timer = 0;
        
        this.keys = { w: false, a: false, s: false, d: false, arrowup: false, arrowdown: false, arrowleft: false, arrowright: false };
        
        this.state = null; // From app.state
        this.currentLevel = 1;
        this.lives = 5;
        
        this.player = { x: 0, y: 0, size: 20, speed: 250, color: '#4ECDC4' };
        this.enemies = [];
        this.rooms = []; // Solid blocks
        this.doors = []; // Interactable entrances
        this.obstacles = []; // Solid obstacles
        
        this.problem = null;
        this.gameLoopRef = null;
        
        this.paused = false;
        this.userPaused = false;
        this.countdownTimer = 0;
        this.invulnerabilityTimer = 0;
        
        this.enemyImg = new Image();
        this.enemyImg.src = 'img/arrow.jpg';
        
        this.bindEvents();
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            if (this.keys.hasOwnProperty(key)) {
                this.keys[key] = true;
            }
            if (key === 'p') {
                this.togglePause();
            }
        });
        window.addEventListener('keyup', (e) => {
            if (this.keys.hasOwnProperty(e.key.toLowerCase())) {
                this.keys[e.key.toLowerCase()] = false;
            }
        });
    }

    resize() {
        const container = this.canvas.parentElement;
        if (container) {
            this.canvas.width = container.clientWidth;
            this.canvas.height = container.clientHeight;
            this.initMap(); // Re-calculate positions
        }
    }

    start(appState) {
        this.state = appState;
        this.currentLevel = 1;
        this.maxLives = 5;
        this.lives = this.state.startingLives || 5;
        
        if (this.state.mode === 'fast') {
            // Apply fast game settings
            const phase = this.state.fastGamePhase;
            if (phase === 1) { this.state.timePerLevel = 30; this.state.enemiesMode = 2; }
            else if (phase === 2) { this.state.timePerLevel = 45; this.state.enemiesMode = 2; }
            else if (phase === 3) { this.state.timePerLevel = 45; this.state.enemiesMode = 3; }
            else if (phase === 4) { this.state.timePerLevel = 60; this.state.enemiesMode = 3; }
            else if (phase === 5) { this.state.timePerLevel = 75; this.state.enemiesMode = 4; }
            else if (phase === 6) { this.state.timePerLevel = 90; this.state.enemiesMode = 5; }
        }

        this.hasShield = false;
        this.hasAgileStep = false;
        this.stunUses = 0;
        
        this.resize();
        this.loadLevel();
        
        if (this.gameLoopRef) cancelAnimationFrame(this.gameLoopRef);
        this.lastTime = performance.now();
        this.gameLoopRef = requestAnimationFrame((t) => this.loop(t));
    }

    loadLevel() {
        // Reset player to exact center
        this.player.x = this.canvas.width / 2;
        this.player.y = this.canvas.height / 2;
        
        this.timer = this.state.timePerLevel;
        this.updateHUD();
        
        // Generate problem
        this.problem = mathEngine.generateProblem(this.state);
        this.state.stats.history.push({ q: this.problem.question, a: this.problem.answer });
        
        // Start countdown
        this.countdownTimer = 3.99;
        document.getElementById('current-question').textContent = '...';
        
        this.initMap();
        this.spawnEnemies();
    }

    initMap() {
        const cw = this.canvas.width;
        const ch = this.canvas.height;
        
        const padX = Math.max(60, cw * 0.08);
        const padY = Math.max(60, ch * 0.08);
        const corridorX = Math.max(60, cw * 0.08); // space between rooms
        const corridorY = Math.max(80, ch * 0.2); // center horizontal corridor
        
        const roomW = (cw - padX*2 - corridorX*2) / 3;
        const roomH = (ch - padY*2 - corridorY) / 2;
        
        const doorW = Math.min(80, roomW * 0.4);
        const doorH = 30; // depth of the door
        
        this.rooms = [];
        this.doors = [];
        this.obstacles = [];
        
        let options = this.problem ? [...this.problem.options] : [0,0,0,0,0,0];

        const roomConfigs = [
            { row: 0, col: 0, edge: 'top', doorPos: 0.6, obstacles: [{edge: 'bottom', pos: 0.4}] },
            { row: 0, col: 1, edge: 'right', doorPos: 0.5, obstacles: [{edge: 'left', pos: 0.1}, {edge: 'bottom', pos: 0.9}] },
            { row: 0, col: 2, edge: 'bottom', doorPos: 0.4, obstacles: [{edge: 'right', pos: 0.5}, {edge: 'bottom', pos: 0.9}] },
            { row: 1, col: 0, edge: 'left', doorPos: 0.5, obstacles: [{edge: 'top', pos: 0.2}, {edge: 'top', pos: 0.8}, {edge: 'bottom', pos: -0.05}] },
            { row: 1, col: 1, edge: 'bottom', doorPos: 0.5, obstacles: [{edge: 'left', pos: 0.8}, {edge: 'right', pos: 0.2}] },
            { row: 1, col: 2, edge: 'right', doorPos: 0.5, obstacles: [{edge: 'left', pos: 0.9}, {edge: 'bottom', pos: 0.9}] }
        ];

        roomConfigs.forEach((cfg, idx) => {
            let rx = padX + cfg.col * (roomW + corridorX);
            let ry = padY + cfg.row * (roomH + corridorY);
            
            this.rooms.push({ x: rx, y: ry, w: roomW, h: roomH, baseColor: '#1E5276', wrongColor: '#C0392B', isWrong: false });
            
            let dx, dy, dw, dh;
            let dPos = cfg.doorPos !== undefined ? cfg.doorPos : 0.5;
            switch(cfg.edge) {
                case 'top':
                    dx = rx + roomW * dPos - doorW/2;
                    dy = ry;
                    dw = doorW;
                    dh = doorH;
                    break;
                case 'bottom':
                    dx = rx + roomW * dPos - doorW/2;
                    dy = ry + roomH - doorH;
                    dw = doorW;
                    dh = doorH;
                    break;
                case 'left':
                    dx = rx;
                    dy = ry + roomH * dPos - doorW/2;
                    dw = doorH;
                    dh = doorW;
                    break;
                case 'right':
                    dx = rx + roomW - doorH;
                    dy = ry + roomH * dPos - doorW/2;
                    dw = doorH;
                    dh = doorW;
                    break;
            }

            this.doors.push({
                x: dx,
                y: dy,
                w: dw,
                h: dh,
                val: options.pop(),
                color: '#E67E22',
                isLocked: false,
                roomIndex: idx
            });

            // Process obstacles
            if (cfg.obstacles) {
                cfg.obstacles.forEach(obs => {
                    let ox, oy;
                    let ow = 25, oh = 25; // Size of grey obstacles
                    switch(obs.edge) {
                        case 'top':
                            ox = rx + roomW * obs.pos - ow/2;
                            oy = ry - oh; // Stick out upwards
                            break;
                        case 'bottom':
                            ox = rx + roomW * obs.pos - ow/2;
                            oy = ry + roomH; // Stick out downwards
                            break;
                        case 'left':
                            ox = rx - ow; // Stick out leftwards
                            oy = ry + roomH * obs.pos - oh/2;
                            break;
                        case 'right':
                            ox = rx + roomW; // Stick out rightwards
                            oy = ry + roomH * obs.pos - oh/2;
                            break;
                    }
                    this.obstacles.push({ x: ox, y: oy, w: ow, h: oh });
                });
            }
        });
    }

    spawnEnemies() {
        this.enemies = [];
        
        let eMode = this.state.enemiesMode;
        if (eMode === 0) return; // No enemies
        
        let count = 0;
        if (eMode === 'prog') {
            // Progresivo: scales from 2 to 5 based on current level vs total levels
            let progress = (this.currentLevel - 1) / Math.max(1, this.state.levels - 1);
            count = 2 + Math.floor(progress * 3); // 2 to 5
        } else {
            count = parseInt(eMode) || 2;
        }
        
        for(let i=0; i<count; i++) {
            let ex, ey;
            let validSpawn = false;
            let attempts = 0;
            
            while (!validSpawn && attempts < 100) {
                attempts++;
                ex = Math.random() * (this.canvas.width - 40) + 20;
                ey = Math.random() * (this.canvas.height - 40) + 20;
                
                // Must be far from player
                let distToPlayer = Math.hypot(this.player.x - ex, this.player.y - ey);
                if (distToPlayer > 300) {
                    // Must be far from other enemies
                    let distToEnemies = true;
                    for (let en of this.enemies) {
                        if (Math.hypot(en.x - ex, en.y - ey) < 150) {
                            distToEnemies = false;
                            break;
                        }
                    }
                    
                    if (distToEnemies) {
                        // Must not be inside a room
                        if (!this.checkCollision(ex, ey, 25)) {
                            validSpawn = true;
                        }
                    }
                }
            }

            if (validSpawn) {
                this.enemies.push({
                    x: ex,
                    y: ey,
                    size: 20, // slightly smaller to navigate corridors easily
                    speed: 100 + (this.currentLevel * 5),
                    color: '#FFE66D',
                    state: 'patrol',
                    chaseTimer: 0,
                    dx: Math.random() > 0.5 ? 1 : -1,
                    dy: Math.random() > 0.5 ? 1 : -1
                });
            }
        }
    }

    checkCollision(x, y, size) {
        let l1 = x - size/2;
        let r1 = x + size/2;
        let t1 = y - size/2;
        let b1 = y + size/2;

        for (let room of this.rooms) {
            // Check intersection with room
            if (l1 < room.x + room.w && r1 > room.x && t1 < room.y + room.h && b1 > room.y) {
                return true;
            }
        }
        for (let obs of this.obstacles) {
            // Check intersection with obstacle
            if (l1 < obs.x + obs.w && r1 > obs.x && t1 < obs.y + obs.h && b1 > obs.y) {
                return true;
            }
        }
        return false;
    }

    updateHUD() {
        const phaseContainer = document.getElementById('hud-phase-container');
        if (this.state.mode === 'fast') {
            if (phaseContainer) {
                phaseContainer.style.display = 'flex';
                document.getElementById('hud-phase').textContent = this.state.fastGamePhase;
            }
            document.getElementById('hud-level').textContent = this.currentLevel;
            document.getElementById('hud-total-levels').textContent = this.state.fastGamePhase * 10;
        } else {
            if (phaseContainer) phaseContainer.style.display = 'none';
            document.getElementById('hud-level').textContent = this.currentLevel;
            document.getElementById('hud-total-levels').textContent = this.state.levels;
        }
        
        if (this.state.timePerLevel > 0) {
            let timeInt = Math.ceil(this.timer);
            let mins = Math.floor(timeInt / 60);
            let secs = timeInt % 60;
            document.getElementById('hud-time').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        } else {
            document.getElementById('hud-time').textContent = '∞';
        }
        
        let hearts = '';
        for(let i=0; i<this.lives; i++) hearts += '❤️';
        document.getElementById('hud-lives').textContent = hearts;

        const stunHud = document.getElementById('hud-stun');
        if (stunHud) {
            if (this.state && this.state.activePowerups && this.state.activePowerups.includes('stun')) {
                stunHud.style.display = 'flex';
                document.getElementById('hud-stun-uses').textContent = this.stunUses !== undefined ? this.stunUses : 0;
            } else {
                stunHud.style.display = 'none';
            }
        }
    }

    loop(timestamp) {
        const dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        this.update(dt);
        this.draw();

        if (this.lives > 0 && (this.timer > 0 || this.state.timePerLevel === 0) && this.currentLevel <= this.state.levels) {
            this.gameLoopRef = requestAnimationFrame((t) => this.loop(t));
        }
    }

    update(dt) {
        if (this.paused || this.userPaused) return;

        if (this.countdownTimer > 0) {
            this.countdownTimer -= dt;
            if (this.countdownTimer <= 0) {
                document.getElementById('current-question').textContent = this.problem.question;
            }
            return;
        }

        if (this.invulnerabilityTimer > 0) {
            this.invulnerabilityTimer -= dt;
        }

        // Timer
        if (this.state.timePerLevel > 0) {
            this.timer -= dt;
            if (this.timer <= 0) {
                this.endGame(false, 'outOfTime');
                return;
            }
        }
        this.updateHUD();

        // Player Movement (Slide and collide)
        let dx = 0; let dy = 0;
        if (this.keys.w || this.keys.arrowup) dy -= 1;
        if (this.keys.s || this.keys.arrowdown) dy += 1;
        if (this.keys.a || this.keys.arrowleft) dx -= 1;
        if (this.keys.d || this.keys.arrowright) dx += 1;

        if (dx !== 0 && dy !== 0) {
            const length = Math.sqrt(dx*dx + dy*dy);
            dx /= length;
            dy /= length;
        }

        const pSpeed = this.hasAgileStep ? this.player.speed * 1.5 : this.player.speed;

        // Apply X movement
        let newPx = this.player.x + dx * pSpeed * dt;
        newPx = Math.max(this.player.size, Math.min(this.canvas.width - this.player.size, newPx));
        if (!this.checkCollision(newPx, this.player.y, this.player.size)) {
            this.player.x = newPx;
        }

        // Apply Y movement
        let newPy = this.player.y + dy * pSpeed * dt;
        newPy = Math.max(this.player.size, Math.min(this.canvas.height - this.player.size, newPy));
        if (!this.checkCollision(this.player.x, newPy, this.player.size)) {
            this.player.y = newPy;
        }

        // Enemies AI
        this.enemies.forEach(en => {
            const distToPlayer = Math.hypot(this.player.x - en.x, this.player.y - en.y);
            
            if (distToPlayer < 200 && en.state !== 'stunned') {
                en.state = 'chase';
                en.chaseTimer = 10;
            }

            let eDx = 0; let eDy = 0;

            if (en.state === 'chase') {
                en.chaseTimer -= dt;
                if (en.chaseTimer <= 0 || distToPlayer > 300) {
                    en.state = 'patrol';
                } else {
                    const angle = Math.atan2(this.player.y - en.y, this.player.x - en.x);
                    eDx = Math.cos(angle);
                    eDy = Math.sin(angle);
                }
            }
            
            if (en.state === 'patrol') {
                // Normalize patrol direction just in case
                let len = Math.hypot(en.dx, en.dy);
                eDx = en.dx / len;
                eDy = en.dy / len;
            }

            let curSpeed = (en.state === 'chase') ? en.speed : (en.speed * 0.5);

            if (en.state === 'stunned') {
                en.stunTimer -= dt;
                if (en.stunTimer <= 0) {
                    en.state = 'patrol';
                }
            } else {
                // Apply X movement
                let newEx = en.x + eDx * curSpeed * dt;
                if (newEx < en.size || newEx > this.canvas.width - en.size || this.checkCollision(newEx, en.y, en.size)) {
                    if (en.state === 'patrol') en.dx *= -1; // Bounce
                    else if (en.state === 'chase') {
                        let slideDir = Math.sign(this.player.y - en.y) || 1;
                        if (!this.checkCollision(en.x, en.y + slideDir * curSpeed * dt, en.size)) {
                            en.y += slideDir * curSpeed * dt;
                        } else if (!this.checkCollision(en.x, en.y - slideDir * curSpeed * dt, en.size)) {
                            en.y -= slideDir * curSpeed * dt;
                        }
                    }
                } else {
                    en.x = newEx;
                }

                // Apply Y movement
                let newEy = en.y + eDy * curSpeed * dt;
                if (newEy < en.size || newEy > this.canvas.height - en.size || this.checkCollision(en.x, newEy, en.size)) {
                    if (en.state === 'patrol') en.dy *= -1; // Bounce
                    else if (en.state === 'chase') {
                        let slideDir = Math.sign(this.player.x - en.x) || 1;
                        if (!this.checkCollision(en.x + slideDir * curSpeed * dt, en.y, en.size)) {
                            en.x += slideDir * curSpeed * dt;
                        } else if (!this.checkCollision(en.x - slideDir * curSpeed * dt, en.y, en.size)) {
                            en.x -= slideDir * curSpeed * dt;
                        }
                    }
                } else {
                    en.y = newEy;
                }
            }

            // Player Collision
            if (distToPlayer < this.player.size/2 + en.size/2 && en.state !== 'stunned') {
                if (this.stunUses > 0) {
                    this.stunUses--;
                    en.state = 'stunned';
                    en.stunTimer = 3.0;
                    this.invulnerabilityTimer = 2.0;
                    this.updateHUD();
                }
                else if (this.invulnerabilityTimer <= 0) {
                    if (this.hasShield) {
                        this.hasShield = false;
                        this.invulnerabilityTimer = 2.0;
                        en.state = 'stunned';
                        en.stunTimer = 3.0;
                    } else {
                        this.invulnerabilityTimer = 1.5;
                        this.loseLife();
                    }
                }
            }
        });

        // Door Collision (Interactive)
        this.doors.forEach(door => {
            if (door.isLocked) return;

            let s = this.player.size / 2;
            let tol = 5; // Tolerance to allow intersection when touching flush walls
            if (this.player.x + s > door.x - tol && this.player.x - s < door.x + door.w + tol &&
                this.player.y + s > door.y - tol && this.player.y - s < door.y + door.h + tol) {
                
                if (door.val === this.problem.answer) {
                    // Correct!
                    this.state.stats.correct++;
                    this.paused = true;
                    app.showLevelComplete(this.problem.question, this.problem.answer);
                } else {
                    // Incorrect!
                    this.state.stats.wrong++;
                    this.rooms[door.roomIndex].isWrong = true;
                    door.isLocked = true; // Lock the door
                    if (this.invulnerabilityTimer <= 0) {
                        this.invulnerabilityTimer = 1.5;
                        this.loseLife();
                    } else {
                        // Push out slightly
                        this.player.y += (this.player.y < door.y) ? -10 : 10; 
                    }
                }
            }
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw Rooms
        this.rooms.forEach(room => {
            let bgGrad = this.ctx.createLinearGradient(room.x, room.y, room.x + room.w, room.y + room.h);
            if (room.isWrong) {
                bgGrad.addColorStop(0, 'rgba(192, 57, 43, 0.5)');
                bgGrad.addColorStop(1, 'rgba(146, 43, 33, 0.8)');
            } else {
                bgGrad.addColorStop(0, 'rgba(30, 82, 118, 0.5)');
                bgGrad.addColorStop(1, 'rgba(21, 67, 96, 0.8)');
            }
            this.ctx.fillStyle = bgGrad;
            this.ctx.fillRect(room.x, room.y, room.w, room.h);
            
            this.ctx.shadowBlur = 15;
            this.ctx.shadowColor = room.isWrong ? '#FF3333' : '#00FFFF';
            this.ctx.strokeStyle = room.isWrong ? '#FF3333' : '#00FFFF';
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(room.x, room.y, room.w, room.h);
            
            this.ctx.shadowBlur = 0;
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(room.x + 5, room.y + 5, room.w - 10, room.h - 10);
        });

        // Draw Obstacles
        this.obstacles.forEach(obs => {
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = '#000000';
            this.ctx.fillStyle = 'rgba(100, 100, 100, 0.9)';
            this.ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
            
            this.ctx.shadowBlur = 0;
            this.ctx.strokeStyle = '#FFFFFF';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
        });

        // Draw Doors
        this.ctx.font = '45px "Fredoka One"';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        this.doors.forEach(door => {
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = door.isLocked ? '#7F8C8D' : door.color;
            this.ctx.fillStyle = door.isLocked ? '#7F8C8D' : door.color;
            this.ctx.fillRect(door.x, door.y, door.w, door.h);
            
            this.ctx.shadowBlur = 0;
            this.ctx.strokeStyle = '#FFFFFF';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(door.x, door.y, door.w, door.h);

            this.ctx.fillStyle = '#FFFFFF';
            // Find parent room to draw text inside
            let room = this.rooms[door.roomIndex];
            this.ctx.fillText(door.val, room.x + room.w/2, room.y + room.h/2);
        });

        // Draw Player Spawn Point
        this.ctx.beginPath();
        this.ctx.arc(this.canvas.width/2, this.canvas.height/2, 10, 0, Math.PI * 2);
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fill();

        // Draw Player
        this.ctx.save();
        if (this.invulnerabilityTimer > 0 && this.countdownTimer <= 0) {
            if (Math.floor(this.invulnerabilityTimer * 10) % 2 === 0) {
                this.ctx.globalAlpha = 0.5;
            }
        }
        
        if (this.hasShield) {
            this.ctx.beginPath();
            this.ctx.arc(this.player.x, this.player.y, this.player.size/2 + 8, 0, Math.PI * 2);
            this.ctx.strokeStyle = '#FFFF00';
            this.ctx.lineWidth = 3;
            this.ctx.stroke();
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = '#FFFF00';
            this.ctx.stroke();
            this.ctx.shadowBlur = 0;
        }

        this.ctx.shadowBlur = 15;
        this.ctx.shadowColor = this.player.color;
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, this.player.size/2, 0, Math.PI * 2);
        this.ctx.fillStyle = this.player.color;
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
        this.ctx.strokeStyle = '#FFF';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        this.ctx.restore();

            // Draw Enemies
        this.enemies.forEach(en => {
            this.ctx.save();
            this.ctx.translate(en.x, en.y);
            
            let vx = 0, vy = -1;
            if (en.state === 'chase') {
                let angle = Math.atan2(this.player.y - en.y, this.player.x - en.x);
                vx = Math.cos(angle);
                vy = Math.sin(angle);
            } else if (en.state === 'patrol') {
                let len = Math.hypot(en.dx, en.dy);
                if (len !== 0) {
                    vx = en.dx / len;
                    vy = en.dy / len;
                }
            }
            // If stunned, keep facing previous direction (or up)
            
            this.ctx.rotate(Math.atan2(vy, vx));
            
            let s = en.size;
            this.ctx.beginPath();
            this.ctx.moveTo(s, 0); // Tip
            this.ctx.lineTo(-s, -s*0.8); // Top back
            this.ctx.lineTo(-s/2, 0); // Inner center
            this.ctx.lineTo(-s, s*0.8); // Bottom back
            this.ctx.closePath();
            
            let grad = this.ctx.createLinearGradient(-s, 0, s, 0);
            if (en.state === 'stunned') {
                grad.addColorStop(0, '#111111');
                grad.addColorStop(1, '#000000');
                this.ctx.shadowColor = '#000000';
            } else {
                grad.addColorStop(0, '#006600');
                grad.addColorStop(1, '#39FF14');
                this.ctx.shadowColor = '#39FF14';
            }
            
            this.ctx.shadowBlur = 10;
            this.ctx.fillStyle = grad;
            this.ctx.fill();
            
            this.ctx.shadowBlur = 0;
            this.ctx.strokeStyle = '#FFFFFF';
            this.ctx.lineWidth = 1.5;
            this.ctx.stroke();
            
            this.ctx.restore();
        });

        // Overlays
        if (this.userPaused) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.font = '60px "Fredoka One"';
            this.ctx.textAlign = 'center';
            this.ctx.fillText("Pausado", this.canvas.width/2, this.canvas.height/2);
        } else if (this.countdownTimer > 0) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = '#FFD166';
            this.ctx.font = '100px "Fredoka One"';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            let num = Math.ceil(this.countdownTimer);
            if (num > 0 && num <= 3) {
                this.ctx.fillText(num, this.canvas.width/2, this.canvas.height/2);
            }
        }
    }

    togglePause() {
        if (this.paused) return; 
        
        this.userPaused = !this.userPaused;
        
        const btn = document.querySelector('.nav-btn.btn-secondary[onclick*="togglePause"]');
        if (btn) {
            btn.textContent = this.userPaused ? "Reanudar" : "Pausar";
        }
    }

    loseLife() {
        this.lives--;
        this.updateHUD();
        
        if (this.lives <= 0) {
            this.endGame(false, 'outOfLives');
        } else {
            // Reset player to center spawn point
            this.player.x = this.canvas.width / 2;
            this.player.y = this.canvas.height / 2;
            
            // Re-spawn enemies to be far away
            this.spawnEnemies();
        }
    }

    resumeNextLevel() {
        this.paused = false;
        this.nextLevel();
    }

    nextLevel() {
        this.currentLevel++;
        if (this.currentLevel > this.state.levels) {
            this.endGame(true, 'gameCompleted');
        } else {
            this.loadLevel();
        }
    }

    endGame(won, reasonKey) {
        cancelAnimationFrame(this.gameLoopRef);
        app.showResult(won, reasonKey);
    }

    applyPowerup(id) {
        if (id === 'heal') {
            this.lives = this.maxLives;
            this.updateHUD();
        } else if (id === 'shield') {
            this.hasShield = true;
        } else if (id === 'speed') {
            this.hasAgileStep = true;
        } else if (id === 'stun') {
            this.stunUses = 3;
        } else if (id === 'extraLife') {
            this.lives = 7;
            this.maxLives = 7;
            this.updateHUD();
        }
    }

    clearPhasePowerups() {
        this.hasShield = false;
        this.hasAgileStep = false;
        this.stunUses = 0;
        if (this.maxLives === 7) {
            this.maxLives = 5;
            if (this.lives > 5) this.lives = 5;
            this.updateHUD();
        }
    }
}

window.game = new Game();
