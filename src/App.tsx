import { Route, Routes } from 'react-router-dom'
import './App.css'

import ModulesPage from './pages/ModulesPage'
import SolutionsPage from './pages/SolutionsPage'
import Hero from './pages/Hero'

function App() {
 

  return (
    <>
    <Routes>
      <Route  path='/' element={<Hero/>}/>
      <Route  path='/modules' element={<ModulesPage/>}/>
      <Route path='/solutions' element={<SolutionsPage/>}/>

    </Routes>
      
    </>
  )
}

export default App
