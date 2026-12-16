const boardElement = document.getElementById("board");
const menuElement = document.getElementById("main-menu");
const gameHeaderElement = document.getElementById("game-header");
const gameElement = document.getElementById("game");
const playButton = document.getElementById("play-button");
const modeButton = document.getElementById("mode-button");
const modePanel = document.getElementById("mode-panel");
const modeSummary = document.getElementById("mode-summary");
const classicModeButton = document.getElementById("classic-mode");
const threeDimensionalModeButton = document.getElementById("three-dimensional-mode");
const twoMoveChessModeButton = document.getElementById("two-move-chess-mode");
const gunChessModeButton = document.getElementById("gun-chess-mode");
const blitzModeButton = document.getElementById("blitz-mode");
const threePlayerModeButton = document.getElementById("three-player-mode");
const kingOfTheHillModeButton = document.getElementById("king-of-the-hill-mode");
const blindChessModeButton = document.getElementById("blind-chess-mode");
const blindChessPanelElement = document.getElementById("blind-chess-panel");
const blindChessPanelTitleElement = document.getElementById("blind-chess-panel-title");
const blindChessReserveElement = document.getElementById("blind-chess-reserve");
const blindChessPanelDetailElement = document.getElementById("blind-chess-panel-detail");
const blindChessActionButton = document.getElementById("blind-chess-action");
const blitzTimes = document.getElementById("blitz-times");
const whiteClockElement = document.getElementById("white-clock");
const blackClockElement = document.getElementById("black-clock");
const whiteBombTimeElement = document.getElementById("white-bomb-time");
const blackBombTimeElement = document.getElementById("black-bomb-time");
const opponentNameElement = document.getElementById("opponent-name");
const opponentAvatarElement = document.getElementById("opponent-avatar");
const opponentCapturesElement = document.getElementById("opponent-captures");
const opponentRatingElement = document.getElementById("opponent-rating");
const localOpponentLabel = document.getElementById("local-opponent-label");
const thirdPlayerSummaryElement = document.getElementById("third-player-summary");
const thirdPlayerNameElement = document.getElementById("third-player-name");
const thirdPlayerAvatarElement = document.getElementById("third-player-avatar");
const thirdPlayerCapturesElement = document.getElementById("third-player-captures");
const thirdPlayerRatingElement = document.getElementById("third-player-rating");
const humanCapturesElement = document.getElementById("human-captures");
const endgameOverlayElement = document.getElementById("endgame-overlay");
const endgameTitleElement = document.getElementById("endgame-title");
const endgameMessageElement = document.getElementById("endgame-message");
const rematchButton = document.getElementById("rematch-button");
const mainMenuButton = document.getElementById("main-menu-button");
const inGameMenuButton = document.getElementById("in-game-menu-button");
const gunChessControlsElement = document.getElementById("gun-chess-controls");
const gunChessHintElement = document.getElementById("gun-chess-hint");
const gunTradeButton = document.getElementById("gun-trade-button");
const gunFireButton = document.getElementById("gun-fire-button");
const gunCancelButton = document.getElementById("gun-cancel-button");
const gunTradeOverlayElement = document.getElementById("gun-trade-overlay");
const gunTradeMessageElement = document.getElementById("gun-trade-message");
const gunTradePiecesElement = document.getElementById("gun-trade-pieces");
const gunTradeTotalElement = document.getElementById("gun-trade-total");
const gunTradeContinueButton = document.getElementById("gun-trade-continue");
const gunTradeCancelButton = document.getElementById("gun-trade-cancel");

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const THREE_RING_COUNT = 6;
const THREE_CENTER_RING = THREE_RING_COUNT;
const THREE_SECTOR_COUNT = 30;
const filledWhitePieceGlyphs = {
  "♙": "♟",
  "♖": "♜",
  "♘": "♞",
  "♗": "♝",
  "♕": "♛",
  "♔": "♚",
};
const initialPosition = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];
const pieceValues = {
  "♙": 100, "♟": 100,
  "♘": 320, "♞": 320,
  "♗": 330, "♝": 330,
  "♖": 500, "♜": 500,
  "♕": 900, "♛": 900,
  "♔": 0, "♚": 0,
};
const threePieceValues = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const gunExchangePieceValues = {
  "♙": 1, "♟": 1,
  "♘": 3, "♞": 3,
  "♗": 3, "♝": 3,
  "♖": 5, "♜": 5,
  "♕": 9, "♛": 9,
};

let position = initialPosition.map((row) => [...row]);
let selected = null;
let lastMove = null;
let animatedMove = null;
let whiteTurn = true;
let aiLevel = "easy";
let aiThinking = false;
let gameMode = "classic";
let threePlayerMode = false;
let kingOfTheHillMode = false;
let blindChessMode = false;
let blindSetupPhase = false;
let blindSetupOwner = true;
let blindSetupSelectedPiece = null;
let blindSetupPieces = new Map();
let blindSetupComplete = false;
let blindWhiteSetup = new Map();
let blindBlackSetup = new Map();
let blindGuesses = new Map();
let blindGuessSelected = null;
let threeDimensionalMode = false;
let twoMoveChessMode = false;
let movesThisTurn = 0;
let gunChessMode = false;
let gunPieces = new Set();
let gunFireMode = false;
let gunTradeStage = null;
let gunTradeSelectedIndices = new Set();
let gunTradeOwner = null;
let threePlayerPosition = new Map();
let capturedPieces = [[], [], []];
let threePlayerAlive = [true, true, true];
let threePlayerTurn = 0;
let threePlayerSelected = null;
let threePlayerLastMove = null;
let threePlayerAnimatedMove = null;
let blitzMinutes = 3;
let whiteTimeLeft = 0;
let blackTimeLeft = 0;
let lastClockTimestamp = 0;
let clockInterval = null;
let aiTimeout = null;
let gameOver = false;
let gameOverMessage = "";
const statusElement = document.getElementById("game-status");
const aiThinkDelay = 1000;

function isWhite(piece) {
  return "♙♖♘♗♕♔".includes(piece);
}

function addCapturedPiece(capturer, piece) {
  if (!piece) return;

  if (typeof piece === "string") {
    capturedPieces[capturer].push({
      glyph: filledWhitePieceGlyphs[piece] || piece,
      owner: isWhite(piece) ? 0 : 2,
    });
  } else {
    const glyphs = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
    capturedPieces[capturer].push({ glyph: glyphs[piece.type], owner: piece.owner });
  }
  updateCapturedPieces();
}

function updateCapturedPieces() {
  const displays = [
    [humanCapturesElement, capturedPieces[0]],
    [thirdPlayerCapturesElement, capturedPieces[1]],
    [opponentCapturesElement, capturedPieces[2]],
  ];

  for (const [display, pieces] of displays) {
    display.replaceChildren();
    display.setAttribute(
      "aria-label",
      pieces.length
        ? `Gepakte stukken: ${pieces.map(({ glyph }) => glyph).join(" ")}`
        : "Nog geen stukken gepakt",
    );
    for (const piece of pieces) {
      const pieceElement = document.createElement("span");
      pieceElement.className = `captured-piece ${["white", "red", "black"][piece.owner]}`;
      pieceElement.textContent = piece.glyph;
      display.appendChild(pieceElement);
    }
  }
}

function gunPieceKey(row, column) {
  return `${row}:${column}`;
}

function getGunMaterial(white) {
  return position.flat().reduce(
    (total, piece) => total + (piece && isWhite(piece) === white
      ? gunExchangePieceValues[piece] || 0
      : 0),
    0,
  );
}

function findSixPointReturnSelection(capturer) {
  const candidates = capturedPieces[capturer]
    .map((piece, index) => ({ index, value: gunExchangePieceValues[piece.glyph] || 0 }))
    .filter(({ value }) => value > 0);

  function choose(candidateIndex, pointsLeft, chosen) {
    if (pointsLeft === 0) return chosen;
    if (candidateIndex >= candidates.length) return null;

    const candidate = candidates[candidateIndex];
    if (candidate.value <= pointsLeft) {
      const withCandidate = choose(
        candidateIndex + 1,
        pointsLeft - candidate.value,
        [...chosen, candidate.index],
      );
      if (withCandidate) return withCandidate;
    }
    return choose(candidateIndex + 1, pointsLeft, chosen);
  }

  return choose(0, 6, []);
}

function canTradeForGun(white) {
  const materialLead = getGunMaterial(white) - getGunMaterial(!white);
  const capturer = white ? 0 : 2;
  const returnSelection = findSixPointReturnSelection(capturer);
  const hasUnequippedPiece = position.some((row, rowIndex) =>
    row.some((piece, column) => piece &&
      isWhite(piece) === white &&
      !gunPieces.has(gunPieceKey(rowIndex, column))),
  );
  return materialLead >= 6 &&
    hasUnequippedPiece &&
    returnSelection !== null &&
    position.flat().filter((piece) => !piece).length >= returnSelection.length;
}

function getLegalGunShots(row, column) {
  const piece = position[row]?.[column];
  if (!piece) return [];
  const white = isWhite(piece);

  return getPossibleMoves(row, column)
    .filter(({ row: targetRow, column: targetColumn }) => {
      const target = position[targetRow][targetColumn];
      return target && isWhite(target) !== white;
    })
    .filter(({ row: targetRow, column: targetColumn }) => {
      const target = position[targetRow][targetColumn];
      position[targetRow][targetColumn] = "";
      const legal = !isKingInCheck(white);
      position[targetRow][targetColumn] = target;
      return legal;
    });
}

function hasAnyLegalGunShots(white) {
  for (const key of gunPieces) {
    const [row, column] = key.split(":").map(Number);
    const piece = position[row][column];
    if (piece && isWhite(piece) === white && getLegalGunShots(row, column).length > 0) {
      return true;
    }
  }
  return false;
}

function returnPiecesToBoard(ownerWhite, pieces) {
  const firstRow = ownerWhite ? 7 : 0;
  const rowStep = ownerWhite ? -1 : 1;
  for (const piece of pieces) {
    let placed = false;
    for (let row = firstRow; row >= 0 && row < 8 && !placed; row += rowStep) {
      for (let column = 0; column < 8; column += 1) {
        if (!position[row][column]) {
          position[row][column] = piece.glyph;
          placed = true;
          break;
        }
      }
    }
  }
}

function getPieceName(glyph) {
  return ({
    "♙": "pion",
    "♟": "pion",
    "♘": "paard",
    "♞": "paard",
    "♗": "loper",
    "♝": "loper",
    "♖": "toren",
    "♜": "toren",
    "♕": "dame",
    "♛": "dame",
  })[glyph] || "stuk";
}

