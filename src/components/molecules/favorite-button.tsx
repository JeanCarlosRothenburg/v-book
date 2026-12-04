import { IconSizes } from '@/constants/theme';
import { Book } from '@/types/book';
import { Star } from 'iconoir-react-native';
import { IconButton } from './icon-button';

type FavoriteButtonProps = {
  book: Book;
  size?: keyof typeof IconSizes;
};

export default function FavoriteButton({
  size = 'small',
}: FavoriteButtonProps) {
  return (
    <IconButton
      icon={Star}
      label="Favoritar"
      size={size}
      onPress={() => {}}
    ></IconButton>
  );
}
