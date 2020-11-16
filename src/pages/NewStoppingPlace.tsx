import React from 'react';
import { useHistory } from "react-router-dom";
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import appContext from "../services/appContext";
import * as Survey from "survey-react";
import "survey-react/survey.css";
import "nouislider/distribute/nouislider.min.css";
import { init as customWidget } from '../utils/microphone';
import * as widgets from 'surveyjs-widgets';
import { json } from "../data/survey_json";
import useGeolocation from '@rooks/use-geolocation';
// import "./NewStoppingPlace.css"
import { addSurvey } from '../services/walkActions';

Survey.StylesManager.applyTheme("stone");

widgets.nouislider(Survey);
customWidget(Survey)

const NewStoppingPlace: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();
    const location = useGeolocation()

    const survey = new Survey.Model(json)

    const handleAddStop = async (result: any) => {
        try {
            const addLocation = Object.assign({ location }, result.data)
            await addSurvey({ state, dispatch })(addLocation)

            // survey.showCompletedPage = false; //not working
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
                <Survey.Survey model={survey} onComplete={handleAddStop} />
            </IonContent>
        </IonPage>
    );
};

export default NewStoppingPlace;
