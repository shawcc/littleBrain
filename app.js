const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const DIFFICULTIES = {
  easy: { label: "简单", portrait: [15, 21], landscape: [21, 15], level: 1 },
  medium: { label: "中等", portrait: [24, 34], landscape: [34, 24], level: 2 },
  hard: { label: "困难", portrait: [34, 48], landscape: [48, 34], level: 3 },
  expert: { label: "专家", portrait: [46, 65], landscape: [65, 46], level: 4 }
};

const COLOR_WORDS = {
  "飞书蓝": "#1456F0",
  "藏蓝": "#23406A",
  "深蓝": "#174EA6",
  "天蓝": "#3A8DDE",
  "蓝色": "#1456F0",
  "深红": "#A61D24",
  "红色": "#D83931",
  "墨绿": "#276749",
  "深绿": "#237B4B",
  "绿色": "#2F9B4B",
  "黄色": "#C58A00",
  "橙色": "#D46B08",
  "深紫": "#642AB5",
  "紫色": "#7A35D1",
  "粉色": "#D94881",
  "灰色": "#646A73",
  "棕色": "#8C5A2B",
  "黑白": "#111820",
  "黑色": "#111820"
};

const SHAPES = {
  rectangle: "矩形",
  circle: "圆形",
  heart: "心形",
  diamond: "菱形",
  star: "星形"
};

const SIDE_LABELS = {
  0: "上方",
  1: "右侧",
  2: "下方",
  3: "左侧"
};

const BASE_GAMES = {
  maze: {
    title: "迷宫",
    english: "MAZE",
    age: "4–8岁",
    skills: ["视觉追踪", "路线规划", "手眼协调"],
    icon: "route",
    paperTitle: "找到通往终点的路",
    rule: "从绿色圆点开始，找到通往红色终点的路线",
    solutionLabel: "显示答案路径",
    solutionHint: "打印时保留虚线路径",
    colorLabel: "线条颜色"
  },
  pattern: {
    title: "规律游戏",
    english: "PATTERN",
    age: "5–9岁",
    skills: ["模式识别", "顺序推理", "归纳判断"],
    icon: "shapes",
    paperTitle: "观察规律，选出正确图形",
    rule: "从 A、B、C 中圈出正确答案",
    solutionLabel: "显示正确答案",
    solutionHint: "圈出每题的正确选项",
    difficultyLabel: "题目数量"
  },
  sudoku: {
    title: "图形数独",
    english: "SHAPE SUDOKU",
    age: "6–10岁",
    skills: ["逻辑排除", "工作记忆", "视觉辨别"],
    icon: "grid-3x3",
    paperTitle: "完成图形数独",
    rule: "每行、每列、每个粗线宫格中的图形不能重复",
    solutionLabel: "显示完整答案",
    solutionHint: "用浅色补全空白格",
    difficultyLabel: "棋盘难度"
  },
  "one-stroke": {
    title: "一笔画",
    english: "ONE STROKE",
    age: "7–12岁",
    skills: ["空间规划", "图结构理解", "尝试纠错"],
    icon: "waypoints",
    paperTitle: "一笔画完所有线",
    rule: "从绿色起点开始，不抬笔、不重复经过线段",
    solutionLabel: "显示行走顺序",
    solutionHint: "在线段旁标出步骤编号",
    difficultyLabel: "图形复杂度"
  },
  "number-maze": {
    title: "数字迷宫",
    english: "NUMBER MAZE",
    age: "7–12岁",
    skills: ["数感", "步骤规划", "工作记忆"],
    icon: "signpost-big",
    paperTitle: "按数字跳到终点",
    rule: "只能向右或向下，每次跳当前数字对应的格数",
    solutionLabel: "显示答案路线",
    solutionHint: "标出从 START 到 GOAL 的唯一路线",
    difficultyLabel: "棋盘难度",
    colorLabel: "数字颜色"
  }
};

const GAME_CATALOG = {
  ...BASE_GAMES,
  ...(window.PuzzleLibrary?.GAMES || {})
};

const EXTRA_GAME_TYPES = new Set(Object.keys(window.PuzzleLibrary?.GAMES || {}));

const state = {
  gameType: "maze",
  difficulty: "medium",
  orientation: "portrait",
  color: "#1456F0",
  showSolution: false,
  showTitle: true,
  shape: "rectangle",
  customCols: null,
  customRows: null,
  lineWidth: "normal",
  startSide: null,
  endSide: null,
  titleText: "找到通往终点的路",
  image: null,
  imageName: "",
  differenceImage: "",
  differencePoints: [],
  connectPoints: [],
  patternRows: [],
  sudokuPuzzle: null,
  oneStrokePuzzle: null,
  numberMaze: null,
  logicPuzzle: null,
  zoom: 0.76,
  maze: null
};

const elements = {
  gameType: $("#gameTypeControl"),
  difficulty: $("#difficultyControl"),
  orientation: $("#orientation"),
  color: $("#color"),
  colorText: $("#colorText"),
  solution: $("#solutionToggle"),
  title: $("#titleToggle"),
  imageInput: $("#imageInput"),
  imageSection: $("#imageSection"),
  uploadZone: $("#uploadZone"),
  imagePreview: $("#imagePreview"),
  previewImage: $("#previewImage"),
  imageName: $("#imageName"),
  imageRequirement: $("#imageRequirement"),
  uploadHint: $("#uploadHint"),
  imageModeText: $("#imageModeText"),
  difficultyLabel: $("#difficultyLabel"),
  colorLabel: $("#colorLabel"),
  solutionLabel: $("#solutionLabel"),
  solutionHint: $("#solutionHint"),
  generateLabel: $("#generateLabel"),
  paper: $("#paper"),
  paperHeader: $("#paperHeader"),
  paperKicker: $("#paperKicker"),
  paperTitle: $("#paperTitle"),
  paperDifficulty: $("#paperDifficulty"),
  mazeSheet: $("#mazeSheet"),
  mazeMeta: $("#mazeMeta"),
  zoomValue: $("#zoomValue"),
  paperFooterText: $("#paperFooterText"),
  gameAge: $("#gameAge"),
  gameSkills: $("#gameSkills"),
  toast: $("#toast")
};

function renderGameCatalog() {
  elements.gameType.innerHTML = Object.entries(GAME_CATALOG).map(([type, meta]) => `
    <button class="game-option${type === state.gameType ? " active" : ""}" type="button" data-game="${type}">
      <span class="game-option-icon"><i data-lucide="${meta.icon}"></i></span>
      <span class="game-option-copy">
        <span class="game-option-heading">
          <strong>${meta.title}</strong>
          <em>${meta.age}</em>
        </span>
        <small>${meta.skills.slice(0, 2).join(" · ")}</small>
      </span>
      <i class="game-check" data-lucide="check"></i>
    </button>
  `).join("");
}

function randomInt(max) {
  return Math.floor(Math.random() * max);
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function key(row, col) {
  return `${row},${col}`;
}

function dimensions() {
  if (state.customCols && state.customRows) {
    return { cols: state.customCols, rows: state.customRows };
  }
  const preset = DIFFICULTIES[state.difficulty];
  const [cols, rows] = preset[state.orientation];
  return { cols, rows };
}

function allActiveMask(rows, cols) {
  return Array.from({ length: rows }, () => Array(cols).fill(true));
}

function shapeMask(shape, rows, cols) {
  if (shape === "rectangle") return allActiveMask(rows, cols);

  return Array.from({ length: rows }, (_, row) => (
    Array.from({ length: cols }, (_, col) => {
      const x = ((col + .5) / cols) * 2 - 1;
      const y = ((row + .5) / rows) * 2 - 1;

      if (shape === "circle") {
        return (x / .94) ** 2 + (y / .94) ** 2 <= 1;
      }
      if (shape === "diamond") {
        return Math.abs(x) + Math.abs(y) <= .95;
      }
      if (shape === "heart") {
        const heartX = x * 1.2;
        const heartY = y * 1.18 - .08;
        return (heartX ** 2 + heartY ** 2 - .72) ** 3 - heartX ** 2 * (-heartY) ** 3 <= 0;
      }
      if (shape === "star") {
        const angle = Math.atan2(y, x) - Math.PI / 2;
        const radius = Math.sqrt(x ** 2 + y ** 2);
        const boundary = .58 + .28 * Math.cos(5 * angle);
        return radius <= boundary;
      }
      return true;
    })
  ));
}

function neighbors(row, col, rows, cols) {
  return [
    [row - 1, col, 0, 2],
    [row, col + 1, 1, 3],
    [row + 1, col, 2, 0],
    [row, col - 1, 3, 1]
  ].filter(([nextRow, nextCol]) => (
    nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols
  ));
}

function largestComponent(mask) {
  const rows = mask.length;
  const cols = mask[0].length;
  const seen = new Set();
  let largest = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const startKey = key(row, col);
      if (!mask[row][col] || seen.has(startKey)) continue;

      const component = [];
      const queue = [[row, col]];
      seen.add(startKey);

      for (let i = 0; i < queue.length; i += 1) {
        const [currentRow, currentCol] = queue[i];
        component.push([currentRow, currentCol]);
        for (const [nextRow, nextCol] of neighbors(currentRow, currentCol, rows, cols)) {
          const nextKey = key(nextRow, nextCol);
          if (mask[nextRow][nextCol] && !seen.has(nextKey)) {
            seen.add(nextKey);
            queue.push([nextRow, nextCol]);
          }
        }
      }

      if (component.length > largest.length) largest = component;
    }
  }

  const result = Array.from({ length: rows }, () => Array(cols).fill(false));
  largest.forEach(([row, col]) => {
    result[row][col] = true;
  });
  return { mask: result, count: largest.length };
}

