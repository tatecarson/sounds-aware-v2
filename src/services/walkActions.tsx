import Box from "3box";
import { AppContext, ConfigFile, AppState, BlogPost, ThreadObject } from '../types/app'
import { SET_CONFIG, ADD_POST, SET_POSTS, SET_MODERATOR_NAMES } from '../types/actions'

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

// THIS IS working!!! 
// TODO: figure out how to organize the data
// threads or space is better? 

export const addSurvey = ({ state, dispatch }: AppContext) => async () => {
    console.log('hit this function!!')
    const {
        thread,
        space,
        moderatorNames,
        user: { did3 },
    } = state;
    console.log("state", state)
    const timestamp = msToSec(new Date().getTime());

    await thread.post(JSON.stringify(timestamp));
    await space.private.set("drafts", JSON.stringify('HELLOOOOOOO'));

}

export const getSurvey = ({ state, dispatch }: AppContext) => async () => {
    console.log('hit this function!!')
    const {
        thread,
        space,
        moderatorNames,
        user: { did3 },
    } = state;
    console.log("state", state)


    const posts = await thread.getPosts();
    const drafts = await space.private.get("drafts");

    return { posts, drafts };
}