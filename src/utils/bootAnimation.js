import skull from './skull.txt?raw';
import handSource from '../assets/img/boot-hands.jpg?inline';

const APPROACH = 1.85;
const CONTACT = 4;
const GLITCH = CONTACT + 0.26;
const ASSEMBLE = GLITCH + 0.46;
const END = ASSEMBLE + 1.95;
const OVERLAP = 0.2 / (END - ASSEMBLE);
const green = '#00ff41';
const alphabet = '01@#8X%S7K+<>/{}';
const progress = (time, start, end) => Math.max(0, Math.min(1, (time - start) / (end - start)));
const smooth = t => t * t * (3 - 2 * t);

function surface(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas.getContext('2d');
}

// Each occupied cell in the sampled skull is a particle. Cache the glyphs
// once, so the animation doesn't have to shape thousands of strings per frame.
function createSkull() {
    const atlas = surface(16 * alphabet.length, 24);
    atlas.fillStyle = '#69ff8f';
    atlas.font = 'bold 23px monospace';
    [...alphabet].forEach((letter, i) => atlas.fillText(letter, i * 16 + 1, 20));
    const points = [];
    skull.trimEnd().split(/\r?\n/).forEach((line, row) => {
        [...line].forEach((cell, col) => {
            if (cell === ' ') return;
            const x = col - 45.5;
            const y = (row - 34.5) * 1.84;
            const depth = Math.sqrt(Math.max(0, 1 - (x / 47) ** 2 - (y / 70) ** 2));
            points.push({
                x, y, depth,
                phase: Math.random(),
                light: 0.51 + ' .:+xo%#@'.indexOf(cell) * 0.064,
            });
        });
    });

    return (ctx, time, size) => {
        ctx.save();
        const scale = size / 130;
        ctx.scale(scale, scale);
        const yaw = 0.38 * Math.sin((time - 1.22) * 2.6);
        const sweep = 115 - time * 155;
        for (const { x, y, depth, phase, light } of points) {
            const form = smooth(progress(time + y * 0.004 - phase * 0.22, -0.26, 0.54));
            const scatter = smooth(progress(time - phase * 0.24 + y * 0.001, 1.47, 2.03));
            const drift = 1 - form + scatter;
            const angle = phase * Math.PI * 2 + time * 3 + y * 0.04;
            const px = x * Math.cos(yaw) + (depth - 0.6) * 44 * Math.sin(yaw)
                + drift * (Math.cos(angle) * 45 + x * 1.8);
            const py = y + drift * Math.sin(angle) * 35 + (1 - form) * 58;
            const power = light + 0.16 * Math.sin(time * 10 + phase * 70);
            ctx.globalAlpha = Math.min(1, power + (Math.abs(y - sweep) < 4 ? 0.5 : 0))
                * (1 - scatter) * (0.28 + 0.72 * form);
            if (drift > 0.38 || x < sweep - 65) {
                ctx.fillStyle = green;
                ctx.fillRect(px, py, 0.84, 0.84);
            } else {
                const index = Math.floor(phase * 93 + time * (4 + phase * 8)) % alphabet.length;
                ctx.drawImage(atlas.canvas, index * 16, 0, 16, 24, px - 0.7, py - 1, 1.4, 2.1);
            }
        }
        ctx.restore();
    };
}

// Read the two halftone silhouettes from the supplied 736px reference.
// Sample the adjacent dot pattern where the original window crosses an arm,
// so the new terminal can stay stationary while the hands move independently.
function makeHands(image) {
    const texture = surface(image.width, image.height);
    texture.drawImage(image, 0, 0);
    const pixels = texture.getImageData(0, 0, image.width, image.height);
    const source = pixels.data.slice();
    for (let y = 0; y < image.height; y++) {
        for (let x = 0; x < image.width; x++) {
            const i = (y * image.width + x) * 4;
            let u = x;
            let v = y;
            if (x >= 271 && x <= 277) u -= 7;
            if (x >= 494 && x <= 500) u += 7;
            if (x > 270 && x < 286 && y >= 299 && y <= 304) v += 6;
            if (x > 455 && x < 502 && y >= 444 && y <= 451) v += 8;
            const inside = x < 375
                ? y < 436 && (x < 270 || y >= 299) && (x < 286 || y >= 305)
                : y >= 320 && (x > 455 || y < 443);
            const value = source[(v * image.width + u) * 4];
            pixels.data[i] = 26;
            pixels.data[i + 1] = 255;
            pixels.data[i + 2] = 81;
            pixels.data[i + 3] = inside && value > 35 ? value * 1.15 : 0;
        }
    }
    texture.putImageData(pixels, 0, 0);
    return texture.canvas;
}