function smoothMask(mask) {
  const rows = mask.length;
  const cols = mask[0].length;
  const output = mask.map((row) => [...row]);

  for (let row = 1; row < rows - 1; row += 1) {
    for (let col = 1; col < cols - 1; col += 1) {
      let activeAround = 0;
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (mask[row + dy][col + dx]) activeAround += 1;
        }
      }
      if (activeAround >= 5) output[row][col] = true;
      if (activeAround <= 2) output[row][col] = false;
    }
  }
  return output;
}

function maskFromImage(image, rows, cols) {
  const scale = 3;
  const canvas = document.createElement("canvas");
  canvas.width = cols * scale;
  canvas.height = rows * scale;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.clearRect(0, 0, canvas.width, canvas.height);

  const fit = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight) * 0.92;
  const width = image.naturalWidth * fit;
  const height = image.naturalHeight * fit;
  const x = (canvas.width - width) / 2;
  const y = (canvas.height - height) / 2;
  context.drawImage(image, x, y, width, height);

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const sample = (sampleX, sampleY) => {
    const offset = (sampleY * canvas.width + sampleX) * 4;
    return [pixels[offset], pixels[offset + 1], pixels[offset + 2], pixels[offset + 3]];
  };
  const left = Math.max(0, Math.floor(x + 2));
  const right = Math.min(canvas.width - 1, Math.ceil(x + width - 3));
  const top = Math.max(0, Math.floor(y + 2));
  const bottom = Math.min(canvas.height - 1, Math.ceil(y + height - 3));
  const corners = [
    sample(left, top),
    sample(right, top),
    sample(left, bottom),
    sample(right, bottom)
  ];
  const background = [0, 1, 2].map((channel) => (
    corners.reduce((sum, pixel) => sum + pixel[channel], 0) / corners.length
  ));
  const hasTransparency = corners.some((pixel) => pixel[3] < 40);

  let mask = Array.from({ length: rows }, (_, row) => (
    Array.from({ length: cols }, (_, col) => {
      let score = 0;
      let alpha = 0;
      for (let sy = 0; sy < scale; sy += 1) {
        for (let sx = 0; sx < scale; sx += 1) {
          const pixel = sample(col * scale + sx, row * scale + sy);
          alpha += pixel[3];
          const distance = Math.sqrt(
            (pixel[0] - background[0]) ** 2 +
            (pixel[1] - background[1]) ** 2 +
            (pixel[2] - background[2]) ** 2
          );
          score += distance;
        }
      }
      const area = scale * scale;
      return hasTransparency ? alpha / area > 80 : score / area > 52;
    })
  ));

  mask = smoothMask(mask);
  let component = largestComponent(mask);
  const total = rows * cols;

  if (component.count < total * 0.12) {
    mask = Array.from({ length: rows }, (_, row) => (
      Array.from({ length: cols }, (_, col) => {
        const pixel = sample(col * scale + 1, row * scale + 1);
        const luminance = pixel[0] * 0.299 + pixel[1] * 0.587 + pixel[2] * 0.114;
        return pixel[3] > 80 && luminance < 210;
      })
    ));
    component = largestComponent(smoothMask(mask));
  }

  if (component.count < total * 0.08) {
    return allActiveMask(rows, cols);
  }
  return component.mask;
}

function dominantColorFromImage(image) {
  const canvas = document.createElement("canvas");
  canvas.width = 48;
  canvas.height = 48;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const buckets = new Map();

  for (let index = 0; index < pixels.length; index += 4) {
    const red = pixels[index];
    const green = pixels[index + 1];
    const blue = pixels[index + 2];
    const alpha = pixels[index + 3];
    const max = Math.max(red, green, blue);
    const min = Math.min(red, green, blue);
    const saturation = max === 0 ? 0 : (max - min) / max;
    const luminance = red * .299 + green * .587 + blue * .114;
    if (alpha < 100 || saturation < .16 || luminance < 35 || luminance > 235) continue;

    const quantized = [red, green, blue].map((channel) => Math.round(channel / 32) * 32);
    const bucketKey = quantized.join(",");
    const current = buckets.get(bucketKey) || {
      count: 0,
      red: 0,
      green: 0,
      blue: 0,
      saturation: 0,
      luminance: 0
    };
    current.count += 1;
    current.red += red;
    current.green += green;
    current.blue += blue;
    current.saturation += saturation;
    current.luminance += luminance;
    buckets.set(bucketKey, current);
  }

  if (!buckets.size) return state.color;
  const score = (bucket) => {
    const saturation = bucket.saturation / bucket.count;
    const luminance = bucket.luminance / bucket.count;
    return bucket.count * (.35 + saturation * 3) * (.55 + Math.min(1, (255 - luminance) / 110));
  };
  const dominant = [...buckets.values()].sort((a, b) => score(b) - score(a))[0];
  let channels = [dominant.red, dominant.green, dominant.blue]
    .map((sum) => Math.round(sum / dominant.count));
  const luminance = channels[0] * .299 + channels[1] * .587 + channels[2] * .114;
  if (luminance > 165) {
    const scale = 155 / luminance;
    channels = channels.map((channel) => Math.round(channel * scale));
  }
  channels = channels.map((channel) => channel.toString(16).padStart(2, "0"));
  return `#${channels.join("")}`.toUpperCase();
}

