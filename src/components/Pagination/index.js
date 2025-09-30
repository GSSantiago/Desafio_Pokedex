import { IconButton } from 'react-native-paper';
import { Container, Text} from './styles';

import { ITEMS_PER_PAGE } from '../../constants/pagination';

export default function Pagination({ offset, totalItems, onPrev, onNext }) {

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const currentPage = Math.floor(offset / ITEMS_PER_PAGE) + 1;

  return (
    <Container>
      <IconButton
        icon="chevron-left"
        size={24}
        onPress={onPrev}
        disabled={currentPage <= 1}
        color="#fff"
      />
      <Text>{`${currentPage} / ${totalPages}`}</Text>
      <IconButton
        icon="chevron-right"
        size={24}
        onPress={onNext}
        disabled={currentPage >= totalPages}
        color="#fff"
      />
    </Container>
  );
}