function updateGunTradeSelection() {
  const capturer = gunTradeOwner ? 0 : 2;
  const pieces = capturedPieces[capturer];
  let selectedPoints = 0;
  gunTradePiecesElement.replaceChildren();

  pieces.forEach((piece, index) => {
    const points = gunExchangePieceValues[piece.glyph] || 0;
    const option = document.createElement("button");
    option.type = "button";
    option.className = "gun-trade-piece";
    option.setAttribute("aria-pressed", String(gunTradeSelectedIndices.has(index)));
    option.setAttribute("aria-label", `${getPieceName(piece.glyph)}, ${points} punten`);
    option.disabled = points === 0 || points > 6;
    const glyph = document.createElement("span");
    glyph.className = `gun-trade-glyph ${piece.owner === 0 ? "white" : "black"}`;
    glyph.setAttribute("aria-hidden", "true");
    glyph.textContent = piece.glyph;
    const detail = document.createElement("span");
    detail.textContent = `${getPieceName(piece.glyph)} · ${points} pt`;
    option.append(glyph, detail);
    option.addEventListener("click", () => {
      if (gunTradeSelectedIndices.has(index)) {
        gunTradeSelectedIndices.delete(index);
      } else {
        const total = [...gunTradeSelectedIndices].reduce(
          (sum, selectedIndex) =>
            sum + (gunExchangePieceValues[pieces[selectedIndex].glyph] || 0),
          0,
        );
        if (total + points > 6) return;
        gunTradeSelectedIndices.add(index);
      }
      updateGunTradeSelection();
    });
    gunTradePiecesElement.appendChild(option);
  });

  selectedPoints = [...gunTradeSelectedIndices].reduce(
    (sum, index) => sum + (gunExchangePieceValues[pieces[index].glyph] || 0),
    0,
  );
  gunTradeTotalElement.textContent = `${selectedPoints} / 6`;
  gunTradeContinueButton.disabled = selectedPoints !== 6;
}

function updateGunControls() {
  const isVisible = gunChessMode && !threePlayerMode && !gameElement.hidden;
  gunChessControlsElement.hidden = !isVisible;
  gameHeaderElement.classList.toggle("gun-chess-active", isVisible);
  if (!isVisible) return;

  const materialLead = getGunMaterial(whiteTurn) - getGunMaterial(!whiteTurn);
  const canRedeem = canTradeForGun(whiteTurn);
  gunTradeButton.textContent = "Ruil 6 punten voor pistool";
  if (gunTradeStage === "equip") {
    gunChessHintElement.textContent = "Kies een eigen stuk zonder pistool, inclusief koning of dame.";
  } else if (canRedeem) {
    gunChessHintElement.textContent = `${materialLead} punten voorsprong: je kunt een pistool inruilen.`;
  } else if (materialLead >= 6) {
    gunChessHintElement.textContent =
      "Je hebt 6 punten voorsprong, maar geen exacte combinatie om terug te geven.";
  } else {
    gunChessHintElement.textContent = `Materiaalvoorsprong: ${materialLead} / 6 punten.`;
  }

  gunTradeButton.disabled =
    gameOver ||
    aiThinking ||
    (aiLevel !== "none" && !whiteTurn) ||
    !canTradeForGun(whiteTurn) ||
    gunTradeStage !== null;

  const selectedIsArmed = !gameOver && selected &&
    gunPieces.has(gunPieceKey(selected.row, selected.column)) &&
    isWhite(position[selected.row][selected.column]) === whiteTurn;
  gunFireButton.hidden = !selectedIsArmed || gunTradeStage !== null;
  gunFireButton.disabled =
    gameOver ||
    aiThinking ||
    (aiLevel !== "none" && !whiteTurn) ||
    getLegalGunShots(selected?.row, selected?.column).length === 0;
  gunFireButton.textContent = gunFireMode ? "Schietmodus aan" : "Schietmodus uit";
  gunFireButton.setAttribute("aria-pressed", String(gunFireMode));
  gunCancelButton.hidden = gunTradeStage !== "equip";
}

function openGunTrade() {
  if (!canTradeForGun(whiteTurn)) return;
  gunTradeOwner = whiteTurn;
  gunTradeStage = "select";
  gunTradeSelectedIndices = new Set();
  gunTradeMessageElement.textContent =
    "Kies precies 6 punten aan eerder geslagen stukken om terug te geven. Daarna kies je een eigen stuk voor het pistool.";
  updateGunTradeSelection();
  gunTradeOverlayElement.hidden = false;
  gunTradeContinueButton.focus();
}

function cancelGunTrade() {
  gunTradeOverlayElement.hidden = true;
  gunTradeStage = null;
  gunTradeOwner = null;
  gunTradeSelectedIndices = new Set();
  updateGunControls();
  render();
}

function finishGunTrade(row, column) {
  const piece = position[row][column];
  if (
    !piece ||
    isWhite(piece) !== gunTradeOwner ||
    gunPieces.has(gunPieceKey(row, column))
  ) {
    gunChessHintElement.textContent = "Kies een eigen stuk zonder pistool.";
    return false;
  }

  if (position.flat().filter((square) => !square).length < gunTradeSelectedIndices.size) {
    gunChessHintElement.textContent = "Er zijn niet genoeg vrije vakken om de stukken terug te zetten.";
    return false;
  }

  const ownerWhite = gunTradeOwner;
  const capturer = ownerWhite ? 0 : 2;
  const returnedPieces = [...gunTradeSelectedIndices]
    .sort((first, second) => second - first)
    .map((index) => capturedPieces[capturer].splice(index, 1)[0])
    .reverse();

  gunPieces.add(gunPieceKey(row, column));
  returnPiecesToBoard(!ownerWhite, returnedPieces);
  gunTradeOverlayElement.hidden = true;
  gunTradeStage = null;
  gunTradeOwner = null;
  gunTradeSelectedIndices = new Set();
  gunFireMode = false;
  updateCapturedPieces();
  render();
  return true;
}

function chooseAiGunTrade() {
  if (!gunChessMode || !canTradeForGun(false)) return false;

  const equippedPiece = position.flatMap((row, rowIndex) =>
    row.map((piece, column) => ({
      piece,
      row: rowIndex,
      column,
      value: pieceValues[piece] || 0,
    })),
  )
    .filter(({ piece, row, column }) =>
      piece &&
      !isWhite(piece) &&
      !gunPieces.has(gunPieceKey(row, column)),
    )
    .sort((first, second) => second.value - first.value)[0];
  if (!equippedPiece) return false;

  const returnedIndices = findSixPointReturnSelection(2);
  const returnedPieces = returnedIndices
    .sort((first, second) => second - first)
    .map((index) => capturedPieces[2].splice(index, 1)[0])
    .reverse();
  gunPieces.add(gunPieceKey(equippedPiece.row, equippedPiece.column));
  returnPiecesToBoard(true, returnedPieces);
  updateCapturedPieces();
  return true;
}

function chooseAiGunShot() {
  const shots = [];
  for (const key of gunPieces) {
    const [row, column] = key.split(":").map(Number);
    const shooter = position[row][column];
    if (!shooter || isWhite(shooter)) continue;
    for (const target of getLegalGunShots(row, column)) {
      shots.push({
        from: { row, column },
        to: target,
        value: pieceValues[position[target.row][target.column]] || 0,
      });
    }
  }
  shots.sort((first, second) => second.value - first.value);
  if (!shots.length) return null;
  const bestValue = shots[0].value;
  const bestShots = shots.filter((shot) => shot.value === bestValue);
  return bestShots[Math.floor(Math.random() * bestShots.length)];
}

function getPossibleMoves(row, column) {
  const piece = position[row][column];
  if (!piece) return [];

  const white = isWhite(piece);
  const moves = [];

  function canMoveTo(targetRow, targetColumn) {
    if (
      targetRow < 0 ||
      targetRow > 7 ||
      targetColumn < 0 ||
      targetColumn > 7
    ) {
      return false;
    }

    const target = position[targetRow][targetColumn];
    return !target || (
      target !== "♔" &&
      target !== "♚" &&
      isWhite(target) !== white
    );
  }

  function addStep(targetRow, targetColumn) {
    if (canMoveTo(targetRow, targetColumn)) {
      moves.push({ row: targetRow, column: targetColumn });
    }
  }

  function addLine(rowStep, columnStep) {
    let targetRow = row + rowStep;
    let targetColumn = column + columnStep;

    while (targetRow >= 0 && targetRow < 8 && targetColumn >= 0 && targetColumn < 8) {
      const target = position[targetRow][targetColumn];
      if (!target) {
        moves.push({ row: targetRow, column: targetColumn });
      } else {
        if (
          target !== "♔" &&
          target !== "♚" &&
          isWhite(target) !== white
        ) {
          moves.push({ row: targetRow, column: targetColumn });
        }
        break;
      }
      targetRow += rowStep;
      targetColumn += columnStep;
    }
  }

  if (piece === "♙" || piece === "♟") {
    const direction = piece === "♙" ? -1 : 1;
    const startRow = piece === "♙" ? 6 : 1;
    const oneStepRow = row + direction;

    if (oneStepRow >= 0 && oneStepRow < 8 && !position[oneStepRow][column]) {
      moves.push({ row: oneStepRow, column });
      const twoStepRow = row + direction * 2;
      if (row === startRow && !position[twoStepRow][column]) {
        moves.push({ row: twoStepRow, column });
      }
    }

    for (const columnStep of [-1, 1]) {
      const targetColumn = column + columnStep;
      if (
        oneStepRow >= 0 &&
        oneStepRow < 8 &&
        targetColumn >= 0 &&
        targetColumn < 8 &&
        position[oneStepRow][targetColumn] &&
        position[oneStepRow][targetColumn] !== "♔" &&
        position[oneStepRow][targetColumn] !== "♚" &&
        isWhite(position[oneStepRow][targetColumn]) !== white
      ) {
        moves.push({ row: oneStepRow, column: targetColumn });
      }
    }
  }

  if (piece === "♘" || piece === "♞") {
    for (const [rowStep, columnStep] of [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ]) {
      addStep(row + rowStep, column + columnStep);
    }
  }

  if (piece === "♗" || piece === "♝" || piece === "♕" || piece === "♛") {
    for (const [rowStep, columnStep] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      addLine(rowStep, columnStep);
    }
  }

  if (piece === "♖" || piece === "♜" || piece === "♕" || piece === "♛") {
    for (const [rowStep, columnStep] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      addLine(rowStep, columnStep);
    }
  }

  if (piece === "♔" || piece === "♚") {
    for (let rowStep = -1; rowStep <= 1; rowStep += 1) {
      for (let columnStep = -1; columnStep <= 1; columnStep += 1) {
        if (rowStep !== 0 || columnStep !== 0) {
          addStep(row + rowStep, column + columnStep);
        }
      }
    }
  }

  return moves;
}

function getKingPosition(white) {
  const king = white ? "♔" : "♚";
  for (let row = 0; row < 8; row += 1) {
    for (let column = 0; column < 8; column += 1) {
      if (position[row][column] === king) {
        return { row, column };
      }
    }
  }
  return null;
}

