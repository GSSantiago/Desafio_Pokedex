import styled from 'styled-components/native'

import { Appbar, Text as TextPaper } from 'react-native-paper';

import { SafeAreaView  } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)`
   background-color: #fff;
`
export const HeaderWrapper = styled(Appbar.Header)`
  background-color: #fff;
  text-transform: capitalize;
  align-items: center;
`

export const Text = styled(TextPaper)`
    font-family: 'Overpass_600SemiBold';
    color: #000;
`