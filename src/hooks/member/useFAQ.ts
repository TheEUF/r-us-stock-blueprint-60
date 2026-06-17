// useFAQ Hook - FAQ 和客服管理

import { useQuery, useMutation } from '@tanstack/react-query';
import { memberService, ContactForm } from '@/services/member';

export const useFAQ = () => {
  // 獲取 FAQ
  const { data: faq = [], isLoading, error } = useQuery({
    queryKey: ['member', 'faq'],
    queryFn: () => memberService.getFAQ(),
  });

  // 提交客服表單
  const submitFormMutation = useMutation({
    mutationFn: (form: ContactForm) => memberService.submitContactForm(form),
  });

  return {
    faq,
    isLoading,
    error,
    submitContactForm: submitFormMutation.mutate,
    isSubmitting: submitFormMutation.isPending,
    isSubmitted: submitFormMutation.isSuccess,
  };
};