function carveMaze(mask) {
  const rows = mask.length;
  const cols = mask[0].length;
  const cells = Array.from({ length: rows }, (_, row) => (
    Array.from({ length: cols }, (_, col) => ({
      row,
      col,
      active: mask[row][col],
      walls: [true, true, true, true]
    }))
  ));

  const activeCells = cells.flat().filter((cell) => cell.active);
  if (!activeCells.length) return null;

  const start = activeCells[randomInt(activeCells.length)];
  const visited = new Set([key(start.row, start.col)]);
  const stack = [start];

  while (stack.length) {
    const current = stack[stack.length - 1];
    const options = shuffle(
      neighbors(current.row, current.col, rows, cols)
        .filter(([row, col]) => cells[row][col].active && !visited.has(key(row, col)))
    );

    if (!options.length) {
      stack.pop();
      continue;
    }

    const [nextRow, nextCol, wall, oppositeWall] = options[0];
    current.walls[wall] = false;
    cells[nextRow][nextCol].walls[oppositeWall] = false;
    visited.add(key(nextRow, nextCol));
    stack.push(cells[nextRow][nextCol]);
  }

  const boundaryCells = activeCells.filter((cell) => (
    neighbors(cell.row, cell.col, rows, cols).length < 4 ||
    neighbors(cell.row, cell.col, rows, cols).some(([row, col]) => !cells[row][col].active)
  ));
  const endpointPool = boundaryCells.length > 1 ? boundaryCells : activeCells;
  const extrema = activeCells.reduce((result, cell) => ({
    minRow: Math.min(result.minRow, cell.row),
    maxRow: Math.max(result.maxRow, cell.row),
    minCol: Math.min(result.minCol, cell.col),
    maxCol: Math.max(result.maxCol, cell.col)
  }), { minRow: rows, maxRow: 0, minCol: cols, maxCol: 0 });
  const sidePool = (side) => {
    const candidates = endpointPool.filter((cell) => (
      (side === 0 && cell.row === extrema.minRow) ||
      (side === 1 && cell.col === extrema.maxCol) ||
      (side === 2 && cell.row === extrema.maxRow) ||
      (side === 3 && cell.col === extrema.minCol)
    ));
    return candidates.length ? candidates : endpointPool;
  };
  const startPool = state.startSide === null ? endpointPool : sidePool(state.startSide);
  const endPool = state.endSide === null ? endpointPool : sidePool(state.endSide);

  const passageNeighbors = (cell) => (
    neighbors(cell.row, cell.col, rows, cols)
      .filter(([, , wall]) => !cell.walls[wall])
      .map(([row, col]) => cells[row][col])
  );

  function farthestFrom(origin, trackParents = false, targetPool = endpointPool) {
    const queue = [origin];
    const distance = new Map([[key(origin.row, origin.col), 0]]);
    const parent = new Map();
    let farthest = origin;
    const targets = new Set(targetPool);

    for (let i = 0; i < queue.length; i += 1) {
      const current = queue[i];
      for (const next of passageNeighbors(current)) {
        const nextKey = key(next.row, next.col);
        if (distance.has(nextKey)) continue;
        distance.set(nextKey, distance.get(key(current.row, current.col)) + 1);
        if (trackParents) parent.set(nextKey, current);
        queue.push(next);
        if (
          targets.has(next) &&
          distance.get(nextKey) > distance.get(key(farthest.row, farthest.col))
        ) {
          farthest = next;
        }
      }
    }
    return { cell: farthest, parent };
  }

  const seed = state.endSide === null ? endpointPool[0] : endPool[randomInt(endPool.length)];
  const firstEndpoint = state.startSide === null
    ? farthestFrom(seed, false, startPool).cell
    : startPool[randomInt(startPool.length)];
  const secondSearch = farthestFrom(firstEndpoint, true, endPool);
  const secondEndpoint = secondSearch.cell;
  const solution = [secondEndpoint];
  let cursor = secondEndpoint;
  while (cursor !== firstEndpoint) {
    cursor = secondSearch.parent.get(key(cursor.row, cursor.col));
    if (!cursor) break;
    solution.push(cursor);
  }
  solution.reverse();

  const outwardSide = (cell, preferredSide) => {
    const candidates = [
      [0, cell.row - 1, cell.col],
      [1, cell.row, cell.col + 1],
      [2, cell.row + 1, cell.col],
      [3, cell.row, cell.col - 1]
    ];
    const open = candidates.find(([, row, col]) => (
      row < 0 || row >= rows || col < 0 || col >= cols || !cells[row][col].active
    ));
    const preferred = candidates.find(([side, row, col]) => (
      side === preferredSide &&
      (row < 0 || row >= rows || col < 0 || col >= cols || !cells[row][col].active)
    ));
    if (preferred) return preferred[0];
    return open ? open[0] : null;
  };

  return {
    cells,
    rows,
    cols,
    start: firstEndpoint,
    end: secondEndpoint,
    startSide: outwardSide(firstEndpoint, state.startSide),
    endSide: outwardSide(secondEndpoint, state.endSide),
    solution
  };
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderMaze() {
  const maze = state.maze;
  if (!maze) return;

  const unit = 20;
  const padding = 30;
  const width = maze.cols * unit + padding * 2;
  const height = maze.rows * unit + padding * 2;
  const segments = [];

  const shouldSkip = (cell, side) => (
    (cell === maze.start && side === maze.startSide) ||
    (cell === maze.end && side === maze.endSide)
  );

  for (const row of maze.cells) {
    for (const cell of row) {
      if (!cell.active) continue;
      const x = padding + cell.col * unit;
      const y = padding + cell.row * unit;
      const [top, right, bottom, left] = cell.walls;

      if (top && !shouldSkip(cell, 0)) segments.push(`M${x} ${y}H${x + unit}`);
      if (left && !shouldSkip(cell, 3)) segments.push(`M${x} ${y}V${y + unit}`);
      const rightIsOuter = cell.col === maze.cols - 1 || !maze.cells[cell.row][cell.col + 1]?.active;
      const bottomIsOuter = cell.row === maze.rows - 1 || !maze.cells[cell.row + 1]?.[cell.col]?.active;
      if (right && rightIsOuter && !shouldSkip(cell, 1)) segments.push(`M${x + unit} ${y}V${y + unit}`);
      if (bottom && bottomIsOuter && !shouldSkip(cell, 2)) segments.push(`M${x} ${y + unit}H${x + unit}`);
    }
  }

  const path = maze.solution
    .map((cell, index) => `${index ? "L" : "M"}${padding + (cell.col + .5) * unit} ${padding + (cell.row + .5) * unit}`)
    .join("");
  const startX = padding + (maze.start.col + .5) * unit;
  const startY = padding + (maze.start.row + .5) * unit;
  const endX = padding + (maze.end.col + .5) * unit;
  const endY = padding + (maze.end.row + .5) * unit;
  const baseStroke = state.difficulty === "expert" ? 1.4 : 1.8;
  const strokeWidth = {
    thin: baseStroke * .65,
    normal: baseStroke,
    thick: baseStroke * 1.75
  }[state.lineWidth];
  const solutionMarkup = state.showSolution
    ? `<path d="${path}" fill="none" stroke="#f54a45" stroke-width="${Math.max(3, unit * .24)}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 8" opacity=".72"/>`
    : "";

  elements.mazeSheet.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(DIFFICULTIES[state.difficulty].label)}迷宫">
      <title>${escapeXml(DIFFICULTIES[state.difficulty].label)}迷宫图纸</title>
      <path d="${segments.join("")}" fill="none" stroke="${state.color}" stroke-width="${strokeWidth}" stroke-linecap="square"/>
      ${solutionMarkup}
      <circle cx="${startX}" cy="${startY}" r="${unit * .25}" fill="#27a35a"/>
      <circle cx="${endX}" cy="${endY}" r="${unit * .25}" fill="#f54a45"/>
      <text x="${startX}" y="${startY - unit * .42}" text-anchor="middle" fill="#111820" font-family="DM Mono, monospace" font-size="${unit * .45}">START</text>
      <text x="${endX}" y="${endY - unit * .42}" text-anchor="middle" fill="#111820" font-family="DM Mono, monospace" font-size="${unit * .45}">END</text>
    </svg>
  `;
}

function differenceCount() {
  return { easy: 3, medium: 5, hard: 7, expert: 9 }[state.difficulty];
}

function createDifferenceArtwork(image, count) {
  const width = 720;
  const height = 520;
  const original = document.createElement("canvas");
  const changed = document.createElement("canvas");
  original.width = changed.width = width;
  original.height = changed.height = height;
  const originalContext = original.getContext("2d");
  const changedContext = changed.getContext("2d");

  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const drawX = (width - drawWidth) / 2;
  const drawY = (height - drawHeight) / 2;
  originalContext.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  changedContext.drawImage(original, 0, 0);
  const sourcePixels = originalContext.getImageData(0, 0, width, height).data;
  const pixelAt = (x, y) => {
    const safeX = Math.max(0, Math.min(width - 1, Math.round(x)));
    const safeY = Math.max(0, Math.min(height - 1, Math.round(y)));
    const offset = (safeY * width + safeX) * 4;
    return [sourcePixels[offset], sourcePixels[offset + 1], sourcePixels[offset + 2]];
  };
  const analyzePatch = (point) => {
    const samples = [
      pixelAt(point.x - 20, point.y),
      pixelAt(point.x + 20, point.y),
      pixelAt(point.x, point.y - 20),
      pixelAt(point.x, point.y + 20),
      pixelAt(point.x, point.y)
    ];
    const ranges = [0, 1, 2].map((channel) => {
      const values = samples.map((sample) => sample[channel]);
      return Math.max(...values) - Math.min(...values);
    });
    const average = [0, 1, 2].map((channel) => (
      samples.reduce((sum, sample) => sum + sample[channel], 0) / samples.length
    ));
    return {
      detail: ranges[0] + ranges[1] + ranges[2] + Math.random() * 20,
      average
    };
  };

  const candidates = [];
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      const point = {
        x: Math.round(width * (.12 + col * .19 + (Math.random() - .5) * .05)),
        y: Math.round(height * (.14 + row * .24 + (Math.random() - .5) * .06))
      };
      candidates.push({ ...point, ...analyzePatch(point) });
    }
  }
  const detailed = [...candidates].sort((a, b) => b.detail - a.detail);
  const quiet = [...candidates].sort((a, b) => a.detail - b.detail);
  const targetOrder = [];
  for (let index = 0; targetOrder.length < count && index < candidates.length; index += 1) {
    const candidate = index % 2 === 0 ? detailed[Math.floor(index / 2)] : quiet[Math.floor(index / 2)];
    if (!targetOrder.includes(candidate)) targetOrder.push(candidate);
  }
  const colorDistance = (first, second) => Math.sqrt(
    first.average.reduce((sum, channel, index) => sum + (channel - second.average[index]) ** 2, 0)
  );
  const points = targetOrder.map((point, index) => {
    const sourcePool = index % 2 === 0 ? quiet : detailed;
    const source = [...sourcePool]
      .filter((candidate) => candidate !== point)
      .sort((a, b) => {
        const scoreA = colorDistance(point, a) + Math.hypot(point.x - a.x, point.y - a.y) * .08;
        const scoreB = colorDistance(point, b) + Math.hypot(point.x - b.x, point.y - b.y) * .08;
        return scoreA - scoreB;
      })[0];
    return {
      x: point.x,
      y: point.y,
      sourceX: source.x,
      sourceY: source.y,
      radius: 25 + (index % 3) * 4
    };
  });

  points.forEach((point, index) => {
    const diameter = point.radius * 2;
    const patch = document.createElement("canvas");
    patch.width = patch.height = diameter;
    const patchContext = patch.getContext("2d");
    patchContext.drawImage(
      original,
      point.sourceX - point.radius,
      point.sourceY - point.radius,
      diameter,
      diameter,
      0,
      0,
      diameter,
      diameter
    );
    if (index % 3 === 2) {
      const copy = document.createElement("canvas");
      copy.width = copy.height = diameter;
      copy.getContext("2d").drawImage(patch, 0, 0);
      patchContext.clearRect(0, 0, diameter, diameter);
      patchContext.translate(diameter, 0);
      patchContext.scale(-1, 1);
      patchContext.drawImage(copy, 0, 0);
      patchContext.setTransform(1, 0, 0, 1, 0, 0);
    }
    patchContext.globalCompositeOperation = "destination-in";
    const feather = patchContext.createRadialGradient(
      point.radius,
      point.radius,
      point.radius * .6,
      point.radius,
      point.radius,
      point.radius
    );
    feather.addColorStop(0, "rgba(0,0,0,1)");
    feather.addColorStop(1, "rgba(0,0,0,0)");
    patchContext.fillStyle = feather;
    patchContext.fillRect(0, 0, diameter, diameter);
    changedContext.drawImage(patch, point.x - point.radius, point.y - point.radius);
  });

  return {
    original: original.toDataURL("image/jpeg", .9),
    changed: changed.toDataURL("image/jpeg", .9),
    points,
    sourceWidth: width,
    sourceHeight: height
  };
}

function renderDifference() {
  if (!state.image || !state.differenceImage) {
    elements.mazeSheet.innerHTML = `
      <div class="difference-placeholder">
        <div>
          <i data-lucide="image-plus"></i>
          <strong>先上传一张清晰图片</strong>
          <span>系统会自动生成一组找不同题目</span>
        </div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const artwork = state.differenceImage;
  const portrait = state.orientation === "portrait";
  const viewWidth = portrait ? 800 : 1100;
  const viewHeight = portrait ? 1040 : 650;
  const imageWidth = portrait ? 620 : 500;
  const imageHeight = imageWidth * artwork.sourceHeight / artwork.sourceWidth;
  const placements = portrait
    ? [
      { x: 90, y: 50, label: "A · 原图" },
      { x: 90, y: 550, label: "B · 找不同" }
    ]
    : [
      { x: 34, y: 100, label: "A · 原图" },
      { x: 566, y: 100, label: "B · 找不同" }
    ];
  const answerMarks = state.showSolution
    ? artwork.points.map((point) => {
      const target = placements[1];
      const x = target.x + point.x / artwork.sourceWidth * imageWidth;
      const y = target.y + point.y / artwork.sourceHeight * imageHeight;
      const radius = point.radius / artwork.sourceWidth * imageWidth * 1.45;
      return `<circle cx="${x}" cy="${y}" r="${radius}" fill="none" stroke="${state.color}" stroke-width="5"/>`;
    }).join("")
    : "";

  elements.mazeSheet.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewWidth} ${viewHeight}" role="img" aria-label="找不同游戏图纸">
      <title>找出两张图片中的 ${artwork.points.length} 处不同</title>
      ${placements.map((placement, index) => `
        <text x="${placement.x}" y="${placement.y - 15}" fill="#111820" font-family="Noto Sans SC, sans-serif" font-size="18" font-weight="600">${placement.label}</text>
        <rect x="${placement.x - 2}" y="${placement.y - 2}" width="${imageWidth + 4}" height="${imageHeight + 4}" fill="#fff" stroke="#D9DCE1" stroke-width="2"/>
        <image href="${index === 0 ? artwork.original : artwork.changed}" x="${placement.x}" y="${placement.y}" width="${imageWidth}" height="${imageHeight}"/>
      `).join("")}
      ${answerMarks}
    </svg>
  `;
}

function connectPointCount() {
  return { easy: 16, medium: 24, hard: 36, expert: 48 }[state.difficulty];
}

function createConnectPoints(image, count) {
  const size = 72;
  const mask = largestComponent(maskFromImage(image, size, size)).mask;
  const edges = [];

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (!mask[row][col]) continue;
      const touchesOutside = neighbors(row, col, size, size).length < 4 ||
        neighbors(row, col, size, size).some(([nextRow, nextCol]) => !mask[nextRow][nextCol]);
      if (touchesOutside) edges.push({ row, col });
    }
  }

  if (edges.length < 4) return [];
  const center = edges.reduce((result, point) => ({
    x: result.x + point.col / edges.length,
    y: result.y + point.row / edges.length
  }), { x: 0, y: 0 });
  edges.forEach((point) => {
    point.angle = Math.atan2(point.row - center.y, point.col - center.x);
    point.radius = Math.hypot(point.col - center.x, point.row - center.y);
  });
  const angularDistance = (first, second) => {
    const direct = Math.abs(first - second);
    return Math.min(direct, Math.PI * 2 - direct);
  };
  const used = new Set();
  const points = Array.from({ length: count }, (_, index) => {
    const targetAngle = -Math.PI + index / count * Math.PI * 2;
    const point = [...edges]
      .filter((candidate) => !used.has(key(candidate.row, candidate.col)))
      .sort((a, b) => (
        angularDistance(a.angle, targetAngle) - angularDistance(b.angle, targetAngle) ||
        b.radius - a.radius
      ))[0];
    used.add(key(point.row, point.col));
    return point;
  });
  const topIndex = points.reduce((best, point, index) => (
    point.row < points[best].row ? index : best
  ), 0);
  return [...points.slice(topIndex), ...points.slice(0, topIndex)];
}

function renderConnect() {
  if (!state.image || !state.connectPoints.length) {
    elements.mazeSheet.innerHTML = `
      <div class="difference-placeholder">
        <div>
          <i data-lucide="pencil-line"></i>
          <strong>先上传一张主体清晰的图片</strong>
          <span>系统会把主体轮廓转换成数字连点</span>
        </div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const points = state.connectPoints;
  const width = 800;
  const height = 980;
  const paddingX = 90;
  const paddingY = 80;
  const contentWidth = width - paddingX * 2;
  const contentHeight = height - paddingY * 2;
  const mapped = points.map((point) => ({
    x: paddingX + point.col / 71 * contentWidth,
    y: paddingY + point.row / 71 * contentHeight,
    sourceX: point.col,
    sourceY: point.row
  }));
  const solution = state.showSolution
    ? `<path d="${mapped.map((point, index) => `${index ? "L" : "M"}${point.x} ${point.y}`).join("")}Z" fill="none" stroke="${state.color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`
    : "";
  const dots = mapped.map((point, index) => {
    const offsetLength = 14;
    const angle = Math.atan2(point.sourceY - 35.5, point.sourceX - 35.5);
    const labelX = point.x + Math.cos(angle) * offsetLength;
    const labelY = point.y + Math.sin(angle) * offsetLength + 4;
    return `
      <circle cx="${point.x}" cy="${point.y}" r="5" fill="#fff" stroke="#111820" stroke-width="2"/>
      <text x="${labelX}" y="${labelY}" text-anchor="middle" fill="#111820" font-family="DM Mono, monospace" font-size="12">${index + 1}</text>
    `;
  }).join("");

  elements.mazeSheet.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="连点成画游戏图纸">
      <title>按顺序连接 ${points.length} 个数字点</title>
      ${solution}
      ${dots}
    </svg>
  `;
}

function patternQuestionCount() {
  return { easy: 4, medium: 6, hard: 8, expert: 10 }[state.difficulty];
}

function shapeMarkup(type, x, y, size, filled = false) {
  const fill = filled ? state.color : "#fff";
  const common = `fill="${fill}" stroke="${state.color}" stroke-width="3"`;
  if (type === "circle") return `<circle cx="${x}" cy="${y}" r="${size * .42}" ${common}/>`;
  if (type === "triangle") {
    return `<path d="M${x} ${y - size * .48}L${x + size * .46} ${y + size * .4}L${x - size * .46} ${y + size * .4}Z" ${common}/>`;
  }
  if (type === "diamond") {
    return `<path d="M${x} ${y - size * .48}L${x + size * .48} ${y}L${x} ${y + size * .48}L${x - size * .48} ${y}Z" ${common}/>`;
  }
  if (type === "star") {
    const points = Array.from({ length: 10 }, (_, index) => {
      const angle = -Math.PI / 2 + index * Math.PI / 5;
      const radius = index % 2 === 0 ? size * .48 : size * .21;
      return `${x + Math.cos(angle) * radius},${y + Math.sin(angle) * radius}`;
    }).join(" ");
    return `<polygon points="${points}" ${common}/>`;
  }
  if (type === "hexagon") {
    const points = Array.from({ length: 6 }, (_, index) => {
      const angle = Math.PI / 6 + index * Math.PI / 3;
      return `${x + Math.cos(angle) * size * .46},${y + Math.sin(angle) * size * .46}`;
    }).join(" ");
    return `<polygon points="${points}" ${common}/>`;
  }
  return `<rect x="${x - size * .4}" y="${y - size * .4}" width="${size * .8}" height="${size * .8}" rx="2" ${common}/>`;
}

function createPatternRows(count) {
  const shapes = ["circle", "square", "triangle", "diamond"];
  return Array.from({ length: count }, (_, rowIndex) => {
    const first = shapes[randomInt(shapes.length)];
    let second = shapes[randomInt(shapes.length)];
    while (second === first) second = shapes[randomInt(shapes.length)];
    let third = shapes[randomInt(shapes.length)];
    while (third === first || third === second) third = shapes[randomInt(shapes.length)];
    const patternLength = state.difficulty === "easy" ? 2 : rowIndex % 2 === 0 ? 3 : 2;
    const pattern = patternLength === 2 ? [first, second] : [first, second, third];
    const sequence = Array.from({ length: 5 }, (_, index) => pattern[index % pattern.length]);
    const answer = sequence[4];
    const options = shuffle([answer, ...shapes.filter((shape) => shape !== answer).slice(0, 2)]);
    return { sequence, answer, options, correctIndex: options.indexOf(answer) };
  });
}

function renderPattern() {
  const rows = state.patternRows;
  const width = 800;
  const height = 980;
  const rowHeight = Math.min(138, 850 / rows.length);
  const top = 75;
  const sequenceX = [75, 145, 215, 285, 355];
  const optionX = [520, 610, 700];
  const markup = rows.map((row, rowIndex) => {
    const y = top + rowIndex * rowHeight;
    const sequence = row.sequence.map((shape, index) => (
      index === 4
        ? `<rect x="${sequenceX[index] - 25}" y="${y - 25}" width="50" height="50" rx="5" fill="#fff" stroke="#AAB0B8" stroke-width="2" stroke-dasharray="5 5"/><text x="${sequenceX[index]}" y="${y + 8}" text-anchor="middle" fill="#8F959E" font-family="DM Mono, monospace" font-size="24">?</text>`
        : shapeMarkup(shape, sequenceX[index], y, 42)
    )).join("");
    const options = row.options.map((shape, index) => (
      `${shapeMarkup(shape, optionX[index], y, 38)}
      <text x="${optionX[index]}" y="${y + 40}" text-anchor="middle" fill="#646A73" font-family="DM Mono, monospace" font-size="11">${String.fromCharCode(65 + index)}</text>`
    )).join("");
    const answer = state.showSolution
      ? `<circle cx="${optionX[row.correctIndex]}" cy="${y}" r="30" fill="none" stroke="#F54A45" stroke-width="4"/>`
      : "";
    return `
      <text x="24" y="${y + 6}" fill="#646A73" font-family="DM Mono, monospace" font-size="13">${rowIndex + 1}</text>
      ${sequence}
      <path d="M410 ${y}H460" fill="none" stroke="#C9CDD4" stroke-width="2"/>
      <path d="M453 ${y - 6}L462 ${y}L453 ${y + 6}" fill="none" stroke="#C9CDD4" stroke-width="2"/>
      ${options}
      ${answer}
    `;
  }).join("");

  elements.mazeSheet.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="图形规律游戏图纸">
      <title>观察规律并选择正确图形</title>
      ${markup}
    </svg>
  `;
}

