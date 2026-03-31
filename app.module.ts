import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // مطلوب للنماذج (Forms)
import { AppRoutingModule } from './app-routing.module'; // مطلوب للتوجيه (Routing)

import { AppComponent } from './app.component'; // المكون الرئيسي
import { LoginComponent } from './login/login.component'; // مكون صفحة التسجيل

@NgModule({
  declarations: [
     // المكون الرئيسي
    LoginComponent, // مكون صفحة التسجيل
  ],
  imports: [
    BrowserModule, // مطلوب لتشغيل التطبيق في المتصفح
    FormsModule, // مطلوب لاستخدام النماذج (Forms)
    AppRoutingModule,
    AppComponent, // مطلوب للتوجيه (Routing)
  ],
  providers: [], // يمكن إضافة الخدمات هنا إذا كانت موجودة
  bootstrap: [AppComponent], // المكون الذي سيتم تحميله عند بدء التطبيق
})
export class AppModule {}