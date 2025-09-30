import { Container, Label, Value } from './styles';
import ProgressBar from '../ProgressBar'; 

export default function InfoStats({ label = 'Stats', value = 100, max = 255 }) {

  const progressRatio = value / max;

  return (
    <Container>
      <Label>{label}</Label>
      <ProgressBar progress={progressRatio} />
      <Value>{value}</Value>
    </Container>
  );
}