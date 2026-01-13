type ProductImages = {
  thumbnail: string;
  large: string;
};

type BaseProduct = {
  id: number;
  name: string;
  price: number;
  images: ProductImages;
  tags: number[];
};

export type ProductListItem = BaseProduct; 

export type ProductDetails = Omit<BaseProduct, 'tags'> & {
  description: string;
  tags: Array<{ id: number; name: string; slug: string }>;
};


export type Product = ProductListItem;

export type Tag = {
  id: number;
  name: string;
};

export type OrderItem = {
  product_id: number;
  qty: number;
  item_price: number;
  item_total: number;
};

export type OrderRequest = {
  customer_first_name: string;
  customer_last_name: string;
  customer_address: string;
  customer_postcode: string;
  customer_city: string;
  customer_email: string;
  customer_phone?: string;
  order_total: number;
  order_items: OrderItem[];
};

export type OrderResponse = {
  id: number;
  order_total: number;
};
