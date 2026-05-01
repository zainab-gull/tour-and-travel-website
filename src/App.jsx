import { Route, Routes } from 'react-router-dom';
import './App.css';
import About from './routes/About';
import Contacts from './routes/Contacts';
import Home from './routes/Home';
import Service from './routes/Service';

function App() {
    return (
        <div className='App'>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/service' element={<Service />} />
                <Route path='/contacts' element={<Contacts />} />
            </Routes>
        </div>
    );
}

export default App