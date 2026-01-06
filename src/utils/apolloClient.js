import { HttpLink } from "@apollo/client";
import {ApolloClient, InMemoryCache} from "@apollo/client";
import Constants from "expo-constants";
import { setContext } from "@apollo/client/link/context";

const createApolloClient = (authStorage) => {
    const authLink = setContext( async (_, {headers}) => {
        try {
            const accessToken = await authStorage.getAccessToken();
            return {
                headers : {
                    ...headers,
                    authorization: accessToken ? `Beared ${accessToken}` : ''
                }
            }
        } catch(e) {
            console.log(e);
            return {
                headers
            }
        }
    })

    const httpLink = new HttpLink({
        uri: Constants.expoConfig.extra.APOLLO_URI
    })

    return new ApolloClient({
        link: authLink.concat(httpLink),
        cache: new InMemoryCache(),
    });
}

export default createApolloClient;