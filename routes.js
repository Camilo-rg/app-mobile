import Login from './src/views/public/Login'
import Registro from './src/views/Login/Registro'
import RegistroJugador from './src/views/Login/RegistroJugador'
import Act1A from './src/views/Fases/Asociacion/Actividad1A'
import Act2A from './src/views/Fases/Asociacion/Actividad1a2'
import Act3A from './src/views/Fases/Asociacion/Actividad3A'
import Act4A from './src/views/Fases/Asociacion/Actividad4A'
import Act5A from './src/views/Fases/Asociacion/Actividad5A'
import Act6 from './src/views/Fases/Asociacion/Actividad6'
import Act7 from './src/views/Fases/Asociacion/Actividad7'
import Act8 from './src/views/Fases/Asociacion/Actividad8'
import Act1S from './src/views/Fases/Seleccion/Actividad1S'
import CapibaraScreen from './src/views/Fases/capi'
import Fases from './src/views/Fases/Fases'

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
    { name: 'Actividad1S', component: Act1S, title: '' },
    { name: 'RegistroJugador', component: RegistroJugador, title: 'JUGADOR' },
    { name: 'Registro', component: Registro, title: 'Registrar' },
]
