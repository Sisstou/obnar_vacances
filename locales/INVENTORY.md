# Website UI string inventory — Phase A

**Source snapshot:** main branch, index.html blob 1a0c8e8107a5542a8b59107b095a436c9c3a8f4c  
**Date:** 2026-11-30  
**Purpose:** inventory only; this file does not change runtime behavior.

## 1. Static HTML inventory

The current production HTML contains:
- 52 unique heading strings (52 distinct values).
- 29 unique label strings.
- 42 unique button captions.

### Headings
- OBNAR VACANCES
- اعثر على إقامتك في أولاد بونار وجيجل 🌊
- 🏡 إقامات معروضة للكراء
- أولاد بونار وما حولها
- شاطئ أولاد بونار
- الخليج الصغير – لا كريك
- شاطئ المنار الكبير
- شاطئ كتامة
- وسط مدينة جيجل
- حديقة الحيوانات
- وجهات طبيعية وسياحية قريبة من جيجل
- الواد الكبير – جهة الميلية
- الكهوف العجيبة – زيامة منصورية
- غار الباز – زيامة منصورية
- خططوا لعطلتكم في جيجل
- 🔎 البحث عن إقامة
- 📅 رزنامة توفر الإقامة
- 👤 التسجيل في OBNAR VACANCES
- إنشاء حساب جديد
- تسجيل الدخول
- 🔐 تعيين كلمة مرور جديدة
- 🔔 إشعاراتي
- حالة توثيق حساب المالك
- طلب توثيق المالك
- 🏠 إضافة إقامة جديدة
- 1. معلومات الإقامة
- 2. الغرف والسعة والسعر
- 3. الموقع والمزايا
- 4. وصف الإقامة
- 5. صور الإقامة
- 🖼️ إدارة صور إقاماتي
- 📅 طلبات الحجوزات
- 📥 تحميل ملف حجوزات إقاماتي
- 📋 حجوزاتي
- احجز إقامتك
- 🏪 دليل نشاطات الحي
- هل تملك نشاطاً في الحي؟
- 📢 سجّل نشاطك في دليل الحي
- 📋 متابعة طلبات نشاطاتي
- 📄 مركز التوثيقات
- 👤 وثائق المالكين
- منتهية الصلاحية
- غير منتهية الصلاحية
- 🏠 وثائق الإقامات
- لوحة تحكم المدير الرئيسي
- 📊 مؤشرات الحجوزات والدفع
- 📥 تحميل جميع حجوزات المنصة
- متابعة جميع الحجوزات
- تواصل معنا
- OBNAR VACANCES — جميع حجوزات المنصة
- OBNAR VACANCES — حجوزات إقامات المالك
- رزنامة توفر الإقامة

### Form labels
- الشهر
- السنة
- نوع الحساب
- البريد الإلكتروني
- تاريخ انتهاء الوثيقة (اختياري)
- اسم الإقامة بالعربية
- اسم الإقامة بالفرنسية
- نوع الإقامة
- المنطقة
- العنوان بالتفصيل
- عدد غرف الشقة
- عدد الحمامات
- السعة القصوى
- السعر لليلة بالدينار
- رابط الموقع على Google Maps
- مزايا الإقامة
- الوصف بالعربية
- Description en français
- تاريخ الوصول
- تاريخ المغادرة
- عدد الأشخاص
- اسم النشاط التجاري
- نوع النشاط
- العنوان
- رقم الهاتف (اختياري)
- نبذة عن النشاط (اختياري)
- صور النشاط (اختياري)
- سنة الوصول
- تصفية الحجوزات

### Button captions
- 🔔 0
- عرض جميع الإقامات والبحث
- عرض الكل
- البحث عن سكن
- بحث
- إلغاء البحث
- كل الإقامات 0
- الشقق 0
- الاستوديوهات 0
- المنازل 0
- ← العودة إلى الإقامات
- ‹
- ›
- تحميل Excel
- طباعة / حفظ PDF
- إغلاق ✕
- إنشاء حساب
- دخول
- نسيت كلمة المرور؟
- حفظ كلمة المرور الجديدة
- تحديث
- لوحة تحكم المدير الرئيسي
- ⚙️ تعديل بيانات حسابي
- حفظ التعديلات
- إرسال طلب التوثيق
- إرسال الإقامة للمراجعة
- تحديث الإقامات والصور
- عرض طلبات الحجوزات
- عرض حجوزاتي
- تأكيد الحجز
- إلغاء
- تسجيل الخروج
- التسجيل أو الدخول لإضافة نشاط
- إرسال النشاط للمراجعة
- تحديث طلباتي
- تحديث التوثيقات
- عرض طلبات التوثيق
- تحميل جميع الحجوزات Excel
- تحديث بيانات الحجوزات
- عرض طلبات الإلغاء
- عرض طلبات الأنشطة التجارية
- عرض الإقامات المنتظرة للمراجعة

## 2. Dynamic JavaScript candidate inventory

A source scan of quoted/template literals containing Arabic characters found 596 unique literal candidates. This is an intentionally broad scan: it includes UI copy, database/status labels, sample values, content fragments and some code-generated strings. It must not be treated as 596 confirmed translation keys.

More focused source patterns found:
- 130 unique Arabic literal candidates passed directly to msg/alert/confirm/prompt-style calls.
- 177 unique Arabic literal candidates assigned directly to textContent/innerText/innerHTML.

These sets overlap and require manual review. Dynamic copy should be grouped by feature and message purpose before it is moved into the dictionaries.

## 3. Feature groups to complete

1. Public navigation, hero, destination cards and empty states.
2. Search filters, result counts, calendars and availability explanations.
3. Property details, amenities, photo management and validation.
4. Authentication, account profile, password recovery and notifications.
5. Owner verification, document upload and review outcomes.
6. Owner property submission, editing and image-management feedback.
7. Traveler booking, booking lifecycle, receipt submission and cancellation.
8. Owner booking inbox, booking exports and calendar labels.
9. Local-business registration, directory cards and moderation.
10. Main-admin dashboards, verification queues, booking review and exports.
11. Shared error, loading, success, confirmation and permission messages.

## 4. Translation classification rules

- Translate text shown to visitors or account holders.
- Do not translate database enum values, role identifiers, RPC names, storage paths, field names, IDs, or machine-readable values.
- Preserve placeholders and interpolation variables exactly.
- Keep user-generated property/business descriptions in the language entered by their author.
- Prefer existing Arabic/French content fields for database-backed names/descriptions; do not invent translations of user content.
- Review each confirmation/error message in context to preserve its meaning and policy implications.
- Maintain identical key sets in ar.json and fr.json.

## 5. Current coverage status

The current dictionaries contain 679 matching keys: 190 keys for static headings, destinations, form labels and button captions, plus 488 reviewed UI strings including placeholders, accessible names and image alternatives across authentication, owner verification, property management, booking, cancellation and administration. This is not yet a complete translation of the inventories above; additional dynamic message candidates still require contextual review.

**Next safe task:** expand the dictionaries in feature-sized batches and add tests for each batch. Do not wire dictionaries into index.html or staging.html until message inventory and translation review are sufficiently complete.


## 6. Follow-up copy correction on the localization branch

- Added the shared key `search.priceCalculationHint` in Arabic and French.
- Replaced the old visitor-facing wording that said the calculated price was "including the platform commission" with a neutral total-price calculation hint in both `index.html` and `staging.html`.
- Added a regression assertion that prevents the retired wording from returning and checks both site variants use the replacement.
- This is copy-only: no commission amount, booking calculation, payment flow, or business rule was changed.
