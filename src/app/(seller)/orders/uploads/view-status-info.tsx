'use client';

import { PiXBold } from 'react-icons/pi';
import { Title } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { useModal } from '@/app/shared/modal-views/use-modal';
import cn from '@/utils/class-names';
import dynamic from 'next/dynamic';
import Spinner from '@/components/ui/spinner';
import { CreateSnippetInput } from '@/utils/validators/create-demand-request-snippet.schema';
import { CreateTemplateInput } from '@/utils/validators/create-template.schema';
// import { variantOption } from '@/app/shared/ecommerce/product/create-edit/form-utils';

interface EditProfileFormProps {
  orderFile?: any;
  title?: TitleType;
  className?: string;
  type?: 'Create' | 'Update';
}

const initialValues = {
  name: '',
  folder: '',
  snippet: '',
};

type TitleType = 'Request' | 'template' | 'snippet';

type FormInputType = CreateSnippetInput | CreateTemplateInput;

export default function CreateSnippetTemplateForm({
  orderFile,
  type = 'Create',
  title,
  className,
}: EditProfileFormProps) {
  const { closeModal } = useModal();

  return (
    <div className={cn('max-w-full rounded-md p-6', className)}>
      <div className="flex items-center justify-between">
        <Title as="h4" className="font-semibold">
          Status Info
        </Title>
        <ActionIcon variant="text" onClick={() => closeModal()}>
          <PiXBold className="h-5 w-5" />
        </ActionIcon>
      </div>
      <div className="border-t py-5">
        <div className="pb-2">
          <h2 className="front-medium text-[16px]">File Status</h2>
          <p> {orderFile?.status}</p>
        </div>
        <div className="pb-2">
          <h2 className="front-medium text-[16px]">Order Row Error</h2>
          <p>
            {parseInt(orderFile?.orderRowError) === 0
              ? 'No Errors'
              : orderFile?.orderRowError}
          </p>
        </div>
        <div className="pb-2">
          <h2 className="front-medium text-[16px]">Orders Type</h2>
          <p> {orderFile?.ordersType}</p>
        </div>
        {orderFile?.reason && <div className="pb-2">
          <h2 className="front-medium text-[16px]">Reason</h2>
          <p> {orderFile?.reason}</p>
        </div>}
        <div className="pb-2">
          <h2 className="front-medium text-[16px]">Errors</h2>
          <ul>
            {' '}
            {orderFile?.errorsArray?.length
              ? orderFile?.errorsArray?.map((item: any, index: any) => <li key={index}>{item}</li>)
              : 'No Errors'}
          </ul>
        </div>
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          className="capitalize"
          onClick={() => closeModal()}
        >
          Close
        </Button>
      </div>
    </div>
  );
}
