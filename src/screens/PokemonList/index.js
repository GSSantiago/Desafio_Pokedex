import { ActivityIndicator, FlatList } from 'react-native';

import { ListItem, Pagination } from  '../../components'

import { usePagination } from '../../hooks/usePagination'

import { getPokemonImage } from '../../api/pokemon';

import { Container, Divider, LoadingWrapper } from './styles';

export default function PokemonList({ navigation }) {
    const {
    data,
    offset,
    loading,
    goNext,
    goPrevious,
    totalItems    
  } = usePagination();


  const renderItem = ({ item, index}) => {
    const pokemonImage = getPokemonImage(offset + index + 1);
      return (
      <ListItem 
        name={item.name} 
        imageUrl={pokemonImage} 
        onPress={() => navigation.navigate('Detalhes', {url: item.url})}/>)
  };
  return (
    <Container edges={['bottom']}>
      {loading ?   
        <LoadingWrapper>
          <ActivityIndicator size="large" color="#fff" />
        </LoadingWrapper>
       :
        <>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ItemSeparatorComponent={Divider}
          />
          <Pagination offset={offset} totalItems={totalItems} onNext={goNext} onPrev={goPrevious} />
        </>
      }
    </Container>
  );
}
