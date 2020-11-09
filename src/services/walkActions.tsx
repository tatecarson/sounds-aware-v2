import Box from "3box";
import { AppContext, ConfigFile, AppState } from '../types/app'
import { SET_CONFIG, ADD_SOUNDWALK, PICK_SOUNDWALK, DELETE_SOUNDWALK, ADD_SOUNDWALK_THREAD } from '../types/actions'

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


export const addSurvey = ({ state, dispatch }: AppContext) => async (result: any) => {
    const {
        user: { selectedSoundwalkThread: { thread } }
    } = state;

    await thread.post(result)
    const stops = await thread.getPosts()

    dispatch({
        type: ADD_SOUNDWALK_THREAD,
        value: { thread, stops }
    })
}

// TODO: remove survey 
// postId - id of the previously clicked on post
export const removeSurvey = ({ state, dispatch }: AppContext) => async (postId: any) => {
    const {
        user: { selectedSoundwalkThread: { thread, stops } }
    } = state;


    await thread.deletePost(postId)

    // TODO: add thhis to state
    console.log("removeSurvey -> thread, stops", thread, stops)

    console.log("removeSurvey -> postId", postId)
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
    // await soundwalk.post('first');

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

    const getWalkbyName = soundwalks.filter((soundwalk: any) => soundwalk.message.name === soundwalkName)
    await thread.deletePost(getWalkbyName[0].postId)

    dispatch({
        type: DELETE_SOUNDWALK,
        value: { soundwalkName },
    });

}

// Selects soundwalk from create and discover page 
export const selectSoundwalk = ({ state, dispatch }: AppContext) => async (postId: any) => {
    const { space, user, soundwalks } = state;
    let picked;

    // handles selecting by name when adding 
    if (typeof postId === 'object') {
        picked = soundwalks.filter((item: any) => item.message.name === postId.selected)
    } else {
        // if an id is padded in instead of a name
        picked = soundwalks.filter((item: any) => item.postId === postId)
    }
    // convert back from ID to name


    if (picked.length > 0) {
        const selectedSoundwalkThread = await space.joinThreadByAddress(picked[0].message.address)
        const soundwalkName = picked[0].message.name
        const stops = await selectedSoundwalkThread.getPosts();

        // add to the users state to get back later
        await space.public.set("selectedSoundwalk", postId)

        dispatch({
            type: PICK_SOUNDWALK,
            value: { soundwalkName }
        })

        dispatch({
            type: ADD_SOUNDWALK_THREAD,
            value: { thread: selectedSoundwalkThread, stops }
        })
    } else {
        // if no match is found still update the state to change the title 
        dispatch({
            type: PICK_SOUNDWALK,
            value: { postId }
        })
    }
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