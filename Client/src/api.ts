import axios from 'axios';

// Central API instance configured with the correct backend port (3000)
// and credentials inclusion for cookie session storage.
export const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true,
});

export interface OrderInput {
  items: Array<{
    product: string;
    quantity: number;
  }>;
  customerDetails: {
    name: string;
    phone: string;
    address: string;
  };
}

export interface ProductInput {
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}
