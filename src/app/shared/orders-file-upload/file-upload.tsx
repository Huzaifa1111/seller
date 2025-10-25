'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import cn from '@/utils/class-names';
import {
  PiArrowLineDownBold,
  PiFile,
  PiFileCsv,
  PiFileDoc,
  PiFilePdf,
  PiFileXls,
  PiFileZip,
  PiTrashBold,
  PiUploadBold,
  PiXBold,
} from 'react-icons/pi';
import dynamic from 'next/dynamic';
import CsvIcon from '@public/csv-icon.svg';
import { Controller } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Title, Text } from '@/components/ui/text';
import { ActionIcon } from '@/components/ui/action-icon';
import Upload from '@/components/ui/simple-upload';
import { useModal } from '@/app/shared/modal-views/use-modal';
import SimpleBar from '@/components/ui/simplebar';
import { toast } from 'react-hot-toast';
import SelectLoader from '@/components/loader/select-loader';

const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

import {
  useCreateNewFileOrderMutation,
  useGetDownloadFileSampleQuery,
} from '@/services/order';

type AcceptedFiles = 'img' | 'pdf' | 'csv' | 'imgAndPdf' | 'all';

export default function FileUpload({
  label = 'Upload File',
  btnLabel = 'Upload',
  fieldLabel,
  multiple = false,
  accept = 'csv',
  type,
}: {
  label?: string;
  fieldLabel?: string;
  btnLabel?: string;
  multiple?: boolean;
  accept?: AcceptedFiles;
  type?: string;
}) {
  const { closeOutsideModal } = useModal();

  return (
    <div className="m-auto px-5 pb-8 pt-5 @lg:pt-6 @2xl:px-7">
      <div className="mb-6 flex items-center justify-between">
        <Title as="h3" className="text-lg">
          {label}
        </Title>
        <ActionIcon
          size="sm"
          variant="text"
          onClick={() => closeOutsideModal()}
          className="p-0 text-gray-500 hover:!text-gray-900"
        >
          <PiXBold className="h-[18px] w-[18px]" />
        </ActionIcon>
      </div>
      <FileInput
        accept={accept}
        multiple={multiple}
        label={fieldLabel}
        btnLabel={btnLabel}
        type={type}
      />
    </div>
  );
}

const fileType = {
  'text/csv': <PiFileCsv className="h-5 w-5" />,
} as { [key: string]: React.ReactElement };

