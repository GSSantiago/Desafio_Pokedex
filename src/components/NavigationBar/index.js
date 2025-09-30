import { Appbar } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';

import { Container, HeaderWrapper, Text } from './style';

export default function CustomNavigationBar({ navigation, route, options, back }) {
  const title = getHeaderTitle(options, route.name);

  return (
    <Container edges={['top']}>
      <HeaderWrapper >
        {back ? <Appbar.BackAction onPress={navigation.goBack} /> : null}
        <Appbar.Content title={<Text>{title}</Text>}/>
      </HeaderWrapper>
    </Container>
  ); 

}