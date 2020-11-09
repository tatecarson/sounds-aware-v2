import React from 'react';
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
}

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});


const CreateSoundwalkMap: React.FC<MapProps> = ({ height, showModal, setShowModal, showMySoundwalks, setShowMySoundwalks, showStoppingPlace, setShowStoppingPlace }) => {
    const { state, dispatch } = React.useContext(appContext);
    // const { user: { selectedSoundwalkThread: { stops } } } = state

    // just because stops is blank before you pick one 
    // TODO: set the selected thread by the one the user previously had open
    // console.log("stops", stops)


    const lineLayout = {
        'line-cap': 'round' as 'round',
        'line-join': 'round' as 'round'
    };

    const linePaint = {
        'line-color': '#4790E5',
        'line-width': 12
    }

    const route = [[-91.163, 30.414], [-91.161, 30.414]]

    const onClickMarker = () => {
        setShowModal(true);
        setShowStoppingPlace(true);
        setShowMySoundwalks(false);
        console.log('clicking on marker')
    }

    const renderDrawerContent = () => {
        if (showStoppingPlace) {
            return <StoppingPlace
                onDismissModal={() => setShowModal(false)}
            />
        } else if (showMySoundwalks) {
            return <MySoundwalks onDismissModal={() => setShowModal(false)}></MySoundwalks>;
        }
    }

    // TODO: display stops for chosen soundwalk here 
    return (
        <>
            <Map
                // eslint-disable-next-line
                style="mapbox://styles/mapbox/streets-v8"
                zoom={[14.37]}
                center={[-91.163, 30.414]}
                containerStyle={{
                    height: height
                }}
                onStyleLoad={(map) => map.resize()}
            // onClick={onClickMap}
            >
                <Layer type="line" layout={lineLayout} paint={linePaint}>
                    <Feature coordinates={route} />
                </Layer>
                <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                    <Feature coordinates={[-91.163, 30.414]} onClick={onClickMarker} />
                    <Feature coordinates={[-91.161, 30.414]} onClick={onClickMarker} />
                </Layer>

            </Map>
            <Drawer
                isOpen={showModal}
                autoFocus
                onClose={() => setShowModal(false)}
                anchor={ANCHOR.bottom}
            >
                {renderDrawerContent()}
            </Drawer>
        </>
    );
};

export default CreateSoundwalkMap;
