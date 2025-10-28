
import './App.css'
import Nav from './components/Nav'
import Counter from './pages/Counter'
import Typescript from './pages/Typescritpt'
import CounterLocal from './pages/CounterLocal'
import { Route, Routes } from 'react-router-dom'


function App() {
  

  return (
    <>
    <Nav />
        <Routes>
          <Route path="/counter" element={<Counter />} />
          <Route path="/typescript" element={<Typescript />} />
          <Route path="/counterlocal" element={<CounterLocal />} />
          <Route path="/" element={<Counter />} />
        </Routes>
      
    </>
  )
}

export default App

