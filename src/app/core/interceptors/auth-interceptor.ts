import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  localStorage.setItem('jwt', 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwibmFtZWlkIjoiMSIsImVtYWlsIjoidGVzdEB0ZXN0LmNvbSIsInJvbGUiOlsiQWRtaW4iXSwiaXNzIjoiTXlBcHAiLCJhdWQiOiJNeUNsaWVudCIsImV4cCI6OTk5OTk5OTk5OX0.WjTpc_hP6H79B5ws0GXEcUE_gP1IT6spDfsjhBAVzYIWvtzarx4c_dm5B561EXNwdvlFAtjt3ftVGJ7YWTZVHSGBvgTFoHuZIUdE5ip7Oq7C0E2OWIUSVirRx7j961VL4vJTRzMWxZsexohpemV4-j90KaKMXxerjFiciZ7IlCIBLOIXCL6OdZq-12_nvlcbN6nzDap_ma_d4csxjI-Arfjnqbq0egteTy9vsCEwDzEK-L2JCkCJpoSCitR5hVR0vIc0PHrb_rY1Qg3RWHFLBk1GQv59uti39kUpljNHIuiOS2JkBHwG2YazR5q9c_YKmo_1GM73aSuiYVxNDQJ5CQ')
  const token = localStorage.getItem('jwt');

  if (!token) {
    return next(req);
  }

  const clonedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(clonedReq);
};
