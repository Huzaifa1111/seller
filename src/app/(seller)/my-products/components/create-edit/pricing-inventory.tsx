import FormGroup from '@/components/form-group';
import cn from '@/utils/class-names';
import InventoryTracing from './inventory-tracking';
import ProductAvailability from './product-availability';
import ProductInfo from './product-info';
import ProductPricing from './product-pricing';

interface PricingInventoryProps {
  className?: string;
}

export default function PricingInventory({ className }: PricingInventoryProps) {
  return (
    <>
      <FormGroup
        title="Pricing"
        description="Add your product pricing here"
        className={cn(className)}
      >
        <ProductPricing />
      </FormGroup>
      <FormGroup
        title="Stock"
        description="Add your product stock info here"
        className={cn(className)}
      >
        <InventoryTracing />
      </FormGroup>
      <FormGroup
        title="Status"
        description="Add your product status info here"
        className={cn(className)}
      >
        <ProductAvailability />
      </FormGroup>
      {/* <ProductInfo /> */}
    </>
  );
}
