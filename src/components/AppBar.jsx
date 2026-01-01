import { View, StyleSheet, Pressable, Text } from "react-native";
import { Link } from "react-router-native";
import Constants from "expo-constants";
import { Theme_Bar } from "../data/themes";

const styles = StyleSheet.create({
    container: {
        paddingTop: Theme_Bar.paddingTop,
        backgroundColor: Theme_Bar.backgroundColor,
        padding: Theme_Bar.padding,
        display: "flex",
        flexDirection: "row",
        gap: 15
    },
    tabText: {
        color: Theme_Bar.textColor,
        fontWeight: Theme_Bar.textWeight
    }
});

const AppBar = () => {
    return (
        <View style={styles.container}>
            <Link to="/">
                <Text style={styles.tabText}>Repositories</Text>
            </Link>
            <Link to="/signin" >
                <Text style={styles.tabText}>Sign in</Text>
            </Link>
        </View>
    )
}

export default AppBar;