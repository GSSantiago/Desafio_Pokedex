import { Item, Image, Text } from './styles'; 

export default function ListItem({name = "Pokémon", imageUrl, ...props }) {

 return(
   <Item
    title={<Text>{name}</Text>}
    left={() => <Image source={imageUrl} />}
    {...props}
  />
 )
}
