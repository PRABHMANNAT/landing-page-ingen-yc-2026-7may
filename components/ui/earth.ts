type Point = [number, number, number];
const rad = Math.PI / 180;
const TAU = 2 * Math.PI;
const R = 303;
const origin = 410;
function xyz(lat: number, lon: number): Point {
  const c = Math.cos(lat * rad);
  return [
    c * Math.sin(lon * rad),
    Math.sin(lat * rad),
    c * Math.cos(lon * rad),
  ];
}
const nodes = [
  [51.5, 0],
  [28.6, 77.2],
  [1.3, 103.8],
  [-33.9, 151.2],
  [40.7, -74],
  [37.8, -122.4],
  [35.7, 139.7],
  [-23.5, -46.6],
  [25.2, 55.3],
  [-1.3, 36.8],
].map(([lat, lon]) => xyz(lat, lon));
const arcs = [
  [0, 1],
  [1, 2],
  [2, 3],
  [4, 0],
  [5, 4],
  [6, 1],
  [7, 4],
  [8, 9],
  [2, 8],
  [3, 6],
  [9, 0],
].map(([a, b]) => {
  return Array.from({ length: 81 }, (_, i) => {
    const u = i / 80;
    const [x, y, z] = nodes[a].map((v, k) => v * (1 - u) + nodes[b][k] * u);
    const scale = (1 + 0.135 * Math.sin(u * Math.PI)) / Math.hypot(x, y, z);
    return [x * scale, y * scale, z * scale] as Point;
  });
});
const mesh = [
  ...Array.from({ length: 11 }, (_, k) =>
    Array.from({ length: 91 }, (_, j) => xyz(k * 15 - 75, j * 4)),
  ),
  ...Array.from({ length: 24 }, (_, k) =>
    Array.from({ length: 46 }, (_, j) => xyz(j * 4 - 90, k * 15)),
  ),
];
export function createEarth(
  canvas: HTMLCanvasElement,
  coords: number[][],
  student: boolean,
) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const land = coords.map(([lat, lon]) => xyz(lat, lon));
  const accent = student ? "#ffab74" : "#ff9267";
  const axis = rad * 21,
    c = Math.cos(axis),
    s = Math.sin(axis);
  const sphere = ctx.createRadialGradient(285, 167, 10, origin, origin, R);
  sphere.addColorStop(0, "#44505b");
  sphere.addColorStop(0.5, "#202935");
  sphere.addColorStop(0.84, "#090c13");
  sphere.addColorStop(0.965, "#12151d");
  sphere.addColorStop(1, "#424850");
  const edge = ctx.createLinearGradient(0, 110, 0, 720);
  edge.addColorStop(0, "#f9fbff");
  edge.addColorStop(0.4, "#b5d7fb33");
  edge.addColorStop(0.7, "#ffc3ac55");
  edge.addColorStop(1, accent);
  const haze = ctx.createRadialGradient(
    origin,
    origin,
    R - 1,
    origin,
    origin,
    R + 92,
  );
  haze.addColorStop(0, "#d3e8ff35");
  haze.addColorStop(0.16, "#d3e8ff12");
  haze.addColorStop(1, "#d3e8ff00");
  const aura = ctx.createRadialGradient(370, 735, 2, 370, 735, 273);
  aura.addColorStop(0, "#ff9f6670");
  aura.addColorStop(0.36, "#f2733425");
  aura.addColorStop(1, "#f0733400");
  function dot(x: number, y: number, r: number) {
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, TAU);
  }
  // Only the projected points and routes change during rotation.
  const background = document.createElement("canvas");
  background.width = canvas.width;
  background.height = canvas.height;
  const base = background.getContext("2d");
  if (!base) return;
  base.fillStyle = haze;
  base.beginPath();
  base.arc(origin, origin, R + 92, 0, TAU);
  base.fill();
  base.beginPath();
  base.arc(origin, origin, R, 0, TAU);
  base.fillStyle = sphere;
  base.fill();
  base.strokeStyle = edge;
  base.lineWidth = 2.4;
  base.stroke();
  base.save();
  base.clip();
  base.fillStyle = aura;
  base.fillRect(0, 0, 820, 820);
  base.restore();
  let angle = 1.12,
    spin = 0,
    clock = 0,
    held = false,
    previous = 0;
  function draw() {
    const sin = Math.sin(angle),
      cos = Math.cos(angle);
    function project([x, y, z]: Point): Point {
      const depth = z * cos + x * sin;
      return [
        origin + R * (x * cos - z * sin),
        origin - R * (y * c - depth * s),
        depth * c + y * s,
      ];
    }
    function stroke(points: Point[]) {
      ctx.beginPath();
      let visible = false;
      for (const point of points) {
        const [x, y, d] = project(point);
        if (d < 0) {
          visible = false;
          continue;
        }
        if (visible) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        visible = true;
      }
      ctx.stroke();
    }
    ctx.clearRect(0, 0, 820, 820);
    ctx.drawImage(background, 0, 0);
    ctx.lineWidth = 0.74;
    ctx.strokeStyle = "#c6d6ef30";
    mesh.forEach(stroke);
    ctx.beginPath();
    for (const point of land) {
      const [x, y, d] = project(point);
      if (d > 0.01) dot(x, y, 0.85 + 1.65 * d);
    }
    ctx.fillStyle = "#e4edf8d9";
    ctx.fill();
    for (const [i, arc] of arcs.entries()) {
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#ffc19787";
      stroke(arc);
      const phase = ((clock / 3200 + i * 0.367) % 1) * 79;
      const at = Math.floor(phase),
        t = phase - at;
      const a = project(arc[at]),
        b = project(arc[at + 1]);
      if (a[2] < 0) continue;
      const x = a[0] + (b[0] - a[0]) * t,
        y = a[1] + (b[1] - a[1]) * t;
      ctx.beginPath();
      dot(x, y, 3.4);
      ctx.fillStyle = "#fff9e7";
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    nodes.forEach((point, i) => {
      const [x, y, d] = project(point);
      if (d < 0) return;
      const pulse = (clock / 2600 + i * 0.19) % 1;
      ctx.beginPath();
      dot(x, y, 5);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.strokeStyle = "#fff6dd";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.globalAlpha = 1 - pulse;
      ctx.beginPath();
      dot(x, y, 7 + pulse * 18);
      ctx.strokeStyle = accent;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }
  function tick(now: number) {
    const elapsed = previous ? Math.min(40, now - previous) : 0;
    previous = now;
    clock += elapsed;
    if (!held) {
      angle += elapsed * (0.000105 + spin);
      spin *= Math.exp(-elapsed / 470);
    }
    draw();
  }
  function turn(delta: number, redraw: boolean) {
    angle += delta;
    spin = Math.min(0.002, Math.max(-0.002, delta * 0.045));
    if (redraw) draw();
  }
  return {
    tick,
    turn,
    hold(value: boolean) {
      held = value;
      if (value) spin = 0;
    },
    draw,
  };
}
