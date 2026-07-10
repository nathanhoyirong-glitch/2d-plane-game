// Graphics Engine for Flight Simulator

class Graphics {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
    }

    clear() {
        // Sky gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.5, '#E0F6FF');
        gradient.addColorStop(1, '#90EE90');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    drawClouds(scrollX) {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        
        const clouds = [
            { x: 100 - (scrollX * 0.3), y: 50, w: 80, h: 30 },
            { x: 300 - (scrollX * 0.3), y: 80, w: 100, h: 35 },
            { x: 600 - (scrollX * 0.3), y: 40, w: 90, h: 28 },
            { x: 900 - (scrollX * 0.3), y: 70, w: 110, h: 32 },
            { x: 1100 - (scrollX * 0.3), y: 45, w: 85, h: 30 },
        ];

        clouds.forEach(cloud => {
            this.drawCloud(cloud.x, cloud.y, cloud.w, cloud.h);
        });
    }

    drawCloud(x, y, w, h) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, h / 2, 0, Math.PI * 2);
        this.ctx.arc(x + w / 3, y - h / 3, h / 2.5, 0, Math.PI * 2);
        this.ctx.arc(x + (2 * w) / 3, y - h / 4, h / 2.2, 0, Math.PI * 2);
        this.ctx.arc(x + w, y, h / 2, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawRunways(runways) {
        runways.forEach((runway, idx) => {
            this.drawRunway(runway);
        });
    }

    drawRunway(runway) {
        const { x, y, width, height, name, active } = runway;

        // Runway shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(x, y + 3, width, height);

        // Runway surface
        this.ctx.fillStyle = '#444';
        this.ctx.fillRect(x, y, width, height);

        // Runway center line
        this.ctx.strokeStyle = '#ffff00';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([10, 10]);
        this.ctx.beginPath();
        this.ctx.moveTo(x + width / 2, y);
        this.ctx.lineTo(x + width / 2, y + height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Runway edge lines
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(x, y + height);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.moveTo(x + width, y);
        this.ctx.lineTo(x + width, y + height);
        this.ctx.stroke();

        // Runway markings (numbers)
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(name, x + width / 2, y + height / 2 + 5);

        // Active runway indicator
        if (active) {
            this.ctx.strokeStyle = '#00ff00';
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(x - 5, y - 5, width + 10, height + 10);
        }

        // Landing zone highlight
        this.ctx.fillStyle = 'rgba(0, 255, 0, 0.1)';
        this.ctx.fillRect(x, y + height - 30, width, 30);
    }

    drawPlane(plane) {
        this.ctx.save();
        this.ctx.translate(plane.x, plane.y);
        this.ctx.rotate(plane.angle);

        // Fuselage shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(-plane.width / 2, -plane.height / 2 + 2, plane.width, plane.height);

        // Main fuselage
        this.ctx.fillStyle = '#c41e3a';
        this.ctx.beginPath();
        this.ctx.moveTo(-plane.width / 2, -plane.height / 3);
        this.ctx.lineTo(plane.width / 2, 0);
        this.ctx.lineTo(-plane.width / 2, plane.height / 3);
        this.ctx.lineTo(-plane.width / 3, 0);
        this.ctx.closePath();
        this.ctx.fill();

        // Cockpit window
        this.ctx.fillStyle = '#4a90e2';
        this.ctx.beginPath();
        this.ctx.ellipse(plane.width / 4, -plane.height / 4, 4, 5, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Wings
        this.ctx.fillStyle = '#8b0000';
        this.ctx.fillRect(-plane.width / 2, -plane.height / 2, plane.width, plane.height);

        // Wing tips
        this.ctx.fillStyle = '#a52a2a';
        this.ctx.beginPath();
        this.ctx.moveTo(-plane.width / 2, -plane.height / 2);
        this.ctx.lineTo(-plane.width / 2 - 5, -plane.height);
        this.ctx.lineTo(-plane.width / 2, -plane.height / 2 + 5);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.moveTo(-plane.width / 2, plane.height / 2);
        this.ctx.lineTo(-plane.width / 2 - 5, plane.height);
        this.ctx.lineTo(-plane.width / 2, plane.height / 2 - 5);
        this.ctx.closePath();
        this.ctx.fill();

        // Propeller
        this.drawPropeller(plane.width / 2 + 5, 0, plane.propellerRotation, plane.throttle);

        // Landing gear
        if (plane.isLanded) {
            this.ctx.strokeStyle = '#333';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(-5, plane.height / 3);
            this.ctx.lineTo(-5, plane.height / 3 + 8);
            this.ctx.stroke();
            this.ctx.beginPath();
            this.ctx.moveTo(5, plane.height / 3);
            this.ctx.lineTo(5, plane.height / 3 + 8);
            this.ctx.stroke();
        }

        // Fuel indicator bar
        this.ctx.fillStyle = plane.fuel > 30 ? '#00ff00' : '#ff0000';
        this.ctx.fillRect(-plane.width / 2, -plane.height / 2 - 8, (plane.width * plane.fuel) / 100, 3);
        this.ctx.strokeStyle = '#fff';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(-plane.width / 2, -plane.height / 2 - 8, plane.width, 3);

        // Stall warning
        if (plane.speed < plane.minSpeed) {
            this.ctx.fillStyle = 'rgba(255, 0, 0, 0.8)';
            this.ctx.font = 'bold 8px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('STALL!', 0, -plane.height / 2 - 15);
        }

        this.ctx.restore();
    }

    drawPropeller(x, y, rotation, throttle) {
        const bladeLength = 12;
        const bladeWidth = 2;
        const opacity = 0.3 + throttle * 0.7;

        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(rotation * Math.PI / 180);

        // Propeller hub
        this.ctx.fillStyle = '#333';
        this.ctx.beginPath();
        this.ctx.arc(0, 0, 3, 0, Math.PI * 2);
        this.ctx.fill();

        // Propeller blades
        this.ctx.fillStyle = `rgba(100, 100, 100, ${opacity})`;
        for (let i = 0; i < 2; i++) {
            this.ctx.save();
            this.ctx.rotate((Math.PI * i) / 1);
            this.ctx.fillRect(-bladeWidth / 2, 0, bladeWidth, bladeLength);
            this.ctx.restore();
        }

        this.ctx.restore();
    }

    drawAltitudeIndicator(plane) {
        const altitude = plane.getAltitude();
        const x = 50;
        const y = 50;
        const radius = 40;

        // Background circle
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // Border
        this.ctx.strokeStyle = '#00ff00';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Altitude dial
        const altAngle = (altitude / 500) * Math.PI * 2;
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(altAngle);

        this.ctx.strokeStyle = '#00ff00';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(0, 0);
        this.ctx.lineTo(0, -radius + 5);
        this.ctx.stroke();

        this.ctx.restore();

        // Altitude text
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`${Math.round(altitude)} ft`, x, y + radius + 20);
    }

    drawGround() {
        this.ctx.fillStyle = '#228B22';
        this.ctx.fillRect(0, 550, this.width, this.height - 550);

        // Grass texture
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        for (let i = 0; i < this.width; i += 20) {
            this.ctx.fillRect(i, 550, 10, this.height - 550);
        }
    }

    drawHorizonLine(plane) {
        const centerY = this.height / 2;
        const horizonOffset = Math.sin(plane.pitch * Math.PI / 180) * 50;

        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([5, 5]);
        this.ctx.beginPath();
        this.ctx.moveTo(0, centerY + horizonOffset);
        this.ctx.lineTo(this.width, centerY + horizonOffset);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }

    drawSpeedIndicator(plane) {
        const x = this.width - 100;
        const y = 50;

        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        this.ctx.fillRect(x - 40, y - 30, 80, 60);

        this.ctx.strokeStyle = '#00ff00';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x - 40, y - 30, 80, 60);

        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = 'bold 10px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('SPEED', x, y - 15);
        this.ctx.font = 'bold 16px Arial';
        this.ctx.fillText(`${Math.round(plane.speed)} kts`, x, y + 10);

        // Speed bar
        const barWidth = 70;
        const barHeight = 10;
        const fillWidth = (plane.speed / plane.maxSpeed) * barWidth;
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(x - barWidth / 2, y + 20, barWidth, barHeight);
        this.ctx.fillStyle = plane.speed < plane.minSpeed ? '#ff0000' : '#00ff00';
        this.ctx.fillRect(x - barWidth / 2, y + 20, fillWidth, barHeight);
    }
}