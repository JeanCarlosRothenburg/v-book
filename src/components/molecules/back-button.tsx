import { IconSizes } from '@/constants/theme';
import { goBack } from '@/utils/navigation';
import { NavArrowLeft } from 'iconoir-react-native';
import { IconButton } from './icon-button';

type BackButtonProps = {
  size?: keyof typeof IconSizes;
};

export default function BackButton({ size = 'small' }: BackButtonProps) {
  return (
    <IconButton
      icon={NavArrowLeft}
      label="Voltar"
      size={size}
      onPress={goBack}
    ></IconButton>
  );
}
