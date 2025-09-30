import styled from 'styled-components/native';
import { Text as TextPaper} from 'react-native-paper'

export const Container = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const Label = styled(TextPaper)`
  min-width: 52px;

  font-size: 14px;

  text-transform: capitalize;
  font-family: 'OpenSans_400Regular';

`;

export const Value = styled(TextPaper)`
  min-width: 24px;

  text-align: right;
  font-size: 14px;
  font-weight: 500;
  font-family: 'OpenSans_600SemiBold';
`;
