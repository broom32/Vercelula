import Counter from "./components/Counter"

function App() {
  return (
    <div style={styles.container}>
      <h1>Proyecto Vercel React 🚀</h1>
      <Counter />
    </div>
  )
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#121212"
  }
}

export default App