function sudokuConfig() {
  if (state.difficulty === "easy") return { size: 4, boxRows: 2, clues: 10 };
  if (state.difficulty === "medium") return { size: 4, boxRows: 2, clues: 7 };
  if (state.difficulty === "hard") return { size: 6, boxRows: 2, clues: 20 };
  return { size: 6, boxRows: 2, clues: 15 };
}

function sudokuCandidates(grid, row, col, size, boxRows) {
  const boxCols = size / boxRows;
  const used = new Set();
  for (let index = 0; index < size; index += 1) {
    if (grid[row][index] !== null) used.add(grid[row][index]);
    if (grid[index][col] !== null) used.add(grid[index][col]);
  }
  const rowStart = Math.floor(row / boxRows) * boxRows;
  const colStart = Math.floor(col / boxCols) * boxCols;
  for (let y = rowStart; y < rowStart + boxRows; y += 1) {
    for (let x = colStart; x < colStart + boxCols; x += 1) {
      if (grid[y][x] !== null) used.add(grid[y][x]);
    }
  }
  return Array.from({ length: size }, (_, value) => value).filter((value) => !used.has(value));
}

function countSudokuSolutions(grid, size, boxRows, limit = 2) {
  let best = null;
  let bestOptions = null;
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (grid[row][col] !== null) continue;
      const options = sudokuCandidates(grid, row, col, size, boxRows);
      if (!options.length) return 0;
      if (!bestOptions || options.length < bestOptions.length) {
        best = [row, col];
        bestOptions = options;
      }
    }
  }
  if (!best) return 1;

  let solutions = 0;
  const [row, col] = best;
  for (const value of bestOptions) {
    grid[row][col] = value;
    solutions += countSudokuSolutions(grid, size, boxRows, limit - solutions);
    grid[row][col] = null;
    if (solutions >= limit) return solutions;
  }
  return solutions;
}

