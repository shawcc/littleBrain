(function initPuzzleLibrary(root, factory) {
  const library = factory();
  if (typeof module === "object" && module.exports) module.exports = library;
  if (root) root.PuzzleLibrary = library;
})(typeof globalThis !== "undefined" ? globalThis : this, () => {
  const GAMES = {
    "number-link": {
      title: "成对连线",
      english: "NUMBER LINK",
      age: "6–10岁",
      skills: ["空间规划", "路径推理"],
      icon: "git-merge",
      paperTitle: "连接相同的数字",
      rule: "连接每对相同数字，线路不能交叉或经过其他数字",
      solutionLabel: "显示连接路线",
      solutionHint: "用彩色线标出所有正确连接"
    },
    shikaku: {
      title: "方块分区",
      english: "RECTANGLE DIVISION",
      age: "7–11岁",
      skills: ["乘法分解", "面积概念"],
      icon: "panels-top-left",
      paperTitle: "按数字划分矩形",
      rule: "每个矩形只含一个数字，矩形面积等于这个数字",
      solutionLabel: "显示分区答案",
      solutionHint: "用粗线标出所有矩形边界"
    },
    hashi: {
      title: "数岛搭桥",
      english: "BRIDGES",
      age: "8–12岁",
      skills: ["数量关系", "整体规划"],
      icon: "network",
      paperTitle: "给所有数字岛搭桥",
      rule: "桥数等于岛上数字，桥不能交叉，并让所有岛连通",
      solutionLabel: "显示桥梁答案",
      solutionHint: "标出连接全部岛屿的桥梁"
    },
    slitherlink: {
      title: "数字围栏",
      english: "NUMBER LOOP",
      age: "8–12岁",
      skills: ["条件推理", "整体协调"],
      icon: "lasso",
      paperTitle: "画出唯一的数字围栏",
      rule: "数字表示周围线段数，所有线段组成一条不分叉的闭环",
      solutionLabel: "显示围栏答案",
      solutionHint: "用主题色标出完整闭环"
    },
    nonogram: {
      title: "数字涂格",
      english: "PIXEL LOGIC",
      age: "7–12岁",
      skills: ["空间映射", "工作记忆"],
      icon: "grid-2x2-check",
      paperTitle: "根据数字还原图案",
      rule: "行列数字表示连续涂黑格数，不同数字组之间至少空一格",
      solutionLabel: "显示隐藏图案",
      solutionHint: "填充所有答案格"
    },
    akari: {
      title: "灯泡照明",
      english: "LIGHT UP",
      age: "8–12岁",
      skills: ["覆盖规划", "逻辑排除"],
      icon: "lightbulb",
      paperTitle: "用灯泡照亮所有空格",
      rule: "数字表示相邻灯泡数，灯泡不能互相照到",
      solutionLabel: "显示灯泡位置",
      solutionHint: "标出所有正确灯泡"
    },
    hitori: {
      title: "数字排除",
      english: "NUMBER ELIMINATION",
      age: "8–12岁",
      skills: ["分类排除", "连通判断"],
      icon: "eraser",
      paperTitle: "涂掉重复的数字",
      rule: "每行每列不留重复数字，黑格不相邻，白格保持连通",
      solutionLabel: "显示排除答案",
      solutionHint: "涂黑需要排除的格子"
    },
    fillomino: {
      title: "区域填数",
      english: "NUMBER REGIONS",
      age: "8–12岁",
      skills: ["数量分组", "空间推理"],
      icon: "layout-grid",
      paperTitle: "完成数字区域",
      rule: "每个区域的格数等于其中数字，相邻同大小区域不能接触",
      solutionLabel: "显示区域答案",
      solutionHint: "补全数字并标出区域边界"
    },
    skyscrapers: {
      title: "摩天楼",
      english: "SKYSCRAPERS",
      age: "8–12岁",
      skills: ["顺序比较", "多条件推理"],
      icon: "building-2",
      paperTitle: "完成摩天楼方阵",
      rule: "每行每列楼高不重复，外侧数字表示该方向可见楼数",
      solutionLabel: "显示楼高答案",
      solutionHint: "补全每栋楼的高度"
    },
    calcudoku: {
      title: "算式方阵",
      english: "MATH GRID",
      age: "8–12岁",
      skills: ["四则运算", "逻辑排除"],
      icon: "square-function",
      paperTitle: "完成算式方阵",
      rule: "每行每列数字不重复，每个粗线区域满足左上角算式",
      solutionLabel: "显示方阵答案",
      solutionHint: "补全所有数字"
    },
    kakuro: {
      title: "数字填字",
      english: "SUM CROSS",
      age: "9–12岁",
      skills: ["数字拆分", "心算能力"],
      icon: "table-2",
      paperTitle: "完成数字填字",
      rule: "连续白格数字和等于提示，同一组内数字不能重复",
      solutionLabel: "显示填字答案",
      solutionHint: "补全所有白格数字"
    },
    "logic-grid": {
      title: "逻辑条件表",
      english: "LOGIC GRID",
      age: "9–12岁",
      skills: ["信息整合", "演绎推理"],
      icon: "list-checks",
      paperTitle: "根据线索完成条件表",
      rule: "阅读所有线索，在表格中标记唯一对应关系",
      solutionLabel: "显示条件答案",
      solutionHint: "用对勾标出所有正确关系"
    }
  };

  const LEVEL = { easy: 0, medium: 1, hard: 2, expert: 3 };
  const PALETTE = ["#1456F0", "#D83931", "#27A35A", "#C58A00", "#7A35D1", "#D94881"];

  function randomInt(max) {
    return Math.floor(Math.random() * max);
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const next = randomInt(index + 1);
      [copy[index], copy[next]] = [copy[next], copy[index]];
    }
    return copy;
  }

  function levelFor(difficulty) {
    return LEVEL[difficulty] ?? 1;
  }

  function sizeFor(difficulty, sizes = [5, 6, 7, 8]) {
    return sizes[levelFor(difficulty)];
  }

  function cellKey(row, col) {
    return `${row},${col}`;
  }

  function lineRuns(values) {
    const runs = [];
    let count = 0;
    values.forEach((value) => {
      if (value) count += 1;
      else if (count) {
        runs.push(count);
        count = 0;
      }
    });
    if (count) runs.push(count);
    return runs.length ? runs : [0];
  }

  function latinSquare(size) {
    const symbols = shuffle(Array.from({ length: size }, (_, index) => index + 1));
    const rows = shuffle(Array.from({ length: size }, (_, index) => index));
    const cols = shuffle(Array.from({ length: size }, (_, index) => index));
    return rows.map(row => cols.map(col => symbols[(row + col) % size]));
  }

  function partitionRectangles(rows, cols, target) {
    const rectangles = [{ row: 0, col: 0, rows, cols }];
    while (rectangles.length < target) {
      const candidates = rectangles
        .map((rect, index) => ({ rect, index, area: rect.rows * rect.cols }))
        .filter(({ rect }) => rect.rows > 1 || rect.cols > 1)
        .sort((a, b) => b.area - a.area);
      if (!candidates.length) break;
      const { rect, index } = candidates[Math.min(randomInt(3), candidates.length - 1)];
      const splitRows = rect.rows > 1 && (rect.cols === 1 || Math.random() < .5);
      let first;
      let second;
      if (splitRows) {
        const cut = 1 + randomInt(rect.rows - 1);
        first = { row: rect.row, col: rect.col, rows: cut, cols: rect.cols };
        second = { row: rect.row + cut, col: rect.col, rows: rect.rows - cut, cols: rect.cols };
      } else {
        const cut = 1 + randomInt(rect.cols - 1);
        first = { row: rect.row, col: rect.col, rows: rect.rows, cols: cut };
        second = { row: rect.row, col: rect.col + cut, rows: rect.rows, cols: rect.cols - cut };
      }
      rectangles.splice(index, 1, first, second);
    }
    return rectangles;
  }

  function createNumberLink(difficulty) {
    const size = sizeFor(difficulty, [6, 7, 8, 9]);
    const bands = Math.floor(size / 2);
    const paths = [];
    const blocked = new Set();
    for (let band = 0; band < bands; band += 1) {
      const top = band * 2;
      const bottom = Math.min(top + 1, size - 1);
      const path = [];
      if (band % 2 === 0) {
        for (let col = 0; col < size; col += 1) path.push([top, col]);
        if (bottom !== top) {
          path.push([bottom, size - 1]);
          for (let col = size - 2; col >= 0; col -= 1) path.push([bottom, col]);
        }
      } else {
        for (let col = size - 1; col >= 0; col -= 1) path.push([top, col]);
        if (bottom !== top) {
          path.push([bottom, 0]);
          for (let col = 1; col < size; col += 1) path.push([bottom, col]);
        }
      }
      paths.push(path);
    }
    if (size % 2) {
      const row = size - 1;
      paths.push(Array.from({ length: size }, (_, col) => [row, col]));
    }
    for (let row = 1; row < size - 1; row += 2) {
      const col = row % 4 === 1 ? Math.floor(size / 2) : Math.floor(size / 2) - 1;
      if (!paths.some(path => path.some(([r, c]) => r === row && c === col))) blocked.add(cellKey(row, col));
    }
    return { type: "number-link", size, paths, blocked: [...blocked] };
  }

  function createShikaku(difficulty) {
    const size = sizeFor(difficulty);
    const rectangles = partitionRectangles(size, size, 5 + levelFor(difficulty) * 2);
    const clues = rectangles.map((rect, index) => ({
      row: rect.row + randomInt(rect.rows),
      col: rect.col + randomInt(rect.cols),
      value: rect.rows * rect.cols,
      region: index
    }));
    return { type: "shikaku", size, rectangles, clues };
  }

  function createHashi(difficulty) {
    const size = sizeFor(difficulty, [5, 6, 7, 8]);
    const rows = 3 + levelFor(difficulty);
    const islands = [];
    const edges = [];
    for (let row = 0; row < rows; row += 1) {
      const gridRow = Math.round(row * (size - 1) / Math.max(1, rows - 1));
      const pair = row % 2 === 0
        ? [[gridRow, 0], [gridRow, size - 1]]
        : [[gridRow, size - 1], [gridRow, 0]];
      pair.forEach((point) => {
        if (islands.length) edges.push([islands.length - 1, islands.length]);
        islands.push({ row: point[0], col: point[1], value: 0 });
      });
    }
    edges.forEach(([from, to]) => {
      islands[from].value += 1;
      islands[to].value += 1;
    });
    return { type: "hashi", size, islands, edges };
  }

  function createSlitherlink(difficulty) {
    const size = sizeFor(difficulty, [4, 5, 6, 7]);
    const inset = levelFor(difficulty) > 1 ? 1 : 0;
    const min = inset;
    const max = size - inset;
    const edges = [];
    for (let col = min; col < max; col += 1) {
      edges.push([[min, col], [min, col + 1]]);
      edges.push([[max, col], [max, col + 1]]);
    }
    for (let row = min; row < max; row += 1) {
      edges.push([[row, min], [row + 1, min]]);
      edges.push([[row, max], [row + 1, max]]);
    }
    const edgeSet = new Set(edges.map(edge => edge.map(point => point.join(",")).sort().join("|")));
    const clues = Array.from({ length: size }, (_, row) => (
      Array.from({ length: size }, (_, col) => {
        const borders = [
          [[row, col], [row, col + 1]],
          [[row + 1, col], [row + 1, col + 1]],
          [[row, col], [row + 1, col]],
          [[row, col + 1], [row + 1, col + 1]]
        ];
        return borders.filter(edge => edgeSet.has(edge.map(point => point.join(",")).sort().join("|"))).length;
      })
    ));
    return { type: "slitherlink", size, clues, edges };
  }

  function createNonogram(difficulty) {
    const size = sizeFor(difficulty, [5, 7, 9, 10]);
    const shape = randomInt(3);
    const cells = Array.from({ length: size }, (_, row) => (
      Array.from({ length: size }, (_, col) => {
        const x = col - (size - 1) / 2;
        const y = row - (size - 1) / 2;
        if (shape === 0) return Math.abs(x) + Math.abs(y) <= size * .42;
        if (shape === 1) return Math.abs(x - y) < 1.1 || Math.abs(x + y) < 1.1;
        const nx = x / (size * .36);
        const ny = (y + size * .08) / (size * .34);
        return (nx * nx + ny * ny - 1) ** 3 - nx * nx * ny ** 3 <= 0;
      })
    ));
    const rowClues = cells.map(lineRuns);
    const colClues = Array.from({ length: size }, (_, col) => lineRuns(cells.map(row => row[col])));
    return { type: "nonogram", size, cells, rowClues, colClues };
  }

  function createAkari(difficulty) {
    const size = sizeFor(difficulty);
    const black = [];
    const bulbs = [];
    for (let row = 0; row < size; row += 1) {
      for (let col = 0; col < size; col += 1) {
        if ((row + col) % 2 === 0) bulbs.push([row, col]);
        else {
          const count = [[-1, 0], [1, 0], [0, -1], [0, 1]]
            .filter(([dr, dc]) => {
              const nextRow = row + dr;
              const nextCol = col + dc;
              return nextRow >= 0 && nextRow < size && nextCol >= 0 && nextCol < size &&
                (nextRow + nextCol) % 2 === 0;
            }).length;
          black.push({ row, col, value: Math.random() < .72 ? count : null });
        }
      }
    }
    return { type: "akari", size, black, bulbs };
  }

  function createHitori(difficulty) {
    const size = sizeFor(difficulty);
    const grid = latinSquare(size);
    const black = [];
    for (let row = 0; row < size; row += 1) {
      for (let col = 0; col < size; col += 1) {
        if ((row * 2 + col) % 4 !== 0) continue;
        const sourceCol = (col + 1) % size;
        grid[row][col] = grid[row][sourceCol];
        black.push([row, col]);
      }
    }
    return { type: "hitori", size, grid, black };
  }

  function rectanglesTouch(first, second) {
    const vertical = first.row < second.row + second.rows && second.row < first.row + first.rows;
    const horizontal = first.col < second.col + second.cols && second.col < first.col + first.cols;
    const sideBySide = first.col + first.cols === second.col || second.col + second.cols === first.col;
    const stacked = first.row + first.rows === second.row || second.row + second.rows === first.row;
    return (vertical && sideBySide) || (horizontal && stacked);
  }

  function createFillomino(difficulty) {
    const size = sizeFor(difficulty);
    let regions = [];
    for (let target = 6 + levelFor(difficulty) * 2; target >= 4 && !regions.length; target -= 1) {
      for (let attempt = 0; attempt < 500; attempt += 1) {
        const candidate = partitionRectangles(size, size, target);
        const valid = candidate.every((rect, index) => candidate.every((other, otherIndex) => (
          index === otherIndex ||
          !rectanglesTouch(rect, other) ||
          rect.rows * rect.cols !== other.rows * other.cols
        )));
        if (valid) {
          regions = candidate;
          break;
        }
      }
    }
    if (!regions.length) regions = [{ row: 0, col: 0, rows: size, cols: size }];
    const grid = Array.from({ length: size }, () => Array(size).fill(0));
    const clues = [];
    regions.forEach((rect, index) => {
      const value = rect.rows * rect.cols;
      for (let row = rect.row; row < rect.row + rect.rows; row += 1) {
        for (let col = rect.col; col < rect.col + rect.cols; col += 1) grid[row][col] = value;
      }
      clues.push({
        row: rect.row + randomInt(rect.rows),
        col: rect.col + randomInt(rect.cols),
        value,
        region: index
      });
    });
    return { type: "fillomino", size, grid, regions, clues };
  }

  function visibleCount(values) {
    let highest = 0;
    let visible = 0;
    values.forEach((value) => {
      if (value > highest) {
        highest = value;
        visible += 1;
      }
    });
    return visible;
  }

  function createSkyscrapers(difficulty) {
    const size = sizeFor(difficulty, [4, 4, 5, 6]);
    const grid = latinSquare(size);
    const clues = {
      top: Array.from({ length: size }, (_, col) => visibleCount(grid.map(row => row[col]))),
      bottom: Array.from({ length: size }, (_, col) => visibleCount(grid.map(row => row[col]).reverse())),
      left: grid.map(visibleCount),
      right: grid.map(row => visibleCount([...row].reverse()))
    };
    const givenRate = [.34, .22, .14, .08][levelFor(difficulty)];
    const givens = [];
    grid.forEach((row, rowIndex) => row.forEach((value, colIndex) => {
      if (Math.random() < givenRate) givens.push({ row: rowIndex, col: colIndex, value });
    }));
    return { type: "skyscrapers", size, grid, clues, givens };
  }

  function cageLabel(values) {
    if (values.length === 1) return String(values[0]);
    if (values.length === 2 && values[0] !== values[1] && Math.random() < .45) {
      return `${Math.abs(values[0] - values[1])}−`;
    }
    if (values.length <= 2 && values.reduce((total, value) => total * value, 1) <= 36 && Math.random() < .55) {
      return `${values.reduce((total, value) => total * value, 1)}×`;
    }
    return `${values.reduce((total, value) => total + value, 0)}+`;
  }

  function createCalcudoku(difficulty) {
    const size = sizeFor(difficulty, [4, 4, 5, 6]);
    const grid = latinSquare(size);
    const unused = new Set(grid.flatMap((row, rowIndex) => row.map((_, colIndex) => cellKey(rowIndex, colIndex))));
    const cages = [];
    while (unused.size) {
      const firstKey = unused.values().next().value;
      const [row, col] = firstKey.split(",").map(Number);
      unused.delete(firstKey);
      const cells = [[row, col]];
      const singleRate = [.4, .28, .2, .14][levelFor(difficulty)];
      if (Math.random() > singleRate) {
        const neighbors = shuffle([[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]])
          .filter(([nextRow, nextCol]) => unused.has(cellKey(nextRow, nextCol)));
        if (neighbors.length) {
          cells.push(neighbors[0]);
          unused.delete(cellKey(neighbors[0][0], neighbors[0][1]));
        }
      }
      cages.push({ cells, label: cageLabel(cells.map(([r, c]) => grid[r][c])) });
    }
    return { type: "calcudoku", size, grid, cages };
  }

  function randomCrossGrid(size) {
    const offset = randomInt(9);
    const rows = shuffle(Array.from({ length: size }, (_, index) => index));
    const cols = shuffle(Array.from({ length: size }, (_, index) => index));
    return rows.map(row => cols.map(col => ((row + col + offset) % 9) + 1));
  }

  function createKakuro(difficulty) {
    const size = sizeFor(difficulty, [4, 5, 6, 7]);
    const grid = randomCrossGrid(size);
    const rowSums = grid.map(row => row.reduce((total, value) => total + value, 0));
    const colSums = Array.from({ length: size }, (_, col) => grid.reduce((total, row) => total + row[col], 0));
    const givenRate = [.32, .22, .14, .08][levelFor(difficulty)];
    const givens = [];
    grid.forEach((row, rowIndex) => row.forEach((value, colIndex) => {
      if (Math.random() < givenRate) givens.push({ row: rowIndex, col: colIndex, value });
    }));
    return { type: "kakuro", size, grid, rowSums, colSums, givens };
  }

  function createLogicGrid(difficulty) {
    const size = sizeFor(difficulty, [3, 3, 4, 5]);
    const people = ["安安", "贝贝", "晨晨", "多多", "乐乐"].slice(0, size);
    const pets = shuffle(["猫咪", "小狗", "兔子", "鹦鹉", "金鱼"].slice(0, size));
    const colors = shuffle(["红色", "蓝色", "绿色", "黄色", "紫色"].slice(0, size));
    const clues = [];
    for (let index = 0; index < size - 1; index += 1) {
      clues.push(`${people[index]}养的是${pets[index]}。`);
    }
    for (let index = 0; index < size - 1; index += 1) {
      clues.push(`养${pets[index]}的人喜欢${colors[index]}。`);
    }
    if (size > 3) clues.push(`${people[size - 1]}不喜欢${colors[0]}。`);
    return { type: "logic-grid", size, people, pets, colors, clues };
  }

  const FACTORIES = {
    "number-link": createNumberLink,
    shikaku: createShikaku,
    hashi: createHashi,
    slitherlink: createSlitherlink,
    nonogram: createNonogram,
    akari: createAkari,
    hitori: createHitori,
    fillomino: createFillomino,
    skyscrapers: createSkyscrapers,
    calcudoku: createCalcudoku,
    kakuro: createKakuro,
    "logic-grid": createLogicGrid
  };

  function svgDocument(game, body, options, instruction) {
    const meta = GAMES[game.type];
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 930" role="img"
        aria-label="${meta.title}图纸" data-game="${game.type}" data-age="${meta.age}" data-valid="${game.valid}">
        <title>${meta.paperTitle}</title>
        <rect width="800" height="930" fill="#FFFFFF"/>
        <text x="400" y="43" text-anchor="middle" fill="#41464F" font-family="Noto Sans SC, sans-serif" font-size="18" font-weight="600">${instruction}</text>
        <text x="400" y="72" text-anchor="middle" fill="#8F959E" font-family="Noto Sans SC, sans-serif" font-size="12">${meta.rule}</text>
        ${body}
        <text x="400" y="890" text-anchor="middle" fill="#8F959E" font-family="DM Mono, monospace" font-size="11">${meta.english} · ${meta.age} · ${meta.skills.join(" / ")}</text>
      </svg>
    `;
  }

  function squareMetrics(size, max = 630, top = 125) {
    const cell = max / size;
    return { size, max, top, left: (800 - max) / 2, cell };
  }

  function gridLines(metrics, rows = metrics.size, cols = metrics.size) {
    const { left, top, cell } = metrics;
    let lines = "";
    for (let row = 0; row <= rows; row += 1) {
      lines += `<path d="M${left} ${top + row * cell}H${left + cols * cell}" stroke="#C9CDD4" stroke-width="1.5"/>`;
    }
    for (let col = 0; col <= cols; col += 1) {
      lines += `<path d="M${left + col * cell} ${top}V${top + rows * cell}" stroke="#C9CDD4" stroke-width="1.5"/>`;
    }
    return lines;
  }

  function renderNumberLink(game, options) {
    const metrics = squareMetrics(game.size);
    const { left, top, cell } = metrics;
    const blocked = game.blocked.map((value) => {
      const [row, col] = value.split(",").map(Number);
      return `<rect x="${left + col * cell}" y="${top + row * cell}" width="${cell}" height="${cell}" fill="#F2F3F5"/>`;
    }).join("");
    const answer = options.showSolution ? game.paths.map((path, index) => (
      `<polyline points="${path.map(([row, col]) => `${left + (col + .5) * cell},${top + (row + .5) * cell}`).join(" ")}"
        fill="none" stroke="${PALETTE[index % PALETTE.length]}" stroke-width="${Math.max(7, cell * .12)}"
        stroke-linecap="round" stroke-linejoin="round" opacity=".72"/>`
    )).join("") : "";
    const endpoints = game.paths.map((path, index) => [path[0], path[path.length - 1]].map(([row, col]) => `
      <circle cx="${left + (col + .5) * cell}" cy="${top + (row + .5) * cell}" r="${cell * .27}" fill="#fff" stroke="${PALETTE[index % PALETTE.length]}" stroke-width="4"/>
      <text x="${left + (col + .5) * cell}" y="${top + (row + .5) * cell + 6}" text-anchor="middle" fill="${PALETTE[index % PALETTE.length]}" font-family="DM Mono, monospace" font-size="${Math.min(20, cell * .3)}" font-weight="600">${index + 1}</text>
    `).join("")).join("");
    return svgDocument(game, `${blocked}${gridLines(metrics)}${answer}${endpoints}`, options, "连接每一对相同数字，线路不能交叉");
  }

  function renderShikaku(game, options) {
    const metrics = squareMetrics(game.size);
    const { left, top, cell } = metrics;
    const answer = options.showSolution ? game.rectangles.map(rect => (
      `<rect x="${left + rect.col * cell}" y="${top + rect.row * cell}" width="${rect.cols * cell}" height="${rect.rows * cell}" fill="none" stroke="${options.color}" stroke-width="5"/>`
    )).join("") : "";
    const clues = game.clues.map(clue => (
      `<text x="${left + (clue.col + .5) * cell}" y="${top + (clue.row + .5) * cell + 7}" text-anchor="middle" fill="#111820" font-family="DM Mono, monospace" font-size="${Math.min(24, cell * .35)}" font-weight="600">${clue.value}</text>`
    )).join("");
    return svgDocument(game, `${gridLines(metrics)}${answer}${clues}`, options, "把棋盘分成若干个矩形");
  }

  function renderHashi(game, options) {
    const left = 105;
    const top = 135;
    const span = 590;
    const point = island => ({
      x: left + island.col / (game.size - 1) * span,
      y: top + island.row / (game.size - 1) * span
    });
    const answer = options.showSolution ? game.edges.map(([from, to]) => {
      const start = point(game.islands[from]);
      const end = point(game.islands[to]);
      return `<path d="M${start.x} ${start.y}L${end.x} ${end.y}" stroke="${options.color}" stroke-width="8" stroke-linecap="round"/>`;
    }).join("") : "";
    const islands = game.islands.map((island) => {
      const { x, y } = point(island);
      return `<circle cx="${x}" cy="${y}" r="25" fill="#fff" stroke="#111820" stroke-width="3"/>
        <text x="${x}" y="${y + 7}" text-anchor="middle" fill="#111820" font-family="DM Mono, monospace" font-size="22" font-weight="600">${island.value}</text>`;
    }).join("");
    return svgDocument(game, `${answer}${islands}`, options, "按照岛上的数字搭桥，让所有岛连通");
  }

  function renderSlitherlink(game, options) {
    const metrics = squareMetrics(game.size, 610, 140);
    const { left, top, cell } = metrics;
    const dots = [];
    for (let row = 0; row <= game.size; row += 1) {
      for (let col = 0; col <= game.size; col += 1) {
        dots.push(`<circle cx="${left + col * cell}" cy="${top + row * cell}" r="3.5" fill="#646A73"/>`);
      }
    }
    const clues = game.clues.flatMap((row, rowIndex) => row.map((value, colIndex) => (
      `<text x="${left + (colIndex + .5) * cell}" y="${top + (rowIndex + .5) * cell + 7}" text-anchor="middle" fill="#111820" font-family="DM Mono, monospace" font-size="${Math.min(24, cell * .34)}">${value}</text>`
    ))).join("");
    const answer = options.showSolution ? game.edges.map((edge) => {
      const [[rowA, colA], [rowB, colB]] = edge;
      return `<path d="M${left + colA * cell} ${top + rowA * cell}L${left + colB * cell} ${top + rowB * cell}" stroke="${options.color}" stroke-width="7" stroke-linecap="round"/>`;
    }).join("") : "";
    return svgDocument(game, `${clues}${answer}${dots.join("")}`, options, "沿点画线，组成一条完整闭环");
  }

  function renderNonogram(game, options) {
    const board = 540;
    const cell = board / game.size;
    const left = 190;
    const top = 225;
    const rowClues = game.rowClues.map((clue, row) => (
      `<text x="${left - 18}" y="${top + (row + .5) * cell + 5}" text-anchor="end" fill="#41464F" font-family="DM Mono, monospace" font-size="15">${clue.join(" ")}</text>`
    )).join("");
    const colClues = game.colClues.map((clue, col) => (
      `<text x="${left + (col + .5) * cell}" y="${top - 18}" text-anchor="middle" fill="#41464F" font-family="DM Mono, monospace" font-size="15">${clue.join(" ")}</text>`
    )).join("");
    const filled = options.showSolution ? game.cells.flatMap((row, rowIndex) => row.map((value, colIndex) => value
      ? `<rect x="${left + colIndex * cell + 2}" y="${top + rowIndex * cell + 2}" width="${cell - 4}" height="${cell - 4}" fill="${options.color}"/>`
      : "")).join("") : "";
    const metrics = { left, top, cell, size: game.size };
    return svgDocument(game, `${rowClues}${colClues}${filled}${gridLines(metrics)}`, options, "根据行列提示数字，涂出隐藏图案");
  }

  function renderAkari(game, options) {
    const metrics = squareMetrics(game.size);
    const { left, top, cell } = metrics;
    const black = game.black.map(cellData => (
      `<rect x="${left + cellData.col * cell}" y="${top + cellData.row * cell}" width="${cell}" height="${cell}" fill="#30343B"/>
      ${cellData.value === null ? "" : `<text x="${left + (cellData.col + .5) * cell}" y="${top + (cellData.row + .5) * cell + 7}" text-anchor="middle" fill="#fff" font-family="DM Mono, monospace" font-size="${Math.min(24, cell * .34)}">${cellData.value}</text>`}`
    )).join("");
    const bulbs = options.showSolution ? game.bulbs.map(([row, col]) => {
      const x = left + (col + .5) * cell;
      const y = top + (row + .5) * cell;
      return `<circle cx="${x}" cy="${y}" r="${cell * .24}" fill="#FFD666" stroke="#C58A00" stroke-width="3"/>
        <path d="M${x - cell * .12} ${y + cell * .31}H${x + cell * .12}" stroke="#C58A00" stroke-width="4"/>`;
    }).join("") : "";
    return svgDocument(game, `${gridLines(metrics)}${black}${bulbs}`, options, "放置灯泡，照亮所有白色格子");
  }

  function renderHitori(game, options) {
    const metrics = squareMetrics(game.size);
    const { left, top, cell } = metrics;
    const blackSet = new Set(game.black.map(([row, col]) => cellKey(row, col)));
    const cells = game.grid.flatMap((row, rowIndex) => row.map((value, colIndex) => {
      const solved = options.showSolution && blackSet.has(cellKey(rowIndex, colIndex));
      return `${solved ? `<rect x="${left + colIndex * cell}" y="${top + rowIndex * cell}" width="${cell}" height="${cell}" fill="#30343B"/>` : ""}
        <text x="${left + (colIndex + .5) * cell}" y="${top + (rowIndex + .5) * cell + 7}" text-anchor="middle" fill="${solved ? "#fff" : "#111820"}" font-family="DM Mono, monospace" font-size="${Math.min(25, cell * .35)}">${value}</text>`;
    })).join("");
    return svgDocument(game, `${gridLines(metrics)}${cells}`, options, "涂掉重复数字，并让剩余白格保持连通");
  }

  function regionBorders(regions, metrics, color, width) {
    const { left, top, cell } = metrics;
    return regions.map(rect => (
      `<rect x="${left + rect.col * cell}" y="${top + rect.row * cell}" width="${rect.cols * cell}" height="${rect.rows * cell}" fill="none" stroke="${color}" stroke-width="${width}"/>`
    )).join("");
  }

  function renderFillomino(game, options) {
    const metrics = squareMetrics(game.size);
    const { left, top, cell } = metrics;
    const clueSet = new Map(game.clues.map(clue => [cellKey(clue.row, clue.col), clue.value]));
    const numbers = game.grid.flatMap((row, rowIndex) => row.map((value, colIndex) => {
      const shown = options.showSolution || clueSet.has(cellKey(rowIndex, colIndex));
      return shown ? `<text x="${left + (colIndex + .5) * cell}" y="${top + (rowIndex + .5) * cell + 7}" text-anchor="middle" fill="#111820" font-family="DM Mono, monospace" font-size="${Math.min(24, cell * .34)}">${value}</text>` : "";
    })).join("");
    const borders = options.showSolution ? regionBorders(game.regions, metrics, options.color, 5) : "";
    return svgDocument(game, `${gridLines(metrics)}${borders}${numbers}`, options, "把相同数字组成对应大小的区域");
  }

  function renderSkyscrapers(game, options) {
    const metrics = squareMetrics(game.size, 520, 205);
    const { left, top, cell } = metrics;
    const givenMap = new Map(game.givens.map(given => [cellKey(given.row, given.col), given.value]));
    const outside = [
      ...game.clues.top.map((value, col) => `<text x="${left + (col + .5) * cell}" y="${top - 30}" text-anchor="middle" font-family="DM Mono, monospace" font-size="20">${value}</text>`),
      ...game.clues.bottom.map((value, col) => `<text x="${left + (col + .5) * cell}" y="${top + game.size * cell + 38}" text-anchor="middle" font-family="DM Mono, monospace" font-size="20">${value}</text>`),
      ...game.clues.left.map((value, row) => `<text x="${left - 30}" y="${top + (row + .5) * cell + 7}" text-anchor="middle" font-family="DM Mono, monospace" font-size="20">${value}</text>`),
      ...game.clues.right.map((value, row) => `<text x="${left + game.size * cell + 30}" y="${top + (row + .5) * cell + 7}" text-anchor="middle" font-family="DM Mono, monospace" font-size="20">${value}</text>`)
    ].join("");
    const numbers = game.grid.flatMap((row, rowIndex) => row.map((value, colIndex) => {
      const given = givenMap.get(cellKey(rowIndex, colIndex));
      if (!options.showSolution && !given) return "";
      return `<text x="${left + (colIndex + .5) * cell}" y="${top + (rowIndex + .5) * cell + 8}" text-anchor="middle" fill="${given ? "#111820" : options.color}" font-family="DM Mono, monospace" font-size="${Math.min(28, cell * .42)}" font-weight="${given ? 600 : 500}">${value}</text>`;
    })).join("");
    return svgDocument(game, `${outside}${gridLines(metrics)}${numbers}`, options, "根据四周提示，填入每栋楼的高度");
  }

  function renderCalcudoku(game, options) {
    const metrics = squareMetrics(game.size);
    const { left, top, cell } = metrics;
    const cageByCell = new Map();
    game.cages.forEach((cage, cageIndex) => cage.cells.forEach(([row, col]) => cageByCell.set(cellKey(row, col), cageIndex)));
    const cageBorders = game.cages.map((cage, index) => {
      const segments = [];
      cage.cells.forEach(([row, col]) => {
        const sides = [
          [row - 1, col, `M${left + col * cell} ${top + row * cell}H${left + (col + 1) * cell}`],
          [row + 1, col, `M${left + col * cell} ${top + (row + 1) * cell}H${left + (col + 1) * cell}`],
          [row, col - 1, `M${left + col * cell} ${top + row * cell}V${top + (row + 1) * cell}`],
          [row, col + 1, `M${left + (col + 1) * cell} ${top + row * cell}V${top + (row + 1) * cell}`]
        ];
        sides.forEach(([nextRow, nextCol, path]) => {
          if (cageByCell.get(cellKey(nextRow, nextCol)) !== index) segments.push(`<path d="${path}" stroke="#111820" stroke-width="4"/>`);
        });
      });
      const [labelRow, labelCol] = cage.cells.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1])[0];
      segments.push(`<text x="${left + labelCol * cell + 7}" y="${top + labelRow * cell + 17}" fill="#41464F" font-family="DM Mono, monospace" font-size="13" font-weight="600">${cage.label}</text>`);
      return segments.join("");
    }).join("");
    const answer = options.showSolution ? game.grid.flatMap((row, rowIndex) => row.map((value, colIndex) => (
      `<text x="${left + (colIndex + .5) * cell}" y="${top + (rowIndex + .5) * cell + 10}" text-anchor="middle" fill="${options.color}" font-family="DM Mono, monospace" font-size="${Math.min(30, cell * .42)}">${value}</text>`
    ))).join("") : "";
    return svgDocument(game, `${gridLines(metrics)}${cageBorders}${answer}`, options, "让每行每列不重复，并满足区域算式");
  }

  function renderKakuro(game, options) {
    const board = 610;
    const cell = board / (game.size + 1);
    const left = (800 - board) / 2;
    const top = 135;
    const metrics = { left, top, cell, size: game.size + 1 };
    const black = [`<rect x="${left}" y="${top}" width="${cell}" height="${cell}" fill="#30343B"/>`];
    game.colSums.forEach((sum, col) => {
      const x = left + (col + 1) * cell;
      black.push(`<rect x="${x}" y="${top}" width="${cell}" height="${cell}" fill="#30343B"/>
        <text x="${x + cell * .5}" y="${top + cell * .62}" text-anchor="middle" fill="#fff" font-family="DM Mono, monospace" font-size="15">↓${sum}</text>`);
    });
    game.rowSums.forEach((sum, row) => {
      const y = top + (row + 1) * cell;
      black.push(`<rect x="${left}" y="${y}" width="${cell}" height="${cell}" fill="#30343B"/>
        <text x="${left + cell * .5}" y="${y + cell * .62}" text-anchor="middle" fill="#fff" font-family="DM Mono, monospace" font-size="15">→${sum}</text>`);
    });
    const givenMap = new Map(game.givens.map(given => [cellKey(given.row, given.col), given.value]));
    const numbers = game.grid.flatMap((row, rowIndex) => row.map((value, colIndex) => {
      const given = givenMap.get(cellKey(rowIndex, colIndex));
      if (!options.showSolution && !given) return "";
      return `<text x="${left + (colIndex + 1.5) * cell}" y="${top + (rowIndex + 1.5) * cell + 7}" text-anchor="middle" fill="${given ? "#111820" : options.color}" font-family="DM Mono, monospace" font-size="${Math.min(25, cell * .36)}">${value}</text>`;
    })).join("");
    return svgDocument(game, `${gridLines(metrics, game.size + 1, game.size + 1)}${black.join("")}${numbers}`, options, "根据横向和纵向总和填写数字");
  }

  function logicTable(game, options, labels, values, top) {
    const rows = game.size;
    const cols = game.size;
    const cell = Math.min(52, 300 / cols);
    const left = 400 - cols * cell / 2 + 70;
    const gridTop = top + 32;
    const lines = [];
    for (let row = 0; row <= rows; row += 1) {
      lines.push(`<path d="M${left} ${gridTop + row * cell}H${left + cols * cell}" stroke="#C9CDD4" stroke-width="1.5"/>`);
    }
    for (let col = 0; col <= cols; col += 1) {
      lines.push(`<path d="M${left + col * cell} ${gridTop}V${gridTop + rows * cell}" stroke="#C9CDD4" stroke-width="1.5"/>`);
    }
    labels.forEach((label, row) => lines.push(`<text x="${left - 12}" y="${gridTop + (row + .5) * cell + 5}" text-anchor="end" fill="#41464F" font-family="Noto Sans SC, sans-serif" font-size="13">${label}</text>`));
    values.forEach((value, col) => lines.push(`<text x="${left + (col + .5) * cell}" y="${gridTop - 10}" text-anchor="middle" fill="#41464F" font-family="Noto Sans SC, sans-serif" font-size="12">${value}</text>`));
    if (options.showSolution) {
      labels.forEach((_, row) => lines.push(`<text x="${left + (row + .5) * cell}" y="${gridTop + (row + .5) * cell + 7}" text-anchor="middle" fill="${options.color}" font-family="Noto Sans SC, sans-serif" font-size="24" font-weight="700">✓</text>`));
    }
    return lines.join("");
  }

  function renderLogicGrid(game, options) {
    const clueMarkup = game.clues.map((clue, index) => (
      `<text x="90" y="${125 + index * 27}" fill="#41464F" font-family="Noto Sans SC, sans-serif" font-size="14">${index + 1}. ${clue}</text>`
    )).join("");
    const tableTop = 300 + Math.max(0, game.clues.length - 5) * 18;
    const first = logicTable(game, options, game.people, game.pets, tableTop);
    const second = logicTable(game, options, game.people, game.colors, tableTop + 250);
    const labels = `
      <text x="90" y="${tableTop + 17}" fill="#111820" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="600">人物 × 宠物</text>
      <text x="90" y="${tableTop + 267}" fill="#111820" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="600">人物 × 颜色</text>`;
    return svgDocument(game, `${clueMarkup}${labels}${first}${second}`, options, "阅读线索，在两个表格中标记对应关系");
  }

  const RENDERERS = {
    "number-link": renderNumberLink,
    shikaku: renderShikaku,
    hashi: renderHashi,
    slitherlink: renderSlitherlink,
    nonogram: renderNonogram,
    akari: renderAkari,
    hitori: renderHitori,
    fillomino: renderFillomino,
    skyscrapers: renderSkyscrapers,
    calcudoku: renderCalcudoku,
    kakuro: renderKakuro,
    "logic-grid": renderLogicGrid
  };

  function allCellsCovered(size, groups) {
    const covered = new Set();
    for (const group of groups) {
      for (const [row, col] of group) {
        if (row < 0 || row >= size || col < 0 || col >= size || covered.has(cellKey(row, col))) return false;
        covered.add(cellKey(row, col));
      }
    }
    return covered.size === size * size;
  }

  function validLatin(grid) {
    const size = grid.length;
    const expected = Array.from({ length: size }, (_, index) => index + 1).join(",");
    return grid.every(row => [...row].sort((a, b) => a - b).join(",") === expected) &&
      Array.from({ length: size }, (_, col) => grid.map(row => row[col]).sort((a, b) => a - b).join(",") === expected)
        .every(Boolean);
  }

  function connectedCells(cells) {
    if (!cells.length) return true;
    const allowed = new Set(cells.map(([row, col]) => cellKey(row, col)));
    const seen = new Set([cellKey(cells[0][0], cells[0][1])]);
    const queue = [cells[0]];
    while (queue.length) {
      const [row, col] = queue.shift();
      [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]].forEach(([nextRow, nextCol]) => {
        const nextKey = cellKey(nextRow, nextCol);
        if (allowed.has(nextKey) && !seen.has(nextKey)) {
          seen.add(nextKey);
          queue.push([nextRow, nextCol]);
        }
      });
    }
    return seen.size === allowed.size;
  }

  function validateNumberLink(game) {
    return allCellsCovered(game.size, game.paths) && game.paths.every(path => (
      path.length > 1 && path.slice(1).every(([row, col], index) => (
        Math.abs(row - path[index][0]) + Math.abs(col - path[index][1]) === 1
      ))
    ));
  }

  function validateRectangles(game, regions, clues) {
    const groups = regions.map(rect => {
      const cells = [];
      for (let row = rect.row; row < rect.row + rect.rows; row += 1) {
        for (let col = rect.col; col < rect.col + rect.cols; col += 1) cells.push([row, col]);
      }
      return cells;
    });
    return allCellsCovered(game.size, groups) && clues.every(clue => {
      const rect = regions[clue.region];
      return rect &&
        clue.value === rect.rows * rect.cols &&
        clue.row >= rect.row && clue.row < rect.row + rect.rows &&
        clue.col >= rect.col && clue.col < rect.col + rect.cols;
    });
  }

  function validateHashi(game) {
    const counts = Array(game.islands.length).fill(0);
    const adjacency = Array.from({ length: game.islands.length }, () => []);
    game.edges.forEach(([from, to]) => {
      counts[from] += 1;
      counts[to] += 1;
      adjacency[from].push(to);
      adjacency[to].push(from);
    });
    const seen = new Set([0]);
    const queue = [0];
    while (queue.length) {
      adjacency[queue.shift()].forEach(next => {
        if (!seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      });
    }
    return seen.size === game.islands.length &&
      game.islands.every((island, index) => island.value === counts[index]);
  }

  function validateSlitherlink(game) {
    const edgeSet = new Set(game.edges.map(edge => edge.map(point => point.join(",")).sort().join("|")));
    const degrees = new Map();
    game.edges.forEach(edge => edge.forEach(point => {
      const pointKey = point.join(",");
      degrees.set(pointKey, (degrees.get(pointKey) || 0) + 1);
    }));
    const cluesMatch = game.clues.every((row, rowIndex) => row.every((value, colIndex) => {
      const borders = [
        [[rowIndex, colIndex], [rowIndex, colIndex + 1]],
        [[rowIndex + 1, colIndex], [rowIndex + 1, colIndex + 1]],
        [[rowIndex, colIndex], [rowIndex + 1, colIndex]],
        [[rowIndex, colIndex + 1], [rowIndex + 1, colIndex + 1]]
      ];
      return borders.filter(edge => edgeSet.has(edge.map(point => point.join(",")).sort().join("|"))).length === value;
    }));
    return cluesMatch && [...degrees.values()].every(value => value === 2);
  }

  function validateAkari(game) {
    const black = new Set(game.black.map(cell => cellKey(cell.row, cell.col)));
    const bulbs = new Set(game.bulbs.map(([row, col]) => cellKey(row, col)));
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const seesBulb = (row, col, excludeSelf = false) => {
      if (!excludeSelf && bulbs.has(cellKey(row, col))) return true;
      return directions.some(([dr, dc]) => {
        let nextRow = row + dr;
        let nextCol = col + dc;
        while (nextRow >= 0 && nextRow < game.size && nextCol >= 0 && nextCol < game.size) {
          if (black.has(cellKey(nextRow, nextCol))) return false;
          if (bulbs.has(cellKey(nextRow, nextCol))) return true;
          nextRow += dr;
          nextCol += dc;
        }
        return false;
      });
    };
    for (const [row, col] of game.bulbs) {
      if (black.has(cellKey(row, col)) || seesBulb(row, col, true)) return false;
    }
    for (let row = 0; row < game.size; row += 1) {
      for (let col = 0; col < game.size; col += 1) {
        if (!black.has(cellKey(row, col)) && !seesBulb(row, col)) return false;
      }
    }
    return game.black.every(cell => cell.value === null || directions.filter(([dr, dc]) => (
      bulbs.has(cellKey(cell.row + dr, cell.col + dc))
    )).length === cell.value);
  }

  function validateHitori(game) {
    const black = new Set(game.black.map(([row, col]) => cellKey(row, col)));
    const white = [];
    for (let row = 0; row < game.size; row += 1) {
      const rowValues = [];
      const colValues = [];
      for (let col = 0; col < game.size; col += 1) {
        if (!black.has(cellKey(row, col))) {
          rowValues.push(game.grid[row][col]);
          white.push([row, col]);
        }
        if (!black.has(cellKey(col, row))) colValues.push(game.grid[col][row]);
      }
      if (new Set(rowValues).size !== rowValues.length || new Set(colValues).size !== colValues.length) return false;
    }
    const noAdjacentBlack = game.black.every(([row, col]) => (
      ![[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]]
        .some(([nextRow, nextCol]) => black.has(cellKey(nextRow, nextCol)))
    ));
    return noAdjacentBlack && connectedCells(white);
  }

  function validateFillomino(game) {
    if (!validateRectangles(game, game.regions, game.clues)) return false;
    return game.regions.every((rect, index) => {
      const value = rect.rows * rect.cols;
      for (let row = rect.row; row < rect.row + rect.rows; row += 1) {
        for (let col = rect.col; col < rect.col + rect.cols; col += 1) {
          if (game.grid[row][col] !== value) return false;
        }
      }
      return game.regions.every((other, otherIndex) => (
        index === otherIndex || !rectanglesTouch(rect, other) || value !== other.rows * other.cols
      ));
    });
  }

  function validateSkyscrapers(game) {
    return validLatin(game.grid) &&
      game.clues.top.every((value, col) => value === visibleCount(game.grid.map(row => row[col]))) &&
      game.clues.bottom.every((value, col) => value === visibleCount(game.grid.map(row => row[col]).reverse())) &&
      game.clues.left.every((value, row) => value === visibleCount(game.grid[row])) &&
      game.clues.right.every((value, row) => value === visibleCount([...game.grid[row]].reverse()));
  }

  function validateCalcudoku(game) {
    if (!validLatin(game.grid) || !allCellsCovered(game.size, game.cages.map(cage => cage.cells))) return false;
    return game.cages.every(cage => {
      const values = cage.cells.map(([row, col]) => game.grid[row][col]);
      const target = Number.parseInt(cage.label, 10);
      if (cage.label.endsWith("−")) return Math.abs(values[0] - values[1]) === target;
      if (cage.label.endsWith("×")) return values.reduce((total, value) => total * value, 1) === target;
      if (cage.label.endsWith("+")) return values.reduce((total, value) => total + value, 0) === target;
      return values.length === 1 && values[0] === target;
    });
  }

  function validateKakuro(game) {
    const rowValid = game.grid.every((row, index) => (
      new Set(row).size === row.length &&
      row.reduce((total, value) => total + value, 0) === game.rowSums[index]
    ));
    const colValid = Array.from({ length: game.size }, (_, col) => {
      const values = game.grid.map(row => row[col]);
      return new Set(values).size === values.length &&
        values.reduce((total, value) => total + value, 0) === game.colSums[col];
    }).every(Boolean);
    return rowValid && colValid;
  }

  function validate(puzzle) {
    if (!puzzle || !GAMES[puzzle.type]) return false;
    if (puzzle.type === "number-link") return validateNumberLink(puzzle);
    if (puzzle.type === "shikaku") return validateRectangles(puzzle, puzzle.rectangles, puzzle.clues);
    if (puzzle.type === "hashi") return validateHashi(puzzle);
    if (puzzle.type === "slitherlink") return validateSlitherlink(puzzle);
    if (puzzle.type === "nonogram") {
      return puzzle.rowClues.every((clue, row) => clue.join(",") === lineRuns(puzzle.cells[row]).join(",")) &&
        puzzle.colClues.every((clue, col) => clue.join(",") === lineRuns(puzzle.cells.map(row => row[col])).join(","));
    }
    if (puzzle.type === "akari") return validateAkari(puzzle);
    if (puzzle.type === "hitori") return validateHitori(puzzle);
    if (puzzle.type === "fillomino") return validateFillomino(puzzle);
    if (puzzle.type === "skyscrapers") return validateSkyscrapers(puzzle);
    if (puzzle.type === "calcudoku") return validateCalcudoku(puzzle);
    if (puzzle.type === "kakuro") return validateKakuro(puzzle);
    if (puzzle.type === "logic-grid") {
      return puzzle.people.length === puzzle.size &&
        new Set(puzzle.pets).size === puzzle.size &&
        new Set(puzzle.colors).size === puzzle.size;
    }
    return false;
  }

  function create(type, difficulty = "medium") {
    if (!FACTORIES[type]) throw new Error(`Unknown puzzle type: ${type}`);
    const puzzle = FACTORIES[type](difficulty);
    puzzle.difficulty = difficulty;
    puzzle.valid = validate(puzzle);
    return puzzle;
  }

  function render(puzzle, options = {}) {
    if (!puzzle || !RENDERERS[puzzle.type]) return "";
    return RENDERERS[puzzle.type](puzzle, {
      showSolution: Boolean(options.showSolution),
      color: /^#[0-9A-F]{6}$/i.test(options.color || "") ? options.color : "#1456F0"
    });
  }

  function summary(puzzle) {
    if (!puzzle) return "";
    if (puzzle.size) return `${puzzle.size} × ${puzzle.size}`;
    return GAMES[puzzle.type]?.title || "";
  }

  return { GAMES, create, render, summary, validate };
});
