import Login from './screens/Login/Login'
import Registro from './screens/Login/Registro'
import RegistroJugador from './screens/Login/RegistroJugador'
import Act1A from './screens/Fases/Asociacion/Actividad1A'
import Act2A from './screens/Fases/Asociacion/Actividad2A'
import Act3A from './screens/Fases/Asociacion/Actividad3A'
import Act4A from './screens/Fases/Asociacion/Actividad4A'
import Act5A from './screens/Fases/Asociacion/Actividad5A'
import Act6 from './screens/Fases/Asociacion/Actividad6'
import Act7 from './screens/Fases/Asociacion/Actividad7'
import Act8 from './screens/Fases/Asociacion/Actividad8'
import Act9 from './screens/Fases/Asociacion/Actividad4A'
import Act1S from './screens/Fases/Seleccion/Actividad1S'
import CapibaraScreen from './screens/Fases/capi'
import Fases from './screens/Fases/Fases'
import Products from './src/views/Products'

export const options = [
    { name: 'Login', component: Login, title: 'LOGIN' },
    { name: 'capi', component: CapibaraScreen, title: '' },
    { name: 'Fases', component: Fases, title: '' },
    { name: 'Actividad1A', component: Act1A, title: '' },
    { name: 'Actividad2A', component: Act2A, title: '' },
    { name: 'Actividad3A', component: Act3A, title: '' },
    { name: 'Actividad4A', component: Act4A, title: '' },
    { name: 'Actividad5A', component: Act5A, title: '' },
    { name: 'Actividad6', component: Act6, title: '' },
    { name: 'Actividad7', component: Act7, title: '' },
    { name: 'Actividad8', component: Act8, title: '' },
    { name: 'Actividad9', component: Act9, title: '' },
    { name: 'Actividad1S', component: Act1S, title: '' },
    { name: 'RegistroJugador', component: RegistroJugador, title: 'JUGADOR' },
    { name: 'Registro', component: Registro, title: 'Registrar' },
]
