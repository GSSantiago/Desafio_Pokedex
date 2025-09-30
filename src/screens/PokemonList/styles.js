import styled from 'styled-components/native'
import { SafeAreaView  } from 'react-native-safe-area-context';

import { Divider as DividerPaper } from 'react-native-paper';

export const Container = styled(SafeAreaView)`
   flex: 1;
   padding: 8px 8px 0; 
   background-color: #D53141; 
`;

export const Divider = styled(DividerPaper)`
  margin: 4px 0;
`

export const LoadingWrapper = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

