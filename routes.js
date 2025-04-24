import Login from './src/views/Login/Login'
import Registro from './src/views/Login/Registro'
import RegistroJugador from './src/views/Login/RegistroJugador'
import FinThePair from './src/views/phases/association/FinThePair'
import Act2A from './src/views/phases/association/Actividad2A'
import Act3A from './src/views/phases/association/Actividad3A'
import Act4A from './src/views/phases/association/Actividad4A'
import Act5A from './src/views/phases/association/Actividad5A'
import Act1S from './src/views/phases/selection/Actividad1S'
import Act2S from './src/views/phases/selection/Actividad2S'
import Act3S from './src/views/phases/selection/Actividad3S'
import Act4S from './src/views/phases/selection/Actividad4S'
import Act5S from './src/views/phases/selection/act5S/Actividad5S'
import Act1C from './src/views/phases/classification/Actividad1C'
import Act2C from './src/views/phases/classification/Actividad2C'
import Act3C from './src/views/phases/classification/Actividad3C'
import Act4C from './src/views/phases/classification/Act4C/Actividad4C'
import Act5cL1 from './src/views/phases/classification/level1/Actividad5cL1'
import Act5cL2 from './src/views/phases/classification/level2/Actividad5cL2'
import Act5cL3 from './src/views/phases/classification/level3/Actividad5cL3'
import Act1D from './src/views/phases/denomination/Actividad1D'
import Act2D from './src/views/phases/denomination/Actividad2D'
import Act3D from './src/views/phases/denomination/Act3D/Actividad3D'
import Act4D from './src/views/phases/denomination/Act4D/Actividad4D'
import Act5D from './src/views/phases/denomination/Actividad5D'
import Act1G from './src/views/phases/generalization/Actividad1G'
import Act2G from './src/views/phases/generalization/Actividad2G'
import phases from './src/views/phases/Phases'
import { login } from './src/services/Auth/auth.slice'

export const options = [
    { name: 'Actividad4C', component: Act4C, title: '' },
    { name: 'Actividad3D', component: Act3D, title: '' },
    { name: 'Actividad4D', component: Act4D, title: '' },
    { name: 'Actividad5D', component: Act5D, title: '' },
    { name: 'login', component: Login, title: '' },
    { name: 'phases', component: phases, title: '' },
    { name: 'Actividad1A', component: FinThePair, title: '' },
    { name: 'Actividad2A', component: Act2A, title: '' },
    { name: 'Actividad3A', component: Act3A, title: '' },
    { name: 'Actividad4A', component: Act4A, title: '' },
    { name: 'Actividad5A', component: Act5A, title: '' },
    { name: 'Actividad1C', component: Act1C, title: '' },
    { name: 'Actividad2C', component: Act2C, title: '' },
    { name: 'Actividad3C', component: Act3C, title: '' },
    { name: 'Actividad5cL1', component: Act5cL1, title: '' },
    { name: 'Actividad5cL2', component: Act5cL2, title: '' },
    { name: 'Actividad5cL3', component: Act5cL3, title: '' },
    { name: 'Actividad1D', component: Act1D, title: '' },
    { name: 'Actividad2D', component: Act2D, title: '' },
    { name: 'Actividad1G', component: Act1G, title: '' },
    { name: 'Actividad2G', component: Act2G, title: '' },
    { name: 'Actividad1S', component: Act1S, title: '' },
    { name: 'Actividad2S', component: Act2S, title: '' },
    { name: 'Actividad3S', component: Act3S, title: '' },
    { name: 'Actividad4S', component: Act4S, title: '' },
    { name: 'Actividad5S', component: Act5S, title: '' },
    { name: 'RegistroJugador', component: RegistroJugador, title: 'JUGADOR' },
    { name: 'Registro', component: Registro, title: 'Registrar' },
]
