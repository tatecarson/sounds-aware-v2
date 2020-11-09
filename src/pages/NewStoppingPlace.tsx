import React, { useState } from 'react';
import { useHistory } from "react-router-dom";
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import appContext from "../services/appContext";
import * as Survey from "survey-react";
import * as widgets from "surveyjs-widgets"
import { json } from "../data/survey_json";
import useGeolocation from '@rooks/use-geolocation';
import "survey-react/survey.css";
import "./NewStoppingPlace.css"
import { addSurvey } from '../services/walkActions';

Survey.StylesManager.applyTheme("stone");
const model = new Survey.Model(json)
window.survey = model;

widgets.microphone(Survey);

const NewStoppingPlace: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();
    const location = useGeolocation()

    const handleAddStop = async (result: any) => {
        try {
            const addLocation = Object.assign({ location }, result.data)
            await addSurvey({ state, dispatch })(addLocation)

            model.showCompletedPage = false; //not working
            // allows retaking of survey
            model.clear();
            model.render()

            // go back to create without an onClick event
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
                <Survey.Survey model={model} onComplete={handleAddStop} showCompletedPage={false} />
            </IonContent>
        </IonPage>
    );
};

export default NewStoppingPlace;
