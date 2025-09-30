import { Container, Value, Label } from './styles';

export default function InfoMetric({ value = '0.0 m', label = 'Metric' }) {
  return (
    <Container>
      <Value>{value}</Value>
      <Label>{label}</Label>
    </Container>
  );
}
