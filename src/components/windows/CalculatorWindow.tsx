import { useEffect, useState } from 'react'

type Op = '+' | '-' | '×' | '÷'

// Declared outside the parent so React keeps one stable component identity.
function Btn({
  label, onClick, kind,
}: { label: string; onClick: () => void; kind?: 'op' | 'eq' | 'clr' }) {
  return (
    <button className="calc-btn" data-kind={kind ?? 'num'} onClick={onClick}>
      {label}
    </button>
  )
}

export default function CalculatorWindow() {
  const [display, setDisplay] = useState('0')
  const [acc, setAcc] = useState<number | null>(null)
  const [pending, setPending] = useState<Op | null>(null)
  const [overwrite, setOverwrite] = useState(true)

  function inputDigit(d: string) {
    setDisplay((cur) => {
      if (overwrite) {
        setOverwrite(false)
        return d === '.' ? '0.' : d
      }
      if (d === '.' && cur.includes('.')) return cur
      if (cur.length >= 12) return cur
      return cur === '0' && d !== '.' ? d : cur + d
    })
  }

  function applyOp(a: number, b: number, op: Op): number {
    switch (op) {
      case '+': return a + b
      case '-': return a - b
      case '×': return a * b
      case '÷': return b === 0 ? NaN : a / b
    }
  }

  function fmt(n: number): string {
    if (!isFinite(n) || isNaN(n)) return 'Error'
    const s = String(n)
    if (s.length <= 12) return s
    return n.toPrecision(8).replace(/\.?0+(e|$)/, '$1')
  }

  function pressOp(op: Op) {
    const cur = parseFloat(display)
    if (acc === null) {
      setAcc(cur)
    } else if (pending && !overwrite) {
      const res = applyOp(acc, cur, pending)
      setAcc(res)
      setDisplay(fmt(res))
    }
    setPending(op)
    setOverwrite(true)
  }

  function pressEq() {
    const cur = parseFloat(display)
    if (pending !== null && acc !== null) {
      const res = applyOp(acc, cur, pending)
      setDisplay(fmt(res))
      setAcc(null)
      setPending(null)
      setOverwrite(true)
    }
  }

  function clearAll() {
    setDisplay('0')
    setAcc(null)
    setPending(null)
    setOverwrite(true)
  }

  function negate() {
    setDisplay((cur) => (cur.startsWith('-') ? cur.slice(1) : cur === '0' ? cur : '-' + cur))
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const k = e.key
      if (/^[0-9]$/.test(k)) inputDigit(k)
      else if (k === '.') inputDigit('.')
      else if (k === '+') pressOp('+')
      else if (k === '-') pressOp('-')
      else if (k === '*') pressOp('×')
      else if (k === '/') { e.preventDefault(); pressOp('÷') }
      else if (k === 'Enter' || k === '=') pressEq()
      else if (k === 'Escape' || k === 'c' || k === 'C') clearAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acc, pending, display, overwrite])

  return (
    <div className="calc">
      <div className="calc-display">{display}</div>
      <div className="calc-grid">
        <Btn label="C" onClick={clearAll} kind="clr" />
        <Btn label="±" onClick={negate} kind="op" />
        <Btn label="÷" onClick={() => pressOp('÷')} kind="op" />
        <Btn label="×" onClick={() => pressOp('×')} kind="op" />

        <Btn label="7" onClick={() => inputDigit('7')} />
        <Btn label="8" onClick={() => inputDigit('8')} />
        <Btn label="9" onClick={() => inputDigit('9')} />
        <Btn label="−" onClick={() => pressOp('-')} kind="op" />

        <Btn label="4" onClick={() => inputDigit('4')} />
        <Btn label="5" onClick={() => inputDigit('5')} />
        <Btn label="6" onClick={() => inputDigit('6')} />
        <Btn label="+" onClick={() => pressOp('+')} kind="op" />

        <Btn label="1" onClick={() => inputDigit('1')} />
        <Btn label="2" onClick={() => inputDigit('2')} />
        <Btn label="3" onClick={() => inputDigit('3')} />
        <button className="calc-btn calc-eq" data-kind="eq" onClick={pressEq}>=</button>

        <button className="calc-btn calc-zero" onClick={() => inputDigit('0')}>0</button>
        <Btn label="." onClick={() => inputDigit('.')} />
      </div>
    </div>
  )
}
