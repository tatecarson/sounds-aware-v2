import Box from "3box";
import { AppContext, ConfigFile, AppState, BlogPost, ThreadObject } from '../types/app'
import { SET_CONFIG, ADD_SOUNDWALK } from '../types/actions'
import appContext from "./appContext";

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
        soundwalks,
        user: { did3, walletAddress },
    } = state;

    if (!space) {
        throw new Error("No space found. Must authenticate");
    }

    const soundwalk = await space.joinThread(soundwalkName, { firstModerator: walletAddress, members: false });

    // just doing this so I can subscribe to the thread
    await soundwalk.post('first');


    // await thread.post(soundwalkName)

    dispatch({
        type: ADD_SOUNDWALK,
        value: { soundwalk },
    });

}

export const getSubscribedSoundwalks = ({ state, dispatch }: AppContext) => async () => {
    const {
        space,
    } = state;
    console.log("getSubscribedSoundwalks -> space", space)
    const soundwalk = await space.subscribedThreads()

    // get soundwalks list 
    dispatch({
        type: ADD_SOUNDWALK,
        value: { soundwalk },
    });
}

// export const addSoundwalktoSpace = ({ state, dispatch }: AppContext) => async () => {
//     const { space, thread, soundwalks } = state;
//     // add a list of thread names to the space
//     // FIXME: not updating with only one item
//     // also, this is replacing the old names instead of adding to them

//     await space.public.set("soundwalks", JSON.stringify(soundwalks))

// }

export const removeSoundwalk = ({ state, dispatch }: AppContext) => async (soundwalkName: string) => {
    const {
        space,
        moderatorNames,
        user: { did3 },
    } = state;

    await space.unsubscribeThread(soundwalkName)
}

export const getSurvey = ({ state, dispatch }: AppContext) => async () => {
    console.log('hit this function!!')
    const {
        thread,
        space,
        moderatorNames,
        soundwalks,
        user: { did3 },
    } = state;

    console.log("state", state)

    // const subscribed = await space.subscribedThreads()
    // console.log("subscribed threads: ", subscribed)

    // // get soundwalks list 
    // dispatch({
    //     type: ADD_SOUNDWALK,
    //     value: { subscribed },
    // });

    // const soundwalkNames = await space.public.get("soundwalks");
    // NOTE: THIS IS WORKINGGGGG 
    // TODO: take this list of names and populate the draw with the acutal names 
    // const soundwalkNames = await thread.getPosts();
    // console.log("getSurvey -> soundwalkNames", soundwalkNames)

    // return soundwalkNames;
}