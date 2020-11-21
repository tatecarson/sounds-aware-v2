import React from 'react';
import { useHistory } from "react-router-dom";
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import appContext from "../services/appContext";
import * as Survey from "survey-react";
import "survey-react/survey.css";
import { init as customWidget } from '../utils/microphone';
import { json } from "../data/survey_json";
import useGeolocation from '@rooks/use-geolocation';
import { addSurvey } from '../services/walkActions';

Survey.StylesManager.applyTheme("stone");

customWidget(Survey)

const NewStoppingPlace: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();
    const location: any = useGeolocation()

    console.log("location", location)

    const survey = new Survey.Model(json)

    const handleAddStop = async (result: any) => {

        try {
            // FIXME: need to remove the soundwalk I added that has a null geolocation 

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
            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Survey</IonTitle>
                    </IonToolbar>
                </IonHeader>
                {location !== null ? <Survey.Survey model={survey} onComplete={handleAddStop} /> : <h1>Please enable location on your mobile device</h1>}
            </IonContent>
        </IonPage>
    );
};

export default NewStoppingPlace;
