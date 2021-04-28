import "survey-react/survey.css";

import * as Survey from "survey-react";

import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import React from 'react';
import { addSurvey } from '../services/walkActions';
import appContext from "../services/appContext";
import { json } from "../data/survey_json";
import useGeolocation from '@rooks/use-geolocation'
import { useHistory } from "react-router-dom";

Survey.StylesManager.applyTheme("stone");

const NewStoppingPlace: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();
    const location: any = useGeolocation()

    const survey = new Survey.Model(json)

    const handleOnComplete = async (result: any) => {
        handleAddStop(result)
            .then(() => {
                history.push('/create')
            })
    }
    const handleAddStop = async (result: any) => {

        // NOTE: maybe there's a better way to handle the error if user denies location services
        const addLocation = Object.assign({ location }, result.data)
        await addSurvey({ state, dispatch })(addLocation)

        // allows retaking of survey
        survey.clear();
        survey.render()

        // go back to create without an onClick event
        // history.push('/create')

    }

    return (
        <IonPage>
            {location !== null ? <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Survey</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <Survey.Survey model={survey} onComplete={handleOnComplete} />
            </IonContent> : <h1>Please enable location on your mobile device</h1>}
        </IonPage>
    );
};

export default NewStoppingPlace;
