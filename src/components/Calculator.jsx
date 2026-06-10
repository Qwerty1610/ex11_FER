import { useState } from 'react'

function Calculator() {
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const [operator, setOperator] = useState('+')
  const [result, setResult] = useState('')

  const compute = () => {
    const a = parseFloat(first)
    const b = parseFloat(second)

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Invalid input')
      return
    }

    let value
    switch (operator) {
      case '+':
        value = a + b
        break
      case '-':
        value = a - b
        break
      case '*':
        value = a * b
        break
      case '/':
        value = b === 0 ? 'Cannot divide by 0' : a / b
        break
      default:
        value = ''
    }
    setResult(value)
  }

  return (
    <div className="exercise">
      <h2>2. Calculator</h2>
      <table className="calculator">
        <tbody>
          <tr>
            <td>First:</td>
            <td>
              <input
                type="number"
                value={first}
                onChange={(e) => setFirst(e.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>Second:</td>
            <td>
              <input
                type="number"
                value={second}
                onChange={(e) => setSecond(e.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>Operator</td>
            <td>
              <select
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
              >
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="*">*</option>
                <option value="/">/</option>
              </select>
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button type="button" onClick={compute}>
                Compute
              </button>
            </td>
          </tr>
          <tr>
            <td>Result:</td>
            <td>
              <input type="text" value={result} readOnly />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Calculator
