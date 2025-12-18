export type LineChartItem = {
  month: string;
  revenue: number;
};

export type PieChartItem = {
  category: string;
  percentage: number;
};

export type PartnerFinanceResponse = {
  current_balance: number;
  this_month_revenue: {
    balance: number;
    change: number;
  };
  next_payout: number;
  last_payout: number;
  reserved_amount: number;
  line_chart: LineChartItem[];
  pie_chart: PieChartItem[];
};