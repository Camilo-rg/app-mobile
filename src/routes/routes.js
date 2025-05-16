import Login from '../views/public/Login'
import phases from '../views/phases/Phases'
import Registro from '../views/Login/Registro'
import Act1S from '../views/phases/selection/Actividad1S'
import Act2S from '../views/phases/selection/Actividad2S'
import Act3S from '../views/phases/selection/Actividad3S'
import Act4S from '../views/phases/selection/Actividad4S'
import Act5S from '../views/phases/selection/act5S/Actividad5S'
import Act1A from '../views/phases/association/Act1A/Actividad1A'
import Act2A from '../views/phases/association/Actividad2A'
import Act3A from '../views/phases/association/Act3A/Actividad3A'
import Act4A from '../views/phases/association/Actividad4A'
import Act5A from '../views/phases/association/Actividad5A'
import SignUpPlayer from '../views/public/SignUpPlayer'
import Act1D from '../views/phases/denomination/Actividad1D'
import Act2D from '../views/phases/denomination/Actividad2D'
import Act3D from '../views/phases/denomination/Act3D/Actividad3D'
import Act4D from '../views/phases/denomination/Act4D/Actividad4D'
import Act5D from '../views/phases/denomination/Actividad5D'
import Act1C from '../views/phases/classification/Actividad1C'
import Act2C from '../views/phases/classification/Actividad2C'
import Act3C from '../views/phases/classification/Act3C/Actividad3C'
import Act4C from '../views/phases/classification/Act4C/Actividad4C'
import Act5cL1 from '../views/phases/classification/level1/Actividad5cL1'
import Act5cL2 from '../views/phases/classification/level2/Actividad5cL2'
import Act5cL3 from '../views/phases/classification/level3/Actividad5cL3'
import Act1G from '../views/phases/generalization/Actividad1G'
import Act2G from '../views/phases/generalization/Actividad2G'
import Act4G from '../views/phases/generalization/Act4G/Actividad4G'
import { ListPlayers } from '../views/private/ListPlayers'

import { RP } from '../utils/constants/routes.constants'



export const publicRoutes = [
    { name: RP.login, component: Login, orientation: '' },
    { name: RP.signup, component: Registro, orientation: '' },
    
]

export const privateRoutes = [
    /* {
        name: RP.listPlayers,
        component: ListPlayers,
        orientation: 'PORTRAIT',
        title: '',
    },
    {
        name: RP.signUpPlayer,
        component: SignUpPlayer,
        orientation: 'PORTRAIT',
        title: '',
    }, */
    { name: RP.phases, component: phases, orientation: 'PORTRAIT', title: '' },
    { name: RP.actividad1A, component: Act1A, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad2A, component: Act2A, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad3A, component: Act3A, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad4A, component: Act4A, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad5A, component: Act5A, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad1S, component: Act1S, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad2S, component: Act2S, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad3S, component: Act3S, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad4S, component: Act4S, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad5S, component: Act5S, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad1C, component: Act1C, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad2C, component: Act2C, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad3C, component: Act3C, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad4C, component: Act4C, orientation: 'LANDSCAPE', title: '' },
    {
        name: RP.actividad5cL1,
        component: Act5cL1,
        orientation: 'LANDSCAPE',
        title: '',
    },
    {
        name: RP.actividad5cL2,
        component: Act5cL2,
        orientation: 'LANDSCAPE',
        title: '',
    },
    {
        name: RP.actividad5cL3,
        component: Act5cL3,
        orientation: 'LANDSCAPE',
        title: '',
    },
    { name: RP.actividad1D, component: Act1D, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad2D, component: Act2D, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad3D, component: Act3D, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad4D, component: Act4D, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad5D, component: Act5D, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad1G, component: Act1G, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad2G, component: Act2G, orientation: 'LANDSCAPE', title: '' },
    { name: RP.actividad4G, component: Act4G, orientation: 'LANDSCAPE', title: '' },
    
]
