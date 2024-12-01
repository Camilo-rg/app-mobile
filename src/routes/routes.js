import Login from '../views/public/Login'
import Registro from '../views/Login/Registro'
import RegistroJugador from '../views/Login/RegistroJugador'
import FinThePair from '../views/phases/association/FinThePair'
import Act2A from '../views/phases/association/Actividad2A'
import Act3A from '../views/phases/association/Actividad3A'
import Act4A from '../views/phases/association/Actividad4A'
import Act5A from '../views/phases/association/Actividad5A'
import Act1S from '../views/phases/selection/Actividad1S'
import Act2S from '../views/phases/selection/Actividad2S'
import Act3S from '../views/phases/selection/Actividad3S'
import Act4S from '../views/phases/selection/Actividad4S'
//import Act1C from '../views/phases/classification/Actividad1C'
import Act2C from '../views/phases/classification/Actividad2C'
import Act3C from '../views/phases/classification/Actvidad3C'
import Act4C from '../views/phases/classification/act4C/Actividad4C'
import Act5cL1 from '../views/phases/classification/level1/Actividad5cL1'
import Act5cL2 from '../views/phases/classification/level2/Actividad5cL2'
import Act5cL3 from '../views/phases/classification/level3/Actividad5cL3'
import Act1D from '../views/phases/denomination/Actividad1D'
import Act2D from '../views/phases/denomination/Actividad2D'
import Act5D from '../views/phases/denomination/Actividad5D'
import Act1G from '../views/phases/generalization/Actividad1G'
import Act2G from '../views/phases/generalization/Actividad2G'
import phases from '../views/phases/Phases'

export const publicRoutes = [
    { name: 'login', component: Login, title: '' },
    { name: 'Registro', component: Registro, title: 'Registrar' },
]

export const privateRoutes = [
    { name: 'phases', component: phases, title: '' },
    { name: 'Actividad1D', component: Act1D, title: '' },
    { name: 'Actividad1A', component: FinThePair, title: '' },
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
    { name: 'Actividad2D', component: Act2D, title: '' },
    { name: 'Actividad5D', component: Act5D, title: '' },
    { name: 'Actividad1G', component: Act1G, title: '' },
    { name: 'Actividad2G', component: Act2G, title: '' },
    { name: 'RegistroJugador', component: RegistroJugador, title: '' },
]
