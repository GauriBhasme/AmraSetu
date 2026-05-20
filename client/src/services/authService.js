//USE ALL THESE IN FRONTEND WHEN IT WILL BUILT
import { auth } from "./firebase";
import { signInAnonymously } from "firebase/auth";

import {
    RecaptchaVerifier,
    signInWithPhoneNumber
} from "firebase/auth";

import { auth } from "./firebase";

export const anonymousLogin = async () => {
    const result = await signInAnonymously(auth);
    return result.user;
};



export const sendOTP = async (phoneNumber) => {

    window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
            size: "invisible"
        }
    );

    const appVerifier = window.recaptchaVerifier;

    const confirmationResult = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
    );

    return confirmationResult;
};

import { signOut } from "firebase/auth";
import { auth } from "./firebase";

export const logoutUser = async () => {

    await signOut(auth);

};