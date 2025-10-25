import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';

export default function ProductPricing() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <Input
        label="Price"
        placeholder="Enter price here"
        step={'any'}
        {...register('price')}
        error={errors.price?.message as string}
        type="number"
      />
      <Input
        label="Sale Price"
        placeholder="Enter sale price here"
        step={'any'}
        {...register('salePrice')}
        error={errors.salePrice?.message as string}
        type="number"
      />
    </>
  );
}
