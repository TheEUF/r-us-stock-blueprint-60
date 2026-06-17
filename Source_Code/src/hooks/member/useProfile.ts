// useProfile Hook - 會員資訊管理

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memberService, User } from '@/services/member';

export const useProfile = () => {
  const queryClient = useQueryClient();

  // 獲取會員資訊
  const { data: user, isLoading, error } = useQuery({
    queryKey: ['member', 'profile'],
    queryFn: () => memberService.getProfile(),
  });

  // 更新會員資訊
  const updateProfileMutation = useMutation({
    mutationFn: (data: Partial<User>) => memberService.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'profile'] });
    },
  });

  return {
    user,
    isLoading,
    error,
    updateProfile: updateProfileMutation.mutate,
    isUpdating: updateProfileMutation.isPending,
  };
};
