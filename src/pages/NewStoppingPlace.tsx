import React from 'react';
import { useHistory } from "react-router-dom";
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import appContext from "../services/appContext";

import * as Survey from "survey-react";
import * as widgets from "surveyjs-widgets"
import { json } from "../data/survey_json";
import "survey-react/survey.css";
import "./NewStoppingPlace.css"
import { addSurvey } from '../services/walkActions';

Survey.StylesManager.applyTheme("stone");
const model = new Survey.Model(json)
window.survey = model;

widgets.microphone(Survey);

// FIXME: after add survey it doesn't let you add anymore
// this is only sort of working
// showCompletedPage: false, is not working either..
const NewStoppingPlace: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();

    const handleAddStop = async (result: any) => {
        try {
            await addSurvey({ state, dispatch })(result.data)
            history.push('/create')
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <IonPage>
            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Survey</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <Survey.Survey model={model} onComplete={handleAddStop} />
            </IonContent>
        </IonPage>
    );
};

export default NewStoppingPlace;
