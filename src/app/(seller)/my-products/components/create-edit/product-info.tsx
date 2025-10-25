'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import FormGroup from '@/components/form-group';
import cn from '@/utils/class-names';
import { Switch } from '@/components/ui/switch';

export default function ProductInfo({ className }: { className?: string }) {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <FormGroup
      title="Product Info"
      description="Add your Product info here"
      className={cn(className) + 'mt-10'}
    >

      <Controller
        name="isPremium"
        control={control}
        render={({ field: { value, onChange } }) => (
          <Switch
            label="Premium"
            className="col-span-full"
            value={value}
            checked={value}
            onChange={onChange}
            switchClassName="dark:border-gray-400 "
            handlerClassName="dark:bg-gray-400"
          />
        )}
      />
    </FormGroup>
  );
}
