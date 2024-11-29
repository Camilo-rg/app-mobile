import Login from './src/views/Login/Login'
import Registro from './src/views/Login/Registro'
import RegistroJugador from './src/views/Login/RegistroJugador'
import Act1A from './src/views/Fases/Asociacion/Actividad1A'
import Act2A from './src/views/Fases/Asociacion/Actividad2A'
import Act3A from './src/views/Fases/Asociacion/Actividad3A'
import Act4A from './src/views/Fases/Asociacion/Actividad4A'
import Act5A from './src/views/Fases/Asociacion/Actividad5A'
import Act1S from './src/views/Fases/Seleccion/Actividad1S'
import Act2S from './src/views/Fases/Seleccion/Actividad2S'
import Act3S from './src/views/Fases/Seleccion/Actividad3S'
import Act4S from './src/views/Fases/Seleccion/Actividad4S'
//import Act1C from './src/views/Fases/Clasificacion/Actividad1C'
import Act2C from './src/views/Fases/Clasificacion/Actividad2C'
import Act3C from './src/views/Fases/Clasificacion/Actvidad3C'
import Act4C from './src/views/Fases/Clasificacion/act4C/Actividad4C'
import Act5cL1 from './src/views/Fases/Clasificacion/level1/Actividad5cL1'
import Act5cL2 from './src/views/Fases/Clasificacion/level2/Actividad5cL2'
import Act5cL3 from './src/views/Fases/Clasificacion/level3/Actividad5cL3'
import Act1D from './src/views/Fases/Denominacion/Actividad1D'
import Act2D from './src/views/Fases/Denominacion/Actividad2D'
import Act5D from './src/views/Fases/Denominacion/Actividad5D'
import Act1G from './src/views/Fases/Generalizacion/Actividad1G'
import Act2G from './src/views/Fases/Generalizacion/Actividad2G'
import CapibaraScreen from './src/views/Fases/capi'
import Fases from './src/views/Fases/Fases'
import { login } from './src/services/Auth/auth.slice'

export const options = [
    { name: 'Fases', component: Fases, title: '' },
    { name: 'login', component: Login, title: '' },
    { name: 'Actividad1A', component: Act1A, title: '' },
    { name: 'Actividad2A', component: Act2A, title: '' },
    { name: 'Actividad3A', component: Act3A, title: '' },
    { name: 'Actividad4A', component: Act4A, title: '' },
    { name: 'Actividad5A', component: Act5A, title: '' },
    { name: 'Actividad1S', component: Act1S, title: '' },
    { name: 'Actividad2S', component: Act2S, title: '' },
    { name: 'Actividad3S', component: Act3S, title: '' },
    { name: 'Actividad4S', component: Act4S, title: '' },
    { name: 'Actividad2C', component: Act2C, title: '' },
    { name: 'Actividad3C', component: Act3C, title: '' },
    { name: 'Actividad4C', component: Act4C, title: '' },
    { name: 'Actividad5cL1', component: Act5cL1, title: '' },
    { name: 'Actividad5cL2', component: Act5cL2, title: '' },
    { name: 'Actividad5cL3', component: Act5cL3, title: '' },
    { name: 'Actividad1D', component: Act1D, title: '' },
    { name: 'Actividad2D', component: Act2D, title: '' },
    { name: 'Actividad5D', component: Act5D, title: '' },
    { name: 'Actividad1G', component: Act1G, title: '' },
    { name: 'Actividad2G', component: Act2G, title: '' },
    { name: 'RegistroJugador', component: RegistroJugador, title: 'JUGADOR' },
    { name: 'Registro', component: Registro, title: 'Registrar' },
]
