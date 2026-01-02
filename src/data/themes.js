import Constants from "expo-constants";
import { StyleSheet, Platform } from "react-native";

export const globalStyles = StyleSheet.create({
    text : {
        fontFamily : Platform.select({
            android: "Roboto",
            ios: "Arial",
            default: "System"
        })
    }
})

export const Theme_Bar = {
    backgroundColor : "#24292e",
    textColor : "white",
    textWeight : "bold",
    padding: 15 ,
    paddingTop : Constants.statusBarHeight
}

export const Profile_image = {
    width: 50,
    height: 50,
    borderRadius: 5
}

export const primaryText = {
    color: "white",
    backgroundColor: "#0366dd",
    padding: 4,
    flexGrow: 0,
    fontWeight: "bold",
    alignSelf: "flex-start",
    borderRadius: 5,
    marginTop: 4,
    marginBottom: 7
}