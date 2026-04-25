import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Lead from "./Pages/Lead.js";
import Design from './layout/design.js';
import Contacts from './Pages/contacts.js';
import Callog from "./Pages/Callog.js";
import List from './Pages/List.js';
import Login from './Pages/Login.js';
import "./App.css";
import "./contacts.css";
import "./list.css";

function App() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <BrowserRouter>
      <div>
        {!isLoggedIn ? (
        
          <Login onLoginSuccess={handleLogin} />
        ) : (
        
          <>
            <Design onLogout={handleLogout} />
            <div className='container'>
              <div className='side'>
                <Link to="/Lead">Lead (Charts)</Link>
                <Link to="/Contacts">Contacts</Link>
                <Link to="/Callog">Callog</Link>
              </div>
              
              <div className='content'>
                <Routes>
                  <Route path='/Lead' element={<Lead />} />
                  <Route path='/Contacts' element={<Contacts />} />
                  <Route path='/Callog' element={<Callog />} />
                  <Route path='/contact/:id' element={<List />} />
                  {/* Default route to Lead */}
                  <Route path='/' element={<Lead />} />
                </Routes>
              </div>
            </div>
          </>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;