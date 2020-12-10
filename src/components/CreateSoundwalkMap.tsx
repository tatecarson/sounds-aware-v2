import React, { useState, useEffect } from 'react';
import { Drawer, ANCHOR } from "baseui/drawer";
import { GeolocateControl } from "mapbox-gl";
import ReactMapboxGl, { Layer, Feature } from 'react-mapbox-gl';
import appContext from "../services/appContext";
import MySoundwalks from './MySoundwalks';
import StoppingPlace from './StoppingPlace'
import './Map.css';
interface MapProps {
    height: string;
    showModal?: boolean;
    setShowModal?: any;
    showMySoundwalks: boolean;
    setShowMySoundwalks: any;
    showStoppingPlace: boolean;
    setShowStoppingPlace: any;
    location: any;
}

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

const CreateSoundwalkMap: React.FC<MapProps> = ({ height, location, showModal, setShowModal, showMySoundwalks, setShowMySoundwalks, showStoppingPlace, setShowStoppingPlace }) => {
    const { state } = React.useContext(appContext);
    const [pressStop, setPressStop] = useState()
    const [zoom, setZoom] = useState(12)
    const [locationState, setLocationState] = useState(location);
    const isMountedRef = useIsMounted();
    const { user: { selectedSoundwalkThread: { stops } } } = state

    useEffect(() => {
        if (stops.length > 0 && isMountedRef.current) {
            setLocationState({ lng: stops[0].message.location.lng, lat: stops[0].message.location.lat })
        } else if (location) {
            setLocationState({ lat: location.lat, lng: location.lng })
        }
    }, [stops, location, isMountedRef])

    const route = stops && stops.map((point: any) => [point.message.location.lng, point.message.location.lat])

    const onClickMarker = () => {
        setShowModal(true);
        setShowStoppingPlace(true);
        setShowMySoundwalks(false);
        setZoom(14);
    }

    const renderDrawerContent = (stop: any) => {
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
                    }}
                >
                    <Layer type="line" layout={lineLayout} paint={linePaint}>
                        <Feature coordinates={route} />
                    </Layer>
                    <Layer
                        type="circle"
                        id="position-marker"
                        paint={POSITION_CIRCLE_PAINT}
                    >

                        <Feature
                            coordinates={[location.lng, location.lat]}
                        />

                    </Layer>
                    {
                        stops && <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                            {/* Check for no stops and filter out old soundwalks with no location property */}
                            {/* Also check for  null geolocations */}

                            {stops.map((stop: any, index: any) =>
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
            <Drawer
                isOpen={showModal}
                autoFocus
                onClose={() => setShowModal(false)}
                anchor={ANCHOR.bottom}
            >
                {renderDrawerContent(pressStop)}
            </Drawer>
        </>
    );
};

export default CreateSoundwalkMap;
