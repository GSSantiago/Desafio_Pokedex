import styled from 'styled-components/native';
import { Text as TextPaper } from 'react-native-paper';

export const Container = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 4px 0;
`;

export const Text = styled(TextPaper)`
  font-family: 'OpenSans_400Regular';
  color: #fff;
`
