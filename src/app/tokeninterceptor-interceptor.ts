import { HttpInterceptorFn } from '@angular/common/http';



export const tokeninterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const auth_token = '5274hj2vhj41hj4hjgf41hj422432jgj4gjg21jkg41jk42';

  const token = req.clone({
    setHeaders: {
      Authorization: `Bearer ${auth_token}`
    }
  });

  return next(token);
};
