import React from 'react';
import { useHistory } from "react-router-dom";
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import useGeolocation from '@rooks/use-geolocation'
import appContext from "../services/appContext";
import * as Survey from "survey-react";
import "survey-react/survey.css";
import { init as customWidget } from '../utils/microphone';
import { json } from "../data/survey_json";
import { addSurvey } from '../services/walkActions';

Survey.StylesManager.applyTheme("stone");

customWidget(Survey)

const NewStoppingPlace: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();
    const location: any = useGeolocation()
    console.log("🚀 ~ file: NewStoppingPlace.tsx ~ line 21 ~ location", location)

    const survey = new Survey.Model(json)

    const handleAddStop = async (result: any) => {
        try {
            // NOTE: maybe there's a better way to handle the error if user denies location services
            const addLocation = Object.assign({ location }, result.data)
            await addSurvey({ state, dispatch })(addLocation)

            // allows retaking of survey
            survey.clear();
            survey.render()

            // go back to create without an onClick event
            history.push('/create')
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <IonPage>
            {location !== null ? <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Survey</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <Survey.Survey model={survey} onComplete={handleAddStop} />
            </IonContent> : <h1>Please enable location on your mobile device</h1>}
        </IonPage>
    );
};

export default NewStoppingPlace;
