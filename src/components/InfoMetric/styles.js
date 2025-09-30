import styled from 'styled-components/native'
import { Text as TextPaper} from 'react-native-paper'

const Container = styled.View`
   gap: 8px;
`;

const Label = styled(TextPaper)`
   font-size: 12px;
   text-align: center;
   letter-spacing: 1px;
   text-transform: uppercase;
   font-family: 'OpenSans_400Regular'
`;

const Value = styled(TextPaper)`
   font-size: 32px;
   text-align: center;
   text-transform: lowercase;
   font-family: 'Overpass_600SemiBold';
`;

export { Label, Container, Value };