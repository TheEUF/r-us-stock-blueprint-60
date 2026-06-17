// useSettings Hook - 使用者設定管理

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memberService, UserSettings } from '@/services/member';

export const useSettings = () => {
  const queryClient = useQueryClient();

  // 獲取設定
  const { data: settings, isLoading, error } = useQuery({
    queryKey: ['member', 'settings'],
    queryFn: () => memberService.getSettings(),
  });

  // 更新設定
  const updateSettingsMutation = useMutation({
    mutationFn: (data: Partial<UserSettings>) => memberService.updateSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'settings'] });
      queryClient.invalidateQueries({ queryKey: ['member', 'profile'] });
    },
  });

  return {
    settings,
    isLoading,
    error,
    updateSettings: updateSettingsMutation.mutate,
    isUpdating: updateSettingsMutation.isPending,
  };
};
