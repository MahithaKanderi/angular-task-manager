import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  // Demo token only. Use a real authentication system for a real application.
  const demoToken = 'demo-task-manager-token';
  const authorizedRequest = request.clone({
    setHeaders: { Authorization: `Bearer ${demoToken}` }
  });

  console.log('[HTTP Interceptor] Request URL:', request.url);
  return next(authorizedRequest);
};
