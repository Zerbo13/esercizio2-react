// createContext crea lo stato condiviso; useState conserva i dati nel Provider.
import { createContext, useState } from 'react'

// Il Context viene importato dai componenti che devono leggere i consigli.
export const ConsigliContext = createContext()

// Lista iniziale mostrata appena l'app viene aperta.
const consigliIniziali = [
  'Bere una tisana rilassante 🍵',
  'Fare una passeggiata serale 🚶',
  'Leggere un libro 📚',
  'Meditare 10 minuti 🧘',
  'Ascoltare musica rilassante 🎵',
  'Fare una doccia calda 🚿',
  'Spegnere il telefono per mezz’ora 📵',
  'Fare esercizi di respirazione profonda 🌬️',
  'Guardare un episodio della tua serie preferita 📺',
  'Fare una breve sessione di yoga 🧘',
]

export function ConsigliProvider({ children }) {
  // Stati richiesti dall'esercizio: lista, consiglio estratto e contatore.
  const [consigli, setConsigli] = useState(consigliIniziali)
  const [consiglio, setConsiglio] = useState('')
  const [visualizzazioni, setVisualizzazioni] = useState(0)

  // Aggiunge un consiglio e restituisce true se l'operazione riesce.
  function aggiungiConsiglio(testo) {
    // trim elimina gli spazi iniziali e finali.
    const nuovo = testo.trim()

    // Non aggiunge un testo vuoto.
    if (!nuovo) return false
    // Non aggiunge un consiglio gia' presente nella lista.
    if (consigli.includes(nuovo)) {
      console.warn(`Il consiglio "${nuovo}" esiste già.`)
      return false
    }

    // Crea una nuova lista, come richiesto dagli aggiornamenti di stato React.
    const listaAggiornata = [...consigli, nuovo]
    setConsigli(listaAggiornata)
    console.log('Consiglio aggiunto. Lista aggiornata:', listaAggiornata)
    return true
  }

  // Sceglie casualmente un elemento della lista e aumenta il contatore.
  function mostraConsiglio() {
    const numeroCasuale = Math.floor(Math.random() * consigli.length)
    setConsiglio(consigli[numeroCasuale])
    setVisualizzazioni(visualizzazioni + 1)
  }

  // Elimina dalla lista il consiglio che in questo momento e' visualizzato.
  function rimuoviConsiglio() {
    const listaAggiornata = consigli.filter((elemento) => elemento !== consiglio)
    setConsigli(listaAggiornata)
    setConsiglio('')
  }

  // Rende disponibili stato e funzioni a tutti i componenti figli.
  return (
    <ConsigliContext.Provider value={{ consigli, consiglio, visualizzazioni, aggiungiConsiglio, mostraConsiglio, rimuoviConsiglio }}>
      {children}
    </ConsigliContext.Provider>
  )
}