function createSudokuPuzzle() {
  const config = sudokuConfig();
  const { size, boxRows, clues } = config;
  const boxCols = size / boxRows;
  const symbols = shuffle(Array.from({ length: size }, (_, index) => index));
  const bandOrder = shuffle(Array.from({ length: size / boxRows }, (_, index) => index));
  const stackOrder = shuffle(Array.from({ length: size / boxCols }, (_, index) => index));
  const rowOrder = bandOrder.flatMap((band) => (
    shuffle(Array.from({ length: boxRows }, (_, index) => band * boxRows + index))
  ));
  const colOrder = stackOrder.flatMap((stack) => (
    shuffle(Array.from({ length: boxCols }, (_, index) => stack * boxCols + index))
  ));
  const pattern = (row, col) => (row * boxCols + Math.floor(row / boxRows) + col) % size;
  const solution = rowOrder.map((row) => (
    colOrder.map((col) => symbols[pattern(row, col)])
  ));
  const puzzle = solution.map((row) => [...row]);
  const positions = shuffle(Array.from({ length: size * size }, (_, index) => index));
  let remaining = size * size;

  for (const position of positions) {
    if (remaining <= clues) break;
    const row = Math.floor(position / size);
    const col = position % size;
    const previous = puzzle[row][col];
    puzzle[row][col] = null;
    const testGrid = puzzle.map((line) => [...line]);
    if (countSudokuSolutions(testGrid, size, boxRows) !== 1) {
      puzzle[row][col] = previous;
    } else {
      remaining -= 1;
    }
  }

  return { ...config, boxCols, puzzle, solution, remaining };
}