function drawTerminal(ctx, width, time) {
    const height = width * 0.72;
    const bar = Math.max(20, width * 0.077);
    ctx.save();
    ctx.globalAlpha = smooth(progress(time, APPROACH - 0.16, APPROACH + 0.27));
    ctx.translate(-width / 2, -height * 0.68);
    ctx.strokeStyle = '#3bff6a';
    ctx.lineWidth = Math.max(1, width / 300);
    ctx.strokeRect(0, 0, width, height);
    ctx.fillStyle = '#010904';
    ctx.fillRect(0, 0, width, bar);
    ctx.strokeRect(0, 0, width, bar);
    ctx.fillStyle = green;
    ctx.font = 'bold ' + Math.max(10, bar * 0.49) + 'px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText('PORTFOLIO.EXE', bar * 0.45, bar / 2);
    for (let i = 1; i <= 3; i++) {
        ctx.fillRect(width - bar * i * 0.82, bar * 0.2, bar * 0.6, bar * 0.6);
    }
    ctx.restore();
}

function drawConnection(ctx, hands, time, width, height) {
    const frame = Math.min(width * 0.56, height * 0.60, Math.max(300, width * 0.34));
    const scale = Math.min(width / 680, height / 336);
    const t = progress(time, APPROACH, CONTACT);
    // Fast entrance, then slow down to close the last few pixels.
    const gap = (1 - t) ** 3 * 322 + (1 - t) * 28;
    ctx.save();
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = 'lighter';
    ctx.imageSmoothingEnabled = false;
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * gap, side * (1 - t) * 19);
        ctx.rotate((1 - t) * -0.08);
        // Both fingertip anchors end at the origin.
        if (side === -1) ctx.drawImage(hands, 0, 270, 375, 170, -370, -131, 375, 170);
        else ctx.drawImage(hands, 375, 320, 361, 195, -10, -70, 361, 195);
        ctx.restore();
    }
    ctx.restore();
    drawTerminal(ctx, frame, time);

    if (time < CONTACT) return;
    const pulse = progress(time, CONTACT, GLITCH + 0.14);
    const radius = frame * (0.12 + pulse * 0.62);
    const spark = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    spark.addColorStop(0, '#beffca');
    spark.addColorStop(0.12, green);
    spark.addColorStop(0.42, '#00ff4144');
    spark.addColorStop(1, '#00ff4100');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 1 - pulse;
    ctx.fillStyle = spark;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.fillStyle = '#aaffbe';
    ctx.fillRect(-radius * 2, -1, radius * 4, 2);
    ctx.restore();
}

function tear(ctx, time) {
    const { width, height } = ctx.canvas;
    const phase = Math.floor((time - GLITCH) * 28);
    for (let i = 0; i < 18; i++) {
        const y = Math.floor((i + 0.5 + Math.sin(i * 33 + phase) * 0.5) * height / 18);
        const h = Math.ceil(height * (0.005 + (i % 6) * 0.006));
        const shift = Math.sin(i * 4 + phase) * width * 0.14;
        ctx.drawImage(ctx.canvas, 0, y, width, h, shift, y, width, h);
        ctx.fillStyle = i % 4 ? '#001a07aa' : '#00ff4166';
        ctx.fillRect(shift, y, width, h * 0.36);
    }
}

// Short lines stay readable as the streams resolve, even on a phone.
const sourceLines = [
    'root.render(<Portfolio />);',
    'import React from "react";',
    'import { createRoot }',
    '  from "react-dom/client";',
    'const name = "Somen Karmakar";',
    'const skills = ["React", "AI"];',
    'const theme = {',
    '  color: "#00ff41",',
    '  background: "#010603",',
    '  fontFamily: "monospace"',
    '};',
    'function Hero({ name }) {',
    '  return <header>',
    '    <h1>{name}</h1>',
    '    <p>Full-Stack Developer</p>',
    '  </header>;',
    '}',
    'function Portfolio() {',
    '  return <main style={theme}>',
    '    <Navbar />',
    '    <Hero name={name} />',
    '    <GitContribution />',
    '    <About />',
    '    <Education />',
    '    <Skills items={skills} />',
    '    <Project />',
    '    <Certificate />',
    '    <Contact />',
    '    <Footer />',
    '  </main>;',
    '}',
    'const el = document',
    '  .getElementById("root");',
    'const root = createRoot(el);',
];

