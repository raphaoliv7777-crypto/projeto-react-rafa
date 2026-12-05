import { useState, useEffect } from "react";

const HEADERS = {
  "X-Parse-Application-Id": import.meta.env.VITE_APP_ID,
  "X-Parse-REST-API-Key": import.meta.env.VITE_REST_KEY,
  "Content-Type": "application/json",
};

const URL = "https://parseapi.back4app.com/parse/classes/Tarefa";

function App() {
  const [lista, setLista] = useState([]);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    fetch(URL, { headers: HEADERS })
      .then((r) => r.json())
      .then((dados) => setLista(dados.results));
  }, []);

  function adicionarTarefa() {
    if (texto) {
      setLista([...lista, texto]);
      setTexto("");
    }
  }

  function removerTarefa(indiceParaRemover) {
    const novaLista = lista.filter((_, indice) => indice !== indiceParaRemover);
    setLista(novaLista);
  }

  return (
    <div class="justify-items-center p-4">
      <div class="p-4">
        <header>
          <h1 className="text-3xl font-bold bg-blue-950 text-white p-3">
            Lista de Tarefas do Rafael
          </h1>
        </header>
        <main className="flex flex-col gap-2">
          <div className="flex justify-between py-2">
            <input
              class="border-1 border-solid border-gray-300 p-1"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="dalee boy"
            />
            <button
              class="bg-blue-200 p-1 cursor-pointer"
              type="button"
              onClick={adicionarTarefa}
            >
              Enviar
            </button>
          </div>
          <ul>
            {lista.map((tarefa, indice) => (
              <li
                className="flex justify-between bg-gray-100 my-2"
                key={indice}
              >
                <span className="p-1">{tarefa.titulo}</span>
                {""}
                <button
                  className="bg-red-600 text-white px-2 py-0.5 rounded cursor-pointer"
                  onClick={() => removerTarefa(indice)}
                >
                  delete
                </button>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}

export default App;
