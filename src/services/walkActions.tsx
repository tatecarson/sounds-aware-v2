import Box from "3box";
import { AppContext, ConfigFile, AppState } from '../types/app'
import { SET_CONFIG, ADD_SOUNDWALK, PICK_SOUNDWALK } from '../types/actions'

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

    // TODO: tried to add the display name in but it conflicts with loading the thread during login
    // I will just use lowercase names for now i guess 
    const soundwalk = await space.joinThread(soundwalkName, { firstModerator: walletAddress, members: false });

    // just doing this so I can subscribe to the thread
    await soundwalk.post('first');

    // post to the soundwalk list!
    const soundwalks = { address: soundwalk.address, name: soundwalkName }
    await thread.post(soundwalks)

    dispatch({
        type: ADD_SOUNDWALK,
        value: { soundwalks },
    });

}

export const removeSoundwalk = ({ state, dispatch }: AppContext) => async (soundwalkName: string) => {
    const {
        space,
        moderatorNames,
        user: { did3 },
    } = state;

    await space.unsubscribeThread(soundwalkName)
}

export const selectSoundwalk = ({ state, dispatch }: AppContext) => async (soundwalkName: any) => {
    const { space, user } = state;

    dispatch({
        type: PICK_SOUNDWALK,
        value: { soundwalkName }
    })
}

export const getSurvey = ({ state, dispatch }: AppContext) => async () => {
    const {
        thread,
        space,
        moderatorNames,
        soundwalks,
        user: { did3 },
    } = state;

    console.log("state", state)

    const soundwalksList = await thread.getPosts()
}