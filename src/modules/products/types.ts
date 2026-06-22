export type FulfillmentType = "ON_DEMAND" | "LOCAL_STOCK";

export type ProductSummary = {
  slug: string;
  name: string;
  description: string;
  category: string;
  price: number;
  marginPercent: number;
  fulfillmentType: FulfillmentType;
  stockAvailable: number;
  supplierName: string;
};
