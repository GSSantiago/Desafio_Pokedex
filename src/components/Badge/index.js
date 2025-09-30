
import { CustomBadge } from './styles'

export default function Badge({size = 24, color = "#000", text = "Badge"}) {
  return (
      <CustomBadge size={size} color={color}>{text}</CustomBadge>
  );
}