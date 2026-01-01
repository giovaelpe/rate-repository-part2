import { Text, StyleSheet, View } from "react-native";
import RepositoryList from "./RepositoryList";
import AppBar from "./AppBar";

const styles = StyleSheet.create({
    titleApp : {
        textAlign: "center"
    }
});

const Main = () => {
    return (
        <View>
            <AppBar />
            <RepositoryList />
        </View>
    );
}

export default Main;