function isSquareAttacked(row, column, byWhite) {
  const pawn = byWhite ? "♙" : "♟";
  const pawnRow = row + (byWhite ? 1 : -1);
  for (const columnStep of [-1, 1]) {
    if (
      pawnRow >= 0 &&
      pawnRow < 8 &&
      column + columnStep >= 0 &&
      column + columnStep < 8 &&
      position[pawnRow][column + columnStep] === pawn
    ) {
      return true;
    }
  }

  const knight = byWhite ? "♘" : "♞";
  for (const [rowStep, columnStep] of [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ]) {
    const attackerRow = row + rowStep;
    const attackerColumn = column + columnStep;
    if (
      attackerRow >= 0 &&
      attackerRow < 8 &&
      attackerColumn >= 0 &&
      attackerColumn < 8 &&
      position[attackerRow][attackerColumn] === knight
    ) {
      return true;
    }
  }

  const king = byWhite ? "♔" : "♚";
  for (let rowStep = -1; rowStep <= 1; rowStep += 1) {
    for (let columnStep = -1; columnStep <= 1; columnStep += 1) {
      if (rowStep === 0 && columnStep === 0) continue;
      const attackerRow = row + rowStep;
      const attackerColumn = column + columnStep;
      if (
        attackerRow >= 0 &&
        attackerRow < 8 &&
        attackerColumn >= 0 &&
        attackerColumn < 8 &&
        position[attackerRow][attackerColumn] === king
      ) {
        return true;
      }
    }
  }

  const bishop = byWhite ? "♗" : "♝";
  const rook = byWhite ? "♖" : "♜";
  const queen = byWhite ? "♕" : "♛";

  for (const [rowStep, columnStep] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
    let attackerRow = row + rowStep;
    let attackerColumn = column + columnStep;
    while (attackerRow >= 0 && attackerRow < 8 && attackerColumn >= 0 && attackerColumn < 8) {
      const attacker = position[attackerRow][attackerColumn];
      if (attacker) {
        if (attacker === bishop || attacker === queen) return true;
        break;
      }
      attackerRow += rowStep;
      attackerColumn += columnStep;
    }
  }

  for (const [rowStep, columnStep] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    let attackerRow = row + rowStep;
    let attackerColumn = column + columnStep;
    while (attackerRow >= 0 && attackerRow < 8 && attackerColumn >= 0 && attackerColumn < 8) {
      const attacker = position[attackerRow][attackerColumn];
      if (attacker) {
        if (attacker === rook || attacker === queen) return true;
        break;
      }
      attackerRow += rowStep;
      attackerColumn += columnStep;
    }
  }

  return false;
}

function isKingInCheck(white) {
  const kingPosition = getKingPosition(white);
  return kingPosition
    ? isSquareAttacked(kingPosition.row, kingPosition.column, !white)
    : false;
}

function getLegalMoves(row, column) {
  const piece = position[row][column];
  if (!piece) return [];

  const white = isWhite(piece);
  return getPossibleMoves(row, column).filter((move) => {
    const captured = position[move.row][move.column];
    position[move.row][move.column] = piece;
    position[row][column] = "";
    const legal = !isKingInCheck(white);
    position[row][column] = piece;
    position[move.row][move.column] = captured;
    return legal;
  });
}

function hasAnyLegalMoves(white) {
  for (let row = 0; row < 8; row += 1) {
    for (let column = 0; column < 8; column += 1) {
      const piece = position[row][column];
      if (piece && isWhite(piece) === white && getLegalMoves(row, column).length > 0) {
        return true;
      }
    }
  }
  return false;
}

function getAllLegalMoves(white) {
  const moves = [];
  for (let row = 0; row < 8; row += 1) {
    for (let column = 0; column < 8; column += 1) {
      const piece = position[row][column];
      if (!piece || isWhite(piece) !== white) continue;

      for (const move of getLegalMoves(row, column)) {
        moves.push({
          from: { row, column },
          to: { row: move.row, column: move.column },
        });
      }
    }
  }
  return moves;
}

function applySearchMove(move) {
  const movingPiece = position[move.from.row][move.from.column];
  const capturedPiece = position[move.to.row][move.to.column];
  let placedPiece = movingPiece;
  if (movingPiece === "♙" && move.to.row === 0) placedPiece = "♕";
  if (movingPiece === "♟" && move.to.row === 7) placedPiece = "♛";
  position[move.from.row][move.from.column] = "";
  position[move.to.row][move.to.column] = placedPiece;
  return { movingPiece, capturedPiece };
}

function undoSearchMove(move, state) {
  position[move.from.row][move.from.column] = state.movingPiece;
  position[move.to.row][move.to.column] = state.capturedPiece;
}

function evaluatePosition() {
  let score = 0;
  for (let row = 0; row < 8; row += 1) {
    for (let column = 0; column < 8; column += 1) {
      const piece = position[row][column];
      if (!piece) continue;

      let value = pieceValues[piece];
      if (piece === "♙") value += (6 - row) * 5;
      if (piece === "♟") value += (row - 1) * 5;
      if ("♘♞♗♝".includes(piece)) {
        value += (7 - Math.abs(3.5 - row) - Math.abs(3.5 - column)) * 4;
      }

      score += isWhite(piece) ? -value : value;
    }
  }
  return score;
}

function searchPosition(sideToMove, depth, alpha, beta, ply) {
  const moves = getAllLegalMoves(sideToMove);
  if (moves.length === 0) {
    if (!isKingInCheck(sideToMove)) return 0;
    return sideToMove ? 100000 - ply : -100000 + ply;
  }
  if (depth === 0) return evaluatePosition();

  moves.sort((first, second) => {
    const firstCapture = position[first.to.row][first.to.column];
    const secondCapture = position[second.to.row][second.to.column];
    return (pieceValues[secondCapture] || 0) - (pieceValues[firstCapture] || 0);
  });

  const maximizing = !sideToMove;
  let bestScore = maximizing ? -Infinity : Infinity;
  for (const move of moves) {
    const state = applySearchMove(move);
    const score = searchPosition(!sideToMove, depth - 1, alpha, beta, ply + 1);
    undoSearchMove(move, state);

    if (maximizing) {
      bestScore = Math.max(bestScore, score);
      alpha = Math.max(alpha, bestScore);
    } else {
      bestScore = Math.min(bestScore, score);
      beta = Math.min(beta, bestScore);
    }
    if (beta <= alpha) break;
  }
  return bestScore;
}

