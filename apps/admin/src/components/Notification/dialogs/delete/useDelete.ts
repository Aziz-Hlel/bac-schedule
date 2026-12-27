import { ApiError } from '@/api2/ApiError';
import eventService from '@/api2/service/eventService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { toast } from 'sonner';
import { useSelectedRow } from '../../context/selected-row-provider';
import { TableData } from '../../core/core';
import type { TableRowType } from '../../core/types';

const useDelete = ({ selectedRow }: { selectedRow: TableRowType }) => {
  const queryClient = useQueryClient();
  const { handleCancel } = useSelectedRow();

  const { mutateAsync, isPending } = useMutation({
    mutationKey: [TableData.MODULE_NAME, 'delete'],
    mutationFn: eventService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TableData.MODULE_NAME], exact: false });
    },
  });

  const handleDelete = async () => {
    try {
      await mutateAsync(selectedRow.id);
      toast.success(`${TableData.ModuleName} deleted successfully`);
      handleCancel();
    } catch (error) {
      isAxiosError(error) && console.log('is axios error');
      if (error instanceof ApiError && error.status === 400) {
        toast.error('Weekly events cannot be deleted');
      } else {
        toast.error(`Failed to delete ${TableData.ModuleName}`);
      }

      handleCancel();
    }
  };

  return { handleDelete, isPending };
};

export default useDelete;
