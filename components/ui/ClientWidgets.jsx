'use client';

import dynamic from 'next/dynamic';

export const PerformanceMonitor = dynamic(() => import('./PerformanceMonitor'), { ssr: false });
export const BackToTop = dynamic(() => import('./BackToTop'), { ssr: false });
export const OfflineBanner = dynamic(() => import('./OfflineBanner'), { ssr: false });
export const ServiceWorkerRegistrar = dynamic(() => import('./ServiceWorkerRegistrar'), {
  ssr: false,
});