function chooseAiMove() {
  const moves = getAllLegalMoves(false);
  if (moves.length === 0) return null;
  if (aiLevel === "easy") {
    const scoredMoves = moves.map((move) => {
      const state = applySearchMove(move);
      const score = evaluatePosition();
      undoSearchMove(move, state);
      return { move, score };
    });
    scoredMoves.sort((first, second) => second.score - first.score);
    const easierChoices = scoredMoves.slice(0, Math.min(4, scoredMoves.length));
    return easierChoices[Math.floor(Math.random() * easierChoices.length)].move;
  }

  moves.sort((first, second) => {
    const firstCapture = position[first.to.row][first.to.column];
    const secondCapture = position[second.to.row][second.to.column];
    return (pieceValues[secondCapture] || 0) - (pieceValues[firstCapture] || 0);
  });

  const depth = aiLevel === "hard" ? 5 : 3;
  let bestScore = -Infinity;
  let bestMoves = [];
  for (const move of moves) {
    const state = applySearchMove(move);
    const score = searchPosition(true, depth - 1, -Infinity, Infinity, 1);
    undoSearchMove(move, state);

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

function threeCellKey(ring, sector) {
  return `${ring}:${sector}`;
}

function isThreeCellAvailable(ring, sector) {
  if (ring === THREE_CENTER_RING) return true;
  if (ring < 0 || ring >= THREE_RING_COUNT) return false;
  return ring !== 0 || sector % 10 < 8;
}

function getThreeCellCenter(ring, sector) {
  if (ring === THREE_CENTER_RING) return { x: 0.5, y: 0.5 };
  const innerRadius = 0.055;
  const outerRadius = 0.495;
  const ringWidth = (outerRadius - innerRadius) / THREE_RING_COUNT;
  const radius = outerRadius - (ring + 0.5) * ringWidth;
  const angle = -Math.PI / 2 +
    ((sector + 0.5) * Math.PI * 2) / THREE_SECTOR_COUNT;
  return {
    x: 0.5 + radius * Math.cos(angle),
    y: 0.5 + radius * Math.sin(angle),
  };
}

function initializeThreePlayerGame() {
  const backRank = ["r", "n", "b", "q", "k", "b", "n", "r"];
  threePlayerPosition = new Map();
  threePlayerAlive = [true, true, true];
  threePlayerTurn = 0;
  threePlayerSelected = null;
  threePlayerLastMove = null;
  threePlayerAnimatedMove = null;
  gameOver = false;
  gameOverMessage = "";
  aiThinking = false;

  for (let player = 0; player < 3; player += 1) {
    for (let index = 0; index < 8; index += 1) {
      const sector = player * 10 + index;
      threePlayerPosition.set(threeCellKey(0, sector), {
        type: backRank[index],
        owner: player,
      });
      threePlayerPosition.set(threeCellKey(1, sector), {
        type: "p",
        owner: player,
      });
    }
  }
}

function addThreeStep(ring, sector, owner, moves) {
  const normalizedSector = (sector + THREE_SECTOR_COUNT) % THREE_SECTOR_COUNT;
  if (!isThreeCellAvailable(ring, normalizedSector)) return false;

  const targetSector = ring === THREE_CENTER_RING ? 0 : normalizedSector;
  const target = threePlayerPosition.get(threeCellKey(ring, targetSector));
  if (target?.owner === owner) return false;
  if (moves.some((move) => move.ring === ring && move.sector === targetSector)) {
    return !target;
  }
  moves.push({ ring, sector: targetSector });
  return !target;
}

function getThreePseudoMoves(ring, sector, piece, attacksOnly = false) {
  const moves = [];
  const owner = piece.owner;

  function addStep(targetRing, targetSector) {
    const normalizedSector = (targetSector + THREE_SECTOR_COUNT) % THREE_SECTOR_COUNT;
    if (!isThreeCellAvailable(targetRing, normalizedSector)) return;
    const targetCellSector = targetRing === THREE_CENTER_RING ? 0 : normalizedSector;
    const target = threePlayerPosition.get(threeCellKey(targetRing, targetCellSector));
    if (target?.owner === owner) return;
    if (moves.some((move) => move.ring === targetRing && move.sector === targetCellSector)) {
      return;
    }
    moves.push({ ring: targetRing, sector: targetCellSector });
  }

  function addRay(ringStep, sectorStep, maxSteps) {
    for (let distance = 1; distance <= maxSteps; distance += 1) {
      const canContinue = addThreeStep(
        ring + ringStep * distance,
        sector + sectorStep * distance,
        owner,
        moves,
      );
      if (!canContinue) break;
    }
  }

  if (ring === THREE_CENTER_RING) {
    for (let targetSector = 0; targetSector < THREE_SECTOR_COUNT; targetSector += 1) {
      addStep(THREE_RING_COUNT - 1, targetSector);
    }
    return moves;
  }

  if (piece.type === "p") {
    const forwardRing = ring + 1;
    if (forwardRing === THREE_CENTER_RING) {
      const centerKey = threeCellKey(THREE_CENTER_RING, 0);
      const centerPiece = threePlayerPosition.get(centerKey);
      if (!attacksOnly && !centerPiece) {
        moves.push({ ring: THREE_CENTER_RING, sector: 0 });
      } else if (centerPiece?.owner !== owner) {
        moves.push({ ring: THREE_CENTER_RING, sector: 0 });
      }
      return moves;
    }

    if (!attacksOnly && isThreeCellAvailable(forwardRing, sector) &&
      !threePlayerPosition.has(threeCellKey(forwardRing, sector))) {
      moves.push({ ring: forwardRing, sector });
    }
    for (const sectorStep of [-1, 1]) {
      const targetSector = (sector + sectorStep + THREE_SECTOR_COUNT) % THREE_SECTOR_COUNT;
      if (!isThreeCellAvailable(forwardRing, targetSector)) continue;
      const target = threePlayerPosition.get(threeCellKey(forwardRing, targetSector));
      if (attacksOnly || (target && target.owner !== owner)) {
        moves.push({ ring: forwardRing, sector: targetSector });
      }
    }
  } else if (piece.type === "n") {
    for (const [ringStep, sectorStep] of [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ]) {
      addStep(ring + ringStep, sector + sectorStep);
    }
  } else if (piece.type === "b" || piece.type === "q") {
    for (const ringStep of [-1, 1]) {
      for (const sectorStep of [-1, 1]) {
        addRay(
          ringStep,
          sectorStep,
          ringStep < 0 ? ring : THREE_CENTER_RING - ring,
        );
      }
    }
  }

  if (piece.type === "r" || piece.type === "q") {
    addRay(-1, 0, ring);
    addRay(1, 0, THREE_CENTER_RING - ring);
    addRay(0, -1, THREE_SECTOR_COUNT - 1);
    addRay(0, 1, THREE_SECTOR_COUNT - 1);
  }

  if (piece.type === "k") {
    for (let ringStep = -1; ringStep <= 1; ringStep += 1) {
      for (let sectorStep = -1; sectorStep <= 1; sectorStep += 1) {
        if (ringStep !== 0 || sectorStep !== 0) {
          addStep(ring + ringStep, sector + sectorStep);
        }
      }
    }
  }

  return moves;
}

function isThreeKingInCheck(owner) {
  let kingCell = null;
  for (const [key, piece] of threePlayerPosition) {
    if (piece.owner === owner && piece.type === "k") {
      kingCell = key;
      break;
    }
  }
  if (!kingCell) return false;

  for (const [key, piece] of threePlayerPosition) {
    if (piece.owner === owner || !threePlayerAlive[piece.owner]) continue;
    const [ring, sector] = key.split(":").map(Number);
    if (getThreePseudoMoves(ring, sector, piece, true).some(
      (move) => threeCellKey(move.ring, move.sector) === kingCell,
    )) {
      return true;
    }
  }
  return false;
}

function applyThreeMove(move) {
  const fromKey = threeCellKey(move.from.ring, move.from.sector);
  const toKey = threeCellKey(move.to.ring, move.to.sector);
  const movingPiece = threePlayerPosition.get(fromKey);
  const capturedPiece = threePlayerPosition.get(toKey);
  let placedPiece = movingPiece;
  if (movingPiece.type === "p" && move.to.ring === THREE_CENTER_RING) {
    placedPiece = { ...movingPiece, type: "q" };
  }
  threePlayerPosition.delete(fromKey);
  threePlayerPosition.set(toKey, placedPiece);
  return { fromKey, toKey, movingPiece, capturedPiece };
}

function undoThreeMove(state) {
  threePlayerPosition.set(state.fromKey, state.movingPiece);
  if (state.capturedPiece) {
    threePlayerPosition.set(state.toKey, state.capturedPiece);
  } else {
    threePlayerPosition.delete(state.toKey);
  }
}

function getThreeLegalMoves(owner) {
  const legalMoves = [];
  for (const [key, piece] of [...threePlayerPosition]) {
    if (piece.owner !== owner) continue;
    const [ring, sector] = key.split(":").map(Number);
    for (const target of getThreePseudoMoves(ring, sector, piece)) {
      const targetKey = threeCellKey(target.ring, target.sector);
      if (threePlayerPosition.get(targetKey)?.type === "k") continue;
      const move = {
        from: { ring, sector },
        to: { ring: target.ring, sector: target.sector },
      };
      const state = applyThreeMove(move);
      const legal = !isThreeKingInCheck(owner);
      undoThreeMove(state);
      if (legal) legalMoves.push(move);
    }
  }
  return legalMoves;
}

function getThreePlayerName(player) {
  if (player === 0) return "Jij";
  if (aiLevel === "none") return `Speler ${player + 1}`;
  return aiLevel === "hard" ? `Uitdagende bot ${player}` : `Bot ${player}`;
}

function getNextThreePlayer(player) {
  for (let offset = 1; offset <= 3; offset += 1) {
    const next = (player + offset) % 3;
    if (threePlayerAlive[next]) return next;
  }
  return player;
}

function getThreeAlivePlayers() {
  return threePlayerAlive.flatMap((alive, player) => (alive ? [player] : []));
}

function getThreeKingRing(owner) {
  for (const [key, piece] of threePlayerPosition) {
    if (piece.owner === owner && piece.type === "k") {
      return Number(key.split(":")[0]);
    }
  }
  return null;
}

function resolveThreePlayerTurn() {
  const skippedPlayers = [];
  const patPlayers = new Set();
  while (!gameOver) {
    const alivePlayers = getThreeAlivePlayers();
    if (alivePlayers.length === 1) {
      gameOver = true;
      gameOverMessage = `${getThreePlayerName(alivePlayers[0])} wint!`;
      return { moves: [], inCheck: false, skippedPlayers };
    }

    const inCheck = isThreeKingInCheck(threePlayerTurn);
    const moves = getThreeLegalMoves(threePlayerTurn);
    if (moves.length > 0) {
      return { moves, inCheck, skippedPlayers };
    }

    if (inCheck) {
      const eliminated = threePlayerTurn;
      threePlayerAlive[eliminated] = false;
      for (const [key, piece] of threePlayerPosition) {
        if (piece.owner === eliminated) threePlayerPosition.delete(key);
      }
      patPlayers.clear();
      skippedPlayers.push(`${getThreePlayerName(eliminated)} is schaakmat en uitgeschakeld.`);
      threePlayerTurn = getNextThreePlayer(eliminated);
    } else {
      skippedPlayers.push(`${getThreePlayerName(threePlayerTurn)} staat pat.`);
      patPlayers.add(threePlayerTurn);
      threePlayerTurn = getNextThreePlayer(threePlayerTurn);
      if (alivePlayers.every((player) => patPlayers.has(player))) {
        gameOver = true;
        gameOverMessage = "Pat - gelijkspel";
        return { moves: [], inCheck: false, skippedPlayers };
      }
    }
  }
  return { moves: [], inCheck: false, skippedPlayers };
}

function chooseThreePlayerAiMove(owner, legalMoves) {
  if (aiLevel === "easy" && !kingOfTheHillMode) {
    return legalMoves[Math.floor(Math.random() * legalMoves.length)];
  }

  const startingKingRing = kingOfTheHillMode ? getThreeKingRing(owner) : null;
  let bestScore = -Infinity;
  let bestMoves = [];
  for (const move of legalMoves) {
    const piece = threePlayerPosition.get(threeCellKey(move.from.ring, move.from.sector));
    const captured = threePlayerPosition.get(threeCellKey(move.to.ring, move.to.sector));
    const moveState = applyThreeMove(move);
    let score = captured ? threePieceValues[captured.type] : 0;
    score += (THREE_RING_COUNT - 1 - Math.min(move.to.ring, THREE_RING_COUNT - 1)) * 4;
    if (piece.type === "p" && move.to.ring === THREE_CENTER_RING) {
      score += kingOfTheHillMode ? 150 : 800;
    }
    if (kingOfTheHillMode) {
      const kingRing = getThreeKingRing(owner);
      if (kingRing === THREE_CENTER_RING) {
        score += 100000;
      } else if (startingKingRing !== null && kingRing !== null) {
        score += (startingKingRing - kingRing) * 180;
        score += (THREE_CENTER_RING - kingRing) * 25;
      }
    }
    if (aiLevel === "hard") {
      score += getThreeLegalMoves(owner).length * 2;
      if (piece.type === "k") score += 220;
      if (captured && captured.owner !== owner) score += threePieceValues[captured.type] * 0.5;
    }

    for (const opponent of getThreeAlivePlayers()) {
      if (opponent === owner) continue;
      if (isThreeKingInCheck(opponent)) {
        const opponentKingRing = kingOfTheHillMode ? getThreeKingRing(opponent) : null;
        score += aiLevel === "hard" ? 180 : 90;
        if (opponentKingRing !== null) {
          score += (THREE_CENTER_RING - opponentKingRing) * 35;
        }
      }
      if (aiLevel === "hard") {
        const replies = getThreeLegalMoves(opponent);
        if (replies.some(
          (reply) => threeCellKey(reply.to.ring, reply.to.sector) ===
            threeCellKey(move.to.ring, move.to.sector),
        )) {
          score -= threePieceValues[piece.type] * 0.8;
        }
      }
    }

    undoThreeMove(moveState);
    score += Math.random();
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

function formatClock(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function updateClockDisplay() {
  whiteClockElement.textContent = formatClock(whiteTimeLeft);
  blackClockElement.textContent = formatClock(blackTimeLeft);
  whiteClockElement.classList.toggle("active", whiteTurn);
  blackClockElement.classList.toggle("active", !whiteTurn);
}

function updateClock() {
  const now = Date.now();
  const elapsed = now - lastClockTimestamp;
  lastClockTimestamp = now;

  if (whiteTurn) {
    whiteTimeLeft = Math.max(0, whiteTimeLeft - elapsed);
  } else {
    blackTimeLeft = Math.max(0, blackTimeLeft - elapsed);
  }

  updateClockDisplay();

  if ((whiteTurn && whiteTimeLeft === 0) || (!whiteTurn && blackTimeLeft === 0)) {
    gameOver = true;
    const losingClock = whiteTurn ? whiteClockElement : blackClockElement;
    losingClock.classList.remove("active");
    losingClock.classList.add("expired");
    const blackPlayerName = aiLevel === "none"
      ? "Speler 2"
      : aiLevel === "hard"
        ? "Uitdagende bot"
        : "Bot";
    gameOverMessage = `Tijd om - ${whiteTurn ? "Jij" : blackPlayerName} verliest`;
    statusElement.textContent = gameOverMessage;
    clearInterval(clockInterval);
    clockInterval = null;
    render();
  }
}

function startBlitzClock() {
  if (gameMode !== "blitz") return;

  whiteTimeLeft = blitzMinutes * 60 * 1000;
  blackTimeLeft = blitzMinutes * 60 * 1000;
  whiteClockElement.hidden = false;
  blackClockElement.hidden = false;
  updateClockDisplay();
  lastClockTimestamp = Date.now();
  clockInterval = setInterval(updateClock, 250);
}

function updateEndgameOverlay() {
  if (!gameOver) {
    endgameOverlayElement.hidden = true;
    return;
  }

  const message = gameOverMessage.toLowerCase();
  let title = "Partij afgelopen";
  if (message.includes("gelijkspel") || message.includes("pat")) {
    title = "Gelijkspel!";
  } else if (threePlayerMode && kingOfTheHillMode && message.includes("wint met King of the Hill")) {
    if (message.startsWith("Jij wint")) {
      title = "Je hebt gewonnen!";
    } else if (aiLevel === "none") {
      title = `${gameOverMessage.split(" wint met ")[0]} heeft gewonnen!`;
    } else {
      title = "Je hebt verloren";
    }
  } else if (threePlayerMode) {
    const winner = getThreeAlivePlayers()[0];
    if (winner === 0) {
      title = "Je hebt gewonnen!";
    } else if (aiLevel !== "none") {
      title = "Je hebt verloren";
    }
  } else if (message.includes("jij verliest") || message.includes("zwart wint")) {
    title = "Je hebt verloren";
  } else if (message.includes("wit wint") || message.includes("bot verliest")) {
    title = "Je hebt gewonnen!";
  }

  endgameTitleElement.textContent = title;
  endgameMessageElement.textContent = gameOverMessage;
  endgameOverlayElement.hidden = false;
}

function renderThreePlayerBoard() {
  const boardShell = boardElement.parentElement;
  boardElement.className = "board three-player-board";
  if (aiLevel === "none") {
    boardElement.classList.add("local-board-rotated");
    boardElement.style.setProperty("--board-rotation", `${threePlayerTurn * 120}deg`);
    boardElement.style.setProperty("--piece-counter-rotation", `${threePlayerTurn * -120}deg`);
  } else {
    boardElement.style.removeProperty("--board-rotation");
    boardElement.style.removeProperty("--piece-counter-rotation");
  }
  boardShell.classList.add("three-player-shell");
  boardShell.classList.remove("three-dimensional-board-shell");
  boardElement.replaceChildren();

  const turnState = resolveThreePlayerTurn();
  const legalMoves = turnState.moves;
  const selectedMoves = threePlayerSelected
    ? legalMoves.filter(
        (move) =>
          move.from.ring === threePlayerSelected.ring &&
          move.from.sector === threePlayerSelected.sector,
      )
    : [];
  const checkedKing = turnState.inCheck
    ? [...threePlayerPosition.entries()].find(
        ([, piece]) => piece.owner === threePlayerTurn && piece.type === "k",
      )?.[0]
    : null;
  const alivePlayers = getThreeAlivePlayers();
  const hillWinner = kingOfTheHillMode && gameOver
    ? [...threePlayerPosition.entries()].find(
        ([key, piece]) => key === threeCellKey(THREE_CENTER_RING, 0) && piece.type === "k",
      )?.[1].owner
    : null;
  const winner = gameOver && alivePlayers.length === 1
    ? alivePlayers[0]
    : hillWinner ?? null;
  const isDraw = gameOverMessage === "Pat - gelijkspel";
  const moveToAnimate = threePlayerAnimatedMove;

  if (gameOver) {
    statusElement.textContent = gameOverMessage;
  } else {
    const turnMessage = turnState.inCheck
      ? `Schaak - ${getThreePlayerName(threePlayerTurn)} aan zet`
      : `${getThreePlayerName(threePlayerTurn)} aan zet`;
    const goalMessage = kingOfTheHillMode ? "King of the Hill - " : "";
    statusElement.textContent = [...turnState.skippedPlayers, `${goalMessage}${turnMessage}`].join(" ");
  }

  const sectorWidth = (Math.PI * 2) / THREE_SECTOR_COUNT;
  const innerRadius = 0.055;
  const outerRadius = 0.495;
  const ringWidth = (outerRadius - innerRadius) / THREE_RING_COUNT;

  for (let ring = 0; ring < THREE_RING_COUNT; ring += 1) {
    const outer = outerRadius - ring * ringWidth;
    const inner = outer - ringWidth;

    for (let sector = 0; sector < THREE_SECTOR_COUNT; sector += 1) {
      if (!isThreeCellAvailable(ring, sector)) continue;

      const startAngle = -Math.PI / 2 + sector * sectorWidth;
      const endAngle = startAngle + sectorWidth;
      const point = (radius, angle) => ({
        x: 0.5 + radius * Math.cos(angle),
        y: 0.5 + radius * Math.sin(angle),
      });
      const corners = [
        point(outer, startAngle),
        point(outer, endAngle),
        point(inner, endAngle),
        point(inner, startAngle),
      ];
      const square = document.createElement("button");
      const cellKey = threeCellKey(ring, sector);
      const piece = threePlayerPosition.get(cellKey);
      const center = getThreeCellCenter(ring, sector);
      square.type = "button";
      square.className = `three-cell ${((ring + sector) % 2 === 0) ? "light" : "dark"}`;
      square.dataset.ring = String(ring);
      square.dataset.sector = String(sector);
      square.style.clipPath = `polygon(${corners.map((corner) =>
        `${corner.x * 100}% ${corner.y * 100}%`,
      ).join(", ")})`;
      square.style.setProperty("--cell-x", `${center.x * 100}%`);
      square.style.setProperty("--cell-y", `${center.y * 100}%`);
      square.setAttribute(
        "aria-label",
        `${piece ? `${getThreePlayerName(piece.owner)} ${piece.type}` : "Leeg"} - ring ${ring + 1}`,
      );

      if (
        threePlayerSelected?.ring === ring &&
        threePlayerSelected.sector === sector
      ) {
        square.classList.add("selected");
      }
      if (selectedMoves.some((move) => move.to.ring === ring && move.to.sector === sector)) {
        square.classList.add("possible");
      }
      if (
        threePlayerLastMove?.to.ring === ring &&
        threePlayerLastMove.to.sector === sector
      ) {
        square.classList.add("last-move");
      }
      if (checkedKing === cellKey) square.classList.add("in-check");
      if (isDraw && piece?.type === "k") square.classList.add("draw-king");
      if (winner !== null && piece?.owner === winner && piece.type === "k") {
        square.classList.add("winner-cell");
      }

      if (piece) {
        const glyphs = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
        const pieceElement = document.createElement("span");
        pieceElement.className = `three-piece ring-${ring} ${["white", "red", "black"][piece.owner]}`;
        pieceElement.textContent = glyphs[piece.type];
        pieceElement.style.setProperty("--cell-x", `${center.x * 100}%`);
        pieceElement.style.setProperty("--cell-y", `${center.y * 100}%`);
        if (
          moveToAnimate?.to.ring === ring &&
          moveToAnimate.to.sector === sector
        ) {
          const fromCenter = getThreeCellCenter(
            moveToAnimate.from.ring,
            moveToAnimate.from.sector,
          );
          pieceElement.classList.add("moving");
          pieceElement.style.setProperty(
            "--move-x",
            `${(fromCenter.x - center.x) * boardElement.clientWidth}px`,
          );
          pieceElement.style.setProperty(
            "--move-y",
            `${(fromCenter.y - center.y) * boardElement.clientWidth}px`,
          );
        }
        square.appendChild(pieceElement);
      }

      square.addEventListener("click", handleThreePlayerSquareClick);
      boardElement.appendChild(square);
    }
  }

  const centerTile = document.createElement("button");
  const centerKey = threeCellKey(THREE_CENTER_RING, 0);
  const centerPiece = threePlayerPosition.get(centerKey);
  const centerCenter = getThreeCellCenter(THREE_CENTER_RING, 0);
  centerTile.type = "button";
  centerTile.className = "three-center";
  centerTile.dataset.ring = String(THREE_CENTER_RING);
  centerTile.dataset.sector = "0";
  centerTile.setAttribute(
    "aria-label",
    `${centerPiece ? `${getThreePlayerName(centerPiece.owner)} ${centerPiece.type}` : "Leeg"} - middenvak`,
  );
  if (threePlayerSelected?.ring === THREE_CENTER_RING) centerTile.classList.add("selected");
  if (selectedMoves.some((move) => move.to.ring === THREE_CENTER_RING)) {
    centerTile.classList.add("possible");
  }
  if (threePlayerLastMove?.to.ring === THREE_CENTER_RING) centerTile.classList.add("last-move");
  if (checkedKing === centerKey) centerTile.classList.add("in-check");
  if (isDraw && centerPiece?.type === "k") centerTile.classList.add("draw-king");
  if (winner !== null && centerPiece?.owner === winner && centerPiece.type === "k") {
    centerTile.classList.add("winner-cell");
  }
  if (centerPiece) {
    const glyphs = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
    const pieceElement = document.createElement("span");
    pieceElement.className = `three-piece ring-${THREE_CENTER_RING} ${["white", "red", "black"][centerPiece.owner]}`;
    pieceElement.textContent = glyphs[centerPiece.type];
    pieceElement.style.setProperty("--cell-x", `${centerCenter.x * 100}%`);
    pieceElement.style.setProperty("--cell-y", `${centerCenter.y * 100}%`);
    centerTile.appendChild(pieceElement);
  }
  centerTile.addEventListener("click", handleThreePlayerSquareClick);
  boardElement.appendChild(centerTile);
  threePlayerAnimatedMove = null;
  updateEndgameOverlay();
}

function makeThreePlayerMove(move) {
  const movingPiece = threePlayerPosition.get(
    threeCellKey(move.from.ring, move.from.sector),
  );
  const capturedPiece = threePlayerPosition.get(
    threeCellKey(move.to.ring, move.to.sector),
  );
  addCapturedPiece(movingPiece.owner, capturedPiece);
  applyThreeMove(move);
  threePlayerLastMove = move;
  threePlayerAnimatedMove = move;
  threePlayerSelected = null;
  if (
    kingOfTheHillMode &&
    movingPiece?.type === "k" &&
    move.to.ring === THREE_CENTER_RING
  ) {
    gameOver = true;
    gameOverMessage = `${getThreePlayerName(movingPiece.owner)} wint met King of the Hill!`;
    return;
  }
  threePlayerTurn = getNextThreePlayer(threePlayerTurn);
}

function requestThreePlayerAiMove() {
  if (aiLevel === "none" || threePlayerTurn === 0 || gameOver) return;

  aiThinking = true;
  statusElement.textContent = `${getThreePlayerName(threePlayerTurn)} denkt...`;
  aiTimeout = setTimeout(() => {
    aiTimeout = null;
    if (gameOver) {
      aiThinking = false;
      return;
    }

    const currentMoves = getThreeLegalMoves(threePlayerTurn);
    const move = currentMoves.length
      ? chooseThreePlayerAiMove(threePlayerTurn, currentMoves)
      : null;
    aiThinking = false;
    if (move) makeThreePlayerMove(move);
    render();
    if (!gameOver && threePlayerTurn !== 0) requestThreePlayerAiMove();
  }, aiThinkDelay);
}

function handleThreePlayerSquareClick(event) {
  if (gameOver || aiThinking || (aiLevel !== "none" && threePlayerTurn !== 0)) return;

  const ring = Number(event.currentTarget.dataset.ring);
  const sector = Number(event.currentTarget.dataset.sector);
  const piece = threePlayerPosition.get(threeCellKey(ring, sector));
  let moveMade = false;

  if (!threePlayerSelected) {
    if (piece?.owner === threePlayerTurn) {
      threePlayerSelected = { ring, sector };
    }
  } else if (threePlayerSelected.ring === ring && threePlayerSelected.sector === sector) {
    threePlayerSelected = null;
  } else if (piece?.owner === threePlayerTurn) {
    threePlayerSelected = { ring, sector };
  } else {
    const move = getThreeLegalMoves(threePlayerTurn).find(
      (candidate) =>
        candidate.from.ring === threePlayerSelected.ring &&
        candidate.from.sector === threePlayerSelected.sector &&
        candidate.to.ring === ring &&
        candidate.to.sector === sector,
    );
    if (move) {
      makeThreePlayerMove(move);
      moveMade = true;
    }
  }

  render();
  if (moveMade && aiLevel !== "none" && threePlayerTurn !== 0 && !gameOver) {
    requestThreePlayerAiMove();
  }
}

function render() {
  if (threePlayerMode) {
    renderThreePlayerBoard();
    return;
  }
  boardElement.className = "board";
  if (aiLevel === "none") {
    boardElement.classList.add("local-board-rotated");
    boardElement.style.setProperty("--board-rotation", whiteTurn ? "0deg" : "180deg");
    boardElement.style.setProperty("--piece-counter-rotation", whiteTurn ? "0deg" : "-180deg");
  } else {
    boardElement.style.removeProperty("--board-rotation");
    boardElement.style.removeProperty("--piece-counter-rotation");
  }
  boardElement.parentElement.classList.remove("three-player-shell");
  boardElement.parentElement.classList.toggle(
    "three-dimensional-board-shell",
    threeDimensionalMode && gameMode === "classic",
  );
  boardElement.classList.toggle(
    "three-dimensional-board",
    threeDimensionalMode && gameMode === "classic",
  );
  boardElement.replaceChildren();
  renderBlindChessPanel();
  if (blindSetupPhase) {
    const setupSide = blindSetupOwner ? "wit" : "zwart";
    statusElement.textContent = `Blind Chess - ${setupSide} zet op`;
  }
  const moveToAnimate = animatedMove;
  const squareSize = boardElement.clientWidth / 8;
  const selectedPiece = selected ? position[selected.row]?.[selected.column] : null;
  const possibleMoves = selectedPiece &&
    (!blindChessMode || isWhite(selectedPiece) === whiteTurn)
    ? getLegalMoves(selected.row, selected.column)
    : [];
  const possibleShots = selected &&
    gunFireMode &&
    gunPieces.has(gunPieceKey(selected.row, selected.column))
    ? getLegalGunShots(selected.row, selected.column)
    : [];
  const inCheck = isKingInCheck(whiteTurn);
  const hasLegalMoves = hasAnyLegalMoves(whiteTurn) ||
    (gunChessMode && hasAnyLegalGunShots(whiteTurn));
  const checkmate = inCheck && !hasLegalMoves;
  const stalemate = !inCheck && !hasLegalMoves;

  if (!gameOver && !blindSetupPhase) {
    if (checkmate) {
      gameOver = true;
      gameOverMessage = `Schaakmat - ${whiteTurn ? "zwart" : "wit"} wint`;
    } else if (inCheck) {
      statusElement.textContent = `Schaak - ${whiteTurn ? "wit" : "zwart"} aan zet`;
    } else if (stalemate) {
      gameOver = true;
      gameOverMessage = "Pat - gelijkspel";
    } else {
      const moveProgress = twoMoveChessMode
        ? ` - zet ${movesThisTurn + 1} van 2`
        : "";
      statusElement.textContent = `${whiteTurn ? "Wit" : "Zwart"} aan zet${moveProgress}`;
    }
  }

  if (gameOver) {
    statusElement.textContent = gameOverMessage;
    clearInterval(clockInterval);
    clockInterval = null;
  }

  const checkedKing = inCheck ? getKingPosition(whiteTurn) : null;
  const winningKing = checkmate ? getKingPosition(!whiteTurn) : null;
  const drawKings = gameOverMessage === "Pat - gelijkspel"
    ? [getKingPosition(true), getKingPosition(false)]
    : [];

  for (let row = 0; row < 8; row += 1) {
    for (let column = 0; column < 8; column += 1) {
      const square = document.createElement("button");
      const piece = position[row][column];
      square.type = "button";
      square.className = `square ${(row + column) % 2 === 0 ? "light" : "dark"}`;
      square.dataset.row = String(row);
      square.dataset.column = String(column);
      square.setAttribute("role", "gridcell");
      square.setAttribute("aria-label", `${files[column]}${8 - row}${piece ? `, ${piece}` : ""}`);

      if (selected && selected.row === row && selected.column === column) {
        square.classList.add("selected");
      }

      if (checkedKing && checkedKing.row === row && checkedKing.column === column) {
        square.classList.add(checkmate ? "checkmate-red" : "in-check");
      }

      if (winningKing && winningKing.row === row && winningKing.column === column) {
        square.classList.add("checkmate-green");
      }

      if (drawKings.some((king) => king && king.row === row && king.column === column)) {
        square.classList.add("stalemate-gray");
      }

      if (possibleShots.some((move) => move.row === row && move.column === column)) {
        square.classList.add("possible-shot");
      } else if (possibleMoves.some((move) => move.row === row && move.column === column)) {
        square.classList.add("possible");
      }

      if (
        lastMove &&
        ((lastMove.from.row === row && lastMove.from.column === column) ||
          (lastMove.to.row === row && lastMove.to.column === column))
      ) {
        square.classList.add("last-move");
      }

      if (piece) {
        const hiddenInBlindChess = blindChessMode && (
          blindSetupPhase
            ? isWhite(piece) !== blindSetupOwner
            : isWhite(piece) !== whiteTurn
        );
        const pieceElement = document.createElement("span");
        pieceElement.className = `piece ${hiddenInBlindChess ? "hidden-opponent" : isWhite(piece) ? "white" : "black"}`;
        if (gunPieces.has(gunPieceKey(row, column))) {
          pieceElement.classList.add("gun-equipped");
        }
        pieceElement.textContent = hiddenInBlindChess
          ? "?"
          : isWhite(piece) ? filledWhitePieceGlyphs[piece] : piece;
        if (
          moveToAnimate &&
          moveToAnimate.to.row === row &&
          moveToAnimate.to.column === column
        ) {
          pieceElement.classList.add("moving");
          pieceElement.style.setProperty(
            "--move-x",
            `${(moveToAnimate.from.column - column) * squareSize}px`,
          );
          pieceElement.style.setProperty(
            "--move-y",
            `${(moveToAnimate.from.row - row) * squareSize}px`,
          );
        }
        square.appendChild(pieceElement);
      }

      if (!blindSetupPhase && blindChessMode && blindGuesses.has(`${row}:${column}`)) {
        const guessElement = document.createElement("span");
        guessElement.className = "blind-chess-guess";
        guessElement.textContent = blindGuesses.get(`${row}:${column}`);
        square.appendChild(guessElement);
      }

      if (row === 7) {
        const fileLabel = document.createElement("span");
        fileLabel.className = "coordinate coordinate-file";
        fileLabel.textContent = files[column];
        square.appendChild(fileLabel);
      }

      if (column === 0) {
        const rankLabel = document.createElement("span");
        rankLabel.className = "coordinate coordinate-rank";
        rankLabel.textContent = String(8 - row);
        square.appendChild(rankLabel);
      }

      square.addEventListener("click", handleSquareClick);
      square.addEventListener("contextmenu", handleSquareContextMenu);
      boardElement.appendChild(square);
    }
  }
  animatedMove = null;
  updateEndgameOverlay();
  updateGunControls();
}

function makeGameMove(move) {
  const fromKey = gunPieceKey(move.from.row, move.from.column);
  const toKey = gunPieceKey(move.to.row, move.to.column);
  const movingPieceWasArmed = gunPieces.has(fromKey);
  const capturedPieceWasArmed = gunPieces.has(toKey);
  const movingSide = whiteTurn;
  const movingPiece = position[move.from.row][move.from.column];
  addCapturedPiece(isWhite(movingPiece) ? 0 : 2, position[move.to.row][move.to.column]);
  let promotedPiece = movingPiece;
  if (movingPiece === "♙" && move.to.row === 0) promotedPiece = "♕";
  if (movingPiece === "♟" && move.to.row === 7) promotedPiece = "♛";
  position[move.to.row][move.to.column] = promotedPiece;
  position[move.from.row][move.from.column] = "";
  gunPieces.delete(fromKey);
  gunPieces.delete(toKey);
  if (movingPieceWasArmed || capturedPieceWasArmed) gunPieces.add(toKey);
  lastMove = { from: move.from, to: move.to };
  animatedMove = lastMove;
  selected = null;
  if (twoMoveChessMode) {
    movesThisTurn += 1;
    if (movesThisTurn === 2 || isKingInCheck(!movingSide)) {
      whiteTurn = !movingSide;
      movesThisTurn = 0;
    }
  } else {
    whiteTurn = !movingSide;
  }
  if (gameMode === "blitz" && clockInterval) {
    lastClockTimestamp = Date.now();
    updateClockDisplay();
  }
}

function makeGunShot(move) {
  const shooterKey = gunPieceKey(move.from.row, move.from.column);
  const targetKey = gunPieceKey(move.to.row, move.to.column);
  const target = position[move.to.row][move.to.column];
  if (
    !gunPieces.has(shooterKey) ||
    !position[move.from.row][move.from.column] ||
    isWhite(position[move.from.row][move.from.column]) !== whiteTurn ||
    !target ||
    isWhite(target) === whiteTurn
  ) {
    return false;
  }

  addCapturedPiece(whiteTurn ? 0 : 2, target);
  position[move.to.row][move.to.column] = "";
  gunPieces.delete(targetKey);
  gunPieces.add(shooterKey);
  lastMove = { from: move.from, to: move.to };
  animatedMove = null;
  selected = null;
  gunFireMode = false;
  whiteTurn = !whiteTurn;
  return true;
}

function requestAiMove() {
  if (aiLevel === "none" || whiteTurn || gameOver) return;

  aiThinking = true;
  statusElement.textContent = aiLevel === "hard" ? "Uitdagende bot denkt..." : "Bot denkt...";
  const thinkDelay = gameMode === "blitz"
    ? 3000 + Math.random() * 2000
    : aiThinkDelay;
  aiTimeout = setTimeout(() => {
    aiTimeout = null;
    if (gameOver) {
      aiThinking = false;
      return;
    }

    if (gameMode === "blitz" && clockInterval) {
      updateClock();
      if (gameOver) {
        aiThinking = false;
        render();
        return;
      }
    }

    if (gunChessMode) chooseAiGunTrade();
    const gunShot = gunChessMode ? chooseAiGunShot() : null;
    const move = gunShot || chooseAiMove();

    if (gameMode === "blitz" && clockInterval) {
      updateClock();
      if (gameOver) {
        aiThinking = false;
        render();
        return;
      }
    }

    aiThinking = false;
    if (gunShot) makeGunShot(gunShot);
    else if (move) makeGameMove(move);
    render();
    if (!whiteTurn && !gameOver) requestAiMove();
  }, thinkDelay);
}

function getBlindSetupReserve(owner) {
  const pieces = owner ? ["♙", "♖", "♘", "♗", "♕", "♔"] : ["♟", "♜", "♞", "♝", "♛", "♚"];
  const limits = { 0: 8, 1: 2, 2: 2, 3: 2, 4: 1, 5: 1 };
  const remaining = {};
  pieces.forEach((piece, index) => {
    remaining[piece] = limits[index] - [...blindSetupPieces.values()].filter((placed) => placed === piece).length;
  });
  return pieces.filter((piece) => remaining[piece] > 0);
}

function renderBlindChessPanel() {
  gameElement.classList.toggle("blind-chess-active", blindChessMode);
  blindChessPanelElement.hidden = !blindChessMode;
  blindChessReserveElement.replaceChildren();

  if (blindSetupPhase) {
    blindChessPanelTitleElement.textContent = blindSetupOwner ? "Jouw witte opstelling" : "Jouw zwarte opstelling";
    const reserve = getBlindSetupReserve(blindSetupOwner);
    reserve.forEach((piece) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `blind-chess-piece${blindSetupSelectedPiece === piece ? " selected" : ""}`;
      button.textContent = piece;
      button.addEventListener("click", () => {
        blindSetupSelectedPiece = blindSetupSelectedPiece === piece ? null : piece;
        renderBlindChessPanel();
      });
      blindChessReserveElement.appendChild(button);
    });
    blindChessPanelDetailElement.textContent = `${blindSetupPieces.size} van 16 vakken bezet. Klik een reservestuk en plaats het op een eigen achterste rij.`;
    blindChessActionButton.hidden = false;
    blindChessActionButton.disabled = blindSetupPieces.size !== 16;
    blindChessActionButton.textContent = blindSetupOwner && aiLevel !== "none" ? "Start spel" : "Klaar met opstelling";
    return;
  }

  blindChessPanelTitleElement.textContent = "Verkenning";
  const enemyPieces = whiteTurn ? ["♟", "♜", "♞", "♝", "♛", "♚"] : ["♙", "♖", "♘", "♗", "♕", "♔"];
  enemyPieces.forEach((piece) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `blind-chess-piece${blindGuessSelected === piece ? " selected" : ""}`;
    button.textContent = piece;
    button.addEventListener("click", () => {
      blindGuessSelected = blindGuessSelected === piece ? null : piece;
      renderBlindChessPanel();
    });
    blindChessReserveElement.appendChild(button);
  });
  blindChessPanelDetailElement.textContent = selected
    ? "Kies een stuk uit deze lade om je vermoeden op dit vak te zetten."
    : "Klik eerst een verborgen vijandelijk stuk, kies daarna een vermoeden.";
  blindChessActionButton.hidden = true;
}

function handleBlindSetupSquare(row, column) {
  const allowed = blindSetupOwner ? row >= 6 : row <= 1;
  if (!allowed) {
    blindChessPanelDetailElement.textContent = "Je kunt alleen op je eigen achterste twee rijen plaatsen.";
    return;
  }

  const key = `${row}:${column}`;
  if (blindSetupPieces.has(key)) {
    blindSetupPieces.delete(key);
    position[row][column] = "";
  } else if (blindSetupSelectedPiece) {
    const reserve = getBlindSetupReserve(blindSetupOwner);
    if (reserve.includes(blindSetupSelectedPiece) && blindSetupPieces.size < 16) {
      blindSetupPieces.set(key, blindSetupSelectedPiece);
      position[row][column] = blindSetupSelectedPiece;
    }
  }
  render();
}

function randomBlindSetup(owner) {
  const pieces = owner
    ? ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙", "♖", "♖", "♘", "♘", "♗", "♗", "♕", "♔"]
    : ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟", "♜", "♜", "♞", "♞", "♝", "♝", "♛", "♚"];
  for (let index = pieces.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [pieces[index], pieces[swapIndex]] = [pieces[swapIndex], pieces[index]];
  }
  const setup = new Map();
  let index = 0;
  for (let row = owner ? 6 : 0; row <= (owner ? 7 : 1); row += 1) {
    for (let column = 0; column < 8; column += 1) {
      setup.set(`${row}:${column}`, pieces[index]);
      index += 1;
    }
  }
  return setup;
}

function finishBlindSetup() {
  if (blindSetupPieces.size !== 16) return;

  if (blindSetupOwner) {
    blindWhiteSetup = new Map(blindSetupPieces);
    if (aiLevel !== "none") {
      blindBlackSetup = randomBlindSetup(false);
      position = Array.from({ length: 8 }, () => Array(8).fill(""));
      for (const [key, piece] of blindWhiteSetup) {
        const [row, column] = key.split(":").map(Number);
        position[row][column] = piece;
      }
      for (const [key, piece] of blindBlackSetup) {
        const [row, column] = key.split(":").map(Number);
        position[row][column] = piece;
      }
      blindSetupPhase = false;
      blindSetupComplete = true;
      blindSetupOwner = true;
      selected = null;
      blindSetupPieces.clear();
      blindSetupSelectedPiece = null;
    } else {
      position = Array.from({ length: 8 }, () => Array(8).fill(""));
      for (const [key, piece] of blindWhiteSetup) {
        const [row, column] = key.split(":").map(Number);
        position[row][column] = piece;
      }
      blindSetupOwner = false;
      blindSetupComplete = false;
      whiteTurn = false;
      blindSetupPieces = new Map();
      blindSetupSelectedPiece = null;
      blindChessPanelDetailElement.textContent = "Geef het bord aan de zwarte speler.";
      render();
    }
  } else {
    blindBlackSetup = new Map(blindSetupPieces);
    position = Array.from({ length: 8 }, () => Array(8).fill(""));
    for (const [key, piece] of blindWhiteSetup) {
      const [row, column] = key.split(":").map(Number);
      position[row][column] = piece;
    }
    for (const [key, piece] of blindBlackSetup) {
      const [row, column] = key.split(":").map(Number);
      position[row][column] = piece;
    }
    blindSetupPhase = false;
    blindSetupComplete = true;
    blindSetupOwner = true;
  }
  selected = null;
  whiteTurn = true;
  blindSetupSelectedPiece = null;
  render();
}

blindChessActionButton.addEventListener("click", finishBlindSetup);

function handleSquareClick(event) {
  if (gameOver || aiThinking || (aiLevel !== "none" && !whiteTurn)) return;
  if (gameMode === "blitz" && clockInterval) {
    updateClock();
    if (gameOver) return;
  }

  const square = event.currentTarget;
  const row = Number(square.dataset.row);
  const column = Number(square.dataset.column);
  const piece = position[row][column];
  let moveMade = false;

  if (blindSetupPhase) {
    handleBlindSetupSquare(row, column);
    return;
  }

  if (!blindSetupPhase && blindChessMode && blindGuessSelected && piece && isWhite(piece) !== whiteTurn) {
    blindGuesses.set(`${row}:${column}`, blindGuessSelected);
    blindGuessSelected = null;
    render();
    return;
  }

  if (gunTradeStage === "equip") {
    finishGunTrade(row, column);
    return;
  }

  if (gunFireMode && selected) {
    const shot = getLegalGunShots(selected.row, selected.column).find(
      (target) => target.row === row && target.column === column,
    );
    if (shot) {
      moveMade = makeGunShot({
        from: { row: selected.row, column: selected.column },
        to: shot,
      });
    } else if (piece && isWhite(piece) === whiteTurn) {
      selected = { row, column };
      gunFireMode = false;
    } else {
      selected = null;
      gunFireMode = false;
    }
  } else if (!selected) {
    if (piece && isWhite(piece) === whiteTurn) {
      selected = { row, column };
    }
  } else {
    if (selected.row === row && selected.column === column) {
      selected = null;
    } else if (piece && isWhite(piece) === isWhite(position[selected.row][selected.column])) {
      if (isWhite(piece) === whiteTurn) {
        selected = { row, column };
      }
    } else {
      const canMove = getLegalMoves(selected.row, selected.column).some(
        (move) => move.row === row && move.column === column,
      );

      if (canMove) {
        makeGameMove({
          from: { row: selected.row, column: selected.column },
          to: { row, column },
        });
        moveMade = true;
      }
    }
  }

  render();
  if (moveMade && aiLevel !== "none" && !whiteTurn && !gameOver) {
    requestAiMove();
  }
}

function handleSquareContextMenu(event) {
  if (!gunChessMode) return;
  event.preventDefault();
  if (
    gameOver ||
    aiThinking ||
    gunTradeStage === "equip" ||
    (aiLevel !== "none" && !whiteTurn)
  ) {
    return;
  }

  const row = Number(event.currentTarget.dataset.row);
  const column = Number(event.currentTarget.dataset.column);
  const piece = position[row][column];
  if (selected && gunPieces.has(gunPieceKey(selected.row, selected.column))) {
    const shot = getLegalGunShots(selected.row, selected.column).find(
      (target) => target.row === row && target.column === column,
    );
    if (shot && makeGunShot({
      from: { row: selected.row, column: selected.column },
      to: shot,
    })) {
      render();
      if (aiLevel !== "none" && !whiteTurn && !gameOver) requestAiMove();
      return;
    }
  }

  if (
    piece &&
    isWhite(piece) === whiteTurn &&
    gunPieces.has(gunPieceKey(row, column))
  ) {
    selected = { row, column };
    gunFireMode = true;
    render();
  }
}

gunTradeButton.addEventListener("click", openGunTrade);
gunFireButton.addEventListener("click", () => {
  gunFireMode = !gunFireMode;
  render();
});
gunCancelButton.addEventListener("click", cancelGunTrade);
gunTradeCancelButton.addEventListener("click", cancelGunTrade);
gunTradeContinueButton.addEventListener("click", () => {
  if (gunTradeContinueButton.disabled) return;
  gunTradeStage = "equip";
  gunTradeOverlayElement.hidden = true;
  selected = null;
  gunChessHintElement.textContent = "Kies een eigen stuk zonder pistool, inclusief koning of dame.";
  render();
});

function closeModePanel() {
  modePanel.hidden = true;
  modeButton.setAttribute("aria-expanded", "false");
}

function updateMenuBombTimes() {
  const selectedTime = `${blitzMinutes}:00`;
  whiteBombTimeElement.textContent = selectedTime;
  blackBombTimeElement.textContent = selectedTime;
}

function updateOpponentLabels() {
  const aiRatings = {
    easy: 800,
    medium: 1200,
    hard: 1800,
  };
  const rating = aiLevel === "none" ? "—" : aiRatings[aiLevel];

  localOpponentLabel.textContent = threePlayerMode ? "3 spelers" : "2 spelers";
  if (threePlayerMode) {
    opponentNameElement.textContent = getThreePlayerName(2);
    opponentAvatarElement.textContent = aiLevel === "none" ? "3" : aiLevel === "hard" ? "U" : "B2";
    thirdPlayerNameElement.textContent = getThreePlayerName(1);
    thirdPlayerAvatarElement.textContent = aiLevel === "none" ? "2" : aiLevel === "hard" ? "U" : "B1";
    opponentRatingElement.textContent = rating;
    thirdPlayerRatingElement.textContent = rating;
    thirdPlayerSummaryElement.hidden = false;
  } else {
    opponentNameElement.textContent = aiLevel === "none" ? "Speler 2" : aiLevel === "hard" ? "Uitdagende bot" : "Bot";
    opponentAvatarElement.textContent = aiLevel === "none" ? "2" : aiLevel === "hard" ? "U" : "B";
    opponentRatingElement.textContent = rating;
    thirdPlayerSummaryElement.hidden = true;
  }
}

modeButton.addEventListener("click", () => {
  modePanel.hidden = !modePanel.hidden;
  modeButton.setAttribute("aria-expanded", String(!modePanel.hidden));
  blitzTimes.hidden = gameMode !== "blitz";
});

classicModeButton.addEventListener("click", () => {
  gameMode = "classic";
  threePlayerMode = false;
  kingOfTheHillMode = false;
  threeDimensionalMode = false;
  twoMoveChessMode = false;
  gunChessMode = false;
  menuElement.classList.remove("blitz-selected");
  modeSummary.textContent = "CLASSIC";
  classicModeButton.setAttribute("aria-pressed", "true");
  threeDimensionalModeButton.setAttribute("aria-pressed", "false");
  twoMoveChessModeButton.setAttribute("aria-pressed", "false");
  gunChessModeButton.setAttribute("aria-pressed", "false");
  blitzModeButton.setAttribute("aria-pressed", "false");
  threePlayerModeButton.setAttribute("aria-pressed", "false");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
  blitzTimes.hidden = true;
  updateOpponentLabels();
  closeModePanel();
});

twoMoveChessModeButton.addEventListener("click", () => {
  gameMode = "classic";
  threePlayerMode = false;
  kingOfTheHillMode = false;
  threeDimensionalMode = false;
  twoMoveChessMode = true;
  gunChessMode = false;
  menuElement.classList.remove("blitz-selected");
  modeSummary.textContent = "2 MOVE CHESS";
  classicModeButton.setAttribute("aria-pressed", "false");
  threeDimensionalModeButton.setAttribute("aria-pressed", "false");
  twoMoveChessModeButton.setAttribute("aria-pressed", "true");
  gunChessModeButton.setAttribute("aria-pressed", "false");
  blitzModeButton.setAttribute("aria-pressed", "false");
  threePlayerModeButton.setAttribute("aria-pressed", "false");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
  blitzTimes.hidden = true;
  updateOpponentLabels();
  closeModePanel();
});

gunChessModeButton.addEventListener("click", () => {
  gameMode = "classic";
  threePlayerMode = false;
  kingOfTheHillMode = false;
  threeDimensionalMode = false;
  twoMoveChessMode = false;
  gunChessMode = true;
  menuElement.classList.remove("blitz-selected");
  modeSummary.textContent = "GUN CHESS";
  classicModeButton.setAttribute("aria-pressed", "false");
  threeDimensionalModeButton.setAttribute("aria-pressed", "false");
  twoMoveChessModeButton.setAttribute("aria-pressed", "false");
  gunChessModeButton.setAttribute("aria-pressed", "true");
  blitzModeButton.setAttribute("aria-pressed", "false");
  threePlayerModeButton.setAttribute("aria-pressed", "false");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
  blitzTimes.hidden = true;
  updateOpponentLabels();
  closeModePanel();
});

threeDimensionalModeButton.addEventListener("click", () => {
  gameMode = "classic";
  threePlayerMode = false;
  kingOfTheHillMode = false;
  threeDimensionalMode = true;
  twoMoveChessMode = false;
  gunChessMode = false;
  menuElement.classList.remove("blitz-selected");
  modeSummary.textContent = "3D CLASSIC";
  classicModeButton.setAttribute("aria-pressed", "false");
  threeDimensionalModeButton.setAttribute("aria-pressed", "true");
  twoMoveChessModeButton.setAttribute("aria-pressed", "false");
  gunChessModeButton.setAttribute("aria-pressed", "false");
  blitzModeButton.setAttribute("aria-pressed", "false");
  threePlayerModeButton.setAttribute("aria-pressed", "false");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
  blitzTimes.hidden = true;
  updateOpponentLabels();
  closeModePanel();
});

blitzModeButton.addEventListener("click", () => {
  gameMode = "blitz";
  threePlayerMode = false;
  kingOfTheHillMode = false;
  threeDimensionalMode = false;
  twoMoveChessMode = false;
  gunChessMode = false;
  menuElement.classList.add("blitz-selected");
  modeSummary.textContent = `BLITZ · ${blitzMinutes} MIN`;
  updateMenuBombTimes();
  classicModeButton.setAttribute("aria-pressed", "false");
  threeDimensionalModeButton.setAttribute("aria-pressed", "false");
  twoMoveChessModeButton.setAttribute("aria-pressed", "false");
  gunChessModeButton.setAttribute("aria-pressed", "false");
  blitzModeButton.setAttribute("aria-pressed", "true");
  threePlayerModeButton.setAttribute("aria-pressed", "false");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
  updateOpponentLabels();
  blitzTimes.hidden = false;
  document.querySelectorAll(".time-option").forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.minutes) === blitzMinutes));
  });
});

