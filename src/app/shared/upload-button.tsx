'use client';

import {
  PiArrowLineDownBold,
  PiArrowLineUpBold,
  PiUploadLight,
} from 'react-icons/pi';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { Button } from '@/components/ui/button';
import UploadIcon from '@/components/shape/upload';

type ExportButtonProps = {
  modalView: React.ReactNode;
  btnFor?: string;
};

export default function UploadButton({
  modalView,
  btnFor = '',
}: ExportButtonProps) {
  const { openModal } = useModal();
  return (
    <Button
      className="mt-4 w-full @lg:mt-0 @lg:w-auto dark:bg-gray-200 dark:text-white"
      onClick={() =>
        openModal({
          view: modalView,
          customSize: '900px',
          disabledOutsideClick: true,
        })
      }
    >
      <PiUploadLight className="me-1.5 h-[17px] w-[17px]" />
      {['profile', 'store'].includes(btnFor) ? 'Update Photo' : 'Upload File'}
    </Button>
  );
}
