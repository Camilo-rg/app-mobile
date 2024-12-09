import React, { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { useOrientation } from "../../hooks/useOrientation";

export const ScreenWrapper = ({ orientation, Component, ...props }) => {
    const { lockVerticalOrientation, lockHorizontalOrientation } = useOrientation();
    const navigation = useNavigation();

    useEffect(() => {
        const setOrientation = () => {
            if (orientation === "PORTRAIT") {
                lockVerticalOrientation();
            } else if (orientation === "LANDSCAPE") {
                lockHorizontalOrientation();
            }
        };

        setOrientation();

        const unsubscribe = navigation.addListener("focus", setOrientation);

        return unsubscribe;
    }, [orientation, lockVerticalOrientation, lockHorizontalOrientation, navigation]);

    return <Component {...props} />;
};

export default ScreenWrapper;