threePlayerModeButton.addEventListener("click", () => {
  threePlayerMode = true;
  kingOfTheHillMode = false;
  threeDimensionalMode = false;
  twoMoveChessMode = false;
  gunChessMode = false;
  gameMode = "classic";
  menuElement.classList.remove("blitz-selected");
  modeSummary.textContent = "3 PLAYER";
  classicModeButton.setAttribute("aria-pressed", "false");
  threeDimensionalModeButton.setAttribute("aria-pressed", "false");
  twoMoveChessModeButton.setAttribute("aria-pressed", "false");
  gunChessModeButton.setAttribute("aria-pressed", "false");
  blitzModeButton.setAttribute("aria-pressed", "false");
  threePlayerModeButton.setAttribute("aria-pressed", "true");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
  blitzTimes.hidden = true;
  updateOpponentLabels();
});

[
  classicModeButton,
  threeDimensionalModeButton,
  twoMoveChessModeButton,
  gunChessModeButton,
  blitzModeButton,
  threePlayerModeButton,
  kingOfTheHillModeButton,
].forEach((button) => {
  button.addEventListener("click", () => {
    blindChessMode = false;
  });
});

blindChessModeButton.addEventListener("click", () => {
  gameMode = "classic";
  threePlayerMode = false;
  kingOfTheHillMode = false;
  threeDimensionalMode = false;
  twoMoveChessMode = false;
  gunChessMode = false;
  blindChessMode = true;
  menuElement.classList.remove("blitz-selected");
  modeSummary.textContent = "BLIND CHESS";
  classicModeButton.setAttribute("aria-pressed", "false");
  threeDimensionalModeButton.setAttribute("aria-pressed", "false");
  twoMoveChessModeButton.setAttribute("aria-pressed", "false");
  gunChessModeButton.setAttribute("aria-pressed", "false");
  blindChessModeButton.setAttribute("aria-pressed", "true");
  blitzModeButton.setAttribute("aria-pressed", "false");
  threePlayerModeButton.setAttribute("aria-pressed", "false");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
  blitzTimes.hidden = true;
  updateOpponentLabels();
  closeModePanel();
});

