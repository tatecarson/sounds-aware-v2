import { AppContext, User } from "../types/app";
import { LOG_IN, LOG_OUT, UPDATE_AUTH } from "../types/actions";

import Box from "3box";
import Portis from '@portis/web3';
import { WALLET_TYPE } from "../types/app"
import Web3 from 'web3';

export const login = ({ state, dispatch }: AppContext) => async (
    walletType: WALLET_TYPE
) => {
    dispatch({ type: UPDATE_AUTH });
    const windowObj = window as any;
    console.log("start auth");
    console.time("finish login");
    try {
        const portis = new Portis('64aa1dcd-6bad-4089-897d-3267633c771a', 'rinkeby');

        if (window.ethereum) {
            // Use MetaMask provider
            window.web3 = new Web3(window.ethereum);
        } else {
            window.web3 = new Web3(portis.provider)
        }

        const provider =
            windowObj.web3.currentProvider ||
            windowObj.ethereum

        const walletAddress = (await provider.enable())[0];

        if (!walletAddress) {
            throw new Error("No wallet address found");
        }

        const { spaceName, threadAddress } = state;

        console.time("create box")
        // const box = state.box || (await Box.create());
        const box = await Box.openBox(walletAddress, provider)
        await box.syncDone;
        console.timeEnd("create box")

        console.time('open space')
        // NOTE: opening the real space takes forever, but this one is quick

        const space = await box.openSpace(spaceName);
        await space.syncDone
        console.timeEnd('open space')

        console.time("create thread")
        const thread = await space.joinThreadByAddress(threadAddress)
        console.timeEnd("create thread")

        // NOTE: uncomment to make a new starting thread
        // const thread = await space.joinThread('soundwalks-new', {
        //     firstModerator: walletAddress,
        //     members: false
        // })
        console.log("🚀 ~ file: userActions.tsx ~ line 59 ~ thread", thread)
        
        const userDid3 = thread._user.DID;

        console.time("join soundwalk space")
        const selectedSoundwalk = await space.public.get('selectedSoundwalk') || "Home"
        console.timeEnd("join soundwalk space")

        const user: User = {
            walletAddress,
            loggedIn: true,
            loading: false,
            selectedSoundwalk,
            selectedSoundwalkThread: { stops: [], thread: {} as any },
            did3: userDid3
        };


        dispatch({
            type: LOG_IN,
            value: {
                box,
                space,
                thread,
                user,
            },
        });

        return user as User;
    } catch (error) {
        console.error(error);
        await logout({ state, dispatch })();
        return { loggedIn: false, loading: false, walletAddress: "" };
    }
};

export const logout = ({ state, dispatch }: AppContext) => async () => {
    dispatch({ type: UPDATE_AUTH });
    const { box } = state;
    if ((window as any).walletConnect) {
        window.walletConnect.close();
    }
    await box.logout();
    dispatch({ type: LOG_OUT });
};