// English School harf-ses kartları. Türkçe konuşan çocuğun takıldığı okunuşlar öne alınmıştır;
// açıklamalar ve örnekler programa özgüdür.
// Satır: { id, harf, tr (kısa okunuş), ipucu, ara (kelimede renklenecek harfler), son (sondaki harf renklensin), k: [[kelime, resim, Türkçesi], ...] }
window.ING_HARF = [
  { grup: "Türkçeden farklı okunan harfler", renk: "#dbeafe", l: [
    { id: "h-a", harf: "a", tr: "e ile a arası", ipucu: "Kısa a, Türkçedeki a gibi değildir. Ağzını geniş aç; e ile a arasında bir ses çıkar.", k: [["apple", "🍎", "elma"], ["ant", "🐜", "karınca"], ["hat", "🎩", "şapka"], ["bag", "🎒", "çanta"]] },
    { id: "h-i", harf: "i", tr: "kısa i", ipucu: "Kısa i çok kısa söylenir; ı ile i arasında bir sestir. Uzatma!", k: [["fish", "🐟", "balık"], ["pig", "🐷", "domuz"], ["milk", "🥛", "süt"], ["big", "🐘", "büyük"]] },
    { id: "h-u", harf: "u", tr: "çoğu zaman a gibi", ipucu: "Kısa u, Türkçedeki u gibi okunmaz. Kısa bir a sesine benzer.", k: [["sun", "☀️", "güneş"], ["bus", "🚌", "otobüs"], ["cup", "☕", "fincan"], ["duck", "🦆", "ördek"]] },
    { id: "h-c", harf: "c", tr: "k ya da s", ipucu: "c harfi çoğu zaman k gibi okunur. Ardından e ya da i gelirse s gibi okunur.", k: [["cat", "🐱", "kedi"], ["car", "🚗", "araba"], ["city", "🏙️", "şehir"], ["pencil", "✏️", "kurşun kalem"]] },
    { id: "h-g", harf: "g", tr: "g ya da c", ipucu: "g harfi çoğu zaman g gibi okunur. Bazı kelimelerde e ve i'den önce Türkçedeki c gibi okunur.", k: [["green", "🟢", "yeşil"], ["girl", "👧", "kız"], ["giraffe", "🦒", "zürafa"], ["orange", "🍊", "portakal"]] },
    { id: "h-j", harf: "j", tr: "c gibi", ipucu: "İngilizcedeki j, Türkçedeki c gibi okunur. Türkçedeki j sesi değildir.", k: [["jam", "🍯", "reçel"], ["juice", "🧃", "meyve suyu"], ["jump", "🤸", "zıplamak"], ["jacket", "🧥", "ceket"]] },
    { id: "h-w", harf: "w", tr: "yuvarlak dudak", ipucu: "w, v değildir! Dudaklarını u der gibi yuvarla ve hemen sonraki sese geç.", k: [["water", "💧", "su"], ["window", "🪟", "pencere"], ["winter", "❄️", "kış"], ["watch", "⌚", "kol saati"]] },
    { id: "h-y", harf: "y", tr: "başta y, sonda i", ipucu: "y harfi kelimenin başında y gibi okunur. Kelimenin sonunda çoğu zaman i gibi okunur.", k: [["yellow", "🟡", "sarı"], ["yes", "✅", "evet"], ["happy", "😊", "mutlu"], ["baby", "👶", "bebek"]] },
    { id: "h-x", harf: "x", tr: "ks", ipucu: "x harfi iki sesi birden söyler: ks.", k: [["box", "📦", "kutu"], ["fox", "🦊", "tilki"], ["six", "6️⃣", "altı"], ["taxi", "🚕", "taksi"]] },
    { id: "h-q", harf: "qu", ara: ["qu"], tr: "kv gibi", ipucu: "q harfi hep u ile birlikte gelir. İkisi birlikte kv gibi okunur; dudaklar yuvarlaktır.", k: [["queen", "👑", "kraliçe"], ["question", "❓", "soru"], ["quiet", "🤫", "sessiz"], ["quick", "⚡", "hızlı"]] },
  ] },
  { grup: "İki harf, tek ses", renk: "#fce7f3", l: [
    { id: "h-sh", harf: "sh", tr: "ş", ipucu: "s ve h yan yana gelince Türkçedeki ş sesini verir.", k: [["ship", "🚢", "gemi"], ["shoe", "👟", "ayakkabı"], ["sheep", "🐑", "koyun"], ["brush", "🖌️", "fırça"]] },
    { id: "h-ch", harf: "ch", tr: "ç", ipucu: "c ve h yan yana gelince Türkçedeki ç sesini verir.", k: [["chair", "🪑", "sandalye"], ["cheese", "🧀", "peynir"], ["chicken", "🐔", "tavuk"], ["lunch", "🍽️", "öğle yemeği"]] },
    { id: "h-th1", harf: "th", tr: "dil dişlerin arasında", ipucu: "Bu ses Türkçede yok! Dilinin ucunu dişlerinin arasına koy ve hafifçe üfle. t ya da s deme.", k: [["three", "3️⃣", "üç"], ["thank you", "🙏", "teşekkürler"], ["bath", "🛁", "banyo"], ["mouth", "👄", "ağız"]] },
    { id: "h-th2", harf: "th", etiket: "th (sesli)", tr: "dil dişlerin arasında, sesli", ipucu: "Dil yine dişlerin arasında, ama bu kez sesini de kat. d sesine benzer ama d değildir.", k: [["this", "👇", "bu"], ["that", "👉", "şu"], ["mother", "👩", "anne"], ["brother", "👦", "erkek kardeş"]] },
    { id: "h-ph", harf: "ph", tr: "f", ipucu: "p ve h yan yana gelince f gibi okunur.", k: [["phone", "📱", "telefon"], ["photo", "📷", "fotoğraf"], ["elephant", "🐘", "fil"], ["dolphin", "🐬", "yunus"]] },
    { id: "h-ck", harf: "ck", tr: "k", ipucu: "c ve k yan yana gelince tek bir k sesi çıkar.", k: [["clock", "🕐", "saat"], ["black", "⚫", "siyah"], ["sock", "🧦", "çorap"], ["duck", "🦆", "ördek"]] },
    { id: "h-wh", harf: "wh", tr: "w gibi", ipucu: "wh çoğu zaman w gibi okunur; h söylenmez. Soru kelimelerinin çoğu böyle başlar.", k: [["what", "❓", "ne"], ["where", "📍", "nerede"], ["white", "⚪", "beyaz"], ["whale", "🐋", "balina"]] },
    { id: "h-kn", harf: "kn", tr: "k okunmaz", ipucu: "Kelime kn ile başlıyorsa k okunmaz. Kelime n sesiyle başlar.", k: [["knee", "🦵", "diz"], ["knife", "🔪", "bıçak"], ["know", "🧠", "bilmek"], ["knock", "🚪", "kapıyı çalmak"]] },
    { id: "h-ng", harf: "ng", tr: "genizden n", ipucu: "n ve g ayrı ayrı söylenmez. Genizden gelen tek bir ses olur; sondaki g duyulmaz.", k: [["sing", "🎤", "şarkı söylemek"], ["ring", "💍", "yüzük"], ["long", "📏", "uzun"], ["king", "🤴", "kral"]] },
  ] },
  { grup: "Uzun sesler", renk: "#dcfce7", l: [
    { id: "h-ee", harf: "ee · ea", ara: ["ee", "ea"], tr: "uzun i", ipucu: "ee ve ea çoğu zaman uzun bir i sesi verir. İ'yi uzat: iii.", k: [["tree", "🌳", "ağaç"], ["bee", "🐝", "arı"], ["sea", "🌊", "deniz"], ["tea", "🍵", "çay"]] },
    { id: "h-oo", harf: "oo", tr: "u", ipucu: "oo, Türkçedeki u gibi okunur. Bazı kelimelerde uzun, bazılarında kısa söylenir.", k: [["moon", "🌙", "ay"], ["zoo", "🦁", "hayvanat bahçesi"], ["book", "📕", "kitap"], ["foot", "🦶", "ayak"]] },
    { id: "h-ay", harf: "ay · ai", ara: ["ay", "ai"], tr: "ey", ipucu: "ay ve ai, ey diye okunur.", k: [["day", "📅", "gün"], ["play", "🎮", "oynamak"], ["rain", "🌧️", "yağmur"], ["train", "🚆", "tren"]] },
    { id: "h-ow", harf: "ow · ou", ara: ["ow", "ou"], tr: "au", ipucu: "ow ve ou çoğu zaman au diye okunur. Önce a, sonra u.", k: [["cow", "🐄", "inek"], ["brown", "🟤", "kahverengi"], ["house", "🏠", "ev"], ["mouse", "🐭", "fare"]] },
    { id: "h-igh", harf: "igh", tr: "ay", ipucu: "igh üç harftir ama tek ses verir: ay. g ve h okunmaz.", k: [["night", "🌃", "gece"], ["light", "💡", "ışık"], ["right", "➡️", "sağ"], ["high", "⬆️", "yüksek"]] },
    { id: "h-oy", harf: "oy · oi", ara: ["oy", "oi"], tr: "oy", ipucu: "oy ve oi, Türkçedeki oy gibi okunur.", k: [["boy", "👦", "erkek çocuk"], ["toy", "🧸", "oyuncak"], ["coin", "🪙", "madenî para"], ["noise", "📢", "gürültü"]] },
    { id: "h-ar", harf: "ar", tr: "uzun a", ipucu: "a sesi uzar. İngiliz okunuşunda r neredeyse duyulmaz.", k: [["star", "⭐", "yıldız"], ["park", "🏞️", "park"], ["farm", "🚜", "çiftlik"], ["car", "🚗", "araba"]] },
    { id: "h-e", harf: "sihirli e", ara: ["e"], son: true, tr: "sondaki e okunmaz", ipucu: "Kelimenin sonundaki e okunmaz ama önündeki harfi değiştirir: a, ey olur; i, ay olur; o, ou olur.", k: [["cake", "🎂", "pasta"], ["bike", "🚲", "bisiklet"], ["home", "🏡", "yuva"], ["nose", "👃", "burun"]] },
  ] },
];
