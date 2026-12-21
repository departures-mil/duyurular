/* "Neler yeni" — her sürümde EN ÜSTE yeni kayıt (tr/en/ar), sonra: node araclar/surum.js X.Y.Z */
window.TV_NEWS = [
  {"v": "1.1.5", "tr": ["Yeni sürüm bulunduğunda açılışta güncelleme veya erteleme seçeneği gösterilir."], "en": ["Choose to install or defer a new update at startup."], "ar": ["اختر تثبيت التحديث الجديد أو تأجيله عند بدء التشغيل."]},
  {"v": "1.1.4", "tr": ["Bakım tamamlandığında son bakımın sonuçlarını görüntüleyin."], "en": ["Review the results of the most recent maintenance session."], "ar": ["اعرض نتائج آخر جلسة صيانة بعد اكتمالها."]},
  { v: '1.1.3',
    'tr': ['Sağ üstteki Güncelle düğmesine bir kez dokunduğunuzda yeni sürüm kontrol edilir ve varsa indirme başlar.'],
    'en': ['Tap Update once in the top right to check for a new version and start downloading it if available.'],
    'ar': ['اضغط على زر التحديث أعلى الشاشة مرة واحدة للتحقق من وجود إصدار جديد وبدء تنزيله إن توفر.'],
  },
  {
    v: '1.1.2',
    tr: [
      'Ekran hızı: TV "Geliştirici seçenekleri kapalı / kullanılamaz" derse ne yapılacağı adım adım, markaya göre yollarla anlatılır.',
      'Kısıtlı profil tanınır (ana kullanıcıya geçiş önerilir); Erişilebilirlik → "Animasyonları kaldır" kısayolu eklendi.'
    ],
    en: [
      'Screen speed: if the TV says "Developer options are off / not available", the fix is explained step by step with brand-specific paths.',
      'Restricted profiles are detected (switch to the main user is suggested); Accessibility → "Remove animations" shortcut added.'
    ],
    ar: [
      'سرعة الشاشة: إذا قال التلفاز "خيارات المطوّر معطّلة / غير متاحة" يُشرح الحل خطوة بخطوة مع مسارات حسب العلامة التجارية.',
      'يُكشف الملف المقيّد (ويُقترح الانتقال إلى المستخدم الرئيسي)؛ أُضيف اختصار إمكانية الوصول ← "إزالة الحركات".'
    ]
  },
  {
    v: '1.1.1',
    tr: ['TV\'de «Güncelleme denetlenemedi / Failed to fetch» hatası düzeltildi: güncelleme denetimi artık TV\'nin kendisi tarafından yapılır. Bu sürümü bir kez elle kurun; sonraki güncellemeler yine tek tuşla gelir.'],
    en: ['Fixed «Could not check for updates / Failed to fetch» on the TV: the update check is now done by the TV itself. Install this version once by hand; later updates come with one press again.'],
    ar: ['تم إصلاح خطأ «تعذّر التحقق من التحديثات / Failed to fetch» على التلفاز: أصبح التلفاز نفسه يتحقق من التحديثات. ثبّت هذا الإصدار مرة واحدة يدوياً؛ بعد ذلك تصل التحديثات بضغطة واحدة.']
  },
  {
    v: '1.1.0',
    tr: [
      'Baştan yazıldı: yeni görünüm (Falcon), renk şemaları ("Klasik" eski görünüm), yazı boyutu, Türkçe / English / العربية.',
      'Gereksiz dosyalar artık silinmiyor: önce size gösteriliyor, onayınızla "TVBakim-CopKutusu" klasörüne taşınıyor ve geri alınabiliyor.',
      'Yeni: uygulamaların kapladığı yer, ağ hız testi, ekran hızı (animasyon) rehberi, kurulum sayfası.',
      'Güvenlik: TV\'nin kendi hata ayıklama (ADB) bağlantısı ve geliştirici seçeneklerini açık tutma kaldırıldı; isterseniz ADB\'yi kapatabilirsiniz.',
      'Güncellemeler artık GitHub sürümlerinden; yalnızca değişen kısımlar iner (yüzde, MB, kalan, hız).'
    ],
    en: [
      'Rewritten: new look (Falcon), colour schemes ("Classic" is the previous look), font size, Türkçe / English / العربية.',
      'Junk files are no longer deleted: they are shown to you first, moved to the "TVBakim-CopKutusu" folder with your confirmation, and can be restored.',
      'New: space used by apps, network speed test, screen speed (animation) guide, setup page.',
      'Security: the connection to the TV\'s own debugging (ADB) and keeping developer options on were removed; you can turn ADB off.',
      'Updates now come from GitHub releases; only the changed parts are downloaded (percent, MB, remaining, speed).'
    ],
    ar: [
      'أُعيدت كتابته: مظهر جديد (Falcon)، أنظمة ألوان ("الكلاسيكي" هو المظهر السابق)، حجم الخط، Türkçe / English / العربية.',
      'لم تعد الملفات غير الضرورية تُحذف: تُعرض عليك أولاً، وتُنقل بموافقتك إلى مجلد "TVBakim-CopKutusu" ويمكن استعادتها.',
      'جديد: المساحة التي تشغلها التطبيقات، اختبار سرعة الشبكة، دليل سرعة الشاشة (الحركة)، صفحة الإعداد.',
      'الأمان: أُزيل الاتصال بتصحيح أخطاء التلفاز (ADB) وإبقاء خيارات المطوّر مفعّلة؛ يمكنك إيقاف ADB.',
      'التحديثات الآن من إصدارات GitHub؛ تُنزَّل الأجزاء المتغيرة فقط (النسبة، MB، المتبقي، السرعة).'
    ]
  },
  {
    v: '1.0.2',
    tr: ['Kurulum sihirbazı ve kendiliğinden bağlantı.'],
    en: ['Setup wizard and automatic connection.'],
    ar: ['معالج الإعداد والاتصال التلقائي.']
  }
];
