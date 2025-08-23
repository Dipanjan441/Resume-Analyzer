import './App.css'
import Navigation from './features/navbar/Navigation'
import Home from './pages/Home'


function App() {

  return (
    <>
    <Navigation />
    <main className='flex justify-center'>
      <Home />
    </main>
    </>
  )
}

export default App
