import Login from '../views/public/Login'
import Phases from '../views/phases/Phases'
import Act1S from '../views/phases/selection/Activity1/Activity1'
import Act2S from '../views/phases/selection/Activity2/Activity2'
import Act3S from '../views/phases/selection/Activity3/Activity3'
import Act4S from '../views/phases/selection/Activity4/Activity4'
import Act5S from '../views/phases/selection/Activity5/Activity5'
import Act1A from '../views/phases/association/Activity1/Activity1'
import Act2A from '../views/phases/association/Activity2/Activity2'
import Act3A from '../views/phases/association/Activity3/Activity3'
import Act4A from '../views/phases/association/Activity4/Activity4'
import Act5A from '../views/phases/association/Activity5/Activity5'
import SignUpPlayer from '../views/private/SignUpPlayer'
import Act1D from '../views/phases/denomination/Activity1/Activity1'
import Act2D from '../views/phases/denomination/Activity2/Activity2'
import Act3D from '../views/phases/denomination/Activity3/Activity3'
import Act4D from '../views/phases/denomination/Activity4/Activity4'
import Act5D from '../views/phases/denomination/Activity5/Activity5'
import Act1C from '../views/phases/classification/Activity1/Activity1'
import Act2C from '../views/phases/classification/Activity2/Activity2'
import Act3C from '../views/phases/classification/Activity3/Activity3'
import Act4C from '../views/phases/classification/Activity4/Activity4'
import Act5cL1 from '../views/phases/classification/Activity5/Actividad5cL1'
import Act5cL2 from '../views/phases/classification/Activity5/Actividad5cL2'
import Act5cL3 from '../views/phases/classification/Activity5/Actividad5cL3'
import Act1G from '../views/phases/generalization/Activity1/Activity1'
import Act2G from '../views/phases/generalization/Activity2/Activity2'
import Act3G from '../views/phases/generalization/Activity3/Activity3'
import Act4G from '../views/phases/generalization/Activity4/Activity4'
import Act5G from '../views/phases/generalization/Activity5/Activity5'
import { ListPlayers } from '../views/private/ListPlayers'

import { RP } from '../utils/constants/routes.constants'

export const publicRoutes = [{ name: RP.login, component: Login, orientation: '' }]

const obj = { orientation: 'LANDSCAPE', title: '' }

export const privateRoutes = [
  {
    name: RP.listPlayers,
    component: ListPlayers,
    orientation: 'PORTRAIT',
    title: '',
  },
  { name: RP.phases, component: Phases, orientation: 'PORTRAIT', title: '' },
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
  { name: RP.generalization.five, component: Act5G, ...obj },
]