function createCodeAssembly(width, height, ratio) {
    const cell = Math.ceil(Math.max(9 * ratio, Math.sqrt(width * height / 14500)));
    const line = Math.round(cell * 1.85);
    const columns = Math.ceil(width / cell);
    const rows = Math.ceil(height / line);
    const center = Math.floor(rows * 0.47);
    const block = columns < 56 ? Math.max(columns, 36) : 36;
    const origin = Math.floor((columns - sourceLines[0].length) / 2);
    const symbols = '{}[]<>/01=;()&$#';
    const chars = [...new Set(symbols + sourceLines.join(''))].join('');
    // Cache both normal and illuminated characters at the canvas resolution.
    const atlas = surface(cell * chars.length, line * 2);
    const blank = chars.indexOf(' ');
    atlas.font = 'bold ' + Math.floor(cell * 1.55) + 'px monospace';
    atlas.textBaseline = 'middle';
    atlas.textAlign = 'center';
    for (let i = 0; i < chars.length; i++) {
        atlas.fillStyle = green;
        atlas.fillText(chars[i], (i + 0.5) * cell, line * 0.52, cell);
        atlas.fillStyle = '#ceffdf';
        atlas.fillText(chars[i], (i + 0.5) * cell, line * 1.52, cell);
    }

    const streams = Array.from({ length: columns }, () => ({
        phase: Math.random(),
        speed: 1.2 + Math.random() * 1.5,
        delay: Math.random() * 0.08,
    }));
    const glyphs = [];
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
            // Stagger neighboring blocks, keeping root.render at the point of contact.
            const section = Math.floor((col - origin) / block);
            const code = sourceLines.at((row - center + section * 11) % sourceLines.length);
            const position = col - origin - section * block;
            const dx = (col + 0.5) / columns - 0.5;
            const dy = (row - center) / rows;
            const distance = Math.min(1, Math.hypot(dx, dy) / 0.73);
            const stream = streams[col];
            const seed = Math.random();
            const focus = row === center && section === 0 && position < code.length;
            glyphs.push({
                x: col * cell, y: row * line, stream, seed, focus,
                char: chars.indexOf(code[position] ?? ' '),
                slide: width * (dx * 0.38 + 0.12 * Math.sin(dy * 8)),
                lift: height * (dy * 0.55 + (stream.phase - 0.5) * 0.72),
                settle: focus ? 0.08 + position * 0.004
                    : 0.12 + distance * 0.28 + stream.delay + seed * 0.06,
                reveal: 0.36 + distance * 0.44 + stream.delay + seed * 0.06,
            });
        }
    }

    return (ctx, t) => {
        // Open the live page in a wave from the fingertip contact point.
        const fadeIn = smooth(progress(t, -OVERLAP, 0));
        ctx.fillStyle = '#010603';
        if (t < 0.36) {
            ctx.globalAlpha = fadeIn;
            ctx.fillRect(0, 0, width, height);
        } else {
            for (const g of glyphs) {
                if (t < g.reveal) ctx.fillRect(g.x, g.y, cell, line);
            }
        }
        for (const stream of streams) {
            stream.head = ((stream.phase + t * stream.speed + 1) % 1) * (height + line * 9);
        }
        for (const g of glyphs) {
            const left = g.reveal - t;
            if (left <= -0.06) continue;
            const drift = smooth(progress(g.settle - t, 0, g.settle + OVERLAP));
            const trail = (g.stream.head - g.y) / line;
            const pulse = trail >= 0 ? Math.max(0, 1 - trail / 9) : 0;
            const edge = 1 - smooth(progress(Math.abs(left), 0, 0.08));
            const scrambling = t < g.settle;
            const char = scrambling ? Math.floor(g.seed * 100 + (t + OVERLAP) * 24) % symbols.length : g.char;
            if (char === blank) continue;
            const highlight = g.focus && !scrambling;
            const bright = edge > 0.7 || pulse > 0.9 || highlight;
            const light = highlight ? 1 : (scrambling ? 0.08 : 0.32) + g.seed * 0.25 + pulse * 0.75 + edge * 0.6;
            ctx.globalAlpha = fadeIn * Math.min(1, light) * progress(left, -0.06, 0);
            ctx.drawImage(atlas.canvas, char * cell, bright ? line : 0, cell, line,
                Math.round(g.x - g.slide * drift), Math.round(g.y - g.lift * drift), cell, line);
        }
        ctx.globalAlpha = 1;
    };
}

export function startBoot(canvas, status, finish) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        finish();
        return () => {};
    }
    const image = new Image();
    let hands;
    image.onload = () => { hands = makeHands(image); };
    image.src = handSource;
    const drawSkull = createSkull();
    const screen = canvas.parentElement;
    const start = performance.now();
    let frame;
    let drawAssembly;
    const render = now => {
        const time = Math.max(0, (now - start) / 1000);
        if (time >= END || (time >= APPROACH && !hands)) {
            finish();
            return;
        }
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const ratio = Math.min(devicePixelRatio, 2, 2400 / Math.max(width, height));
        if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            drawAssembly = null;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (time < ASSEMBLE) {
            ctx.save();
            ctx.setTransform(ratio, 0, 0, ratio, canvas.width / 2, canvas.height * 0.47);
            if (time < 2.4) drawSkull(ctx, time, Math.min(height * 0.68, width * 1.18));
            if (time > APPROACH - 0.16 && hands) drawConnection(ctx, hands, time, width, height);
            ctx.restore();
            const label = time < APPROACH ? 'INITIALIZING' : time < CONTACT ? 'CONNECTING' : 'CONNECTED';
            if (status.textContent !== label) status.textContent = label;
            if (time >= GLITCH) tear(ctx, time);
        }
        const assemblyTime = (time - ASSEMBLE) / (END - ASSEMBLE);
        if (assemblyTime >= -OVERLAP) {
            if (assemblyTime >= 0) screen.classList.add('is-assembling');
            drawAssembly ??= createCodeAssembly(canvas.width, canvas.height, ratio);
            drawAssembly(ctx, assemblyTime);
        }
        frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    const fallback = setTimeout(finish, END * 1000 + 500);
    return () => {
        image.onload = null;
        clearTimeout(fallback);
        cancelAnimationFrame(frame);
    };
}
