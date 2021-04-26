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

import {
  IonApp,
  IonIcon,
  IonLabel,
  IonLoading,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/react';
import React, { Suspense, lazy } from 'react';
import { Redirect, Route } from 'react-router-dom';
import { home, searchOutline, walkOutline } from 'ionicons/icons';

import Context from "./services/appContext";
import ErrorBoundary from "./components/ErrorBoundary";
import { IonReactHashRouter } from '@ionic/react-router';
import VConsole from 'vconsole';
import appReducer from "./services/appReducer";
import { initApp } from "./services/walkActions";
import { initialState } from "./types/app";
import retry from './utils/retry'
import useAsyncEffect from "use-async-effect";

// code-splitting 
const Home = lazy(() => retry(() => import('./pages/Home')));
const Discover = lazy(() => retry(() => import('./pages/Discover')))
const Create = lazy(() => retry(() => import('./pages/Create')))
const Play = lazy(() => retry(() => import('./pages/Play')))
const NewSoundwalk = lazy(() => retry(() => import('./pages/NewSoundwalk')))
const NewStoppingPlace = lazy(() => retry(() => import('./pages/NewStoppingPlace')))
const Tutorial = lazy(() => retry(() => import('./pages/Tutorial')))


// Turn on for mobile testing
const mobileTest = false;

interface IProps {
  children: React.ReactNode;
  path: any;
}

const App: React.FC = () => {
  const [state, dispatch] = React.useReducer(appReducer, initialState);
  const [loading, setLoading] = React.useState<boolean>(true);

  const { user: { loggedIn } } = state;

  useAsyncEffect(async () => {
    console.time("finish initApp()");
    await initApp({ state, dispatch })();
    console.timeLog("finish initApp()");
    setLoading(false);

    if (mobileTest) {
      new VConsole();
    }
  }, []);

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
              <IonReactHashRouter>
                <ErrorBoundary>
                  <Suspense fallback={<div>Loading...</div>}>
                    <IonTabs>
                      <IonRouterOutlet>
                        <Redirect exact from='/' to="/home" />
                        <Route path="/home" component={Home} exact={true} />
                        {/* redirect to home route if not logged in */}
                        {
                          loggedIn ? (
                            <>
                              <Route path="/discover" component={Discover} exact={true} />
                              <Route path="/create" component={Create} exact={true} />
                              <Route path="/play" component={Play} exact={true} />
                              <Route path="/new-stopping-place" component={NewStoppingPlace} exact={true} />
                              <Route path="/new-soundwalk" component={NewSoundwalk} exact={true} />
                              <Route path="/tutorial" component={Tutorial} exact={true} />
                            </>
                          ) : <Redirect exact to="/home" />
                        }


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
                  </Suspense>
                </ErrorBoundary>
              </IonReactHashRouter>
            </IonApp>
          )
      }
    </Context.Provider>

  )
}



export default App;