function renderSudoku() {
  const game = state.sudokuPuzzle;
  if (!game) return;
  const width = 800;
  const height = 920;
  const boardSize = 640;
  const originX = 80;
  const originY = 100;
  const cellSize = boardSize / game.size;
  const symbols = ["circle", "square", "triangle", "diamond", "star", "hexagon"];
  const gridLines = [];
  for (let index = 0; index <= game.size; index += 1) {
    const verticalWidth = index % game.boxCols === 0 ? 5 : 1.5;
    const horizontalWidth = index % game.boxRows === 0 ? 5 : 1.5;
    gridLines.push(`<path d="M${originX + index * cellSize} ${originY}V${originY + boardSize}" stroke="#111820" stroke-width="${verticalWidth}"/>`);
    gridLines.push(`<path d="M${originX} ${originY + index * cellSize}H${originX + boardSize}" stroke="#111820" stroke-width="${horizontalWidth}"/>`);
  }
  const cells = game.puzzle.flatMap((row, rowIndex) => (
    row.map((value, colIndex) => {
      const answerValue = game.solution[rowIndex][colIndex];
      const isAnswer = value === null;
      if (isAnswer && !state.showSolution) return "";
      const x = originX + (colIndex + .5) * cellSize;
      const y = originY + (rowIndex + .5) * cellSize;
      const markup = shapeMarkup(symbols[isAnswer ? answerValue : value], x, y, cellSize * .44);
      return isAnswer
        ? `<g data-answer="true" opacity=".48">${markup}</g>`
        : markup;
    })
  )).join("");

  elements.mazeSheet.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="图形数独游戏图纸">
      <title>${game.size} 乘 ${game.size} 图形数独</title>
      <text x="${width / 2}" y="45" text-anchor="middle" fill="#646A73" font-family="Noto Sans SC, sans-serif" font-size="16">每行、每列、每个粗线宫格中的图形不能重复</text>
      ${gridLines.join("")}
      ${cells}
    </svg>
  `;
}

function oneStrokeTemplate() {
  const easy = {
    points: [[160, 650], [640, 650], [640, 300], [160, 300], [400, 100]],
    route: [0, 1, 2, 3, 0, 2, 4, 3]
  };
  const medium = {
    points: [[120, 650], [400, 650], [680, 650], [680, 360], [540, 150], [400, 360], [260, 150], [120, 360]],
    route: [0, 1, 5, 7, 0, 5, 6, 7, 1, 2, 3, 5, 4, 3]
  };
  const hard = {
    points: [[100, 700], [300, 700], [500, 700], [700, 700], [700, 400], [500, 400], [300, 400], [100, 400], [300, 120], [500, 120]],
    route: [0, 1, 6, 7, 0, 6, 8, 7, 1, 2, 5, 6, 2, 3, 4, 5, 9, 4]
  };
  const expert = {
    points: [[80, 700], [280, 700], [520, 700], [720, 700], [720, 400], [520, 400], [280, 400], [80, 400], [80, 150], [280, 150], [520, 150], [720, 150]],
    route: [0, 1, 6, 7, 0, 6, 9, 8, 7, 1, 2, 5, 6, 2, 3, 4, 5, 9, 4, 10, 11, 3, 9, 10, 5, 11]
  };
  return { easy, medium, hard, expert }[state.difficulty];
}

function createOneStrokePuzzle() {
  const template = oneStrokeTemplate();
  const flipX = Math.random() > .5;
  const flipY = Math.random() > .5;
  const points = template.points.map(([x, y]) => ({
    x: flipX ? 800 - x : x,
    y: flipY ? 820 - y : y
  }));
  const edges = template.route.slice(1).map((to, index) => ({
    from: template.route[index],
    to,
    step: index + 1
  }));
  return {
    points,
    edges,
    route: [...template.route],
    start: template.route[0],
    end: template.route[template.route.length - 1]
  };
}

function analyzeOneStroke(puzzle) {
  const degrees = Array(puzzle.points.length).fill(0);
  const adjacency = Array.from({ length: puzzle.points.length }, () => []);
  const uniqueEdges = new Set();
  puzzle.edges.forEach(({ from, to }) => {
    degrees[from] += 1;
    degrees[to] += 1;
    adjacency[from].push(to);
    adjacency[to].push(from);
    uniqueEdges.add([Math.min(from, to), Math.max(from, to)].join("-"));
  });
  const visited = new Set();
  const stack = [puzzle.start];
  while (stack.length) {
    const node = stack.pop();
    if (visited.has(node)) continue;
    visited.add(node);
    adjacency[node].forEach((next) => stack.push(next));
  }
  const oddVertices = degrees
    .map((degree, index) => ({ degree, index }))
    .filter(({ degree }) => degree % 2 === 1)
    .map(({ index }) => index);
  return {
    valid: uniqueEdges.size === puzzle.edges.length &&
      visited.size === puzzle.points.length &&
      oddVertices.length === 2 &&
      oddVertices.includes(puzzle.start) &&
      oddVertices.includes(puzzle.end),
    oddVertices,
    uniqueEdgeCount: uniqueEdges.size
  };
}

function renderOneStroke() {
  const game = state.oneStrokePuzzle;
  if (!game) return;
  const width = 800;
  const height = 900;
  const edges = game.edges.map(({ from, to }) => {
    const start = game.points[from];
    const end = game.points[to];
    return `<path d="M${start.x} ${start.y}L${end.x} ${end.y}" fill="none" stroke="${state.color}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join("");
  const answer = state.showSolution
    ? game.edges.map(({ from, to, step }) => {
      const start = game.points[from];
      const end = game.points[to];
      const midX = (start.x + end.x) / 2;
      const midY = (start.y + end.y) / 2;
      const length = Math.max(1, Math.hypot(end.x - start.x, end.y - start.y));
      const offset = step % 2 === 0 ? 14 : -14;
      const x = midX - (end.y - start.y) / length * offset;
      const y = midY + (end.x - start.x) / length * offset;
      return `
        <circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#F54A45" stroke-width="2"/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#F54A45" font-family="DM Mono, monospace" font-size="10" font-weight="500">${step}</text>
      `;
    }).join("")
    : "";
  const nodes = game.points.map((point, index) => {
    const isStart = index === game.start;
    const isEnd = index === game.end;
    const fill = isStart ? "#34C724" : isEnd ? "#F54A45" : "#fff";
    const label = isStart
      ? `<text x="${point.x}" y="${point.y - 22}" text-anchor="middle" fill="#198C10" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="600">起点</text>`
      : isEnd
        ? `<text x="${point.x}" y="${point.y - 22}" text-anchor="middle" fill="#D9363E" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="600">终点</text>`
        : "";
    return `${label}<circle cx="${point.x}" cy="${point.y}" r="13" fill="${fill}" stroke="#111820" stroke-width="3"/>`;
  }).join("");

  elements.mazeSheet.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="一笔画游戏图纸">
      <title>从绿色起点出发，不重复地画完所有线段</title>
      <text x="${width / 2}" y="45" text-anchor="middle" fill="#646A73" font-family="Noto Sans SC, sans-serif" font-size="16">不抬笔、不重复经过线段，一次画到红色终点</text>
      ${edges}
      ${answer}
      ${nodes}
    </svg>
  `;
}

function numberMazeConfig() {
  return {
    easy: { size: 5, maxStep: 2, minMoves: 5, density: .76 },
    medium: { size: 6, maxStep: 3, minMoves: 6, density: .82 },
    hard: { size: 7, maxStep: 4, minMoves: 7, density: .87 },
    expert: { size: 8, maxStep: 5, minMoves: 8, density: .9 }
  }[state.difficulty];
}

function numberMazeMoves(game, row, col) {
  const value = game.grid[row]?.[col];
  if (!Number.isInteger(value) || value <= 0) return [];
  return [
    [row, col + value],
    [row + value, col]
  ].filter(([nextRow, nextCol]) => (
    nextRow < game.size &&
    nextCol < game.size &&
    game.grid[nextRow][nextCol] !== null
  ));
}

function analyzeNumberMaze(game) {
  const memo = new Map();
  const goal = game.size - 1;
  const countFrom = (row, col) => {
    if (row === goal && col === goal) return 1;
    const cellKey = key(row, col);
    if (memo.has(cellKey)) return memo.get(cellKey);
    let total = 0;
    for (const [nextRow, nextCol] of numberMazeMoves(game, row, col)) {
      total += countFrom(nextRow, nextCol);
      if (total > 1) break;
    }
    const capped = Math.min(2, total);
    memo.set(cellKey, capped);
    return capped;
  };

  const solutionCount = countFrom(0, 0);
  const path = [[0, 0]];
  let row = 0;
  let col = 0;
  while (solutionCount === 1 && (row !== goal || col !== goal)) {
    const choices = numberMazeMoves(game, row, col)
      .filter(([nextRow, nextCol]) => countFrom(nextRow, nextCol) > 0);
    if (choices.length !== 1) break;
    [row, col] = choices[0];
    path.push([row, col]);
  }

  return {
    valid: solutionCount === 1 && row === goal && col === goal,
    solutionCount,
    path
  };
}

function createNumberMaze() {
  const config = numberMazeConfig();
  const { size, maxStep, minMoves, density } = config;

  const buildPathGame = () => {
    for (let attempt = 0; attempt < 400; attempt += 1) {
      const grid = Array.from({ length: size }, () => Array(size).fill(null));
      const path = [[0, 0]];
      let row = 0;
      let col = 0;

      while ((row !== size - 1 || col !== size - 1) && path.length < size * 3) {
        const candidates = [];
        for (let step = 1; step <= maxStep; step += 1) {
          if (col + step < size) candidates.push({ row, col: col + step, step });
          if (row + step < size) candidates.push({ row: row + step, col, step });
        }
        const filtered = candidates.filter((move) => (
          (move.row !== size - 1 || move.col !== size - 1) ||
          path.length >= minMoves
        ));
        if (!filtered.length) break;
        const shortMoves = filtered.filter((move) => move.step <= 2);
        const pool = shortMoves.length && Math.random() < .76 ? shortMoves : filtered;
        const next = pool[randomInt(pool.length)];
        grid[row][col] = next.step;
        row = next.row;
        col = next.col;
        path.push([row, col]);
      }

      if (row !== size - 1 || col !== size - 1 || path.length - 1 < minMoves) continue;
      grid[size - 1][size - 1] = 0;
      const game = { ...config, grid };
      const analysis = analyzeNumberMaze(game);
      if (analysis.valid) return game;
    }

    const grid = Array.from({ length: size }, () => Array(size).fill(null));
    for (let col = 0; col < size - 1; col += 1) grid[0][col] = 1;
    for (let row = 0; row < size - 1; row += 1) grid[row][size - 1] = 1;
    grid[size - 1][size - 1] = 0;
    return { ...config, grid };
  };

  const game = buildPathGame();
  const emptyCells = shuffle(
    game.grid.flatMap((row, rowIndex) => (
      row.flatMap((value, colIndex) => value === null ? [[rowIndex, colIndex]] : [])
    ))
  );
  const targetCount = Math.round(size * size * density);
  let numberCount = size * size - emptyCells.length;

  for (const [row, col] of emptyCells) {
    if (numberCount >= targetCount) break;
    const values = shuffle(Array.from({ length: maxStep }, (_, index) => index + 1));
    for (const value of values) {
      game.grid[row][col] = value;
      if (analyzeNumberMaze(game).valid) {
        numberCount += 1;
        break;
      }
      game.grid[row][col] = null;
    }
  }

  const analysis = analyzeNumberMaze(game);
  return {
    ...game,
    solution: analysis.path,
    solutionCount: analysis.solutionCount
  };
}

function renderNumberMaze() {
  const game = state.numberMaze;
  if (!game) return;
  const width = 800;
  const height = 930;
  const gridSize = 650;
  const left = (width - gridSize) / 2;
  const top = 112;
  const cellSize = gridSize / game.size;
  const fontSize = Math.min(34, cellSize * .36);
  const cellBackgrounds = [];
  const cellLabels = [];

  game.grid.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      const x = left + colIndex * cellSize;
      const y = top + rowIndex * cellSize;
      const isStart = rowIndex === 0 && colIndex === 0;
      const isGoal = rowIndex === game.size - 1 && colIndex === game.size - 1;
      const fill = value === null ? "url(#blockedCell)" : isStart ? "#F0FAF4" : isGoal ? "#FFF3F1" : "#FFFFFF";
      const stroke = isStart ? "#27A35A" : isGoal ? "#F54A45" : "#C9CDD4";
      const strokeWidth = isStart || isGoal ? 3 : 1.5;
      cellBackgrounds.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`
      );
      if (value === null) return;
      if (isStart) {
        cellLabels.push(`<text x="${x + 10}" y="${y + 18}" fill="#237B4B" font-family="DM Mono, monospace" font-size="11" font-weight="600">START</text>`);
      }
      if (isGoal) {
        cellLabels.push(`<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 5}" text-anchor="middle" fill="#D83931" font-family="DM Mono, monospace" font-size="${Math.min(18, cellSize * .24)}" font-weight="600">GOAL</text>`);
      } else {
        cellLabels.push(`<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + fontSize * .34}" text-anchor="middle" fill="${state.color}" font-family="DM Mono, monospace" font-size="${fontSize}" font-weight="500">${value}</text>`);
      }
    });
  });

  const solutionPoints = game.solution
    .map(([row, col]) => `${left + (col + .5) * cellSize},${top + (row + .5) * cellSize}`)
    .join(" ");
  const solutionMarkup = state.showSolution
    ? `<polyline points="${solutionPoints}" fill="none" stroke="#F54A45" stroke-width="${Math.max(6, cellSize * .08)}" stroke-linecap="round" stroke-linejoin="round" opacity=".62"/>`
    : "";

  elements.mazeSheet.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="唯一解数字迷宫图纸" data-game="number-maze" data-solution-count="${game.solutionCount}" data-solution-length="${game.solution.length}">
      <title>从 START 出发，按数字向右或向下跳到 GOAL</title>
      <defs>
        <pattern id="blockedCell" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="#F2F3F5"/>
          <path d="M0 0V10" stroke="#E1E3E8" stroke-width="3"/>
        </pattern>
      </defs>
      <text x="${width / 2}" y="45" text-anchor="middle" fill="#41464F" font-family="Noto Sans SC, sans-serif" font-size="18" font-weight="600">每次向右或向下，跳当前数字对应的格数</text>
      <text x="${width / 2}" y="74" text-anchor="middle" fill="#8F959E" font-family="Noto Sans SC, sans-serif" font-size="13">灰格不可进入 · 找到从 START 到 GOAL 的唯一路线</text>
      ${cellBackgrounds.join("")}
      ${solutionMarkup}
      ${cellLabels.join("")}
      <text x="${width / 2}" y="${top + gridSize + 50}" text-anchor="middle" fill="#646A73" font-family="DM Mono, monospace" font-size="13">MOVE RIGHT OR DOWN · JUMP EXACTLY THE NUMBER OF CELLS</text>
    </svg>
  `;
}

function renderCurrentGame() {
  if (EXTRA_GAME_TYPES.has(state.gameType)) {
    elements.mazeSheet.innerHTML = window.PuzzleLibrary.render(state.logicPuzzle, {
      showSolution: state.showSolution,
      color: state.color
    });
  } else if (state.gameType === "difference") renderDifference();
  else if (state.gameType === "connect") renderConnect();
  else if (state.gameType === "pattern") renderPattern();
  else if (state.gameType === "sudoku") renderSudoku();
  else if (state.gameType === "one-stroke") renderOneStroke();
  else if (state.gameType === "number-maze") renderNumberMaze();
  else renderMaze();
}

function updateGameUI() {
  const meta = GAME_CATALOG[state.gameType] || BASE_GAMES.maze;
  $$("#gameTypeControl [data-game]").forEach((button) => {
    button.classList.toggle("active", button.dataset.game === state.gameType);
  });
  elements.imageSection.classList.toggle("is-hidden", state.gameType !== "maze");
  elements.imageRequirement.textContent = "可选";
  elements.uploadHint.textContent = "自动提取轮廓与主色";
  elements.imageModeText.textContent = "轮廓模式已启用";
  elements.difficultyLabel.textContent = meta.difficultyLabel || "棋盘难度";
  elements.colorLabel.textContent = meta.colorLabel || "主题颜色";
  elements.solutionLabel.textContent = meta.solutionLabel;
  elements.solutionHint.textContent = meta.solutionHint;
  elements.generateLabel.textContent = `生成${meta.title}`;
  elements.paperKicker.textContent = `LITTLE BRAIN / ${meta.english}`;
  elements.paperTitle.textContent = state.gameType === "maze" ? state.titleText : meta.paperTitle;
  elements.paperFooterText.textContent = meta.rule;
  elements.gameAge.textContent = `适合 ${meta.age}`;
  elements.gameSkills.textContent = `主要锻炼：${meta.skills.join("、")}`;
}

function updatePaper() {
  elements.paper.classList.toggle("landscape", state.orientation === "landscape");
  elements.paper.classList.toggle("portrait", state.orientation === "portrait");
  elements.paperHeader.classList.toggle("is-hidden", !state.showTitle);
  const standardDifficulty = {
    maze: `DIFFICULTY 0${DIFFICULTIES[state.difficulty].level} / 04`,
    difference: `DIFFERENCES ${String(differenceCount()).padStart(2, "0")}`,
    connect: `DOTS ${String(connectPointCount()).padStart(2, "0")}`,
    pattern: `QUESTIONS ${String(patternQuestionCount()).padStart(2, "0")}`,
    sudoku: `GRID ${sudokuConfig().size} × ${sudokuConfig().size}`,
    "one-stroke": `EDGES ${String(state.oneStrokePuzzle?.edges.length || 0).padStart(2, "0")}`,
    "number-maze": `GRID ${state.numberMaze?.size || 0} × ${state.numberMaze?.size || 0} / MOVES ${String((state.numberMaze?.solution.length || 1) - 1).padStart(2, "0")}`
  }[state.gameType];
  elements.paperDifficulty.textContent = EXTRA_GAME_TYPES.has(state.gameType)
    ? `LEVEL 0${DIFFICULTIES[state.difficulty].level} / 04 · GRID ${window.PuzzleLibrary.summary(state.logicPuzzle)}`
    : standardDifficulty;
  document.documentElement.style.setProperty("--paper-scale", state.zoom);
  const paperPixelWidth = state.orientation === "portrait" ? 794 : 1123;
  document.documentElement.style.setProperty("--paper-scaled-width", `${paperPixelWidth * state.zoom}px`);
  elements.zoomValue.textContent = `${Math.round(state.zoom * 100)}%`;
  const { cols, rows } = dimensions();
  const orientationLabel = state.orientation === "portrait" ? "A4 纵向" : "A4 横向";
  const shapeLabel = state.image ? "图片轮廓" : SHAPES[state.shape];
  const standardMeta = {
    maze: `${DIFFICULTIES[state.difficulty].label} · ${cols} × ${rows} · ${shapeLabel} · ${orientationLabel}`,
    difference: `找不同 · ${differenceCount()} 处 · ${orientationLabel}`,
    connect: `连点成画 · ${connectPointCount()} 点 · ${orientationLabel}`,
    pattern: `规律游戏 · ${patternQuestionCount()} 题 · ${orientationLabel}`,
    sudoku: `图形数独 · ${sudokuConfig().size} × ${sudokuConfig().size} · ${orientationLabel}`,
    "one-stroke": `一笔画 · ${state.oneStrokePuzzle?.edges.length || 0} 条线 · ${orientationLabel}`,
    "number-maze": `数字迷宫 · ${state.numberMaze?.size || 0} × ${state.numberMaze?.size || 0} · ${(state.numberMaze?.solution.length || 1) - 1} 步 · ${orientationLabel}`
  }[state.gameType];
  const gameMeta = GAME_CATALOG[state.gameType] || BASE_GAMES.maze;
  elements.mazeMeta.textContent = EXTRA_GAME_TYPES.has(state.gameType)
    ? `${gameMeta.title} · ${gameMeta.age} · ${DIFFICULTIES[state.difficulty].label} · ${orientationLabel}`
    : standardMeta;
  let printStyle = $("#printPageStyle");
  if (!printStyle) {
    printStyle = document.createElement("style");
    printStyle.id = "printPageStyle";
    document.head.appendChild(printStyle);
  }
  printStyle.textContent = `@page { size: A4 ${state.orientation}; margin: 0; }`;
}

function generateMaze() {
  const { rows, cols } = dimensions();
  const mask = state.image
    ? maskFromImage(state.image, rows, cols)
    : largestComponent(shapeMask(state.shape, rows, cols)).mask;
  state.maze = carveMaze(mask);
  renderMaze();
}

function generateCurrentGame(showNotice = false) {
  if (EXTRA_GAME_TYPES.has(state.gameType)) {
    state.logicPuzzle = window.PuzzleLibrary.create(state.gameType, state.difficulty);
    renderCurrentGame();
  } else if (state.gameType === "difference" || state.gameType === "connect") {
    if (!state.image) {
      if (state.gameType === "difference") {
        state.differenceImage = "";
        renderDifference();
      } else {
        state.connectPoints = [];
        renderConnect();
      }
      updateGameUI();
      updatePaper();
      savePreferences();
      if (showNotice) showToast("请先上传一张参考图片");
      return;
    }
    if (state.gameType === "difference") {
      state.differenceImage = createDifferenceArtwork(state.image, differenceCount());
      renderDifference();
    } else {
      state.connectPoints = createConnectPoints(state.image, connectPointCount());
      renderConnect();
    }
  } else if (state.gameType === "pattern") {
    state.patternRows = createPatternRows(patternQuestionCount());
    renderPattern();
  } else if (state.gameType === "sudoku") {
    state.sudokuPuzzle = createSudokuPuzzle();
    renderSudoku();
  } else if (state.gameType === "one-stroke") {
    state.oneStrokePuzzle = createOneStrokePuzzle();
    renderOneStroke();
  } else if (state.gameType === "number-maze") {
    state.numberMaze = createNumberMaze();
    renderNumberMaze();
  } else {
    generateMaze();
  }
  updateGameUI();
  updatePaper();
  savePreferences();
  if (showNotice) {
    const notice = {
      maze: "已生成新的迷宫图纸",
      difference: "已生成新的找不同图纸",
      connect: "已生成新的连点成画",
      pattern: "已生成新的规律游戏",
      sudoku: "已生成新的图形数独",
      "one-stroke": "已生成新的一笔画",
      "number-maze": "已生成唯一解数字迷宫"
    }[state.gameType];
    showToast(notice || `已生成新的${GAME_CATALOG[state.gameType].title}`);
  }
}

function setDifficulty(value) {
  state.difficulty = value;
  $$("#difficultyControl button").forEach((button) => {
    button.classList.toggle("active", button.dataset.value === value);
  });
}

function setColor(value) {
  if (!/^#[0-9a-f]{6}$/i.test(value)) return false;
  state.color = value.toUpperCase();
  elements.color.value = state.color;
  elements.colorText.value = state.color;
  return true;
}

function sideFromText(prompt, subject) {
  const sideWords = [
    ["上方", 0], ["上边", 0], ["顶部", 0], ["上面", 0],
    ["右侧", 1], ["右边", 1], ["右方", 1],
    ["下方", 2], ["下边", 2], ["底部", 2], ["下面", 2],
    ["左侧", 3], ["左边", 3], ["左方", 3]
  ];
  for (const [word, side] of sideWords) {
    const connector = "[^，。,；;\\n]{0,6}";
    const subjectFirst = new RegExp(`(?:${subject})${connector}${word}`);
    const sideFirst = new RegExp(`${word}${connector}(?:${subject})`);
    if (subjectFirst.test(prompt) || sideFirst.test(prompt)) return side;
  }
  return null;
}

function renderInstructionResult(tags) {
  elements.instructionResult.classList.remove("is-hidden");
  elements.instructionResult.classList.toggle("unmatched", tags.length === 0);
  elements.instructionSummary.textContent = tags.length
    ? `已应用 ${tags.length} 项要求`
    : "没有识别出可执行参数";
  elements.instructionTags.replaceChildren();
  if (!tags.length) {
    const tag = document.createElement("span");
    tag.textContent = "可尝试：心形、30×40、入口在左侧、标题为…";
    elements.instructionTags.appendChild(tag);
    return;
  }
  tags.forEach((text) => {
    const tag = document.createElement("span");
    tag.textContent = text;
    elements.instructionTags.appendChild(tag);
  });
}

function applyInstruction() {
  const prompt = elements.prompt.value.trim();
  if (!prompt) {
    showToast("请先输入一条生成指令");
    elements.prompt.focus();
    return;
  }

  const tags = [];
  let difficultyFound = false;
  if (/专家|极难|超难|大师|地狱/.test(prompt)) {
    setDifficulty("expert");
    difficultyFound = true;
  } else if (/困难|高难|复杂|成人/.test(prompt)) {
    setDifficulty("hard");
    difficultyFound = true;
  } else if (/简单|容易|入门|儿童|幼儿|小朋友|低龄/.test(prompt)) {
    setDifficulty("easy");
    difficultyFound = true;
  } else if (/中等|普通|适中|标准/.test(prompt)) {
    setDifficulty("medium");
    difficultyFound = true;
  }

  const age = prompt.match(/(\d{1,2})\s*岁/);
  if (age) {
    const number = Number(age[1]);
    if (number <= 7) setDifficulty("easy");
    else if (number <= 11) setDifficulty("medium");
    else setDifficulty("hard");
    difficultyFound = true;
  }
  if (difficultyFound) {
    state.customCols = null;
    state.customRows = null;
    tags.push(`难度：${DIFFICULTIES[state.difficulty].label}`);
  }

  if (/横向|横版|横着|landscape/i.test(prompt)) {
    state.orientation = "landscape";
    tags.push("纸张：A4 横向");
  } else if (/纵向|竖向|竖版|竖着|portrait/i.test(prompt)) {
    state.orientation = "portrait";
    tags.push("纸张：A4 纵向");
  }
  elements.orientation.value = state.orientation;

  let grid = prompt.match(/(\d{1,2})\s*(?:×|x|X|\*)\s*(\d{1,2})/);
  if (!grid) grid = prompt.match(/(\d{1,2})\s*列\D{0,4}(\d{1,2})\s*行/);
  if (grid) {
    const cols = Math.max(8, Math.min(80, Number(grid[1])));
    const rows = Math.max(8, Math.min(80, Number(grid[2])));
    if (cols * rows <= 5000) {
      state.customCols = cols;
      state.customRows = rows;
      tags.push(`网格：${cols} × ${rows}`);
    } else {
      state.customCols = 50;
      state.customRows = 70;
      tags.push("网格：50 × 70（打印上限）");
    }
  } else {
    const reverseGrid = prompt.match(/(\d{1,2})\s*行\D{0,4}(\d{1,2})\s*列/);
    if (reverseGrid) {
      state.customCols = Math.max(8, Math.min(80, Number(reverseGrid[2])));
      state.customRows = Math.max(8, Math.min(80, Number(reverseGrid[1])));
      tags.push(`网格：${state.customCols} × ${state.customRows}`);
    }
  }

  const shapeMatch = [
    [/心形|爱心/, "heart"],
    [/圆形|圆型|圆圈/, "circle"],
    [/菱形|钻石形/, "diamond"],
    [/五角星|星形|星星/, "star"],
    [/矩形|长方形|方形|正方形/, "rectangle"]
  ].find(([pattern]) => pattern.test(prompt));
  if (shapeMatch) {
    state.shape = shapeMatch[1];
    tags.push(`形状：${SHAPES[state.shape]}`);
  }

  const hex = prompt.match(/#[0-9a-f]{6}\b/i);
  if (hex) {
    setColor(hex[0]);
    tags.push(`颜色：${state.color}`);
  } else {
    const colorName = Object.keys(COLOR_WORDS).find((name) => prompt.includes(name));
    const themes = [
      [/海洋|海底|冰雪/, ["#1677C8", "海洋蓝"]],
      [/森林|草地|自然/, ["#2F855A", "森林绿"]],
      [/火山|熔岩|火焰/, ["#C2412D", "熔岩红"]],
      [/太空|宇宙|星空/, ["#3B3A83", "星空紫"]],
      [/糖果|公主|梦幻/, ["#D94881", "糖果粉"]]
    ];
    const theme = themes.find(([pattern]) => pattern.test(prompt));
    if (colorName) {
      setColor(COLOR_WORDS[colorName]);
      tags.push(`颜色：${colorName}`);
    } else if (theme) {
      setColor(theme[1][0]);
      tags.push(`主题色：${theme[1][1]}`);
    }
  }

  if (/隐藏答案|不要答案|不显示答案|无答案|去掉答案/.test(prompt)) {
    state.showSolution = false;
    tags.push("答案：隐藏");
  } else if (/显示答案|带答案|答案路径|附答案|需要答案/.test(prompt)) {
    state.showSolution = true;
    tags.push("答案：显示");
  }
  elements.solution.checked = state.showSolution;

  if (/粗线|加粗|线条粗/.test(prompt)) {
    state.lineWidth = "thick";
    tags.push("线条：粗");
  } else if (/细线|纤细|线条细/.test(prompt)) {
    state.lineWidth = "thin";
    tags.push("线条：细");
  } else if (/标准线|正常线/.test(prompt)) {
    state.lineWidth = "normal";
    tags.push("线条：标准");
  }

  const startSide = sideFromText(prompt, "入口|起点|开始");
  if (startSide !== null) {
    state.startSide = startSide;
    tags.push(`入口：${SIDE_LABELS[startSide]}`);
  }
  const endSide = sideFromText(prompt, "出口|终点|结束");
  if (endSide !== null) {
    state.endSide = endSide;
    tags.push(`出口：${SIDE_LABELS[endSide]}`);
  }

  const titleMatch = prompt.match(/(?:标题|名称|题目)\s*(?:为|是|叫|：|:)\s*[“"'‘]?([^，。,\n”"'’]{1,24})/);
  if (titleMatch) {
    state.titleText = titleMatch[1].trim();
    state.showTitle = true;
    tags.push(`标题：${state.titleText}`);
  }
  if (/不要标题|隐藏标题|无标题|去掉标题/.test(prompt)) {
    state.showTitle = false;
    tags.push("标题：隐藏");
  } else if (/显示标题|保留标题/.test(prompt)) {
    state.showTitle = true;
    tags.push("标题：显示");
  }
  elements.title.checked = state.showTitle;

  renderInstructionResult(tags);
  generateMaze();
  showToast(tags.length ? `已应用 ${tags.length} 项要求` : "未识别参数，已按当前设置重绘");
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => elements.toast.classList.remove("show"), 1800);
}

function savePreferences() {
  const preferences = {
    gameType: state.gameType,
    difficulty: state.difficulty,
    orientation: state.orientation,
    color: state.color,
    showSolution: state.showSolution,
    showTitle: state.showTitle
  };
  localStorage.setItem("mazepress-preferences", JSON.stringify(preferences));
  $("#saveState").textContent = "已自动保存";
}

function loadPreferences() {
  try {
    const preferences = JSON.parse(localStorage.getItem("mazepress-preferences"));
    if (!preferences) return;
    if (GAME_CATALOG[preferences.gameType]) {
      state.gameType = preferences.gameType;
    }
    if (DIFFICULTIES[preferences.difficulty]) setDifficulty(preferences.difficulty);
    if (["portrait", "landscape"].includes(preferences.orientation)) state.orientation = preferences.orientation;
    if (preferences.color) setColor(preferences.color);
    state.showSolution = Boolean(preferences.showSolution);
    state.showTitle = preferences.showTitle !== false;
  } catch {
    localStorage.removeItem("mazepress-preferences");
  }
}

function downloadSvg() {
  const svg = elements.mazeSheet.querySelector("svg");
  if (!svg) return;
  const source = new XMLSerializer().serializeToString(svg);
  const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `little-mind-${state.gameType}-${Date.now()}.svg`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("SVG 图纸已下载");
}

function adjustZoom(delta) {
  state.zoom = Math.min(1, Math.max(.35, Number((state.zoom + delta).toFixed(2))));
  updatePaper();
}

function fitPage() {
  const stage = $("#paperStage");
  const paperWidth = state.orientation === "portrait" ? 794 : 1123;
  const paperHeight = state.orientation === "portrait" ? 1123 : 794;
  const widthScale = (stage.clientWidth - 80) / paperWidth;
  const heightScale = (stage.clientHeight - 110) / paperHeight;
  state.zoom = Math.min(1, Math.max(.35, Math.min(widthScale, heightScale)));
  updatePaper();
}

elements.difficulty.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-value]");
  if (!button) return;
  setDifficulty(button.dataset.value);
  state.customCols = null;
  state.customRows = null;
  generateCurrentGame();
});

elements.gameType.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-game]");
  if (!button) return;
  state.gameType = button.dataset.game;
  state.showSolution = false;
  elements.solution.checked = false;
  generateCurrentGame();
  requestAnimationFrame(fitPage);
});

elements.orientation.addEventListener("change", () => {
  state.orientation = elements.orientation.value;
  generateCurrentGame();
  requestAnimationFrame(fitPage);
});

elements.color.addEventListener("input", () => {
  setColor(elements.color.value);
  renderCurrentGame();
  savePreferences();
});

elements.colorText.addEventListener("change", () => {
  if (!setColor(elements.colorText.value)) {
    elements.colorText.value = state.color;
    showToast("请输入 6 位十六进制颜色");
    return;
  }
  renderCurrentGame();
  savePreferences();
});

elements.solution.addEventListener("change", () => {
  state.showSolution = elements.solution.checked;
  renderCurrentGame();
  savePreferences();
});

elements.title.addEventListener("change", () => {
  state.showTitle = elements.title.checked;
  updatePaper();
  savePreferences();
});

elements.uploadZone.addEventListener("click", () => elements.imageInput.click());
elements.imageInput.addEventListener("change", () => {
  const [file] = elements.imageInput.files;
  if (!file) return;
  if (file.size > 12 * 1024 * 1024) {
    showToast("图片不能超过 12MB");
    elements.imageInput.value = "";
    return;
  }

  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    state.image = image;
    state.imageName = file.name;
    if (state.gameType === "maze" || state.gameType === "connect") {
      setColor(dominantColorFromImage(image));
    }
    elements.previewImage.src = url;
    elements.imageName.textContent = file.name;
    elements.uploadZone.classList.add("is-hidden");
    elements.imagePreview.classList.remove("is-hidden");
    generateCurrentGame();
    showToast({
      maze: "已按图片主体生成轮廓迷宫",
      difference: "已生成找不同图纸",
      connect: "已生成连点成画",
      pattern: "图片已保存"
    }[state.gameType]);
  };
  image.onerror = () => {
    URL.revokeObjectURL(url);
    showToast("无法读取这张图片");
  };
  image.src = url;
});

$("#removeImage").addEventListener("click", () => {
  if (elements.previewImage.src.startsWith("blob:")) URL.revokeObjectURL(elements.previewImage.src);
  state.image = null;
  state.imageName = "";
  elements.imageInput.value = "";
  elements.previewImage.removeAttribute("src");
  elements.uploadZone.classList.remove("is-hidden");
  elements.imagePreview.classList.add("is-hidden");
  state.differenceImage = "";
  generateCurrentGame();
});

$("#generate").addEventListener("click", () => generateCurrentGame(true));
$("#regenerateTop").addEventListener("click", () => generateCurrentGame(true));
$("#downloadSvg").addEventListener("click", downloadSvg);
$("#printTop").addEventListener("click", () => window.print());
$("#zoomIn").addEventListener("click", () => adjustZoom(.08));
$("#zoomOut").addEventListener("click", () => adjustZoom(-.08));
$("#fitPage").addEventListener("click", fitPage);
window.addEventListener("resize", () => {
  fitPage();
});

renderGameCatalog();
loadPreferences();
elements.orientation.value = state.orientation;
elements.solution.checked = state.showSolution;
elements.title.checked = state.showTitle;
generateCurrentGame();
requestAnimationFrame(fitPage);
window.addEventListener("load", () => {
  if (window.lucide) window.lucide.createIcons();
  fitPage();
});
