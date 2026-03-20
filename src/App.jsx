
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import LoginPage from './pages/LoginPage'
import DiscoverTrip from './pages/DiscoverTrip'
import BookNow from './pages/BookNow'

function App() {
  

  return (
    <>
      <Header/>
<Routes>
  <Route path='/' element={<Home/>}/>
<Route path='login' element={<LoginPage/>}/>
<Route path='discover' element={<DiscoverTrip/>}/>
<Route path='book' element={<BookNow/>}/>
</Routes>
      <Footer/>
    </>
  )
}

export default App
