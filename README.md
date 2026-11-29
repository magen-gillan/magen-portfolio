# Magen Gillan — Independent Android Apps

**الموقع التعريفي:** [magen-gillan.github.io/magen-portfolio](https://magen-gillan.github.io/magen-portfolio/)

صفحة تعريف ساكنة ومتجاوبة لمجموعة Magen، بالعربية والإنجليزية، تعمل دون خادم أو قاعدة بيانات.

## نموذج النشر

يُخدَم الموقع مباشرة من **جذر المستودع** عبر GitHub Pages (مصدر النشر: الفرع `main` من الجذر). لا توجد خطوة بناء: الملفات التي في الجذر هي نفسها التي تصل إلى الزائر. لهذا السبب تشير مسارات الصور في `projects.js` إلى `public/assets/` — فهذا هو مسارها الحقيقي ضمن خدمة الجذر.

## التطبيقات المعروضة

- **Magen Player** — مشغل فيديو محلي لأندرويد: [المستودع](https://github.com/magen-gillan/magen-player) · [أحدث إصدار](https://github.com/magen-gillan/magen-player/releases/latest)
- **Magen Download** — تنزيل الفيديو والصوت لأندرويد: [المستودع](https://github.com/magen-gillan/Magen-download) · [أحدث إصدار](https://github.com/magen-gillan/Magen-download/releases/latest)
- **Magen Audio** — مشغل موسيقى لمكتبتك المحلية: [المستودع](https://github.com/magen-gillan/magen-audio) · [أحدث إصدار](https://github.com/magen-gillan/magen-audio/releases/latest)
- **Magen Wallpaper** — إدارة الخلفيات وجدولتها: [المستودع](https://github.com/magen-gillan/magen-wallpaper) · [أحدث إصدار](https://github.com/magen-gillan/magen-wallpaper/releases/latest)

تقرأ الصفحة بيانات أحدث إصدار عام وعدد تنزيلات ملفات APK من GitHub Releases، وتختار ملف APK الملائم للتنزيل. عند تعذر واجهة GitHub تستخدم بيانات احتياطية وروابط محفوظة، وتُخزَّن النتائج في المتصفح 30 دقيقة لمراعاة حدود واجهة GitHub العامة.

## البنية

- `index.html` — محتوى الصفحة والبيانات الوصفية والبيانات المنظمة (FAQ).
- `styles.css` — التصميم المتجاوب والمظهر الداكن/الفاتح والحركات.
- `projects.js` — قائمة التطبيقات الأربعة وبياناتها وروابطها الاحتياطية.
- `app.js` — اللغتان واتجاه RTL، المظهر، حقل العمق في البطل (طبقات صور بحركة Parallax عند تحريك المؤشر، تُراعى إعدادات تقليل الحركة)، وقراءة بيانات GitHub.
- `assets/` — الشعار وصورة الصانع المستخدمان في الترويسة وقسم «عن Magen».
- `public/assets/` — صور بطاقات التطبيقات وملصق أليشا.
- `scripts/verify-site.mjs` — فحص سلامة: صحة الجافاسكريبت، وجود كل ملف مرجوع إليه محليًا (بما فيه مسارات صور البطاقات وصور المعاينة الاجتماعية)، امتلاء إجابات الأسئلة في HTML الثابت، وتطابق مفاتيح الترجمة بين العربية والإنجليزية دون تكرار.

## التشغيل والتحقق محليًا

```sh
npm run serve   # يخدم الجذر على http://localhost:8000
npm run verify  # يشغّل فحص السلامة
```
