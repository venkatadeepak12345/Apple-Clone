import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Store from './Components/Store/Store';

import Iphone17 from './Components/IPhone17/Iphone17';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Routes>
        <Route path='/store' element={<Store/>}/>
      <Route path='/iphone17' element={<Iphone17/>}/>
      </Routes>

    
    </div>
  );
}

export default App;
