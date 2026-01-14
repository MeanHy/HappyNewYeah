// Generate heart points
const points = [];
const steps = 30; // Number of fireworks
for (let i = 0; i < steps; i++) {
    const t = (Math.PI * 2 * i) / steps;
    // Heart formula
    // x = 16 * sin(t)^3
    // y = 13 * cos(t) - 5 * cos(2*t) - 2 * cos(3*t) - cos(4*t)
    
    // Scale and offset for screen (0..1)
    // x range is approx -16 to 16. Width = 32.
    // y range is approx -17 to 13. Height = 30.
    
    // We want x to be 0.5 +/- width. Let's say width is 0.6 (0.2 to 0.8)
    const scale = 0.015; // 16 * 0.015 = 0.24. range +/- 0.24 -> 0.26 to 0.74. WIDER.
    
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    
    // Invert y because screen y increases downwards
    // Center at y=0.35
    
    points.push({
        x: 0.5 + x * scale, 
        y: 0.35 - y * scale 
    });
}
// Log to visually check
console.log(points);
