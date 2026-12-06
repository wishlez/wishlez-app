import {toast} from '@/components/ui/toast.tsx';

type ShowSuccess = (message: string) => void;

export const showSuccess: ShowSuccess = (message) => {
    toast.add({
        title: message,
        type: 'success'
    });
};
