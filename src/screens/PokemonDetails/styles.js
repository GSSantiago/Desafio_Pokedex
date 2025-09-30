import styled from 'styled-components/native'
import { Image as ExpoImage } from 'expo-image';
import { Divider as DividerPaper, Text as TextPaper} from 'react-native-paper'
import { SafeAreaView  } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)`
  flex: 1;
  backgroud-color: #fff;
`;

export const InfoArea = styled.View`
  flex:1;
  background-color: #fff;
  padding: 16px;
  margin-top: 24px;
  padding-top: 72px;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;

`
export const Divider = styled(DividerPaper)`
 background-color: #E5E5E5;
 width: 1;
 height: 100%;
`
export const Image = styled(ExpoImage)`
  width: 160px;
  height: 160px;
`

export const Text = styled(TextPaper)`
  font-size: 16px;
  font-family: 'Overpass_600SemiBold';
`

export const MetricWrapper = styled.View`
  flex-direction: row;
  gap: 32px;
  justify-content: center;
  margin-bottom: 24px;
`
export const LoadingWrapper = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #fff;
`;

export const StatsWrapper = styled.View`
  gap: 16px;
  margin-bottom: auto;
`
export const ImageWrapper = styled.View`
  margin-bottom: -80px;
  align-items: center;
  z-index: 1;
`

export const BadgesWrapper = styled.View`
  flex-direction: row;
  gap: 12px;
  padding: 0 16px;
  margin-top: 16px;
`




