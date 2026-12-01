import {BrowserRouter, Routes, Route} from 'react-router-dom'
import AdminLogin from './ADMIN/AdminLogin/AdminLogin'
import UserPage from './USERS/UserPage/UserPage'
import Admin from './ADMIN/AdminPage/Admin'
import ManageMatch from './ADMIN/ComponentsAdmin/RankTour/ManageMatch'
import ResultMatch from './ADMIN/ComponentsAdmin/RankTour/ResultMatch'
import StatsMatch from './ADMIN/ComponentsAdmin/tournois'
import AdminRegister from './ADMIN/AdminLogin/AdminRegister'
import NotFound from './ADMIN/NotFound'

function App(){
    return <>
        <BrowserRouter>
            <div className='min-h-screen '>
                    <Routes>
                        {/*POUR LES UTILISATEURS SIMPLES(Par defaut) */}
                        <Route path='/*' element={<UserPage />}/>
                        {/*POUR LES ADMINISTRATEURS */}
                        <Route path='/adminLogin' element={<AdminLogin />}/>
                        <Route path='/admin/page/' element={<Admin />}>
                            <Route path='/admin/page/creation' element={<ManageMatch />}/>
                            <Route path='/admin/page/resultats' element={<ResultMatch />}/>
                            <Route path='/admin/page/stats' element={<StatsMatch />}/>
                            <Route path='/admin/page/register' element={<AdminRegister />}/>
                        </Route>
                        <Route path='*' element={<NotFound/>}/>
                    </Routes>
            </div>
        </BrowserRouter>
    </>
}
export default App