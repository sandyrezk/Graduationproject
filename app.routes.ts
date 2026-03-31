import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component'; // استيراد المكونات اللازمة

export const routes: Routes = [
  { path: 'login', component: LoginComponent }, // تعريف التوجيه
  { path: '', redirectTo: '/login', pathMatch: 'full' }, // إعادة التوجيه إلى صفحة التسجيل بشكل افتراضي
];