import { useState, useEffect, useCallback, useRef } from "react"
import Header from "../components/Header"
import styles from "../styles/Minesweeper.module.css"

type CellState = {
  mine: boolean
  revealed: boolean
  flagged: boolean
  adjacentMines: number
}

type Difficulty = {
  label: string
  cols: number
  rows: number
  mines: number
}

type GameStatus = "playing" | "won" | "lost"

const DIFFICULTIES: Difficulty[] = [
  { label: "Easy", cols: 9, rows: 9, mines: 10 },
  { label: "Medium", cols: 16, rows: 16, mines: 40 },
  { label: "Hard", cols: 30, rows: 16, mines: 99 },
]

function createBoard(cols: number, rows: number): CellState[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      mine: false,
      revealed: false,
      flagged: false,
      adjacentMines: 0,
    }))
  )
}

function placeMines(
  board: CellState[][],
  mines: number,
  excludeRow: number,
  excludeCol: number
): void {
  const rows = board.length
  const cols = board[0].length
  let placed = 0
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows)
    const c = Math.floor(Math.random() * cols)
    if (!board[r][c].mine && !(r === excludeRow && c === excludeCol)) {
      board[r][c].mine = true
      placed++
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].mine) continue
      let count = 0
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr
          const nc = c + dc
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc].mine) {
            count++
          }
        }
      }
      board[r][c].adjacentMines = count
    }
  }
}

function revealCell(board: CellState[][], row: number, col: number): void {
  const rows = board.length
  const cols = board[0].length
  if (row < 0 || row >= rows || col < 0 || col >= cols) return
  const cell = board[row][col]
  if (cell.revealed || cell.flagged) return
  cell.revealed = true
  if (cell.adjacentMines === 0 && !cell.mine) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue
        revealCell(board, row + dr, col + dc)
      }
    }
  }
}

function checkWin(board: CellState[][]): boolean {
  for (const row of board) {
    for (const cell of row) {
      if (!cell.mine && !cell.revealed) return false
    }
  }
  return true
}

function cloneBoard(board: CellState[][]): CellState[][] {
  return board.map(row => row.map(cell => ({ ...cell })))
}

function Minesweeper() {
  const [difficultyIndex, setDifficultyIndex] = useState(0)
  const [board, setBoard] = useState<CellState[][]>(() =>
    createBoard(DIFFICULTIES[0].cols, DIFFICULTIES[0].rows)
  )
  const [status, setStatus] = useState<GameStatus>("playing")
  const [firstClick, setFirstClick] = useState(true)
  const [timer, setTimer] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const difficulty = DIFFICULTIES[difficultyIndex]

  const flagCount = board.reduce(
    (sum, row) => sum + row.reduce((s, c) => s + (c.flagged ? 1 : 0), 0),
    0
  )

  const resetGame = useCallback(
    (idx?: number) => {
      const di = idx ?? difficultyIndex
      const d = DIFFICULTIES[di]
      setBoard(createBoard(d.cols, d.rows))
      setStatus("playing")
      setFirstClick(true)
      setTimer(0)
      if (timerRef.current) clearInterval(timerRef.current)
      timerRef.current = null
    },
    [difficultyIndex]
  )

  const startTimer = useCallback(() => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      setTimer(t => t + 1)
    }, 1000)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (status !== "playing" && timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [status])

  const handleClick = (row: number, col: number) => {
    if (status !== "playing") return
    const cell = board[row][col]
    if (cell.revealed || cell.flagged) return

    const newBoard = cloneBoard(board)

    if (firstClick) {
      placeMines(newBoard, difficulty.mines, row, col)
      setFirstClick(false)
      startTimer()
    }

    revealCell(newBoard, row, col)

    if (newBoard[row][col].mine) {
      for (const r of newBoard) {
        for (const c of r) {
          if (c.mine) c.revealed = true
        }
      }
      setStatus("lost")
    } else if (checkWin(newBoard)) {
      setStatus("won")
    }

    setBoard(newBoard)
  }

  const handleRightClick = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault()
    if (status !== "playing") return
    const cell = board[row][col]
    if (cell.revealed) return

    const newBoard = cloneBoard(board)
    newBoard[row][col].flagged = !newBoard[row][col].flagged
    setBoard(newBoard)
  }

  const selectDifficulty = (idx: number) => {
    setDifficultyIndex(idx)
    resetGame(idx)
  }

  const getCellClass = (cell: CellState): string => {
    if (cell.flagged && !cell.revealed) return styles.cellFlag
    if (!cell.revealed) return styles.cellHidden
    if (cell.mine) return styles.cellMine
    return styles.cellRevealed
  }

  const getCellContent = (cell: CellState): string => {
    if (cell.flagged && !cell.revealed) return "\u{1F6A9}"
    if (!cell.revealed) return ""
    if (cell.mine) return "\u{1F4A3}"
    if (cell.adjacentMines === 0) return ""
    return String(cell.adjacentMines)
  }

  const getCountClass = (cell: CellState): string => {
    if (!cell.revealed || cell.mine || cell.adjacentMines === 0) return ""
    const countStyles: Record<number, string> = {
      1: styles.count1,
      2: styles.count2,
      3: styles.count3,
      4: styles.count4,
      5: styles.count5,
      6: styles.count6,
      7: styles.count7,
      8: styles.count8,
    }
    return countStyles[cell.adjacentMines] || ""
  }

  const statusEmoji = status === "won" ? "\u{1F389}" : status === "lost" ? "\u{1F635}" : "\u{1F642}"

  return (
    <>
      <Header currentPage="Projects" />
      <main className={styles.page}>
        <h2 className={styles.heading}>Minesweeper</h2>
        <p className={styles.lead}>
          Classic minesweeper game. Left click to reveal, right click to flag.
        </p>

        <div className={styles.controls}>
          {DIFFICULTIES.map((d, i) => (
            <button
              key={d.label}
              className={
                i === difficultyIndex
                  ? styles.difficultyBtnActive
                  : styles.difficultyBtn
              }
              onClick={() => selectDifficulty(i)}
            >
              {d.label} ({d.cols}x{d.rows})
            </button>
          ))}
        </div>

        <div className={styles.statusBar}>
          <span className={styles.mineCount}>
            {"\u{1F4A3}"} {difficulty.mines - flagCount}
          </span>
          <button className={styles.resetBtn} onClick={() => resetGame()}>
            {statusEmoji}
          </button>
          <span className={styles.timer}>
            {"\u{23F1}"} {timer}
          </span>
        </div>

        <div
          className={styles.board}
          style={{
            gridTemplateColumns: `repeat(${difficulty.cols}, 1fr)`,
          }}
          onContextMenu={e => e.preventDefault()}
        >
          {board.map((row, ri) =>
            row.map((cell, ci) => (
              <button
                key={`${ri}-${ci}`}
                className={`${getCellClass(cell)} ${getCountClass(cell)}`}
                onClick={() => handleClick(ri, ci)}
                onContextMenu={e => handleRightClick(e, ri, ci)}
              >
                {getCellContent(cell)}
              </button>
            ))
          )}
        </div>

        {status === "won" && (
          <p className={styles.messageWin}>Congratulations! You win!</p>
        )}
        {status === "lost" && (
          <p className={styles.messageLose}>Game Over!</p>
        )}
      </main>
    </>
  )
}

export default Minesweeper
