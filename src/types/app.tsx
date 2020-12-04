import { Dispatch } from "react";
import { AppAction } from "./actions";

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
    theme: {
        primary: string;
        secondary: string;
        background: string;
    };
    domain: string;
    threadAddress: string;
    adminWallet: string;
    spaceName: string;
    // socials: TemplateSocials;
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
    posts?: BlogPost[];
    soundwalks?: any;
    allStops?: any;
    geolocation?: number;
    // theme: Theme;
    domain: string;
    title: string;
    logo?: string;
    threadAddress: string;
    adminWallet: string;
    moderators: string[]; // did3:...
    moderatorNames?: { [key: string]: string }; // {"did3:...": "User Name"}
    spaceName: string;
    // socials: TemplateSocials;
}

export interface User {
    loggedIn: boolean;
    loading: boolean;
    walletAddress?: string;
    profileImg?: string;
    bookmarksSpace?: any;
    isAdmin?: boolean;
    did3?: string;
    selectedSoundwalk?: string;
    selectedSoundwalkThread?: any;
}

export interface ThreadObject {
    author: string;
    message: string;
    postId: string;
    timestamp: number;
}


export interface BlogPost {
    title: string;
    description: string;
    tags: string[];
    body: string;
    threadData?: ThreadObject;
}

// default values
export const initialState: AppState = {
    box: null,
    space: null,
    thread: null,
    user: {
        loggedIn: false,
        loading: false,
        selectedSoundwalk: "Home",
        selectedSoundwalkThread: { stops: [""], thread: null }
    },
    posts: undefined,
    soundwalks: [""],
    domain: "",
    title: "",
    threadAddress: "",
    adminWallet: "",
    moderators: [""],
    spaceName: "",
    // socials: {
    //   hasWebsite: false,
    //   hasFacebook: false,
    //   hasInstagram: false,
    //   hasLinkedIn: false,
    //   hasMedium: false,
    //   hasTelegram: false,
    //   hasTwitter: false,
    //   hasYouTube: false,
    //   website: "",
    //   facebook: "",
    //   instagram: "",
    //   linkedIn: "",
    //   medium: "",
    //   telegram: "",
    //   twitter: "",
    //   youTube: "",
    //   iconColor: "#FFFFFF",
    // },
};

export type WALLET_TYPE = "web3" | "walletConnect";
