import React, { useState } from 'react';
import { Drawer, ANCHOR } from "baseui/drawer";
import ReactMapboxGl, { Layer, Feature } from 'react-mapbox-gl';

import MySoundwalks from './MySoundwalks';
import StoppingPlace from './StoppingPlace'

import './Map.css';

interface MapProps {
    height: string;
}

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});


const CreateSoundwalkMap: React.FC<MapProps> = ({ height }) => {

    const [showModal, setShowModal] = useState(false);
    const [showStoppingPlace, setShowStoppingPlace] = useState(false);
    const [showMySoundwalks, setShowMySoundwalks] = useState(false);

    const lineLayout = {
        'line-cap': 'round' as 'round',
        'line-join': 'round' as 'round'
    };

    const linePaint = {
        'line-color': '#4790E5',
        'line-width': 12
    }

    const route = [[-91.163, 30.414], [-91.161, 30.414]]

    let drawerContent;

    const onClickMarker = () => {
        setShowModal(true);
        // setShowStoppingPlace(true);
        // setShowMySoundwalks(false);
        drawerContent = <StoppingPlace
            onDismissModal={() => setShowModal(false)}
        />
    }

    const onClickMap = () => {
        setShowModal(true);
        drawerContent = <MySoundwalks onDismissModal={() => setShowModal(false)}></MySoundwalks>;

        // setShowMySoundwalks(true);
        // setShowStoppingPlace(false);
    }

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
                onClick={onClickMap}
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
                {drawerContent
                    // showMySoundwalks ?
                    //     <MySoundwalks onDismissModal={() => setShowModal(false)}></MySoundwalks> :
                    //     <StoppingPlace
                    //         onDismissModal={() => setShowModal(false)}
                    //     />
                }

            </Drawer>
        </>
    );
};

export default CreateSoundwalkMap;
