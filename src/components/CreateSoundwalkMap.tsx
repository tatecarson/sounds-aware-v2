import './Map.css';

import { IonModal, useIonAlert } from '@ionic/react';
import { MapProps, Stop, initialStopsState } from '../types/app'
import React, { useEffect, useRef, useState } from 'react';
import ReactMapboxGl, { Feature, Layer } from 'react-mapbox-gl';

import { GeolocateControl } from "mapbox-gl";
import MySoundwalks from './MySoundwalks';
import StoppingPlace from './StoppingPlace'
import appContext from "../services/appContext";

const geolocation = new GeolocateControl({
    positionOptions: {
        enableHighAccuracy: true
    },
    trackUserLocation: true
})

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});

const lineLayout = {
    'line-cap': 'round' as 'round',
    'line-join': 'round' as 'round'
};

const linePaint = {
    'line-color': '#4790E5',
    'line-width': 12
}

const POSITION_CIRCLE_PAINT = {
    'circle-stroke-width': 4,
    'circle-radius': 10,
    'circle-blur': 0.15,
    'circle-color': '#3770C6',
    'circle-stroke-color': 'white'
};

const useIsMounted = () => {
    const isMounted = React.useRef(false);
    React.useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
        };
    }, []);
    return isMounted;
};

const CreateSoundwalkMap: React.FC<MapProps> = ({ height, location, locationState, setLocationState, showModal, setShowModal, showMySoundwalks, setShowMySoundwalks, showStoppingPlace, setShowStoppingPlace }) => {
    const { state } = React.useContext(appContext);
    const [pressStop, setPressStop] = useState<Stop>(initialStopsState)
    const [zoom, setZoom] = useState(12)
    const [ watchState, setWatchState ] = useState<Boolean>(false) 
    const isMountedRef = useIsMounted();
    const { user: { selectedSoundwalkThread: { stops } } } = state

    const [present] = useIonAlert();

    const route = stops && stops.map((stop: Stop) => [stop.message.location.lng, stop.message.location.lat])
    
    useEffect(() => {
        if(!watchState) {
            present({
                cssClass: 'my-css',
                header: 'Enable Location Sharing',
                message: 'Please share your location by clicking the button in the top left corner.',
                buttons: [
                  { text: 'Ok', handler: (d) => console.log('ok pressed') },
                ],
                onDidDismiss: (e) => console.log('did dismiss'),
              })
        }
    }, [watchState])

    const onClickMarker = () => {
        setShowModal(true);
        setShowStoppingPlace(true);
        setShowMySoundwalks(false);
        setZoom(16);
    }

    const renderDrawerContent = (stop: Stop) => {
        if (showStoppingPlace) {
            return <StoppingPlace stop={stop} onDismissModal={() => setShowModal(false)} />
        } else if (showMySoundwalks) {
            return <MySoundwalks onDismissModal={() => setShowModal(false)}></MySoundwalks>;
        }
    }

    return (
        <>
            {
                locationState && <Map
                    // eslint-disable-next-line
                    style="mapbox://styles/mapbox/streets-v8"
                    zoom={[zoom]}
                    center={[locationState.lng, locationState.lat]}
                    containerStyle={{
                        height: height
                    }}
                    onStyleLoad={(map) => {
                        map.resize()
                        map.addControl(geolocation, 'top-left')
                         
                        // @ts-ignore
                        if(!geolocation._watchState) {
                            setWatchState(true)
                        }
                     
                        geolocation.on('geolocate', (event: any) => {
                            let { longitude, latitude } = event.coords

                            setLocationState({ lat: latitude, lng: longitude })
                            // @ts-ignore
                        console.log(geolocation._watchState)
                     

                        })
                    }}
                >
                    <Layer type="line" layout={lineLayout} paint={linePaint}>
                        <Feature coordinates={route} />
                    </Layer>

                    {
                        stops && <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                            {/* Check for no stops and filter out old soundwalks with no location property */}
                            {/* Also check for  null geolocations */}

                            {stops.map((stop: Stop, index: number) =>
                            (
                                stop.message.location.lng && <Feature coordinates={[stop.message.location.lng, stop.message.location.lat]}
                                    onClick={() => {
                                        onClickMarker(); setPressStop(stop); setLocationState(stop.message.location);
                                    }} key={index} />
                            )
                            )}
                        </Layer>
                    }
                </Map>
            }

            <IonModal isOpen={showModal} cssClass='my-custom-class'>
                {renderDrawerContent(pressStop)}
            </IonModal>

        </>
    );
};

export default React.memo(CreateSoundwalkMap);
