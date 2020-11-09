import React, { useEffect, useState } from 'react';
import Context from "./services/appContext";
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  IonModal, IonButton,
  IonLoading
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';
import { searchOutline, walkOutline, home } from 'ionicons/icons';
import Home from './pages/Home';
import Discover from './pages/Discover';
import Create from './pages/Create';
import Play from './pages/Play';
import NewSoundwalk from './pages/NewSoundwalk';
import NewStoppingPlace from './pages/NewStoppingPlace';
import EditSoundwalk from './pages/EditSoundwalk';

import { initialState } from "./types/app";
import appReducer from "./services/appReducer";
import useAsyncEffect from "use-async-effect";
import { initApp } from "./services/walkActions";
import { login } from "./services/userActions";
import { WALLET_TYPE } from "./types/app";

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
  const [state, dispatch] = React.useReducer(appReducer, initialState);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [showModal, setShowModal] = useState(false);

  const { loggedIn } = state.user;

  useAsyncEffect(async () => {
    console.time("finish initApp()");
    await initApp({ state, dispatch })();
    console.timeLog("finish initApp()");
    setLoading(false);
  }, []);


  const handleLogin = async (wallet: WALLET_TYPE) => {
    try {
      // toggleModalOpen();
      await login({ state, dispatch })(wallet);
    } catch (error) {
      console.error(error);
    }
  };

  // TODO: render tabs for all routes except Play
  return (
    <Context.Provider value={{ state, dispatch }}>

      {
        loading ? (
          <IonLoading
            cssClass='my-custom-class'
            isOpen={loading}
            onDidDismiss={() => setLoading(false)}
            message={'Please wait...'}
            duration={5000}
          />
        ) : (
            <IonApp>
              <IonModal isOpen={showModal} swipeToClose={true}>
                <IonButton onClick={() => handleLogin('web3')}>Login</IonButton>
                <IonButton onClick={() => setShowModal(false)}>Cancel</IonButton>
              </IonModal>
              <IonReactRouter>
                <IonTabs>
                  <IonRouterOutlet>
                    <Route path="/home" component={Home} exact={true} />
                    <Route path="/discover" component={Discover} exact={true} />
                    <Route path="/create" component={Create} />
                    <Route path="/play" component={Play} />
                    <Route path="/new-soundwalk" component={NewSoundwalk} />
                    <Route path="/new-stopping-place" component={NewStoppingPlace} />

                    {/* Currently not using this route, might come back to later */}
                    <Route path="/edit-soundwalk" component={EditSoundwalk} />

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

    </Context.Provider>

  )
}



export default App;
