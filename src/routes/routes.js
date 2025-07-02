import Login from '../views/public/Login'
import Phases from '../views/phases/Phases'
import Act1S from '../views/phases/selection/Actividad1S'
import Act2S from '../views/phases/selection/Actividad2S'
import Act3S from '../views/phases/selection/Actividad3S'
import Act4S from '../views/phases/selection/Actividad4S'
import Act5S from '../views/phases/selection/act5S/Actividad5S'
import Act1A from '../views/phases/association/Act1A/Actividad1A'
import Act2A from '../views/phases/association/Act2A/Actividad2A'
import Act3A from '../views/phases/association/Act3A/Actividad3A'
import Act4A from '../views/phases/association/Act4A/Actividad4A'
import Act5A from '../views/phases/association/Act5A/Actividad5A'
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
import Act3G from '../views/phases/generalization/Act3G/Actividad3G'
import Act4G from '../views/phases/generalization/Act4G/Actividad4G'
import Act5G from '../views/phases/generalization/Act5G/Actividad5G.js'
import { ListPlayers } from '../views/private/ListPlayers'

import { RP } from '../utils/constants/routes.constants'

export const publicRoutes = [
  { name: RP.generalization.five, component: Act5G, ...obj },
  { name: RP.login, component: Login, orientation: '' },
]

const obj = { orientation: 'LANDSCAPE', title: '' }

export const privateRoutes = [
  { name: RP.phases, component: Phases, orientation: 'PORTRAIT', title: '' },
  {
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
  },
  { name: RP.association.one, component: Act1A, ...obj },
  { name: RP.association.two, component: Act2A, ...obj },
  { name: RP.association.three, component: Act3A, ...obj },
  { name: RP.association.four, component: Act4A, ...obj },
  { name: RP.association.five, component: Act5A, ...obj },
  { name: RP.selection.one, component: Act1S, ...obj },
  { name: RP.selection.two, component: Act2S, ...obj },
  { name: RP.selection.three, component: Act3S, ...obj },
  { name: RP.selection.four, component: Act4S, ...obj },
  { name: RP.selection.five, component: Act5S, ...obj },
  { name: RP.classification.one, component: Act1C, ...obj },
  { name: RP.classification.two, component: Act2C, ...obj },
  { name: RP.classification.three, component: Act3C, ...obj },
  { name: RP.classification.four, component: Act4C, ...obj },
  { name: RP.classification.five.one, component: Act5cL1, ...obj },
  { name: RP.classification.five.two, component: Act5cL2, ...obj },
  { name: RP.classification.five.three, component: Act5cL3, ...obj },
  { name: RP.denomination.one, component: Act1D, ...obj },
  { name: RP.denomination.two, component: Act2D, ...obj },
  { name: RP.denomination.three, component: Act3D, ...obj },
  { name: RP.denomination.four, component: Act4D, ...obj },
  { name: RP.denomination.five, component: Act5D, ...obj },
  { name: RP.generalization.one, component: Act1G, ...obj },
  { name: RP.generalization.two, component: Act2G, ...obj },
  { name: RP.generalization.three, component: Act3G, ...obj },
  { name: RP.generalization.four, component: Act4G, ...obj },
]
