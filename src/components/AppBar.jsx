import { View, StyleSheet, Text, ScrollView } from "react-native";
import { Link } from "react-router-native";
import { globalStyles, Theme_Bar } from "../data/themes";

const styles = StyleSheet.create({
    container: {
        paddingTop: Theme_Bar.paddingTop,
        backgroundColor: Theme_Bar.backgroundColor,
        padding: Theme_Bar.padding,
        display: "flex",
        flexDirection: "row",
    },
    tabText: {
        color: Theme_Bar.textColor,
        fontWeight: Theme_Bar.textWeight,
        marginLeft: 15
    }
});

const AppBar = () => {
    return (
        <View style={styles.container}>
            <ScrollView horizontal>
                <Link to="/">
                    <Text style={[styles.tabText, globalStyles.text]}>Repositories</Text>
                </Link>
                <Link to="/signin" >
                    <Text style={[styles.tabText, globalStyles.text]}>Sign in</Text>
                </Link>
            </ScrollView>
        </View>
    )
}

export default AppBar;