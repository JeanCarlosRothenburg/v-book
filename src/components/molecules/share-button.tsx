import { IconSizes } from '@/constants/theme';
import { Book } from '@/types/book';
import * as Linking from 'expo-linking';
import { ShareAndroid, ShareIos } from 'iconoir-react-native';
import { Platform, Share } from 'react-native';
import { IconButton } from './icon-button';

type ShareButtonProps = {
  book: Book;
  size?: keyof typeof IconSizes;
};

export default function ShareButton({
  book,
  size = 'small',
}: ShareButtonProps) {
  const icon = Platform.select({ ios: ShareIos, android: ShareAndroid });
  async function shareBook(id: string, title: string) {
    const url = Linking.createURL(`/book/${id}`);
    await Share.share({ message: `${title}: ${url}` });
  }
  return (
    <IconButton
      icon={icon}
      label="Compartilhar livro"
      size={size}
      onPress={() => shareBook(book.id, book.title)}
    />
  );
}
