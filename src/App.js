import logo from './logo.svg';
import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Secondcomponent from './components/Secondcomponent';
import Contactuscomponent from './components/Contactuscomponent';
import Helpcomponent from './components/Helpcomponent';
import Thirdcomponent from './components/Thirdcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Fifthcomponent from './components/Fifthcomponent';
import SIxthcomponent from './components/SIxthcomponent';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Sixthcomponent from './components/SIxthcomponent';
import Notfound from './components/Notfound';

function App() {
  return (
    <Router>
      <div className="App">

        <nav>
          <Link to="/First" className='navlinks'>First</Link>
          <Link to="/Second" className='navlinks'>Second</Link>
          <Link to="/Third" className='navlinks'>Third</Link>
          <Link to="/Fourth" className='navlinks'>Fourth</Link>
           <Link to="/Fifth" className='navlinks'>Fifth</Link>
            <Link to="/SIxth" className='navlinks'>Sixth</Link>
             <Link to="/Help" className='navlinks'>Help</Link>
              <Link to="/Contactus" className='navlinks'>Contactus</Link>
        </nav>
      <header className="App-header">
      <h1>Welcome to learning React</h1>
      <h2>React is fun</h2>

   
      </header>
      <Routes>
        <Route path="/First" element={<Firstcomponent/>} />
        <Route path="/Second " element={<Secondcomponent/>}/>
        <Route path="/Third" element={<Thirdcomponent/>} />
        <Route path="/Fourth" element={<Fourthcomponent/>}/>
        <Route path="/Fifth" element={<Fifthcomponent/>}/>
        <Route path="/Sixth" element={<Sixthcomponent/>}/>
        
        <Route path="/Contactus" element={<Contactuscomponent/>}/>
        <Route path="/Help" element={<Helpcomponent/>}/>
        <Route path='*' element={<Notfound/>}/>


      </Routes>
         {/* Below we render/ display/show our components */}
      
    </div>
    </Router>
  );
}

export default App;

// Create two other components ie Contact us and Help components and style them with your own content. Render them on App.js component
// npm=> node package module
// npx => node package execute

// App.js is our root component