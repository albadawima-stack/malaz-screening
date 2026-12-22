// ====== إعدادات التطبيق — عدّل القيم دي بس ======
window.APP_CONFIG = {
  // من Supabase Dashboard > Project Settings > API
  SUPABASE_URL: "https://tlgeecboeyyovuemmupa.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Ts_mqqYOdsC9dJ5KlsInOg_RouyUg0G",

  // لازم يطابق LOGIN_DOMAIN في الـ Edge Function (اسم المستخدم يتحول لـ username@domain)
  LOGIN_DOMAIN: "users.malaz.local",

  // تسجيل خروج تلقائي بعد عدد الدقائق دي من عدم الاستخدام
  IDLE_MINUTES: 15,

  COMPANY: "ملاذ للتمويل الاستهلاكي",
  APP_NAME: "الاستعلام عن القوائم السلبية",
};