export const FileInput = ({
  label,
  btnLabel = 'Upload',
  multiple = true,
  accept = 'csv',
  className,
  type = '',
}: {
  className?: string;
  label?: React.ReactNode;
  multiple?: boolean;
  btnLabel?: string;
  accept?: AcceptedFiles;
  type?: string;
}) => {
  const { closeOutsideModal } = useModal();
  const [loader, setLoader] = useState(true);
  const [files, setFiles]: any = useState([]);
  const imageRef = useRef<HTMLInputElement>(null);
  const [errors, setErros] = useState([]);
  const [paymentOption, setPaymentOption] = useState('');
  // API call to get file lists records
  const {
    data,
    isLoading: isfileStatsDataLoading,
    isError: isfileStatsError,
  } = useGetDownloadFileSampleQuery({});

  const downloadHandler = async () => {
    window.open(data?.data?.url, '_blank');
  };
  // const [uploadAvatar, result] = useUploadAvatarMutation();
  const [createNewFileOrder] = useCreateNewFileOrderMutation({});
  // handler for
  function handleFileDrop(event: React.ChangeEvent<HTMLInputElement>) {
    const uploadedFiles: any = (event.target as HTMLInputElement).files;
    const fileSize = uploadedFiles[0]?.size / Math.pow(1024, 2);
    if (files?.length > 0) {
      toast.error(<Text as="b">You cannot upload more than 1 file</Text>);
    } else if (uploadedFiles[0]?.type !== 'text/csv') {
      toast.error(<Text as="b">File must be a valid CSV format</Text>);
    } else if (fileSize > 5) {
      toast.error(<Text as="b">Max file size allowed: 5 MB</Text>);
    } else {
      const newFiles = Object.entries(uploadedFiles as object)
        .map((file) => {
          if (file[1]) return file[1];
        })
        .filter((file) => file !== undefined);
      setFiles((prevFiles: any) => [...newFiles]);
      // setFiles((prevFiles: any) => [...prevFiles, ...newFiles]);
      setLoader(false);
    }
  }

  function handleImageDelete(index: number) {
    const updatedFiles = files.filter((_: any, i: any) => i !== index);
    setFiles(updatedFiles);
    (imageRef.current as HTMLInputElement).value = '';
  }

  const handleFileUpload = async () => {
    setLoader(true);
    let formData = new FormData();
    if (paymentOption === '') {
      toast.error(<Text as="b">Please select Orders Type</Text>);
      setLoader(false);
    } else if (files?.length) {
      files.forEach((file: File) => {
        formData.append('file', file);
        formData.append('ordersType', paymentOption);
      });
      try {
        setErros([]);
        const res = await createNewFileOrder({
          formData,
          type: 'text/csv',
        }).unwrap();

        toast.success(<Text as="b">{res.message}</Text>);
        setLoader(false);
        closeOutsideModal();
      } catch (error: any) {
        setErros(
          error?.data?.data?.length > 0
            ? error?.data?.data
            : error?.data?.errorsArray
        );
        toast.error(<Text as="b">{error.data.message}</Text>);
        setLoader(false);
      }
    } else {
      setLoader(false);
      toast.error(<Text as="b">Please upload your file</Text>);
    }
  };

  return (
    <div className={className}>
      <div>
        <div className="flex flex-col items-center justify-between lg:flex-row">
          <Text className="mb-5 text-[16px] font-medium">
            Please read before upload:
          </Text>
          <div className="mb-6 flex justify-end">
            <Button
              className="w-full"
              onClick={() => {
                downloadHandler();
              }}
            >
              Download Sample File
            </Button>
          </div>
        </div>
        <div className="mb-10">
          <Text className="mb-1 text-[14px] text-gray-500">
            1) You must upload your file as per the sample file provided
          </Text>
          <Text className="mb-1 text-[14px] text-gray-500">
            2) Please Download the sample file and put your data inside below
            the header/first row
          </Text>
          <Text className="mb-1 text-[14px] text-gray-500">
            3) File must be a valid CSV format
          </Text>
          <Text className="mb-1 text-[14px] text-gray-500">
            4) Max file size allowed: 5 MB
          </Text>
        </div>
      </div>
      <div className="my-2">
        <Select
          options={[
            { value: 'cod', name: 'COD' },
            { value: 'online', name: 'ONLINE' },
          ]}
          value={paymentOption?.toLocaleUpperCase()}
          onChange={(e: any) => {
            setPaymentOption(e.value);
          }}
          label="Orders Type"
        />
      </div>

      <Upload
        label={label}
        ref={imageRef}
        accept={accept}
        multiple={multiple}
        onChange={(event) => handleFileDrop(event)}
        className="mb-6 justify-center border-dashed  dark:bg-transparent"
      />
      {files.length > 1 ? (
        <Text className="mb-2 text-gray-500">{files.length} Photos</Text>
      ) : null}

      {files.length > 0 && (
        <SimpleBar className="max-h-[280px]">
          <div className="grid grid-cols-1 gap-4">
            {files?.map((file: File, index: number) => (
              <div
                className="flex min-h-[58px] w-full items-center rounded-xl border border-gray-200 px-3 dark:border-gray-300"
                key={file.name}
              >
                <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 object-cover px-2 py-1.5 dark:bg-transparent">
                  {file.type.includes('image') ? (
                    <Image
                      src={URL.createObjectURL(file)}
                      fill
                      className=" object-contain"
                      priority
                      alt={file.name}
                      sizes="(max-width: 768px) 100vw"
                    />
                  ) : (
                    <>{fileType[file.type]}</>
                  )}
                </div>
                <div className="truncate px-2.5">{file.name}</div>
                <ActionIcon
                  onClick={() => handleImageDelete(index)}
                  size="sm"
                  variant="flat"
                  color="danger"
                  className="ms-auto flex-shrink-0 p-0 dark:bg-red-dark/20"
                >
                  <PiTrashBold className="w-6" />
                </ActionIcon>
              </div>
            ))}
          </div>
        </SimpleBar>
      )}
      {errors?.length !== 0 && (
        <div className="py-2">
          <ul>
            {errors?.map((item: any, index: any) => (
              <li key={index} className="mb-1 text-[12px] text-[#ff0000]">
                {index + 1 + ') ' + item}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-4 flex justify-end gap-3">
        <Button
          variant="outline"
          className={cn(!files.length && 'hidden', 'w-full')}
          onClick={() => setFiles([])}
        >
          Reset
        </Button>
        <Button
          className="w-full py-6"
          disabled={loader}
          onClick={() => handleFileUpload()}
        >
          {/* <PiUploadBold className="me-1.5 h-[17px] w-[17px]" /> */}
          {/* {btnLabel} */}
          Submit
        </Button>
      </div>
    </div>
  );
};
