import { View, StyleSheet, Pressable, Text } from "react-native";
import Constants from "expo-constants";
import { Theme_Bar } from "../data/themes";

const styles = StyleSheet.create({
    container : {
        paddingTop: Theme_Bar.paddingTop,
        backgroundColor: Theme_Bar.backgroundColor,
        padding: Theme_Bar.padding
    },
    tabText : {
        color: Theme_Bar.textColor,
        fontWeight: Theme_Bar.textWeight
    }
});

const AppBar = () => {
    return (
        <View style={styles.container}>
            <Pressable>
                <Text style={styles.tabText}>Repositories</Text>
            </Pressable>
        </View>
    )
}

export default AppBar;