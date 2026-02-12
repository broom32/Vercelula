import { useState } from "react"

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div style={styles.card}>
      <h2>Contador interactivo</h2>
      <p style={styles.number}>{count}</p>

      <div>
        <button onClick={() => setCount(count + 1)}>➕</button>
        <button onClick={() => setCount(count - 1)}>➖</button>
        <button onClick={() => setCount(0)}>🔄 Reset</button>
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: "30px",
    borderRadius: "10px",
    color: "white",
    textAlign: "center"
  },
  number: {
    fontSize: "40px",
    margin: "20px"
  }
}

export default Counter
