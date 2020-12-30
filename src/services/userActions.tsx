import { LOG_IN, LOG_OUT, UPDATE_AUTH } from "../types/actions";
import { WALLET_TYPE } from "../types/app"
import { AppContext, User } from "../types/app";
import Box from "3box";
import Portis from '@portis/web3';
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
        // TODO: keep benchmarking her to see why its so slow! 
        const { spaceName, threadAddress } = state;

        console.time("create box")
        const box = state.box || (await Box.create());
        await box.syncDone;
        console.timeEnd("create box")

        console.time("open space");
        await box.auth([spaceName], {
            address: walletAddress,
            provider,
        });
        const space = await box.openSpace(spaceName);
        console.timeEnd("open space");

        console.time("space sync");
        await space.syncDone;
        console.timeEnd("space sync");

        console.time("create thread")
        const thread = await space.joinThreadByAddress(threadAddress, {
            firstModerator: walletAddress
        })
        console.timeEnd("create thread")

        // NOTE: uncomment to make a new starting thread
        // const thread = await space.joinThread('soundwalks', {
        //     firstModerator: walletAddress
        // })
        // console.log("🚀 ~ file: userActions.tsx ~ line 60 ~ thread", thread)
        // const userDid3 = thread._user.DID;

        // const selectedSoundwalk = await space.public.get('selectedSoundwalk') || "Home"

        const user: User = {
            walletAddress,
            loggedIn: true,
            loading: false,
            selectedSoundwalk: "Home",
            selectedSoundwalkThread: { stops: [], thread: {} as any },
            did3: "userDid3",
        };


        dispatch({
            type: LOG_IN,
            value: {
                // box,
                // space,
                // thread,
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