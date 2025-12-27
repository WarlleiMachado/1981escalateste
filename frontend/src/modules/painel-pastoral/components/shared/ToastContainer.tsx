import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

interface ToastProps {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

const Toast: React.FC<ToastProps> = ({ id, message, type }) => {
  const { removeToast } = useToast();

  const toastInfo = {
    success: { icon: CheckCircle, bg: 'bg-green-500' },
    error: { icon: XCircle, bg: 'bg-red-500' },
    info: { icon: Info, bg: 'bg-blue-500' },
  };

  const Icon = toastInfo[type].icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      className={`flex items-center w-full max-w-sm p-4 text-white ${toastInfo[type].bg} rounded-lg shadow-lg`}
    >
      <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8">
        <Icon className="w-6 h-6" />
      </div>
      <div className="ml-3 text-sm font-normal">{message}</div>
      <button
        type="button"
        className="ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex h-8 w-8 text-white/70 hover:text-white hover:bg-white/20"
        onClick={() => removeToast(id)}
      >
        <span className="sr-only">Close</span>
        <X className="w-5 h-5" />
      </button>
    </motion.div>
  );
};

const ToastContainer = () => {
  const { toasts } = useToast();
  return (
    <div className="fixed bottom-5 right-5 z-[100] space-y-3">
      <AnimatePresence>
        {toasts.map(toast => (
          <Toast key={toast.id} {...toast} />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;
