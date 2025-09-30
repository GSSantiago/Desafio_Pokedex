import { CustomButton, Text } from './styles';

export default function Button({ text = "Button", ...props}) {
  return (
    <CustomButton mode="contained" activeOpacity={0.5} {...props}> 
      <Text>{text}</Text>
    </CustomButton>
  );
}