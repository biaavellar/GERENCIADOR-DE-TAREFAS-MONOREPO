import { useState, useEffect } from "react"

function App() {

  const [tarefas, setTarefas] = useState([])
  const [novaTarefa, setNovaTarefa] = useState("")

  useEffect(() => {
    fetch("http://localhost:5173/tarefas")
      .then(res => res.json())
      .then(data => setTarefas(data))
  }, [])

  const adicionarTarefa = () => {
    fetch("http://localhost:5173/tarefas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ titulo: novaTarefa })
    })
    .then(res => res.json())
    .then(data => setTarefas([...tarefas, data]))

    setNovaTarefa("")
  }

  return (
    <div>

      <h1>Gerenciador de Tarefas</h1>

      <input
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
      />

      <button onClick={adicionarTarefa}>
        Adicionar
      </button>

      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>{tarefa.titulo}</li>
        ))}
      </ul>

    </div>
  )
}

export default App