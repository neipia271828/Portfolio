import { useState, useEffect, useRef, useCallback } from "react"
import styles from "../styles/RamanujanPi.module.css"

function factorial(n: number): bigint {
  let result = 1n
  for (let i = 2n; i <= BigInt(n); i++) {
    result *= i
  }
  return result
}

function ramanujanTerm(k: number): number {
  const num = Number(factorial(4 * k)) * (1103 + 26390 * k)
  const den = Number(factorial(k) ** 4n) * 396 ** (4 * k)
  return num / den
}

const COEFFICIENT = (2 * Math.sqrt(2)) / 9801
const REAL_PI = Math.PI
const MAX_TERMS = 8

function computeTerms(upTo: number) {
  const result: { k: number; piApprox: number }[] = []
  let sum = 0
  for (let k = 0; k <= upTo; k++) {
    sum += ramanujanTerm(k)
    result.push({ k, piApprox: 1 / (COEFFICIENT * sum) })
  }
  return result
}

function RamanujanPi() {
  const [terms, setTerms] = useState<{ k: number; piApprox: number }[]>([])
  const [step, setStep] = useState(-1)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const start = useCallback(() => {
    setTerms([])
    setStep(0)
  }, [])

  useEffect(() => {
    if (step < 0) return
    const timer = setTimeout(() => {
      setTerms(computeTerms(step))
      if (step < MAX_TERMS - 1) setStep((s) => s + 1)
      else setStep(-1)
    }, 700)
    return () => clearTimeout(timer)
  }, [step])

  // Draw log-scale error chart
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)
    const W = rect.width
    const H = rect.height

    ctx.clearRect(0, 0, W, H)

    const pad = { left: 58, right: 16, top: 16, bottom: 32 }
    const plotW = W - pad.left - pad.right
    const plotH = H - pad.top - pad.bottom

    // Fixed Y range: log10(error) from 0 to -16
    const logMax = 0   // 10^0 = 1
    const logMin = -16 // 10^-16
    const toX = (k: number) => pad.left + (k / (MAX_TERMS - 1)) * plotW
    const toY = (logVal: number) =>
      pad.top + ((logMax - logVal) / (logMax - logMin)) * plotH

    // Horizontal grid lines for each power of 10
    ctx.font = "10px monospace"
    ctx.textAlign = "right"
    for (let exp = 0; exp >= logMin; exp -= 2) {
      const y = toY(exp)
      ctx.strokeStyle = "rgba(123, 132, 167, 0.15)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(pad.left, y)
      ctx.lineTo(pad.left + plotW, y)
      ctx.stroke()

      ctx.fillStyle = "rgba(203, 213, 225, 0.5)"
      ctx.fillText(`10^${exp}`, pad.left - 6, y + 4)
    }

    // Y-axis label
    ctx.save()
    ctx.translate(12, pad.top + plotH / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.fillStyle = "rgba(203, 213, 225, 0.4)"
    ctx.font = "11px sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("|error|", 0, 0)
    ctx.restore()

    // X labels
    ctx.fillStyle = "rgba(203, 213, 225, 0.5)"
    ctx.font = "10px monospace"
    ctx.textAlign = "center"
    for (let k = 0; k < MAX_TERMS; k++) {
      ctx.fillText(`k=${k}`, toX(k), H - 8)
    }

    if (terms.length === 0) return

    // Compute log10 errors (clamp to -16 for zero error)
    const points = terms.map((t) => {
      const err = Math.abs(t.piApprox - REAL_PI)
      const logErr = err > 0 ? Math.log10(err) : logMin
      return { k: t.k, logErr: Math.max(logErr, logMin) }
    })

    // Gradient fill under the line
    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH)
    grad.addColorStop(0, "rgba(78, 205, 196, 0.25)")
    grad.addColorStop(1, "rgba(78, 205, 196, 0.02)")
    ctx.beginPath()
    ctx.moveTo(toX(points[0].k), toY(logMax))
    points.forEach((p) => ctx.lineTo(toX(p.k), toY(p.logErr)))
    ctx.lineTo(toX(points[points.length - 1].k), toY(logMax))
    ctx.closePath()
    ctx.fillStyle = grad
    ctx.fill()

    // Line
    ctx.strokeStyle = "rgba(78, 205, 196, 0.9)"
    ctx.lineWidth = 2
    ctx.beginPath()
    points.forEach((p, i) => {
      const x = toX(p.k)
      const y = toY(p.logErr)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()

    // Dots with value labels
    points.forEach((p) => {
      const x = toX(p.k)
      const y = toY(p.logErr)

      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fillStyle = "rgba(78, 205, 196, 1)"
      ctx.fill()

      // Show exponent near dot
      ctx.fillStyle = "rgba(78, 205, 196, 0.7)"
      ctx.font = "9px monospace"
      ctx.textAlign = "center"
      ctx.fillText(`${p.logErr.toFixed(1)}`, x, y - 10)
    })
  }, [terms])

  const last = terms.length > 0 ? terms[terms.length - 1] : null

  return (
    <div className={styles.container}>
      <div className={styles.chartWrapper}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>

      <div className={styles.bottom}>
        <div className={styles.info}>
          {last ? (
            <>
              <span className={styles.value}>{last.piApprox.toFixed(14)}</span>
              <span className={styles.error}>
                error: {Math.abs(last.piApprox - REAL_PI).toExponential(2)}
              </span>
            </>
          ) : (
            <span className={styles.value}>{"\u03C0"} = ?</span>
          )}
        </div>
        <button className={styles.btn} onClick={start} disabled={step >= 0}>
          {step >= 0 ? `k = ${step}` : last ? "Reset" : "Start"}
        </button>
      </div>
    </div>
  )
}

export default RamanujanPi
