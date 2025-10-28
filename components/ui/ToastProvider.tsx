'use client';

import React, { createContext, useContext } from 'react';
import { ToastProvider, ToastViewport } from './toast';
import { useToast } from './use-toast';

type ToastType = 'success' | 'error';

interface ToastContextType {
  showToast: (message: string, type: ToastType, duration?: number) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToastContext = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderWrapperProps {
  children: React.ReactNode;
}

export const ToastProviderWrapper: React.FC<ToastProviderWrapperProps> = ({ children }) => {
  const { toast: showToastFunction } = useToast();
  
  const showToast = (message: string, type: ToastType, duration?: number) => {
    showToastFunction({
      description: message,
      variant: type === 'success' ? 'default' : 'destructive',
      duration: duration || 4000,
    });
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      <ToastProvider>
        {children}
        <ToastViewport />
      </ToastProvider>
    </ToastContext.Provider>
  );
};