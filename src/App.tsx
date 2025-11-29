import { Route, Routes } from 'react-router-dom';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import List from './pages/List';
import Add from './pages/Add';
import Edit from './pages/Edit';

function App() {
 

  return (
    <>


      <Routes>
      <Route path='/' element={<List/>} />
      <Route path='/add' element={<Add/> } />
      <Route path='/edit/:proID' element={<Edit/> } />
    </Routes>
    </>
  )
}

export default App
