import './App.css'
import Employeelist from './Component/Employeelist'
import Header from './Component/Header'
import Footer from './Component/Footer'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import EmployeeComponent from './Component/EmployeeComponent';

function App() {

  return (
    <>
    <BrowserRouter>

      <Header/>
          <Routes>
            {/* //http://localhost:5173 */}
            <Route path='/' element = {<Employeelist/>}></Route>

            {/* //http://localhost:5173/employee */}
            <Route path='/employee' element = {<Employeelist/>}></Route>

            {/* //http://localhost:5173/add-employee */}
            <Route path='/add-employee' element = {<EmployeeComponent/>}></Route>

            {/* //http://localhost:5173/update-employee/id */}
            <Route path='/update-employee/:id' element = {<EmployeeComponent/>}></Route>
          </Routes>
      
      
    </BrowserRouter>
    </>
  )
}

export default App
