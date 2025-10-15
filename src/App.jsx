import './App.css'
import Liste from './Liste'
import Arama from './Arama'
function App() {
  const karsilama = {
    "selamlama": "Merhaba",
    "baslik": "Dünya"
  }
  function karsila(selamlama, baslik) {
    return selamlama + " " + baslik;
  }

  return (
    <>
   
        <h1>{karsila("Selam", "React")}</h1>
        <Arama />
        <hr />
        <Liste />
      
    </>
  )
}

export default App
