import { View, StyleSheet, Text, Image } from "react-native";
import { globalStyles, primaryText, Profile_image } from "../data/themes";
import { formatStarsNumber } from "../data/utils";

const styles = StyleSheet.create({
    item: {
        display: "flex",
        flexDirection: "column",
        marginLeft: 20,
        marginRight: 20,
        marginBottom: 15,
    },
    firstLineItems : {
        display: "flex",
        flexDirection: "row",
        marginTop: 10,
        gap: 15,
    },
    secondLineItems : {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around"
    },
    highLightedText : {
        fontWeight: "bold"
    }
});

const RepositoryIem = ({ repoInformation }) => {
    const titles = [
        "Full name : ",
        "Description : ",
        "Language : ",
        "Stars : ",
        "Forks : ",
        "Reviews : ",
        "Rating : "
    ]
    return (
        <View style={styles.item}>
            <View style={styles.firstLineItems}>
                <Image style={Profile_image} source={{ uri: repoInformation.ownerAvatarUrl }} />
                <View style={{flexShrink: 1, flexGrow: 0}}>
                    <Text style={[{fontWeight: "bold"}, globalStyles.text]}>{repoInformation.fullName}</Text>
                    <Text style={[globalStyles.text]}>{repoInformation.description}</Text>
                    <Text style={[primaryText, globalStyles.text]}>{repoInformation.language}</Text>
                </View>
            </View>
            <View style={styles.secondLineItems}>
                <View>
                    <Text style={[styles.highLightedText, globalStyles.text]}>{formatStarsNumber(repoInformation.stargazersCount)}</Text>
                    <Text>Stars</Text>
                </View>
                <View>
                    <Text style={[styles.highLightedText, globalStyles.text]}>{formatStarsNumber(repoInformation.forksCount)}</Text>
                    <Text>Forks</Text>
                </View>
                <View>
                    <Text style={[styles.highLightedText, globalStyles.text]}>{formatStarsNumber(repoInformation.reviewCount)}</Text>
                    <Text>Reviews</Text>
                </View>
                <View>
                    <Text style={[styles.highLightedText, globalStyles.text]}>{formatStarsNumber(repoInformation.ratingAverage)}</Text>
                    <Text>Rating</Text>
                </View>
            </View>
        </View>
    )
}

export default RepositoryIem;