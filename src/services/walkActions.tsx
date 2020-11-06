import Box from "3box";
import { AppContext, ConfigFile, AppState } from '../types/app'
import { SET_CONFIG, ADD_SOUNDWALK, PICK_SOUNDWALK, DELETE_SOUNDWALK } from '../types/actions'

export const initApp = ({ state, dispatch }: AppContext) => async () => {
    const boxPromise = Box.create();
    const configPromise: Promise<ConfigFile> = fetch(
        `${process.env.PUBLIC_URL}/config.json`
    ).then((res) => res.json());
    const [config, box] = await Promise.all([configPromise, boxPromise]);

    const newState: AppState = {
        ...state,
        ...config,
        box,
    };

    dispatch({
        type: SET_CONFIG,
        value: newState,
    });

};

const msToSec = (a: number) => (a - (a % 1000)) / 1000;

export const addSurvey = ({ state, dispatch }: AppContext) => async () => {

    const {
        moderatorNames,
        user: { did3 },
    } = state;

    console.log("addSurvey -> state", state)
}

export const addSoundwalk = ({ state, dispatch }: AppContext) => async (soundwalkName: any) => {

    const {
        thread,
        space,
        user: { did3, walletAddress },
    } = state;

    if (!space) {
        throw new Error("No space found. Must authenticate");
    }

    // Join new soundwalk when first created
    const soundwalk = await space.joinThread(soundwalkName, { firstModerator: walletAddress, members: false });
    await soundwalk.post('first');

    // post to the soundwalk list!
    // center - draw the map from this coordinate 
    await thread.post({ address: soundwalk.address, name: soundwalkName, mapCenter: [-91.163, 30.414] })

    // get what you just posted to add formatted bit to state
    const soundwalks = await thread.getPosts()

    dispatch({
        type: ADD_SOUNDWALK,
        value: { soundwalks },
    });
}

export const removeSoundwalk = ({ state, dispatch }: AppContext) => async (soundwalkName: any) => {
    const {
        soundwalks,
        thread,
        user: { did3 },
    } = state;

    // TODO: remove by id
    const getWalkbyName = soundwalks.filter((soundwalk: any) => soundwalk.message.name === soundwalkName)
    await thread.deletePost(getWalkbyName[0].postId)

    dispatch({
        type: DELETE_SOUNDWALK,
        value: { soundwalkName },
    });

}

// Selects soundwalk from create and discover page 
// TODO: actually maybe match by the id, not the name so you don't have dupes?
export const selectSoundwalk = ({ state, dispatch }: AppContext) => async (postId: any) => {
    const { space, user, soundwalks } = state;

    // convert back from ID to name
    const picked = soundwalks.filter((item: any) => item.postId === postId)


    const selectedSoundwalkThread = await space.joinThreadByAddress(picked[0].message.address)
    const soundwalkName = picked[0].message.name

    console.log("selectSoundwalk -> soundwalkName", soundwalkName)

    // TODO: write this to state 
    dispatch({
        type: PICK_SOUNDWALK,
        value: { soundwalkName }
    })
}

export const getSurvey = ({ state, dispatch }: AppContext) => async () => {
    const {
        thread,
        soundwalks,
        user: { did3 },
    } = state;

    console.log("state", state)

    const soundwalksList = await thread.getPosts()
}