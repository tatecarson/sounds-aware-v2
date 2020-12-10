import React, { Suspense, lazy } from 'react';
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
  IonLoading,
} from '@ionic/react';

import { IonReactHashRouter } from '@ionic/react-router';
import { searchOutline, walkOutline, home } from 'ionicons/icons';

import { initialState } from "./types/app";
import appReducer from "./services/appReducer";
import useAsyncEffect from "use-async-effect";
import { initApp } from "./services/walkActions";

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
import VConsole from 'vconsole';

import ErrorBoundary from "./components/ErrorBoundary";
import retry from './utils/retry'

// code-splitting 
const Home = lazy(() => retry(() => import('./pages/Home')));
const Discover = lazy(() => retry(() => import('./pages/Discover')))
const Create = lazy(() => retry(() => import('./pages/Create')))
const Play = lazy(() => retry(() => import('./pages/Play')))
const NewSoundwalk = lazy(() => retry(() => import('./pages/NewSoundwalk')))
const NewStoppingPlace = lazy(() => retry(() => import('./pages/NewStoppingPlace')))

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

  function PrivateRoute({ children, ...rest }: IProps) {
    return <Route {...rest} render={() => {
      return loggedIn ? children : <Redirect to='/home' />
    }} />
  }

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
                        {/* NOTE: the privateroute reroutes to home if user is not logged in */}
                        <Redirect exact from='/' to="/home" />
                        <Route path="/home" component={Home} exact={true} />
                        <PrivateRoute path="/discover">
                          <Discover />
                        </PrivateRoute>
                        <PrivateRoute path="/create">
                          <Create />
                        </PrivateRoute>
                        <PrivateRoute path="/play">
                          <Play />
                        </PrivateRoute>
                        <PrivateRoute path="/new-soundwalk">
                          <NewSoundwalk />
                        </PrivateRoute>
                        <PrivateRoute path="/new-stopping-place">
                          <NewStoppingPlace />
                        </PrivateRoute>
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
