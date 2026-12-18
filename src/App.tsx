import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [computeResult, setComputeResult] = useState(0)
  useEffect(() => {
    setTimeout(async () => {
    
      let degrees = [20,50,60,100]
      
      for(let i = 0; i < degrees.length; i++){
      
      let s = new URLSearchParams(window.location.search)
      let pyodide = await loadPyodide();
      
      s.size > 0 && setComputeResult(pyodide.runPython(`
        import sys
        sys.version
        elements = ['H', 'S', 'O']
        
        molecule = []
        for i in elements:
            for j in elements[${s.get('start') + ':' + s.get('end')}]:
            
                
                molecule.append([i,j, ${degrees[i]}])
        
        # run computation on lowest energy
        print(molecule)
        # print log to automerge
        
        molecule
      `))
    }

    }, 0)
  }, [])

  return (
    <>
      <p>(some fantastical branding)</p>
      {computeResult.toString()}
    </>
  )
}

export default App
