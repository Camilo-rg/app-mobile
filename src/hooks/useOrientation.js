import { useState, useEffect, useCallback } from "react";
import * as ScreenOrientation from "expo-screen-orientation";

export const useOrientation = () => {
    const [orientation, setOrientation] = useState(null);

    const fetchInitialOrientation = useCallback(async () => {
        try {
            const currentOrientation = await ScreenOrientation.getOrientationAsync();
            setOrientation(currentOrientation);
        } catch (error) {
            console.error("Error fetching initial orientation:", error);
        }
    }, []);

    const lockVerticalOrientation = useCallback(async () => {
        try {
            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
            setOrientation(ScreenOrientation.Orientation.PORTRAIT_UP);
        } catch (error) {
            console.error("Error locking orientation:", error);
        }
    }, []);

    const lockHorizontalOrientation = useCallback(async () => {
        try {
            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
            setOrientation(ScreenOrientation.Orientation.LANDSCAPE_LEFT);
        } catch (error) {
            console.error("Error locking orientation:", error);
        }
    }, []);

    useEffect(() => {
        const subscription = ScreenOrientation.addOrientationChangeListener(({ orientationInfo }) => {
            setOrientation(orientationInfo.orientation);
        });

        fetchInitialOrientation();

        return () => {
            ScreenOrientation.removeOrientationChangeListener(subscription);
        };
    }, [fetchInitialOrientation]);

    return {
        orientation,
        lockVerticalOrientation,
        lockHorizontalOrientation,
    };
};
