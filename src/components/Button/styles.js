import styled from 'styled-components/native'

import { Button as ButtonPaper, Text as TextPaper } from 'react-native-paper';


const CustomButton = styled(ButtonPaper)``;

const Text = styled(TextPaper)`
  color: #fff;
  font-family: 'OpenSans_600SemiBold';

  text-transform: capitalize;
  font-size: 16px;
`


export { CustomButton, Text };