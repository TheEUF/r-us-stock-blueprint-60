// useTrackingHistory Hook - 追蹤歷史管理

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memberService } from '@/services/member';

export const useTrackingHistory = () => {
  const queryClient = useQueryClient();

  // 獲取追蹤歷史
  const { data: history = [], isLoading, error } = useQuery({
    queryKey: ['member', 'tracking-history'],
    queryFn: () => memberService.getTrackingHistory(),
  });

  // 添加追蹤歷史
  const addHistoryMutation = useMutation({
    mutationFn: ({ symbol, companyName }: { symbol: string; companyName: string }) =>
      memberService.addTrackingHistory(symbol, companyName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'tracking-history'] });
    },
  });

  // 刪除追蹤歷史
  const deleteHistoryMutation = useMutation({
    mutationFn: (id: string) => memberService.deleteTrackingHistory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'tracking-history'] });
    },
  });

  // 清空追蹤歷史
  const clearHistoryMutation = useMutation({
    mutationFn: () => memberService.clearTrackingHistory(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'tracking-history'] });
    },
  });

  return {
    history,
    isLoading,
    error,
    addHistory: addHistoryMutation.mutate,
    deleteHistory: deleteHistoryMutation.mutate,
    clearHistory: clearHistoryMutation.mutate,
    isAdding: addHistoryMutation.isPending,
    isDeleting: deleteHistoryMutation.isPending,
    isClearing: clearHistoryMutation.isPending,
  };
};
