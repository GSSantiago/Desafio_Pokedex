import styled from 'styled-components/native'
import { List } from 'react-native-paper';
import { Text as TextPaper } from 'react-native-paper';
import { Image as ExpoImage } from 'expo-image';

export const Item = styled(List.Item)`
  border-radius: 8px;
  background-color: #f1f1f1;
  padding: 0px 8px;

`

export const Image = styled(ExpoImage)`
  width: 48px;
  height: 48px;
`

export const Text = styled(TextPaper)`
  text-transform: capitalize;
  font-family: 'Overpass_600SemiBold';
  color: #000;
`



