import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router'; // لتوفير التوجيه (Routing)

import { routes } from './app.routes'; // استيراد ملف التوجيه

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), // توفير التوجيه
    // يمكن إضافة المزيد من الخدمات هنا
  ],
};