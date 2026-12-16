window.DATA = (function () {
  const F = window.IMGFILES;
  const im = (folder, i) => `imgs/pexels_photo_${folder}/${F[folder][i % F[folder].length]}`;
  const BR = [
    { id: 'rolex', ar: 'رولكس', en: 'ROLEX' },
    { id: 'omega', ar: 'أوميجا', en: 'OMEGA' },
    { id: 'seiko', ar: 'سيكو', en: 'SEIKO' },
    { id: 'casio', ar: 'كاسيو', en: 'CASIO' },
    { id: 'tissot', ar: 'تيسو', en: 'TISSOT' },
    { id: 'citizen', ar: 'سيتيزن', en: 'CITIZEN' },
    { id: 'tag', ar: 'تاغ هوير', en: 'TAG HEUER' },
    { id: 'longines', ar: 'لونجين', en: 'LONGINES' },
    { id: 'apple', ar: 'أبل', en: 'APPLE' },
    { id: 'samsung', ar: 'سامسونج', en: 'SAMSUNG' },
    { id: 'huawei', ar: 'هواوي', en: 'HUAWEI' },
    { id: 'garmin', ar: 'جارمن', en: 'GARMIN' }
  ];
  const CATS = [
    { id: 'men', ar: 'رجالي', folder: 'watch_on_hand_suit', i: 0 },
    { id: 'women', ar: 'حريمي', folder: 'womens_watch_elegant', i: 1 },
    { id: 'smart', ar: 'سمارت', folder: 'smartwatch_on_wrist', i: 3 }
  ];
  const raw = [
    ['سبمارينر أويستر ٤١ مم', 'rolex', 'diver_watch_steel', 48900, 52900, 'men', 'أوتوماتيك'],
    ['سيماستر ٣٠٠M', 'omega', 'diver_watch_steel', 38500, 0, 'men', 'أوتوماتيك'],
    ['بروسبكس أوتوماتيك', 'seiko', 'diver_watch_steel', 16400, 18900, 'men', 'أوتوماتيك'],
    ['جي شوك مقاومة صدمات', 'casio', 'black_watch_minimal', 4850, 0, 'men', 'كوارتز'],
    ['لوكلير كرونوغراف', 'tissot', 'chronograph_watch', 12750, 0, 'men', 'كوارتز'],
    ['إيكو درايف تيتانيوم', 'citizen', 'mens_wristwatch_closeup', 14900, 0, 'men', 'سولار'],
    ['كارييرا ٤٣ مم', 'tag', 'chronograph_watch', 27800, 29900, 'men', 'أوتوماتيك'],
    ['ماستر كولكشن جلد', 'longines', 'watch_flatlay_leather', 31200, 0, 'men', 'أوتوماتيك'],
    ['إديفايس كرونوغراف', 'casio', 'chronograph_watch', 6450, 0, 'men', 'كوارتز'],
    ['سيكو ٥ سبورت', 'seiko', 'watch_on_hand_suit', 9200, 0, 'men', 'أوتوماتيك'],
    ['سبيدماستر بروفيشنال', 'omega', 'luxury_watch_wrist', 45600, 0, 'men', 'يدوي'],
    ['ديت جست ٣٦ مم', 'rolex', 'luxury_watch_wrist', 52400, 0, 'men', 'أوتوماتيك'],
    ['بروماستر سكاي', 'citizen', 'mens_wristwatch_closeup', 11800, 0, 'men', 'أوتوماتيك'],
    ['بربشوال كلاسيك', 'tissot', 'watch_flatlay_leather', 8900, 9900, 'men', 'أوتوماتيك'],
    ['إديفايس سولار', 'casio', 'black_watch_minimal', 5200, 0, 'men', 'سولار'],
    ['أكوا ريسر', 'tag', 'diver_watch_steel', 21400, 0, 'men', 'أوتوماتيك'],
    ['هيريتاج كلاسيك', 'longines', 'watch_on_hand_suit', 18900, 0, 'men', 'أوتوماتيك'],
    ['بريسيدج صفوة', 'seiko', 'mens_wristwatch_closeup', 22400, 0, 'men', 'أوتوماتيك'],
    ['إكسبلورر ٣٩ مم', 'rolex', 'luxury_watch_wrist', 39800, 0, 'men', 'أوتوماتيك'],
    ['كولكشن كلاسيك جلد', 'casio', 'watch_flatlay_leather', 2350, 0, 'men', 'كوارتز'],
    ['نايت هوك أوتوماتيك', 'citizen', 'black_watch_minimal', 7600, 0, 'men', 'أوتوماتيك'],
    ['كونستليشن', 'omega', 'watch_on_hand_suit', 28900, 0, 'men', 'أوتوماتيك'],
    ['شيا كلاسيك ذهبي', 'casio', 'womens_watch_elegant', 3800, 0, 'women', 'كوارتز'],
    ['لوكوشن ذهبي ٢٦ مم', 'seiko', 'gold_watch_bracelet', 11200, 0, 'women', 'كوارتز'],
    ['ليدي ديت جست', 'rolex', 'gold_watch_bracelet', 46800, 0, 'women', 'أوتوماتيك'],
    ['لادر مات', 'omega', 'womens_watch_elegant', 33400, 0, 'women', 'أوتوماتيك'],
    ['فلامنغو', 'tissot', 'womens_watch_elegant', 6900, 7900, 'women', 'كوارتز'],
    ['بريمالونا', 'longines', 'womens_watch_elegant', 24600, 0, 'women', 'أوتوماتيك'],
    ['سيلفيا بيرل', 'citizen', 'gold_watch_bracelet', 8400, 0, 'women', 'كوارتز'],
    ['إديفايس ميناء وردي', 'casio', 'womens_watch_elegant', 4700, 0, 'women', 'كوارتز'],
    ['لينك ذهبي', 'tag', 'gold_watch_bracelet', 19700, 0, 'women', 'كوارتز'],
    ['كوكتيل تايم', 'seiko', 'gold_watch_bracelet', 9800, 0, 'women', 'كوارتز'],
    ['أويستر بربتشوال ٣١', 'rolex', 'luxury_watch_wrist', 41500, 0, 'women', 'أوتوماتيك'],
    ['بيلونا', 'tissot', 'womens_watch_elegant', 7400, 0, 'women', 'كوارتز'],
    ['أنالوج سليم', 'casio', 'black_watch_minimal', 2950, 0, 'women', 'كوارتز'],
    ['تريزور', 'omega', 'luxury_watch_wrist', 26700, 0, 'women', 'أوتوماتيك'],
    ['إيليغانس', 'longines', 'womens_watch_elegant', 17400, 0, 'women', 'كوارتز'],
    ['إيكو درايف ليدي', 'citizen', 'gold_watch_bracelet', 9200, 0, 'women', 'سولار'],
    ['سيريس ٩ ٤٥ مم', 'apple', 'smartwatch_on_wrist', 18900, 20900, 'smart', 'GPS'],
    ['ووتش ألترا ٢', 'apple', 'smartwatch_on_wrist', 34500, 0, 'smart', 'GPS + شبكة'],
    ['جالاكسي ووتش ٦ كلاسيك', 'samsung', 'smartwatch_on_wrist', 14200, 0, 'smart', 'GPS'],
    ['جالاكسي ووتش ٧', 'samsung', 'smartwatch_on_wrist', 12600, 13900, 'smart', 'GPS'],
    ['ووتش GT ٤', 'huawei', 'smartwatch_on_wrist', 8900, 0, 'smart', 'GPS'],
    ['ووتش فيت ٣', 'huawei', 'smartwatch_on_wrist', 3450, 0, 'smart', 'بلوتوث'],
    ['فينيكس ٧', 'garmin', 'smartwatch_on_wrist', 27800, 0, 'smart', 'GPS'],
    ['فوررانر ٢٦٥', 'garmin', 'smartwatch_on_wrist', 15600, 0, 'smart', 'GPS'],
    ['سيريس ٩ ٤١ مم', 'apple', 'smartwatch_on_wrist', 17200, 0, 'smart', 'GPS'],
    ['جالاكسي فيت ٣', 'samsung', 'smartwatch_on_wrist', 4200, 0, 'smart', 'بلوتوث'],
    ['ووتش ألتيميت', 'huawei', 'smartwatch_on_wrist', 21400, 0, 'smart', 'GPS + شبكة'],
    ['فينو ٣', 'garmin', 'smartwatch_on_wrist', 9800, 0, 'smart', 'GPS'],
    ['ووتش GT رانر', 'huawei', 'smartwatch_on_wrist', 6800, 0, 'smart', 'GPS'],
    ['أويستر بيربشوال ٤١', 'rolex', 'luxury_watch_wrist', 47300, 0, 'men', 'أوتوماتيك']
  ];
  const prices = [
    { id: 'p1', label: 'تحت 5 آلاف', min: 0, max: 5000 },
    { id: 'p2', label: 'من 5 لـ 15 ألف', min: 5000, max: 15000 },
    { id: 'p3', label: 'من 15 لـ 30 ألف', min: 15000, max: 30000 },
    { id: 'p4', label: 'فوق 30 ألف', min: 30000, max: 999999 }
  ];
  const products = raw.map((r, i) => {
    const [name, brand, folder, price, old, cat, mv] = r;
    const b = BR.find(x => x.id === brand);
    return {
      id: 'w' + (i + 1), name, brand, brandAr: b.ar, brandEn: b.en, price, old, cat, mv,
      img: im(folder, i), folder,
      size: cat === 'smart' ? (i % 2 ? 45 : 42) : [41, 40, 42, 39, 36, 38][i % 6],
      rating: [4.8, 4.9, 4.7, 4.6, 5.0][i % 5],
      reviews: 24 + ((i * 37) % 180),
      tag: old ? 'خصم' : (i % 9 === 0 ? 'جديد' : '')
    };
  });
  return { BR, CATS, products, prices, im };
})();
