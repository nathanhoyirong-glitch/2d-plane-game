# 2D Realistic Flight Simulator

A realistic 2D flight simulator featuring propeller planes, multiple runways, and a secret challenge level!

## Features

✈️ **Realistic Flight Physics**
- Accurate lift, drag, and gravity calculations
- Speed and altitude management
- Fuel consumption system
- Stall warnings and crash detection

🏁 **Multiple Runways**
- 3 main runways with increasing difficulty
- Landing speed requirements (under 50 knots)
- Real-time feedback and scoring

🎮 **Engaging Gameplay**
- Smooth propeller animations
- Detailed cockpit and landing gear
- Full HUD with flight instruments
- Status alerts and warnings

🔓 **Secret Level**
- Unlock by successfully landing at all 3 main runways
- Narrow runway with extreme challenge
- Bonus scoring system

## Controls

| Control | Action |
|---------|--------|
| **Arrow Keys / WASD** | Pitch and Yaw |
| **Space** | Throttle (hold to increase) |
| **R** | Reset / Next Level |

## Game Mechanics

### Flight Dynamics
- **Altitude**: Increases with pitch up and throttle
- **Speed**: Affected by throttle, drag, and gravity
- **Fuel**: Decreases based on throttle usage
- **Stall**: Occurs when speed drops below 30 knots

### Landing Requirements
- Speed must be under **50 knots** to land safely
- Landing gear deploys automatically
- Smooth landings earn bonus points

### Scoring
- Each successful landing: `(50 - speed) × 10` points
- Perfect landing (lowest speed): Maximum bonus
- Accumulative score tracked throughout gameplay

## Game States

1. **Default Level**: 3 normal runways
2. **Secret Level**: 1 narrow runway with wind effects (unlock by landing at all 3 main runways)

## Technical Stack

- **HTML5 Canvas** for graphics rendering
- **Vanilla JavaScript** for game logic
- **Physics Engine** for realistic flight simulation
- **CSS Grid** for responsive UI

## How to Play

1. Open `index.html` in your browser
2. Use controls to takeoff and gain altitude
3. Navigate to a runway and reduce speed to land
4. Land at all 3 runways to unlock the secret level
5. Press R to reset or advance to next level

## Tips for Success

- Maintain steady throttle to gain altitude smoothly
- Reduce throttle before landing to slow down
- Watch your fuel gauge - it drains faster at high throttle
- Smooth, gradual pitch changes are better than sudden movements
- The secret level is very challenging - practice on main runways first!

Enjoy your flight! ✈️