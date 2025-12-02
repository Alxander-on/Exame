import React from "react";
import { MusicNavigator } from "./Musicnavigator";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { useWindowDimensions } from "react-native";

export type RootDrawerNavigator = {
    MusicNavigator: undefined;
}; 
const Drawer = createDrawerNavigator<RootDrawerNavigator>();

const Navigator = () => {
    const { width } = useWindowDimensions();

    return( 
        <Drawer.Navigator
            initialRouteName="MusicNavigator"
            screenOptions={{
                headerShown: true,
                drawerType: width >= 768 ? "permanent" : "front",
                drawerPosition: "right",
                drawerStyle: {
                    backgroundColor: "rgba(255,72,208,0.3)",
                    width: width * 0.7
                }
            }}
        >
        <Drawer.Screen name="MusicNavigator" component={MusicNavigator}/>
</Drawer.Navigator>
    );
}

export const DrawerNavigator = () => {
    return <Navigator/>;
}

