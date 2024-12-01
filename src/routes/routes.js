import Login from '../views/public/Login'
import Registro from '../views/Login/Registro'
import RegistroJugador from '../views/Login/RegistroJugador'
import Act1A from '../views/Fases/Asociacion/Actividad1A'
import Act2A from '../views/Fases/Asociacion/Actividad2A'
import Act3A from '../views/Fases/Asociacion/Actividad3A'
import Act4A from '../views/Fases/Asociacion/Actividad4A'
import Act5A from '../views/Fases/Asociacion/Actividad5A'
import Act6 from '../views/Fases/Asociacion/Actividad6'
import Act7 from '../views/Fases/Asociacion/Actividad7'
import Act8 from '../views/Fases/Asociacion/Actividad8'
import Act1S from '../views/Fases/Seleccion/Actividad1S'
import CapibaraScreen from '../views/Fases/capi'
import Fases from '../views/Fases/Fases'

export const routes = [
    { name: 'Login', component: Login, title: 'LOGIN' },
    { name: 'Fases', component: Fases, title: '' },
    /* 
    { name: 'Registro', component: Registro, title: 'Registrar' },
    { name: 'Actividad2A', component: Act2A, title: '' },
    { name: 'Actividad1A', component: Act1A, title: '' },
    { name: 'capi', component: CapibaraScreen, title: '' },
    { name: 'Actividad3A', component: Act3A, title: '' },
    { name: 'Actividad4A', component: Act4A, title: '' },
    { name: 'Actividad5A', component: Act5A, title: '' },
    { name: 'Actividad6', component: Act6, title: '' },
    { name: 'Actividad7', component: Act7, title: '' },
    { name: 'Actividad8', component: Act8, title: '' },
    { name: 'Actividad1S', component: Act1S, title: '' },
    { name: 'RegistroJugador', component: RegistroJugador, title: 'JUGADOR' },
 */
]

export default routes