kingOfTheHillModeButton.addEventListener("click", () => {
  threePlayerMode = true;
  kingOfTheHillMode = true;
  threeDimensionalMode = false;
  twoMoveChessMode = false;
  gunChessMode = false;
  gameMode = "classic";
  menuElement.classList.remove("blitz-selected");
  modeSummary.textContent = "KING OF THE HILL";
  classicModeButton.setAttribute("aria-pressed", "false");
  threeDimensionalModeButton.setAttribute("aria-pressed", "false");
  twoMoveChessModeButton.setAttribute("aria-pressed", "false");
  gunChessModeButton.setAttribute("aria-pressed", "false");
  blitzModeButton.setAttribute("aria-pressed", "false");
  threePlayerModeButton.setAttribute("aria-pressed", "false");
  kingOfTheHillModeButton.setAttribute("aria-pressed", "true");
  blitzTimes.hidden = true;
  updateOpponentLabels();
});

document.querySelectorAll(".time-option").forEach((button) => {
  button.addEventListener("click", () => {
    blitzMinutes = Number(button.dataset.minutes);
    gameMode = "blitz";
    threePlayerMode = false;
    kingOfTheHillMode = false;
    threeDimensionalMode = false;
    twoMoveChessMode = false;
    gunChessMode = false;
    menuElement.classList.add("blitz-selected");
    modeSummary.textContent = `BLITZ · ${blitzMinutes} MIN`;
    updateMenuBombTimes();
    classicModeButton.setAttribute("aria-pressed", "false");
    threeDimensionalModeButton.setAttribute("aria-pressed", "false");
    twoMoveChessModeButton.setAttribute("aria-pressed", "false");
    gunChessModeButton.setAttribute("aria-pressed", "false");
    blitzModeButton.setAttribute("aria-pressed", "true");
    threePlayerModeButton.setAttribute("aria-pressed", "false");
    kingOfTheHillModeButton.setAttribute("aria-pressed", "false");
    updateOpponentLabels();
    document.querySelectorAll(".time-option").forEach((timeOption) => {
      timeOption.setAttribute(
        "aria-pressed",
        String(Number(timeOption.dataset.minutes) === blitzMinutes),
      );
    });
    closeModePanel();
  });
});

