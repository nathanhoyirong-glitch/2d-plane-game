// Main Game Engine

class FlightSimulator {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.canvas.width = 1200;
        this.canvas.height = 600;

        this.graphics = new Graphics(this.canvas);
        this.plane = new Plane(100, 300);
        this.keys = {};
        this.gameState = 'playing';
        this.score = 0;
        this.landingsCompleted = 0;
        this.secretLevelUnlocked = false;
        this.currentLevel = 1;

        // Setup runways
        this.runways = [
            { x: 100, y: 500, width: 200, height: 50, name: 'RWY 1', landed: false },
            { x: 600, y: 500, width: 200, height: 50, name: 'RWY 2', landed: false },
            { x: 1000, y: 500, width: 180, height: 50, name: 'RWY 3', landed: false },
        ];

        this.setupEventListeners();
        this.gameLoop();
    }

    setupEventListeners() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toUpperCase()] = true;

            if (e.key === 'r' || e.key === 'R') {
                this.resetPlane();
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toUpperCase()] = false;
        });
    }

    handleInput() {
        // Throttle control
        if (this.keys[' ']) {
            this.plane.adjustThrottle(0.02);
        } else {
            this.plane.adjustThrottle(-0.01);
        }

        // Pitch control
        if (this.keys['ARROWUP'] || this.keys['W']) {
            this.plane.adjustPitch(1);
        }
        if (this.keys['ARROWDOWN'] || this.keys['S']) {
            this.plane.adjustPitch(-1);
        }

        // Yaw control (roll + heading)
        if (this.keys['ARROWLEFT'] || this.keys['A']) {
            this.plane.adjustYaw(-1);
        }
        if (this.keys['ARROWRIGHT'] || this.keys['D']) {
            this.plane.adjustYaw(1);
        }
    }

    checkRunwayCollision() {
        const planeRect = {
            x: this.plane.x - this.plane.width / 2,
            y: this.plane.y - this.plane.height / 2,
            w: this.plane.width,
            h: this.plane.height,
        };

        this.runways.forEach((runway, idx) => {
            const collision =
                planeRect.x < runway.x + runway.width &&
                planeRect.x + planeRect.w > runway.x &&
                planeRect.y < runway.y + runway.height &&
                planeRect.y + planeRect.h > runway.y;

            if (collision && this.plane.y >= runway.y) {
                if (this.plane.speed < 50 && !runway.landed) {
                    runway.landed = true;
                    this.landingsCompleted++;
                    this.score += Math.round((50 - this.plane.speed) * 10);
                    this.updateStatus(`✓ Landed at ${runway.name}! Speed: ${Math.round(this.plane.speed)} kts`);

                    if (this.landingsCompleted === 3 && !this.secretLevelUnlocked) {
                        this.unlockSecretLevel();
                    }
                } else if (this.plane.speed >= 50) {
                    this.updateStatus(`✗ Too fast to land! Speed: ${Math.round(this.plane.speed)} kts`);
                }
            }
        });
    }

    unlockSecretLevel() {
        this.secretLevelUnlocked = true;
        this.updateStatus('🔓 SECRET LEVEL UNLOCKED! Press R to go to secret runway!');
        document.getElementById('secret-hint').style.display = 'block';
    }

    loadSecretLevel() {
        // Secret level: narrow runway with strong wind
        this.runways = [
            { x: 500, y: 200, width: 100, height: 50, name: 'SECRET', landed: false },
        ];
        this.plane.reset(100, 100);
        this.currentLevel = 'SECRET';
        this.updateStatus('Secret Level: Extreme Challenge! Narrow runway + Wind effects');
    }

    resetPlane() {
        if (this.secretLevelUnlocked && this.currentLevel !== 'SECRET') {
            this.loadSecretLevel();
        } else if (this.currentLevel === 'SECRET') {
            this.currentLevel = 1;
            this.setupDefaultLevel();
        } else {
            this.setupDefaultLevel();
        }
    }

    setupDefaultLevel() {
        this.runways = [
            { x: 100, y: 500, width: 200, height: 50, name: 'RWY 1', landed: false },
            { x: 600, y: 500, width: 200, height: 50, name: 'RWY 2', landed: false },
            { x: 1000, y: 500, width: 180, height: 50, name: 'RWY 3', landed: false },
        ];
        this.plane.reset(100, 300);
    }

    updateStatus(message) {
        document.getElementById('status-text').textContent = message;
    }

    updateHUD() {
        document.getElementById('altitude').textContent = Math.round(this.plane.getAltitude()) + ' ft';
        document.getElementById('speed').textContent = Math.round(this.plane.speed) + ' kts';
        document.getElementById('pitch').textContent = Math.round(this.plane.pitch) + '°';
        document.getElementById('fuel').textContent = Math.round(this.plane.fuel) + '%';
        document.getElementById('heading').textContent = Math.round(this.plane.getHeading()) + '°';

        // Fuel warning
        if (this.plane.fuel < 20) {
            document.getElementById('fuel').style.color = '#ff0000';
        } else if (this.plane.fuel < 40) {
            document.getElementById('fuel').style.color = '#ffaa00';
        } else {
            document.getElementById('fuel').style.color = '#00ff00';
        }

        // Crash/stall warning
        if (this.plane.speed < this.plane.minSpeed) {
            document.getElementById('status-text').style.color = '#ff0000';
        } else {
            document.getElementById('status-text').style.color = '#ff4400';
        }
    }

    render() {
        this.graphics.clear();
        this.graphics.drawClouds(0);
        this.graphics.drawGround();
        this.graphics.drawHorizonLine(this.plane);
        this.graphics.drawRunways(this.runways);
        this.graphics.drawPlane(this.plane);
        this.graphics.drawAltitudeIndicator(this.plane);
        this.graphics.drawSpeedIndicator(this.plane);

        // Debug info
        const ctx = this.canvas.getContext('2d');
        ctx.fillStyle = '#00ff00';
        ctx.font = '12px Arial';
        ctx.fillText(`Level: ${this.currentLevel}`, 10, 580);
        ctx.fillText(`Landings: ${this.landingsCompleted}/3`, 150, 580);
        ctx.fillText(`Score: ${this.score}`, 350, 580);
    }

    update() {
        this.handleInput();
        this.plane.update();
        this.checkRunwayCollision();

        // Fuel emergency
        if (this.plane.fuel <= 0) {
            this.updateStatus('EMERGENCY: Out of fuel! Gliding to landing...');
        }

        // Ground collision with hard landing
        if (this.plane.y >= 550) {
            if (this.plane.speed > 100) {
                this.updateStatus('CRASH! Too fast!');
            }
        }
    }

    gameLoop() {
        this.update();
        this.render();
        this.updateHUD();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Start the game when the page loads
window.addEventListener('load', () => {
    new FlightSimulator();
});