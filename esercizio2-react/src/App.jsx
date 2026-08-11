// Hook React usati dai componenti presenti in questo file.
import { useContext, useEffect, useRef, useState } from 'react'
// Context che contiene i dati e le funzioni dei consigli.
import { ConsigliContext } from './ConsigliContext'
// Foglio di stile dell'applicazione.
import './App.css'

// Componente contenitore: riceve il contenuto tramite children.
function Card({ children }) {
  return <div className="advice-card">{children}</div>
}

// Higher Order Component: riceve un componente e restituisce
// lo stesso componente con un numero massimo di consigli visibili.
function withAdviceLimit(Component, limite) {
  return function ListaConLimite({ consigli }) {
    return <Component consigli={consigli.slice(0, limite)} />
  }
}

// Stampa la lista ricevuta attraverso la prop "consigli".
function ListaConsigli({ consigli }) {
  return <ul className="advice-list">{consigli.map((consiglio) => <li key={consiglio}>{consiglio}</li>)}</ul>
}

// Applico l'HOC: nella pagina saranno visibili al massimo 7 consigli.
const ListaLimitata = withAdviceLimit(ListaConsigli, 7)

// Componente responsabile della visualizzazione del consiglio estratto.
function ConsiglioVisualizzato() {
  // Prendo stato e funzioni condivise dal Context.
  const { consigli, consiglio, visualizzazioni, rimuoviConsiglio } = useContext(ConsigliContext)
  // Ricorda l'ultimo consiglio, per capire se e' stato mostrato di nuovo.
  const consiglioPrecedente = useRef('')
  // Conserva l'ultima lista per mostrarla nel log della rimozione.
  const listaCorrente = useRef(consigli)

  // Ogni volta che la lista cambia, aggiorno il valore salvato nella ref.
  useEffect(() => {
    listaCorrente.current = consigli
  }, [consigli])

  // Gestisce i log del ciclo di vita del consiglio visualizzato.
  useEffect(() => {
    if (consiglio) {
      // Se il consiglio e' uguale al precedente, e' una nuova visualizzazione.
      const messaggio = consiglio === consiglioPrecedente.current ? 'Consiglio mostrato di nuovo:' : 'Consiglio mostrato:'
      console.log(`${messaggio} "${consiglio}"`)
      consiglioPrecedente.current = consiglio
    } else if (consiglioPrecedente.current) {
      console.log('Consiglio rimosso. Lista aggiornata:', listaCorrente.current)
      consiglioPrecedente.current = ''
    }
  }, [consiglio])

  return <>
    {/* Il contatore viene aggiornato nel Context. */}
    <p className="views">Visualizzazioni totali: {visualizzazioni}</p>
    {/* Il consiglio e il pulsante appaiono solo quando esiste un consiglio selezionato. */}
    {consiglio && <section><p className="selected-advice">👉 {consiglio}</p><button className="remove-button" onClick={rimuoviConsiglio}>Rimuovi</button></section>}
  </>
}

function App() {
  // Dati e funzioni necessari alla schermata principale.
  const { consigli, aggiungiConsiglio, mostraConsiglio } = useContext(ConsigliContext)
  // Stato locale dell'input di testo.
  const [testoInput, setTestoInput] = useState('')

  // Si attiva con l'invio del form o con il click su "Aggiungi".
  const inviaConsiglio = (event) => {
    // Evita il ricaricamento della pagina previsto dai form HTML.
    event.preventDefault()
    // Se l'aggiunta riesce, svuota il campo di input.
    if (aggiungiConsiglio(testoInput)) setTestoInput('')
  }

  return (
    <main className="app-shell">
      <section className="advice-app" aria-labelledby="page-title">
        <h1 id="page-title">Dopo una giornata di lavoro, cerca o inserisci le tue buone abitudini per rilassarti 🌙</h1>

        {/* Form per inserire un nuovo consiglio. */}
        <form className="advice-form" onSubmit={inviaConsiglio}>
          <input
            value={testoInput}
            onChange={(event) => setTestoInput(event.target.value)}
            placeholder="Aggiungi un consiglio"
            aria-label="Nuovo consiglio"
          />
          <button type="submit" className="add-button">Aggiungi</button>
        </form>

        {/* Estrae un consiglio casuale; e' disabilitato se la lista e' vuota. */}
        <button type="button" className="show-button" onClick={mostraConsiglio} disabled={!consigli.length}>
          Mostra consiglio
        </button>

        <ConsiglioVisualizzato />

        {/* Card usa children per contenere la lista limitata dall'HOC. */}
        <Card>
          <ListaLimitata consigli={consigli} />
        </Card>
      </section>
    </main>
  )
}

export default App
