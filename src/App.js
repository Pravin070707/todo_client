import React from 'react'
import Header from './Header'
import Home from './Home';
import Contact from './Contact';
import About from './About';
import Footer from './Footer';

import { BrowserRouter as Router,Routes,Route} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Router>
        <div>
          <Header/>
          </div>
        <Routes>
           <Route path='/' element={<Home />}/>
          <Route path='/About' element={<About />}/>
           <Route path='/Contact' element={<Contact/>}/>


      
        </Routes>
        <div>
          <Footer/>
        </div>
      </Router>
      
    </div>
  )
}

export default App
