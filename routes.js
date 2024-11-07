import Login from './src/views/Login/Login'
import Registro from './src/views/Login/Registro'
import RegistroJugador from './src/views/Login/RegistroJugador'
import Act1A from './src/views/Fases/Asociacion/Actividad1A'
import Act2A from './src/views/Fases/Asociacion/Actividad2A'
import Act3A from './src/views/Fases/Asociacion/Actividad3A'
import Act4A from './src/views/Fases/Asociacion/Actividad4A'
import Act5A from './src/views/Fases/Asociacion/Actividad5A'
import Act6 from './src/views/Fases/Asociacion/Actividad6'
import Act7 from './src/views/Fases/Asociacion/Actividad7'
import Act8 from './src/views/Fases/Asociacion/Actividad8'
import Act1S from './src/views/Fases/Seleccion/Actividad1S'
import Act1a2 from './src/views/Fases/Asociacion/Actividad1a2'
import Act5cL1 from './src/views/Fases/Clasificacion/level1/Actividad5cL1'
import Act5cL2 from './src/views/Fases/Clasificacion/level2/Actividad5cL2'
import Act5cL3 from './src/views/Fases/Clasificacion/level3/Actividad5cL3'
import Act3C from './src/views/Fases/Clasificacion/Actvidad3C'
import Act1D from './src/views/Fases/Denominacion/Actividad1D'
import CapibaraScreen from './src/views/Fases/capi'
import Fases from './src/views/Fases/Fases'
import { login } from './src/services/Auth/auth.slice'

export const options = [
    /* { name: 'login', component: Login, title: '' },
    { name: 'capi', component: CapibaraScreen, title: '' }, */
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
    { name: 'Actividad3C', component: Act3C, title: '' },
    { name: 'Actividad5cL1', component: Act5cL1, title: '' },
    { name: 'Actividad5cL2', component: Act5cL2, title: '' },
    { name: 'Actividad5cL3', component: Act5cL3, title: '' },
    { name: 'Actividad1D', component: Act1D, title: '' },
    { name: 'RegistroJugador', component: RegistroJugador, title: 'JUGADOR' },
    { name: 'Registro', component: Registro, title: 'Registrar' },
]
