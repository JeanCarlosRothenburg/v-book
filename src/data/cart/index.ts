import { CartRepository } from './cart-repository';
import { RemoteCartRepository } from './remote';

export const cartRepository: CartRepository = new RemoteCartRepository();
