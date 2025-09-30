import styled from 'styled-components/native'
import { Badge as BadgePaper } from 'react-native-paper';

const CustomBadge = styled(BadgePaper)`
   padding: 0px 8px;
   border-radius: 8px;

   background-color: ${props => props.color};

   font-size: 12px;
   text-transform: uppercase;
   font-family: 'OpenSans_400Regular';
   color: #fff;
   letter-spacing: 0.5px;
`;


export { CustomBadge };