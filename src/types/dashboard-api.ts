export interface DashboardResponse {
  monthly_sales: {
    current_month_sales: number;
    percentage_change: number;
  };
  weekly_orders: {
    current_week_orders: number;
    percentage_change: number;
  };
  partner_products: {
    total_products: number;
    active_products: number;
  };
  low_stock_products: {
    partner_product_id: number;
    product_id: number;
    product_name: string;
    brand: string;
    stock_quantity: number;
  }[];
  recent_orders: {
    id: number;
    order_id: string;
    customer_name: string;
    product_name: string;
    status: string;
  }[];
  alerts: {
    best_selling_low_stock: any;
    best_selling: {
      partner_product_id: number;
      product_id: number;
      product_name: string;
      current_stock: number;
      message: string;
    }[];
    inactive_product: any[];
    seasonal_marketing: any[];
  };
}
