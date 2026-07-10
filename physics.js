// Physics Engine for Flight Simulator

class Plane {
    constructor(x, y) {
        // Position
        this.x = x;
        this.y = y;
        
        // Velocity
        this.vx = 0;
        this.vy = 0;
        
        // Flight characteristics
        this.angle = 0; // Rotation in radians
        this.pitch = 0; // Nose up/down angle
        this.throttle = 0; // 0-1
        this.speed = 0; // Airspeed in knots
        
        // Physics constants
        this.maxSpeed = 200; // knots
        this.minSpeed = 30; // stall speed
        this.maxThrottle = 1;
        this.acceleration = 0.3;
        this.drag = 0.98;
        this.gravityStrength = 0.15;
        this.liftCoefficient = 0.02;
        this.maxPitch = 45; // degrees
        
        // Fuel system
        this.fuel = 100; // percentage
        this.fuelConsumption = 0.05;
        
        // Plane dimensions
        this.width = 30;
        this.height = 15;
        this.propellerRotation = 0;
        
        // Landing state
        this.isLanded = false;
        this.touchdownSpeed = 0;
        this.landingZone = null;
    }

    update() {
        if (this.fuel <= 0) {
            this.throttle = 0;
        }

        // Consume fuel based on throttle
        this.fuel -= (this.throttle * this.fuelConsumption);
        this.fuel = Math.max(0, this.fuel);

        // Calculate thrust from throttle
        const thrust = this.throttle * 0.4;
        
        // Apply thrust in direction of plane
        this.vx += Math.cos(this.angle) * thrust;
        this.vy += Math.sin(this.angle) * thrust;

        // Calculate current speed (magnitude of velocity)
        this.speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);

        // Clamp speed to max
        if (this.speed > this.maxSpeed) {
            const ratio = this.maxSpeed / this.speed;
            this.vx *= ratio;
            this.vy *= ratio;
            this.speed = this.maxSpeed;
        }

        // Apply lift based on speed and pitch
        if (this.speed > this.minSpeed) {
            const liftForce = this.speed * this.liftCoefficient * Math.sin(this.pitch * Math.PI / 180);
            const liftX = -Math.sin(this.angle) * liftForce;
            const liftY = Math.cos(this.angle) * liftForce - (this.gravityStrength * 0.7);
            
            this.vy += liftY;
            this.vx += liftX;
        } else {
            // Stall condition - nose drops
            this.pitch = Math.max(this.pitch - 1, -90);
            this.vy += this.gravityStrength * 1.5;
        }

        // Apply gravity
        this.vy += this.gravityStrength;

        // Apply drag
        this.vx *= this.drag;
        this.vy *= this.drag;

        // Update position
        this.x += this.vx;
        this.y += this.vy;

        // Update propeller rotation
        this.propellerRotation += this.throttle * 30;
        if (this.propellerRotation > 360) {
            this.propellerRotation -= 360;
        }

        // Update angle to match velocity direction
        if (this.speed > 5) {
            this.angle = Math.atan2(this.vy, this.vx);
        }

        // Crash detection - ground level
        if (this.y > 550) {
            if (this.speed > 80) {
                this.crash();
            } else if (this.speed < 50) {
                this.isLanded = true;
            }
            this.y = 550;
            this.vy = 0;
        }

        // Boundary detection
        if (this.x < 0) this.x = 0;
        if (this.x > 1200) this.x = 1200;
        if (this.y < 0) this.y = 0;
    }

    adjustThrottle(delta) {
        this.throttle = Math.max(0, Math.min(1, this.throttle + delta));
    }

    adjustPitch(delta) {
        this.pitch = Math.max(-this.maxPitch, Math.min(this.maxPitch, this.pitch + delta));
    }

    adjustYaw(delta) {
        this.angle += delta * 0.05;
    }

    crash() {
        this.speed = 0;
        this.vx = 0;
        this.vy = 0;
        this.throttle = 0;
        return { crashed: true, message: "CRASH! Landing too fast!" };
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.angle = 0;
        this.pitch = 0;
        this.throttle = 0;
        this.speed = 0;
        this.isLanded = false;
        this.fuel = 100;
    }

    getAltitude() {
        return Math.max(0, 550 - this.y);
    }

    getHeading() {
        return (this.angle * 180 / Math.PI + 360) % 360;
    }
}