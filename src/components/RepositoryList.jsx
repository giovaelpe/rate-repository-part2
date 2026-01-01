import { FlatList, View, StyleSheet } from 'react-native';
import { repositories } from '../data/repositories';
import RepositoryIem from './RepositoryItem';

const styles = StyleSheet.create({
  separator: {
    height: 10,
    backgroundColor: "#e1e5e8"
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryList = () => {
  return (
    <FlatList
      data={repositories}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({item}) => <RepositoryIem repoInformation={item}/>}
      keyExtractor={item => item.id}
    />
  );
};

export default RepositoryList;