import React, { useState, useEffect } from 'react';
import { Drawer, ANCHOR } from "baseui/drawer";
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

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});

const CreateSoundwalkMap: React.FC<MapProps> = ({ height, location, showModal, setShowModal, showMySoundwalks, setShowMySoundwalks, showStoppingPlace, setShowStoppingPlace }) => {
    const { state } = React.useContext(appContext);
    const [pressStop, setPressStop] = useState()
    const [zoom, setZoom] = useState(12)
    const { user: { selectedSoundwalkThread: { stops } } } = state
    console.log("🚀 ~ file: CreateSoundwalkMap.tsx ~ line 31 ~ stops", stops)

    const [locationState, setLocationState] = useState(location);

    const filteredStops = stops.filter((stop: any) => stop.message !== "first")

    // NOTE: the way this is setup it won't display if a stop has a "first" post but its ok
    // because those are all old and no one will create those 
    // TODO: update this with the filtered stops 
    useEffect(() => {
        if (stops.length && stops[0].message.location) {
            // for the stops with no "first"
            setLocationState({ lng: stops[0].message.location.lng, lat: stops[0].message.location.lat })
        }
        // else if (stops.length && stops[0].message === "first") {
        // to filter out the "first" posts
        // setLocationState({ lng: stops[1].message.location.lng, lat: stops[1].message.location.lat })
        // } 
        else {
            // if no stops at all start at current location 
            setLocationState(location)
        }
    }, [stops, location])

    const lineLayout = {
        'line-cap': 'round' as 'round',
        'line-join': 'round' as 'round'
    };

    const linePaint = {
        'line-color': '#4790E5',
        'line-width': 12
    }

    const route = filteredStops.map((point: any) => [point.message.location.lng, point.message.location.lat])
    console.log("🚀 ~ file: CreateSoundwalkMap.tsx ~ line 63 ~ route", route)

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
                    onStyleLoad={(map) => map.resize()}
                >
                    <Layer type="line" layout={lineLayout} paint={linePaint}>
                        <Feature coordinates={route} />
                    </Layer>
                    {
                        stops && <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                            {/* Check for no stops and filter out old soundwalks with no location property */}
                            {/* Also check for  null geolocations */}
                            {stops.length > 0 && stops[0].message.hasOwnProperty('location') && filteredStops.map((stop: any, index: any) =>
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
