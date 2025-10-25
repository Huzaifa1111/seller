'use client';
import { useState, useEffect, useMemo } from 'react';
// import { allFilesData } from '@/data/all-files';
import { useSearchParams } from 'next/navigation';
import FileGrid from './file-grid';
import FileListTable from './file-list/table';
import {
  useGetAllOrderFilesListQuery,
  useDeleteFileOrderMutation,
  useDownloadOrderFileListMutation,
} from '@/services/order';
import CsvIcon from '@public/csv-icon.svg';
import toast from 'react-hot-toast';
import { useModal } from '@/app/shared/modal-views/use-modal';

export default function PageLayout() {
  // pagination states
  const [selectedId, setSelectedId] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const { openModal } = useModal();
  // API call to get file lists records
  const {
    data,
    isLoading: isOrdersDataLoading,
    isError: isUserDataError,
    isFetching,
  } = useGetAllOrderFilesListQuery({
    page: `?page=${currentPage}&limit=${pageSize}&status=${selectedStatus}`,
  });

  // delete record API
  const [downloadOrderFileList, result]: any = useDownloadOrderFileListMutation(
    {}
  );

  const downloadFileHandler = async (id: any) => {
    try {
      const payload = {
        fileId: id,
      };
      setSelectedId('');
      const res = await downloadOrderFileList(payload);
      window.open(res?.data?.data?.url, '_blank');
    } catch (error: any) {
      setSelectedId('');
      toast.error(error?.data?.message);
    }
  };

  // delete record API
  const [deleteDemandProductRequest] = useDeleteFileOrderMutation({});

  // to save data into state for same template format (for search,for checkbox , for listings)
  const filesListsOrder: any = useMemo(() => {
    let allRecord: any = [];
    if (data) {
      data?.data?.data?.map((item: any) => {
        allRecord.push({
          ...item,
          id: item._id,
          file: {
            name: item.fileOriginalName,
            avatar: CsvIcon,
            fileOriginalName: item?.fileOriginalName,
            fileName: item?.fileName,
            folder: item?.folder,
          },
          sellerId: item?.user[0]._id,
          isOrdersCreated: item?.isOrdersCreated,
          createdAt: item?.createdAt,
          modified: item?.updatedAt,
          status: item?.status,
          ordersType: item?.ordersType,
          __v: item?.__v,
        });
      });
    }
    return data?.data?.data?.length > 0
      ? {
          ...data?.data,
          data: allRecord,
        }
      : null;
  }, [data]);

  const searchParams: any = useSearchParams();
  const layout = searchParams.get('layout');
  const isGridLayout = layout?.toLowerCase() === 'grid';

  const deleteOrderFileHandler = async (id: any) => {
    // API call
    setSelectedId(id);
    try {
      const res = await deleteDemandProductRequest(id)?.unwrap();
      toast.success(res?.message);
      // to delete it locally from state
      setSelectedId('');
    } catch (error: any) {
      setSelectedId('');
      toast.error(error?.data?.message);
    }
  };

  return isGridLayout ? (
    <FileGrid
      data={filesListsOrder?.data}
      pageSize={pageSize}
      setCurrentPage={setCurrentPage}
      currentPage={currentPage}
      filesListsOrder={filesListsOrder}
      isOrdersDataLoading={isOrdersDataLoading}
      deleteOrderFileHandler={deleteOrderFileHandler}
      selectedId={selectedId}
      setSelectedStatus={setSelectedStatus}
      downloadFileHandler={downloadFileHandler}
      selectedStatus={selectedStatus}
    />
  ) : (
    <FileListTable
      data={filesListsOrder?.data}
      filesListsOrder={filesListsOrder}
      pageSize={pageSize}
      setCurrentPage={setCurrentPage}
      currentPage={currentPage}
      isOrdersDataLoading={isOrdersDataLoading}
      deleteOrderFileHandler={deleteOrderFileHandler}
      selectedId={selectedId}
      setSelectedStatus={setSelectedStatus}
      downloadFileHandler={downloadFileHandler}
      setSelectedId={setSelectedId}
      selectedStatus={selectedStatus}
      openModal={openModal}
    />
  );
}
