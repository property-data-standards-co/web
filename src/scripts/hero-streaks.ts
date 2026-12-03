// Angled light streaks behind the homepage hero.
//
// Each streak is a thin ribbon of light travelling along a path that runs
// across a floor, bends through a quarter circle and climbs a wall. The camera
// sits low and to one side, so perspective does the work: near streaks are
// wide and sweep across the page, distant ones are fine and pale. Ribbons are
// extruded in screen space in the vertex shader, so a single draw call renders
// every streak.

const SEGMENTS = 40; // points along each streak, minus one
const FLOOR = 14; // length of the floor run, in world units
const RADIUS = 9; // radius of the bend from floor to wall
const WALL = 26; // height of the wall run above the bend
const SPREAD = 17; // half-width of the sheet of streaks

type Palette = {
	tones: [number, number, number][]; // five colours, picked per streak
	head: [number, number, number]; // colour the leading edge brightens towards
	headMix: number;
	alpha: number;
	additive: boolean;
};

const hex = (h: string): [number, number, number] => {
	const n = parseInt(h.slice(1), 16);
	return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

// Site palette: navy from the site title, greens from the accent colour.
const LIGHT: Palette = {
	tones: ['#1b396d', '#4a68a8', '#0b7a0b', '#3fa535', '#9ad68a'].map(hex),
	head: hex('#51c233'),
	headMix: 0.55,
	alpha: 0.62,
	additive: false,
};

// On the dark theme the same streaks are drawn as light added to the ground.
const DARK: Palette = {
	tones: ['#3f63b8', '#7d9be0', '#2f8f2a', '#51c233', '#9be07f'].map(hex),
	head: hex('#eaffe2'),
	headMix: 0.7,
	alpha: 0.62,
	additive: true,
};

const VERTEX = `
precision highp float;
attribute vec2 aCorner;   // x: side of the ribbon (-1 or 1), y: position along the streak (0 tail, 1 head)
attribute vec4 aMotion;   // lane, speed, phase, length
attribute vec2 aLook;     // width, tone
uniform mat4 uViewProj;
uniform vec2 uRes;
uniform float uPx;
uniform float uTime;
uniform vec3 uTone0, uTone1, uTone2, uTone3, uTone4;
varying float vAlong;
varying float vSide;
varying float vAlpha;
varying vec3 vColour;

const float FLOOR = ${FLOOR.toFixed(1)};
const float RADIUS = ${RADIUS.toFixed(1)};
const float WALL = ${WALL.toFixed(1)};
const float SPREAD = ${SPREAD.toFixed(1)};
const float QUARTER = 1.5707963;

// s runs 0..1 from the near end of the floor to the top of the wall.
vec3 route(float s, float x) {
	float bend = QUARTER * RADIUS;
	float d = s * (FLOOR + bend + WALL);
	float y;
	float z;
	if (d < FLOOR) {
		y = 0.0;
		z = FLOOR - d;
	} else if (d < FLOOR + bend) {
		float a = (d - FLOOR) / RADIUS;
		y = RADIUS * (1.0 - cos(a));
		z = -RADIUS * sin(a);
	} else {
		y = RADIUS + (d - FLOOR - bend);
		z = -RADIUS;
	}
	// A slow sideways drift, like a current, so the lines never sit still.
	x += 0.55 * sin(s * 4.2 + uTime * 0.13 + x * 0.21) + 0.22 * sin(s * 9.5 - uTime * 0.09 + x * 0.43);
	return vec3(x, y, z);
}

vec3 tone(float t) {
	if (t < 0.28) return uTone0;
	if (t < 0.46) return uTone1;
	if (t < 0.70) return uTone2;
	if (t < 0.88) return uTone3;
	return uTone4;
}

void main() {
	float lane = aMotion.x;
	float x = sign(lane) * pow(abs(lane), 1.15) * SPREAD;
	float len = aMotion.w;
	float head = mod(aMotion.z + uTime * aMotion.y, 1.0 + len);
	float raw = head - len + aCorner.y * len;
	float s = clamp(raw, 0.0, 1.0);
	float inside = step(0.0, raw) * step(raw, 1.0);

	vec4 here = uViewProj * vec4(route(s, x), 1.0);
	vec4 ahead = uViewProj * vec4(route(s + 0.004, x), 1.0);
	if (here.w < 0.2 || ahead.w < 0.2) {
		gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
		return;
	}

	vec2 a = here.xy / here.w;
	vec2 b = ahead.xy / ahead.w;
	vec2 step2 = (b - a) * uRes;
	float l = length(step2);
	vec2 dir = l > 1e-5 ? step2 / l : vec2(0.0, 1.0);
	vec2 normal = vec2(-dir.y, dir.x);
	float halfWidth = max(0.6, aLook.x * uPx / here.w);
	vec2 offset = normal * aCorner.x * halfWidth * 2.0 / uRes;
	gl_Position = vec4((a + offset) * here.w, here.z, here.w);

	float ends = smoothstep(0.0, 0.06, s) * (1.0 - smoothstep(0.82, 1.0, s));
	float haze = 1.0 - 0.7 * smoothstep(16.0, 40.0, here.w);
	vAlong = aCorner.y;
	vSide = aCorner.x;
	vAlpha = inside * ends * haze;
	vColour = tone(aLook.y);
}
`;

const FRAGMENT = `
precision mediump float;
uniform vec3 uHead;
uniform float uHeadMix;
uniform float uAlpha;
varying float vAlong;
varying float vSide;
varying float vAlpha;
varying vec3 vColour;

void main() {
	float edge = 1.0 - smoothstep(0.35, 1.0, abs(vSide));
	float tail = smoothstep(0.0, 0.7, vAlong);
	vec3 colour = mix(vColour, uHead, pow(vAlong, 9.0) * uHeadMix);
	gl_FragColor = vec4(colour, vAlpha * edge * tail * uAlpha);
}
`;

// Small deterministic generator, so the sheet looks the same on every visit.
function seeded(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function buildGeometry(count: number) {
	const rand = seeded(20261203);
	const pointsPer = (SEGMENTS + 1) * 2;
	const corner = new Float32Array(count * pointsPer * 2);
	const motion = new Float32Array(count * pointsPer * 4);
	const look = new Float32Array(count * pointsPer * 2);
	const index = new Uint16Array(count * SEGMENTS * 6);
	let c = 0;
	let m = 0;
	let k = 0;
	let i = 0;
	for (let n = 0; n < count; n++) {
		const lane = rand() * 2 - 1;
		const speed = 0.018 + rand() * 0.045;
		const phase = rand() * 2;
		const length = 0.22 + rand() * 0.4;
		const width = 0.012 + rand() * rand() * 0.06;
		const shade = rand();
		const base = n * pointsPer;
		for (let p = 0; p <= SEGMENTS; p++) {
			for (const side of [-1, 1]) {
				corner[c++] = side;
				corner[c++] = p / SEGMENTS;
				motion[m++] = lane;
				motion[m++] = speed;
				motion[m++] = phase;
				motion[m++] = length;
				look[k++] = width;
				look[k++] = shade;
			}
		}
		for (let p = 0; p < SEGMENTS; p++) {
			const v = base + p * 2;
			index[i++] = v;
			index[i++] = v + 1;
			index[i++] = v + 2;
			index[i++] = v + 2;
			index[i++] = v + 1;
			index[i++] = v + 3;
		}
	}
	return { corner, motion, look, index };
}

type Vec3 = [number, number, number];

function perspective(fovY: number, aspect: number, near: number, far: number) {
	const f = 1 / Math.tan(fovY / 2);
	const nf = 1 / (near - far);
	// prettier-ignore
	return [
		f / aspect, 0, 0, 0,
		0, f, 0, 0,
		0, 0, (far + near) * nf, -1,
		0, 0, 2 * far * near * nf, 0,
	];
}

function lookAt(eye: Vec3, target: Vec3, up: Vec3) {
	const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
	const norm = (a: Vec3): Vec3 => {
		const l = Math.hypot(a[0], a[1], a[2]) || 1;
		return [a[0] / l, a[1] / l, a[2] / l];
	};
	const cross = (a: Vec3, b: Vec3): Vec3 => [
		a[1] * b[2] - a[2] * b[1],
		a[2] * b[0] - a[0] * b[2],
		a[0] * b[1] - a[1] * b[0],
	];
	const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
	const z = norm(sub(eye, target));
	const x = norm(cross(up, z));
	const y = cross(z, x);
	// prettier-ignore
	return [
		x[0], y[0], z[0], 0,
		x[1], y[1], z[1], 0,
		x[2], y[2], z[2], 0,
		-dot(x, eye), -dot(y, eye), -dot(z, eye), 1,
	];
}

function multiply(a: number[], b: number[]) {
	const out = new Array<number>(16);
	for (let col = 0; col < 4; col++) {
		for (let row = 0; row < 4; row++) {
			let sum = 0;
			for (let k = 0; k < 4; k++) sum += a[k * 4 + row] * b[col * 4 + k];
			out[col * 4 + row] = sum;
		}
	}
	return out;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
	const shader = gl.createShader(type);
	if (!shader) return null;
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		console.warn('hero-streaks:', gl.getShaderInfoLog(shader));
		return null;
	}
	return shader;
}

export function mountStreaks(canvas: HTMLCanvasElement) {
	const backdrop = canvas.parentElement;
	if (!backdrop) return;

	const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
	if (!gl) return;

	const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
	const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
	const program = gl.createProgram();
	if (!vs || !fs || !program) return;
	gl.attachShader(program, vs);
	gl.attachShader(program, fs);
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		console.warn('hero-streaks:', gl.getProgramInfoLog(program));
		return;
	}
	gl.useProgram(program);

	const narrow = window.matchMedia('(max-width: 50rem)').matches;
	const count = narrow ? 320 : 560;
	const geometry = buildGeometry(count);

	const attribute = (name: string, data: Float32Array, size: number) => {
		const buffer = gl.createBuffer();
		const location = gl.getAttribLocation(program, name);
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
		gl.enableVertexAttribArray(location);
		gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
	};
	attribute('aCorner', geometry.corner, 2);
	attribute('aMotion', geometry.motion, 4);
	attribute('aLook', geometry.look, 2);
	gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.index, gl.STATIC_DRAW);

	const u = (name: string) => gl.getUniformLocation(program, name);
	const uniforms = {
		viewProj: u('uViewProj'),
		res: u('uRes'),
		px: u('uPx'),
		time: u('uTime'),
		tones: [0, 1, 2, 3, 4].map((n) => u(`uTone${n}`)),
		head: u('uHead'),
		headMix: u('uHeadMix'),
		alpha: u('uAlpha'),
	};

	gl.disable(gl.DEPTH_TEST);
	gl.enable(gl.BLEND);

	const fov = (48 * Math.PI) / 180;
	const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
	let palette = LIGHT;

	const applyPalette = () => {
		palette = document.documentElement.dataset.theme === 'dark' ? DARK : LIGHT;
		palette.tones.forEach((t, n) => gl.uniform3fv(uniforms.tones[n], t));
		gl.uniform3fv(uniforms.head, palette.head);
		gl.uniform1f(uniforms.headMix, palette.headMix);
		gl.uniform1f(uniforms.alpha, palette.alpha);
		// The canvas is premultiplied, so blend colour by alpha and alpha by one.
		if (palette.additive) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		else gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
	};

	const draw = (time: number) => {
		const w = canvas.width;
		const h = canvas.height;
		if (!w || !h) return;
		const aspect = w / h;
		// Low and to the left, looking across the floor towards the wall. On
		// narrow screens the camera pulls back so the bend stays in frame.
		const back = aspect < 1 ? 1.35 : 1;
		const eye: Vec3 = [(-12.5 + pointer.x * 1.2) * back, 3.2 + pointer.y * 0.6, 16 * back];
		const target: Vec3 = [2.5, 5.2, -2];
		const viewProj = multiply(perspective(fov, aspect, 0.1, 120), lookAt(eye, target, [0, 1, 0]));
		gl.viewport(0, 0, w, h);
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.uniformMatrix4fv(uniforms.viewProj, false, viewProj);
		gl.uniform2f(uniforms.res, w, h);
		gl.uniform1f(uniforms.px, h / (2 * Math.tan(fov / 2)));
		gl.uniform1f(uniforms.time, time);
		gl.drawElements(gl.TRIANGLES, geometry.index.length, gl.UNSIGNED_SHORT, 0);
	};

	// Start part-way through so the sheet is already full on the first frame.
	const START = 40;
	const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
	let reduce = reduceQuery.matches;
	let visible = true;
	let lost = false;
	let frame = 0;
	let clock = START;
	let last = 0;

	const redraw = () => {
		if (!lost) draw(clock);
	};

	const tick = (now: number) => {
		const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
		last = now;
		clock += dt;
		pointer.x += (pointer.tx - pointer.x) * 0.04;
		pointer.y += (pointer.ty - pointer.y) * 0.04;
		draw(clock);
		frame = requestAnimationFrame(tick);
	};

	const update = () => {
		if (lost) return;
		const run = visible && !reduce && !document.hidden;
		if (run && !frame) {
			last = 0;
			frame = requestAnimationFrame(tick);
		} else if (!run && frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		if (!run) redraw();
	};

	// The canvas reaches up to the top of the document, behind the header and
	// banner, so the streaks fill the whole first screen.
	const resize = () => {
		const top = backdrop.getBoundingClientRect().top + window.scrollY;
		backdrop.style.setProperty('--hero-streaks-top', `${top}px`);
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = Math.round(canvas.clientWidth * dpr);
		const h = Math.round(canvas.clientHeight * dpr);
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
		}
		redraw();
	};

	applyPalette();
	resize();
	new ResizeObserver(resize).observe(backdrop);
	window.addEventListener('resize', resize);

	new MutationObserver(() => {
		applyPalette();
		redraw();
	}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		update();
	}).observe(canvas);

	document.addEventListener('visibilitychange', update);
	reduceQuery.addEventListener('change', () => {
		reduce = reduceQuery.matches;
		update();
	});

	if (window.matchMedia('(pointer: fine)').matches) {
		window.addEventListener(
			'pointermove',
			(e) => {
				pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
				pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
			},
			{ passive: true },
		);
	}

	canvas.addEventListener('webglcontextlost', (e) => {
		e.preventDefault();
		cancelAnimationFrame(frame);
		frame = 0;
		lost = true;
	});

	update();
}