document.querySelectorAll(".opponent-option").forEach((button) => {
  button.addEventListener("click", () => {
    aiLevel = button.dataset.aiLevel;
    document.querySelectorAll(".opponent-option").forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    updateOpponentLabels();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !gunTradeOverlayElement.hidden) {
    cancelGunTrade();
    return;
  }
  if (event.key === "Escape" && gunTradeStage === "equip") {
    cancelGunTrade();
    return;
  }
  if (event.key === "Escape" && !modePanel.hidden) {
    closeModePanel();
    modeButton.focus();
  }
});

function startNewGame() {
  clearTimeout(aiTimeout);
  aiTimeout = null;
  clearInterval(clockInterval);
  clockInterval = null;
  aiThinking = false;
  gunPieces.clear();
  gunFireMode = false;
  gunTradeStage = null;
  gunTradeSelectedIndices = new Set();
  gunTradeOwner = null;
  gunTradeOverlayElement.hidden = true;
  gameOver = false;
  gameOverMessage = "";
  selected = null;
  lastMove = null;
  animatedMove = null;
  whiteTurn = true;
  movesThisTurn = 0;
  position = blindChessMode
    ? Array.from({ length: 8 }, () => Array(8).fill(""))
    : initialPosition.map((row) => [...row]);
  blindSetupPhase = blindChessMode;
  blindSetupOwner = true;
  blindSetupSelectedPiece = null;
  blindSetupPieces = new Map();
  blindSetupComplete = false;
  blindWhiteSetup = new Map();
  blindBlackSetup = new Map();
  blindGuesses = new Map();
  blindGuessSelected = null;
  capturedPieces = [[], [], []];
  updateCapturedPieces();
  whiteClockElement.classList.remove("active", "expired");
  blackClockElement.classList.remove("active", "expired");

  if (threePlayerMode) {
    initializeThreePlayerGame();
  } else if (blindChessMode) {
    whiteClockElement.hidden = true;
    blackClockElement.hidden = true;
  } else {
    whiteClockElement.hidden = gameMode !== "blitz";
    blackClockElement.hidden = gameMode !== "blitz";
    if (gameMode === "blitz") startBlitzClock();
  }
  menuElement.hidden = true;
  gameHeaderElement.hidden = false;
  gameElement.hidden = false;
  endgameOverlayElement.hidden = true;
  render();
}

playButton.addEventListener("click", startNewGame);
rematchButton.addEventListener("click", startNewGame);
function returnToMainMenu() {
  clearTimeout(aiTimeout);
  aiTimeout = null;
  clearInterval(clockInterval);
  clockInterval = null;
  aiThinking = false;
  gunTradeOverlayElement.hidden = true;
  gunTradeStage = null;
  gunTradeOwner = null;
  gunTradeSelectedIndices = new Set();
  gunFireMode = false;
  endgameOverlayElement.hidden = true;
  gameElement.hidden = true;
  gameHeaderElement.hidden = true;
  menuElement.hidden = false;
  playButton.focus();
}

mainMenuButton.addEventListener("click", returnToMainMenu);
inGameMenuButton.addEventListener("click", returnToMainMenu);

render();
