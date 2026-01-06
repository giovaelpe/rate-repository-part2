import { View, StyleSheet, Text, ScrollView, Pressable } from "react-native";
import { Link } from "react-router-native";
import { globalStyles, Theme_Bar } from "../data/themes";
import { useQuery } from "@apollo/client/react";
import { ME } from "../graphql/queries";
import authStorage from "../hooks/useAuthStorage";
import { useApolloClient } from "@apollo/client/react";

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
    const useAuthStorage = authStorage();
    const {data, error, loading} = useQuery(ME);
    const apolloClient = useApolloClient();
    
    const  singOut = async () => {
        await useAuthStorage.removeAccessToken();
        apolloClient.resetStore();
        apolloClient.refetchQueries();
    }
    if(error){
        return <Text>Error en graphql</Text>
    }
    if(loading){
        return <Text>Loading...</Text>
    }

    return (
        <View style={styles.container}>
            <ScrollView horizontal>
                <Link to="/">
                    <Text style={[styles.tabText, globalStyles.text]}>Repositories</Text>
                </Link>
                {
                    data.me? <Pressable onPress={singOut}><Text style={[styles.tabText, globalStyles.text]}>Sing out</Text></Pressable> : <Link to="/signin" >
                    <Text style={[styles.tabText, globalStyles.text]}>Sign in</Text>
                </Link>
                }
            </ScrollView>
        </View>
    )
}

export default AppBar;