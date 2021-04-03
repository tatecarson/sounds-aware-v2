import { AppAction } from "./actions";
import { Dispatch } from "react";

declare global {
    interface Window {
        ethereum?: any;
        walletConnect?: any;
        web3?: any;
        survey?: any;
    }
}

export interface AuthProps {
    handleLogin: () => void;
    //   handleLogin: () => Promise<void>;
}

export interface ConfigFile {
    title: string;
    logo?: string;
    threadAddress: string;
    adminWallet: string;
    spaceName: string;
}


export interface AppContext {
    state: AppState;
    dispatch: Dispatch<AppAction>;
}

export interface AppState {
    box: any;
    space: any;
    thread: any;
    user: User;
    soundwalks: ThreadObject[];
    allStops: Stop[];
    geolocation?: ILocation;
    title: string;
    logo?: string;
    threadAddress: string;
    adminWallet: string;
    spaceName: string;
}

export interface User {
    loggedIn: boolean;
    loading: boolean;
    walletAddress?: string;
    profileImg?: string;
    isAdmin?: boolean;
    did3?: string;
    selectedSoundwalk: SelectedSoundwalk;
    // TODO: make into an interface
    selectedSoundwalkThread: ISelectedSoundwalkThread
}

export interface ISelected {
    selected: string
}

export type SelectedSoundwalk = string;

export type SoundwalkName = string | any;

export interface Stop {
    author: string,
    message: {
        location: ILocation,
        name: string,
        [index: string]: any
    },
    postId: string,
    timestamp: number
}

export const initialStopsState: Stop = {
    author: "",
    message: {
        location: {
            lat: 0,
            lng: 0,
            isError: false,
            message: ''
        },
        name: '',
    },
    postId: '',
    timestamp: 0
}

export interface ThreadObject {
    author: string;
    message: {
        name: string,
        address: string,
        mapCenter?: MapCenter
    };
    postId: string;
    timestamp: number;
}

export type MapCenter = [number, number]

// This thread is the actual thread from 3box 
export interface ISelectedSoundwalkThread {
    thread: any
    stops: Stop[]
}

// default values
export const initialState: AppState = {
    box: null,
    space: null,
    thread: null,
    allStops: [],
    user: {
        loggedIn: false,
        loading: false,
        selectedSoundwalk: "Home",
        selectedSoundwalkThread: { stops: [], thread: {} as any }
    },
    soundwalks: [{
        author: '',
        message: {
            name: '',
            address: ''
        },
        postId: '',
        timestamp: 0
    }],
    title: "",
    threadAddress: "",
    adminWallet: "",
    spaceName: "",
};

export type WALLET_TYPE = "web3" | "walletConnect";

export interface ILocation {
    lat: number,
    lng: number,
    isError?: boolean,
    message?: string
}

export interface MapProps {
    height: string;
    showModal: boolean;
    setShowModal: (showModal: boolean) => void;
    showMySoundwalks: boolean;
    setShowMySoundwalks: (showMySoundwalks: boolean) => void;
    showStoppingPlace: boolean;
    setShowStoppingPlace: (showStoppingPlace: boolean) => void;
    location: ILocation | void;
    locationState: any; 
    setLocationState: any; 
}