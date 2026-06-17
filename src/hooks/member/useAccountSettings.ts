// useAccountSettings Hook - 帳戶設定管理

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { memberService } from '@/services/member';

export const useAccountSettings = () => {
  const queryClient = useQueryClient();

  // 更新密碼
  const updatePasswordMutation = useMutation({
    mutationFn: ({ currentPassword, newPassword }: { currentPassword: string; newPassword: string }) =>
      memberService.updatePassword(currentPassword, newPassword),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'profile'] });
    },
  });

  // 更新電子郵件
  const updateEmailMutation = useMutation({
    mutationFn: (newEmail: string) => memberService.updateEmail(newEmail),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'profile'] });
    },
  });

  // 驗證電子郵件
  const verifyEmailMutation = useMutation({
    mutationFn: (code: string) => memberService.verifyEmail(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member', 'profile'] });
    },
  });

  return {
    updatePassword: updatePasswordMutation.mutate,
    updateEmail: updateEmailMutation.mutate,
    verifyEmail: verifyEmailMutation.mutate,
    isUpdatingPassword: updatePasswordMutation.isPending,
    isUpdatingEmail: updateEmailMutation.isPending,
    isVerifyingEmail: verifyEmailMutation.isPending,
  };
};
