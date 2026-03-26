import { CartItems } from './cartitem';

export interface Order {
  _id?: string;
  items: CartItems[];
  paymentType: string;
  address: any;
  date: Date;
  totalAmount: number;
  status?: string;
}
