import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';

export default function InventoryTracing() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <Input
      type="number"
      label="Stock"
      className={`col-span-full`}
      placeholder="Enter stock here"
      {...register('stock')}
      error={errors?.stock?.message as string}
    />
  );
}
