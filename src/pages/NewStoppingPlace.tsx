import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import { AppContext } from '../types/app'
import appContext from "../services/appContext";

import * as Survey from "survey-react";
import * as widgets from "surveyjs-widgets"
import { json } from "../data/survey_json";
import "survey-react/survey.css";
import "./NewStoppingPlace.css"
import { addSurvey } from '../services/walkActions';

Survey.StylesManager.applyTheme("stone");
widgets.microphone(Survey);


const NewStoppingPlace: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);

    return (
        <IonPage>

            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Survey</IonTitle>
                    </IonToolbar>
                </IonHeader>

                {/* TODO: actually add the survey to the thread/space */}
                {/* ALSO add to the state?? */}
                <Survey.Survey json={json} onComplete={addSurvey({ state, dispatch })} />
                <div className="ion-padding">


                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewStoppingPlace;
