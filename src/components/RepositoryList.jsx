import { FlatList, View, StyleSheet, Text } from 'react-native';
import RepositoryIem from './RepositoryItem';
import {useQuery} from '@apollo/client/react';
import {GET_REPOSITORIES} from '../graphql/queries.js'

const styles = StyleSheet.create({
  separator: {
    height: 10,
    backgroundColor: "#e1e5e8"
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryList = () => {

  const {data, error, loading} = useQuery(GET_REPOSITORIES, {
    fetchPolicy: 'cache-and-network'
  });

  if(error) {
    return (<Text>
      Ha habido un error grave en Graphql
    </Text>)
  }

  if(loading) {
    return (<Text>Loading...</Text>)
  }

  const repositoryNodes = data? data.repositories.edges.map(edge => edge.node) : [];
  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({item}) => <RepositoryIem repoInformation={item}/>}
      keyExtractor={item => item.id}
    />
  );
};

export default RepositoryList;