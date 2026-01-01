import { View, StyleSheet, Text } from "react-native";

const styles = StyleSheet.create({
    item :{
        display: "flex",
        flexDirection: "column"
    },
    itemLine : {
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap"
    },
    titleLine : {
        fontWeight: "bold"
    }
});

const RepositoryIem = ({repoInformation}) => {
    const data = [...Object.values(repoInformation)];
    data.shift();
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
            {
                titles.map((i,k) => {
                    return (
                        <View style={styles.itemLine} key={k}>
                            <Text style={styles.titleLine}>{i}</Text>
                            <Text>{data[k]}</Text>
                        </View>
                    )
                })
            }
        </View>
    )
}

export default RepositoryIem;