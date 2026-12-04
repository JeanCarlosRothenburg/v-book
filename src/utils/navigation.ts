import { router } from 'expo-router';

export function openBookDetails(id: string) {
  //router.push({ pathname: '/book/[id]', params: { id } });
  router.push({ pathname: '/book/[id]', params: { id } });
}

export function openReader(id: string) {
  router.push({ pathname: '/reader/[id]', params: { id } });
}

export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}
