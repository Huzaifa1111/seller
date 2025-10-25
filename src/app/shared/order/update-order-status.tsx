'use client';

import { PiXBold } from 'react-icons/pi';
import { Controller, useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title } from '@/components/ui/text';
import { Loader } from '@/components/ui/loader';
import { z } from 'zod';
import { Modal } from 'rizzui';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import dynamic from 'next/dynamic';
import SelectLoader from '@/components/loader/select-loader';
import { useUpdateOrderStatusMutation } from '@/services/order';
import { Password } from '@/components/ui/password';

const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

export const statusOption: any = [
  { name: "pending" },
  { name: "processing" },
  { name: "completed" },
  { name: "cancelled" },
  { name: "refunded" },
];

export const orderDeliveryStatus: any = [
  { name: 'rider_assigned' },
  { name: 'on_delivery' },
  { name: 'delivered' },
]

// form zod validation schema
export const UpdateOrderSchema = z.object({
  status: z.string().min(1, { message: 'Required field' }),
  deliveryStatus: z.string().min(1, { message: 'Required field' }),
  currentPassword: z.string().min(1, { message: 'Required field' }),
});

const defaultValues = {
  status: '',
  deliveryStatus: '',
  currentPassword: '',
};
// generate form types from zod validation schema
export type UpdateOrderInput = z.infer<typeof UpdateOrderSchema>;

export default function UpdateOrderStatus({ orderId, sellerId }: any) {
  const [modalState, setModalState] = useState(false);

  const [updateOrder, result] = useUpdateOrderStatusMutation();

  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(UpdateOrderSchema),
  });

  const onSubmit = async (values: any) => {
    try {
      await updateOrder({ orderId, sellerId, ...values }).unwrap();
      toast?.success(`Order and Delivery Status updated Successfully!`);
      methods?.reset();
      handleOpenModal();
    } catch (error: any) {
      toast?.error(error?.data?.message ?? "Something went wrong!");
    }
  };

  return (
    <>
      <Button className="w-full @xl:w-auto dark:bg-gray-200 dark:text-white dark:active:enabled:bg-gray-300"
        onClick={() => setModalState(true)}
      >
        Update Status
      </Button>

      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={handleOpenModal}
          customSize={'700px'}
        >
          <Form<UpdateOrderInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={UpdateOrderSchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {({ register, formState: { errors } }) => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      Update Order Status
                    </Title>
                    <ActionIcon
                      size="sm"
                      variant="text"
                      onClick={handleOpenModal}
                    >
                      <PiXBold className="h-auto w-5" />
                    </ActionIcon>
                  </div>

                  <Controller
                    name="status"
                    control={methods?.control}
                    render={({ field: { onChange, value } }) => (
                      <Select
                        options={statusOption}
                        value={value}
                        onChange={onChange}
                        label="Status"
                        className="col-span-full"
                        error={errors?.status?.message as string}
                        getOptionValue={(option) => option?.name}
                      />
                    )}
                  />

                  <Controller
                    name="deliveryStatus"
                    control={methods?.control}
                    render={({ field: { onChange, value } }) => (
                      <Select
                        options={orderDeliveryStatus}
                        value={value}
                        onChange={onChange}
                        label="Delivery Status"
                        className="col-span-full"
                        error={errors?.deliveryStatus?.message as string}
                        getOptionValue={(option) => option?.name}
                      />
                    )}
                  />
                  <Password
                    label="Current Password"
                    {...register('currentPassword')}
                    className="col-span-full"
                    error={errors?.currentPassword?.message}
                  />
                  <div className="col-span-full flex items-center justify-end gap-4">
                    <Button
                      variant="outline"
                      onClick={handleOpenModal}
                      className="w-full @xl:w-auto"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      isLoading={result?.isLoading}
                      className="w-full @xl:w-auto dark:bg-gray-200 dark:text-white dark:active:enabled:bg-gray-300"
                      disabled={result?.isLoading}
                    >
                      {result?.isLoading ? (
                        <Loader className="justify-center  " size="lg" />
                      ) : (
                        'Update'
                      )}
                    </Button>
                  </div>
                </>
              );
            }}
          </Form>
        </Modal>
      )}
    </>
  );
}
