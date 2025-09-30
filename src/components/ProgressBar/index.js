import { CustomProgressBar, Container } from './styles'

export default function ProgressBar({ ...props }) {
  return (
    <Container>
      <CustomProgressBar {...props} />
    </Container>
  );
}