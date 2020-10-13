import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';
import { searchOutline, walkOutline, home, logIn } from 'ionicons/icons';
import Home from './pages/Home';
import Discover from './pages/Discover';
import Create from './pages/Create';
import Play from './pages/Play';
import NewSoundwalk from './pages/NewSoundwalk';
import NewStoppingPlace from './pages/NewStoppingPlace';



/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';

const App: React.FC = () => {

  // TODO: render tabs for all routes except Play
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route path="/home" component={Home} exact={true} />
            <Route path="/discover" component={Discover} exact={true} />
            <Route path="/create" component={Create} />
            <Route path="/play" component={Play} />
            <Route path="/new-soundwalk" component={NewSoundwalk} />
            <Route path="/new-stopping-place" component={NewStoppingPlace} />

            <Route path="/" render={() => <Redirect to="/home" />} exact={true} />
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="home" href="/home" >
              <IonIcon icon={home} />
              <IonLabel>Home</IonLabel>
            </IonTabButton>
            <IonTabButton tab="discover" href="/discover">
              <IonIcon icon={searchOutline} />
              <IonLabel>Discover</IonLabel>
            </IonTabButton>
            <IonTabButton tab="create" href="/create">
              <IonIcon icon={walkOutline} />
              <IonLabel>Create</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>

    </IonApp>
  )
}



export default App;
