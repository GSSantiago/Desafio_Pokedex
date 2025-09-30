import { useState, useEffect, useContext } from 'react'
import { ActivityIndicator, Share, Platform} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import { Badge, Button, InfoMetric, InfoStats } from '../../components'

import { ThemeContext } from '../../providers/ThemeProvider';

import { typeColors } from '../../constants/typesColor'

import { capitalize } from '../../utils/format';

import fetchPokeAPI, { getPokemonImage }  from '../../api/pokemon';

import { Container, InfoArea, MetricWrapper, Divider, StatsWrapper, Text ,BadgesWrapper, ImageWrapper, Image, LoadingWrapper } from './styles'

export default function PokemonDetails({ route, navigation }) {
  const { url } = route.params;

  const { setType } = useContext(ThemeContext);

  const [loading, setLoading] = useState(true);

  const [pokemon, setPokemon] = useState();

  const [buttonText, setButtonText] = useState('compartilhar');

  const getPokemon = async () => {
  setLoading(true);

  try {
    const { id, name, height, weight, stats, types } = await fetchPokeAPI(url);

    if(!id) throw Error;

    setPokemon({ id, name, height, weight, baseStats: stats, types });
    setType(types[0].type.name);
    navigation.setOptions({ title: name })

    setLoading(false);
  } catch(error) {
     navigation.navigate('Lista')
  }
}

const shareStats = async () => {
  try {
    const stats = pokemon.baseStats
      .map(item => `${capitalize(item.stat.name)}: ${item.base_stat}`)
      .join('\n');

    const message = 
      `Você sabia que o pokémon ${capitalize(pokemon.name)} tem ${pokemon.height/10}m de altura e ` +  
      `pesa ${pokemon.weight/10}kg, e os seus status base são:\n` +
      `${stats}`;

    if (Platform.OS === 'web') {
      await Clipboard.setStringAsync(message);
      setButtonText('Informações copiadas!');
      setTimeout(() => setButtonText('compartilhar'), 2000);
    } else {
      await Share.share({ message });
    }

  } catch (error) {
    Alert.alert('Erro', error.message);
  }
};


  useEffect(() => {
    getPokemon();
  }, [])

  return (
    <>
    <Container edges={['bottom']}>
        {loading ?  
          <LoadingWrapper>
              <ActivityIndicator size="large" color="#d53141" />
          </LoadingWrapper>
        :
        <>
          <BadgesWrapper>
          {pokemon.types.map(item => <Badge color={typeColors[item.type.name].primary} text={item.type.name}/>)}
          </BadgesWrapper>
          <ImageWrapper>
            <Image source={getPokemonImage(pokemon.id)}/>
          </ImageWrapper>
          <InfoArea>
            <MetricWrapper>
              <InfoMetric value={`${pokemon.height/10} m`} label="height"/>
              <Divider/>
              <InfoMetric value={`${pokemon.weight/10} kg`} label="weight"/>
            </MetricWrapper>
            <StatsWrapper>
              <Text>Base Stats</Text>
              {pokemon.baseStats.slice(0, 3).map(item => <InfoStats label={item.stat.name} value={item.base_stat}/>)}
            </StatsWrapper>
            <Button text={buttonText} onPress={shareStats}/>
          </InfoArea> 
        </>
        }
    </Container>
    </>
  );
}
