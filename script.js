/* ================================================================================
   BENKYOU (ICHIMANGOSEN) — script.js v4
   Satu file JS utama. Urutan baca (TOC):
     [1]  DATA MODUL 26 BAB ........ window.MODUL_DATA (materi hafalan)
     [2]  IKON + STATE + KANA/KOTOBA/BUNPOU/KAIWA (data & helper inti)
     [3]  ENGIN quiz/flashcard + semua VIEW (beranda, kana, kotoba, musik, dst.)
     [4]  SUPABASE CLOUD .......... akun, leaderboard, multiplayer, sinkron lagu
     [5]  GATE LOGIN ............... masuk/daftar + RESET SANDI via OTP (email/HP)
     [6]  PROFIL ................... nama, username, sandi, statistik
     [7]  PATCH 4.0 ............... kanji N5-N1 (KANJIDIC2) + JFT A2 (PDF Irodori)
                                    + daftar verba + mesin konjugasi
     [8]  TRANSLATE ............... terjemahan JP⇄ID pakai Gemini API
     [9]  UI v4 (paling bawah) .... background 3D Vanta.js + parallax + animasi
   Catatan penting:
   - Tandai-hafal kanji memakai INDEKS array KJK → data baru (JFT A2) SELALU
     ditambahkan di BELAKANG (push), jangan disisipkan, biar indeks lama aman.
   - Cover lagu tampil lintas akun: bucket "music" harus publik +
     RLS storage yang benar → jalankan benkyou-musik-fix.sql di Supabase.
================================================================================ */

/* ============ blok script #1/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* Data materi modul 26 bab (dari PDF modul internal) — auto-generated */
window.MODUL_DATA=[
{"no":1,"title":"わたし","target":["memperkenalkan diri secara sederhana","Bercerita singkat tentang keluarga","Bercerita tentang keluarga kepada seseorang dengan menggunakan foto keluarga"],"tips":"1.  kota-kota besar di Jepang","kotoba":[{"jp":"あの／あのう","id":"Permisi"},{"jp":"アラビアご","id":"bahasa Arab"},{"jp":"えいご","id":"bahasa Inggris"},{"jp":"エンジニア","id":"Insinyur"},{"jp":"おくに（くに）","id":"negara <santun/formal>"},{"jp":"おしごと（しごと）","id":"pekerjaan <santun/formal>"},{"jp":"かいしゃいん","id":"pegawai/karyawan"},{"jp":"がくせい","id":"siswa/pelajar"},{"jp":"かんこく","id":"Korea Selatan"},{"jp":"かんこくご","id":"bahasa Korea"},{"jp":"きょうし","id":"Guru"},{"jp":"こうむいん","id":"pegawai negeri"},{"jp":"さん／～さん","id":"Bapak.../Ibu.../Nyonya.../Tuan.../Nona…"},{"jp":"じこしょうかい","id":"memperkenalkan diri"},{"jp":"しゅふ","id":"ibu rumah tangga"},{"jp":"じん／～じん","id":"orang …"},{"jp":"すごい","id":"Hebat"},{"jp":"すこし","id":"Sedikit"},{"jp":"せんせい","id":"guru/pengajar"},{"jp":"ちゅうごく","id":"Tiongkok"},{"jp":"ちゅうごくご","id":"bahasa Mandarin"},{"jp":"ちゅうごくじん","id":"orang Tionghoa"},{"jp":"できます","id":"mampu/dapat"},{"jp":"ドイツご","id":"bahasa Jerman"},{"jp":"なに／なん","id":"Apa"},{"jp":"なにご","id":"bahasa apa"},{"jp":"にほんじん","id":"orang Jepang"},{"jp":"ふたり","id":"dua orang"},{"jp":"フランスご","id":"bahasa Prancis"},{"jp":"フランスじん","id":"orang Prancis"},{"jp":"マレーシアじん","id":"orang Malaysia"},{"jp":"わたし","id":"Saya"},{"jp":"あに","id":"kakak laki-laki"},{"jp":"あね","id":"kakak perempuan"},{"jp":"います","id":"Ada"},{"jp":"いもうと","id":"adik perempuan (saya)"},{"jp":"いもうとさん","id":"adik perempuan (orang lain)"},{"jp":"おおさか","id":"Osaka"},{"jp":"おかあさん","id":"ibu (sebutan untuk ibu orang lain)"},{"jp":"おきなわ","id":"Okinawa"},{"jp":"おくさん","id":"istri (sebutan untuk istri orang lain)"},{"jp":"おこさん","id":"anak (sebutan untuk anak orang lain)"},{"jp":"おっと","id":"suami (saya)"},{"jp":"おとうさん","id":"ayah (sebutan untuk ayah orang lain)"},{"jp":"おとうと","id":"adik laki-laki (saya)"},{"jp":"おとうとさん","id":"adik laki-laki (orang lain)"},{"jp":"おとこのこ","id":"anak laki-laki"},{"jp":"おとこのひと","id":"pria dewasa"},{"jp":"おにいさん","id":"kakak laki-laki (orang lain)"},{"jp":"おねえさん","id":"kakak perempuan (orang lain)"},{"jp":"おんなのこ","id":"anak perempuan"},{"jp":"おんなのひと","id":"perempuan dewasa/wanita"},{"jp":"かわいい","id":"imut/manis"},{"jp":"ご／五","id":"Lima"},{"jp":"ごしゅじん","id":"suami (orang lain)"},{"jp":"こども","id":"Anak"},{"jp":"この","id":"...ini"},{"jp":"さい／～さい","id":"umur/usia"},{"jp":"さん／三","id":"Tiga"},{"jp":"だれ","id":"Siapa"},{"jp":"ちち","id":"Ayah"},{"jp":"つま","id":"istri (saya)"},{"jp":"どこ","id":"(di) mana"},{"jp":"なんさい","id":"umur berapa"},{"jp":"なんにん","id":"berapa orang"},{"jp":"にん／～にん","id":"<kata penggolong untuk orang>"},{"jp":"はは","id":"Ibu"},{"jp":"ひとり","id":"satu orang"},{"jp":"ひろしま","id":"Hiroshima"},{"jp":"ほっかいどう","id":"Hokkaido"},{"jp":"よん／四","id":"Empat"},{"jp":"ろく／六","id":"Enam"},{"jp":"わかい","id":"Muda"},{"jp":"わたしたち","id":"kami/kita"}],"kanji":[],"bunpou":[{"t":"～ は ～ です","exp":"Digunakan ketika berbicara tentang nama, kebangsaan atau profesi N1.","pola":["Pola","N1","は","N2","です。","じゃないです。","ですか。","N1","は","なん","ですか。"],"ex":[{"jp":"わたしは がくせいです。","id":"Saya adalah pelajar."},{"jp":"わたしは キムです。","id":"Saya adalah Kim."},{"jp":"ヤンさんは マレーシアじんです。","id":"Tuan Yan adalah orang Malaysia."},{"jp":"わたしは かいしゃいんじゃないです。","id":"Saya bukan pekerja kantoran."},{"jp":"A: キムさんは かんこくじんですか。","id":"Ms. Kim, apakah Anda orang Korea? B: はい、かんこくじんです。 Ya, saya orang Korea."},{"jp":"A: きむらさんは がくせいですか。","id":"Mr. Kimura, apakah Anda seorang pelajar ? B: いいえ、がくせいじゃないです。かいしゃいんです。 Tidak, saya bukan pelajar. Saya pekerja kantoran."},{"jp":"A: おしごとは なんですか。","id":"Apa pekerjaanmu? B: エンジニアです。 Saya seorang enginier."}]},{"t":"～ が できます","exp":"Digunakan untuk berbicara tentang (kemampuan) bahasa yang dapat digunakan seseorang.","pola":["Pola","N1","(Orang)","は","N2","(Bahasa)","が","できます。","できません。","できますか。"],"ex":[{"jp":"わたしは ちゅうごくごが できます。","id":"Saya bisa bahasa Cina."},{"jp":"A：のださんは フランスごが できますか。","id":"apakah Mr. Noda, bisa bahasa Prancis? B：いいえ、できません。 Tidak, saya tidak bisa."},{"jp":"A：カーラさんは にほんごが できますか。","id":"apakah Carla bisa bahasa Jepang? B：はい、すこし できます。べんきょうちゅうです。 Ya, saya bisa berbicara sedikit. Saya sedang belajar saat ini."}]},{"t":"Partikel も","exp":"「も」 menunjukkan bahwa ada objek serupa (orang dll.) selain N1.","pola":["Pola","わたし","も","N","です。","わたし","は","N","(Bahasa)","も","できます。"],"ex":[{"jp":"シンさんは がくせいです。わたしも がくせいです。","id":"Mr. Shin adalah pelajar. Saya juga pelajar."},{"jp":"わたしは えいごが できます。フランスごも できます。","id":"Saya bisa bahasa Inggris. Saya juga bisa bahasa Prancis."}]},{"t":"Partikel と","exp":"「と」 digunakan untuk menghubungkan kata benda.","pola":["Pola","N1","と","N2"],"ex":[{"jp":"わたしの かぞくは ふたりです。つまと わたしです。","id":"Ada dua orang di keluarga saya. Istri saya dan saya."},{"jp":"わたしの かぞくは ４にんです。おっととわたしとこども ふたりです。","id":"keluarga saya Ada empat orang. Suami saya, saya dan dua anak kami."}]},{"t":"～ に すんで います","exp":"Digunakan saat mengatakan di mana seseorang tinggal.","pola":["Pola","N1","(Orang)","は","N2","(Tempat)","に","すんで います。","どこ","に","すんで いますか。"],"ex":[{"jp":"あには ほっかいどうに すんで います。","id":"Kakak saya tinggal di Hokkaido."},{"jp":"A：どこに すんで いますか。","id":"Di mana kamu tinggal ? B：とうきょうに すんで います。 Saya tinggal di Tokyo."}]},{"t":"Partikel の","exp":"Digunakan dengan beberapa kata benda saat berbicara tentang kepemilikan,bagian dari, buatan dari. Atau biasa digunakan Ketika kata benda diterangkan oleh kata benda lainnya .","pola":["Pola","N1","の","N2"],"ex":[{"jp":"わたしの かぞくは ４にんです。","id":"Keluarga saya ada empat orang."},{"jp":"あにの こどもは ３さいです。","id":"Anak saudara laki-laki saya berusia tiga tahun."},{"jp":"A：この ひとは だれですか。","id":"Siapa orang ini? B：あねの おっとです。 Dia suami saudara perempuan saya."}]}],"kaiwa":[{"t":"まつもとせんせい と サラさんは はじめて あいました。","lines":[{"s":"まつもと","x":"はじめまして。まつもとです。あのう、おなまえは ?"},{"s":"サラ","x":"サラです。"},{"s":"まつもと","x":"どちらから?"},{"s":"サラ","x":"フランスです。"},{"s":"まつもと","x":"そうですか。おしごとは?"},{"s":"サラ","x":"かいしゃいんです。"},{"s":"まつもと","x":"そうですか。どうぞ よろしく。"},{"s":"サラ","x":"どうぞ よろしく おねがいします。"}]},{"t":"きむらさんに かぞくの はなしを ききます。","lines":[{"s":"ききて","x":"きむらさんの ごかぞくは なんにんですか。"},{"s":"きむら","x":"5 にんです。ちちと つまと こども ふたりと わたしです。"},{"s":"ききて","x":"おくさんの おしごとは?"},{"s":"きむら","x":"つまは かいしゃいんです。"},{"s":"ききて","x":"おこさんは おいくつですか。"},{"s":"きむら","x":"17 さいと 11 さいです。"}]},{"t":"ダンさんに かぞくの はなしを ききます。","lines":[{"s":"ききて","x":"ダンさん、かぞくは なんにんですか。"},{"s":"ダン","x":"4 にんかぞくです。"},{"s":"ダン","x":"ちちは スウェーデンじん、ははは にほんじんです。 いもうとも います。"},{"s":"ききて","x":"へえ、どこに すんで いますか。"},{"s":"ダン","x":"ならです。"},{"s":"ききて","x":"いもうとさんは がくせいですか。"},{"s":"ダン","x":"はい、そうです。"},{"s":"かぞくを","x":"しょうかいします。"},{"s":"ダン","x":"ちちと ははです。"},{"s":"アントン","x":"わかいですね ! おいくつですか。"},{"s":"アントン","x":"ふーん。おしごとは?"},{"s":"ダン","x":"いもうとです。"},{"s":"アントン","x":"はは。かわいいですね。"}]},{"t":"きょうは じゅぎょうで かぞくを しょうかいします。","lines":[{"s":"ダン","x":"わたしの かぞくは 4 にんです。しゃしんを みてください。"},{"s":"ダン","x":"ちちと ははです。"},{"s":"アントン","x":"わかいですね ! おいくつですか。"},{"s":"ダン","x":"ちちは 53 さいです。ははは 54 さいです。"},{"s":"アントン","x":"ふーん。おしごとは?"},{"s":"ダン","x":"ちちは きょうしです。ははは ほいくしです。"},{"s":"アントン","x":"はー。この ひとは おねえさんですか、いもうとさんですか。"},{"s":"ダン","x":"いもうとです。"},{"s":"アントン","x":"はは。かわいいですね。"}]}],"soal":["① Dengarkan audio ( a, b, c, d ) dan pilihlah yang sesuai untuk foto","keluarga dibawah ini.","② よんで、こたえましょう。ふたりは なにごで はなしますか。"],"ck":{"a":[{"l":"a","n":"050_4_4[a].mp3","p":"sound/050_4_4[a].mp3","tr":"050","d":"1yhdU-tjlAFOtcIISGKj7f_2C9khL_J-_"},{"l":"b","n":"051_4_4[b].mp3","p":"sound/051_4_4[b].mp3","tr":"051","d":"1J3bjwAsHJzuKgsrdLfs6_S8xhNc2NPGq"},{"l":"c","n":"052_4_4[c].mp3","p":"sound/052_4_4[c].mp3","tr":"052","d":"1W3buCtTXxrAzm2LxV41hKXGK7KiOzxkr"},{"l":"d","n":"053_4_4[d].mp3","p":"sound/053_4_4[d].mp3","tr":"053","d":"18gLROarlGLtGbL1DNLMMCOuxKILewS5c"}],"f":["Jawaban Gambar 1 (huruf a–d)","Jawaban Gambar 2 (a–d)","Jawaban Gambar 3 (a–d)","Jawaban Gambar 4 (a–d)"],"t":"① Dengarkan audio ( a, b, c, d ) dan pilihlah yang sesuai untuk foto\nkeluarga dibawah ini.","d":"https://drive.google.com/drive/folders/1QfbpS9v74Z1XUlM4oFB6v0o_PlmeKJJ6"}},
{"no":2,"title":"たべもの","target":["Berbicara mengenai makanan favorit","Menawarkan minuman","Bercerita mengenai kebiasaan makan pagi","Menyatakan masakan favorit","Bercakap-cakap dengan teman di mana akan makan siang bersama","Memesan makanan dan minuman secara sederhana di restoran"],"tips":"2.  Masakan Jepang","kotoba":[{"jp":"あさごはん","id":"sarapan"},{"jp":"あまり（～ない）","id":"(tidak) begitu"},{"jp":"いつも","id":"selalu"},{"jp":"ぎゅうにゅう","id":"susu sapi"},{"jp":"くだもの","id":"buah-buahan"},{"jp":"こうちゃ","id":"teh hitam (English tea)"},{"jp":"ごはん","id":"nasi"},{"jp":"すき（な）","id":"suka"},{"jp":"たべます／食べます","id":"makan"},{"jp":"たべもの／（食べもの）","id":"makanan"},{"jp":"にく／肉","id":"daging"},{"jp":"のみます／飲みます","id":"minum"},{"jp":"のみもの（飲みもの）","id":"minuman"},{"jp":"ビール","id":"bir"},{"jp":"みず／水","id":"air"},{"jp":"みそしる","id":"sup miso"},{"jp":"よく","id":"sering"},{"jp":"ワイン","id":"minuman anggur"},{"jp":"あります","id":"ada/diadakan (pesta; kegiatan; dll)"},{"jp":"いきます／行きます","id":"pergi"},{"jp":"うどん","id":"mi udon"},{"jp":"おいしい","id":"enak"},{"jp":"おかね（かね）／お金（金）","id":"uang"},{"jp":"おすし（すし）","id":"sushi"},{"jp":"おそい","id":"lambat/terlambat"},{"jp":"おそば（そば）","id":"mi soba"},{"jp":"カレー","id":"kari/kare"},{"jp":"きょう","id":"hari ini"},{"jp":"きらい（な）","id":"benci"},{"jp":"コーヒーショップ","id":"kedai kopi/kafe"},{"jp":"サンドイッチ","id":"sandwich/roti berlapis"},{"jp":"じかん","id":"jam"},{"jp":"じゃあ","id":"kalau begitu…"},{"jp":"すし","id":"sushi"},{"jp":"そば","id":"mi soba"},{"jp":"たかい","id":"mahal"},{"jp":"バナナ","id":"pisang"},{"jp":"はやい","id":"cepat"},{"jp":"ハンバーガー","id":"hamburger"},{"jp":"ピザ","id":"pizza"},{"jp":"ひるごはん","id":"makan siang"},{"jp":"まずい","id":"tidak enak/tidak menggugah selera"},{"jp":"やさん／～や（さん）","id":"toko/restoran ..."},{"jp":"やすい","id":"murah"},{"jp":"ラーメン","id":"mi ramen"},{"jp":"りょうり","id":"masakan"}],"kanji":[{"k":"魚","r":"さかな","m":"Ikan"},{"k":"肉","r":"にく","m":"Daging"},{"k":"卵","r":"たまご","m":"Telur"},{"k":"水","r":"みず","m":"Air"},{"k":"食べます","r":"たべます","m":"Makan"},{"k":"飲みます","r":"のみます","m":"Minum"}],"bunpou":[{"t":"～ が すきです","exp":"Digunakan saat berbicara tentang suka dan tidak suka akan suatu hal/benda .","pola":["Pola","N","(Makanan/Minuman)","が","すき","です。","は","じゃないです。","が","ですか。","なに","が","すき","ですか。"],"ex":[{"jp":"わたしは くだものが すきです。","id":"Saya suka buah."},{"jp":"ビールは すきじゃないです。","id":"Saya tidak suka bir."},{"jp":"A：たなかさんは 魚（さかな） が すきですか。","id":"Mr. Tanaka, apakah Anda suka ikan? B：はい、すきです。 Ya, saya suka."},{"jp":"A：コーヒーが すきですか。","id":"Apakah Anda suka kopi? B：いいえ、すきじゃないです。 Tidak, saya tidak suka."},{"jp":"A：たべものは なにが すきですか。","id":"Makanan apa yang Anda suka? B：やさいが すきです。 Saya suka sayuran."},{"jp":"わたしは 肉（にく） が すきです。魚（さかな） も すきです。","id":"Saya suka daging. Saya juga suka ikan."}]},{"t":"～ を ～ ます","exp":"Digunakan saat menyatakan aktivitas/kegiatan","pola":["Pola","N","を","V","ます。","は","ません。","を","ますか。","なに","を","V","ますか。"],"ex":[{"jp":"わたしは あさごはんを たべます。","id":"Saya makan pagi/ sarapan."},{"jp":"A：なにを たべますか。","id":"Apa yang Anda makan? B：ラーメンと たまごを たべます。 Saya makan mie ramen dan telur."},{"jp":"A：なにを のみますか。","id":"Apa yang Anda minum? B：ビールを のみます。ワインも のみます。 Saya minum bir. Saya juga minum anggur."},{"jp":"わたしは コーヒーは のみません。","id":"Saya tidak minum kopi."},{"jp":"A：いつも あさごはんを たべますか。","id":"Apakah Anda selalu sarapan? B：いいえ、たべません。 Tidak, saya tidak makan."}]},{"t":"よく ～ ます","exp":"Digunakan saat mengatakan seberapa sering sesuatu dilakukan.","pola":["Pola","よく","V","ます。","あまり","ません。"],"ex":[{"jp":"ホセさんは コーヒーを よく のみます。","id":"Mr. Jose sering minum kopi."},{"jp":"シンさんは こうちゃは あまり のみません。","id":"Tuan Shin jarang minum teh."},{"jp":"A：よく 肉（にく） を たべますか。","id":"Apakah Anda sering makan daging? B：いいえ、肉"},{"jp":"にく は あまり たべません。","id":"Tidak, saya jarang makan daging."}]},{"t":"すきな ～ は ～ です","exp":"Digunakan saat berbicara tentang apa yang disukai atau tidak disukai dalam kategori tertentu.","pola":["Pola","すきな","N1","は","N2","です。","きらいな","すきな","N","は","なん","ですか。","きらいな"],"ex":[{"jp":"すきな りょうりは てんぷらです。","id":"Masakan favorit saya adalah tempura."},{"jp":"きらいな たべものは 魚です。","id":"Masakan yang tidak saya suka adalah ikan."},{"jp":"A：すきな りょうりは なんですか。","id":"Apa masakan yang kamu sukai ? B：すしです。 sushi."}]},{"t":"～ で ～ ます","exp":"Digunakan ketika berbicara tentang tempat seseorang melakukan aktivitas/kegiatan.","pola":["Pola","N","(Tempat)","で","V","ます。","どこ","で","V","ますか。"],"ex":[{"jp":"コーヒーショップで サンドイッチを 食（た） べます。","id":"Saya makan sandwich di kedai kopi."},{"jp":"A：きょう どこで ひるごはんを 食（た） べますか。","id":"hari ini , makan siang Di mana ? B：あの みせで 食"},{"jp":"た べます。","id":"makan di toko itu."}]},{"t":"～ は ～ （いけいようし）です","exp":"Digunakan ketika pembicara memberikan pendapat atau pemikiran tentang sesuatu.","pola":["Pola","N","は","イA－い","です。","イA－く","ないです。","どうですか"],"ex":[{"jp":"「ふじや」は やすいです。","id":"\"Fujiya\" murah."},{"jp":"あの おすしやさんは たかくないです。","id":"Toko sushi itu tidak mahal."},{"jp":"A：あの ラーメンやさんは どうですか。","id":"Bagaimana dengan toko ramen itu? B：おいしいですよ。わたしは すきです。 Enak loh. Saya menyukainya."}]}],"kaiwa":[{"t":"ひるごはんを 食べます。","lines":[{"s":"かわさき","x":"なにが すきですか。"},{"s":"ダン","x":"やさいが すきです。"},{"s":"かわさき","x":"肉は?"},{"s":"ダン","x":"肉は すきじゃないです。あまり 食べません。"},{"s":"かわさき","x":"へえー。わたしは 魚が すきです。"}]},{"t":"しょくどうに います。","lines":[{"s":"かわさき","x":"コーヒー、飲みますか。"},{"s":"まつもと","x":"はい、おねがいします。"},{"s":"かわさき","x":"はい、どうぞ。"},{"s":"まつもと","x":"すみません。"},{"s":"かわさき","x":"コーヒー、飲みますか。"},{"s":"ダン","x":"いいえ、けっこうです。わたしは こうちゃを 飲みます。"}]},{"t":"まいさんに あさごはんの しゅうかんを ききます。","lines":[{"s":"ききて","x":"まいさん、まいにち あさごはんを 食べますか。"},{"s":"まい","x":"はい、もちろん 食べます。"},{"s":"ききて","x":"そうですか。なにを 食べますか。"},{"s":"まい","x":"うーん、そうですね。パン、やさい…。それから 卵を いつも 食べます。"},{"s":"ききて","x":"なにを 飲みますか。"},{"s":"まい","x":"こうちゃを 飲みます。"}]},{"t":"さとうさんに すきな りょうりの はなしを ききます。","lines":[{"s":"ききて","x":"さとうさん、すきな りょうりは なんですか。"},{"s":"さとう","x":"そうですね、うどんが すきです。"},{"s":"ききて","x":"そばは?"},{"s":"さとう","x":"はい、そばも すきです。ラーメンも すきですよ。"}]},{"t":"ひるやすみに なりました。","lines":[{"s":"まつもと","x":"きょうは どこで 食べますか。"},{"s":"かわさき","x":"そうですね…。あの みせで 食べましょう。"},{"s":"まつもと","x":"ラーメンですか。"},{"s":"かわさき","x":"はい。あの みせは おいしいですよ。"},{"s":"まつもと","x":"じゃ、そうしましょう。"},{"s":"りょうりは","x":"なんですか。 すきです。 すきですよ。 食べますか。"},{"s":"みせで","x":"食べましょう。 おいしいですよ。"}]},{"t":"まいさんは ハンバーガーの みせで しょくじします。","lines":[{"s":"てんいん","x":"いらっしゃいませ。"},{"s":"まい","x":"すみません、"},{"s":"まい","x":"チーズバーガー ひとつと オレンジジュース ひとつ ください。"},{"s":"てんいん","x":"はい、チーズバーガー ひとつと オレンジジュース ひとつですね。"},{"s":"てんいん","x":"630 えんです。"},{"s":"てんいん","x":"ありがとうございます。"},{"s":"てんいん","x":"どうも ありがとうございます。"}]}],"soal":["① この かぞく は なにが すきですか。なにを よく たべますか。","(apa yang disukai keluarga ini, dan apa yang sering dimakan ?)","すきです／よく たべます","すきじゃないです／あまり たべません","ちち","はは","わたし","② ３にんで いっしょに あさごはん を たべます。どれが いいですか。ひとつ","えらびましょう。","(ketiga nya makan pagi Bersama. Manakah yang sesuai, pilihlah","salah satu gambar dibawah ini)","「どこで ひるごはん を たべますか。」","① たなかさん、キムさん、のださん は どこで ひるごはん を たべますか。"],"ck":{"a":[{"l":"1","n":"069_5_4_dokkai.mp3","p":"sound/069_5_4_dokkai.mp3","tr":"069","d":"16Zbyf4476WoOB_sxtuinBcmqyu2-59Va"}],"f":["① Tabel: suka & sering dimakan (ayah/ibu/watashi)","① Tabel: nggak suka & jarang dimakan","② Nomor gambar sarapan bareng"],"t":"① この かぞく は なにが         すきですか。なにを             よく たべますか。\n(apa yang disukai keluarga ini, dan apa yang sering dimakan ?)\n\nすきです／よく たべます                   すきじゃないです／あまり たべません\n\nちち\n\nはは\n\nわたし\n\n② ３にんで     いっしょに あさごはん を たべます。どれが いいですか。ひとつ\nえらびましょう。\n(ketiga nya makan pagi Bersama. Manakah yang sesuai, pilihlah\nsalah satu gambar dibawah ini)","d":"https://drive.google.com/drive/folders/1SuyBFYnBnwFaOwLGG_tSL6FTI8p00r_S"}},
{"no":3,"title":"いえ","target":["Menyatakan bagaimana tempat tinggal kita","Menyatakan ada benda apa saja di rumah kita","Bertanya di mana benda harus diletakkan dan menjawab pertanyaan tersebut","Mengunjungi rumah teman/ menyambut teman yang berkunjung ke rumah","Memandu tamu di dalam rumah"],"tips":"3.  Rumah di Jepang","kotoba":[{"jp":"あかるい","id":"Terang"},{"jp":"あたらしい／新しい","id":"Baru"},{"jp":"アパート","id":"apartemen"},{"jp":"いくつ","id":"berapa ... <untuk benda>"},{"jp":"いち／一","id":"Satu"},{"jp":"いっこだて","id":"bangunan satu rumah"},{"jp":"おおきい／大きい","id":"besar/lebar"},{"jp":"おとこ","id":"laki-laki/pria"},{"jp":"おんな","id":"perempuan"},{"jp":"きょうと","id":"Kyoto"},{"jp":"くらい","id":"Gelap"},{"jp":"こうえん","id":"Taman"},{"jp":"せまい","id":"Sempit"},{"jp":"ゼロ","id":"Nol"},{"jp":"ちいさい／小さい","id":"Kecil"},{"jp":"ちかく","id":"Dekat"},{"jp":"デパート","id":"pusat perbelanjaan"},{"jp":"でも","id":"tetapi/tapi"},{"jp":"ともだち","id":"Teman"},{"jp":"に／二","id":"Dua"},{"jp":"ひとつ（１つ／一つ）","id":"satu <untuk benda>"},{"jp":"ひろい","id":"luas/besar"},{"jp":"ふたつ（２つ／二つ）","id":"dua <untuk benda>"},{"jp":"ふるい／古い","id":"tua/lama"},{"jp":"ペット","id":"binatang peliharaan"},{"jp":"へや","id":"kamar/ruangan"},{"jp":"マンション","id":"kondominium/apartemen mewah"},{"jp":"みっつ（３つ／三つ）","id":"tiga <untuk benda>"},{"jp":"やすみ（休み）","id":"libur/liburan"},{"jp":"あ","id":"Ah"},{"jp":"いい","id":"bagus/baik"},{"jp":"うえ","id":"Atas"},{"jp":"ええと／ええっと","id":"hmmm…"},{"jp":"おふろ（ふろ）","id":"ofuro (bak tempat berendam mandi air panas ala"},{"jp":"カップ","id":"Cangkir"},{"jp":"きれい（な）","id":"Indah"},{"jp":"げんかん","id":"(area) pintu masuk"},{"jp":"こちら sebelah sini/tempat ini <bentuk formal/santundari ここ これ","id":"Ini"},{"jp":"した","id":"Bawah"},{"jp":"しゃしん","id":"Foto"},{"jp":"だいどころ","id":"Dapur"},{"jp":"たな","id":"Rak"},{"jp":"どうぞ","id":"Silakan"},{"jp":"どうも","id":"(terima kasih) banyak"},{"jp":"なか","id":"Dalam"},{"jp":"にわ","id":"pekarangan/kebun/taman"},{"jp":"にんぎょう","id":"Boneka"},{"jp":"はこ","id":"Kotak"},{"jp":"よこ","id":"samping"}],"kanji":[{"k":"大きい","r":"おおきい","m":"Besar/Lebar"},{"k":"小さい","r":"ちいさい","m":"Kecil"},{"k":"新しい","r":"あたらしい","m":"Baru"},{"k":"古い","r":"ふるい","m":"Tua/Lama"}],"bunpou":[{"t":"～ に ～ が あります","exp":"Digunakan saat menanyakan atau menjelaskan lokasi suatu benda mati.","pola":["Pola","N1","(Tempat)","に","N2","が","あります。","は","ありません。","N","(Tempat)","に","なに","が","ありますか。"],"ex":[{"jp":"わたしの へやに ソファが あります。","id":"Ada sofa di kamar saya."},{"jp":"よしださんの いえに でんわは ありません。","id":"Tidak ada telepon di rumah Mr. Yoshida."},{"jp":"A：やまださんの いえに テレビが ありますか。","id":"di rumah Mr. Tanaka Apakah ada televisi ? B：いいえ、ありません。 Tidak, tidak ada."},{"jp":"A：あの へやに なにが ありますか。","id":"di ruangan itu ada apa ? B：テーブルと ベッドが あります。 Ada meja dan tempat tidur."}]},{"t":"～ に ～ が います","exp":"Digunakaan saat menyatakan/menanyakan keberadaan seseorang (benda hidup ) di suatu tempat.","pola":["Pola","N1","(Tempat)","に","N2","が","います。","は","いません。","N","(Tempat)","に","だれ","が","いますか。"],"ex":[{"jp":"わたしの いえに いぬが います。","id":"Ada anjing di rumah saya."},{"jp":"あの へやに がくせいは いません。","id":"Tidak ada siswa di ruangan itu."},{"jp":"A：せんせいの うちに ねこが いますか。","id":"Apakah ada kucing di rumah guru? B：いいえ、いません。 tidak, tidak ada."},{"jp":"A：３０１の へやに だれが いますか。","id":"Siapa yang ada di kamar 301? B：おとこの がくせいが います。 Ada siswa laki-laki."}]},{"t":"～ に ～ が ～ あります","exp":"Digunakan saat mengatakan berapa banyak sesuatu yang ada di suatu tempat.","pola":["Pola","N1","(Tempat)","に","N2","が","Satuan hitung","あります。","いくつ","ありますか。","N1","(Tempat)","に","N2","が","Satuan hitung","います。","なんにん","いますか。","Satuan Hitung","～つ","～にん","もの","ひと","ひとつ","ひとり","ふたつ","ふたり","みっつ","さんにん","よっつ","よにん","いつつ","ごにん","むっつ","ろくにん","ななつ","しちにん/ななにん","やっつ","はちにん","ここのつ","きゅうにん","とお","じゅうにん","?","いくつ","なんにん"],"ex":[{"jp":"たなかさんの いえに いすが ２つ あります。","id":"Ada dua kursi di rumah Mr. Tanaka."},{"jp":"A：いえに へやが いくつ ありますか。","id":"Berapa banyak kamar yang ada di rumah Anda? B：３つ あります。 Ada tiga."},{"jp":"A：１０４の へやに がくせいが なんにん いますか。","id":"Berapa banyak siswa yang ada di kamar 104? B：ふたり います。 Ada dua siswa."}]},{"t":"～ は ～ （いけいようし）です","exp":"Digunakan saat menggambarkan sifat atau karakteristik , dan kondisi suatu objek.","pola":["Pola","N","は","イA－い","です。","イA－く","ないです。","N","は","イA－い","ですか。","はい、","イA－い","です。","いいえ、","イA－く","ないです。","イA－い","です。"],"ex":[{"jp":"わたしの いえは ふるいです。","id":"Rumah saya sudah tua/usang."},{"jp":"A：たなかさんの いえは あたらしいですか。","id":"apakah rumah Mr. Tanaka baru ? B：はい、あたらしいです。 iya, baru."},{"jp":"A：シンさんの いえは おおきいですか。","id":"apakah rumah Mr. Shin besar ? B：いいえ、おおきくないです。 Tidak, tidak besar."}]},{"t":"～ と すんで います","exp":"Digunakan untuk menjelaskan dengan siapa seseorang tinggal.","pola":["Pola","N1","(Orang)","は","N2","(Orang)","と","すんで います。","ひとりで","N1","(Orang)","は","だれと","すんで いますか。"],"ex":[{"jp":"わたしは おっとと すんで います。","id":"Saya tinggal bersama suami saya."},{"jp":"わたしの いもうとは ひとりで すんで います。","id":"Adik saya tinggal sendirian."},{"jp":"A：だれと すんで いますか。","id":"Dengan siapa Anda tinggal? B：つまと すんで います。 Saya tinggal bersama istri saya."}]},{"t":"～ は ～ の ～ です","exp":"Digunakan untuk menunjukkan lokasi sesuatu secara detail.","pola":["Pola","N1","は","N2","の","うえ","です。","した","なか","よこ","N1","は","どこ","ですか。"],"ex":[{"jp":"ほんは たなの うえです。","id":"Buku ada diatas rak."},{"jp":"トイレは おふろの まえです。","id":"Toilet ada di depan bak mandi."},{"jp":"にほんの ちゃわんは はこの なかです。","id":"Mangkuk Jepang ada di dalam kotak."},{"jp":"A：いぬは どこですか。","id":"anjing ada dimana ? B：ベッドの したです。 ada di bawah tempat tidur."}]}],"kaiwa":[{"t":"うえださんの いえの はなしを ききます。","lines":[{"s":"ききて","x":"うえださんは どこに すんで いますか。"},{"s":"うえだ","x":"おおさかに すんで います。"},{"s":"ききて","x":"そうですか。いっこだてですか。"},{"s":"うえだ","x":"はい、いっこだてです。"},{"s":"ききて","x":"うえださんの いえは 新しいですか。"},{"s":"うえだ","x":"いいえ、古いです。でも、あかるいです。"}]},{"t":"きむらさんの いえについて ききます。","lines":[{"s":"ききて","x":"きむらさんの いえに なにが ありますか。"},{"s":"きむら","x":"わたしの いえには へやが 5 つ あります。"},{"s":"ききて","x":"へぇ、ひろいですね。へやに なにが ありますか。"},{"s":"きむら","x":"えーと、ソファと テレビが あります。おおきい テーブ ルも ありますよ。"},{"s":"ききて","x":"わぁ、いいですね。"}]},{"t":"かわさきせんせいが かたづけを して います。","lines":[{"s":"まつもと","x":"かわさきせんせい、この ファイルは どこですか。"},{"s":"かわさき","x":"この たなの なかに おねがいします。"},{"s":"まつもと","x":"ここですね。"}]},{"t":"サラさんが かわさきせんせいの いえを ほうもんします。","lines":[{"s":"かわさき","x":"はい。"},{"s":"サラ","x":"こんにちは、サラです。"},{"s":"かわさき","x":"ああ、はーい。"},{"s":"かわさき","x":"いらっしゃい。どうぞ あがって ください。"},{"s":"サラ","x":"おじゃまします。"},{"s":"かわさき","x":"この スリッパ、どうぞ。"},{"s":"サラ","x":"ありがとうございます。"},{"s":"かわさき","x":"どうぞ。"},{"s":"サラ","x":"わぁ、きれいな いえですね。"},{"s":"サラ","x":"わぁ、きれいな いえを ほうもんします。"}]},{"t":"サラさんが かわさきせんせいの いえに あそびに きました。","lines":[{"s":"かわさき","x":"どうぞ。"},{"s":"サラ","x":"ひろい いえですね。"},{"s":"かわさき","x":"ちょっと みますか。"},{"s":"サラ","x":"はい。"},{"s":"かわさき","x":"ここは だいどころです。"},{"s":"かわさき","x":"ここは トイレです。"},{"s":"かわさき","x":"ここは おしいれです。"},{"s":"サラ","x":"へぇー。"}]}],"soal":["① ４にんの いえは どれですか。","( yang manakah rumah mereka ? )","② a と b、どちらが ただしいですか。","( manakah jawaban yang benar a atau b )","「３にんの いえは どれですか。」","１．（   ）","２．（   ）","３．（   ）"],"ck":{"a":[{"l":"1","n":"098_7_3_2(3)[1]_kuno_san.mp3","p":"sound/098_7_3_2(3)[1]_kuno_san.mp3","tr":"098","d":"1Wcu_EbCyqcyOSjT6ZSJI2cMTijUt46PI"},{"l":"2","n":"099_7_3_2(3)[2]_yoshida_san.mp3","p":"sound/099_7_3_2(3)[2]_yoshida_san.mp3","tr":"099","d":"1fatHnWkvYsVnST8KwsXM4baIcdlCGbkl"},{"l":"3","n":"100_7_3_2(3)[3]_paku_san.mp3","p":"sound/100_7_3_2(3)[3]_paku_san.mp3","tr":"100","d":"1kO0A3J8-xGMpEu29rR1wRaTgd6sfqULx"},{"l":"4","n":"101_7_3_2(3)[4]_choo_san.mp3","p":"sound/101_7_3_2(3)[4]_choo_san.mp3","tr":"101","d":"1in33Sd1uIhBZMWrmPg8ewi2Phnj7UFNO"},{"l":"5","n":"112_8_2_2(1)[1].mp3","p":"sound/112_8_2_2(1)[1].mp3","tr":"112","d":"1jDkeHudaR3EIEjz0BHmGl5DU_E2grIoR"},{"l":"6","n":"113_8_2_2(1)[2].mp3","p":"sound/113_8_2_2(1)[2].mp3","tr":"113","d":"1_vD878o6jK2XE8ZhSin8TfI76PN0sYzP"},{"l":"7","n":"114_8_2_2(1)[3].mp3","p":"sound/114_8_2_2(1)[3].mp3","tr":"114","d":"11JQ4Dhan4gM0ArLKUnmMjRc_TTXrPmoW"},{"l":"8","n":"115_8_2_2(1)[4].mp3","p":"sound/115_8_2_2(1)[4].mp3","tr":"115","d":"1T-185cemrs19pj3IMc-GD3szjVZZDahb"}],"f":["① Rumah no. berapa","② a atau b"],"t":"① ４にんの     いえは     どれですか。\n( yang manakah rumah mereka ? )\n\n② a と b、どちらが      ただしいですか。\n( manakah jawaban yang benar a atau b )","d":"https://drive.google.com/drive/folders/1B8r9RZ0LGHwMLvso3NzIyCGIlKtDRJQw"}},
{"no":4,"title":"せいかつ","target":["Menyatakan waktu melakukan sesuatu","Berbicara mengenai rutinitas harian","Berbicara mengenai jadwal satu minggu.","Berbicara kapan sebaiknya mengadakan pesta"],"tips":"4. Sistem 24 jam di Jepang","kotoba":[{"jp":"あびます","id":"Mandi"},{"jp":"いそがしい","id":"Sibuk"},{"jp":"いちにち（一日）","id":"satu hari"},{"jp":"いつ","id":"Kapan"},{"jp":"いま","id":"Sekarang"},{"jp":"うち","id":"Rumah"},{"jp":"うんどう","id":"Olahraga"},{"jp":"ええ","id":"ya/oke/baiklah"},{"jp":"おきます","id":"Bangun"},{"jp":"おんがく","id":"Musik"},{"jp":"かいしゃ","id":"Kantor"},{"jp":"かえります","id":"Pulang"},{"jp":"かきます／書きます","id":"Menulis"},{"jp":"かじ","id":"pekerjaan rumah tangga"},{"jp":"がっこう","id":"Sekolah"},{"jp":"ききます／聞きます","id":"Mendengar"},{"jp":"く／九","id":"Sembilan"},{"jp":"ごご","id":"setelah tengah hari sampai malam hari/PM"},{"jp":"ごぜん","id":"pagi hari (sebelum tengah hari) AM"},{"jp":"ごろ／～ごろ","id":"kira-kira…"},{"jp":"さんぽ","id":"jalan-jalan"},{"jp":"じ／～時","id":"jam.../pukul…"},{"jp":"しごと","id":"Pekerjaan"},{"jp":"しち／七","id":"Tujuh"},{"jp":"します","id":"Melakukan"},{"jp":"じゅう／十","id":"Sepuluh"},{"jp":"しんぶん（新聞）","id":"koran/surat kabar"},{"jp":"スポーツジム","id":"ruang olahraga (gym)"},{"jp":"せいかつ","id":"hidup/kehidupan"},{"jp":"なんじ","id":"jam berapa/pukul berapa"},{"jp":"にっき","id":"buku harian"},{"jp":"ニュージーランド","id":"Selandia Baru"},{"jp":"ニューヨーク","id":"New York"},{"jp":"ねます","id":"Tidur"},{"jp":"はあ","id":"hmm .../ya ..."},{"jp":"はいります","id":"Masuk"},{"jp":"はち／八","id":"Delapan"},{"jp":"はやい","id":"Cepat"},{"jp":"はん／～半","id":"setengah ... (untuk waktu)"},{"jp":"ばんごはん","id":"makan malam"},{"jp":"ふん／ぷん／～分","id":"… menit"},{"jp":"べんきょうします","id":"Belajar"},{"jp":"まいにち","id":"setiap hari"},{"jp":"まず","id":"pertama-tama/pertama"},{"jp":"みます／見ます","id":"melihat/menonton"},{"jp":"よみます／読みます","id":"Membaca"},{"jp":"あした","id":"Besok"},{"jp":"インターネット","id":"Internet"},{"jp":"かいもの／買いもの","id":"Belanja"},{"jp":"がつ／～月","id":"bulan … (nama bulan)"},{"jp":"かようび／火よう日","id":"hari Selasa"},{"jp":"きのう","id":"Kemarin"},{"jp":"きます／来ます","id":"Datang"},{"jp":"きもち","id":"Perasaan"},{"jp":"きんようび／金よう日","id":"hari Jumat"},{"jp":"ぐらい／～ぐらい","id":"kira-kira"},{"jp":"げつようび／月よう日","id":"hari Senin"},{"jp":"コース","id":"Kursus"},{"jp":"コンサート","id":"Konser"},{"jp":"こんしゅう","id":"minggu ini"},{"jp":"ざんぎょう","id":"Lembur"},{"jp":"ざんぎょうします","id":"melakukan lembur"},{"jp":"じかん／～じかん","id":"… jam"},{"jp":"しょくじ","id":"Makan"},{"jp":"すいようび／水よう日","id":"hari Rabu"},{"jp":"せんしゅう","id":"minggu lalu"},{"jp":"だいじょうぶ（な）","id":"oke/tidak apa-apa"},{"jp":"だめ（な）","id":"tidak baik/tidak mungkin"},{"jp":"テニス","id":"Tenis"},{"jp":"どう","id":"bagaimana"},{"jp":"ときどき","id":"kadang-kadang"},{"jp":"どようび／土よう日","id":"hari Sabtu"},{"jp":"なんじかん","id":"berapa jam"},{"jp":"にちようび／日よう日","id":"hari Minggu"},{"jp":"びじゅつかん","id":"gedung kesenian/museum seni"},{"jp":"びょういん","id":"rumah sakit"},{"jp":"もくようび／木よう日","id":"hari Kamis"},{"jp":"ヨガ","id":"Yoga"},{"jp":"よてい","id":"Jadwal"},{"jp":"らいしゅう","id":"minggu depan"}],"kanji":[{"k":"～時（5 時）","r":"～じ","m":"Jam ～ (jam 5)"},{"k":"～分（5 時 15 分）","r":"～ふん／ぷん","m":"～ menit (jam  5:15 menit)"},{"k":"～半（7 時半）","r":"～はん","m":"～ setengah/30 menit"},{"k":"月","r":"げつ","m":"Senin"},{"k":"火","r":"か","m":"Selasa"},{"k":"水","r":"すい","m":"Rabu"},{"k":"木","r":"もく","m":"Kamis"},{"k":"金","r":"きん","m":"Jumat"},{"k":"土","r":"ど","m":"Sabtu"},{"k":"日","r":"にち","m":"Minggu"},{"k":"～よう日（月よう日）～ようび（げつようび）","r":"","m":"Hari ～ (hari senin)"}],"bunpou":[{"t":"～ じです","exp":"Digunakan saat berbicara tentang waktu.","pola":["Pola","いま","～ じ","です。","いま","なんじ","ですか。"],"ex":[{"jp":"いま １０時（じ） です。","id":"Sekarang jam sepuluh."},{"jp":"ニューヨークは あさ ７時です。","id":"New York jam tujuh pagi."},{"jp":"いま ４時（じ） ３０分（ふん） ／４時半（じはん） です。","id":"Sekarang jam 4:30 /setengah empat."},{"jp":"A：いま なんじですか。","id":"Jam berapa sekarang? B：ごご ２時半です。 2:30 sore"},{"jp":"A：インドは いま なんじですか。","id":"Jam berapa sekarang di India? B：よる １１時です。 jam 11 malam."}]},{"t":"～ じ に ～ ます","exp":"Digunakan saat melakukan aktivitas/kegiatan pada waktu tertentu.","pola":["Pola","～じ","に","V","ます。","ごろ","なんじに","V","ますか。","いつ"],"ex":[{"jp":"わたしは ６時（じ） に おきます。","id":"Saya bangun jam 6."},{"jp":"A：のださんは まいにち なんじに ねますか。","id":"Mr. Noda setiap hari tidur jam berapa ? B：１１時"},{"jp":"じ に ねます。","id":"saya tidur jam 11."},{"jp":"まいにち １２時半（じはん） ごろ ねます。","id":"Saya tidur sekitar jam setengah 12 setiap hari."},{"jp":"A：いつ おふろに はいりますか。","id":"Kapan Anda mandi? B：あさです。８時"},{"jp":"じ ごろ はいります。","id":"Di pagi hari. Saya mandi sekitar jam 8."}]},{"t":"～ から ～ まで です","exp":"Digunakan ketika berbicara tentang waktu awal dan akhir sesuatu.","pola":["Pola","N1","(Waktu mulai)","から","N2","(Waktu berakhir)","まで","です。"],"ex":[{"jp":"わたしの かいしゃは ９時（じ） から ５時半（じはん） までです。","id":"Jam kerja perusahaan saya adalah dari jam 9 hingga 5:30."},{"jp":"わたしは 月（げつ） よう日（び） から 金（きん） よう日（び） まで かいしゃに いきます。","id":"Saya pergi bekerja dari Senin sampai Jumat."},{"jp":"A：がっこうは なんじから なんじまでですか。","id":"Sekolah dari jam berapa samapi jam berapa ? B：８時半"},{"jp":"じはん から ３時（じ） までです。","id":"Dari jam 8:30 sampai jam 3."}]},{"t":"～ じかん ～ ます","exp":"Digunakan saat mengatakan berapa lama seseorang melakukan tindakan.","pola":["Pola","～  じかん","V","ます。","なんじかん","V","ますか。","Jam","Menit","いちじかん","いっぷん","にじかん","にふん","さんじかん","さんぷん","よじかん","よんぷん","ごじかん","ごふん","ろくじかん","ろっぷん","ななじかん","しちじかん","ななふん","はちじかん","はっぷん","くじかん","きゅうふん","じゅうじかん","じゅっぷん","?","なんじかん","なんぷん","どのくらい","どのくらい"],"ex":[{"jp":"まいにち ７じかん しごとを します。","id":"Saya bekerja selama tujuh jam setiap hari."},{"jp":"A：まいにち なんじかん テレビを みますか。","id":"Berapa jam Anda menonton TV setiap hari? B：２じかんぐらい みます。 Saya menonton TV sekitar dua jam."},{"jp":"シ ンさんは ３０分（ぷん） ぐらい うんどうを します。","id":"Mr. Shin berolahraga selama sekitar tiga puluh menit."},{"jp":"まいにち １じかんはんぐらい テレビを みます。","id":"Saya menonton TV selama sekitar satu setengah jam setiap hari."}]},{"t":"～ が いいです","exp":"Digunakan saat mengatakan hari, waktu, atau tanggal yang sesuai.","pola":["Pola","いつ","が","いいですか。","なんじ","N","(keterangan waktu)","が","いいです。","は","だめです。","N","(keterangan waktu)","は","どうですか。"],"ex":[{"jp":"A：いつが いいですか。","id":"Sebaiknya kapan ? / bisanya kapan ? B：土"},{"jp":"ど よう日（び） が いいです。","id":"Baiknya hari sabtu."},{"jp":"A：らいしゅうの しょくじは いつが いいですか。","id":"Makan-makan minggu depan sebaiknya kapan ? B：火"},{"jp":"か よう日（び） が いいです。","id":"Baiknya hari selasa. A：すみません。火"},{"jp":"か よう日（び） は だめです。ははと コンサートにいきます。","id":"Maaf. Selasa tidak bisa. Saya akan pergi ke konser dengan ibu saya."},{"jp":"A：なんじが いいですか。","id":"Baiknya jam berapa ? B：６時は どうですか。 Bagaimana kalau jam 6 ? A：いいですよ。 Okay"}]}],"kaiwa":[{"t":"あさです。もうすぐ じゅぎょうが はじまります。","lines":[{"s":"ダン","x":"おはよう。"},{"s":"アントン","x":"おはよう。"},{"s":"ダン","x":"まいにち なんじに おきますか。"},{"s":"アントン","x":"4 時に おきます。"},{"s":"ダン","x":"えー、はやいですね。じゃ、なんじに ねますか。"},{"s":"アントン","x":"9 時ごろ ねます。"},{"s":"ダン","x":"そうですか。はやいですね。"}]},{"t":"まいさんに いちにちの せいかつを ききます。","lines":[{"s":"ききて","x":"まいさん、まいにち なんじに おきますか。"},{"s":"まい","x":"まいにち 7 時に おきます。"},{"s":"ききて","x":"そうですか。それから なにを しますか。"},{"s":"まい","x":"8 時に がっこうに いきます。5 時ごろ うちに かえります。"},{"s":"ききて","x":"よるは なにを しますか。"},{"s":"まい","x":"べんきょうします。ときどきですけど…"}]},{"t":"きむらさんに こんしゅうの スケジュールを ききます。","lines":[{"s":"ききて","x":"きむらさん、こんしゅうは いそがしいですか。"},{"s":"きむら","x":"えーと、火よう日は ざんぎょうします。"},{"s":"きむら","x":"それから、水よう日から 金よう日までソウルに いきます。"},{"s":"ききて","x":"ソウルですか。おしごとですか。"},{"s":"きむら","x":"はい、しごとです。"},{"s":"ききて","x":"そうですか。"},{"s":"きむら","x":"日よう日は つまと テニスを します。"},{"s":"きむら","x":"それから、かぞくと レストランで しょくじを します。"}]},{"t":"もうすぐ アントンさんの たんじょうびです。","lines":[{"s":"ダン","x":"らいしゅう アントンさんの バースデーパーティー を します。"},{"s":"ダン","x":"わたしは 土よう日と 日よう日が だいじょうぶです。 かわさきせんせいは?"},{"s":"かわさき","x":"日よう日は だめです。すみません。"},{"s":"ダン","x":"じゃあ、土よう日が いいですね。"},{"s":"かわさき","x":"はい。"}]}],"soal":["１．いろいろな くにの じかんを ききます。","１．インドは いま、なんじですか。（                   ）","２．エジプトは いま、なんじですか。（                  ）","３．フランスは いま、なんじですか。（                  ）","４．アメリカは いま、なんじですか。（                  ）","５．ニュージーランドは いま、なんじですか。（              ）","２．シンさんは １―４を なんじかん しますか。","１．シンさんは なんじかん しごとを しますか。（            ）","２．シンさんは なんじかん テレビを みますか。（            ）","３．シンさんは なんじかん うんどうを しますか。（           ）","４．シンさんは なんじかん インターネットを しますか。（        ）","「E メールを よみましょう。」","１．キムさんは いつ びょういんに いきますか。","２．キムさんは いつ コンサートに いきますか。","３．キムさんは いつ フランスごの がっこうに いきますか。","４．キムさんと カーラさんは いつ しょくじが できますか。"],"ck":{"a":[{"l":"1","n":"125_9_2_2(1)[1]_indo.mp3","p":"sound/125_9_2_2(1)[1]_indo.mp3","tr":"125","d":"1AePx8BX3g3Fk4TDJ3pz86m9AErUe5hVG"},{"l":"2","n":"126_9_2_2(1)[2]_ejiputo.mp3","p":"sound/126_9_2_2(1)[2]_ejiputo.mp3","tr":"126","d":"10W7BknQTQTANu37OLCbP-ZyKP4l6hHq3"},{"l":"3","n":"127_9_2_2(1)[3]_furansu.mp3","p":"sound/127_9_2_2(1)[3]_furansu.mp3","tr":"127","d":"1SNOLX39SQ9DNCxGaXsXw2-8o2k7P8YL1"},{"l":"4","n":"128_9_2_2(1)[4]_amerika.mp3","p":"sound/128_9_2_2(1)[4]_amerika.mp3","tr":"128","d":"1bAjmtWs6oAbwfoVlGsCxrjtM-kc-RYOC"},{"l":"5","n":"129_9_2_2(1)[5]_nyuujiirando.mp3","p":"sound/129_9_2_2(1)[5]_nyuujiirando.mp3","tr":"129","d":"1O5OEe4I2sbbjtaAqluRiHz5AplbgEyve"},{"l":"6","n":"155_10_3_2(1)[1].mp3","p":"sound/155_10_3_2(1)[1].mp3","tr":"155","d":"1Dfo2ymgXwdr9mQFDVGUr017fSQDrBpf0"},{"l":"7","n":"156_10_3_2(1)[2].mp3","p":"sound/156_10_3_2(1)[2].mp3","tr":"156","d":"1vm830fERKM4Vn1bkBvfoEUBrTQJkmCEE"},{"l":"8","n":"157_10_3_2(1)[3].mp3","p":"sound/157_10_3_2(1)[3].mp3","tr":"157","d":"1KeCp5QhGQbr5t18XxjErTQlZXSuF7EkN"},{"l":"9","n":"158_10_3_2(1)[4].mp3","p":"sound/158_10_3_2(1)[4].mp3","tr":"158","d":"1p_kPmZaoO3g0kxxnTIXoAZeQsYLdWoFI"}],"f":["1. インド sekarang jam","1. エジプト sekarang jam","1. フランス sekarang jam","1. アメリカ sekarang jam","1. ニュージーランド sekarang jam","2. しごと berapa jam","2. テレビ berapa jam","2. うんどう berapa jam","2. インターネット berapa jam"],"t":"１．いろいろな    くにの   じかんを   ききます。\n\n１．インドは    いま、なんじですか。（                    ）\n\n２．エジプトは    いま、なんじですか。（                   ）\n\n３．フランスは    いま、なんじですか。（                   ）\n\n４．アメリカは   いま、なんじですか。（                    ）\n\n５．ニュージーランドは      いま、なんじですか。（             ）\n\n２．シンさんは    １―４を    なんじかん    しますか。\n\n１．シンさんは    なんじかん   しごとを     しますか。（       ）\n\n２．シンさんは    なんじかん   テレビを     みますか。（       ）\n\n３．シンさんは    なんじかん   うんどうを しますか。（          ）\n\n４．シンさんは    なんじかん   インターネットを     しますか。（   ）","d":"https://drive.google.com/drive/folders/1yiJ01pVTSHRMEAcx0OHSf2b7ayDkl9Yx"}},
{"no":5,"title":"休みの日１","target":["Berbicara mengenai hobi","Bercerita mengenai hal yang dilakukan pada hari libur","Memahami informasi pada poster dan kalender tentang suatu acara","Menyatakan apakah Anda akan menghadiri suatu acara atau tidak","Menyatakan apakah Anda dapat pergi bersama seorang teman atau tidak"],"tips":"5. Komik Jepang (Manga)","kotoba":[{"jp":"アクション","id":"laga (jenis/genre film)"},{"jp":"アニメ","id":"animasi"},{"jp":"いいます／言います","id":"berkata"},{"jp":"イーメール／Eメール","id":"e-mail (surat elektronik/surel)"},{"jp":"え","id":"lukisan/gambar"},{"jp":"えいが","id":"film"},{"jp":"えき","id":"stasiun"},{"jp":"エスエフ／SF","id":"science fiction/film fiksi ilmiah"},{"jp":"おてら（てら）","id":"kuil Buddha/wihara"},{"jp":"がいこくご","id":"bahasa asing"},{"jp":"かきます（えを）","id":"menggambar"},{"jp":"ギター","id":"gitar"},{"jp":"クラシック","id":"musik klasik"},{"jp":"コメディ","id":"komedi"},{"jp":"コンピューターゲーム","id":"permainan komputer/game"},{"jp":"サッカー","id":"sepak bola"},{"jp":"ジャズ","id":"jazz"},{"jp":"じゅうどう","id":"judo"},{"jp":"しゅみ","id":"hobi"},{"jp":"しょうせつ","id":"novel"},{"jp":"スペインご","id":"bahasa Spanyol"},{"jp":"スポーツ","id":"olahraga"},{"jp":"すもう","id":"sumo"},{"jp":"ぜんぜん（～ない）","id":"(tidak) sama sekali"},{"jp":"だいすき（な）","id":"sangat suka"},{"jp":"ダンス","id":"dansa/tarian"},{"jp":"どくしょ（読書）","id":"membaca"},{"jp":"とります","id":"mengambil (foto)/memotret"},{"jp":"どんな","id":"yang bagaimana/yang seperti apa"},{"jp":"なります","id":"menjadi"},{"jp":"はなします／話します","id":"berbicara"},{"jp":"ひ／（日）","id":"Hari"},{"jp":"フラメンコ","id":"(tarian) flamenco"},{"jp":"ポップス","id":"musik pop"},{"jp":"ホラー","id":"horor"},{"jp":"やきゅう","id":"bisbol"},{"jp":"ゆっくりします","id":"bersantai/beristirahat"},{"jp":"れんあい","id":"percintaan/asmara"},{"jp":"ロック","id":"musik rok"},{"jp":"いつか（五日）","id":"tanggal 5"},{"jp":"いっしょに","id":"bersama"},{"jp":"イベント","id":"acara"},{"jp":"いろいろ（な）","id":"macam-macam"},{"jp":"かいます／買います","id":"membeli"},{"jp":"カレンダー","id":"kalender"},{"jp":"きゅう／九","id":"sembilan"},{"jp":"きょねん","id":"tahun lalu"},{"jp":"ゴールデンウィーク","id":"(libur) Golden Week"},{"jp":"こくさい","id":"internasional"},{"jp":"ことし","id":"tahun ini"},{"jp":"こんげつ","id":"bulan ini"},{"jp":"コンテスト","id":"kontes/pemilihan"},{"jp":"し／四","id":"empat"},{"jp":"しあい","id":"pertandingan (olahraga)"},{"jp":"ジェイポップ／Jポップ","id":"J-pop"},{"jp":"スケジュール","id":"jadwal"},{"jp":"せんげつ","id":"bulan lalu"},{"jp":"たいこ","id":"taiko"},{"jp":"たぶん","id":"mungkin"},{"jp":"チケット","id":"tiket/karcis"},{"jp":"ちょっと","id":"agak/sedikit (susah; tidak nyaman)"},{"jp":"ついたち（一日）","id":"tanggal 1"},{"jp":"ディーブイディー／DVD","id":"DVD"},{"jp":"とおか（十日）","id":"tanggal 10"},{"jp":"なな／七","id":"tujuh"},{"jp":"なのか（七日）","id":"tanggal 7/tujuh hari"},{"jp":"にち／～日","id":"tanggal/hari"},{"jp":"ねん／～年","id":"tahun"},{"jp":"パーク","id":"taman"},{"jp":"はつか（二十日）","id":"tanggal 20"},{"jp":"ふつか（二日）","id":"tanggal 2/dua hari"},{"jp":"へえ","id":"benar ya!/ masa?"},{"jp":"ホール","id":"Aula"},{"jp":"ポスター","id":"poster"},{"jp":"ぼんさい","id":"bonsai"},{"jp":"まつり","id":"festival"},{"jp":"みっか（三日）","id":"tanggal 3/tiga hari"},{"jp":"みんな","id":"semua/semuanya"},{"jp":"むいか（六日）","id":"tanggal 6/enam hari"},{"jp":"ようか（八日）","id":"tanggal 8"},{"jp":"よっか（四日）","id":"tanggal 4/empat hari"},{"jp":"らいげつ（来月）","id":"bulan depan"},{"jp":"らいねん（来年）","id":"tahun depan"}],"kanji":[{"k":"言います","r":"いいます","m":"Berkata"},{"k":"話します","r":"はなします","m":"Berbicara"},{"k":"読みます","r":"よみます","m":"Membaca"},{"k":"見ます","r":"みます","m":"Melihat"},{"k":"聞きます","r":"ききます","m":"Mendengar"},{"k":"書きます","r":"かきます","m":"Menulis/menggambar"},{"k":"一","r":"","m":"いち"},{"k":"ニ","r":"","m":"に"},{"k":"三","r":"","m":"さん"},{"k":"四","r":"","m":"よん／し"},{"k":"五","r":"","m":"ご"},{"k":"六","r":"","m":"ろく"},{"k":"七","r":"","m":"なな／しち"},{"k":"八","r":"","m":"はち"},{"k":"九","r":"","m":"きゅう／く"},{"k":"十","r":"","m":"じゅう"},{"k":"～年","r":"～ねん","m":"Tahun"},{"k":"～月","r":"～がつ","m":"Bulan ～"},{"k":"～日","r":"～にち","m":"Tanggal ～"}],"bunpou":[{"t":"～ が すきです","exp":"Digunakan saat berbicara tentang hobi seseorang atau sesuatu yang disukai.","pola":["Pola","N","が","すきです。","が","だいすきです。","は","すきじゃないです。","どんな","N","が","すきですか。"],"ex":[{"jp":"わたしは マンガが だいすきです。","id":"Saya sangat suka komik."},{"jp":"A：きむらさんは どくしょが すきですか。","id":"Mr. Kimura, apakah Anda suka membaca buku? B：いいえ、すきじゃないです。 Tidak, saya tidak suka."},{"jp":"A：どんな えいがが すきですか。","id":"Suka film yang bagaimana ? B：ホラーが すきです。 Saya suka horor. A：コメディは？ Bagaimana dengan komedi ? B：コメディは すきじゃないです。 Saya tidak suka komedi."}]},{"t":"～ に ～ ます","exp":"Digunakan saat mengatakan apa yang dilakukan (atau akan dilakukan) dan kapan.","pola":["Pola","～がつ","に","V ～ ます。","～にち","～ようび","～じ","きょう","に","V ～ ます。","らいしゅう","らいげつ","らいねん","いつ","V ～ ますか。"],"ex":[{"jp":"日（にち） よう日（び） に パーティーに いきます。","id":"Saya akan pergi ke pesta pada hari Minggu."},{"jp":"A：いつ とうきょうに いきますか。","id":"Kapan Anda akan pergi ke Tokyo? B：３月"},{"jp":"がつ に いきます。","id":"Saya akan pergi pada bulan Maret."},{"jp":"A：いつ えいがを 見（み） ますか。","id":"Kapan Anda akan menonton film ? B：らいしゅう 見"},{"jp":"み ます。","id":"Saya akan menonton minggu depan."}]},{"t":"～ に ～ が あります","exp":"Digunakan saat mengatakan kapan suatu peristiwa atau kejadian akan terjadi.","pola":["Pola","N","が","あります。","～がつ","に","N","が","あります。","～にち","～ようび","～じ","きょう","に","N","が","あります。","らいしゅう","らいげつ","らいねん","いつ","なに","が","ありますか。","N"],"ex":[{"jp":"はなびたいかい が あります。","id":"Ada pertunjukan kembang api."},{"jp":"日（にち） よう日（び） に パーティーが あります。","id":"Ada pesta pada hari Minggu."},{"jp":"A：いつ たいこコンサートが ありますか。","id":"Kapan konser drum taiko? B：４"},{"jp":"し 月（がつ） ３０日（にち） に あります。","id":"pada tanggal 30 April."}]},{"t":"～ で ～ が あります","exp":"Digunakan saat mengatakan di mana suatu peristiwa atau kejadian terjadi (akan terjadi).","pola":["Pola","N1","(Tempat)","で","N2","(Peristiwa/Acara)","が","あります。","どこ","で","N2","(Peristiwa/Acara)","が","ありますか。"],"ex":[{"jp":"ＪＦスポーツセンター で けんどう が あります。","id":"Ada kendo di pusat olahraga JF."},{"jp":"みなとまち で ゴールデンウィークに いろいろな イベント があります。","id":"Ada berbagai acara yang diadakan di Minato-Machi selama Golden Week."},{"jp":"A：どこで たいこコンサートが ありますか。","id":"Di mana ada konser drum taiko? B：こくさいホールで あります。 ada  di Kokusai Hall. A：いつ ありますか。 Diselenggarakan nya Kapan? B：４月３０日に あります。 Diselenggarakan  pada tanggal 30 April."}]},{"t":"～ を ～ に いきます","exp":"Digunakan ketika akan pergi untuk suatu tujujan.","pola":["Pola","V ～ます","に","いきます。"],"ex":[{"jp":"わたしは ぼんさいコンテストを 見（み） に いきます。","id":"Saya akan pergi menonton kontes bonsai."},{"jp":"こうえんに しゃしんを とりに いきます。","id":"Saya pergi ke taman untuk mengambil gambar."},{"jp":"A：らいしゅうの やすみに なにを しますか。","id":"Apa yang akan Anda lakukan pada hari libur minggu depan ? B：アニメの ＤＶＤを かいに いきます。 Saya akan pergi untuk membeli DVD anime."}]},{"t":"～ ませんか / ～ ましょう","exp":"「~ませんか」 digunakan saat mengundang/mengajak seseorang untuk melakukan sesuatu. 「~ましょう」 digunakan sebagai tanggapan saat menerima undangan.","pola":["Pola","いっしょに","V ～ます","～ ませんか。","V ～ます","～ ましょう。"],"ex":[{"jp":"A：あした いっしょに こうえんに いきませんか。","id":"Besok, maukah pergi ke taman Bersama-sama ? B：いいですね。いきましょう。 Itu ide yang bagus. Ayo Pergi."},{"jp":"A：らいしゅう まつりが ありますよ。いっしょに 見（み） にいきませんか。","id":"Minggu depan ada festival loh. Maukah pergi untuk menonton Bersama-sama ? B：いいですね。見"},{"jp":"み に いきましょう。","id":"Ide bagus . Ayo kita pergi  nonton."},{"jp":"A：土（ど） よう日（び） に いっしょに カラオケを しませんか。","id":"Maukah karoke pada hari sabtu Bersama-sama ? B：土"},{"jp":"ど よう日（び） は ちょっと・・・。すみません。","id":"Hari sabtu saya tidak bisa … maaf ya."}]}],"kaiwa":[{"t":"はやしさんの いえで 話して います。","lines":[{"s":"やまざき","x":"おー。"},{"s":"はやし","x":"はい。わたしは どくしょが すきです。"},{"s":"はやし","x":"やまざきさんの しゅみは なんですか。"},{"s":"やまざき","x":"おんがくです。"},{"s":"はやし","x":"どんな おんがくが すきですか。"},{"s":"やまざき","x":"ジャズが すきです。"},{"s":"はやし","x":"そうですか。"}]},{"t":"うえださんに やすみの ひの すごしかたを 聞きます。","lines":[{"s":"ききて","x":"うえださん、やすみの ひに なにを しますか。"},{"s":"うえだ","x":"やすみの ひですか。やすみの ひは、よく ともだちと でかけます。"},{"s":"うえだ","x":"おてらを 見に いきます。"},{"s":"ききて","x":"いいですね。"},{"s":"うえだ","x":"わたしは 古い おてらが だいすきです。"}]},{"t":"サラさんが かわさきせんせいの いえに あそびに きました。","lines":[{"s":"かわさき","x":"あ、金よう日、いけばなコンテストが ありますよ。"},{"s":"サラ","x":"あーいいですね。せんせいは 見に いきますか。"},{"s":"かわさき","x":"はい、いつも いきます。ことしも たぶん 見にいきます。"},{"s":"サラ","x":"だれと いきますか。"},{"s":"かわさき","x":"ともだちとです。"}]},{"t":"ダンさんと アントンさんは よく いっしょに でかけます。","lines":[{"s":"ダン","x":"アントンさん、8 月31 日に けんどうが ありますよ。"},{"s":"アントン","x":"へえ、けんどうですか。"},{"s":"ダン","x":"いっしょに 見に いきませんか。"},{"s":"アントン","x":"いいですね。いきましょう。"},{"s":"ダン","x":"たのしみですね。"}]}],"soal":["１．きむらさんは １―４ どこで しますか。","２．１－２の かいわを ききましょう。","１．みどりパークで なにが ありますか（                ）、","いつ ですか。（          ）","２．９月に こくさいホールで なにが ありますか。（          ）、","9 月の いつですか。（            ）","「いっしょに みに いきませんか。」","しつもん：","１．ゴールデンウイークは いつから いつまで ですか。","（","）。","２．みなとパークと こくさいホールで どんなイベントが ありますか。","（","）。","３．りゅきさんは なにを みに いきますか。","（","）。"],"ck":{"a":[{"l":"1","n":"178_11_4_2(2)[1].mp3","p":"sound/178_11_4_2(2)[1].mp3","tr":"178","d":"1G81idiR8mp67x4TzFJTeVWh6LN7uNwxP"},{"l":"2","n":"179_11_4_2(2)[2].mp3","p":"sound/179_11_4_2(2)[2].mp3","tr":"179","d":"1yXwWqzk3mcJQkpYO6c8WXG1Af8cLRPTB"},{"l":"3","n":"180_11_4_2(2)[3].mp3","p":"sound/180_11_4_2(2)[3].mp3","tr":"180","d":"1efeOwhFuMfFEZF1h95WApJVWCQZcflir"},{"l":"4","n":"181_11_4_2(2)[4].mp3","p":"sound/181_11_4_2(2)[4].mp3","tr":"181","d":"14ClaMSsKsXI14fa04-V0lD6NGH_xVrJi"},{"l":"5","n":"201_12_3_4(1)[1].mp3","p":"sound/201_12_3_4(1)[1].mp3","tr":"201","d":"1RRFwfUH99Ds6VVAttJ3DL77E4Up3CARB"},{"l":"6","n":"202_12_3_4(1)[2].mp3","p":"sound/202_12_3_4(1)[2].mp3","tr":"202","d":"1DHieLW_DUyA-skoGPzDLNMYu1bvuGBAc"}],"f":["1. Kegiatan no.1: di mana","1. Kegiatan no.2: di mana","1. Kegiatan no.3: di mana","1. Kegiatan no.4: di mana","2① みどりパーク: apa","2① みどりパーク: kapan","2② コクサイホール bulan 9: apa","2② kapan"],"t":"１．きむらさんは     １―４       どこで   しますか。\n\n２．１－２の     かいわを    ききましょう。\n\n１．みどりパークで        なにが   ありますか（                ）\n、\n\nいつ     ですか。（                      ）\n\n２．９月に     こくさいホールで       なにが    ありますか。（      ）、\n\n9 月の   いつですか。（                        ）","d":"https://drive.google.com/drive/folders/1P9ZapIt4bdrDxMn3oGtAVpiT0Z39j0d7"}},
{"no":6,"title":"まち","target":["Mengenali rambu di stasiun dan tempat naik taksi","Memperlihatkan alamat kepada supir taksi dan menyatakan tujuan Anda","Menyatakan bagaimana cara mencapai suatu tempat yang dimaksud","Memberitahukan bagaimana mencapai suatu tempat dengan melihat peta","Menyatakan lokasi Anda saat ini melalui telepon"],"tips":"6. Moda Transportasi di Jepang","kotoba":[{"jp":"あいます／会います","id":"Bertemu"},{"jp":"いくら","id":"berapa (untuk harga)"},{"jp":"うんてんしゅ","id":"Sopir"},{"jp":"えん／～えん／～円","id":"...yen"},{"jp":"おります","id":"turun dari kendaraan (contoh: kereta)"},{"jp":"きた／北","id":"Utara"},{"jp":"きたぐち／北口","id":"pintu utara"},{"jp":"きゃく","id":"tamu/pelanggan/penumpang"},{"jp":"くうこう","id":"Bandara"},{"jp":"ぐち／～ぐち／～口","id":"Pintu"},{"jp":"くるま","id":"Mobil"},{"jp":"ここ","id":"Sini"},{"jp":"さあ","id":"hmmm…"},{"jp":"じてんしゃ","id":"Sepeda"},{"jp":"せん／ぜん／千","id":"Ribu"},{"jp":"そして","id":"lalu/kemudian"},{"jp":"ちかい","id":"Dekat"},{"jp":"ちかてつ","id":"kereta bawah tanah"},{"jp":"つかれます","id":"Lelah"},{"jp":"でんしゃ","id":"kereta listrik"},{"jp":"どうやって","id":"bagaimana caranya"},{"jp":"とおい","id":"Jauh"},{"jp":"にし／西","id":"Barat"},{"jp":"にしぐち／西口","id":"Pintu barat"},{"jp":"にもつ","id":"barang bawaan"},{"jp":"のりば","id":"tempat untuk naik bus, taxi, dll."},{"jp":"のります","id":"naik (kendaraan)"},{"jp":"バイク","id":"sepeda motor"},{"jp":"はじめて","id":"pertama kali"},{"jp":"バス","id":"Bus"},{"jp":"バスてい","id":"halte bus"},{"jp":"ひがし／東","id":"Timur"},{"jp":"ひがしぐち／東口","id":"pintu timur"},{"jp":"ひこうき","id":"Pesawat"},{"jp":"ひと","id":"Orang"},{"jp":"ひゃく／びゃく／ぴゃく／百","id":"Seratus"},{"jp":"ふべん（な）","id":"tidak praktis"},{"jp":"べんり（な）","id":"Praktis"},{"jp":"みなみ／南","id":"Selatan"},{"jp":"みなみぐち／南口","id":"pintu selatan"},{"jp":"メール","id":"surat elektronik (e-mail)"},{"jp":"らく（な）","id":"Mudah"},{"jp":"うしろ","id":"Belakang"},{"jp":"きっさてん","id":"kedai kopi"},{"jp":"ぎんこう","id":"Bank"},{"jp":"さいたま","id":"Saitama"},{"jp":"しずか（な）","id":"Tenang"},{"jp":"じんじゃ","id":"kuil Shinto"},{"jp":"たかい","id":"Tinggi"},{"jp":"とおり","id":"Jalan"},{"jp":"となり","id":"sebelah/samping"},{"jp":"にぎやか（な）","id":"ramai/meriah"},{"jp":"はくぶつかん","id":"Museum"},{"jp":"ひくい","id":"Rendah"},{"jp":"ビル","id":"Bangunan"},{"jp":"まえ","id":"Depan"},{"jp":"みせ","id":"toko/restoran"},{"jp":"ゆうめい（な）","id":"Terkenal"}],"kanji":[{"k":"東","r":"ひがし","m":"Timur"},{"k":"西","r":"にし","m":"Barat"},{"k":"南","r":"みなみ","m":"Selatan"},{"k":"北","r":"きた","m":"Utara"},{"k":"～口","r":"～ぐち","m":"Pintu ～"},{"k":"東口","r":"ひがしぐち","m":"Pintu Timur"},{"k":"西口","r":"にしぐち","m":"Pintu Barat"},{"k":"南口","r":"みなみぐち","m":"Pintu  Selatan"},{"k":"北口","r":"きたぐち","m":"Pintu Utara"}],"bunpou":[{"t":"～ から ～ まで ～ で ～ ます","exp":"Digunakan saat mengatakan bagaimana seseorang pergi dari suatu tempat ke tempat lain.","pola":["Pola","N","(Tempat)","から／まで","N","(Kendaraan)","で","いきます。","N","(Tempat)","から／まで","あるいて","いきます。","N","(Tempat)","から／まで","どうやって","いきますか。"],"ex":[{"jp":"さくらえきから ふじえきまで ちかてつで いきます。","id":"Saya pergi naik kereta bawah tanah dari Stasiun Sakura ke Stasiun Fuji."},{"jp":"がっこうまで じてんしゃで いきます。","id":"Saya pergi ke sekolah dengan sepeda."},{"jp":"A：ふじえきまで どうやって いきますか。","id":"Bagaimana caranya pergi sampai stasiun fuji ? B：あるいて いきます。 Saya pergi jalan kaki."},{"jp":"A：ここから とうきょうえきまで いくらですか。","id":"Dari sini sampai stasiun Tokyo berapa harganya ? B：210 えんです。 210 yen."},{"jp":"ふじホテルまで おねがいします。","id":"Tolong antarkan saya sampai hotel Fuji."}]},{"t":"～ で ～ に のります","exp":"Digunakan saat mengatakan di mana seseorang naik atau turun dari kendaraan/moda transportasi.","pola":["Pola","N1","(Tempat)","で","N2","(Kendaraan)","に","のります。","を","おります。"],"ex":[{"jp":"わたしは みどりえきで ちかてつに のります。","id":"Saya naik kereta bawah tabah di stasiun Midori."},{"jp":"こうべで ふねを おります。","id":"Saya turun dari kapal di Kobe."},{"jp":"A：どこで でんしゃに のりますか。","id":"Naik kereta dimana ? B：さくらえきで のります。 Naik di stasiun Sakura."},{"jp":"A：どこで バスを おりますか。","id":"Turun dari bus dimana ? B：くうこうえきで おります。Turun di stasiun Bandara."}]},{"t":"～ は ～ が いいです","exp":"Digunakan saat memberikan saran tentang moda transportasi terbaik untuk digunakan.","pola":["Pola","N1","(tempat)","は","N2","(kendaraan)","が","いいです。"],"ex":[{"jp":"A：ここから くうこうまで どうやって いきますか。","id":"Bagaimana caranya pergi dari sini sampai bandara ? B：くうこうは バスが いいですよ。 ke bandara Yang terbaik adalah naik bus."}]},{"t":"～ から","exp":"Digunakan saat memberikan alasan.","pola":["Pola","イA","です","から。","ナA"],"ex":[{"jp":"A：ここから くうこうまで どうやって いきますか。","id":"Bagaimana caranya pergi dari sini sampai bandara ? B：くうこうは バスが いいですよ。やすいですから。 Ke bandara yang terbaik adalah naik bus loh. Karena murah."},{"jp":"A：ここから グリーンパークまで どうやって いきますか。","id":"Bagaimana caranya pergi dari sini sampai Green Park ? B：グリーンパークは でんしゃが いいですよ。べんりですから。 Ke Green Park yang terbaik adalah naik kereta. Karena praktis."}]},{"t":"～ イ／ナA ＋ N","exp":"Digunakan saat berbicara tentang kondisi atau karakteristik suatu hal tertentu.","pola":["Pola","イA-い","N","ナA-な"],"ex":[{"jp":"古（ふる） い じんじゃが あります。","id":"Ada kuil tua."},{"jp":"ふじまちに ゆうめいな はくぶつかんが あります。","id":"Ada museum terkenal di kota Fuji."}]},{"t":"～ に ～ が あります","exp":"Digunakan saat menjelaskan atau menanyakan tentang hal-hal yang ditemukan di tempat tertentu.","pola":["Pola","N1","(tempat)","に","N2","(objek)","が","あります。","は","ありません。","が","ありますか。","N1","(Tempat)","に","なに","が","ありますか。"],"ex":[{"jp":"さいたまに ゆうめいな はくぶつかんが あります。","id":"Ada museum terkenal di Saitama."},{"jp":"こうえんの なかに びじゅつかんが あります。","id":"Ada Gedung kesenian di dalam taman."},{"jp":"ふじまちに にぎやかな とおりは ありません。","id":"Tidak ada jalan yang ramai di kota Fuji."},{"jp":"A：ふじまちに なにが ありますか。","id":"Ada apa di kota Fuji ? B：新"},{"jp":"あたら しい えきが あります。","id":"Ada stasiun baru."}]},{"t":"～ は ～ の ～ に あります/います","exp":"Digunakan saat menjelaskan atau menanyakan tentang keberadaan objek (benda/orang) di suatu tempat.","pola":["Pola","N1","は","N2","の","まえ","に","あります。","います。","うしろ","なか","となり","には","ありません。","いません。","ちかく","N1","は","どこ","に","ありますか。","いますか。"],"ex":[{"jp":"ぎんこうは デパートの ちかくに あります。","id":"Bank ada di dekat department store."},{"jp":"わたしは ぎんこうの まえに います。","id":"Saya ada di depan Bank."},{"jp":"A：そばやは ホテルの なかに ありますか。","id":"Apakah ada restoran Soba di dalam Hotel ? B：いいえ、ホテルの なかには ありません。 Tidak, di dalam Hotel tidak ada."},{"jp":"A：いま どこに いますか。","id":"Sekarang ada dimana ? B：デパートの なかに います。   Ada di dalam Departement Store."}]}],"kaiwa":[{"t":"ダンさんは タクシーに のって えきに いきます。","lines":[{"s":"うんてんしゅ","x":"はい、どうぞ。"},{"s":"ダン","x":"すみません、にもつ、おねがいします。"},{"s":"うんてんしゅ","x":"わかりました。"},{"s":"うんてんしゅ","x":"どちらまでですか。"},{"s":"ダン","x":"さくらえきまで おねがいします。"},{"s":"うんてんしゅ","x":"はい、わかりました。"},{"s":"ダン","x":"あのう、とおいですか。"},{"s":"うんてんしゅ","x":"ううん、そうですね。たぶん 20 分ぐらいです。"},{"s":"ダン","x":"ここで いいです。"},{"s":"うんてんしゅ","x":"はい。3000 えんです。"},{"s":"うんてんしゅ","x":"どうも ありがとうございました。きを つけて。"}]},{"t":"ダンさんは けんどうを 見に いきます。","lines":[{"s":"ダン","x":"あ、かわさきせんせい!"},{"s":"かわさき","x":"はい。"},{"s":"ダン","x":"JF スポーツセンターは どこに ありますか。"},{"s":"かわさき","x":"みさきえきの ちかくです。"},{"s":"ダン","x":"そうですか。みさきえきまで どうやって いきますか。"},{"s":"かわさき","x":"ダンさんの うちは いずみえきの ちかくですね。"},{"s":"ダン","x":"はい。"},{"s":"かわさき","x":"いずみえきから でんしゃが いいですよ。べんりですから。"},{"s":"ダン","x":"そうですか。わかりました。"},{"s":"どこに","x":"ありますか。 ちかくです。"},{"s":"いずみえきの","x":"いきますか。 ちかくですね。 でんしゃが いいですよ。べんりですから。"}]},{"t":"ダンさんは ゆうびんきょくを さがして います。","lines":[{"s":"ダン","x":"すみません、ちかくに ゆうびんきょくは ありますか。"},{"s":"おとこのひと","x":"ゆうびんきょくですか。ありますよ。"},{"s":"ダン","x":"どこですか。"},{"s":"おとこのひと","x":"わたしたちは いま ここです。ゆうびんきょくは ここで す。"},{"s":"おとこのひと","x":"まっすぐ いきます。そして、みぎに いきます。"},{"s":"ダン","x":"わかりました。ありがとうございます。"},{"s":"やまざき","x":"やまださん、おそいですね。"},{"s":"やまざき","x":"はい、もしもし。"},{"s":"やまざき","x":"はい、きを つけて。"}]},{"t":"まちあわせを して います。やまださんが まだ きません。","lines":[{"s":"やまざき","x":"やまださん、おそいですね。"},{"s":"やまざき","x":"はい、もしもし。"},{"s":"やまだ","x":"あ、やまざきさん。すみません、いま どこですか。"},{"s":"やまざき","x":"えきの 南に きっさてんが ありますね。"},{"s":"やまざき","x":"きっさてんに います。"},{"s":"やまだ","x":"あ、わかりました。いま いきます。"},{"s":"やまざき","x":"はい、きを つけて。"},{"s":"やまざき","x":"もうすぐ きますよ。"}]}],"soal":["１．１－４ くうこうまで どうやって いきますか。どうしてですか。","２．ききましょう。","１．きっさてんは どこに ありますか。","（","）。","２．すずきさんは いま、どこに いますか。","（","）。","「リサさんと サビタさんの E メールを よみましょう。」","１．リサさんは E メールを よんで、メモを かきました。どれが ただしいで","すか。（    ）"],"ck":{"a":[{"l":"1","n":"214_13_4_2(1)[1]_tanaka_san.mp3","p":"sound/214_13_4_2(1)[1]_tanaka_san.mp3","tr":"214","d":"1FyZYvbDZ3Ot8t4Y_l9euTLuiLRSGup3m"},{"l":"2","n":"215_13_4_2(1)[2]_kimu_san.mp3","p":"sound/215_13_4_2(1)[2]_kimu_san.mp3","tr":"215","d":"10M78K-r00neidUXZbn413aU4mfUMfNZ2"},{"l":"3","n":"216_13_4_2(1)[3]_yoshida_san.mp3","p":"sound/216_13_4_2(1)[3]_yoshida_san.mp3","tr":"216","d":"1pYF33Xh0nPQmBNwiGSgdavhCOKHSsy0n"},{"l":"4","n":"217_13_4_2(1)[4]_anisu_san.mp3","p":"sound/217_13_4_2(1)[4]_anisu_san.mp3","tr":"217","d":"1OXiEbsql8HZXvRb8SQShHD61VxrNdI_h"},{"l":"5","n":"228_14_3_1_kaiwa.mp3","p":"sound/228_14_3_1_kaiwa.mp3","tr":"228","d":"1pXOqHb1mBP8FnX6e9gqn3-C_sYh235pC"}],"f":["1. Orang 1: naik apa + kenapa","1. Orang 2","1. Orang 3","1. Orang 4","2① きっさてん ada di mana","2② すずきさん sekarang di mana"],"t":"１．１－４   くうこうまで   どうやって    いきますか。どうしてですか。\n\n２．ききましょう。\n\n１．きっさてんは   どこに   ありますか。\n（                                       ）。\n\n２．すずきさんは   いま、どこに   いますか。\n（                                       ）。","d":"https://drive.google.com/drive/folders/1fcDqV22QxT5rBmcefmT19J2xZG7zU7lW"}},
{"no":7,"title":"かいもの","target":["Menyatakan benda apa yang ingin Anda beli","Berbicara mengenai tempat berbelanja untuk sesuatu yang Anda inginkan","Membuat komentar pendek mengenai benda-benda di suatu toko","Membaca harga barang","Berbelanja di toko"],"tips":"7. Uang Jepang","kotoba":[{"jp":"アクセサリー","id":"perhiasan/aksesoris"},{"jp":"あげます","id":"memberi"},{"jp":"え","id":"Oh! / Apa?"},{"jp":"えはがき","id":"kartu pos bergambar"},{"jp":"おしゃれ（な）","id":"modis/bergaya"},{"jp":"おみやげ（みやげ）","id":"oleh-oleh/buah tangan"},{"jp":"かさ","id":"payung"},{"jp":"かっこいい","id":"keren"},{"jp":"くつ","id":"sepatu"},{"jp":"こ／～こ","id":"<kata penggolong untuk benda berbentuk bulat"},{"jp":"さいふ","id":"dompet"},{"jp":"さつ／～さつ","id":"<kata penggolong untuk buku>"},{"jp":"たくさん","id":"banyak"},{"jp":"たんじょうび／（たんじょう日）","id":"hari ulang tahun"},{"jp":"チョコレート","id":"cokelat"},{"jp":"ティーカップ","id":"cangkir teh"},{"jp":"ティーシャツ／Tシャツ","id":"baju kaus"},{"jp":"でんしじしょ","id":"kamus elektronik"},{"jp":"ノート","id":"buku catatan"},{"jp":"バースデー","id":"ulang tahun"},{"jp":"バッグ","id":"tas"},{"jp":"はな","id":"bunga"},{"jp":"ハンカチ","id":"saputangan"},{"jp":"ビデオカメラ","id":"kamera video"},{"jp":"ふく","id":"pakaian"},{"jp":"プレゼント","id":"hadiah"},{"jp":"ぼうし","id":"topi"},{"jp":"ほしい","id":"ingin"},{"jp":"ほん／～ほん／ぼん／ぽん","id":"<kata penggolong untuk benda lonjong>"},{"jp":"～まい","id":"<kata penggolong untuk benda tipis dan datar>"},{"jp":"マウス","id":"tetikus/mouse (untuk komputer)"},{"jp":"もらいます","id":"menerima"},{"jp":"ああ","id":"ah/oh"},{"jp":"あお","id":"biru"},{"jp":"あか","id":"merah"},{"jp":"あそこ","id":"(di) sana"},{"jp":"あの","id":"... itu"},{"jp":"あれ","id":"itu <jauh dari pembicara dan kawan bicara>"},{"jp":"いろ","id":"warna"},{"jp":"オレンジ","id":"oranye"},{"jp":"きいろ","id":"kuning"},{"jp":"きます","id":"memakai pakaian (blus/atasan)"},{"jp":"くつした","id":"kaus kaki"},{"jp":"グレー","id":"abu-abu"},{"jp":"くろ","id":"hitam"},{"jp":"コート","id":"mantel/jas panjang"},{"jp":"ジーンズ","id":"denim/jeans"},{"jp":"ジャケット","id":"jaket"},{"jp":"しろ","id":"putih"},{"jp":"スーツ","id":"setelan"},{"jp":"スカート","id":"rok"},{"jp":"スカーフ","id":"syal"},{"jp":"すてき（な）","id":"bagus"},{"jp":"そこ","id":"situ"},{"jp":"その","id":"itu"},{"jp":"それ","id":"itu"},{"jp":"ちゃいろ","id":"(warna) cokelat"},{"jp":"てんいん","id":"pegawai toko"},{"jp":"どれ","id":"yang mana"},{"jp":"にあいます","id":"cocok/serasi"},{"jp":"ネクタイ","id":"dasi"},{"jp":"はきます","id":"memakai (celana, rok, sepatu, dan kaus kaki)"},{"jp":"パンツ","id":"celana"},{"jp":"ピンク","id":"merah muda/merah jambu/pink"},{"jp":"ほか","id":"yang lain"},{"jp":"まん／万","id":"puluhan ribu"},{"jp":"みどり","id":"hijau"},{"jp":"よく","id":"dengan baik"},{"jp":"ワンピース","id":"baju terusan"}],"kanji":[{"k":"買います","r":"かいます","m":"Membeli"},{"k":"買いもの","r":"かいもの","m":"Belanja"},{"k":"お金","r":"おかね","m":"Uang"},{"k":"～円","r":"～えん","m":"～Yen"},{"k":"百","r":"","m":"ひゃく"},{"k":"千","r":"","m":"せん"},{"k":"万","r":"","m":"まん"},{"k":"百円","r":"","m":"ひゃくえん"},{"k":"Yen","r":"","m":""},{"k":"千円","r":"せんえん","m":"１０００Yen"},{"k":"一万円","r":"いちまんえん","m":"１００００Yen"}],"bunpou":[{"t":"～ が ほしいです","exp":"Digunakan ketika berbicara tentang hal-hal yang diinginkan, atau ingin dibeli.","pola":["Pola","N1","(Orang)","は","N2","が","ほしいです。","なに","が","ほしいですか。"],"ex":[{"jp":"わたしは T シャツが ほしいです。","id":"Saya ingin T-shirt."},{"jp":"新（あたら） しい テレビが ほしいです。","id":"Saya ingin TV baru."},{"jp":"A：シンさんは なにが ほしいですか。","id":"Mr. Shin ingin apa ? B：かっこいい くるまが ほしいです。 Ingin mobil yang keren."},{"jp":"A：どんな アクセサリーが ほしいですか。","id":"Ingin aksesoris yang bagaimana ? B：かわいい アクセサリーが ほしいです。 Ingin aksesoris yang lucu."}]},{"t":"～ に ～ を あげます","exp":"Digunakan ketika berbicara tentang apa yang diberikan dan kepada siapa.","pola":["Pola","N1","(orang)","は","N2","(orang)","に","N3","を","あげます。","だれ","に","あげますか。","なに","を"],"ex":[{"jp":"あべさんは カーラさんに ハンカチを あげます。","id":"Mr. Abe memberi saputangan untuk Carla"},{"jp":"きょねんの たんじょうびに ははに ぼうしを あげました。","id":"Saya memberi topi untuk Ibu pada hari ulang tahun tahun lalu."},{"jp":"A：ホセさんは カーラさんに なにを あげますか。","id":"Mr. Jose memberi apa untuk Carla ? B：チョコレートを あげます。 Memberi coklat."},{"jp":"A：きれいな ハンカチですね。だれに あげますか。","id":"Saputangannya bagus ya. Akan diberikan untuk siapa ? B：ははに あげます。 Untuk ibu."}]},{"t":"～ に ～ を もらいます","exp":"Digunakan saat berbicara tentang apa yang diterima dari seseorang.","pola":["Pola","N1","(orang)","は","N2","(orang)","に","N3","を","もらいます。"],"ex":[{"jp":"カーラさんは おとうさんに ビデオカメラを もらいました。","id":"Carla menerima kamera dari ayahnya."},{"jp":"A：だれに とけいを もらいましたか。","id":"Menerima jam dari siapa ? B：ははに もらいました。 Menerima dari Ibu"},{"jp":"A：たんじょうびに なにを もらいましたか。","id":"Menerima apa pada hari ulang tahun ? B：でんしじしょを もらいました。 Saya menerima kamus elektronik. l"}]},{"t":"～ ました","exp":"Digunakan saat berbicara tentang tindakan masa lalu ( kata kerja bentuk lampau ).","pola":["Pola","V","～  ました。","～  ませんでした。"],"ex":[{"jp":"きょねん にほんで かわいい ふくを かいました。","id":"Saya membeli pakaian lucu di jepang tahun lalu."},{"jp":"きょねんの たんじょうびに ははに ぼうしを あげました。","id":"Saya memberi topi untuk ibu pada hari ulang tahunnya tahun lalu."},{"jp":"A：くつを かいましたか。","id":"Apakah membeli sepatu ? B：いいえ、くつは かいませんでした。 Tidak, saya tidak membeli."}]},{"t":"～ は いくらですか","exp":"Digunakan ketika berbicara tentang harga sesuatu.","pola":["Pola","N","は","いくらですか。","～  えんです。"],"ex":[{"jp":"A：すみません、コーヒーは いくらですか。","id":"Maaf, kopi berapa harganya ? B：３５０円です。 350 yen."},{"jp":"A：それは いくらですか。","id":"Itu berapa harganya ? B：１００円です。 100 yen."},{"jp":"A：すみません、あの スカーフは いくらですか。","id":"Maaf, Syal itu berapa harganya ? B：あれは １２００円です。 Itu harganya 1200 yen."}]},{"t":"～ を ください","exp":"Digunakan saat meminta barang di toko, dll.","pola":["Pola","N","を","ください。"],"ex":[{"jp":"A：この カメラを ください。","id":"Saya ingin kamera ini, tolong. B：はい。 Ok."},{"jp":"A：すみません。これ、ください。","id":"Saya mau ini, tolong. B：はい。１２００円"},{"jp":"えん です。","id":"Ok, harganya 1200 yen."}]}],"kaiwa":[{"t":"ダンさんが ともだちと おおさかに きました。","lines":[{"s":"ダン","x":"あ、おみやげ、ほしいです。"},{"s":"わだ","x":"だれに あげますか。"},{"s":"ダン","x":"いもうとに あげます。"},{"s":"わだ","x":"なにを あげますか。"},{"s":"ダン","x":"おおさかの おみやげ、あげます。"},{"s":"わだ","x":"じゃあ、ここが いいですよ。"}]},{"t":"まいさんと ダンさんは いっしょに ひるごはんを 食べました。","lines":[{"s":"まい","x":"じかんは だいじょうぶですか。"},{"s":"ダン","x":"はい。"},{"s":"まい","x":"じゃあ、いっしょに かいものに いきませんか。"},{"s":"ダン","x":"あ、ぼく、新しい かばんが ほしいです。どこで 買えますか。"},{"s":"まい","x":"かばんですか。じゃあ、デパートに いきましょう。"},{"s":"ダン","x":"はい!"}]},{"t":"わださんが おみやげを 見て います。","lines":[{"s":"ダン","x":"わー、きれいですね。だれに あげますか。"},{"s":"わだ","x":"えっ、ともだちですよ。"},{"s":"ダン","x":"へえー。"}]},{"t":"まいさんは ようふくを 買いに きました。","lines":[{"s":"てんいん","x":"いらっしゃいませ。いかがですか。"},{"s":"まい","x":"すみません。S サイズ ありますか。"},{"s":"てんいん","x":"はい、あります。こちらです。"},{"s":"まい","x":"きて みても いいですか。"},{"s":"てんいん","x":"はい、どうぞ。"}]}],"soal":["１．なにが ほしいですか。どんな ものが ほしいですか。","２．なにを かいますか。いくらですか。","「おみやげ」","ロベルタさんは にほんに りょこうに いきました。","きのう イタリアに かえりました。","ロベルトさんの E メールを よみましょう。","１．ロベルトさんは なにを かいましたか。","（                             ）。","２．ロベルトさんは だれに おみやげを あげましたか。","（                             ）。"],"ck":{"a":[{"l":"1","n":"236_15_2_2(1)[1]_kaara_san.mp3","p":"sound/236_15_2_2(1)[1]_kaara_san.mp3","tr":"236","d":"1l0mKTJeFRprJzhGv0BFC0q-KgKG73gH5"},{"l":"2","n":"237_15_2_2(1)[2]_shin_san.mp3","p":"sound/237_15_2_2(1)[2]_shin_san.mp3","tr":"237","d":"1BLlg70W-DODjrz7OLyn-erTvVrsNikn5"},{"l":"3","n":"238_15_2_2(1)[3]_joi_san.mp3","p":"sound/238_15_2_2(1)[3]_joi_san.mp3","tr":"238","d":"1RIkYqgfrGOCy5owoh2A1NdFYnXdkuzrt"},{"l":"4","n":"239_15_2_2(1)[4]_kimu_san.mp3","p":"sound/239_15_2_2(1)[4]_kimu_san.mp3","tr":"239","d":"1_cUq2n_6D-0bUgWGy06oMDg_VnHOBTX2"},{"l":"5","n":"240_15_2_2(1)[5]_hose_san.mp3","p":"sound/240_15_2_2(1)[5]_hose_san.mp3","tr":"240","d":"1Ru__l698pDNlq-wOWZsll5yhBChBqSJ9"},{"l":"6","n":"262_16_2_2(1)[1].mp3","p":"sound/262_16_2_2(1)[1].mp3","tr":"262","d":"1cQulVBtJcpJnb-OGmavr52dzE5ukGZj7"},{"l":"7","n":"263_16_2_2(1)[2].mp3","p":"sound/263_16_2_2(1)[2].mp3","tr":"263","d":"1r_vXtpUtOW3xBawnexJSq-eZ6PTy6X1P"},{"l":"8","n":"264_16_2_2(1)[3].mp3","p":"sound/264_16_2_2(1)[3].mp3","tr":"264","d":"1h-8ykTkmHwcm3-l0Q0gFIf1Yj9jMjJgV"},{"l":"9","n":"265_16_2_2(1)[4].mp3","p":"sound/265_16_2_2(1)[4].mp3","tr":"265","d":"1ob_G4z-7OKg4RTLC0qwC_cw5fsxwVt7e"}],"f":["1. カーラさん: pengen apa","1. しんさん","1. じょいさん","1. キムさん","1. ホセさん","2. Pembicara 1: beli apa + harganya","2. Pembicara 2","2. Pembicara 3","2. Pembicara 4"],"t":"１．なにが   ほしいですか。どんな   ものが ほしいですか。\n\n２．なにを   かいますか。いくらですか。","d":"https://drive.google.com/drive/folders/1S-C2yqVg1ff-hGtAkwXr1ApK5zqLUKws"}},
{"no":8,"title":"休みの日２","target":["Menceritakan apa yang Anda lakukan di hari libur","Menyatakan secara singkat bagaimana pendapat Anda tentang liburan","Anda","Bercerita apa yang Anda lakukan selama berlibur","Menyatakan rencana Anda selanjutnya ingin pergi ke mana"],"tips":"8. Golden Week","kotoba":[{"jp":"あそびます","id":"bermain"},{"jp":"いちばん","id":"nomor satu/yang paling …."},{"jp":"うーん","id":"hmmmm"},{"jp":"うれしい","id":"senang/bahagia"},{"jp":"おもしろい","id":"menarik"},{"jp":"ショッピングセンター","id":"pusat perbelanjaan"},{"jp":"そうじ","id":"pembersihan"},{"jp":"たいへん（な）","id":"(pekerjaan) berat/sulit"},{"jp":"たのしい","id":"menyenangkan"},{"jp":"どこにも","id":"di mana pun"},{"jp":"とても","id":"sangat"},{"jp":"なにも（～ない）","id":"tidak ada apa-apa"},{"jp":"バーベキュー","id":"barbekyu"},{"jp":"はなし（話）","id":"cerita/pembicaraan"},{"jp":"はなび","id":"kembang api"},{"jp":"はなびたいかい","id":"festival kembang api"},{"jp":"まご","id":"cucu"},{"jp":"もう","id":"huh/benar-benar"},{"jp":"アイスクリーム","id":"es krim"},{"jp":"あさくさ","id":"Asakusa"},{"jp":"かぶき","id":"Kabuki"},{"jp":"きもの","id":"kimono (baju tradisional Jepang)"},{"jp":"げんばくドーム","id":"monumen perdamaian di Hiroshima (Atomic Bomb"},{"jp":"しつもん","id":"pertanyaan"},{"jp":"しぶや","id":"Shibuya"},{"jp":"しんかんせん","id":"shinkansen"},{"jp":"それから","id":"lalu/setelah itu"},{"jp":"つぎ","id":"selanjutnya"},{"jp":"とうきょうタワー／東京タワー","id":"Menara Tokyo"},{"jp":"ながさき","id":"Nagasaki"},{"jp":"やすみます／休みます","id":"berlibur"},{"jp":"よこはま","id":"Yokohama"},{"jp":"りょこう","id":"perjalanan"}],"kanji":[{"k":"行きます","r":"いきます","m":"Pergi"},{"k":"来ます","r":"きます","m":"Datang"},{"k":"会います","r":"あいます","m":"Bertemu"},{"k":"休みます","r":"やすみます","m":"Berlibur/istirahat"},{"k":"日本","r":"にほん／にっぽん","m":"Jepang"},{"k":"東京","r":"とうきょう","m":"Tokyo"}],"bunpou":[{"t":"～ かったです/ ～ でした","exp":"Digunakan saat berbicara tentang kondisi/keadaan di masa lalu, atau saat menyatakan pendapat atau kesan pembicara tentang suatu peristiwa atau kejadian di masa lalu.","pola":["Pola","N","は","イA （い） ～かった","です。","イA （い）～くなかった","N","は","どう","でしたか。","N","は","ナA","でした。","じゃなかったです。","N","は","どう","でしたか。"],"ex":[{"jp":"まちは にぎやかでした。","id":"Kotanya ramai."},{"jp":"ホテルの へやは あまり しずかじゃなかったです。","id":"Kamar Hotel nya tidak begitu sunyi."},{"jp":"ピザは おいしかったです。","id":"Pizza nya enak."},{"jp":"A：デパートは どうでしたか。","id":"Department store nya bagaimana ? B：にぎやかでした。 Ramai."},{"jp":"A：せんしゅうの やすみは どうでしたか。","id":"Libur minggu lalu bagaimana ? B：たのしかったです。 Menyenangkan."},{"jp":"きのうの えいがは よかったです。","id":"Film kemaren bagus."}]},{"t":"どこにも / なにも ～ ません","exp":"Digunakan ketika seseorang tidak melakukan apapun atau pergi ke mana pun.","pola":["Pola","どこにも","V","～  ません。","なにも","～  ませんでした。"],"ex":[{"jp":"A：やすみに どこに いきましたか。","id":"Liburan pergi kemana ? B：どこにも いきませんでした。 Tidak pergi kemanapun. A：そうですか。わたしも なにも しませんでした。 Ooooh. Saya juga tidak melakukan apapun."}]},{"t":"～ ます。 それから、 ～ ます。","exp":"Digunakan ketika berbicara tentang beberapa Tindakan/aktivitas dalam urutan kronologis.","pola":["Pola","S1。","それから、","S2。"],"ex":[{"jp":"ゆうめいな おてらを 見（み） ました。それから、おみやげを買（か） いました。","id":"Saya melihat kuil terkenal. Kemudian, membeli oleh-oleh."},{"jp":"ホテルで あさごはんを 食（た） べました。それから、でんしゃで あさくさ に行（い） きました。","id":"Saya sarapan di hotel. Kemudian saya pergi ke Asakusa menggunakan kereta."}]},{"t":"～でも、～ ／ ～そして、～","exp":"「でも」 digunakan saat menambahkan fakta yang bertentangan dengan keadaan tertentu. 「そして」 digunakan saat menambahkan fakta yang sesuai dengan keadaan tertentu.","pola":["Pola","S1。","でも、","S2。","S1。","そして、","S2。"],"ex":[{"jp":"アイスクリームを 食（た） べました。おいしかったです。でも、小（ちい） さかったです。","id":"Saya makan es krim. Enak. Tapi, kecil."},{"jp":"とうきょうタワーを 見（み） ました。でも、ふじさんは 見（み） ませんでした。","id":"Saya melihat Tokyo tower. Tapi, tidak melihat gunung Fuji."},{"jp":"かぶきを 見（み） ました。きれいでした。そして、おもしろかったです。","id":"Saya melihat Kabuki. Bagus. Kemudian, menarik."},{"jp":"べんきょうは むずかしいです。そして、つまらないです。","id":"Belajanrnya susah. Dan juga, membosankan."}]},{"t":"～ たいです","exp":"Digunakan saat menyatakan suatu keinginan (kata kerja).","pola":["Pola","V  ～ ます","～   たいです。","～  たくないです。"],"ex":[{"jp":"おきなわに 行（い） きたいです。","id":"Saya ingin pergi ke Okinawa."},{"jp":"つぎは しんかんせんに のりたいです。","id":"Berikutnya, saya ingin naik Shinkansen."},{"jp":"A：つぎは なにを したいですか。","id":"Berikutnya, ingin melakukan apa ? B：東京"},{"jp":"とうきょう で たくさん 買（か） いものを したいです。","id":"Saya ingin belanja banyak di Tokyo."}]}],"kaiwa":[{"t":"サラさんに 休みの はなしを 聞きます","lines":[{"s":"ききて","x":"サラさん、休みは どうでしたか。"},{"s":"サラ","x":"たのしかったです。くにから かぞくが 来ました。"},{"s":"ききて","x":"へえ、どこに 行きましたか。"},{"s":"サラ","x":"きょうとに 行きました。たくさん しゃしんを とりました。"},{"s":"ききて","x":"よかったですね。"}]},{"t":"さとうさんに 休みの はなしを 聞きます。","lines":[{"s":"ききて","x":"休みは どうでしたか。"},{"s":"さとう","x":"土よう日、ともだちと はなびたいかいに 行きました。"},{"s":"さとう","x":"とても きれいでした。"},{"s":"さとう","x":"でも、ひとが おおかったです。ちょっと つかれました。"},{"s":"ききて","x":"らいねんも 行きますか。"},{"s":"さとう","x":"はい、また 行きたいです。はなびが だいすきですから。"}]},{"t":"サラさんは 休みに きょうとに 行きました。","lines":[{"s":"サラ","x":"せんせい、休みに きょうとに 行きました。"},{"s":"サラ","x":"これ、おみやげです。どうぞ。"},{"s":"まつもと","x":"ありがとうございます。"},{"s":"まつもと","x":"きょうとで なにを しましたか。"},{"s":"サラ","x":"たくさん おてらを 見ました。"},{"s":"まつもと","x":"へえ、どうでしたか。"},{"s":"サラ","x":"すばらしかったです。"},{"s":"まつもと","x":"そうですか。よかったですね。"}]},{"t":"まえの 休みに サラさんは きょうとに 行きました。","lines":[{"s":"まつもと","x":"つぎの りょこうは どこに 行きたいですか。"},{"s":"サラ","x":"そうですね。つぎは おきなわに 行きたいです。"},{"s":"まつもと","x":"そうですか。おきなわは きれいですよ。"},{"s":"まつもと","x":"きょねん 行きました。とても よかったです。"},{"s":"サラ","x":"へえー。"}]}],"soal":["１．せんしゅうの やすみに ３にんは なにを しましたか。","２．かいわを ききましょう。","「わたしの りょこう」","１．ワンさんは いつ にほんに いきましたか。","（","）。","２．ワンさんは だれと いきましたか。","（","）。","３．やまださんは ひろしまに なんで いきましたか。","（","）。","４．やまださんは つぎは なにをしたいですか。","（","）。"],"ck":{"a":[{"l":"1","n":"290_17_3_2(1)[1]_choo_san.mp3","p":"sound/290_17_3_2(1)[1]_choo_san.mp3","tr":"290","d":"1Dhq1LWlBc8oJFNAWJSZD7pWhVxDdueGc"},{"l":"2","n":"291_17_3_2(1)[2]_kawai_san.mp3","p":"sound/291_17_3_2(1)[2]_kawai_san.mp3","tr":"291","d":"105WbvxIWz_twRfvX-H-HnrCZtCgOe_G_"},{"l":"3","n":"292_17_3_2(1)[3]_noda_san.mp3","p":"sound/292_17_3_2(1)[3]_noda_san.mp3","tr":"292","d":"1oMOldN7zcXvSotT7j_GVcSx6D5Do5loW"},{"l":"4","n":"308_18_4_3(1)_kaiwawo_tsukuri.mp3","p":"sound/308_18_4_3(1)_kaiwawo_tsukuri.mp3","tr":"308","d":"1C_EyS8ZNQpiVW5xw7LQojpnAUx6L4ZA2"}],"f":["1. ちょうさん: ngapain","1. かわいさん","1. のださん","2. Jawaban kaiwa"],"t":"１．せんしゅうの   やすみに   ３にんは    なにを   しましたか。\n\n２．かいわを   ききましょう。","d":"https://drive.google.com/drive/folders/1WjSNSQ5h0uU9I3SVK9yDIiw5sUDFiVh6"}},
{"no":9,"title":"私とかぞく","target":["Bercerita secara singkat tentang di mana diri sendiri dan keluarga tinggal, serta apa pekerjaannya","Mengatakan tentang bahasa apa yang digunakan saat berbicara dengan teman dan keluarga","Bercerita tentang hobi (kegemaran)","Membaca komentar singkat mengenai perkenalan diri di media sosial","Menulis komentar singkat mengenai perkenalan diri di media sosial"],"tips":"9. Golden Week","kotoba":[{"jp":"あに","id":"kakak laki-laki"},{"jp":"あね","id":"kakak perempuan"},{"jp":"あるきます 【あるく1】","id":"berjalan"},{"jp":"いい","id":"bagus/baik"},{"jp":"いいえ／いえ","id":"tidak"},{"jp":"いきます 【いく1】","id":"pergi"},{"jp":"いっしょに","id":"bersama"},{"jp":"いま","id":"sekarang"},{"jp":"います（～が／は） 【いる2】","id":"ada/memiliki (keluarga)"},{"jp":"いもうと","id":"adik perempuan saya"},{"jp":"いもうとさん","id":"adik Perempuan orang lain"},{"jp":"うち","id":"rumah"},{"jp":"えいご","id":"bahasa Inggris"},{"jp":"ええ","id":"ya"},{"jp":"オーストラリア","id":"Australia"},{"jp":"オーストラリアじん","id":"orang Australia"},{"jp":"おかあさん","id":"ibu (sebutan untuk ibu orang lain)"},{"jp":"おくさん","id":"istri (sebutan untuk istri orang lain)"},{"jp":"おじ","id":"paman/om"},{"jp":"おじいさん","id":"kakek (sebutan untuk kakek orang lain)"},{"jp":"おじいちゃん","id":"kakek"},{"jp":"おしえます 【おしえる2】","id":"mengajar"},{"jp":"おしごと（しごと）","id":"pekerjaan <santun/formal>"},{"jp":"おっと","id":"suami (saya)"},{"jp":"おとうさん","id":"ayah (sebutan untuk ayah orang lain)"},{"jp":"おとうと","id":"adik laki-laki (saya)"},{"jp":"おとうとさん","id":"adik laki-laki (orang lain)"},{"jp":"おとこ","id":"laki-laki/pria"},{"jp":"おとこのこ","id":"anak laki-laki"},{"jp":"おにいさん","id":"kakak laki-laki (sebutan untuk kakak laki-laki orang"},{"jp":"おねえさん","id":"kakak perempuan (sebutan untuk kakak perempuan"},{"jp":"おば","id":"bibi/tante"},{"jp":"おばあさん","id":"nenek (sebutan untuk nenek orang lain)"},{"jp":"おばあちゃん","id":"nenek"},{"jp":"おんな","id":"wanita/perempuan"},{"jp":"おんなのひと","id":"wanita"},{"jp":"かいご","id":"perawat/pengasuh"},{"jp":"かいしゃ","id":"perusahaan"},{"jp":"かいしゃいん","id":"pegawai kantor"},{"jp":"かぞく","id":"keluarga"},{"jp":"がっこう","id":"sekolah"},{"jp":"かようび／か","id":"hari Selasa"},{"jp":"きます 【くる3】","id":"datang"},{"jp":"きょうだい","id":"kakak-kakak dan adik-adik/saudara kandung"},{"jp":"くにたち","id":"Kunitachi"},{"jp":"くるま","id":"mobil"},{"jp":"くん／～くん","id":"<sapaan yang digunakan kepada teman pria, rekan"},{"jp":"ご／～ご","id":"bahasa …"},{"jp":"ごしゅじん","id":"suami (orang lain)"},{"jp":"こども","id":"anak"},{"jp":"この","id":"ini"},{"jp":"これ","id":"ini …"},{"jp":"コンサルタント","id":"konsultan"},{"jp":"コンピューター","id":"komputer"},{"jp":"さい／～さい","id":"umur/usia"},{"jp":"さとう／さとうさん","id":"Satoo/Nona Satoo"},{"jp":"さん／～さん","id":"Bapak .../Ibu .../Nyonya .../Tuan .../Nona …"},{"jp":"じ","id":"jam .../pukul …"},{"jp":"じかん","id":"jam"},{"jp":"しごと","id":"pekerjaan"},{"jp":"じてんしゃ","id":"sepeda"},{"jp":"しながわ","id":"Shinagawa"},{"jp":"します 【する3】","id":"melakukan"},{"jp":"じゃあ","id":"Kalau begitu… sampai jumpa."},{"jp":"しゅふ","id":"ibu rumah tangga"},{"jp":"じん／～じん","id":"orang …"},{"jp":"しんせき","id":"kerabat/sanak saudara"},{"jp":"すいようび／すい","id":"hari Rabu"},{"jp":"すみます 【すむ1】","id":"tinggal"},{"jp":"そう","id":"begitu"},{"jp":"そふ","id":"kakek"},{"jp":"そぼ","id":"nenek"},{"jp":"だいたい","id":"kira-kira"},{"jp":"たくさん","id":"banyak"},{"jp":"たのしい","id":"menyenangkan"},{"jp":"だれ","id":"siapa"},{"jp":"ちかい","id":"dekat"},{"jp":"ちち","id":"ayah"},{"jp":"つま","id":"istri"},{"jp":"でも","id":"tapi"},{"jp":"でんしゃ","id":"kereta listrik"},{"jp":"どう","id":"bagaimana"},{"jp":"とうきょう","id":"Tokyo"},{"jp":"どうやって","id":"bagaimana caranya"},{"jp":"どこ","id":"(di) mana"},{"jp":"ところ","id":"tempat"},{"jp":"どのぐらい","id":"kira-kira berapa lama (dalam jumlah/waktu)"},{"jp":"ともだち","id":"teman"},{"jp":"なに／なん","id":"apa"},{"jp":"にほん／にっぽん","id":"Jepang"},{"jp":"にほんご","id":"bahasa Jepang"},{"jp":"にほんじん","id":"orang Jepang"},{"jp":"にん／～にん","id":"<kata penggolong untuk orang>"},{"jp":"バス","id":"bus"},{"jp":"はたらきます 【はたらく1】","id":"bekerja"},{"jp":"はなします 【はなす1】","id":"berbicara"},{"jp":"はは","id":"ibu"},{"jp":"ひと","id":"orang"},{"jp":"びょういん","id":"rumah sakit"},{"jp":"ひろしま","id":"Hiroshima"},{"jp":"ふたり","id":"dua orang"},{"jp":"ふん／～ふん／ぷん","id":"… menit"},{"jp":"べんきょう（します）（【する3】）","id":"belajar"},{"jp":"べんり（な）","id":"praktis"},{"jp":"まいしゅう","id":"setiap minggu"},{"jp":"まいにち","id":"setiap hari"},{"jp":"まご","id":"cucu"},{"jp":"むすこ","id":"anak laki-laki saya"},{"jp":"むすこさん","id":"anak laki-laki orang lain"},{"jp":"むすめ","id":"anak perempuan saya"},{"jp":"むすめさん","id":"anak perempuan orang lain"},{"jp":"メール","id":"surat elektronik (e-mail)"},{"jp":"もくようび／もく","id":"hari Kamis"},{"jp":"ゆうこ／ゆうこさん","id":"Yuuko/Ibu Yuuko"},{"jp":"よしだ／よしださん","id":"Yoshida/Bapak Yoshida"},{"jp":"らいしゅう","id":"minggu depan"},{"jp":"らいねん","id":"tahun depan"},{"jp":"りょう／りょうくん","id":"Ryoo/Adik Ryoo"},{"jp":"りょうしん","id":"orang tua"},{"jp":"わたし","id":"saya"},{"jp":"わたしたち","id":"kami/kita"},{"jp":"あそびます 【あそぶ1】","id":"bermain"},{"jp":"あつめます 【あつめる2】","id":"mengumpulkan"},{"jp":"アニメ","id":"animasi"},{"jp":"あまり （～ない）","id":"(tidak) begitu"},{"jp":"アルバイト","id":"kerja paruh waktu"},{"jp":"いそがしい","id":"sibuk"},{"jp":"いちばん","id":"nomor satu/yang paling …."},{"jp":"いろいろ（な）","id":"macam-macam"},{"jp":"インターネット","id":"internet"},{"jp":"うた","id":"lagu"},{"jp":"うたいます 【うたう1】","id":"bernyanyi"},{"jp":"うれしい","id":"senang/bahagia"},{"jp":"うんどう","id":"olahraga"},{"jp":"え","id":"lukisan/gambar"},{"jp":"えいが","id":"film"},{"jp":"えんげき","id":"drama/teater"},{"jp":"おかし（かし）","id":"kue-kue manis"},{"jp":"おきます 【おきる2】","id":"bangun"},{"jp":"おさけ（さけ）","id":"sake"},{"jp":"おどります 【おどる1】","id":"menari"},{"jp":"オペラ","id":"opera"},{"jp":"おんがく","id":"musik"},{"jp":"がいこく","id":"luar negeri"},{"jp":"がいこくご","id":"bahasa asing"},{"jp":"かいます 【かう1】","id":"membeli"},{"jp":"かいもの","id":"belanja"},{"jp":"かえります 【かえる2】","id":"pulang"},{"jp":"かきます 【かく1】","id":"menulis"},{"jp":"かきます（えを） 【かく1】","id":"menggambar"},{"jp":"がくせい","id":"siswa"},{"jp":"カレー","id":"kari/kare"},{"jp":"ききます 【きく1】","id":"mendengar"},{"jp":"きって","id":"perangko"},{"jp":"ぎゅうどん","id":"gyuudon (nasi dengan irisan daging sapi khas Jepang)"},{"jp":"クッキー","id":"biskuit"},{"jp":"くに","id":"negara"},{"jp":"クラシック","id":"musik klasik"},{"jp":"コイン","id":"koin"},{"jp":"こうえん","id":"taman"},{"jp":"サッカー","id":"sepak bola"},{"jp":"ざんぎょう","id":"lembur"},{"jp":"さんぽ（します）（【する3】）","id":"berjalan-jalan"},{"jp":"しあい","id":"pertandingan (olahraga)"},{"jp":"ジェイポップ／Jポップ","id":"J-pop"},{"jp":"しゃしん","id":"foto"},{"jp":"しゅみ","id":"hobi"},{"jp":"しょうぎ","id":"sogi (catur Jepang)"},{"jp":"すき（な）","id":"suka/favorit"},{"jp":"スペイン","id":"Spanyol"},{"jp":"スペインご","id":"bahasa Spanyol"},{"jp":"スポーツ","id":"olahraga"},{"jp":"そと","id":"luar"},{"jp":"その","id":"itu"},{"jp":"それから","id":"lalu"},{"jp":"たいへん（な）","id":"susah/sulit"},{"jp":"たなか／たなかさん","id":"Tanaka/Bapak Tanaka"},{"jp":"たべます【たべる2】","id":"makan"},{"jp":"ちゅうごく","id":"Tiongkok"},{"jp":"ちゅうごくご","id":"bahasa Mandarin"},{"jp":"ちゅうごくじん","id":"orang Tionghoa"},{"jp":"つくります 【つくる1】","id":"membuat/memasak"},{"jp":"できます 【できる2】","id":"mampu/dapat"},{"jp":"とき","id":"waktu/saat"},{"jp":"ときどき","id":"kadang-kadang"},{"jp":"とくい（な）","id":"mahir"},{"jp":"どくしょ","id":"membaca"},{"jp":"とくに","id":"khusus/terutama"},{"jp":"ドライブ","id":"(pergi dengan) berkendara mobil"},{"jp":"とります（しゃしんを） 【とる1】","id":"mengambil (foto)/memotret"},{"jp":"どんな","id":"yang seperti apa …"},{"jp":"なか","id":"dalam"},{"jp":"にんぎょう","id":"boneka"},{"jp":"ねます 【ねる2】","id":"tidur"},{"jp":"のだ／のださん","id":"Noda/Bapak Noda"},{"jp":"のみます 【のむ1】","id":"minum"},{"jp":"はい","id":"iya"},{"jp":"バッハ","id":"Bach, Johann Sebastian"},{"jp":"はな","id":"bunga"},{"jp":"びじゅつかん","id":"gedung kesenian/museum seni"},{"jp":"ひとり","id":"satu orang"},{"jp":"ひま（な）","id":"waktu luang"},{"jp":"ホール","id":"aula"},{"jp":"ほか","id":"yang lain"},{"jp":"ホラー","id":"horor"},{"jp":"ほん","id":"buku"},{"jp":"みます 【みる2】","id":"melihat"},{"jp":"モネ","id":"Claude Monet"},{"jp":"やきそば","id":"mi goreng"},{"jp":"やきゅう","id":"bisbol"},{"jp":"ゆっくりします 【する3】","id":"bersantai/beristirahat (di rumah)"},{"jp":"よく","id":"sering"},{"jp":"よみます 【よむ1】","id":"membaca"},{"jp":"りょうり","id":"masakan"},{"jp":"りょこう（します）（【する3】）","id":"perjalanan"},{"jp":"れい","id":"contoh"},{"jp":"わかい","id":"muda"}],"kanji":[{"k":"私","r":"わたし","m":"Saya"},{"k":"父","r":"ちち","m":"Ayah"},{"k":"母","r":"はは","m":"Ibu"},{"k":"子ども","r":"こども","m":"Anak"},{"k":"男","r":"おとこ","m":"Laki-laki"},{"k":"女","r":"おんな","m":"Perempuan"},{"k":"人","r":"ひと","m":"Orang"},{"k":"お父さん","r":"おとうさん","m":"Adik laki-laki"},{"k":"お母さん","r":"おかあさん","m":"Ibu (orang lain)"},{"k":"何人","r":"なんにん","m":"Berapa Orang"},{"k":"国","r":"くに","m":"Negara"},{"k":"外国","r":"がいこく","m":"Luar Negri"},{"k":"～語","r":"～ご","m":"Bahasa ～"},{"k":"日本語","r":"にほんご","m":"Bahasa Jepang"},{"k":"英語","r":"えいご","m":"Bahasa Inggris"},{"k":"中国語","r":"ちゅうごくご","m":"Bahasa Mandarin"},{"k":"～人","r":"～じん","m":"Orang ～"},{"k":"日本人","r":"にほんじん","m":"Orang Jepang"},{"k":"好き","r":"すき","m":"Suka"},{"k":"本","r":"ほん","m":"Buku"},{"k":"読書","r":"どくしょ","m":"Membaca"},{"k":"何","r":"なに","m":"Apa"}],"bunpou":[{"t":"～ ています","exp":"Digunakan untuk menunjukan kebiasaan yang dilakukan secara rutin pada waktu sekarang.","pola":["Pola","V ～て","います"],"ex":[{"jp":"まいしゅう 水（もく） よう日（び） に ともだちに えいごを おしえています。","id":"Saya mengajar bahasa Inggris kepada teman-teman saya pada hari Rabus etiap minggu."},{"jp":"おっとは コンピューターの かいしゃで はたらいています。","id":"Suami saya bekerja di sebuah perusahaan komputer."},{"jp":"わたしは しゅふです。しごとは していません。","id":"Saya seorang ibu rumah tangga. Saya tidak bekerja."},{"jp":"Ａ：よしださんは どこに すんでいますか。","id":"Mr. Yoshida, Di mana kamu tinggal?"},{"jp":"Ｂ：東京（とうきょう） の くにたち に すんでいます。","id":"Saya tinggal di Kunitachi, Tokyo."}]},{"t":"～ る ことです","exp":"Digunakan saat menyatakan hobi.","pola":["Pola","Ｎ","（Hobby）","は","Ｖ-る","こと","です","【kata kerja Bentuk る / Bentuk kamus】","グループ","ますけい","じしょけい","かいます      う","まちます      つ","かえります     る","のみます      む","よびます      ぶ","おきます      く","いそぎます     ぐ","かえします     す","かう","まつ","かえる","のむ","よぶ","おく","いそぐ","かえす","たべます","ねます       る","みます","たべる","ねる","みる","きます","します","くる","する"],"ex":[{"jp":"Ａ：私（わたし） の しゅみは おんがくを 聞（き） くことです。","id":"Hobi saya mendengarkan music."},{"jp":"Ｂ：どんな おんがくが 好（す） きですか。","id":"Suka music yang bagaimana ?"},{"jp":"Ａ：クラシックが 好きです。","id":"Suka music klasik."},{"jp":"しゅみは 外国（がいこく） の コインを あつめることです。","id":"Hobi saya mengumpulkan uang koin luar negri."}]},{"t":"～ とき","exp":"Digunakan saat membicarakan hal-hal yang Anda lakukan pada periode waktu tertentu.","pola":["Pola","Ｎの","イＡ-い","ナＡ-な","とき、","Ｓ"],"ex":[{"jp":"がくせいの とき、よく りょこうを しました。","id":"Saat masih jadi pelajar, saya sering jalan-jalan."},{"jp":"うれしい とき、うたを うたいます。","id":"Saat saya senang , saya bernyanyi."},{"jp":"Ａ：ひまなとき、何（なに） を しますか。","id":"Saat senggang , apa yang kamu lakukan ?"},{"jp":"Ｂ：りょうりを つくります。","id":"Saya memasak/membuat masakan."}]}],"kaiwa":[{"t":"じこしょうかい １","lines":[{"s":"A","x":"私は マヘンドラです。おおさかに すんで（い）ます。"},{"s":"A","x":"私の かぞくは ４人です。父と 母と おとうとです。"},{"s":"A","x":"私は ようふくの かいしゃで はたらいて（い）ます。"}]},{"t":"じこしょうかい ２","lines":[{"s":"A","x":"あおきです。にほんじんです。私は にほんごと えいごが できます。"},{"s":"A","x":"つまは スペインじんです。スペインごと えいごが できます。にほんごも すこし できます。"},{"s":"A","x":"私たちは にほんごと えいごで 話します。"}]},{"t":"しゅみ","lines":[{"s":"A","x":"しゅみは 何ですか。"},{"s":"B","x":"スポーツを することです。"},{"s":"A","x":"そうですか。"},{"s":"B","x":"とくに、サッカーが 好きです。"},{"s":"A","x":"私も、サッカー、好きですよ。"}]},{"t":"ひまなとき。","lines":[{"s":"A","x":"ひまな とき、何を しますか。"},{"s":"B","x":"えいがを 見ます。"},{"s":"A","x":"そうですか。"},{"s":"B","x":"とくに、コメディが 好きです。"},{"s":"A","x":"へえ。私も わかい とき、よく えいがを 見ました。"}]}],"soal":["１．４人 の しゅみは 何ですか。","a. サッカーの しあいを みること","c. 外国の コインを あつめること","b. おかしを つくること","d. 外国語を べんきょうすること","２．① ４人は どうやって いきますか。","② じかんは どのぐらいですか。","「まごからの メール」","ジョイさんは らいしゅう ひろしまに 行きます。","メールを よみましょう。①―⑤は ただしいですか。","（ただしい “O”、ただしくない “X”）","① りょうくんは ジョイさんの まごです。","（","）","② りょうくんは いま、ひろしまに すんでいます。","（   ）","③ りょうくんと おばあちゃんは ひろしまに 行きます。","（   ）","④ らいしゅう、おじいちゃんは ひろしまに いきます。","（   ）","⑤ おじいちゃんは 日本語を べんきょしています。","（   ）"],"ck":{"a":[{"l":"1","n":"023_2_2_2(3_1)[1]_shin_san.mp3","p":"sound/023_2_2_2(3_1)[1]_shin_san.mp3","tr":"023","d":"1EjHLjUE01_K-rEIUw9zbPMpk33jl0pzQ"},{"l":"2","n":"024_2_2_2(3_1)[2]_kimu_san.mp3","p":"sound/024_2_2_2(3_1)[2]_kimu_san.mp3","tr":"024","d":"1Y0kr2Btj2Ka1GYG-DyBS89uQ2ny79nRH"},{"l":"3","n":"025_2_2_2(3_1)[3]_kaara_san.mp3","p":"sound/025_2_2_2(3_1)[3]_kaara_san.mp3","tr":"025","d":"1lBCGUhYwfr8M1YCAkP89r8iqopHE4Btp"},{"l":"4","n":"026_2_2_2(3_1)[4]_yan_san.mp3","p":"sound/026_2_2_2(3_1)[4]_yan_san.mp3","tr":"026","d":"1wq65F-hV9FBjGJZP7uSwsSjGp9ysWhAC"},{"l":"5","n":"109_1_3_2(1)[1]_yoshida_san.mp3","p":"sound/109_1_3_2(1)[1]_yoshida_san.mp3","tr":"109","d":"1jSBKlmSA6Ub7hqzYgxpnZdU0IOLy1En5"},{"l":"6","n":"110_1_3_2(1)[2]_joi_san.mp3","p":"sound/110_1_3_2(1)[2]_joi_san.mp3","tr":"110","d":"1Ny0SVR2Pqj2lokaDNINVoC4OKbqX7Cuz"},{"l":"7","n":"111_1_3_2(1)[3]_shin_san.mp3","p":"sound/111_1_3_2(1)[3]_shin_san.mp3","tr":"111","d":"1Z77w6MbYg7C-GaGB_6Y8ZahuWeYuyYOd"},{"l":"8","n":"112_1_3_2(1)[4]_satoo_san.mp3","p":"sound/112_1_3_2(1)[4]_satoo_san.mp3","tr":"112","d":"1EzOzQFmxL9COnTFhZ_73fwZzf2jb0RZn"}],"f":["1. しんさん (a–d)","1. キムさん (a–d)","1. カーラさん (a–d)","1. ヤンさん (a–d)","2① Naik apa","2② Berapa lama"],"t":"１．４人 の しゅみは    何ですか。\n\na. サッカーの     しあいを   みること         c.   外国の コインを あつめること\nb. おかしを     つくること                d.   外国語を べんきょうすること\n\n２．①   ４人は    どうやって   いきますか。\n\n②   じかんは   どのぐらいですか。","d":"https://drive.google.com/drive/folders/1zxdcGLtA84mKb9DRvICyQE2EMUrnc6PD"}},
{"no":10,"title":"きせつ と てんき","target":["Berbicara secara singkat mengenai perubahan musim","Berbicara secara singkat tentang musim yang disukai dan alasannya","Menyapa orang lain dengan obrolan mengenai cuaca","Memulai percakapan di telepon dengan obrolan tentang cuaca"],"tips":"10. Iklim di Jepang","kotoba":[{"jp":"あいます 【あう1】","id":"bertemu"},{"jp":"あかい","id":"merah"},{"jp":"あかり／あかりさん","id":"Akari/Nona Akari"},{"jp":"あき","id":"musim gugur"},{"jp":"あたたかい","id":"hangat"},{"jp":"あつい","id":"panas"},{"jp":"あの","id":"itu"},{"jp":"あべ／あべさん","id":"Abe/Nona Abe"},{"jp":"ありがとう","id":"terima kasih"},{"jp":"あります 【ある1】","id":"ada/diadakan (pesta, acara, festival)"},{"jp":"いちねんじゅう","id":"sepanjang tahun"},{"jp":"いつ","id":"Kapan"},{"jp":"いつごろ","id":"kira-kira kapan"},{"jp":"いつも","id":"Selalu"},{"jp":"インドネシア","id":"Indonesia"},{"jp":"うみ","id":"laut/pantai"},{"jp":"おいしい","id":"Enak"},{"jp":"がつ／～がつ","id":"bulan … (nama bulan)"},{"jp":"かわ","id":"Sungai"},{"jp":"きせつ","id":"Musim"},{"jp":"きれい（な）","id":"indah/cantik"},{"jp":"くだもの","id":"buah-buahan"},{"jp":"げんき（な）","id":"sehat/bersemangat"},{"jp":"けんめい","id":"subjek (pada surel/e-mail)"},{"jp":"ことし","id":"tahun ini"},{"jp":"ごろ／～ごろ","id":"kira-kira …"},{"jp":"さかなつり","id":"memancing ikan"},{"jp":"さきます 【さく1】","id":"Mekar"},{"jp":"さくら","id":"bunga sakura"},{"jp":"さむい","id":"Dingin"},{"jp":"ジーンズ","id":"denim/jeans"},{"jp":"しずか（な）","id":"Tenang"},{"jp":"ジャケット","id":"Jaket"},{"jp":"しょうがつ","id":"tahun baru"},{"jp":"スキー","id":"ski"},{"jp":"すずしい","id":"Sejuk"},{"jp":"セーター","id":"baju hangat"},{"jp":"そして","id":"lalu/kemudian"},{"jp":"だいじょうぶ（な）","id":"oke/tidak apa-apa"},{"jp":"たのしみ","id":"menantikan (hal itu) dengan senang hati"},{"jp":"だんだん","id":"semakin lama semakin"},{"jp":"つきみ","id":"melihat bulan"},{"jp":"ティーシャツ","id":"baju kaus"},{"jp":"てんき","id":"Cuaca"},{"jp":"どうして","id":"Kenapa"},{"jp":"とても","id":"Sangat"},{"jp":"どの","id":"yang mana (di antara lebih dari tiga)"},{"jp":"ながい","id":"Panjang"},{"jp":"なかがわ／なかがわさん","id":"Nakagawa/Nona Nakagawa"},{"jp":"なつ","id":"musim panas"},{"jp":"なつやすみ","id":"libur musim panas"},{"jp":"なります（～に／～く）【なる1】","id":"menjadi …"},{"jp":"にがて（な）","id":"tidak nyaman/tidak tahan"},{"jp":"にぎやか（な）","id":"ramai/meriah"},{"jp":"にゅうがくしき","id":"upacara masuk sekolah"},{"jp":"ねこ","id":"Kucing"},{"jp":"ねんせい","id":"siswa tahun ... (pertama, kedua, dst.)"},{"jp":"パーティー","id":"Pesta"},{"jp":"はなび","id":"kembang api"},{"jp":"はなみ","id":"melihat bunga sakura"},{"jp":"はる","id":"musim semi"},{"jp":"ひまわり","id":"bunga matahari"},{"jp":"ひる","id":"Siang"},{"jp":"ふく","id":"Pakaian"},{"jp":"ぶどう","id":"Anggur"},{"jp":"ふゆ","id":"musim dingin"},{"jp":"みかん","id":"Jeruk"},{"jp":"メルボルン","id":"Melbourne"},{"jp":"もみじ","id":"daun maple yang menguning"},{"jp":"やすみ","id":"libur/liburan"},{"jp":"やま","id":"Gunung"},{"jp":"やまだ／やまださん","id":"Yamada/Nona Yamada"},{"jp":"ゆかた","id":"yukata (pakaian tradisional seperti kimono)"},{"jp":"よっつ","id":"empat buah"},{"jp":"よる","id":"malam"},{"jp":"らいげつ","id":"bulan depan"},{"jp":"ああ","id":"Ah"},{"jp":"あおい","id":"Biru"},{"jp":"あさ","id":"pagi"},{"jp":"あした","id":"besok"},{"jp":"あめ","id":"hujan"},{"jp":"いちにちじゅう","id":"sepanjang hari"},{"jp":"いぬ","id":"anjing"},{"jp":"えはがき","id":"kartu pos bergambar"},{"jp":"おおい","id":"banyak"},{"jp":"おおさか","id":"Osaka"},{"jp":"おがわ／おがわさん","id":"Ogawa/Bapak Ogawa"},{"jp":"おでかけ","id":"bepergian"},{"jp":"おてら（てら）","id":"kuil Buddha/wihara"},{"jp":"おもしろい","id":"menarik"},{"jp":"かぜ","id":"angin"},{"jp":"かなざわ","id":"Kanazawa"},{"jp":"きおん","id":"suhu udara/temperatur"},{"jp":"きのう","id":"kemarin"},{"jp":"きょう","id":"hari ini"},{"jp":"きょうと","id":"Kyoto"},{"jp":"きょねん","id":"tahun lalu"},{"jp":"きんようび／きん","id":"hari Jumat"},{"jp":"くも","id":"awan"},{"jp":"くもり","id":"berawan/cuaca mendung"},{"jp":"くもります 【くもる1】","id":"berawan/menjadi mendung"},{"jp":"ごご","id":"setelah tengah hari sampai malam hari/PM"},{"jp":"ごぜん","id":"pagi hari (sebelum tengah hari)/AM"},{"jp":"ごぜんちゅう","id":"pagi/sepanjang pagi"},{"jp":"こっち","id":"di sini/sebelah sini"},{"jp":"こどもたち","id":"anak-anak"},{"jp":"ごはん","id":"nasi"},{"jp":"こんしゅう","id":"minggu ini"},{"jp":"こんにちは","id":"halo"},{"jp":"さかい／さかいさん","id":"Sakai/Nona Sakai"},{"jp":"さっぽろ","id":"Sapporo"},{"jp":"じゅうよっか","id":"tanggal 14"},{"jp":"しんかんせん","id":"Shinkansen (kereta peluru)"},{"jp":"すごい","id":"dahsyat/hebat"},{"jp":"ぜんぜん（～ない）","id":"(tidak) sama sekali"},{"jp":"せんだい","id":"Sendai"},{"jp":"そっち","id":"(di) situ/ sana"},{"jp":"そら","id":"langit"},{"jp":"たいふう","id":"topan"},{"jp":"たぶん","id":"mungkin"},{"jp":"ちょっと","id":"sedikit/sebentar"},{"jp":"つき","id":"bulan"},{"jp":"つもります 【つもる1】","id":"menumpuk/tertutupi oleh"},{"jp":"つよい","id":"kuat/kencang"},{"jp":"てがみ","id":"surat"},{"jp":"でます 【でる2】","id":"muncul"},{"jp":"どようび／ど","id":"hari Sabtu"},{"jp":"にち／～にち","id":"tanggal …"},{"jp":"にちようび／にち","id":"hari Minggu"},{"jp":"はくぶつかん","id":"museum"},{"jp":"はれ","id":"cerah"},{"jp":"はれます 【はれる2】","id":"cerah"},{"jp":"ひづけ","id":"tanggal"},{"jp":"ひるごろ","id":"sekitar tengah hari"},{"jp":"ふきます 【ふく1】","id":"bertiup"},{"jp":"ふくおか","id":"Fukuoka"},{"jp":"ふります 【ふる1】","id":"turun hujan/salju"},{"jp":"ほし","id":"bintang"},{"jp":"まち","id":"kota"},{"jp":"メートル／～メートル","id":"… meter"},{"jp":"もしもし","id":"halo (pada saat menelepon)"},{"jp":"やみます 【やむ1】","id":"(hujan/salju) reda"},{"jp":"ゆき","id":"salju"},{"jp":"ゆきだるま","id":"boneka salju"},{"jp":"ゆっくり","id":"perlahan/pelan-pelan"},{"jp":"よく","id":"deras/lebat"},{"jp":"ロンドン","id":"London"}],"kanji":[{"k":"春","r":"はる","m":"Musim Semi"},{"k":"夏","r":"なつ","m":"Musim Panas"},{"k":"秋","r":"あき","m":"Musim Gugur"},{"k":"冬","r":"ふゆ","m":"Musim Dingin"},{"k":"今","r":"いま","m":"Sekarang"},{"k":"花","r":"はな","m":"Bunga"},{"k":"海","r":"うみ","m":"Laut"},{"k":"山","r":"やま","m":"Gunung"},{"k":"川","r":"かわ","m":"Sungai"},{"k":"今日","r":"きょう","m":"Hari ini"},{"k":"天気","r":"てんき","m":"Cuaca"},{"k":"晴れ","r":"はれ","m":"Cerah"},{"k":"雨","r":"あめ","m":"Hujan"},{"k":"雪","r":"ゆき","m":"Salju"},{"k":"雲","r":"くも","m":"Mendung"},{"k":"風","r":"かぜ","m":"Angin"},{"k":"空","r":"そら","m":"Langit"}],"bunpou":[{"t":"～ に なります","exp":"Digunakan untuk menunjukkan perubahan dalam suatu situasi.","pola":["Pola","Ｎに","イＡ-く","ナＡ-に","なります"],"ex":[{"jp":"東京（とうきょう） は ３月（がつ） ごろ、冬（ふゆ） から 春（はる） になります。","id":"Di Tokyo, sekitar bulan Maret, berubah dari musim dingin ke musim semi."},{"jp":"Ａ：いつごろ あたたかく なりますか。","id":"Kapan menjadi hangat?"},{"jp":"Ｂ：３月ごろ、だんだん あたたかく なります。","id":"Sekitar bulan Maret, semakin hangat."},{"jp":"海（うみ） が にぎやかに なります。","id":"Pantai menjadi ramai."}]},{"t":"～ のが すきです","exp":"Digunakan untuk menyatakan suka/tidak suka akan N1. 「の」dalam pola kalimat ini berfungsi untuk merubah kata sifat menjadi kata benda.","pola":["Pola","Ｎ１","は","Ｎ２","イＡ-い の","ナＡ-な の","が すきです","は すきじゃないです"],"ex":[{"jp":"私（わたし） は 春（はる） が 好（す） きです。","id":"Saya suka musim semi."},{"jp":"私（わたし） は すずしいのが 好（す） きです。","id":"Saya suka sejuk ."},{"jp":"私（わたし） は にぎやかなのは 好（す） きじゃないです。","id":"Saya tidak suka ramai ."}]},{"t":"S１ から、 S2","exp":"Digunakan saat menyatakan alasan.","pola":["Pola","Ｓ１","（Alasan）","から、","Ｓ２"],"ex":[{"jp":"スキーが できますから、冬（ふゆ） が 好（す） きです。","id":"Saya suka musim dingin, karena saya bisa bermain ski."},{"jp":"くだものが おいしいですから、秋（あき） が 好（す） きです。","id":"Saya suka musim gugur, karena buahnya enak."},{"jp":"Ａ：好きな きせつは いつですか。","id":"Kapan musim favorit Anda?"},{"jp":"Ｂ：春（はる） です。","id":"Musim semi."},{"jp":"Ａ：どうしてですか。","id":"Kenapa ?"},{"jp":"Ｂ：あたたかいのが 好きですから。","id":"Karena saya suka hangat."},{"jp":"夏（なつ） が いちばん 好（す） きです。夏休（なつやす） みが ありますから。","id":"Saya paling suka musim panas.  karena  ada libur musim panas."}]},{"t":"～ です／でした、～ ます／ました","exp":"Digunakan saat membicarakan tentang bagaimana cuaca saat ini atau sebelumnya.","pola":["Pola","Affirmative","Negative","Non-past","Past","Non-past","Past","Ｎ１","は","Ｎ２です","Ｎ２でした","Ｎ２-じゃないです","Ｎ２-じゃなかったです","ナＡです","ナＡでした","ナＡ-じゃないです","ナＡ-じゃなかったです","イＡ-いです","イＡ-かったです","イＡ-くないです","イＡ-くなかったです","Ｖます","Ｖました","Ｖません","Ｖませんでした"],"ex":[{"jp":"きょうの 天気（てんき） は 晴（は） れです。あしたは 雨（あめ） です。","id":"Cuaca hari ini cerah. Besok akan hujan."},{"jp":"Ａ：きのうは ちょっと さむかったですね。","id":"Kemarin agak dingin, bukan?"},{"jp":"Ｂ：ええ、雪（ゆき） が よく ふりましたね。","id":"Ya, banyak salju turun, kan."},{"jp":"Ａ：あしたは 雨（あめ） ですか。","id":"Apakah besok akan hujan ?"},{"jp":"Ｂ：いいえ、雨（あめ） じゃないですよ。でも、たぶん ごごは ふりますよ。","id":"Tidak, tidak akan hujan loh. Tapi, mungkin turun hujan sore hari."}]},{"t":"～ て います","exp":"Digunakan untuk menyatakan kondisi saat ini/sedang berlangsug.","pola":["Pola","V ～て","います"],"ex":[{"jp":"子（こ） どもが 雪（ゆき） だるまを 作（つく） っています。","id":"Anak-anak sedang membuat boneka salju."},{"jp":"今（いま） 、雨（あめ） が ふっています。","id":"Sekarang sedang turun hujan."},{"jp":"雪（ゆき） が １メートル つもっています。","id":"Salju menumpuk setinggi 1 meter"},{"jp":"空（そら） が くもって います。","id":"Langit nya mendung ."}]}],"kaiwa":[{"t":"どんな きせつですか。","lines":[{"s":"A","x":"ドイツは 今、どんな きせつですか。"},{"s":"B","x":"今、冬です。さむいですよ。"},{"s":"A","x":"そうですか。じゃあ、いつごろ あたたかく なりますか。"},{"s":"B","x":"そうですね。だいたい ４月ごろです。"},{"s":"A","x":"そうですか。"}]},{"t":"すきな きせつ","lines":[{"s":"A","x":"好きな きせつは いつですか。"},{"s":"B","x":"冬が いちばん 好きです。"},{"s":"A","x":"どうしてですか。"},{"s":"B","x":"スキーが できますから。"},{"s":"A","x":"へえ、そうですか。じゃあ、夏は？"},{"s":"B","x":"夏は 好きじゃないです。あついのが にがてですから"}]},{"t":"いいてんき","lines":[{"s":"A","x":"いい 天気ですね。"},{"s":"B","x":"そうですね。いい 天気ですね。"},{"s":"A","x":"きのうは よく ふりましたね。"},{"s":"B","x":"ええ、すごい 雨でしたね。今日は きもちが いいですね。"},{"s":"A","x":"ええ、そうですね。"}]},{"t":"きょうの てんき","lines":[{"s":"A","x":"もしもし、きのしたさんですか。ノイです。"},{"s":"B","x":"ああ、ノイさん、おげんきですか。"},{"s":"A","x":"はい、げんきです。こっちは 今日 雨が ふってますよ。"},{"s":"B","x":"たいへんですね。"},{"s":"A","x":"そっちは どうですか。"},{"s":"B","x":"こっちは いい 天気ですよ。"},{"s":"A","x":"そうですか。"}]}],"soal":["１．（１）④人は どの きせつが すきですか。（ a – d ）","（２）どうしてですか。（ e – h ）","a. 春","b. 夏","c. 秋","d. 冬","e. スキー","f. くだもの","g. ながい休み","h. さむいのが にがて","２．さかいさんと おがわさんは でんわで はなしています。","１．今、さっぽろうの てんきは どうですか。","（                  ）","２．今、おおさかの てんきは どうですか。","（                  ）","「きょうとからの てがみ」","カールさんから えはがき が 来ました。でも、“ひつげ” が ありません。","天気を 見て、ひつげ を 書きましょう。"],"ck":{"a":[{"l":"1","n":"043_3_3_3(1)[1]_A_san.mp3","p":"sound/043_3_3_3(1)[1]_A_san.mp3","tr":"043","d":"1HULtMI8GIwYQ7f17XLDBRw7DB_ahb4SS"},{"l":"2","n":"044_3_3_3(1)[2]_B_san.mp3","p":"sound/044_3_3_3(1)[2]_B_san.mp3","tr":"044","d":"1R6RwmqrFAEbjsz8xsVupSIt9UdXj47XE"},{"l":"3","n":"045_3_3_3(1)[3]_C_san.mp3","p":"sound/045_3_3_3(1)[3]_C_san.mp3","tr":"045","d":"1M_YZN8Y_65EPpgbNKYwaq4i-AbGTTRFV"},{"l":"4","n":"046_3_3_3(1)[4]_D_san.mp3","p":"sound/046_3_3_3(1)[4]_D_san.mp3","tr":"046","d":"1myEyeRjVXOmkJ58_Ocw05dD21LamGBYg"},{"l":"5","n":"057_4_3_1_kaiwa.mp3","p":"sound/057_4_3_1_kaiwa.mp3","tr":"057","d":"1aHk5Pw17PvSOaGM5zC8lN65yK2eo_dWP"}],"f":["1. A: musim (a–d) + alasan (e–h)","1. B: musim + alasan","1. C: musim + alasan","1. D: musim + alasan","2① さっぽろ cuaca sekarang","2② おおさか cuaca sekarang"],"t":"１．（１）④人は    どの   きせつが       すきですか。（ a – d ）\n\n（２）どうしてですか。（ e – h ）\n\na. 春       b.   夏            c.    秋          d.   冬\n\ne.   スキー   f.   くだもの         g.    ながい休み      h.   さむいのが にがて\n\n２．さかいさんと    おがわさんは でんわで             はなしています。\n\n１．今、さっぽろうの         てんきは        どうですか。\n\n（                                 ）\n\n２．今、おおさかの          てんきは        どうですか。\n\n（                                  ）","d":"https://drive.google.com/drive/folders/149mflpYPTRQvv8CG5EFiD8O94bQ1TUFC"}},
{"no":11,"title":"私のまち","target":["Mengatakan kepada teman Anda mengenai suatu daerah/tempat yang","Anda rekomendasikan di daerah tempat tinggal Anda dengan menggunakan peta","Menjelaskan dengan menggunakan peta mengenai tempat yang menarik perhatian teman Anda, seperti apa di sana, dan apa saja yang harus diwaspadai di sana","Menjelaskan cara pergi menuju ke suatu tempat yang dekat","Memperbaiki pemahaman seseorang yang salah menangkap informasi","Mendeskripsikan ciri khusus suatu bangunan yang terlihat dari jauh"],"tips":"11. Kuil Buddha dan Kuil Shinto","kotoba":[{"jp":"あかるい","id":"terang"},{"jp":"あたらしい","id":"baru"},{"jp":"あたり","id":"sekitar/di lingkungan sekitar"},{"jp":"あぶない","id":"bahaya"},{"jp":"あめよこ","id":"Ameyoko"},{"jp":"うえの","id":"Ueno"},{"jp":"うえのえき","id":"stasiun Ueno"},{"jp":"うえのこうえん","id":"taman Ueno"},{"jp":"え","id":"Oh!"},{"jp":"えき","id":"stasiun"},{"jp":"おおきい","id":"besar"},{"jp":"おだいば","id":"Odaiba"},{"jp":"おとな","id":"dewasa"},{"jp":"かつしかしばまた","id":"Katsushika Shibamata"},{"jp":"カメラ","id":"kamera"},{"jp":"かわいい","id":"imut/manis"},{"jp":"きた","id":"utara"},{"jp":"きちじょうじ","id":"Kichijoji"},{"jp":"きもち","id":"perasaan"},{"jp":"きもち（が） いい","id":"menyenangkan/merasa nyaman"},{"jp":"くらい","id":"gelap"},{"jp":"コーヒーショップ","id":"kedai kopi/kafe"},{"jp":"ここ","id":"di sini/tempat ini"},{"jp":"しょくじ","id":"makan"},{"jp":"しります 【しる1】","id":"mengetahui/mengenal"},{"jp":"しんじゅく","id":"Shinjuku"},{"jp":"すくない","id":"sedikit"},{"jp":"ぜひ","id":"pasti/sungguh-sungguh"},{"jp":"たかい","id":"mahal"},{"jp":"たかい","id":"tinggi"},{"jp":"たべもの","id":"makanan"},{"jp":"ちいさい","id":"kecil"},{"jp":"デパート","id":"pusat perbelanjaan"},{"jp":"テレビ","id":"televisi"},{"jp":"どうぶつえん","id":"kebun binatang"},{"jp":"とおい","id":"jauh"},{"jp":"とおり","id":"jalan"},{"jp":"とらさん","id":"Tora/Bapak Tora"},{"jp":"にし","id":"barat"},{"jp":"にんき","id":"terkenal/populer"},{"jp":"はらじゅく","id":"Harajuku"},{"jp":"ビル","id":"bangunan"},{"jp":"ひろい","id":"luas/besar"},{"jp":"ファッション","id":"mode/fesyen"},{"jp":"ふじさん","id":"Gunung Fuji"},{"jp":"ふたつ","id":"dua <untuk benda>"},{"jp":"ふべん（な）","id":"tidak praktis"},{"jp":"ふるい","id":"tua/lama"},{"jp":"ホーム","id":"peron"},{"jp":"ホテル","id":"hotel"},{"jp":"まあ","id":"Wah! (ungkapan kekaguman, sering digunakan"},{"jp":"まちあるき","id":"berjalan-jalan di kota"},{"jp":"みせ","id":"toko"},{"jp":"みんな","id":"semua/semuanya"},{"jp":"やきとり","id":"sate ayam"},{"jp":"やすい","id":"murah"},{"jp":"ゆうえんち","id":"taman Hiburan/taman bermain"},{"jp":"ゆうめい（な）","id":"terkenal"},{"jp":"レストラン","id":"restoran"},{"jp":"わかります 【わかる1】","id":"mengerti/paham"},{"jp":"あそこ","id":"(di) sana"},{"jp":"あれ","id":"itu <jauh dari pembicara dan pendengar>"},{"jp":"おります 【おりる2】","id":"turun dari kendaraan"},{"jp":"かど","id":"belokan"},{"jp":"きたぐち","id":"pintu utara"},{"jp":"ぎんこう","id":"bank"},{"jp":"くつ","id":"sepatu"},{"jp":"くろい","id":"hitam"},{"jp":"こうさてん","id":"perempatan jalan"},{"jp":"しろい","id":"putih"},{"jp":"しんごう","id":"lampu lalu lintas"},{"jp":"すぐ","id":"segera"},{"jp":"すてき（な）","id":"bagus"},{"jp":"すみません","id":"Permisi./Maaf."},{"jp":"タクシー","id":"taksi"},{"jp":"たてもの","id":"bangunan"},{"jp":"タワー","id":"menara"},{"jp":"ちかく","id":"dekat"},{"jp":"どうも","id":"(terima kasih) banyak"},{"jp":"としょかん","id":"perpustakaan"},{"jp":"ななえ／ななえさん","id":"Nanae/Nona Nanae"},{"jp":"なまえ","id":"nama"},{"jp":"にほんてき（な）","id":"ala Jepang"},{"jp":"のります 【のる1】","id":"naik (kendaraan)"},{"jp":"はし／～ばし","id":"jembatan"},{"jp":"ひだり","id":"kiri"},{"jp":"ひとつ","id":"satu buah"},{"jp":"ひとつめ","id":"kesatu"},{"jp":"ふたつめ","id":"kedua"},{"jp":"まえ","id":"depan"},{"jp":"まがります 【まがる1】","id":"berbelok (ke kiri/kanan)"},{"jp":"まっすぐ（な）","id":"lurus"},{"jp":"まるい","id":"bulat/lingkaran"},{"jp":"みえます 【みえる2】","id":"terlihat/bisa dilihat"},{"jp":"みぎ","id":"kanan"},{"jp":"みち","id":"jalan"},{"jp":"よかったら","id":"Jika (Anda) berminat …"},{"jp":"りっぱ（な）","id":"indah/megah/agung"},{"jp":"わたります 【わたる1】","id":"menyeberang"}],"kanji":[{"k":"町","r":"まち","m":"Kota"},{"k":"店","r":"みせ","m":"Toko"},{"k":"人気","r":"にんき","m":"Terkenal/Populer"},{"k":"多い","r":"おおい","m":"Banyak"},{"k":"少ない","r":"すくない","m":"Sedikit"},{"k":"高い","r":"たかい","m":"Mahal"},{"k":"安い","r":"やすい","m":"Murah"},{"k":"広い","r":"ひろい","m":"Luas"},{"k":"道","r":"みち","m":"Jalan"},{"k":"通り","r":"とおり","m":"Jalan"},{"k":"右","r":"みぎ","m":"Kanan"},{"k":"左","r":"ひだり","m":"Kiri"},{"k":"一つ","r":"ひとつ","m":"Satu buah"},{"k":"二つ","r":"ふたつ","m":"Dua buah"},{"k":"赤い","r":"あかい","m":"Merah"},{"k":"青い","r":"あおい","m":"Biru"},{"k":"黒い","r":"くろい","m":"Hitam"},{"k":"白い","r":"しろい","m":"Putih"}],"bunpou":[{"t":"～ くて／で、 ～ 。","exp":"Digunakan saat berbicara tentang dua atau lebih karakteristik suatu tempat.","pola":["Pola","N1","は","イA１～い","ナA１ ～ な","N２","くて、","で、","で、","イA2","ナA2","です","S1","S2"],"ex":[{"jp":"この こうえんは ひろくて、 しずかです。","id":"Taman ini luas dan tenang."},{"jp":"この あたりは おしゃれで、 きれいです。","id":"Daerah ini stylis dan cantik."},{"jp":"ここは 古（ふる） い 町（まち） で、おてらが 多（おお） いです。","id":"Disini adalah kota tua dan ada banyak kuil."}]},{"t":"～ けど、 ～","exp":"Digunakan saat membahas dua karakteristik yang bertentangan dari suatu tempat.","pola":["Pola","N1","は","イA１～ い","ナA１ ～ だ","N２  ～  だ","けど、","イA2","ナA2","です","S1","S2"],"ex":[{"jp":"この ゆうえんちは たのしいけど、 高（たか） いです。","id":"Taman hiburan ini menyenangkan, tapi mahal."},{"jp":"この あたりは にぎやかだけど、 ちょっとあぶないです。","id":"Daerah ini ramai, tetapi sedikit berbahaya."},{"jp":"ここは 新（あたら） しい 町（まち） だけど、ちょっと ふべんです。","id":"Ini adalah kota baru, tetapi sedikit tidak praktis."}]},{"t":"～ て ください","exp":"Digunakan untuk memberikan instruksi atau perintah secara sopan.","pola":["Pola","V ～ て","ください"],"ex":[{"jp":"この 通（とお） りを まっすぐ 行（い） って ください。","id":"Silahkan pergi lurus melewati jalan ini."},{"jp":"はしを わたって ください。それから、すぐ 右（みぎ） に まがって ください。","id":"Silakan menyeberangi jembatan. Setelah itu, segera belok kanan."}]},{"t":"～ て、 ～","exp":"Digunakan untuk menghubungkan dua kalimat atau lebih secara berurutan.","pola":["Pola","V ～ て","S"],"ex":[{"jp":"えきまで バスで 行（い） って、でんしゃに のります。","id":"Pergi ke stasiun dengan bus lalu naik kereta."},{"jp":"かどを まがって、まっすぐ 行（い） って ください。","id":"Silakan belok di tikungan, lalu jalan lurus."}]},{"t":"～ くて／で、イ／ナA N です","exp":"Digunakan ketika berbicara tentang dua atau lebih karakteristik suatu benda.","pola":["Pola","イＡ１-くて、","ナＡ１-で、","イＡ２-い","＋  N です","ナＡ２-な"],"ex":[{"jp":"私（わたし） の がっこうは 新（あたら） しくて、 大（おお） きい たてものです。","id":"Sekolah saya baru dan  bangunan nya besar."},{"jp":"あさひばしは 白（しろ） くて、 ながい はしです。","id":"Jembatan Asahibashi berwarna putih dan  jembatan yang panjang."}]},{"t":"N１ じゃなくて、N2","exp":"Polanya kalimat ini digunakan ketika N1 salah dan diperbaiki dengan N2.","pola":["Pola","Ｎ１","じゃなくて、","Ｎ２"],"ex":[{"jp":"Ａ：あれは さくらぎんこうですか。","id":"Apakah itu Bank Sakura?"},{"jp":"Ｂ：いいえ、さくらぎんこうじゃなくて、ふじぎんこうですよ。","id":"Tidak, itu bukan Bank Sakura, ini Bank Fuji."},{"jp":"Ａ：つぎの かどを 右（みぎ） に まがって ください。","id":"Silakan belok kanan di tikungan berikutnya."},{"jp":"Ｂ：つぎの かどを 左（ひだり） ですね。","id":"Belok kiri di tikungan berikutnya ya."},{"jp":"Ａ：いいえ、左（ひだり） じゃなくて、右（みぎ） ですよ。","id":"Tidak, bukan kiri, kanan loh."}]}],"kaiwa":[{"t":"おおさか の なんば","lines":[{"s":"A","x":"ここは なんばです。この あたりには、店が たくさん あります。"},{"s":"B","x":"そうですか。"},{"s":"A","x":"にぎやかで、たのしいですよ。ぜひ 行ってみて ください。"}]},{"t":"うめだ","lines":[{"s":"A","x":"うめだは どのあたりですか。"},{"s":"B","x":"この あたりです。デパートや レストランが 多いです。"},{"s":"A","x":"そうですか。"},{"s":"B","x":"うめだは おしゃれだけど、ちょっと 高いですよ。"},{"s":"A","x":"そうですか。わかりました。"}]},{"t":"スターホテルに 行きたいんですが。","lines":[{"s":"A","x":"あの、だいじょうぶですか。"},{"s":"B","x":"あ、スターホテルに 行きたいんですが…。"},{"s":"A","x":"スターホテル？ あそこに 白くて 高い たてものが 見えますね。"},{"s":"B","x":"はい。"},{"s":"A","x":"スターホテルは あれです。まっすぐ 行って、すぐですよ。"},{"s":"B","x":"どうも ありがとうございます。"}]},{"t":"としょかんは どこですか。","lines":[{"s":"A","x":"すみません。としょかんは どこですか。"},{"s":"B","x":"２つめの かどを 右に まがって ください。"},{"s":"A","x":"１つめの かどを 右ですね。"},{"s":"B","x":"いいえ、１つめじゃなくて、２つめですよ。"},{"s":"A","x":"あ、２つめですね。どうも ありがとうございます。"},{"s":"B","x":"いいえ。"}]}],"soal":["１．かいわを 聞いて えらびましょう。","２．聞きましょう。①―④は どこに ありますか。","① ぎんこう","（   ）","② びじゅつかん （   ）","③ えき","（   ）","④ デパート","（   ）","３．聞いて えらびましょう。","「小さくて かわいい 店」","メールを 読んで こたえましょう。","１．①―④は ただしいですか。（ただしい “O”、ただしくない “X”）","① 「アネモネ」は えきの ちかくに あります。","（   ）","② 「アネモネ」は くつの 店です。","（   ）","③ 「アネモネ」は ななえさんの 店です。","（   ）","④ あした、ななえさんは「アネモネ」に います。","（   ）","２．「アネモネ」は どこに ありますか。","（   ）"],"ck":{"a":[{"l":"1","n":"098_6_3_3[1]_toshokan.mp3","p":"sound/098_6_3_3[1]_toshokan.mp3","tr":"098","d":"19O0_gTXKC0TlNRaF318OVw_lHAWmyUlh"},{"l":"2","n":"099_6_3_3[2]_ginkoo.mp3","p":"sound/099_6_3_3[2]_ginkoo.mp3","tr":"099","d":"1JMi6ooJPs44K53UcOX0CvUW8IjfoNdea"},{"l":"3","n":"100_6_3_3[3]_jfbiru.mp3","p":"sound/100_6_3_3[3]_jfbiru.mp3","tr":"100","d":"1urYwP9zRNZG1LcmDft1_ugikXPTv8IM4"},{"l":"4","n":"1090_6_2_3(2)[1]_ginkoo.mp3","p":"sound/1090_6_2_3(2)[1]_ginkoo.mp3","tr":"1090","d":"17DvFR8F8V1_iVzwEeaVJC_5yiJNp8LKz"},{"l":"5","n":"1091_6_2_3(2)[2]_bijutsukan.mp3","p":"sound/1091_6_2_3(2)[2]_bijutsukan.mp3","tr":"1091","d":"1nyjQmotfE02HyNPpZ6wyedaL6FupUmYZ"},{"l":"6","n":"1092_6_2_3(2)[3]_eki.mp3","p":"sound/1092_6_2_3(2)[3]_eki.mp3","tr":"1092","d":"1F4pa-Lr105h7bllcvmez2_4xPPXKAhuU"},{"l":"7","n":"1093_6_2_3(2)[4]_depaato.mp3","p":"sound/1093_6_2_3(2)[4]_depaato.mp3","tr":"1093","d":"1m5I0NO6x5Cn7z3nktcDjZQOPGWj_gWcg"},{"l":"8","n":"2075_5_3_2(2)[1].mp3","p":"sound/2075_5_3_2(2)[1].mp3","tr":"2075","d":"1G0wOT7XHuLsyvhLovP794xPa318obHsQ"},{"l":"9","n":"2076_5_3_2(2)[2].mp3","p":"sound/2076_5_3_2(2)[2].mp3","tr":"2076","d":"1zv0hyFrmxDrxRhNMppu9c_nbjIdBfwAY"},{"l":"10","n":"2077_5_3_2(2)[3].mp3","p":"sound/2077_5_3_2(2)[3].mp3","tr":"2077","d":"1vi-m3LTQeiBsLykRGzJ7jXpyznUSAzGl"},{"l":"11","n":"2078_5_3_2(2)[4].mp3","p":"sound/2078_5_3_2(2)[4].mp3","tr":"2078","d":"1IYwu_P9CO3IWDJ8o7zKdgJ3Y5ZVW_pOi"}],"f":["1. Audio 1: pilih jawaban","1. Audio 2","1. Audio 3","2① ぎんこう → no.","2② びじゅつかん → no.","2③ えき → no.","2④ デパート → no.","3. Audio 1: pilih","3. Audio 2","3. Audio 3","3. Audio 4"],"t":"１．かいわを      聞いて   えらびましょう。\n\n２．聞きましょう。①―④は          どこに    ありますか。\n\n①   ぎんこう         （       ）\n\n②   びじゅつかん （         ）\n\n③   えき           （       ）\n\n④   デパート         （       ）\n\n３．聞いて えらびましょう。","d":"https://drive.google.com/drive/folders/1yGPGkeuGr6Q2L8rhVBayyXmap99Kh48J"}},
{"no":12,"title":"でかける","target":["Berbicara dengan teman tentang waktu dan tempat bertemu","Membaca e-mail yang memberitahu bahwa teman Anda akan datang terlambat","Meminta maaf karena datang terlambat dan menyatakan alasan keterlambatan","Mengajak teman untuk mengunjungi tempat yang Anda rekomendasikan/ menjawab ajakan teman","Menyatakan kepada teman Anda bahwa Anda ingin mampir ke suatu tempa"],"tips":"12.  Keterlambatan","kotoba":[{"jp":"あとで","id":"nanti"},{"jp":"あのう","id":"permisi"},{"jp":"いいます 【いう1】","id":"berkata"},{"jp":"いりぐち","id":"pintu masuk"},{"jp":"ううん","id":"hmmmm"},{"jp":"おくれます 【おくれる2】","id":"Terlambat"},{"jp":"おそい","id":"telat/lama"},{"jp":"き","id":"Perasaan"},{"jp":"きを つけます","id":"berhati-hati"},{"jp":"コンサート","id":"Konser"},{"jp":"じかん","id":"… jam"},{"jp":"じこ","id":"kecelakaan"},{"jp":"じゅうたい","id":"macet"},{"jp":"スーツ","id":"setelan"},{"jp":"スカート","id":"rok"},{"jp":"すずき／すずきさん","id":"Suzuki/Ibu Suzuki/Bpk. Suzuki"},{"jp":"ちこく","id":"terlambat"},{"jp":"つかれます 【つかれる2】","id":"lelah"},{"jp":"つきます 【つく1】","id":"sampai/tiba"},{"jp":"でかけます 【でかける2】","id":"pergi ke luar"},{"jp":"とまります 【とまる1】","id":"berhenti"},{"jp":"なにも（～ない）","id":"tidak ada apa-apa"},{"jp":"ばしょ","id":"tempat"},{"jp":"はやい","id":"cepat"},{"jp":"はやく（はやい）","id":"awal/lekas (cepat)"},{"jp":"はん／～はん","id":"setengah ... (untuk waktu)"},{"jp":"ひ","id":"hari"},{"jp":"ブログ","id":"blog"},{"jp":"ほんや","id":"toko buku"},{"jp":"また","id":"lagi/juga"},{"jp":"まちあわせ","id":"janji untuk bertemu"},{"jp":"まちがえます 【まちがえる2】","id":"membuat kesalahan"},{"jp":"まちます 【まつ1】","id":"menunggu"},{"jp":"まよいます 【まよう1】","id":"tersesat/kehilangan arah"},{"jp":"れんらく（します）（【する3】）","id":"menghubungi"},{"jp":"ロビー","id":"lobi"},{"jp":"あさごはん","id":"sarapan"},{"jp":"いざかや","id":"bar gaya Jepang"},{"jp":"イルカ","id":"lumba-lumba"},{"jp":"おすし（すし）","id":"sushi"},{"jp":"おすすめ","id":"rekomendasi"},{"jp":"おねがいします","id":"tolong"},{"jp":"おみやげ（みやげ）","id":"oleh-oleh/buah tangan"},{"jp":"カラオケ","id":"karaoke"},{"jp":"かわい／かわいさん","id":"Kawai/Nona Kawai"},{"jp":"かんこうちず","id":"peta daerah wisata"},{"jp":"かんこうバス","id":"bus pariwisata"},{"jp":"こんばん","id":"malam ini"},{"jp":"さかな","id":"ikan"},{"jp":"しゅうまつ","id":"akhir pekan"},{"jp":"ショー","id":"pertunjukan"},{"jp":"すいぞくかん","id":"wahana akuarium"},{"jp":"すし","id":"sushi"},{"jp":"ちず","id":"peta"},{"jp":"てんぷら","id":"tempura"},{"jp":"どうぶつ","id":"binatang"},{"jp":"どこか","id":"di suatu tempat"},{"jp":"ばんごはん","id":"makan malam"},{"jp":"ひるごはん","id":"makan siang"},{"jp":"へえ","id":"Aaah!"},{"jp":"ほっかいどう","id":"Hokkaido"},{"jp":"まだ","id":"belum"},{"jp":"めずらしい","id":"langka"},{"jp":"もう","id":"sudah"},{"jp":"もちろん","id":"tentu saja"},{"jp":"もの","id":"benda/barang"},{"jp":"やけい","id":"pemandangan malam hari"},{"jp":"やさん／～やさん","id":"toko …"},{"jp":"やたい","id":"warung makan kaki lima"},{"jp":"よてい","id":"rencana/jadwal"},{"jp":"ラーメン","id":"mi ramen"},{"jp":"ライトアップ","id":"iluminasi (light up)"},{"jp":"れきし","id":"sejarah"}],"kanji":[{"k":"時間","r":"じかん","m":"Jam"},{"k":"場所","r":"ばしょ","m":"Tempat"},{"k":"駅","r":"えき","m":"Stasiun"},{"k":"日","r":"ひ","m":"Hari"},{"k":"出かけます","r":"でかけます","m":"Pergi ke luar"},{"k":"待ちます","r":"まちます","m":"Menunggu"},{"k":"止まります","r":"とまります","m":"Berhenti"},{"k":"食事","r":"しょくじ","m":"Makan"},{"k":"仕事","r":"しごと","m":"Pekerjaan"},{"k":"前","r":"まえ","m":"Depan"},{"k":"後","r":"あと","m":"Nanti"},{"k":"朝","r":"あさ","m":"Pagi"},{"k":"昼","r":"ひる","m":"Siang"},{"k":"夜","r":"よる","m":"Malam"},{"k":"乗ります","r":"のります","m":"Naik (kendaraan)"}],"bunpou":[{"t":"N でも いいですか","exp":"Digunakan saat menanyakan apakah pendapat Anda sendiri atau rencana alternatif dapat diterima.","pola":["Pola","N","でも","いいですか"],"ex":[{"jp":"Ａ：日（にち） よう日（び） 、待（ま） ちあわせの 場所（ばしょ） は どうしますか。","id":"Tempat pertemuan  hari minggu sebaiknya bagaimana ?"},{"jp":"Ｂ：そうですね。駅の まえの コーヒーショップでも いいですか。","id":"Begitu ya, bagaimana kalo sebaiknya di coffe shope depan stasiun ?"},{"jp":"Ａ：ええ、いいですよ。","id":"Ok, tidak apa-apa."},{"jp":"Ａ：待（ま） ちあわせの 時間（じかん） は 何時（い） つ ですか。","id":"Jam ketemuannya kapan ?"},{"jp":"Ｂ：そうですね。６時は どうですか。","id":"Begitu ya,  bagaimana kalua jam 6 ?"},{"jp":"Ａ：うーん、６時は ちょっと・・・。６時半でも いいですか。","id":"Hhhmm.. maaf jam 6 saya tidak bisa. Bagaimana kalua sebaiknya jam 6:30 ?"},{"jp":"Ｂ：はい。じゃあ、６時半に 会いましょう。","id":"Ya. Oke,  kalau begitu , mari kita bertemu pukul 6:30."}]},{"t":"N で ／ V て、","exp":"Digunakan saat berbicara tentang alasan atau penyebabnya.","pola":["Pola","N","で、","S","V ～ て"],"ex":[{"jp":"すごい 雪で、でんしゃが 止まりました。","id":"Kereta berhenti , karena banyak salju."},{"jp":"きのうは つかれて、はやく ねました。","id":"Kemarin, saya tidur lebih awal karena Lelah."}]},{"t":"もう V ました ／ まだです","exp":"もう V ました\" digunakan saat menanyakan apakah seseorang sudah melakukan V atau belum. \"まだです\" digunakan saat sesuatu belum dilakukan.","pola":["Pola","もう","V ～ましたか","はい、","V ～ました","いいえ、","まだです"],"ex":[{"jp":"Ａ：もう 新（あたら） しい すいぞくかんに 行（い） きましたか。","id":"Apakah Anda sudah pergi  ke akuarium baru?"},{"jp":"Ｂ：はい、行きました。","id":"Ya, saya sudah pergi."},{"jp":"Ａ：もう ふねに 乗（の） りましたか。","id":"Apakah Anda sudah naik perahu?"},{"jp":"Ｂ：いいえ、まだです。","id":"Tidak, belum."}]},{"t":"N に ／ V～ますに いきます／きます","exp":"Digunakan saat membahas tujuan pergi/datang ke suatu tempat.","pola":["Pola","Ｎ","Ｖ ～ます","に","行きます／来ます"],"ex":[{"jp":"あしたの 夜（よる） 、ともだちと カラオケに 行きます。","id":"Besok malam, saya akan pergi karaoke dengan teman-teman saya."},{"jp":"Ａ：さくらを 見（み） に 行（い） きませんか。","id":"Maukah pergi untuk melihat bunga Sakura ?"},{"jp":"Ｂ：いいですね。行きましょう。","id":"Ide bagus. Ayo kita pergi."},{"jp":"ともだちが うちに あそびに 来ました。","id":"Teman saya datang untuk bermain di rumah saya."}]},{"t":"N の まえに","exp":"Digunakan ketika berbicara tentang melakukan sesuatu sebelum sesuatu yang lain.","pola":["Pola","Ｎ","の","まえに、","V ～ます"],"ex":[{"jp":"まいにち 朝（あさ） ごはんの 前（まえ） に、さんぽを します。","id":"Setiap hari sebelum sarapan, saya berjalan-jalan."},{"jp":"コンサートの 前（まえ） に、ばんごはんを 食（た） べます。","id":"Sebelum konser, saya akan makan malam."}]},{"t":"N の あとで","exp":"Digunakan ketika berbicara tentang melakukan sesuatu setelah sesuatu yang lain.","pola":["Pola","Ｎ","の","あとで,","Ｖます"],"ex":[{"jp":"仕事（しごと） の 後（あと） で、買（か） いものを します。","id":"Setelah bekerja, saya pergi berbelanja."},{"jp":"食事（しょくじ） の 後（あと） で、すいぞくかんに 行（い） きましょう。","id":"Setelah makan, ayo pergi ke akuarium."}]}],"kaiwa":[{"t":"まちあわせは どうしますか。","lines":[{"s":"A","x":"日よう日、待ちあわせは どうしますか。"},{"s":"B","x":"そうですね。１０時に、スターホテルの ロビーは どうですか。"},{"s":"A","x":"あのう、１０時は ちょっと…。１１時でも いいですか。"},{"s":"B","x":"ええ、いいですよ。じゃあ、１１時に、スターホテルで。"},{"s":"A","x":"じゃあ、また。"}]},{"t":"おそくなって、すみません。","lines":[{"s":"A","x":"おそく なって、すみません。ちょっと 道に まよって…。"},{"s":"B","x":"だいじょうぶですよ。じゃあ、行きましょう。"},{"s":"A","x":"はい。"}]},{"t":"じゃあ、行きませんか。","lines":[{"s":"A","x":"もう びじゅつかんに 行きましたか。"},{"s":"B","x":"はい、行きました。"},{"s":"A","x":"そうですか。じゃあ、どうぶつえんは？"},{"s":"B","x":"いいえ、まだです。"},{"s":"A","x":"じゃあ、行きませんか。かわいい どうぶつが たくさん いますよ。"},{"s":"B","x":"すみません。どうぶつえんは ちょっと･･･。"},{"s":"A","x":"そうですか･･･。"}]},{"t":"ぎんこうに 行きましょう。","lines":[{"s":"A","x":"そろそろ お昼ですね。"},{"s":"B","x":"あのう、ちょっと りょうがえしたいんですが…。"},{"s":"A","x":"じゃあ、食事の 前に、ぎんこうに 行きましょう。"},{"s":"B","x":"すみません。"},{"s":"A","x":"いいえ。"}]}],"soal":["１．①―③ 聞いて えらびましょう。","① 待ち合わせの 時間は 何時ですか。","② 待ち合わせの 場所は どこですか。","③ ふくは だいじょうぶですか。（はい “O”、いいえ “X”）","２．３人は ①―③に もう いきましたか。まだですか。 Audio (124-126)","（もう いきました “O”、まだです “X”）","「待ち合わせ」","ブログを １つよんで しつもんに こたえましょう。","もう １つの ブログを 読んだ人と はなしましょう。"],"ck":{"a":[{"l":"1","n":"106_7_2_2[1]_nichiyoobi.mp3","p":"sound/106_7_2_2[1]_nichiyoobi.mp3","tr":"106","d":"1ubktLzBwEbGui3lB6rHlZa_43G6_l5lO"},{"l":"2","n":"107_7_2_2[2]_kinyoobi.mp3","p":"sound/107_7_2_2[2]_kinyoobi.mp3","tr":"107","d":"15UBEZtPmAMes-X6echUaz_ssxxKgmRaS"},{"l":"3","n":"108_7_2_2[3]_ashita.mp3","p":"sound/108_7_2_2[3]_ashita.mp3","tr":"108","d":"1FQJtdkPJdqoUI4q-7C1iHexpXFOYxY4N"},{"l":"4","n":"124_8_2_3(1)[1]_hakubutsukan.mp3","p":"sound/124_8_2_3(1)[1]_hakubutsukan.mp3","tr":"124","d":"1ctihBz2hfQmPvHt1MDDjTU-lHZ0o9tTC"},{"l":"5","n":"125_8_2_3(1)[2]_doubutsuen.mp3","p":"sound/125_8_2_3(1)[2]_doubutsuen.mp3","tr":"125","d":"1iQM0_RnWUjKuouXf36JGNmSPhTEAGry5"},{"l":"6","n":"126_8_2_3(1)[3]_kankoobasu.mp3","p":"sound/126_8_2_3(1)[3]_kankoobasu.mp3","tr":"126","d":"1JVg3edvErp6E8H0aGD7r6alpiKWIBQ-h"}],"f":["1① Jam pertemuan","1② Tempat","1③ Baju: O / X","2. O/X tiap orang: ①②③ (contoh: ①O ②X ③O)"],"t":"１．①―③     聞いて   えらびましょう。\n\n①    待ち合わせの     時間は    何時ですか。\n\n②    待ち合わせの     場所は    どこですか。\n\n③    ふくは   だいじょうぶですか。（はい         “O”、いいえ   “X”）\n\n２．３人は     ①―③に    もう   いきましたか。まだですか。        Audio (124-126)\n\n（もう   いきました    “O”、まだです   “X”）","d":"https://drive.google.com/drive/folders/11Z6g05woVmLzLDxQJvYr-OZwJIuyy5ZT"}},
{"no":13,"title":"がいこくご と がいこくぶんか","target":["Berbicara tentang bahasa apa saja yang sudah pernah Anda pelajari dan kapan Anda mempelajarinya","Bercerita tentang bahasa asing yang pernah Anda pelajari selama ini","Menulis catatan mengenai kapan dan bahasa apa saja yang pernah Anda pelajari","Meminta pertolongan kepada seseorang ketika kesulitan memahami atau mempelajari bahasa asing/merespon ketika seseorang meminta tolong kepada Anda","Bercerita tentang hubungan Anda dengan suatu kebudayaan asing","Menawarkan pertolongan kepada orang yang sedang mengalami masalah/menerima tawaran pertolongan"],"tips":"13.  Balai Kegiatan Publik","kotoba":[{"jp":"いちど","id":"satu kali"},{"jp":"いままでに","id":"sampai saat ini"},{"jp":"いみ","id":"arti/makna"},{"jp":"おしえます 【おしえる2】","id":"memberi tahu/mengajarkan"},{"jp":"おねがい（ねがい）","id":"permohonan"},{"jp":"おぼえます 【おぼえる2】","id":"mengingat"},{"jp":"かします 【かす1】","id":"meminjamkan"},{"jp":"カタカナ","id":"katakana (huruf Jepang)"},{"jp":"かんじ","id":"kanji"},{"jp":"かんたん（な）","id":"mudah"},{"jp":"クラス","id":"kelas"},{"jp":"こうこう","id":"sekolah menengah atas (SMA)"},{"jp":"こたえ","id":"jawaban"},{"jp":"さつ／＝さつ","id":"<kata penggolong untuk buku>"},{"jp":"じしょ","id":"kamus"},{"jp":"しつもん","id":"pertanyaan"},{"jp":"しゅくだい","id":"pekerjaan rumah (PR)"},{"jp":"しょうがっこう","id":"sekolah dasar (SD)"},{"jp":"すこし","id":"sedikit"},{"jp":"スピーチ","id":"pidato"},{"jp":"せつめい（します）（【する3】）","id":"menjelaskan/menerangkan"},{"jp":"せんせい","id":"guru/pengajar"},{"jp":"だいがく","id":"universitas"},{"jp":"だいがくいん","id":"pascasarjana"},{"jp":"たんご","id":"kata-kata"},{"jp":"チェック（します）（【する3】）","id":"memeriksa"},{"jp":"ちがいます 【ちがう1】","id":"bukan/beda"},{"jp":"ちゃわん","id":"cangkir teh untuk upacara minum teh/cawan"},{"jp":"ちゅうがっこう","id":"sekolah menengah pertama (SMP)"},{"jp":"つかいます 【つかう1】","id":"menggunakan/memakai"},{"jp":"テスト","id":"tes/ujian"},{"jp":"てつだいます 【てつだう1】","id":"membantu"},{"jp":"ドイツ","id":"Jerman"},{"jp":"ドイツご","id":"bahasa Jerman"},{"jp":"にます 【にる2】","id":"mirip"},{"jp":"はつおん","id":"pelafalan"},{"jp":"ひらがな","id":"hiragana (huruf Jepang)"},{"jp":"フランス","id":"Prancis"},{"jp":"フランスご","id":"bahasa Prancis"},{"jp":"ぶんか","id":"budaya"}],"kanji":[{"k":"学校","r":"がっこう","m":"Sekolah"},{"k":"小学校","r":"しょうがっこう","m":"SD"},{"k":"中学校","r":"ちゅうがっこう","m":"SMP"},{"k":"高校","r":"こうこう","m":"SMA"},{"k":"大学","r":"だいがく","m":"Universitas"},{"k":"先生","r":"せんせい","m":"Guru"},{"k":"学生","r":"がくせい","m":"Pelajar"},{"k":"～年生（1 年生） ～ねんせい（いちねんせ","r":"","m":"い）"},{"k":"勉強","r":"べんきょう","m":"Belajar"},{"k":"文化","r":"ぶんか","m":"Kebudayaan"},{"k":"音楽","r":"おんがく","m":"Music"},{"k":"旅行","r":"りょこう","m":"Perjalanan"},{"k":"留学","r":"りゅうがく","m":"Sekolah diluar negri"},{"k":"友だち","r":"ともだち","m":"Teman"},{"k":"楽しい","r":"","m":"たのしい"},{"k":"週","r":"しゅう","m":"Minggu"},{"k":"～回（2 回）","r":"かい（にかい）","m":"～kali (2 kali)"}],"bunpou":[{"t":"N１ は N２ が イA／ナA です","exp":"Digunakan saat berbicara tentang karakteristik suatu hal .","pola":["Pola","N1","は","N2","が","イ／ナA","です"],"ex":[{"jp":"英語（えいご） は ぶんぽうが かんたんです。","id":"Bahasa Inggris tata bahasanya gampang."},{"jp":"Ａ：中国語（ちゅうごくご） は むずかしいですか。","id":"Apakah Bahasa china susah ?"},{"jp":"Ｂ：はい、中国語（ちゅうごくご） は はつおん が むずかしいです。","id":"Ya, Bahasa China pengucapannya susah."}]},{"t":"N は V―る の が イA／ナA です","exp":"Digunakan saat berbicara tentang pendapat Anda dan hal-hal lain tentang suatu hal.","pola":["Pola","N","は","V ～る","のが","イ／ナA","です"],"ex":[{"jp":"日本語（にほんご） は もじを 書（か） くのが すこし むずかしいです。","id":"Bahasa Jepang menulis huruf nya sedikit susah."},{"jp":"スペイン語（ご） は 読（よ） むのが かんたんです。","id":"Bahasa Spanyol membaca nya mudah."},{"jp":"私（わたし） は かんじを おぼえるのが にがてです。","id":"Saya menghafal kanji nya tidak pandai."},{"jp":"さとうさんは フランス語（ご） を 話（はな） すのが とくいです。","id":"Ms. Sato bicara Bahasa Prancis nya pandai."}]},{"t":"V ～て くださいませんか","exp":"Merupakan bentuk permintaan yang lebih sopan daripada「Ｖ-てください」.","pola":["Pola","Ｖ-て","くださいませんか"],"ex":[{"jp":"この かんじを 書（か） いて くださいませんか。","id":"Bisakah Anda menulis kanji ini untuk saya?"},{"jp":"Ａ：すみません、その じしょを かして くださいませんか。","id":"Maaf, bisakah Anda meminjamkan kamus itu kepada saya?"},{"jp":"Ｂ：いいですよ。どうぞ。","id":"Tidak apa-apa. Silahkan"}]},{"t":"V ～ かた","exp":"Digunakan untuk menyatakan cara melakukan suatu hal ( V )","pola":["Pola","V ～ます","かた"],"ex":[{"jp":"じしょ の つかいかた が わかりません。","id":"Saya tidak tahu cara menggunakan kamus."},{"jp":"Ａ：このかんじ の 書（か） きかた を おしえて くださいませんか。","id":"Bisakah beritahu saya cara menulis kanji ini ? Ｂ：いいですよ。  Baiklah."}]},{"t":"V ～たいです ／ V ～たくないです","exp":"Digunakan untuk menyatakan keinginan V (kata kerja), serta harapan.","pola":["Pola","V ～ます","たいです","たくないです","N に","イA く","ナA に","なりたいです","なりたくないです"],"ex":[{"jp":"いつか ほっかいどうに 行（い） きたいです。","id":"Ingin pergi ke Hokkaido suatu saat nanti."},{"jp":"コスプレを 見（み） たいです。でも、したくないです。","id":"Saya ingin melihat cosplay. Tapi saya tidak ingin melakukannya."},{"jp":"しょうらい は いしゃに なりたいです。","id":"Dimasa depan saya ingin menjadi Dokter."}]},{"t":"（じかん） に ～かい（ぐらい）","exp":"Digunakan saat membahas seberapa sering Anda melakukan sesuatu dalam periode waktu tertentu.","pola":["Poa","（週 １週間）","N （月 １か月）","（年 １年）","に","～回（ぐらい）"],"ex":[{"jp":"１週間（しゅうかん） に １回（かい） いけばなを ならっています。","id":"Saya mempelajari ikebana seminggu sekali."},{"jp":"１か月（げつ） に ２回（かい） ぐらい ソウル（そ） う（る） に しゅっちょうします。","id":"Melakukan perjalanan bisnis ke Seoul sekitar 2 kali sebulan."},{"jp":"１年（ねん） に １回（かい） 外国（がいこく） に 旅行（りょこう） に 行（い） きます。","id":"Saya pergi untuk jalan-jalan ke luar negri 1 kali setahun."}]},{"t":"V ～て みます","exp":"Digunakan Ketika ingin mengetahui sesuatu atau mencoba hal baru.","pola":["Pola","Ｖ-て","みます"],"ex":[{"jp":"この 本（ほん） を 読（よ） んで みます。","id":"Mencoba membaca bukuu ini."},{"jp":"いつか 日本（にほん） に 行（い） って みたいです。","id":"Saya ingin mencoba pergi ke jepang suatu saat nanti."},{"jp":"フランスの ワインです。飲（の） んでみて ください。","id":"Ini adalah Wine Prencis . silahkan coba diminum."}]},{"t":"V ～ましょうか","exp":"Digunakan saat menawarkan bantuan kepada seseorang yang sedang dalam kesulitan.","pola":["Pola","Ｖ ～ます","ましょうか"],"ex":[{"jp":"Ａ：たいへんですね。てつだいましょうか。","id":"Sulit ya. Bagaimana kalua saya bantu ?"},{"jp":"Ｂ：すみません。ありがとうございます。","id":"Maaf merepotkan. Terimakasih."},{"jp":"Ａ：いっしょに 駅（えき） に 行（い） きましょうか。","id":"Bagaimana kalau pergi ke stasiun Bersama-sama ?"},{"jp":"Ｂ：いいですか。ありがとうございます。","id":"… terimakasih."}]}],"kaiwa":[{"t":"外国語を 勉強します。","lines":[{"s":"A","x":"今までに どんな 外国語を 勉強しましたか。"},{"s":"B","x":"小学校の とき、中国語を 勉強しました。"},{"s":"A","x":"そうですか。中国語は どうですか。"},{"s":"B","x":"中国語は はつおんが ちょっと むずかしいです。でも、文法は かんたんです"},{"s":"A","x":"そうですか。今も できますか。"},{"s":"B","x":"ええ、すこし できますよ。"}]},{"t":"かして くださいませんか。","lines":[{"s":"A","x":"すみません。その 本、 かして くださいませんか。"},{"s":"B","x":"いいですよ。"},{"s":"A","x":"ありがとうございます。"},{"s":"A","x":"あのう、ちょっといいですか。"},{"s":"A","x":"これ、おしえて くださいませんか。"},{"s":"B","x":"すみません。今、ちょっと…。"}]},{"t":"","lines":[{"s":"A","x":"あのう、ちょっといいですか。"},{"s":"B","x":"はい。"},{"s":"A","x":"これ、おしえて くださいませんか。"},{"s":"B","x":"すみません。今、ちょっと…。"}]},{"t":"どんな 国に きょうみが ありますか。","lines":[{"s":"A","x":"やまもとさんは、どんな 国に きょうみが ありますか。"},{"s":"B","x":"フランスです。"},{"s":"B","x":"私は 週に １回 フランス語を 勉強して（い）ます。"},{"s":"B","x":"フランス人の 友だちと ときどき フランス語で 話します。"},{"s":"B","x":"しょうらい フランスで はたらきたいです。"},{"s":"A","x":"そうですか。"}]},{"t":"てつだいましょうか。","lines":[{"s":"A","x":"どうしたんですか。"},{"s":"B","x":"きっぷを 買いたいんですが…。"},{"s":"A","x":"てつだいましょうか。"},{"s":"B","x":"すみません。ありがとうございます。"}]}],"soal":["１．①―② 聞いて えらびましょう。","① 女の人は 何を たのしみましたか。","② 男の人は しましたか。（しました “O”、しませんでした “X”）","２．かいわを 聞いて、 ①―② こたえましょう。","① リリーさんは どんな 仕事を したいですか。","（","）。","② リリーさんは どうして、つうやくに なりたくないですか。","（","）。","「私の町の 外国文化」","３人は どんな 国に きょうみが ありますか。どんな かつどうを していますか。","① 国の なまえを かきましょう。","② かつどうの イラストをしたから えらびましょう。"],"ck":{"a":[{"l":"1","n":"146_9_3_4[1].mp3","p":"sound/146_9_3_4[1].mp3","tr":"146","d":"1kJ3rE_OdlLLuB81WsxfNyOnjITdblIPn"},{"l":"2","n":"147_9_3_4[2].mp3","p":"sound/147_9_3_4[2].mp3","tr":"147","d":"1pPwC1tBBaORZAlr68Ohkyn8LV8ljly9y"},{"l":"3","n":"148_9_3_4[3].mp3","p":"sound/148_9_3_4[3].mp3","tr":"148","d":"1gQBoizaEGh-y_tRAxs-3OnFpx1REx-R4"},{"l":"4","n":"149_9_3_4[4].mp3","p":"sound/149_9_3_4[4].mp3","tr":"149","d":"1iGM6Hrk8BxHqcoQKUrfeGfdZkMvaPbuO"},{"l":"5","n":"157_10_2_1_kaiwa.mp3","p":"sound/157_10_2_1_kaiwa.mp3","tr":"157","d":"1vsJ50TILZrG0XDP9CBMExlm5_-FqQfzu"}],"f":["1① Perempuan: pesan/nyicipin apa","1② Laki-laki: O / X","2① Pekerjaan yang リリーさん mau","2② Kenapa nggak mau jadi つうやく"],"t":"１．①―②     聞いて   えらびましょう。\n\n①    女の人は   何を   たのしみましたか。\n\n②    男の人は   しましたか。（しました         “O”、しませんでした   “X”）\n\n２．かいわを     聞いて、    ①―②   こたえましょう。\n\n①    リリーさんは    どんな   仕事を    したいですか。\n\n（                                            ）。\n\n②    リリーさんは   どうして、つうやくに         なりたくないですか。\n\n（                                            ）。","d":"https://drive.google.com/drive/folders/1Iqy5DGa5CGwVGeF13JecwgrcYc5WemLu"}},
{"no":14,"title":"そとで たべる","target":["Berbicara tentang barang yang akan dibawa untuk piknik","Menulis memo siapa yang akan membawa apa untuk piknik","Menanyakan makanan atau minuman seperti apa yang disukai teman","Anda/menjawab pertanyaan tersebut","Mendeskripsikan makanan yang tidak begitu Anda kenal","Memberikan komentar singkat mengenai rasa suatu makanan","Menawarkan makanan kepada teman Anda/merespon tawaran teman","Anda"],"tips":"14. Obento (Bekal makanan)","kotoba":[{"jp":"あか","id":"merah"},{"jp":"あげます 【あげる2】","id":"memberi"},{"jp":"いくつ","id":"berapa ... <untuk benda>"},{"jp":"いちご","id":"stroberi"},{"jp":"えん／～えん","id":"… yen"},{"jp":"おかね（かね）","id":"uang"},{"jp":"おさら（さら）","id":"piring"},{"jp":"おちゃ（ちゃ）","id":"teh/teh Jepang"},{"jp":"おなか","id":"perut"},{"jp":"おにぎり","id":"onigiri"},{"jp":"おはし（はし）","id":"sumpit"},{"jp":"おべんとう（べんとう）","id":"bekal makan siang/bento"},{"jp":"きやま／きやまさん","id":"Kiyama/Bapak Kiyama"},{"jp":"ください","id":"Berikanlah (kepada saya)."},{"jp":"ケーキ","id":"kue"},{"jp":"こ／～こ","id":"<kata penggolong untuk benda berbentuk bulat atau"},{"jp":"コップ","id":"cangkir"},{"jp":"さいとう／さいとうさん","id":"Saitoo/Bapak Saitoo"},{"jp":"さら","id":"piring"},{"jp":"サラダ","id":"salad"},{"jp":"サンドイッチ","id":"sandwich/roti lapis"},{"jp":"した","id":"bawah"},{"jp":"じぶん","id":"diri sendiri"},{"jp":"ジュース","id":"jus"},{"jp":"しろ","id":"putih"},{"jp":"スープ","id":"sup"},{"jp":"すきます（おなかが） 【すく1】","id":"lapar"},{"jp":"スプーン","id":"sendok"},{"jp":"そうだん（します）（【する3】）","id":"berdiskusi"},{"jp":"チョコレート","id":"cokelat"},{"jp":"テーブル","id":"meja"},{"jp":"どうぞ","id":"silakan"},{"jp":"どちら","id":"yang mana (dari dua pilihan)"},{"jp":"どっち","id":"yang mana (dari dua pilihan, gaya bahasa informal)"},{"jp":"ナイフ","id":"Pisau"},{"jp":"にほんしゅ","id":"sake Jepang"},{"jp":"のみもの","id":"Minuman"},{"jp":"バーベキュー","id":"barbeku"},{"jp":"はし","id":"sumpit"},{"jp":"バナナ","id":"pisang"},{"jp":"パン","id":"roti"},{"jp":"ビール","id":"bir"},{"jp":"ひがし","id":"timur"},{"jp":"ピクニック","id":"piknik"},{"jp":"フォーク","id":"garpu"},{"jp":"へんじ","id":"balasan"},{"jp":"ポテトチップス","id":"keripik kentang"},{"jp":"みっつ","id":"tiga <untuk benda>"},{"jp":"みなさん","id":"hadirin/semuanya"},{"jp":"もちます 【もつ1】","id":"membawa/mempunyai"},{"jp":"もっていきます 【もっていく1】","id":"pergi membawa"},{"jp":"もってきます 【もってくる3】","id":"datang membawa"},{"jp":"ようび","id":"satu hari dalam seminggu"},{"jp":"りんご","id":"apel"},{"jp":"ワイン","id":"minuman anggur"},{"jp":"あいます 【あう1】","id":"cocok"},{"jp":"あじ","id":"rasa"},{"jp":"あまい","id":"manis"},{"jp":"イクラ","id":"telur salmon"},{"jp":"いただきます menerima <bentuk formal/santun dari もらいま す>/ ungkapan yang diucapkan sebelum makan いっぱい（おなかが～）","id":"kenyang"},{"jp":"いろ","id":"warna"},{"jp":"うめぼし","id":"umeboshi (manisan buah plum)"},{"jp":"えび","id":"udang"},{"jp":"おとこのひと","id":"pria dewasa"},{"jp":"オレンジ","id":"jeruk"},{"jp":"からい","id":"pedas"},{"jp":"キムチ","id":"kimchi (makanan khas Korea)"},{"jp":"キャビア","id":"kaviar"},{"jp":"きゅうり","id":"timun"},{"jp":"きらい（な）","id":"benci/tidak suka"},{"jp":"クイズ","id":"kuis"},{"jp":"ざんねん（な）","id":"mengecewakan/disayangkan"},{"jp":"しょっぱい","id":"asin"},{"jp":"しんせん（な）","id":"segar"},{"jp":"すっぱい","id":"asam"},{"jp":"せかい","id":"dunia"},{"jp":"それ","id":"itu"},{"jp":"たまご","id":"telur"},{"jp":"チーズ","id":"keju"},{"jp":"チリ","id":"cabai"},{"jp":"つけもの","id":"acar"},{"jp":"ツナ","id":"tuna"},{"jp":"つめたい","id":"dingin"},{"jp":"トマト","id":"tomat"},{"jp":"はいります 【はいる1】","id":"mengandung"},{"jp":"ヒント","id":"petunjuk"},{"jp":"ふうん","id":"hmm ..."},{"jp":"まずい","id":"tidak enak"},{"jp":"やさい","id":"sayur"},{"jp":"よこ","id":"di samping"},{"jp":"レタス","id":"selada"},{"jp":"レモン","id":"lemon"},{"jp":"わあ","id":"Wah!"}],"kanji":[{"k":"食べ物","r":"たべもの","m":"Makanan"},{"k":"飲み物","r":"のみもの","m":"Minuman"},{"k":"お茶","r":"おちゃ","m":"Teh"},{"k":"お酒","r":"おさけ","m":"Sake"},{"k":"作ります","r":"つくります","m":"Membuat"},{"k":"持っていきます","r":"もっていきます","m":"Pergi membawa"},{"k":"お願いします","r":"おねがいします","m":"Datang membawa"},{"k":"料理","r":"りょうり","m":"Masakan"},{"k":"味","r":"あじ","m":"Rasa"},{"k":"色","r":"いろ","m":"Warna"},{"k":"野菜","r":"やさい","m":"Sayur"},{"k":"少し","r":"すこし","m":"Sedikit"},{"k":"中","r":"なか","m":"Dalam"},{"k":"入っています","r":"はいっています","m":"Masuk/mengandung"}],"bunpou":[{"t":"V ～て いきます／きます","exp":"Digunakan saat membicarakan persiapan yang akan Anda lakukan.","pola":["Pola","V-て","いきます","きます"],"ex":[{"jp":"ピクニックに おにぎりを 持（も） っていきます。","id":"Saya akan membawa onigiri ke tempat piknik."},{"jp":"私（わたし） は サンドイッチを 作（つく） っていきます。","id":"Saya akan membuat sandwich dan membawanya."},{"jp":"ケーキを 買（か） ってきました。みんなで 食（た） べましょう。","id":"Saya membeli kue. Ayo makan bersama."}]},{"t":"( kata tanya ) でも","exp":"Digunakan ketika Anda tidak memiliki preferensi terhadap jumlah, lokasi, atau karakteristik lain dari sesuatu.","pola":["Pola","なん","いつ","どこ","いくつ","でも"],"ex":[{"jp":"Ａ：ピクニックの 日は いつが いいですか。","id":"Hari untuk Piknik sebaiknya kapan ?"},{"jp":"Ｂ：いつでも いいです。","id":"Kapanpun tidak masalah/ok."},{"jp":"Ａ：おにぎりを いくつ 持っていきますか。","id":"Membawa onigiri berapa banyak ?"},{"jp":"Ｂ：いくつでも いいです。","id":"Berapapun ok."},{"jp":"おさけは 何でも 好きです。","id":"Saya suka  apapun jenis sake (minuman beralkohol)."}]},{"t":"N1 と N2 （と）、どちらがいいですか","exp":"Digunakan saat memilih opsi mana yang lebih disukai dari dua pilihan.","pola":["Pola","Ｎ１","と","Ｎ２","（と）、","どちら","どっち","が","いいですか。","Ｎ","が","いいです。"],"ex":[{"jp":"Ａ：ピクニック は  土よう日と 日よう日と どちらが いいですか。","id":"Untuk Piknik sebaiknya hari sabtu atau hari minggu ?"},{"jp":"Ｂ：土よう日が いいです。","id":"Sebaiknya hari sabtu."},{"jp":"Ａ：ワインは 赤（あか） と 白（しろ） 、どっちが いいですか。","id":"Wine sebaiknya warna  merah atau warna putih ?"},{"jp":"Ｂ：私（わたし） は どっちでも いいです。","id":"Saya apapun tidak masalah."}]},{"t":"イ／ナA ～そうです ／～そうな N","exp":"Digunakan saat mengatakan dugaan atau kesan apa yang Anda pikirkan tentang sesuatu dari luar","pola":["Pola","イ／ナ A","そうです","イ／ナ A","そうな","N"],"ex":[{"jp":"子どもたちが あそんでいます。楽しそう（たのしそう） です。","id":"Anak-anak sedang bermain. Mereka terlihat menyenangkan."},{"jp":"あの 人は ひまそうです。","id":"Orang itu terlihat bosan."},{"jp":"あの ねこ、きもちが よさそうですね。","id":"Kucing itu, terlihat merasa nyaman."},{"jp":"わぁ、あまそうな いちごですね。一つ、いただきます。","id":"Wow, terlihat seperti stroberi yang sangat manis. Saya akan mengambil satu."}]},{"t":"イ／ナA くて／じゃなくて、 ～","exp":"Digunakan saat berbicara tentang alasan atau penyebabnya.","pola":["Pola","イＡ い ～くて、","イＡ い ～くなくて、","ナＡ な ～で、","ナＡ な ～じゃなくて、","Ｓ"],"ex":[{"jp":"この ジュースは つめたくて、おいしいです。","id":"Karena Jus ini dingin, jadi enak."},{"jp":"この ジュースは つめたくなくて、おいしくないです。","id":"Karena Jus ini tidak dingin, jadi tidak enak."},{"jp":"この こうえんは しずかで、きもちが いいです。","id":"Karena taman ini sunyi, perasaan saya jadi tenang."}]}],"kaiwa":[{"t":"らいしゅうの ピクニック。","lines":[{"s":"A","x":"らいしゅうの ピクニック、食べ物は どうしますか。"},{"s":"B","x":"私は トマトの サラダ、持っていきます。"},{"s":"A","x":"マヘンドラさんは トマトの サラダですね。お願いします。"},{"s":"C","x":"じゃあ、私は くだもの、持っていきます。"},{"s":"A","x":"ソンさんは くだものですね。お願いします。"},{"s":"A","x":"飲み物は 何が いいですか。"},{"s":"B","x":"私は ジュースが いいです。"},{"s":"C","x":"私は 何でも いいです。"},{"s":"A","x":"じゃあ、ジュースにしますね。"},{"s":"C","x":"はい、お願いします。"}]},{"t":"","lines":[{"s":"A","x":"飲み物は 何が いいですか。"},{"s":"B","x":"私は ジュースが いいです。"},{"s":"C","x":"私は 何でも いいです。"},{"s":"A","x":"じゃあ、ジュースにしますね。"},{"s":"C","x":"はい、お願いします。"}]},{"t":"おいしそうですね！","lines":[{"s":"A","x":"おいしそうですね！ それ、何ですか。"},{"s":"B","x":"おすしです。"},{"s":"A","x":"おすしですか。かんこくの キンパと にてます。"},{"s":"B","x":"どうぞ。食べてみて ください。味は ちょっと ちがいますよ。"},{"s":"A","x":"じゃあ、１つ いただきます。"}]},{"t":"もう 少し どえですか。","lines":[{"s":"A","x":"ハンナさん、よかったら 卵やき、どうぞ。"},{"s":"B","x":"はい、いただきます。この 卵やき、ちょっと あまくて、おいしいですね。"},{"s":"A","x":"そうですか。もう 少し どうですか。"},{"s":"B","x":"ありがとうございます。でも、もう おなかが いっぱいです。"},{"s":"A","x":"そうですか。"},{"s":"A","x":"ソンさん、この おかし、 もう 少し どうですか。"},{"s":"B","x":"じゃあ もう 少し いただきます。これ、おいしいですね。"}]},{"t":"","lines":[{"s":"A","x":"ソンさん、この おかし、 もう 少し どうですか。"},{"s":"B","x":"じゃあ もう 少し いただきます。これ、おいしいですね。"},{"s":"A","x":"そうですか。ありがとうございます。"}]}],"soal":["１．ピクニックの そうだんを 聞いて、①―③ こたえましょう。","①  よう日は どちらが いいですか。","②  場所は どちらが いいですか。","③  ピクニックは いつ、どこで しますか。","（","）。","２．かいわを 聞いて、①―② こたえましょう。","① ケーキは 中に 何が はいていますか。","（","）。","② ケーキは どうですか。","（","）。","「せかいの 食べ物クイズ」","① ー ③の 食べ物は 何ですか。えらびましょう。"],"ck":{"a":[{"l":"1","n":"181_11_3_3(1)[1]_yoobi.mp3","p":"sound/181_11_3_3(1)[1]_yoobi.mp3","tr":"181","d":"1AmQUyCaisQti9J8ccUyyztawg_w0kODb"},{"l":"2","n":"182_11_3_3(1)[2]_basho.mp3","p":"sound/182_11_3_3(1)[2]_basho.mp3","tr":"182","d":"1xtfTp2lQk6bHm4x6B7lBiIrcjF5wv3Yt"},{"l":"3","n":"193_12_3_3_tadashii_kotoba.mp3","p":"sound/193_12_3_3_tadashii_kotoba.mp3","tr":"193","d":"1du2KiQ0LQ0Cj98BB3zjUBeAkxM5uyYS4"}],"f":["1① Hari mana yang bagus","1② Tempat mana","1③ Kapan & di mana","2① Isian di dalam kue","2② Kuenya gimana"],"t":"１．ピクニックの      そうだんを   聞いて、①―③    こたえましょう。\n\n①   よう日は     どちらが    いいですか。\n②   場所は    どちらが     いいですか。\n\n③   ピクニックは いつ、どこで       しますか。\n\n（                                         ）。\n\n２．かいわを      聞いて、①―②    こたえましょう。\n\n①   ケーキは    中に 何が   はいていますか。\n\n（                                     ）。\n\n②   ケーキは    どうですか。\n\n（                                     ）。","d":"https://drive.google.com/drive/folders/1lyqVqjumafG4CPtyxFz1lsNWLOehcSNg"}},
{"no":15,"title":"しゅっちょう","target":["Berbicara tentang penjemputan orang yang melakukan kunjungan bisnis ke kantor Anda dan tanggal kedatangannya","Menyambut tamu yang baru tiba di bandara","Menyampaikan kepada tamu bahwa semua dalam keadaan baik saat pengecekan kamar hotel","Membaca jadwal acara kunjungan bisnis","Memperkenalkan rekan sekerja kepada tamu Anda","Meminta izin apakah Anda dapat menggunakan suatu benda yang ada di kantor tersebut","Menyampaikan salam saat mengantar tamu pulang","Membaca pesan yang diterima dari orang kantor setelah kembali dari dinas luar negeri"],"tips":"15. Toilet di Jepang","kotoba":[{"jp":"あいさつ","id":"salam"},{"jp":"アラビアご","id":"bahasa Arab"},{"jp":"いきさき","id":"tempat tujuan"},{"jp":"いしかわ／いしかわさん","id":"Ishikawa/Bapak Ishikawa"},{"jp":"いや","id":"tidak"},{"jp":"うえの／うえのさん","id":"Ueno/Bpk. Ueno"},{"jp":"エアコン","id":"pendingin ruangan (AC)"},{"jp":"おくります 【おくる1】","id":"mengirim/mengantar"},{"jp":"オフィス","id":"kantor"},{"jp":"おゆ（ゆ）","id":"air panas"},{"jp":"かいぎ","id":"rapat"},{"jp":"がいこくじん","id":"orang asing"},{"jp":"カナダ","id":"Kanada"},{"jp":"きてん","id":"titik awal/tolak"},{"jp":"くうこう","id":"bandara"},{"jp":"けいゆち","id":"tempat transit/persinggahan"},{"jp":"げつ（げつようび）","id":"hari Senin"},{"jp":"ごう／～ごう","id":"<kata penggolong untuk penomoran>"},{"jp":"こうじょう","id":"pabrik"},{"jp":"こわい","id":"takut/menakutkan"},{"jp":"こわれます 【こわれる2】","id":"rusak"},{"jp":"さま／～さま Bapak/Ibu/Ny./Tn./Nn. <bentuk formal dari ～さん> ししゃ","id":"kantor cabang"},{"jp":"シドニー","id":"Sydney"},{"jp":"シャワー","id":"mandi dengan air pancuran (shower)"},{"jp":"しゅっぱつ","id":"keberangkatan"},{"jp":"しゅっぱつびん","id":"penerbangan keberangkatan"},{"jp":"じょうだん","id":"lelucon"},{"jp":"しんいち／しんいちさん","id":"Shin'ichi/Bapak Shin'ichi"},{"jp":"すぎます／～すぎます 【すぎる2】","id":"terlalu …"},{"jp":"スケジュール","id":"jadwal"},{"jp":"せんしゅう","id":"minggu lalu"},{"jp":"たんとう（します）（【する3】）","id":"bertanggung jawab"},{"jp":"ちゅう","id":"sedang …"},{"jp":"ていこく","id":"waktu yang ditentukan"},{"jp":"でんき","id":"lampu/listrik"},{"jp":"でんわ（します）（【する3】）","id":"telepon"},{"jp":"とうちゃく","id":"ketibaan/kedatangan"},{"jp":"とうちゃくびん","id":"kedatangan/ketibaan pesawat"},{"jp":"ドライバー","id":"pengemudi/pengendara/sopir"},{"jp":"なかむら／なかむらさん","id":"Nakamura/Nona Nakamura"},{"jp":"にもつ","id":"barang bawaan"},{"jp":"ぬるい","id":"suam-suam kuku"},{"jp":"ねだん","id":"harga"},{"jp":"ねむい","id":"mengantuk"},{"jp":"はあ","id":"baik .../hmm ... /ya ..."},{"jp":"ばんごう","id":"nomor"},{"jp":"ひこうき","id":"pesawat"},{"jp":"ひさしぶり","id":"sudah lama tidak bertemu"},{"jp":"びんめい","id":"nomor penerbangan"},{"jp":"フライト","id":"penerbangan"},{"jp":"へや","id":"kamar/ruangan"},{"jp":"ほんしゃ","id":"kantor pusat"},{"jp":"マドリード","id":"Madrid"},{"jp":"むかえます 【むかえる2】","id":"menyambut/menjemput seseorang di bandara,"},{"jp":"モーターズ","id":"Motors (perusahaan fiktif)"},{"jp":"もらいます 【もらう1】","id":"menerima"},{"jp":"ようこそ","id":"selamat datang"},{"jp":"あけます 【あける2】","id":"membuka"},{"jp":"うけつけ","id":"resepsionis"},{"jp":"かります 【かりる2】","id":"meminjam"},{"jp":"キャビネット","id":"kotak penyimpanan dokumen"},{"jp":"けします 【けす1】","id":"mematikan (lampu/listrik)"},{"jp":"ゲスト","id":"tamu"},{"jp":"コース","id":"kursus"},{"jp":"こちら","id":"orang ini <santun/formal>"},{"jp":"こちらこそ","id":"Sama-sama. / Saya yang berterima kasih."},{"jp":"コピー（します）（【する3】）","id":"memfotokopi"},{"jp":"コピーき","id":"mesin fotokopi"},{"jp":"じむ","id":"pekerjaan administrasi/kantor"},{"jp":"しめます 【しめる2】","id":"menutup"},{"jp":"しゃちょう","id":"direktur"},{"jp":"しょうかい（します）（【する3】）","id":"memperkenalkan"},{"jp":"じょうず（な）","id":"mahir/pandai/pintar"},{"jp":"スタッフ","id":"staf"},{"jp":"ずっと","id":"terus menerus"},{"jp":"すわります 【すわる1】","id":"duduk"},{"jp":"そんな","id":"seperti itu"},{"jp":"つけます 【つける2】","id":"menyalakan"},{"jp":"ドア","id":"pintu"},{"jp":"はじめます 【はじめる2】","id":"memulai"},{"jp":"パソコン","id":"komputer"},{"jp":"パンフレット","id":"brosur/pamflet"},{"jp":"ひしょ","id":"sekretaris"},{"jp":"ファイル","id":"berkas (file)"},{"jp":"ファックス","id":"fax/faksimile"},{"jp":"ペン","id":"pulpen"},{"jp":"まあまあ（な）","id":"lumayan/biasa saja"},{"jp":"まだまだ","id":"tetap saja (belum cukup)"},{"jp":"まど","id":"jendela"},{"jp":"メッセージ","id":"pesan"},{"jp":"メモ","id":"catatan"}],"kanji":[{"k":"会社","r":"かいしゃ","m":"Perusahaan"},{"k":"本社","r":"ほんしゃ","m":"Kantor pusat"},{"k":"支社","r":"ししゃ","m":"Kantor cabang"},{"k":"出張","r":"しゅっちょう","m":"(melakukan) Dinas luar"},{"k":"空港","r":"くうこう","m":"Bandara"},{"k":"出発","r":"しゅっぱつ","m":"Keberangkatan"},{"k":"到着","r":"とうちゃく","m":"Kedatangan"},{"k":"午前","r":"ごぜん","m":"A.M (00;01-12;00)"},{"k":"午後","r":"ごご","m":"P.M (12;01-00;00)"},{"k":"自分","r":"じぶん","m":"Diri sendiri"},{"k":"電話","r":"でんわ","m":"Telepon"},{"k":"電気","r":"でんき","m":"Listrik"},{"k":"電車","r":"でんしゃ","m":"Kereta listrik"},{"k":"車","r":"くるま","m":"Mobil"},{"k":"送ります","r":"おくります","m":"Mengirim"},{"k":"使います","r":"つかいます","m":"Menggunakan/memakai"},{"k":"借ります","r":"かります","m":"Meminjam"}],"bunpou":[{"t":"V ～た ことが あります","exp":"Digunakan saat menyatakan pengalaman.","pola":["Pola","V ～た","ことが あります","[ kata kerja bentuk ～た]","グループ","ますけい","たけい","かいます","まちます        った","かえります","のみます        んだ","よびます","おきます        いた/いだ","いそぎます","かえします       した","かった","まった","かえった","のんだ","よんだ","おいた","いそいだ","かえした","たべます","ねます","おきます        た","います","みます","たべた","ねた","おきた","いた","みた","きます","します","きた","した"],"ex":[{"jp":"日本に 行ったことが あります。","id":"Saya pernah pergi ke Jepang."},{"jp":"外国（がいこく） に にもつを おくったことが ありません。","id":"Saya tidak pernah megirim barang ke luar negri."},{"jp":"Ａ：今までに つうやくを したことが ありますか。","id":"Sampai saat ini  apakah pernah  menterjemahkan ?"},{"jp":"Ｂ：はい、あります。","id":"Ya. Pernah."}]},{"t":"イ／ナA ／ V ～ すぎます","exp":"Digunakan saat membicarakan sesuatu yang berlebihan, dalam konteks negatif.","pola":["Pola","イA ～い","ナA ～な","V ます","すぎます"],"ex":[{"jp":"このホテルは 高すぎます。","id":"Hotel ini terlalu mahal."},{"jp":"ここは しずかすぎます。ちょっと こわいです。","id":"Disini terlalu sunyi. Jadi sedikit takut."},{"jp":"おなかが いっぱいです。食べすぎました。","id":"Saya kenyang. Terlalu banyak makan."}]},{"t":"S1 が、 S2","exp":"Digunakan saat menjelaskan kelebihan dan kekurangan sesuatu.","pola":["Pola","N は／が","N です","イ／ナA です","V ～ます","が","N は／が","N です","イ／ナA です","V ～ます","S1","S2"],"ex":[{"jp":"この ホテルは きれいですが、ねだんが 高いです。","id":"Hotel ini bagus. Tapi, harganya mahal."},{"jp":"エアコンは ありますが、こわれています。","id":"Saya punya AC. Tapi, rusak."},{"jp":"ここは 新しい 町ですが、ちょっと ふべんです。","id":"Disini kota nya baru . tapi sedikit praktis."}]},{"t":"V ～て、（じかん）になります","exp":"Digunakan saat membahas berapa lama waktu yang telah berlalu sejak memulai sesuatu.","pola":["Pola","Ｖ-て","～年","～か月","に","なります"],"ex":[{"jp":"日本語の 勉強を はじめて １年に なります。","id":"Sudah 1 tahun sejak mulai  belajar Bahasa Jepang."},{"jp":"日本に 来て ３か月に なります。","id":"Sudah 3 bulan sejak saya datang ke Jepang."},{"jp":"この会社 に 入って、１０年 になります。","id":"Sudah 10 tahun sejak saya masuk perusahaan ini."}]},{"t":"V ～ても いいですか","exp":"Digunakan saat meminta izin.","pola":["Pola","V ～て も","いいですか"],"ex":[{"jp":"Ａ：すみません。入っても いいですか。","id":"Permisi. Bolehkah saya masuk ?"},{"jp":"Ｂ：はい、どうぞ。","id":"Ya. Silahkan."},{"jp":"Ａ：これ、日本語（にほんご） で 書いて（か） い（て） も いいですか。","id":"Bolehkah saya menulis ini dengan bahasa Jepang ?"},{"jp":"Ｂ：すみません、英語（えいご） で おねがいします。","id":"Maaf, tolong gunakan Bahasa Inggris."}]}],"kaiwa":[{"t":"会ったこと、あります。","lines":[{"s":"A","x":"ノイさん、本社の きのしたさん（を）、しってますか。"},{"s":"B","x":"はい。会ったこと、あります。"},{"s":"A","x":"きのしたさんが １５日に 来ます。空港に むかえに 行って ください。"},{"s":"B","x":"はい、わかりました。１５日ですね。"},{"s":"A","x":"お願いします。"}]},{"t":"ようこそ","lines":[{"s":"A","x":"ようこそ、きのしたさん。おつかれさまでした。"},{"s":"B","x":"おまたせしました。でむかえ、ありがとうございます。"},{"s":"A","x":"フライトは いかがでしたか。"},{"s":"B","x":"かいてきでしたよ。"},{"s":"A","x":"そうですか。"}]},{"t":"チェックします。","lines":[{"s":"A","x":"ちょっと でんき、チェックします。"},{"s":"B","x":"あ、すみません。"},{"s":"A","x":"でんきは だいじょうぶです。"},{"s":"A","x":"それから、おゆも 出ます。だいじょうぶです。"},{"s":"B","x":"そうですか。どうも ありがとう。"}]},{"t":"しょうかいします","lines":[{"s":"A","x":"こちらは じむの スタッフの イアンさんです。"},{"s":"B","x":"きのしたです。どうぞ よろしく。"},{"s":"C","x":"こちらこそ。どうぞ よろしく。"},{"s":"A","x":"イアンさんは 日本語、ぺらぺらです。"},{"s":"B","x":"そうですか。"}]},{"t":"見おくり","lines":[{"s":"A","x":"ノイさん、見おくり、ありがとうございました。おせわに なりました。"},{"s":"B","x":"いいえ、本社の みなさんに よろしく おつたえ ください。"},{"s":"B","x":"これは、イアンさんからです。"},{"s":"A","x":"どうも ありがとうございます。それじゃあ、また。"}]}],"soal":["１．かいわを きいて、①―③ こたえましょう。","①  何について 話していますか。","②  しごとが ありますか。（あります “O”、ありません “X”）","a. 仕事で 外国に 行きます","c. 仕事で つうやくを します","b. 仕事で 外国語を つかいます","d. 外国の 人と はたります","２．たなかさんと ４人の スタップが 話しています。","① ４人は どのぐらい はたらいていますか。","② 仕事は どのぐらい はたらいていますか。（ O, 、X ）","③  ４人は 仕事が すきですか。（ O, 、X ）","「電話が ありました」","ぶんを 読みましょう。（a－d）１つ 電話メモと ちがいます。どれですか。","（   ）","a. やまださんは たなかさんに 電話を しました。","b. キャシーさんが やまださんと 電話で 話しました。","c. あした かいぎは ありません。","d. やまださんは ABC モーターズで はたらいています。"],"ck":{"a":[{"l":"1","n":"203_13_2_3[1]_kimu_san.mp3","p":"sound/203_13_2_3[1]_kimu_san.mp3","tr":"203","d":"1Ryed5t5bOyABrV8kTyoSKJ7lfX_1kUa_"},{"l":"2","n":"204_13_2_3[2]_tanaka_san.mp3","p":"sound/204_13_2_3[2]_tanaka_san.mp3","tr":"204","d":"1YBtLgl3z_dFwwbJdC0b7M4Y687gDDTN8"},{"l":"3","n":"205_13_2_3[3]_satoo_san.mp3","p":"sound/205_13_2_3[3]_satoo_san.mp3","tr":"205","d":"1NMXdrBZAw35e5rDovpB0u_fOxSScUATC"},{"l":"4","n":"206_13_2_3[4]_tanaka_san.mp3","p":"sound/206_13_2_3[4]_tanaka_san.mp3","tr":"206","d":"10L5ghaG6XRp9rzcMOygHIm2ldF_AV4em"},{"l":"5","n":"219_14_2_3(1)[1]_tairaa_san.mp3","p":"sound/219_14_2_3(1)[1]_tairaa_san.mp3","tr":"219","d":"1v8DC7Awbq9IooJSbQGmebgTzaRRYvBxH"},{"l":"6","n":"220_14_2_3(1)[2]_kyashii_san.mp3","p":"sound/220_14_2_3(1)[2]_kyashii_san.mp3","tr":"220","d":"1yFD1c5ic3CKMwFxQ-UTaiaLR7s--5NUr"},{"l":"7","n":"221_14_2_3(1)[3]_edowaado_san.mp3","p":"sound/221_14_2_3(1)[3]_edowaado_san.mp3","tr":"221","d":"1MlJybzrqmXrDEhaIWw7It1CMOWL_apAY"},{"l":"8","n":"222_14_2_3(1)[4]_nataariya_san.mp3","p":"sound/222_14_2_3(1)[4]_nataariya_san.mp3","tr":"222","d":"1nQOOxoeEH9o5oqwjFGUDnnjbnCMBvmUp"}],"f":["1① Ngomongin apa","1② Ada kerjaan: O / X","1③ Pembicara 1: pilihan a–d","1③ Pembicara 2","1③ Pembicara 3","1③ Pembicara 4","2① Kerja berapa lama","2② O / X","2③ Suka: O / X"],"t":"１．かいわを       きいて、①―③    こたえましょう。\n\n①   何について      話していますか。\n②   しごとが   ありますか。（あります         “O”、ありません       “X”）\n\na. 仕事で   外国に 行きます              c.   仕事で   つうやくを します\nb. 仕事で   外国語を   つかいます          d.   外国の   人と     はたります\n\n２．たなかさんと ４人の        スタップが    話しています。\n\n①   ４人は    どのぐらい    はたらいていますか。\n\n②   仕事は    どのぐらい    はたらいていますか。（         O, 、X   ）\n\n③    ４人は     仕事が   すきですか。（   O, 、X     ）","d":"https://drive.google.com/drive/folders/1FMBjH133f57yrlACVzLGW31cL0ERJ6sO"}},
{"no":16,"title":"けんこう","target":["Menanyakan kondisi seorang teman/menjawab pertanyaan tersebut","Mendengar/memberikan instruksi gerakan senam sederhana","Memberi saran tentang hal yang baik untuk tubuh","Bercerita secara singkat apa aktivitas yang Anda lakukan untuk menjaga kesehatan","Membaca dan menjawab angket sederhana mengenai kesehatan","Melakukan presentasi sederhana mengenai hasil angket"],"tips":"16. Pergi ke Rumah Sakit di Jepang","kotoba":[{"jp":"あげます 【あげる2】","id":"mengangkat"},{"jp":"あし","id":"kaki"},{"jp":"あたま","id":"kepala"},{"jp":"アドバイザー","id":"pemberi saran/penasihat"},{"jp":"アドバイス","id":"saran/nasihat"},{"jp":"いたい","id":"rasa sakit/sakit"},{"jp":"いやあ","id":"tida～k"},{"jp":"うえ","id":"atas"},{"jp":"うで","id":"lengan"},{"jp":"エレベーター","id":"lift"},{"jp":"おします 【おす1】","id":"menekan/mendorong"},{"jp":"おなじ","id":"sama"},{"jp":"おふろ（ふろ）","id":"ofuro (bak tempat berendam mandi air panas ala"},{"jp":"およぎます 【およぐ1】","id":"berenang"},{"jp":"かい／～かい","id":"lantai ke-..."},{"jp":"かいだん","id":"tangga"},{"jp":"かお","id":"wajah"},{"jp":"かた","id":"bahu/pundak"},{"jp":"からだ","id":"tubuh/badan"},{"jp":"きゅうに（きゅうな）","id":"tiba-tiba"},{"jp":"ぎゅうにゅう","id":"susu sapi"},{"jp":"くすり","id":"obat"},{"jp":"くち","id":"mulut"},{"jp":"くび","id":"leher"},{"jp":"けんこう","id":"kesehatan"},{"jp":"けんこうだいいち","id":"Kesehatan adalah yang pertama dan utama."},{"jp":"こう","id":"seperti ini"},{"jp":"こし","id":"pinggang"},{"jp":"さいきん","id":"akhir-akhir ini"},{"jp":"さかもと／さかもとさん","id":"Sakamoto/Nona Sakamoto"},{"jp":"しっかり","id":"dengan sebaik-baiknya"},{"jp":"ジム","id":"ruang olahraga (gym)"},{"jp":"ストレス","id":"stres"},{"jp":"せいかつ","id":"hidup/kehidupan"},{"jp":"せなか","id":"punggung"},{"jp":"たいそう（します）（【する3】）","id":"(melakukan) senam"},{"jp":"たちます 【たつ1】","id":"berdiri"},{"jp":"だめ（な）","id":"tidak bisa"},{"jp":"つかれ","id":"kelelahan"},{"jp":"ツボ","id":"titik akupresur"},{"jp":"て","id":"tangan"},{"jp":"できるだけ","id":"sedapat mungkin"},{"jp":"トレーニング","id":"berlatih"},{"jp":"とれます（つかれが） 【とれる2】","id":"untuk melepas lelah/untuk merasa segar"},{"jp":"なにか","id":"sesuatu"},{"jp":"にく","id":"daging"},{"jp":"ねられます／ねられません","id":"bisa/tidak bisa tidur"},{"jp":"は","id":"gigi"},{"jp":"はしります 【はしる1】","id":"berlari"},{"jp":"はな","id":"hidung"},{"jp":"ブルーベリー","id":"buah arbei"},{"jp":"マッサージ（します）（【する3】）","id":"memijat"},{"jp":"まわします 【まわす1】","id":"memutar (sesuatu)"},{"jp":"みみ","id":"telinga"},{"jp":"むね","id":"dada"},{"jp":"むり（します）（【する3】）","id":"memaksakan diri"},{"jp":"め","id":"mata"},{"jp":"やすだ／やすださん","id":"Yasuda/Nona Yasuda"},{"jp":"やります 【やる1】","id":"melakukan"},{"jp":"リラックス（します）（【する3】）","id":"bersantai/rileks"},{"jp":"わるい","id":"jelek"},{"jp":"あなた","id":"kamu"},{"jp":"いちにち","id":"satu hari"},{"jp":"いんしょく","id":"makanan dan minuman"},{"jp":"エアロビクス","id":"senam aerobik"},{"jp":"ええと／ええっと","id":"hmmm…"},{"jp":"ききます 【きく1】","id":"bertanya"},{"jp":"キャッチボール（します）","id":"bermain tangkap bola"},{"jp":"キロ（メートル）／～キロ（メートル）","id":"kilometer/kilogram"},{"jp":"グラフ","id":"grafik"},{"jp":"けいたいでんわ","id":"telepon seluler (ponsel)"},{"jp":"ジョギング","id":"joging"},{"jp":"すいます 【すう1】","id":"merokok"},{"jp":"ストレッチ","id":"peregangan"},{"jp":"スポーツクラブ","id":"klub olahraga"},{"jp":"たばこ","id":"rokok"},{"jp":"とおく","id":"yang jauh"},{"jp":"トレーナー","id":"pelatih"},{"jp":"はじめて","id":"untuk pertama kali"},{"jp":"バドミントン（します）（【する3】）","id":"bermain badminton"},{"jp":"プール","id":"kolam"},{"jp":"ほん／～ほん／ぼん／ぽん","id":"<kata penggolong untuk benda lonjong>"},{"jp":"まい","id":"tiap/setiap"},{"jp":"まいあさ","id":"setiap pagi"},{"jp":"まいばん","id":"setiap malam"},{"jp":"マシン","id":"mesin"},{"jp":"ヨガ","id":"yoga"},{"jp":"ラウンジ","id":"ruang tunggu"}],"kanji":[{"k":"体","r":"からだ","m":"Tubuh/badan"},{"k":"頭","r":"あたま","m":"Kepala"},{"k":"目","r":"め","m":"Mata"},{"k":"口","r":"くち","m":"Mulut"},{"k":"耳","r":"みみ","m":"Telinga"},{"k":"手","r":"て","m":"Tangan"},{"k":"足","r":"あし","m":"Kaki"},{"k":"上","r":"うえ","m":"Atas"},{"k":"下","r":"した","m":"Bawah"},{"k":"毎～","r":"まい～","m":"Setiap ～"},{"k":"毎朝","r":"まいあさ","m":"Setiap pagi"},{"k":"毎日","r":"まいにち","m":"Setiap hari"},{"k":"週末","r":"しゅうまつ","m":"Akhir pekan"},{"k":"元気","r":"げんき","m":"Sehat"},{"k":"外","r":"そと","m":"Luar"},{"k":"起きます","r":"おきます","m":"Bangun"},{"k":"歩きます","r":"あるきます","m":"Berjalan"},{"k":"走ります","r":"はしります","m":"Berlari"},{"k":"泳ぎます","r":"およぎます","m":"Berenang"}],"bunpou":[{"t":"V１ ～る まえに、 V2 。","exp":"Digunakan saat berbicara tentang melakukan sesuatu sebelum sesuatu yang lain.","pola":["Pola","Ｖ１-る","まえに","Ｖ２ます"],"ex":[{"jp":"はしる 前に、たいそうを します。","id":"Sebelum berlari, saya melakukan beberapa latihan peregangan."},{"jp":"学校へ 行く 前に、ごはんを 食べます。","id":"Sebelum pergi ke sekolah, saya makan."},{"jp":"ねる 前に、おふろに 入ります。","id":"Sebelum tidur, saya mandi."}]},{"t":"V ～る といいです（よ）","exp":"Digunakan saat memberikan nasihat ringan kepada orang lain.","pola":["Pola","Ｖ-る","と","いいです（よ）"],"ex":[{"jp":"Ａ：さいきん かたが いたいです。","id":"Belakangan ini, bahu saya sakit."},{"jp":"Ｂ：かたを ゆっくり まわすと いいですよ。","id":"Akan membaik jika/kalau memutar bahu secara perlahan."},{"jp":"Ａ：さいきん ストレスで あまり ねられません。","id":"Belakangan ini, saya tidak bisa tidur nyenyak karena stres."},{"jp":"Ｂ：ねる 前に、たいそうを すると いいですよ。","id":"Sebelum tidur, sebaiknya Anda melakukan beberapa latihan peregangan."}]},{"t":"V ～ない でください","exp":"Digunakan saat memberi peringatan atau nasihat kepada seseorang agar tidak melakukan sesuatu.","pola":["Pola","Ｖ-ないで","ください","【kata kerja Bentuk ない】","グループ","ますけい","ないけい","かいます      わ","まちます      た","かえります     ら","のみます      ま    ない","よびます      ば","おきます      か","いそぎます     が","かえします     さ","かわない","またない","かえらない","のまない","よばない","おかない","いそがない","かえさない","たべます","ねます       ない","みます","たべない","ねない","みない","きます","します","こない","しない"],"ex":[{"jp":"げんきが ありませんね。むりを しないで ください。","id":"Kamu terlihat tidak terlalu sehat. Jangan terlalu memaksakan diri."},{"jp":"たくさん お酒を 飲まないで ください。","id":"Jangan minum alkohol terlalu banyak."},{"jp":"きゅうに くびを まわさないでください。","id":"Jangan memutah leher secara tiba-tiba."}]},{"t":"～たり、～たり しています","exp":"Digunakan saat memberikan contoh tentang sesuatu yang Anda lakukan secara rutin.","pola":["Pola","V ～た＋り、","V ～た＋り","しています"],"ex":[{"jp":"うんどうの ために、ヨガを したり、トレーニングを したり しています。","id":"Untuk berolahraga, saya melakukan yoga, latihan, dan lainnya."},{"jp":"Ａ：けんこうの ために 何か していますか。","id":"Demi Kesehatan, apa yang kamu lakukan ?"},{"jp":"Ｂ：はい。歩いたり（あるいたり） 、ジョギングを したり しています。","id":"Ya. Saya berjalan-jalan, berlari-lari, dan lain-lain."},{"jp":"Ａ：そうですか。ジョギングは どれぐらい していますか。","id":"Benarkah  Seberapa sering kamu jogging?"},{"jp":"Ｂ：週（しゅう） に ２回ぐらいです。","id":"Sekitar 2 kali seminggu."}]},{"t":"V（ふつうけい）＋人","exp":"Digunakan saat menjelaskan secara rinci tentang jenis orang.","pola":["Pola","Ｖ（ふつうけい）","Ｎ"],"ex":[{"jp":"よく お酒を 飲む 人は １０人です。飲まない 人は ５人です。","id":"Ada 10 orang yang sering minum alkohol. Ada 5 orang yang tidak minum."},{"jp":"毎日 スポーツを する 人は １０人です。ときどき スポーツを する 人は ２ ０人です。","id":"Ada 10 orang yang bermain olahraga setiap hari. Ada 20 orang yang berolahraga kadang-kadang."},{"jp":"ぜんぜん しない 人は ２５人です。","id":"Ada 25 orang yang tidak melakukan olahraga sama sekali."},{"jp":"はじめて トレーニングする 人は、トレーナーに 聞いて ください。","id":"Orang yang baru pertama kali berlatih, silakan berkonsultasi dengan pelatih."}]}],"kaiwa":[{"t":"かたが いたいんです。","lines":[{"s":"A","x":"どうしたんですか。"},{"s":"B","x":"ちょっと かたが いたいんです。"},{"s":"A","x":"だいじょうぶですか。ときどき たいそうすると いいですよ。"},{"s":"A","x":"かたの たいそうです。こうやって かたを ゆっくり まわして ください。"},{"s":"B","x":"かたを ゆっくり まわします。"},{"s":"A","x":"どうですか。"},{"s":"B","x":"きもちが いいです。"},{"s":"B","x":"ちょっと つかれているんです。"},{"s":"A","x":"だいじょうぶですか。ねる 前に、おふろに 入ると いいですよ。"},{"s":"B","x":"そうですか。ありがとうございます。"}]},{"t":"","lines":[{"s":"A","x":"どうしたんですか。"},{"s":"B","x":"ちょっと つかれているんです。"},{"s":"A","x":"だいじょうぶですか。ねる 前に、おふろに 入ると いいですよ。"},{"s":"B","x":"そうですか。ありがとうございます。"}]},{"t":"たいそうする。","lines":[{"s":"A","x":"こうやって くびを 左に まげて ください。"},{"s":"B","x":"くびを 左に…。"},{"s":"A","x":"どうですか。"},{"s":"B","x":"あっ、ちょっと いたいです。"},{"s":"A","x":"あまり むりを しないで くださいね。"},{"s":"B","x":"はい。"}]},{"t":"けんこうの ため","lines":[{"s":"A","x":"けんこうの ために 何か してますか。"},{"s":"B","x":"はい、ジョギングを したり、すいえいを したり してます。"},{"s":"A","x":"そうですか。どのぐらい してますか。"},{"s":"B","x":"すいえいは 週に ２回です。"},{"s":"A","x":"へえ。"}]},{"t":"プレゼンテーション","lines":[{"s":"A","x":"私たちの グループの こたえを 言います。"},{"s":"A","x":"毎朝 朝ごはんを 食べる 人は ５人です。"},{"s":"A","x":"ときどき 食べる 人は ３人です。"},{"s":"A","x":"食べない 人は ４人です。"}]}],"soal":["１．聞きましょう。４人の アドバイスは どれですか。","２．どんな じゅんばんですか。かいわを 聞いて しゅんばんを ききましょう。","３．聞きましょう。４人は 週末、何を していますか。","イラスト（ a – g ）を 見て えらびましょう。","４．かいわを 聞いて、     に","すうじを 書きましょう。","「ジムの つかいかた」","ホセさんは スポーツクラブに 入りました。今、ジムの 使いかたを 読んでいます。","このジムで a – d  を しても いいですか。（はい “O”、いいえ “Ｘ”）","a （   ）","b （   ）","c （   ）","d （   ）"],"ck":{"a":[{"l":"1","n":"239_15_2_3(2)[1].mp3","p":"sound/239_15_2_3(2)[1].mp3","tr":"239","d":"1bx-ECU-2tvHQk0NVl-xCKgB5ZDXBeJJf"},{"l":"2","n":"240_15_2_3(2)[2].mp3","p":"sound/240_15_2_3(2)[2].mp3","tr":"240","d":"1t1WVhXWa_yHb3jYwz1uHDpYDzs1aW9t3"},{"l":"3","n":"241_15_2_3(2)[3].mp3","p":"sound/241_15_2_3(2)[3].mp3","tr":"241","d":"1lmQthG4y7HEn-AhM4CaXQVwnRhkNj58H"},{"l":"4","n":"242_15_2_3(2)[4].mp3","p":"sound/242_15_2_3(2)[4].mp3","tr":"242","d":"1ER_uZm68kWSsL5p4OvUu-7fQFS2HK0v6"},{"l":"5","n":"243_15_2_2(1)[1].mp3","p":"sound/243_15_2_2(1)[1].mp3","tr":"243","d":"1EBGtzl7icbtLC15bUivdraYzB1-X-reX"},{"l":"6","n":"244_15_2_2(1)[2].mp3","p":"sound/244_15_2_2(1)[2].mp3","tr":"244","d":"19bqtFaN96sIFUy52_44wqj9Q7L2xNyXv"},{"l":"7","n":"245_15_2_2(1)[3].mp3","p":"sound/245_15_2_2(1)[3].mp3","tr":"245","d":"1yxyEsNaOBSBa_iZxFqKEeUhBQL1hVjhf"},{"l":"8","n":"246_15_2_2(1)[4].mp3","p":"sound/246_15_2_2(1)[4].mp3","tr":"246","d":"11LPtuRM1EEeQOSPCgXy4VFpbpSwwjnjB"},{"l":"9","n":"255_16_2_2(1)[1]_choo_san.mp3","p":"sound/255_16_2_2(1)[1]_choo_san.mp3","tr":"255","d":"1eUwlZQthdY-mxlRYoyKTVperKPYHZyt7"},{"l":"10","n":"256_16_2_2(1)[2]_yoshida_san.mp3","p":"sound/256_16_2_2(1)[2]_yoshida_san.mp3","tr":"256","d":"1JdDWRaLHIFAOlbWsvXMk1dFKouW-uUA9"},{"l":"11","n":"257_16_2_2(1)[3]_noda_san.mp3","p":"sound/257_16_2_2(1)[3]_noda_san.mp3","tr":"257","d":"1KHXk8UavqFOmyeUH1EMfgG3mNdUgvzJQ"},{"l":"12","n":"258_16_2_2(1)[4]_anisu_san.mp3","p":"sound/258_16_2_2(1)[4]_anisu_san.mp3","tr":"258","d":"1j77KpvrY_3ag494PPJwZawb8ENt3okXg"},{"l":"13","n":"263_16_3_2(2)[1].mp3","p":"sound/263_16_3_2(2)[1].mp3","tr":"263","d":"1EIGk2YjORWzJiFGtesWglXEBzYtbpg7k"},{"l":"14","n":"264_16_3_2(2)[2].mp3","p":"sound/264_16_3_2(2)[2].mp3","tr":"264","d":"15bcy7_YuejuSKvnNej1mQsVcHN0TpG7k"},{"l":"15","n":"265_16_3_2(2)[3].mp3","p":"sound/265_16_3_2(2)[3].mp3","tr":"265","d":"129Aeob30inb3DCEYPpG47j_EsIUCmD9d"}],"f":["1. ちょうさん: advice-nya (huruf)","1. よしださん","1. のださん","1. あにすさん","2. Urutannya (contoh: a→c→b)","3. Pembicara 1: ilustrasi a–g","3. Pembicara 2","3. Pembicara 3","3. Pembicara 4"],"t":"１．聞きましょう。４人の       アドバイスは        どれですか。\n\n２．どんな じゅんばんですか。かいわを 聞いて しゅんばんを ききましょう。\n\n３．聞きましょう。４人は       週末、何を    していますか。\n\nイラスト（ a – g ）を   見て えらびましょう。","d":"https://drive.google.com/drive/folders/1VT9cUFkHui8UyEPN83Ad_L-4p5r7gkSN"}},
{"no":17,"title":"おいわい","target":["Memuji benda milik teman anda","Bercerita mengenai benda milik anda, kapan dan dimana anda mendapatkannya","Bercerita singkat mengenai kebiasaan memberi hadiah di negara anda","Bercerita tentang apa yang akan anda lakukan untuk merayakan hari istimewa seorang teman","Membaca kartu ucapan pernikahan","Menulis kartu ucapan pernikahan","Menyatakan terimakasih untuk hadiah yang anda terima"],"tips":"17. Nama Orang Jepang","kotoba":[{"jp":"あお","id":"biru"},{"jp":"あかちゃん","id":"bayi"},{"jp":"おいわい（いわい）","id":"perayaan/hadiah"},{"jp":"おこさん","id":"anak (sebutan untuk anak orang lain)"},{"jp":"おもいで","id":"memori"},{"jp":"おもちゃ","id":"mainan"},{"jp":"かざります 【かざる1】","id":"menghias"},{"jp":"カップ","id":"cangkir"},{"jp":"かばん","id":"tas"},{"jp":"かるい","id":"ringan"},{"jp":"きます 【きる2】","id":"memakai"},{"jp":"きもの","id":"kimono"},{"jp":"キャンプ","id":"perkemahan"},{"jp":"クリスマス","id":"Natal"},{"jp":"ゲーム","id":"permainan (game)"},{"jp":"けっこん（します）（【する3】）","id":"menikah"},{"jp":"コーヒーカップ","id":"cangkir kopi"},{"jp":"しゃしんたて","id":"bingkai foto (dengan kaki)"},{"jp":"シャツ","id":"kemeja"},{"jp":"しゅうかん","id":"… minggu"},{"jp":"しゅうしょく","id":"pencarian kerja"},{"jp":"しゅっさん","id":"kelahiran"},{"jp":"だいすき（な）","id":"sangat suka"},{"jp":"たとえば","id":"sebagai contoh"},{"jp":"たんじょうび","id":"hari ulang tahun"},{"jp":"とけい","id":"arloji/jam"},{"jp":"ネクタイ","id":"dasi"},{"jp":"ネックレス","id":"kalung"},{"jp":"バッグ","id":"tas"},{"jp":"バレンタイン・デー","id":"hari Valentine"},{"jp":"プレゼント（します）（【する3】）","id":"memberikan hadiah"},{"jp":"ペア","id":"(benda) sepasang"},{"jp":"ほしい","id":"ingin"},{"jp":"めいしいれ","id":"tempat menyimpan kartu nama"},{"jp":"いえ","id":"rumah"},{"jp":"うまれます 【うまれる2】","id":"lahir/dilahirkan"},{"jp":"おしゃれ（な）","id":"modis/bergaya"},{"jp":"おめでとう","id":"Selamat!"},{"jp":"おもいます 【おもう1】","id":"(saya) pikir"},{"jp":"カード","id":"kartu"},{"jp":"かっこいい","id":"keren/ganteng"},{"jp":"かれ","id":"dia (laki-laki)"},{"jp":"きっと","id":"pasti"},{"jp":"きに いります","id":"menyukai"},{"jp":"きります 【きる1】","id":"memotong"},{"jp":"ごけっこん（けっこん）","id":"pernikahan <santun/formal>"},{"jp":"ごしゅっさん（しゅっさん）","id":"kelahiran <santun/formal>"},{"jp":"こん","id":"... ini"},{"jp":"こんげつ","id":"bulan ini"},{"jp":"しあわせ（な）","id":"bahagia"},{"jp":"します（～に） 【する3】","id":"memilih ...(saat memutuskan untuk memilih"},{"jp":"せん","id":"….yang lalu/…yang sebelumnya"},{"jp":"せんげつ","id":"bulan lalu"},{"jp":"たいせつ（な）","id":"penting"},{"jp":"たいせつに します","id":"menjaga dengan baik"},{"jp":"では","id":"Baiklah, kalau begitu."},{"jp":"ひっこし（します）（【する3】）","id":"pindah rumah"},{"jp":"ほら","id":"lihatlah"},{"jp":"ほんとう","id":"benar/sungguh"},{"jp":"まいつき","id":"setiap bulan"},{"jp":"みっか","id":"tanggal 3/tiga hari"},{"jp":"メキシコ","id":"Meksiko"},{"jp":"ゆびわ","id":"cincin"},{"jp":"よやく","id":"pemesanan"},{"jp":"よろこびます 【よろこぶ1】","id":"bergembira"},{"jp":"らい","id":"… depan"}],"kanji":[{"k":"お祝い","r":"おいわい","m":"Perayaan"},{"k":"誕生日","r":"たんじょうび","m":"Hari ulang tahun"},{"k":"結婚","r":"けっこん","m":"Menikah"},{"k":"絵","r":"え","m":"Gambar"},{"k":"写真","r":"しゃしん","m":"Foto"},{"k":"時計","r":"とけい","m":"Jam"},{"k":"着ます","r":"きます","m":"Memakai"},{"k":"先～","r":"せん～","m":"Yang lalu ～"},{"k":"先週","r":"せんしゅう","m":"Minggu lalu"},{"k":"今～","r":"こん～","m":"Ini ～"},{"k":"今月","r":"こんげつ","m":"Bulan ini"},{"k":"来～","r":"らい～","m":"～ depan"},{"k":"来年","r":"らいねん","m":"Tahun depan"},{"k":"今年","r":"ことし","m":"Tahun ini"},{"k":"去年","r":"きょねん","m":"Tahun lalu"},{"k":"家","r":"いえ","m":"Rumah"},{"k":"思います","r":"おもいます","m":"Memikirkan/(saya) pikir"}],"bunpou":[{"t":"S（ふつけい）んです","exp":"digunakan untuk menunjukkan atau menekankan perasaan pembicara.","pola":["Pola","Ｓ","（ふつうけい）","ん","です"],"ex":[{"jp":"Ａ：その 時計、すてきですね。","id":"Jam tangan itu sangat bagus."},{"jp":"Ｂ：ありがとうございます。母に もらったんです","id":"Terima kasih banyak. Saya menerimanya dari Ibu."},{"jp":"Ａ：どうしたんですか。","id":"Ada apa?"},{"jp":"Ｂ：少し 頭が いたいんです。","id":"Kepalaku sedikit sakit."},{"jp":"Ａ：かわいい シャツですね。","id":"Kemeja yang lucu, ya…"},{"jp":"Ｂ：これ、あねに もらいました。誕生日の プレゼントなんです。","id":"Saya mendapatkannya dari kakak perempuan saya. Itu adalah hadiah ulang tahun."}]},{"t":"A は B に C を あげます","exp":"Digunakan saat membicarakan kepada siapa Anda akan memberikan hadiah atau apa yang akan Anda berikan.","pola":["Pola","Ｎ１","（orang）","は／が","Ｎ２","（orang）","に","Ｎ３","を","あげます"],"ex":[{"jp":"マリーナさんは 秋川（あきかわ） さんに チョコレートを あげました。","id":"Marina memberikan cokelat kepada Ibu Akikawa."},{"jp":"きょねんの 母の 日に 母に 花（はな） を あげました。","id":"Saya memberikan bunga pada Hari Ibu tahun lalu."}]},{"t":"B は A に／から C を もらいます","exp":"Digunakan saat membicarakan seseorang yang telah menerima sesuatu atau apa yang mereka terima.","pola":["Pola","N１","(orang)","は／が","Ｎ２","（orang）","に","Ｎ３","を","もらいます"],"ex":[{"jp":"秋川さんは マリーナさんに チョコレートを もらいました。","id":"Ibu Akikawa menerima coklat dari marina."},{"jp":"山中さんは お子さんから ペンを もらいました。","id":"Mr. Yamanaka  menerima pena dari anaknya."}]},{"t":"V （ふつうけい）＋ N","exp":"Digunakan saat menjelaskan sesuatu secara rinci.","pola":["Pola","Ｖ（ふつけい）","Ｎ"],"ex":[{"jp":"けっこんの お（お） 祝（いわ） いに 料理（りょうり） の とき 使う（つかう） ものを あげます。","id":"saya memberikan barang yang bisa digunakan saat memasak untuk hadiah pernikahan."},{"jp":"Ａ：しゅっさんの お祝いに どんな ものを もらいましたか。","id":"Apa yang Anda terima sebagai hadiah saat Anda melahirkan bayi ?"},{"jp":"Ｂ：赤（あか） ちゃんが あそぶ ものを もらいました。","id":"Saya menerima sesuatu yang bisa dimainkan oleh bayi."}]},{"t":"S （ふつうけい） と 思います","exp":"Digunakan saat berbicara tentang pendapat atau tebakan Anda sendiri.","pola":["Pola","Ｓ","（ふつけい）","と","思います"],"ex":[{"jp":"秋（あき） 川（かわ） さんは 花（はな） が 好（す） きだと 思（おも） います。","id":"Saya pikir Ibu Akikawa suka bunga."},{"jp":"プレゼントは ワインが いいと 思います。","id":"Saya pikir anggur adalah hadiah yang bagus."},{"jp":"たなかさんは きっと きにいると 思います。","id":"Saya pikir Pak Tanaka pasti akan menyukainya."},{"jp":"たかはしさんは スポーツが とくいじゃないと 思います。","id":"Saya pikir pak Takahashi tidak pandai dalam olahraga."},{"jp":"Ａ：プレゼントは 何が いいと 思いますか。","id":"Menurut Anda, apa yang bagus untuk hadiah?"},{"jp":"Ｂ：花（はな） がいいと思います。","id":"Saya pikir bunga itu bagus."}]},{"t":"S （ふつうけい） と言っていました","exp":"Digunakan saat menyampaikan sesuatu yang dikatakan orang lain.","pola":["Pola","Ｓ","（ふつけい）","と","言っていました"],"ex":[{"jp":"秋川さんは お酒（さけ） が 好（す） きだと 言（い） っていました。","id":"Ibu Akikawa mengatakan bahwa dia suka alkohol."},{"jp":"プレゼントは とても きにいったと 言っていました。","id":"Dia mengatakan bahwa sangat menyukai hadiahnya ."},{"jp":"たかはしさんは あまり うんどうしないと 言っていました。","id":"Ibu Takahashi mengatakan bahwa dia jarang berolahraga."}]}],"kaiwa":[{"t":"すてきな ネクタイ","lines":[{"s":"A","x":"その ネクタイ、すてきですね。"},{"s":"B","x":"これ、誕生日に つまに もらったんです。"},{"s":"A","x":"そうですか。よく にあってますね。"},{"s":"B","x":"ありがとうございます。"}]},{"t":"プレゼントを あげます","lines":[{"s":"A","x":"ソンさんは、しゅっさんの お祝いに どんな ものを あげますか。"},{"s":"B","x":"あかちゃんが あそぶ ものが 多いです。たとえば、おもちゃとか にんぎょうです。"},{"s":"A","x":"そうですか。"}]},{"t":"おがわ先生の 結婚の お祝い","lines":[{"s":"A","x":"おがわ先生の 結婚の お祝い、どうしますか。"},{"s":"B","x":"へやに かざる ものが いいと 思います。"},{"s":"A","x":"へやに かざる ものですか。"},{"s":"B","x":"ええ、おがわ先生、かわいい ものが 好きだと 言ってました。"},{"s":"A","x":"いいですね。"}]},{"t":"ご結婚、おめでとうございます！","lines":[{"s":"A","x":"おがわ先生、ご結婚、おめでとうございます！"},{"s":"A","x":"これ、お祝いの プレゼントです。みんなからです。どうぞ。"},{"s":"B","x":"どうも ありがとうございます。あけても いいですか。"},{"s":"A","x":"はい、どうぞ。"},{"s":"B","x":"すてきな 写真たてですね。ありがとうございます。"}]}],"soal":["１．ただしい かたちを 書きましょう。どれですか。","子どもの 誕生日に どんな ものを あげますか。","①  （   ）","③ （   ）","②  （   ）","④ （   ）","２．たなかさんは 誕生日に ４人から 何を もらいましたか。","「おめでとう！」","① ― ③ は どのプレゼントの お祝いカードですか。"],"ck":{"a":[{"l":"1","n":"275_17_3_2(2)_tadashii[1]ü`[4].mp3","p":"sound/275_17_3_2(2)_tadashii[1]ü`[4].mp3","tr":"275","d":"1Am3A9tZla3O4mT0R5H_mFbn2t2CCMncj"},{"l":"2","n":"288_18_3_2(2-1)[1]_noda_san.mp3","p":"sound/288_18_3_2(2-1)[1]_noda_san.mp3","tr":"288","d":"1TFigS5SMAC-67g113ks2DhwiSw_rer_s"},{"l":"3","n":"289_18_3_2(2-1)[2]_yan_san.mp3","p":"sound/289_18_3_2(2-1)[2]_yan_san.mp3","tr":"289","d":"1ftyWPXCacqJsBD9LLtiXj6JeO1OfntXW"},{"l":"4","n":"290_18_3_2(2-1)[3]_satoo_san.mp3","p":"sound/290_18_3_2(2-1)[3]_satoo_san.mp3","tr":"290","d":"1kUgFWXhz0SUy83YOTdQWMXrVnBZWZ6rI"},{"l":"5","n":"291_18_3_2(2-1)[4]_kaara_san.mp3","p":"sound/291_18_3_2(2-1)[4]_kaara_san.mp3","tr":"291","d":"1QuOvjTRHk9LOdiFsJ5ywPn5VkbNByT92"}],"f":["1① ","1② ","1③ ","1④ ","2. のださん kasih apa","2. ヤンさん","2. さとうさん","2. カーラさん"],"t":"１．ただしい   かたちを   書きましょう。どれですか。\n\n子どもの   誕生日に   どんな   ものを あげますか。\n\n①   （    ）                 ③     （     ）\n②   （    ）                 ④     （     ）\n\n２．たなかさんは     誕生日に   ４人から    何を       もらいましたか。","d":"https://drive.google.com/drive/folders/1Wq9fsT7oHG8PfnaR8N0DlYfd2p5mDrBg"}},
{"no":18,"title":"新しいともだち","target":["Memperkenalkan diri sendiri serta menceritakan beberapa informasi pribadi lainnya seperti arti dari nama Anda","Menceritakan dengan sedikit terperinci mengenai diri sendiri seperti hobi, pengalaman pribadi dan hal lainnya","Mendeskripsikan pakaian dan penampilan fisik seseorang","Memberikan kesan pertama pada seseorang yang tidak dikenal"],"tips":"18. J-POP (Japanese Pop)","kotoba":[{"jp":"あいます 【あう1】","id":"bertemu"},{"jp":"あかちゃん","id":"bayi"},{"jp":"あき","id":"musim gugur"},{"jp":"あきひこ／あきひこさん","id":"Akihiko/Bapak Akihiko"},{"jp":"あたらしい（あたらしく）","id":"baru"},{"jp":"あなた","id":"kamu"},{"jp":"あに","id":"kakak laki-laki"},{"jp":"アパート","id":"apartemen"},{"jp":"あべ／あべさん","id":"Abe/Nona Abe"},{"jp":"あまり（～ない）","id":"(tidak) begitu/terlalu"},{"jp":"あめ","id":"hujan"},{"jp":"あります 【ある1】","id":"ada"},{"jp":"いい","id":"bagus/baik"},{"jp":"いえ","id":"rumah"},{"jp":"いきます 【いく1】","id":"pergi"},{"jp":"いしかわ／いしかわさん","id":"Ishikawa/Bapak Ishikawa"},{"jp":"いちばん","id":"nomor satu/yang paling .../terbaik"},{"jp":"いちばんめ","id":"yang nomor satu/yang pertama"},{"jp":"いちろう／いちろうさん","id":"Ichiroo/Bapak Ichiroo"},{"jp":"いつも","id":"selalu"},{"jp":"いま","id":"sekarang"},{"jp":"います 【いる2】","id":"ada (keberadaan)"},{"jp":"いままでに","id":"sampai saat ini"},{"jp":"いみ","id":"arti/makna"},{"jp":"いもうと","id":"adik perempuan saya"},{"jp":"インド","id":"India"},{"jp":"うえ","id":"lebih tua"},{"jp":"うまれます 【うまれる2】","id":"lahir/dilahirkan"},{"jp":"うみ","id":"laut"},{"jp":"え","id":"lukisan/gambar"},{"jp":"えいご","id":"bahasa Inggris"},{"jp":"ええ","id":"ya"},{"jp":"おおきい","id":"besar"},{"jp":"おおさか","id":"Osaka"},{"jp":"おかし（かし）","id":"kue-kue manis"},{"jp":"おくに（くに）","id":"negara <santun/formal>"},{"jp":"おしごと（しごと）","id":"pekerjaan <santun/formal>"},{"jp":"おとうと","id":"adik laki-laki saya"},{"jp":"おとこのこ","id":"anak laki-laki"},{"jp":"おば","id":"tante/bibi"},{"jp":"かいしゃ","id":"perusahaan"},{"jp":"かいしゃいん","id":"pegawai kantor"},{"jp":"かいてき（な）","id":"nyaman"},{"jp":"かいます 【かう1】","id":"membeli"},{"jp":"かいもの（します） （【する3】）","id":"berbelanja"},{"jp":"かざります 【かざる1】","id":"mendekorasi/menghias"},{"jp":"かぜ","id":"angin"},{"jp":"がつ","id":"bulan … (nama bulan)"},{"jp":"がっこう","id":"sekolah"},{"jp":"カナダ","id":"Kanada"},{"jp":"かわ","id":"sungai"},{"jp":"かわい／かわいさん","id":"Kawai/ Nona Kawai"},{"jp":"かんだ","id":"Kanda"},{"jp":"がんばります 【がんばる1】","id":"semangat"},{"jp":"き","id":"pohon"},{"jp":"ききます 【きく1】","id":"mendengarkan"},{"jp":"きょうだい","id":"kakak-kakak dan adik-adik (saudara kandung)"},{"jp":"クアラルンプール","id":"Kuala Lumpur"},{"jp":"くに","id":"negara"},{"jp":"ケーキ","id":"kue"},{"jp":"げんき（な）","id":"ceria/selalu bersemangat"},{"jp":"けんこう（な）","id":"sehat"},{"jp":"けんた／けんたさん","id":"Kenta/Bapak Kenta"},{"jp":"こ","id":"anak"},{"jp":"こたえ","id":"jawaban"},{"jp":"こと","id":"perihal"},{"jp":"ことし","id":"tahun ini"},{"jp":"こども","id":"anak"},{"jp":"さい","id":"umur/usia"},{"jp":"さいきん","id":"akhir-akhir ini"},{"jp":"さいたま","id":"Saitama"},{"jp":"さいとう／さいとうさん","id":"Saitoo/Nona Saitoo"},{"jp":"さっか","id":"penulis"},{"jp":"ざっし","id":"majalah"},{"jp":"さん／～さん","id":"Bapak .../Ibu .../Nyonya .../Tuan .../Nona ..."},{"jp":"じこしょうかい","id":"memperkenalkan diri"},{"jp":"しごと","id":"pekerjaan"},{"jp":"しずか（な）","id":"tenang"},{"jp":"しずか／しずかさん","id":"Bapak/Ibu/Nona Shizuka"},{"jp":"しぜん","id":"alam"},{"jp":"した","id":"lebih muda"},{"jp":"しつもん","id":"pertanyaan"},{"jp":"じどうしゃ","id":"mobil"},{"jp":"します 【する3】","id":"melakukan"},{"jp":"しゅくだい","id":"pekerjaan rumah (PR)"},{"jp":"しゅっしん","id":"kota/daerah asal seseorang"},{"jp":"しゅみ","id":"hobi"},{"jp":"しょうせつ","id":"novel"},{"jp":"しんぱい（します） （【する3】）","id":"mencemaskan"},{"jp":"スーパー","id":"supermarket"},{"jp":"すき（な）","id":"suka/favorit"},{"jp":"スキー","id":"ski"},{"jp":"スポーツ","id":"olahraga"},{"jp":"すみます 【すむ1】","id":"tinggal"},{"jp":"せんげつ","id":"bulan lalu"},{"jp":"せんしゅう","id":"minggu lalu"},{"jp":"そう","id":"begitu"},{"jp":"ソファ","id":"sofa"},{"jp":"たいき／たいきさん","id":"Taiki/Bapak Taiki"},{"jp":"たいせつ（な）","id":"penting"},{"jp":"たなか／たなかさん","id":"Tanaka/Bapak Tanaka"},{"jp":"たのしい","id":"gembira/menyenangkan"},{"jp":"ダンス","id":"dansa/tarian"},{"jp":"ちかく","id":"dekat"},{"jp":"ちゃん／～ちゃん","id":"<digunakan untuk memanggil teman perempuan, anak"},{"jp":"つぎ","id":"selanjutnya"},{"jp":"つよい","id":"kuat"},{"jp":"てつだいます 【てつだう1】","id":"membantu"},{"jp":"でも","id":"tetapi/tapi"},{"jp":"デリー","id":"Delhi"},{"jp":"てんき","id":"cuaca"},{"jp":"でんしじしょ","id":"kamus elektronik"},{"jp":"とき","id":"waktu/saat"},{"jp":"どくしょ","id":"membaca"},{"jp":"どこ","id":"(di) mana"},{"jp":"ところ","id":"tempat"},{"jp":"ともだち","id":"teman"},{"jp":"どろ","id":"lumpur"},{"jp":"どんな","id":"yang bagaimana"},{"jp":"なに／なん","id":"apa"},{"jp":"なまえ","id":"nama"},{"jp":"ならいます 【ならう1】","id":"belajar"},{"jp":"なります 【なる1】","id":"menjadi"},{"jp":"にがて（な）","id":"tidak suka/lemah terhadap…"},{"jp":"にん／～にん","id":"<kata penggolong untuk orang>"},{"jp":"のぞみ／のぞみちゃん","id":"Nozomi/Nona Nozomi"},{"jp":"のだ／のださん","id":"Noda/Bapak Noda"},{"jp":"パーティー","id":"pesta"},{"jp":"バウムクーヘン","id":"baumkuchen (sejenis kue lapis)"},{"jp":"はじめまして","id":"kenalkan/perkenalkan"},{"jp":"はたらきます 【はたらく1】","id":"bekerja"},{"jp":"はなし","id":"cerita"},{"jp":"はなします 【はなす1】","id":"berbicara"},{"jp":"バンガロール","id":"Bangalore"},{"jp":"ばんめ／～ばんめ","id":"nomor ke- (urutan)"},{"jp":"ひ","id":"hari"},{"jp":"ピーマン","id":"paprika"},{"jp":"ひと","id":"orang"},{"jp":"びょうき","id":"sakit"},{"jp":"ふたり","id":"dua orang"},{"jp":"へや","id":"kamar/ruangan"},{"jp":"べんきょう（します） （【する3】）","id":"belajar"},{"jp":"ホープ","id":"harapan"},{"jp":"ほか","id":"yang lain"},{"jp":"ほしい","id":"ingin"},{"jp":"ほん","id":"buku"},{"jp":"ほんや","id":"toko buku"},{"jp":"まあ","id":"saya kira begitu/baiklah"},{"jp":"まこと／まことさん","id":"Makoto/Bapak Makoto"},{"jp":"まじめ（な）","id":"serius/dapat diandalkan"},{"jp":"まち","id":"kota"},{"jp":"マンガ","id":"komik"},{"jp":"みせ","id":"toko"},{"jp":"みどり","id":"hijau"},{"jp":"みます 【みる2】","id":"melihat"},{"jp":"むすこ","id":"anak laki-laki saya"},{"jp":"むらかみはるき","id":"Haruki Murakami (seorang novelis)"},{"jp":"もの","id":"benda/barang"},{"jp":"やくそく","id":"janji"},{"jp":"やさい","id":"sayur"},{"jp":"やさしい","id":"baik/ramah"},{"jp":"やすみ","id":"libur/liburan"},{"jp":"やまだ／やまださん","id":"Yamada/Nona Yamada"},{"jp":"ゆうめい（な）","id":"terkenal"},{"jp":"よく","id":"sering"},{"jp":"よく","id":"benar/betul"},{"jp":"りょこう（します） （【する3】）","id":"melakukan perjalanan/bepergian"},{"jp":"レストラン","id":"restoran"},{"jp":"わすれます 【わすれる2】","id":"lupa/melupakan"},{"jp":"わたし","id":"saya"},{"jp":"ああ","id":"aa"},{"jp":"あし","id":"kaki"},{"jp":"あそこ","id":"(di) sana"},{"jp":"あそびます 【あそぶ1】","id":"bermain"},{"jp":"あたま","id":"kepala/otak"},{"jp":"あたまが いい","id":"pintar"},{"jp":"あね","id":"kakak perempuan"},{"jp":"あの","id":"Itu"},{"jp":"あまい","id":"manis"},{"jp":"ありがとう","id":"terima kasih"},{"jp":"いっしょに","id":"bersama"},{"jp":"いぬ","id":"anjing"},{"jp":"いもうとさん","id":"adik perempuan orang lain"},{"jp":"うた","id":"lagu"},{"jp":"うたいます 【うたう1】","id":"bernyanyi"},{"jp":"うち","id":"rumah"},{"jp":"うれしい","id":"senang/bahagia"},{"jp":"え／えっ","id":"Eh?!/Apa?! <menunjukkan sedikit keterkejutan>"},{"jp":"おいしい","id":"enak"},{"jp":"おくさん","id":"istri"},{"jp":"おくります 【おくる1】","id":"mengirim"},{"jp":"おこさん","id":"anak (untuk menyebut anak orang lain)"},{"jp":"おとうさん","id":"ayah"},{"jp":"おとうとさん","id":"adik laki-laki orang lain"},{"jp":"おとこのひと","id":"pria"},{"jp":"おなじ","id":"sama"},{"jp":"おにいさん","id":"kakak laki-laki"},{"jp":"おねえさん","id":"kakak perempuan"},{"jp":"おまごさん","id":"cucu orang lain"},{"jp":"おもいます 【おもう1】","id":"(saya) pikir"},{"jp":"おもしろい","id":"menarik"},{"jp":"およぎます 【およぐ1】","id":"berenang"},{"jp":"おんなのひと","id":"wanita"},{"jp":"がくせい","id":"siswa/pelajar"},{"jp":"かけます（めがねを） 【かける2】","id":"memakai (kacamata)"},{"jp":"かぞく","id":"keluarga"},{"jp":"かぶります 【かぶる1】","id":"memakai"},{"jp":"かみ","id":"rambut"},{"jp":"かります 【かりる2】","id":"meminjam"},{"jp":"カレー","id":"kari/kare"},{"jp":"かわいい","id":"cantik/lucu"},{"jp":"かんこく","id":"Korea Selatan"},{"jp":"かんたん（な）","id":"mudah"},{"jp":"きびしい（きびしく）","id":"dengan tegas"},{"jp":"きます 【きる2】","id":"memakai"},{"jp":"きます 【くる3】","id":"datang"},{"jp":"きょう","id":"hari ini"},{"jp":"きります 【きる1】","id":"memotong"},{"jp":"きれい（な）","id":"cantik"},{"jp":"くつ","id":"sepatu"},{"jp":"けんめい","id":"subjek surel/subjek email"},{"jp":"コート","id":"mantel/jas panjang"},{"jp":"ごしゅじん","id":"suami (orang lain)"},{"jp":"こどもたち","id":"anak-anak"},{"jp":"このあいだ","id":"beberapa waktu/hari yang lalu"},{"jp":"こんしゅう","id":"minggu ini"},{"jp":"こんにちは","id":"halo"},{"jp":"さとう／さとうさん","id":"Satoo/Nona Satoo"},{"jp":"ジェイポップ／Jポップ","id":"musik pop Jepang"},{"jp":"しゃしん","id":"foto"},{"jp":"じょうず（な）","id":"mahir/pandai/pintar"},{"jp":"しょくじ","id":"makan"},{"jp":"しります 【しる2】","id":"mengetahui/mengenal"},{"jp":"スーツ","id":"setelan"},{"jp":"スカート","id":"rok"},{"jp":"すこし","id":"sedikit"},{"jp":"すずき／すずきさん","id":"Suzuki/Nona Suzuki"},{"jp":"すわります 【すわる1】","id":"duduk"},{"jp":"せ","id":"tinggi badan"},{"jp":"セーター","id":"baju hangat"},{"jp":"せんせい","id":"guru/pengajar"},{"jp":"そして","id":"dan"},{"jp":"その","id":"itu"},{"jp":"そんな","id":"seperti itu"},{"jp":"たかい","id":"tinggi"},{"jp":"たち／～たち","id":"dan lain-lain <akhiran penanda jamak>"},{"jp":"たちます 【たつ1】","id":"berdiri"},{"jp":"たべます 【たべる2】","id":"makan"},{"jp":"ちがいます 【ちがう1】","id":"berbeda"},{"jp":"ちち","id":"ayah"},{"jp":"ちょっと","id":"sedikit"},{"jp":"できます（ともだちが） 【できる2】","id":"mempunyai teman"},{"jp":"どう","id":"bagaimana"},{"jp":"ときどき","id":"kadang-kadang"},{"jp":"とくい（な）","id":"mahir"},{"jp":"とくに","id":"khususnya/terutama"},{"jp":"とても／とっても","id":"sangat"},{"jp":"どの","id":"... yang mana <dari antara lebih dari tiga>"},{"jp":"どようび","id":"hari Sabtu"},{"jp":"とります（しゃしんを） 【とる1】","id":"mengambil (foto)/memotret"},{"jp":"ながい（ながく）","id":"panjang"},{"jp":"なかむら／なかむらさん","id":"Nakamura/Bapak Nakamura"},{"jp":"なきます 【なく1】","id":"menangis"},{"jp":"にます 【にる2】","id":"mirip"},{"jp":"ネクタイ","id":"dasi"},{"jp":"ネックレス","id":"kalung"},{"jp":"のみます 【のむ1】","id":"minum"},{"jp":"はきます 【はく1】","id":"memakai (rok/sepatu/kaus kaki/celana)"},{"jp":"はじめて","id":"untuk pertama kalinya"},{"jp":"はな","id":"bunga"},{"jp":"はな","id":"hidung"},{"jp":"はは","id":"ibu"},{"jp":"ひくい","id":"rendah"},{"jp":"ひとり","id":"satu orang"},{"jp":"ぼうし","id":"topi"},{"jp":"ほら","id":"lihatlah"},{"jp":"まえ","id":"sebelum"},{"jp":"まご","id":"cucu"},{"jp":"また","id":"lagi/juga"},{"jp":"みじかい（みじかく）","id":"pendek"},{"jp":"むすこさん","id":"anak laki-laki orang lain"},{"jp":"め","id":"mata"},{"jp":"メール","id":"surat elektronik (e-mail)"},{"jp":"めがね","id":"kacamata"},{"jp":"もちます 【もつ1】","id":"membawa/mempunyai"},{"jp":"もらいます 【もらう1】","id":"menerima"},{"jp":"やすい","id":"murah"},{"jp":"りょうり","id":"masakan"},{"jp":"りょこうがいしゃ","id":"agen perjalanan"},{"jp":"わらいます 【わらう1】","id":"tertawa"}],"kanji":[{"k":"自己紹介","r":"じこしょうかい","m":"Memperkenalkan diri"},{"k":"名前","r":"なまえ","m":"Nama"},{"k":"意味","r":"","m":"Arti"},{"k":"本屋","r":"ほんや","m":"Toko Buku"},{"k":"近く","r":"ちかく","m":"Dekat"},{"k":"住みます","r":"すみます","m":"Tinggal/bermukim"},{"k":"働きます","r":"はたらきます","m":"Bekerja"},{"k":"～番目（1 番目）","r":"～ばんめ（いちばんめ）","m":"Nomor ke ～"},{"k":"兄","r":"あに","m":"Kakak laki-laki"},{"k":"お兄さん","r":"おにいさん","m":"Kakak laki-laki (org lain)"},{"k":"姉","r":"あね","m":"Kakak perempuan"},{"k":"お姉さん","r":"おねえさん","m":"Kakak perempuan (org lain)"},{"k":"弟","r":"おとうと","m":"Adik laki-laki"},{"k":"妹","r":"いもうと","m":"Adik perempuan"},{"k":"家族","r":"かぞく","m":"Keluarga"},{"k":"長い","r":"ながい","m":"Panjang"},{"k":"短い","r":"みじかい","m":"Pendek"},{"k":"低い","r":"ひくい","m":"Rendah"},{"k":"上手","r":"じょうず","m":"Mahir/pandai/pintar"},{"k":"歌","r":"うた","m":"Lagu"},{"k":"歌います","r":"うたいます","m":"Bernyanyi"}],"bunpou":[{"t":"N と いう 意味","exp":"Digunakan saat menjelaskan makna nama dan tempat.","pola":["Pola","N","という","いみ"],"ex":[{"jp":"ゆうこは やさしい 子 と いう 意味（い） み です。","id":"Yuko berarti anak yang baik hati."},{"jp":"バウムクーヘンは 木（き） の ケーキと いう 意味（い） み です。","id":"Baumkuchen berarti \"kue pohon.\""},{"jp":"じろう は ２番目（ばんめ） の 男（おとこ） の子（こ） という 意味（い） み です。","id":"Jiroo berarti anak laki-laki ke 2."}]},{"t":"N1 という N2","exp":"Digunakan saat membicarakan nama sesuatu yang mungkin tidak familiar bagi pendengar, seperti nama-nama kota atau perusahaan, dll.","pola":["Pola","N１","という","N2"],"ex":[{"jp":"たなかさんは JF フーズと いう 会社（かいしゃ） で 働（はたら） いています。","id":"Tanaka-san bekerja di sebuah perusahaan bernama JF Foods."},{"jp":"わたしは かんだと いう 町（まち） に 住（す） んでいます。","id":"Saya tinggal di sebuah kota bernama Kanda."},{"jp":"A) ：シンさん、しゅっしんは どこですか。","id":"Shin-san, dari mana asalmu? B) ：インドです。インドの バンガロールと いう ところです。 Saya berasal dari India. Saya berasal dari sebuah kota bernama Bangalore di India."}]},{"t":"S （ふつうけい）＋ N","exp":"Digunakan saat menambahkan penjelasan.","pola":["Pola","S （ふつうけい）","N"],"ex":[{"jp":"さいきん 読（よ） んだ 本（ほん） は、村上（むらかみ） 春樹（はるき） と いう さっかの しょうせつです。","id":"Buku yang baru-baru ini saya baca adalah novel karya seorang penulis bernama Haruki Murakami."},{"jp":"私（わたし） が 今（いま） ほしい ものは、でんしじしょです。","id":"Yang saya inginkan saat ini adalah kamus elektronik."},{"jp":"子（こ） どもの とき にがてだった 野菜（やさい） は、ピーマンです。","id":"Makanan yang saya benci saat masih kecil adalah paprika hijau."},{"jp":"今（いま） キムさんが 住（す） んでいる 国（くに） は カナダです。","id":"Negara tempat Kim-san tinggal saat ini adalah Kanada."},{"jp":"A)：今（いま） までに 行（い） ったことが ある国（くに） は、どこですか。","id":"Negara mana saja yang pernah Anda kunjungi sejauh ini? B)：オーストラリアと かんこくです。 Australia dan Korea Selatan"}]},{"t":"N1（人）は N2 が イ／ナA です","exp":"Digunakan saat membicarakan penampilan (ciri-ciri, karakteristik, dll) seseorang.","pola":["Pola","N１（人）","は","N2","が","イ／ナA です","N2","が","イ／ナA です","N1（人）"],"ex":[{"jp":"なかむらさんの お兄（にい） さんは せが 高（たか） いです。","id":"Kakak laki-laki Nakamura-san tinggi."},{"jp":"A)：すずきさんの 友（とも） だちは どの 人ですか。","id":"Teman Suzuki-san orang nya yang mana orang nya ? B)：あの かみが 短い"},{"jp":"みじかい 女（おんな） の人です。","id":"Perempuan yang rambutnya Panjang itu."},{"jp":"目（め） が 大（おお） きい 男（おとこ） の子（こ） は、 ホセさんの むすこさんです。","id":"Anak laki-laki yang matanya besar adalah anak Hose-San"}]},{"t":"V ～て います ― Ｖ ～ている ＋ Ｎ","exp":"Digunakan saat menggambarkan seseorang dengan menyebutkan tindakan orang tersebut, benda yang dikenakan oleh orang tersebut, dan sebagainya.","pola":["Pola","V ～て","います","V ～て","いる","N（人）"],"ex":[{"jp":"ホセさんの むすこさんは ケーキを 食（た） べています。","id":"Anak Hose-san sedang makan kue."},{"jp":"A)：ドアの ちかくに たってる 人は だれですか。","id":"Siapa orang yang berdiri di dekat pintu? B)：あの、先生"},{"jp":"せんせい と 話（はな） してる 人ですか。あれは くのさん です。","id":"Hmm, apakah orang yang sedang berbicara dengan guru? Itu adalah Kuno-san."},{"jp":"シンさんの お姉（ねえ） さんは 赤（あか） い サリーを 着（き） ている 人です。","id":"Kakak perempuan Shin-san adalah orang yang mengenakan sari merah."},{"jp":"A)：ジョイさんの ごしゅじんは どの 人ですか。","id":"Suami Joy-san orang nya yang mana ? B)：あの めがねを かけてる 人です。 Orang ayng sedang memakai kacamata itu."}]},{"t":"イ／ナ Ａ ～そうです ― イ／ナ Ａ ～そうな ＋ Ｎ","exp":"Digunakan saat menunjukan dugaan atau kesan seseorang terhadap suatu hal berdasarkan penampilan luarnya.","pola":["Pola","イA ― い","ナA ― な","そうです","イA ― い","ナA ― な","そうな","N（人）"],"ex":[{"jp":"あそこで  あそんでいる 子（こ） どもたち は  楽（たの） しそうです。","id":"Anak-anak yang sedang bermain disana kelihatannya senang."},{"jp":"A)：この 男の人 は どなたですか。","id":"Siapa laki-laki ini ? B)：私"},{"jp":"わたし の 兄（あに） です。","id":"Kakak laki-laki saya. A)：お兄"},{"jp":"にい さん、まじめそうな 人ひとですね。","id":"Kakak kamu orang yang kelihatannya tekun ya."},{"jp":"あべさんの 妹さんは 頭（あたま） が よさそうです。","id":"Adik perempuan Abe-san kelihatannya pintar."},{"jp":"すずきさんは 誕生（たんじょう） 日（び） パーティーのとき、プレゼントを たくさん もらって、 うれしそうでした。","id":"Suzuki-san kelihatannya senang, karena menerima banyak hadiah saat pesta ulang tahun."}]},{"t":"イA ～く／ナA ～に＋V ― イ／ナA ～そうに＋V","exp":"Digunakan saat menjelaskan bagaimana suatu tindakan dilakukan, atau apa hasil dari tindakan tersebut.","pola":["Pola","イA ― い ⇒ く","ナA ― な ⇒ に","V","イA ― い","ナA ― な","そうに","V"],"ex":[{"jp":"きのうの パーティーで 新（あたら） しい 友（とも） だちと 楽（たの） しく 話（はな） しました。","id":"Saya senang berbincang dengan teman baru di pesta kemarin."},{"jp":"子どもたちは 楽しそうに 歌（うた） を 歌（うた） っています。","id":"Anak-anak sedang bernyanyi dengan terlihat senang."},{"jp":"パーティーの へやに 花（はな） を きれいに かざりました。","id":"Saya menghias bunga dengan indah di ruang pesta."},{"jp":"字（じ） を 大（おお） きく 書（か） きます。","id":"Saya akan menulis huruf dengan besar"}]}],"kaiwa":[{"t":"シェアハウス あきこ","lines":[{"s":"ジェームズ","x":"すみません。シェアハウスあきこは・・・どこですか。"},{"s":"かとう","x":"ああ、わたしの 家の となりです。いっしょに 行きましょう。"},{"s":"あきこ","x":"あ、かとうさん。"},{"s":"ジェームズ","x":"はじめまして。ジェームズです。"},{"s":"あきこ","x":"ああ、ジェームズさんですね。どうぞ、どうぞ。 あ、かとうさんも あがって ください。"},{"s":"あきこ","x":"もり あきこです。あきこは あかるい子と いう 意味です。"},{"s":"あきこ","x":"私は JF フーズと いう 会社で はたらいています。 会社は さいたまと いう 町に あります。"},{"s":"あきこ","x":"よろしく お願いします。"},{"s":"ジェームズ","x":"はじめまして。ジェームズ・タンです。 日本の アニメと マンガが 好きです。"},{"s":"ジェームズ","x":"よく 読む マンガは「ツーピース」です。 いつか マンガの ほんやくを したいです。"},{"s":"ジェームズ","x":"どうぞ よろしく お願いします。"},{"s":"あきこ","x":"ジェームズさん、ご家族は？"},{"s":"ジェームズ","x":"５人家族です。"},{"s":"あきこ","x":"そうですか。"},{"s":"ロイ","x":"はじめまして。ロイです。よろしく お願いします。"},{"s":"ジェームズ","x":"はじめまして。ジェームズです。よろしく お願いします。"},{"s":"ロイ","x":"あ、これ、私は じゅうどうを しています。今日は じゅうどうの クラ スでした。ジェームズ :ああ。"}]},{"t":"ホームパーティー","lines":[{"s":"ロイ","x":"人が たくさんですね。あきこさんの 友だちは どの 人ですか。"},{"s":"あきこ","x":"白い シャツを 着ている 人です。"},{"s":"ロイ","x":"めがねを かけてる 人ですか。"},{"s":"あきこ","x":"いいえ。かみが 長い 男の人です。"},{"s":"ロイ","x":"あの かたですか。"},{"s":"あきこ","x":"はい。あとで しょうかいしますね。"},{"s":"あきこ","x":"だいじょうぶ？"},{"s":"あきこ","x":"この 女の人は だれですか。"},{"s":"ジェームズ","x":"私の 姉です。"},{"s":"あきこ","x":"お姉さん、やさしそうな 人ですね。"},{"s":"ジェームズ","x":"はい。姉は やさしいです。よく、いっしょに 買い物に 行きます。"},{"s":"あきこ","x":"へえ、買い物、好きですか。"},{"s":"ジェームズ","x":"はい。"},{"s":"あきこ","x":"じゃ、こんどの 日よう日 みんなで 行きませんか。"},{"s":"ジェームズ","x":"はい。"}]}],"soal":["１．① 何について 話していますか。","a 学校        b 会社","c しゅっしん（町）  d 住んでいるところ","② 何という 名前ですか。","２．聞いて えらびましょう。","① どの 人ですか。","「あべさんの 新しい 友だち」","２つの メールを 読んで こたえましょう。"],"ck":{"a":[{"l":"1","n":"010_1_2_3[1]_tanaka_san.mp3","p":"sound/010_1_2_3[1]_tanaka_san.mp3","tr":"010","d":"1xGILfMWp_IYwwOOuACLkmCzlr1-V4Sdg"},{"l":"2","n":"011_1_2_3[2]_kaara_san.mp3","p":"sound/011_1_2_3[2]_kaara_san.mp3","tr":"011","d":"1-vhV8MZCyI71AoQA-qvAflx3JRu9ONe-"},{"l":"3","n":"012_1_2_3[3]_noda_san.mp3","p":"sound/012_1_2_3[3]_noda_san.mp3","tr":"012","d":"1evpOIHmKMQ_4NOvbXC_RxsOXUaDYVv3T"},{"l":"4","n":"013_1_2_3[4]_shin_san.mp3","p":"sound/013_1_2_3[4]_shin_san.mp3","tr":"013","d":"1FiUcrTZi7DHIwCGY6mZXhFn_FS3MpBcm"},{"l":"5","n":"030_2_2_2(1)[1].mp3","p":"sound/030_2_2_2(1)[1].mp3","tr":"030","d":"1ZRa_eR1OcFnBXqvxvqlb2QSPXrAGjBjB"},{"l":"6","n":"031_2_2_2(1)[2].mp3","p":"sound/031_2_2_2(1)[2].mp3","tr":"031","d":"10YBbS70Kj2TzJKf-LV6Sgg2eCvwV-ap6"},{"l":"7","n":"032_2_2_2(1)[3].mp3","p":"sound/032_2_2_2(1)[3].mp3","tr":"032","d":"1e6ugfPjRFddUEBV0stRsQmL_aA9Qqhow"},{"l":"8","n":"033_2_2_2(1)[4].mp3","p":"sound/033_2_2_2(1)[4].mp3","tr":"033","d":"1vIif951YnSgnXt9iBpszv_-2dS_Jm54o"}],"f":["1. たなかさん: ① topik a–d + ② namanya","1. カーラさん: topik + nama","1. のださん: topik + nama","1. しんさん: topik + nama","2. Audio 1: orang yang mana","2. Audio 2","2. Audio 3","2. Audio 4"],"t":"１．①   何について      話していますか。\n\na   学校          b 会社\nc しゅっしん（町）      d 住んでいるところ\n\n②    何という   名前ですか。\n\n２．聞いて      えらびましょう。\n\n①   どの    人ですか。","d":"https://drive.google.com/drive/folders/1KLnCVhtrMVwas5XOkhFya3q7sFsfs3uQ"}},
{"no":19,"title":"店でたべる","target":["Menyebutkan jumlah orang dan tempat duduk yang diinginkan saat masuk ke dalam restoran","Membaca menu dalam bahasa Jepang yang tertulis secara vertikal","Merekomendasikan makanan yang ada di restoran","Mengatakan dalam bentuk sederhana mengenai makanan atau minuman yang tidak dapat Anda konsumsi beserta alasannya","Memesan makanan dan menyebutkan jumlahnya","Memberitahukan teman tentang urutan yang tepat mengenai cara makan","Memberitahukan tentang cara makan makanan tertentu","Menjelaskan cara makan makanan yang berasal dari negara sendiri sambil melihat catatan"],"tips":"19. Teishoku (Menu Paket)","kotoba":[{"jp":"アイスティー","id":"es teh"},{"jp":"あげます 【あげる2】","id":"mengangkat"},{"jp":"あたたかい","id":"hangat"},{"jp":"あたり","id":"sekitar/di lingkungan sekitar"},{"jp":"あと","id":"setelah"},{"jp":"アレルギー","id":"alergi"},{"jp":"いいます 【いう1】","id":"berkata"},{"jp":"うんてん（します） （【する3】）","id":"menyetir"},{"jp":"うんどう（します） （【する3】）","id":"berolahraga"},{"jp":"えび","id":"udang"},{"jp":"エビフライ","id":"udang goreng"},{"jp":"おおい","id":"banyak"},{"jp":"おきゃくさん","id":"pelanggan"},{"jp":"おさけ（さけ）","id":"minuman sake"},{"jp":"おすし（すし）","id":"sushi"},{"jp":"おすすめ","id":"rekomendasi"},{"jp":"おなか","id":"perut"},{"jp":"おねがいします","id":"tolong"},{"jp":"かい","id":"kerang"},{"jp":"かき","id":"tiram"},{"jp":"かに","id":"kepiting"},{"jp":"からだ","id":"tubuh/kesehatan"},{"jp":"きせつ","id":"musim"},{"jp":"きのう","id":"kemarin"},{"jp":"きゃく","id":"pelanggan/tamu"},{"jp":"ぎゅうにく","id":"daging sapi"},{"jp":"くだもの","id":"buah-buahan"},{"jp":"グラム／～グラム","id":"… gram"},{"jp":"くるま","id":"mobil"},{"jp":"こうちゃ","id":"teh hitam (English tea)"},{"jp":"コーヒー","id":"kopi"},{"jp":"コーラ","id":"cocacola"},{"jp":"コーンスープ","id":"sup jagung"},{"jp":"ここ","id":"sini"},{"jp":"ごちゅうもん（ちゅうもん）","id":"pesanan (di restoran) <santun>"},{"jp":"この","id":"_ini"},{"jp":"これ","id":"ini"},{"jp":"これから","id":"setelah ini/dari sekarang"},{"jp":"さかな","id":"ikan"},{"jp":"さしみ","id":"sashimi (makanan ikan mentah)"},{"jp":"さっき","id":"baru saja"},{"jp":"さむい","id":"dingin"},{"jp":"サラダ","id":"salad"},{"jp":"シーフード","id":"makanan laut/boga bahari"},{"jp":"シーフードサラダ","id":"selada boga bahari"},{"jp":"ジム","id":"ruang olahraga (gym)"},{"jp":"じゃあ","id":"kalau begitu …"},{"jp":"ジュース","id":"jus"},{"jp":"スープ","id":"sup"},{"jp":"すききらい","id":"suka dan tidak suka"},{"jp":"すきます 【すく1】","id":"kosong (lapar)"},{"jp":"ステーキ","id":"steak"},{"jp":"すみません","id":"maaf/permisi"},{"jp":"ソース","id":"saus"},{"jp":"だいじょうぶ（な）","id":"oke/tidak apa-apa"},{"jp":"たべもの","id":"makanan"},{"jp":"たまご","id":"telur"},{"jp":"だめ（な）","id":"tidak bisa/tidak mungkin"},{"jp":"ちいさい","id":"kecil"},{"jp":"チキン","id":"daging ayam"},{"jp":"ちほう","id":"daerah"},{"jp":"ちゅうもん（します） （【する3】）","id":"memesan (di restoran)"},{"jp":"つかれます 【つかれる2】","id":"lelah"},{"jp":"つめたい","id":"dingin (untuk benda)"},{"jp":"て","id":"tangan"},{"jp":"テリヤキチキン","id":"teriyaki chicken (masakan ayam teriyaki)"},{"jp":"テリヤキビーフ","id":"teriyaki beef (masakan daging teriyaki)"},{"jp":"てんぷら","id":"tempura"},{"jp":"とうふ","id":"tahu (makanan)"},{"jp":"とりにく","id":"daging ayam"},{"jp":"なにか","id":"sesuatu"},{"jp":"なにも","id":"tidak …. pun"},{"jp":"なま","id":"mentah"},{"jp":"なまやさい","id":"sayuran segar"},{"jp":"にく","id":"daging"},{"jp":"にくりょうり","id":"masakan dengan bahan dasar daging"},{"jp":"にんき","id":"popularitas"},{"jp":"のみもの","id":"minuman"},{"jp":"はい","id":"ya"},{"jp":"ビーフ","id":"daging sapi"},{"jp":"ビーフステーキ","id":"daging sapi bakar (steak daging sapi)"},{"jp":"ひとつ","id":"satu <untuk benda>"},{"jp":"ひるごはん","id":"makan siang"},{"jp":"ふたつ","id":"dua <untuk benda>"},{"jp":"ぶたにく","id":"daging babi"},{"jp":"フライ","id":"goreng"},{"jp":"フルーツ","id":"buah"},{"jp":"へえ","id":"Benar ya? /Oh ya?"},{"jp":"ベジタリアン","id":"vegetarian"},{"jp":"ポーク","id":"daging babi"},{"jp":"ほん／ぼん／ぽん","id":"<kata penggolong untuk benda lonjong>"},{"jp":"まいあさ","id":"setiap pagi"},{"jp":"まいにち","id":"setiap hari"},{"jp":"みっつ","id":"tiga <untuk benda>"},{"jp":"めずらしい","id":"langka"},{"jp":"メニュー","id":"menu"},{"jp":"ようしょく","id":"makanan ala barat"},{"jp":"よかったら","id":"Jika (Anda) berminat/ingin"},{"jp":"りょう","id":"jumlah"},{"jp":"ローストチキン","id":"ayam panggang"},{"jp":"ワイン","id":"minuman anggur"},{"jp":"わしょく","id":"makanan Jepang"},{"jp":"あさごはん","id":"sarapan"},{"jp":"あじ","id":"rasa"},{"jp":"あせ","id":"keringat"},{"jp":"あつい","id":"panas"},{"jp":"あの／あのう","id":"maaf/hmm.."},{"jp":"アメリカ","id":"Amerika/A.S"},{"jp":"アメリカじん","id":"orang Amerika"},{"jp":"いけん","id":"pendapat"},{"jp":"いただきます","id":"<ungkapan yang diucapkan sebelum makan;"},{"jp":"bentuk formal dari もらいます> いつ","id":"kapan"},{"jp":"いっぱい","id":"penuh"},{"jp":"いれます 【いれる2】","id":"memasukkan"},{"jp":"いろいろ（な）","id":"macam-macam"},{"jp":"インターネット","id":"internet"},{"jp":"うん ya/oke/hm <ungkapan informal untuk はい atau","id":"ketika memastikan sesuatu kepada diri sendiri>"},{"jp":"オーブントースター","id":"oven pemanggang roti"},{"jp":"おしえます 【おしえる2】","id":"memberi tahu"},{"jp":"おちゃ（ちゃ）","id":"teh/teh Jepang"},{"jp":"おっと","id":"suami"},{"jp":"おと","id":"bunyi"},{"jp":"おとを たてます","id":"bersuara ketika makan"},{"jp":"オムレツ","id":"omelet"},{"jp":"かえります 【かえる1】","id":"pulang/kembali"},{"jp":"かけます（しょうゆを） 【かける2】","id":"menuangkan (shoyuu/saus) pada ..."},{"jp":"かた（たべかた）","id":"cara… (cara makan)"},{"jp":"かならず","id":"pasti/selalu/tanpa pengecualian"},{"jp":"かにサラダ","id":"selada kepiting"},{"jp":"かゆい","id":"gatal"},{"jp":"からい","id":"pedas"},{"jp":"かわきます 【かわく1】","id":"kering (haus)"},{"jp":"かんぱい（します） （【する3】）","id":"bersulang"},{"jp":"きめます 【きめる2】","id":"memutuskan"},{"jp":"クイズ","id":"kuis"},{"jp":"くの／くのさん","id":"Kuno/Bapak Kuno"},{"jp":"けつあつ","id":"tekanan darah"},{"jp":"こおり","id":"es batu"},{"jp":"こくさい～","id":"internasional"},{"jp":"こくさいけっこん（します） （【する","id":"pernikahan internasional/antarbangsa"},{"jp":"こしょう","id":"merica"},{"jp":"ごはん","id":"nasi"},{"jp":"さとう","id":"gula"},{"jp":"ざんねん（な）","id":"sayang sekali"},{"jp":"しお","id":"garam"},{"jp":"しょうゆ","id":"kecap asin"},{"jp":"しょっぱい","id":"asin"},{"jp":"じん／～じん","id":"orang …"},{"jp":"すごい（すごく）","id":"sangat…/begitu…"},{"jp":"すっぱい","id":"asam"},{"jp":"ぜんぶ","id":"semua"},{"jp":"そのまま","id":"begitu saja/apa adanya"},{"jp":"そば","id":"mi soba"},{"jp":"それから","id":"lalu"},{"jp":"だいすき（な）","id":"sangat suka"},{"jp":"たくさん","id":"banyak"},{"jp":"たてます（おとを） 【たてる2】","id":"bersuara"},{"jp":"たとえば","id":"sebagai contoh"},{"jp":"チーズ","id":"keju"},{"jp":"ちゃわん","id":"mangkuk nasi"},{"jp":"ちゅう／～ちゅう","id":"sedang …"},{"jp":"ちゅうごく","id":"Tiongkok"},{"jp":"ちゅうごくじん","id":"orang Tionghoa"},{"jp":"つかいます 【つかう1】","id":"menggunakan/memakai"},{"jp":"つくります 【つくる1】","id":"membuat"},{"jp":"つけます（たれを） 【つける2】","id":"mencelup pada (saus)"},{"jp":"つま","id":"istri (saya)"},{"jp":"デザート","id":"makanan penutup/pencuci mulut"},{"jp":"でます 【でる2】","id":"keluar"},{"jp":"とうがらし","id":"cabe/bubuk cabe"},{"jp":"どうぞ","id":"silakan"},{"jp":"とうふステーキ","id":"steak tahu"},{"jp":"どうやって","id":"bagaimana caranya"},{"jp":"とります 【とる1】","id":"mengambil"},{"jp":"なまたまご","id":"telur mentah"},{"jp":"にほん／にっぽん","id":"Jepang"},{"jp":"にほんじん","id":"orang Jepang"},{"jp":"ぬります 【ぬる1】","id":"mengoleskan"},{"jp":"のこします 【のこす1】","id":"menyisakan"},{"jp":"のせます 【のせる2】","id":"menambahkan/menaruh (di atas makanan)"},{"jp":"のど","id":"tenggorokan"},{"jp":"はいります（さとうが） 【はいる1】","id":"mengandung (gula)"},{"jp":"はじめます 【はじめる2】","id":"mulai"},{"jp":"パスタ","id":"pasta"},{"jp":"バター","id":"mentega"},{"jp":"ははは","id":"hahaha (suara tawa)"},{"jp":"パリ","id":"Paris"},{"jp":"パン","id":"roti"},{"jp":"ビール","id":"bir"},{"jp":"ピザ","id":"pizza"},{"jp":"ひだりて","id":"tangan kiri"},{"jp":"フランス","id":"Prancis"},{"jp":"まず","id":"pertama-tama/pertama"},{"jp":"まだ","id":"belum"},{"jp":"まちます 【まつ1】","id":"menunggu"},{"jp":"マナー","id":"sopan santun/tata krama"},{"jp":"マヨトースト","id":"roti bakar mayones"},{"jp":"マヨネーズ（マヨ）","id":"mayones"},{"jp":"マヨラー","id":"pencinta mayones"},{"jp":"みぎ","id":"kanan"},{"jp":"みぎて","id":"tangan kanan"},{"jp":"みそしる","id":"sup miso"},{"jp":"みなさん","id":"hadirin/semuanya"},{"jp":"ミルク","id":"susu"},{"jp":"みんな","id":"semua/semuanya"},{"jp":"メッセージ","id":"pesan"},{"jp":"もう","id":"sudah"},{"jp":"もっと","id":"lebih"},{"jp":"やきます 【やく1】","id":"membakar"},{"jp":"りゅうがく（します） （【する3】）","id":"bersekolah di luar negeri"},{"jp":"レモン","id":"lemon"},{"jp":"わかります 【わかる1】","id":"mengerti/paham"}],"kanji":[{"k":"客","r":"きゃく","m":"Pelanggan/Tamu"},{"k":"注文","r":"ちゅうもん","m":"Memesan"},{"k":"洋食","r":"ようしょく","m":"Makanan ala barat"},{"k":"和食","r":"わしょく","m":"Makanan Jepang"},{"k":"牛肉","r":"ぎゅうにく","m":"Susu sapi"},{"k":"地方","r":"ちほう","m":"Daerah"},{"k":"有名","r":"ゆうめい","m":"Terkenal"},{"k":"生","r":"なま","m":"Mentah"},{"k":"冷たい","r":"つめたい","m":"Dingin (untuk benda)"},{"k":"ご飯","r":"ごはん","m":"Nasi"},{"k":"塩","r":"しお","m":"Garam"},{"k":"全部","r":"ぜんぶ","m":"Semua"},{"k":"～方","r":"～かた","m":"Cara ～"},{"k":"食べ方","r":"たべかた","m":"Cara makan"},{"k":"熱い","r":"あつい","m":"Panas"},{"k":"苦手","r":"にがて","m":"Tidak suka"},{"k":"入れます","r":"いれます","m":"Memasukan"}],"bunpou":[{"t":"S１ （ふつうけい）ので、 S2","exp":"Digunakan saat menjelaskan alasan sesuatu.","pola":["Pola","S１（ふつけい）","ので","S2"],"ex":[{"jp":"この 店（みせ） は 有名（ゆうめい） なので、お客（きゃく） さんが 多（おお） いです。","id":"Toko ini karena terkenal, pelanggannya banyak."},{"jp":"これから 車（くるま） を うんてんするので、お酒（さけ） は 飲（の） みません。","id":"Karena saya akan mengemudi mobil setelah ini, saya tidak akan minum alkohol."},{"jp":"きのう 和食（わしょく） を 食（た） べたので、今日（きょう） は 洋食（ようしょく） が 食（た） べたいです。","id":"Karena kemarin saya makan makanan gaya Jepang, hari ini saya ingin makan makanan gaya Barat."},{"jp":"私は ベジタリアンなので 肉（にく） は 食（た） べないんです。","id":"Karena saya vegetarian, saya tidak makan daging."},{"jp":"野菜（やさい） の 料理（りょうり） は ありますか。","id":"Apakah Anda memiliki hidangan vegetarian?"}]},{"t":"V／ イ／ナA（ふつうけい）のは、N です","exp":"Digunakan saat ingin mengekspresikan sesuatu dengan tegas.","pola":["Pola","S1","イA     （ふつうけい）","ナA","のは、","N です"],"ex":[{"jp":"この店（みせ） で 有名（ゆうめい） なのは 野菜（やさい） の スパゲティです。","id":"Makanan terkenal di restoran ini adalah spaghetti sayuran."},{"jp":"私が よく 食（た） べるのは、テリヤキチキンです。","id":"Yang sering saya makan adalah ayam teriyaki."},{"jp":"A) 今の きせつは 何（なに） が 一番（いちばん） おいしいですか。","id":"Apa makanan paling lezat selama musim ini? B) 今"},{"jp":"いま 一番（いちばん） おいしいのは、かきです。","id":"Makanan paling lezat saat ini adalah tiram."},{"jp":"A) この メニューの 中（なか） で 何（なに） が おいしいですか。","id":"Apa yang lezat di menu ini? B) そうですね。まえに 食"},{"jp":"た べて おいしかったのは エビフライです。","id":"Begitu yah. Makanan enak yang saya makan baru-baru ini adalah udang goreng."},{"jp":"A)： B さんは からくないものが いいですよね。","id":"B-san baiknya makanan yang tidak pedas ya."},{"jp":"このメニューの中で からくないのは、これと これです。","id":"Makanan yang tidak pedas di menu ini adalah ini dan ini. B)： そうですか。ありがとう。 Begitu ya. Terimakasih."}]},{"t":"N１ なら、N2 が いいです（よ）","exp":"Digunakan saat menanggapi sesuatu yang telah dikatakan oleh orang lain dan memberikan saran.","pola":["Pola","N1","なら、","N2","が","いいです（よ）"],"ex":[{"jp":"A)： 野菜（やさい） を 食（た） べたいんですが。","id":"saya ingin makan sayuran… B)： 野菜"},{"jp":"やさい なら、きせつの サラダが いいですよ。","id":"Kalau sayuran, baiknya salad musiman."},{"jp":"A)： 何か あたたかい 料理（りょうり） 、ありますか。","id":"Apakah ada suatu masakan yang hangat ? B)： あたたかい ものなら、コーンスープが おすすめです。 Kalau masakan yang hangat, saya rekomendasikan sup jagung."},{"jp":"A)： 飲み物 の       もの は 何（なに） が いいですか。","id":"Minuman nya sebaiknya apa ? B)： 冷"},{"jp":"つめ たい ものなら、フルーツジュースが おいしいですよ。","id":"Kalau minuman dingin, enaknya jus buah-buahan."}]},{"t":"～ずつ","exp":"Digunakan Ketika menyebutkan jumlah suatu benda. Kata hitungannya akah berubah tergantung jenis bendanya.","pola":["Pola","N （angka）","ずつ"],"ex":[{"jp":"コーヒーと こうちゃ、2 つずつ ください。","id":"Saya pesan kopi dan the, masing-masing 2 gelas."},{"jp":"A)： ご注文（ちゅうもん） 、おきまりですか。","id":"Apakah sudah menetukan pesanannya ? B)： よせなべと 天ぷら、1 つずつ お願"},{"jp":"ねが いします。","id":"Saya pesan hot pot dan tempura, masing-masing 1 porsi. A)： お飲"},{"jp":"の み物（もの） は？","id":"Minumannya apa ? B)： ビール 2 つと ジュース 1 つ、お願"},{"jp":"ねが いします。","id":"Tolong 2 gelas bir dan 1 gelas jus."}]},{"t":"V ～ては いけません","exp":"Digunakan saat menyatakan hal-hal yang tidak boleh dilakukan.","pola":["Pola","V ～ては","V ～ちゃ／じゃ","いけません","だめです"],"ex":[{"jp":"A)： このごはん、なべに 入れても いいですか。","id":"Bolehkah saya memasukkan nasi ke dalam panci ? B)： いいえ、まだ 入"},{"jp":"い れては だめですよ。","id":"Tidak, kamu belum bisa memasukkannya sekarang."},{"jp":"なべのふたは まだ とっちゃ だめです。","id":"Masih belum boleh membuka tutup pancinya."},{"jp":"かんこくでは 食事（しょくじ） の とき、茶（ちゃ） わんを 持（も） っては だめです。","id":"Di Korea, tidak boleh memegang mangkuk nasi saat makan."},{"jp":"車（くるま） を うんてんする人は、お酒（さけ） を 飲（の） んでは いけません。","id":"Orang yang mengendarai mobil, tidak boleh minum alkohol."}]},{"t":"V１ ～てから、 V2","exp":"Digunakan saat menyebutkan urutan tindakan atau peristiwa.","pola":["Pola","V１ ～て","から、","V２"],"ex":[{"jp":"A)： のどが かわきました。","id":"Saya haus. B)： じゃ、まず 飲み物を 注文してから、料理"},{"jp":"りょうり を きめましょう。","id":"Kalau begitu, setelah kita memesan minuman, mari kita tentukan makanannya."},{"jp":"「いただきます」と 言ってから、食事（しょくじ） を はじめます。","id":"Setelah mengucapkan [itadakimasu], kemudian mulai makan."},{"jp":"もうすこし まってから、ふたを とりましょう。","id":"Setelah kita menunggu sebentar, mari kita buka tutupnya."},{"jp":"ごはんは 肉（にく） や 野菜（やさい） を 全部（ぜんぶ） 食（た） べてから、入（い） れます。","id":"Setelah kita makan semua daging dan sayuran, kemudian memasukkan nasi."}]},{"t":"V１ ～て、 V２","exp":"Digunakan saat menjelaskan cara melakukan sesuatu.","pola":["Pola","V１ ～て、","V１ ～ないで、","V２"],"ex":[{"jp":"A)： この 料理は どうやって 食べますか。","id":"Bagaimana cara memakan makanan ini ? B)： たれを つけて 食べて ください。 Silahkan makan dengan menambahkan tare."},{"jp":"なべ料理は、自分のさらに 料理を とって 食べます。","id":"Saat makan hot pot, makan dengan mengambil masakan ke piring sendiri."},{"jp":"コーヒーに ミルクを 入れないで 飲みます。","id":"Minum dengan tanpa menambahkan susu ke dalam kopi"},{"jp":"A) サラダに ドレッシングを かけないんですか。","id":"Apa kamu tidak menambahkan dressing ke dalam salad ? B) ええ、サラダは いつも 何も かけないで 食べるんです。 Ya. Saya selalu makan salad dengan tidak menambahkan apapun."}]},{"t":"V ～る と、 S","exp":"Digunakan saat menyebutkan hasil atau apa yang akan terjadi jika melakukan sesuatu.","pola":["Pola","V１ ～る","と、","S"],"ex":[{"jp":"しょうゆを かけすぎると、しょっぱいですよ。","id":"Jika menambahkan kecap, rasanya akan asin."},{"jp":"パンに チーズを のせて やくと、もっと おいしくなります。","id":"Jika menaruh keju di atas roti dan memanggangnya, rasanya akan menjadi lebih lezat."},{"jp":"A)： かには にがてですか。","id":"Apakah kamu tidak suka kepiting ? B)： はい。かにを 食べると、体"},{"jp":"からだ が かゆくなるんです。","id":"Ya. Kalau makan kepiting, badan nya menjadi gatal."}]}],"kaiwa":[{"t":"レストランで","lines":[{"s":"店の人","x":"いらっしゃいませ。ごよやくですか。"},{"s":"あきこ","x":"いいえ。"},{"s":"店の人","x":"なんめいさまですか。"},{"s":"あきこ","x":"３人です。"},{"s":"店の人","x":"テーブルと ざしきと ございますが。"},{"s":"あきこ","x":"ざしきで お願いします。"},{"s":"店の人","x":"こちらへ どうぞ。"},{"s":"あきこ","x":"何を 食べますか。"},{"s":"ジェームズ","x":"よせなべ、かになべ、すきやき。 うーん、この 店の おすすめは 何ですか。"},{"s":"あきこ","x":"この店で いちばん おいしいのは とりなべです。"},{"s":"ジェームズ","x":"何が 入ってますか。"},{"s":"あきこ","x":"とり肉や 野菜が いろいろ 入ってます。あたたかくて、おいしいで すよ。"},{"s":"リサ","x":"あのう、私、ベジタリアンなので、肉や 魚は 食べないんです。 野菜の 料理は ありますか。"},{"s":"あきこ","x":"野菜なら、てんぷらが いいですよ。おすすめです。"},{"s":"リサ","x":"じゃあ、それに します。"},{"s":"店の人","x":"ご注文、おきまりですか。"},{"s":"あきこ","x":"とりなべと てんぷら、１つずつ お願いします。"},{"s":"店の人","x":"お飲み物は？"},{"s":"あきこ","x":"ビール ２つと ジュース １つ、お願いします。"},{"s":"店の人","x":"かしこまりました。"}]},{"t":"","lines":[{"s":"あきこ","x":"何を 食べますか。"},{"s":"ジェームズ","x":"よせなべ、かになべ、すきやき。 うーん、この 店の おすすめは 何ですか。"},{"s":"あきこ","x":"この店で いちばん おいしいのは とりなべです。"},{"s":"ジェームズ","x":"何が 入ってますか。"},{"s":"あきこ","x":"とり肉や 野菜が いろいろ 入ってます。あたたかくて、おいしいで すよ。"},{"s":"ジェームズ","x":"おいしそうですね。じゃあ、それに します。"},{"s":"（お客さん","x":"かんぱい。）"},{"s":"リサ","x":"あのう、私、ベジタリアンなので、肉や 魚は 食べないんです。 野菜の 料理は ありますか。"},{"s":"あきこ","x":"野菜なら、てんぷらが いいですよ。おすすめです。"},{"s":"リサ","x":"じゃあ、それに します。"},{"s":"店の人","x":"ご注文、おきまりですか。"},{"s":"あきこ","x":"とりなべと てんぷら、１つずつ お願いします。"},{"s":"店の人","x":"お飲み物は？"},{"s":"あきこ","x":"ビール ２つと ジュース １つ、お願いします。"},{"s":"店の人","x":"かしこまりました。"}]},{"t":"いただきます","lines":[{"s":"ジェームズ","x":"飲み物、もう 飲んでも いいですか。"},{"s":"あきこ","x":"いいえ、まだ 飲んじゃ だめですよ。"},{"s":"ジェームズ","x":"あ、まだですか。"},{"s":"あきこ","x":"みんなで かんぱいしてから、飲みましょう。"},{"s":"ジェームズ","x":"あ、そうですね。がまん、がまん。"},{"s":"みんな","x":"かんぱい、、、、、。"},{"s":"ジェームズ","x":"いい においですね。"},{"s":"リサ","x":"おなかが すきました。"},{"s":"あきこ","x":"はい、できました。どうぞ。"},{"s":"ジェームズ","x":"あのう、どうやって 食べますか。"},{"s":"あきこ","x":"たれを つけて 食べて ください。"},{"s":"ジェームズ","x":"たれを つけて 食べるんですね。"},{"s":"あきこ","x":"はい。つけすぎると、からいですよ。"},{"s":"ジェームズ","x":"いただきます。"},{"s":"ジェームズ","x":"おいしいですね。はじめての 味です。"},{"s":"あきこ","x":"シンガポールで 有名な 料理は 何ですか。"},{"s":"ジェームズ","x":"シンガポールチキンライスが 有名です。 ちょっと からい たれを つけて 食べます。"},{"s":"ジェームズ","x":"ご飯と とり肉を いっしょに 食べると もっと おいしいです。"},{"s":"あきこ","x":"へえ、おいしそうですね。"},{"s":"リサ","x":"あきこさん、ゴーヤチャンプルーって 何ですか。"},{"s":"あきこ","x":"沖縄 おきなわ 料理です。"},{"s":"リサ","x":"沖縄ですか。"},{"s":"リサ","x":"行きたいな、、、。"}]}],"soal":["１．かいわを聞いて、ことばをえらんで、ただしい かたちを 書きましょう。","２．聞きましょう。４人の国の マーナは どれですか。","３．ことばを えらんで、ただしい かたちを 書きましょう。","「日本の マヨネーズ」","サイトで せかいの 人たちの いけんを 読みましょう。"],"ck":{"a":[{"l":"1","n":"050_3_2_2(2)[1].mp3","p":"sound/050_3_2_2(2)[1].mp3","tr":"050","d":"1Xx0LIWQTC3-HEYowcfZCANK6qtpud-c3"},{"l":"2","n":"051_3_2_2(2)[2].mp3","p":"sound/051_3_2_2(2)[2].mp3","tr":"051","d":"17ayxgagUdUVlP4eE7GOxd-r7yRvSyliu"},{"l":"3","n":"052_3_2_2(2)[3].mp3","p":"sound/052_3_2_2(2)[3].mp3","tr":"052","d":"1xTLV87mryI4GMDLB8mWnv3qhYFeIYAlq"},{"l":"4","n":"053_3_2_2(2)[4].mp3","p":"sound/053_3_2_2(2)[4].mp3","tr":"053","d":"1oX2sgGeCI7iLNi84CiZu42p7U0wJAawW"},{"l":"5","n":"069_4_2_2(2)[1]ü^4_2_2(3)[1].mp3","p":"sound/069_4_2_2(2)[1]ü^4_2_2(3)[1].mp3","tr":"069","d":"1e-DNesqgzS1_6XuXAgGfgUy-a8mhuXW6"},{"l":"6","n":"070_4_2_2(2)[2]ü^4_2_2(3)[2].mp3","p":"sound/070_4_2_2(2)[2]ü^4_2_2(3)[2].mp3","tr":"070","d":"1kzpi_VpY19hXuws_R3hKlryabMjsQ5uK"},{"l":"7","n":"071_4_2_2(2)[3]ü^4_2_2(3)[3].mp3","p":"sound/071_4_2_2(2)[3]ü^4_2_2(3)[3].mp3","tr":"071","d":"1grcxWBw07LGa0OeIyViN1jUM3SgZslw_"},{"l":"8","n":"072_4_2_2(2)[4]ü^4_2_2(3)[4].mp3","p":"sound/072_4_2_2(2)[4]ü^4_2_2(3)[4].mp3","tr":"072","d":"1heKHVJNwjgdhFHQppLXo5rS6hnvk-WXI"}],"f":["1. No.1: kata yang benar","1. No.2","1. No.3","1. No.4","2. Orang 1: negaranya","2. Orang 2","2. Orang 3","2. Orang 4","3. Bentuk kata yang benar (tulis)"],"t":"１．かいわを聞いて、ことばをえらんで、ただしい        かたちを    書きましょう。\n\n２．聞きましょう。４人の国の   マーナは       どれですか。\n\n３．ことばを   えらんで、ただしい   かたちを    書きましょう。","d":"https://drive.google.com/drive/folders/1pSb-AdGhK0qXrLcSzWtWi-66-EniPk5W"}},
{"no":20,"title":"おきなわ旅行","target":["Bertanya kepada teman mengenai tempat wisata","Memberikan saran tentang musim yang bagus untuk perjalanan wisata berdasarkan pengalaman pribadi","Menceritakan pengalaman pribadi tentang transportasi saat perjalanan wisata","Membicarakan tur yang diminati saat berada di hotel","Mengungkapkan kesan akan tur yang telah diikuti","Membaca angket tentang tur"],"tips":"20. Tempat Wisata di Jepang","kotoba":[{"jp":"～ごろ","id":"sekitar/kira-kira"},{"jp":"あさ","id":"pagi"},{"jp":"あつい","id":"panas (cuaca/udara)"},{"jp":"アドバイス","id":"saran"},{"jp":"あぶない","id":"bahaya"},{"jp":"あるきます 【あるく1】","id":"berjalan"},{"jp":"インストラクター","id":"instruktur"},{"jp":"えん／～えん","id":"… yen"},{"jp":"おきなわ","id":"Okinawa"},{"jp":"おみせ（みせ）","id":"toko"},{"jp":"おみやげ（みやげ）","id":"oleh-oleh/buah tangan"},{"jp":"おります 【おりる2】","id":"turun dari kendaraan"},{"jp":"かいがん","id":"pantai"},{"jp":"ガイド／ガイドさん","id":"pemandu wisata"},{"jp":"カウンター","id":"meja layanan"},{"jp":"かえします 【かえす1】","id":"mengembalikan"},{"jp":"かさ","id":"payung"},{"jp":"かんこう（します） （【する3】）","id":"berwisata"},{"jp":"かんこうち","id":"daerah wisata"},{"jp":"き","id":"perasaan/mood"},{"jp":"きもち","id":"perasaan"},{"jp":"きもちが いい","id":"terasa segar/menyenangkan"},{"jp":"きを つけます","id":"berhati-hati"},{"jp":"くうこう","id":"bandara"},{"jp":"けしき","id":"pemandangan"},{"jp":"こみます 【こむ1】","id":"padat/penuh"},{"jp":"こわい","id":"takut"},{"jp":"こんど","id":"lain kali"},{"jp":"さんか（します） （【する3】）","id":"ikut serta"},{"jp":"サングラス","id":"kacamata hitam"},{"jp":"サンダル","id":"sandal"},{"jp":"シーズン","id":"musim"},{"jp":"じかん","id":"waktu/saat"},{"jp":"じてんしゃ","id":"sepeda"},{"jp":"しま","id":"pulau"},{"jp":"シュノーケリング","id":"snorkeling"},{"jp":"しんせつ（な）","id":"ramah/baik"},{"jp":"しんせん（な）","id":"segar"},{"jp":"すぎます（～すぎます） 【すぎる2】","id":"terlalu"},{"jp":"すずしい","id":"sejuk"},{"jp":"せつめい（します） （【する3】）","id":"menjelaskan/menerangkan"},{"jp":"そと","id":"luar"},{"jp":"それ","id":"itu"},{"jp":"ダイビング","id":"menyelam"},{"jp":"ダイビングツアー","id":"tur/wisata menyelam"},{"jp":"たいふう","id":"angin topan"},{"jp":"たいへん（な）","id":"susah/sulit"},{"jp":"タクシー","id":"taksi"},{"jp":"チェックイン","id":"check in"},{"jp":"チェックインカウンター","id":"loket check in"},{"jp":"ツアー","id":"tur/wisata"},{"jp":"ツアーがいしゃ","id":"perusahaan wisata"},{"jp":"つきます（ふねが） 【つく1】","id":"(kapal) sampai/tiba"},{"jp":"つゆ","id":"musim hujan"},{"jp":"つれていきます 【つれていく1】","id":"mengajak pergi"},{"jp":"ティーシャツ／Tシャツ","id":"baju kaus"},{"jp":"できれば","id":"kalau bisa…"},{"jp":"でんしゃ","id":"kereta Listrik"},{"jp":"どうぐ","id":"alat/perlengkapan"},{"jp":"ドライブ（します） （【する3】）","id":"berkendara mobil/jalan-jalan dengan mobil"},{"jp":"なか","id":"dalam"},{"jp":"なつ","id":"musim panas"},{"jp":"なつやすみ","id":"libur musim panas"},{"jp":"のります 【のる1】","id":"naik (kendaraan)"},{"jp":"バイク","id":"sepeda motor"},{"jp":"はじめ","id":"awalnya"},{"jp":"はしります 【はしる1】","id":"berlari"},{"jp":"バス","id":"bus"},{"jp":"はやい（はやく）","id":"dengan cepat"},{"jp":"ビーチ","id":"pantai"},{"jp":"ひこうき","id":"pesawat"},{"jp":"ひる","id":"siang"},{"jp":"ふく","id":"pakaian"},{"jp":"ふだん","id":"biasanya"},{"jp":"ふね","id":"kapal"},{"jp":"ふります 【ふる1】","id":"turun hujan/salju"},{"jp":"ほっ","id":"<suara yang menunjukkan kelegaan>"},{"jp":"ほっとします 【ほっとする3】","id":"lega"},{"jp":"ホテル","id":"hotel"},{"jp":"みえます 【みえる2】","id":"terlihat/bisa dilihat"},{"jp":"みち","id":"jalan"},{"jp":"もっていきます 【もっていく1】","id":"pergi membawa"},{"jp":"モノレール","id":"monorel"},{"jp":"もり","id":"hutan"},{"jp":"もんだい","id":"masalah"},{"jp":"やま","id":"gunung"},{"jp":"ゆたか（な）","id":"kaya/berlimpah"},{"jp":"ゆれます 【ゆれる2】","id":"bergoyang/bergetar"},{"jp":"よやく（します） （【する3】）","id":"memesan"},{"jp":"ライブハウス","id":"klub musik langsung (live)"},{"jp":"らく（な）","id":"mudah"},{"jp":"れんしゅう（します） （【する3】）","id":"berlatih"},{"jp":"レンタカー","id":"mobil rental"},{"jp":"レンタル（します） （【する3】）","id":"menyewa"},{"jp":"あかるい","id":"terang"},{"jp":"アクセサリー","id":"perhiasan"},{"jp":"あげます 【あげる2】","id":"memberi"},{"jp":"あんない（します） （【する3】）","id":"memandu"},{"jp":"いかが bagaimana <bentuk formal dari どう> いちにち","id":"satu hari"},{"jp":"いちにちじゅう","id":"sepanjang hari"},{"jp":"いちねんじゅう","id":"sepanjang tahun"},{"jp":"いつごろ","id":"kira-kira kapan"},{"jp":"イルカ","id":"lumba-lumba"},{"jp":"うつくしい","id":"cantik/indah"},{"jp":"おおよろこび","id":"sangat senang"},{"jp":"おきなわガラス","id":"kaca dari Okinawa"},{"jp":"おしろ（しろ）","id":"benteng"},{"jp":"おてら（てら）","id":"kuil Buddha/wihara"},{"jp":"おどり","id":"tarian"},{"jp":"おひる（ひる）","id":"siang"},{"jp":"オペラ","id":"opera"},{"jp":"おもいで","id":"kenangan"},{"jp":"およぎ","id":"renang"},{"jp":"おんがく","id":"musik"},{"jp":"かい／～かい","id":"... kali (kekerapan/frekuensi)"},{"jp":"ガラス","id":"kaca"},{"jp":"かんそう","id":"kesan/opini"},{"jp":"きに いります","id":"menyukai"},{"jp":"キャンプ","id":"perkemahan"},{"jp":"ぎゅうしゃ","id":"pedati"},{"jp":"くうき","id":"udara"},{"jp":"クジラ","id":"paus"},{"jp":"クジラウォッチング","id":"menonton ikan paus"},{"jp":"くわしい（くわしく）","id":"detail"},{"jp":"コップ","id":"cangkir"},{"jp":"さいこう","id":"terbaik"},{"jp":"じてんしゃタクシー","id":"ojek sepeda"},{"jp":"じゅう／～じゅう","id":"sepanjang (tahun)"},{"jp":"ショー","id":"pertunjukan"},{"jp":"じょせい","id":"perempuan"},{"jp":"すいぞくかん","id":"wahana akuarium"},{"jp":"すいます 【すう1】","id":"menarik/menghela napas"},{"jp":"スタッフ","id":"staf"},{"jp":"すばらしい","id":"hebat"},{"jp":"それなら","id":"dalam hal ini"},{"jp":"たいけん","id":"pengalaman"},{"jp":"たいけんツアー","id":"tur (yang menjadi) pengalaman/wisata"},{"jp":"ダイナミック（な）","id":"dinamis"},{"jp":"たのしみます 【たのしむ1】","id":"menikmati"},{"jp":"だんせい","id":"pria"},{"jp":"つり","id":"memancing"},{"jp":"できます 【できる2】","id":"mampu/dapat"},{"jp":"どうぶつ","id":"binatang"},{"jp":"のんびり","id":"santai"},{"jp":"ばしょ","id":"tempat"},{"jp":"はれます 【はれる2】","id":"cerah"},{"jp":"ピクニック","id":"piknik"},{"jp":"ひろい","id":"luas"},{"jp":"ふるい","id":"tua/lama"},{"jp":"ふん／～ふん／ぷん","id":"… menit"},{"jp":"ぶんか","id":"budaya"},{"jp":"ぶんかむら","id":"desa budaya"},{"jp":"ヘルシー（な）","id":"sehat"},{"jp":"べんり（な）","id":"praktis"},{"jp":"まあまあ（な）","id":"lumayan/biasa saja"},{"jp":"まるい","id":"bulat"},{"jp":"むかし","id":"dulu/dahulu"},{"jp":"むりょう","id":"gratis"},{"jp":"もちろん","id":"tentu saja"},{"jp":"やまのぼり","id":"naik gunung"},{"jp":"りょうきん","id":"biaya"},{"jp":"リラックス（します） （【する3】）","id":"bersantai/rileks"},{"jp":"れきし","id":"sejarah"}],"kanji":[{"k":"木","r":"き","m":"Pohon"},{"k":"森","r":"もり","m":"Hutan"},{"k":"島","r":"しま","m":"Pulau"},{"k":"自然","r":"しぜん","m":"Alam"},{"k":"船","r":"ふね","m":"Perahu"},{"k":"暑い","r":"あつい","m":"Panas"},{"k":"帰ります","r":"かえります","m":"Pulang"},{"k":"予約します","r":"よやくします","m":"Memesan"},{"k":"運転します","r":"うんてんします","m":"Mengendarai"},{"k":"～中","r":"～ちゅう","m":"Sedang ～"},{"k":"旅行中","r":"りょこうちゅう","m":"Sedang jalan-jalan"},{"k":"観光地","r":"かんこうち","m":"Daerah wisata"},{"k":"女性","r":"じょせい","m":"Perempuan"},{"k":"男性","r":"だんせい","m":"Laki-laki"},{"k":"動物","r":"どうぶつ","m":"Binatang"},{"k":"空気","r":"くうき","m":"Udara"},{"k":"料金","r":"りょうきん","m":"Biaya"},{"k":"無料","r":"むりょう","m":"Gratis"},{"k":"明るい","r":"あかるい","m":"Terang"},{"k":"便利","r":"べんり","m":"Praktis"},{"k":"～中","r":"～じゅう","m":"Sepanjang ～"},{"k":"一年中","r":"いちねんじゅう","m":"Sepanjang tahun"}],"bunpou":[{"t":"V ～た／ない ほうがいいです（よ）","exp":"Digunakan saat memberikan saran atau anjuran untuk melakukan atau tidak melakukan sesuatu.","pola":["Pola","V ～た","V ～ない","ほうがいいです（よ）"],"ex":[{"jp":"5 月は つゆの きせつなので、かさを 持（も） っていった ほうが いいですよ。","id":"Sebaiknya membawa payung karena bulan Mei adalah musim hujan."},{"jp":"A)： ホテルは はやく 予約（よやく） した ほうが いいですか。","id":"Apakah lebih baik melakukan pemesanan hotel lebih awal? B)： そうですね。おしょうがつは こみますから、はやく 予約"},{"jp":"よやく した ほうが いいと思（おも） います。","id":"Ya, karena tahun baru tempat nya ramai, saya pikir sebaiknya Memesan lebih awal."},{"jp":"ライブハウスには 小（ちい） さい 子どもを つれていかない ほうが いいと 思います","id":"Saya pikir Sebaiknya Anda tidak membawa anak kecil ke klub musik live."}]},{"t":"S１ （V ～る／～た）とき、 S2","exp":"Digunakan untuk menyatakan kapan suatu peristiwa atau tindakan terjadi.","pola":["Pola","S1","V ～る","V ～た","とき、","S２"],"ex":[{"jp":"来月（らいげつ） 沖縄（おきなわ） に 行く とき、ひこうきで 行きます。","id":"Saat nanti pergi ke okinawa bulan depan, saya akan pergi dengan naik pesawat."},{"jp":"ダイビングを する とき、どうぐを かりました。","id":"Saat melakukan diving, saya meminjam peralatan."},{"jp":"バスに 乗（の） っている とき、ガイドさんの せつめいを 聞（き） きました。","id":"Saat naik bus, saya mendengarkan penjelasan dari pemandu wisata."},{"jp":"ふねは ゆれました。ついた とき、ほっと しました。","id":"Kapal nya bergoyang, saat tiba, saya merasa lega."}]},{"t":"かのうけい （ kata kerja potensial ）","exp":"Digunakan saat menyatakan apa yang bisa dilakukan.","pola":["Pola","N","が","V （かのうけい）","【kata kerja potensial – かのうけい】","グループ","ますけい","かのうけい","かいます      え","まちます      て","かえります     れ","のみます      め    ます","よびます      べ","おきます      け","いそぎます     げ","かえします     せ","かえます","まてます","かえれます","のめます","よべます","おけます","いそげます","かえせます","たべます","ねます       られ＋ます","みます","たべられます","ねられます","みられます","きます","します","こられます","できます"],"ex":[{"jp":"店（みせ） で 沖縄（おきなわ） の 音楽（おんがく） が 聞（き） けます。","id":"Anda dapat mendengarkan musik Okinawa di toko ini."},{"jp":"この ツアーでは 沖縄（おきなわ） ガラスで コップが 作（つく） れます。","id":"Dalam tur ini, Anda bisa membuat cangkir minum dari kaca Okinawa."},{"jp":"沖縄で ダイビングは 一年中 できます。","id":"Anda bisa diving di Okinawa sepanjang tahun."},{"jp":"A)： 今日の ツアーは どうでしたか。","id":"Bagaimana tur hari ini? B)： まあまあでした。午後から すごい 雨で 写真が とれませんでした。 Biasa saja. Hujan turun sangat deras sejak sore, jadi saya tidak bisa mengambil foto."}]},{"t":"S （かのうけい）し、","exp":"Digunakan saat mengutarakan kesan atau pendapat Anda dengan memberikan dua atau lebih alasan.","pola":["Pola","S１","（かのうけい）","し、","S２","（かのうけい）","し、","S３"],"ex":[{"jp":"A)： 沖縄（おきなわ） 旅行（りょこう） は どうでしたか。","id":"Bagaimana liburan Anda di Okinawa? B)： いろいろな ところを かんこうしたし、海"},{"jp":"うみ で あそんだし、よかったです","id":"Saya mengunjungi berbagai tempat wisata dan berenang di laut, itu menyenangkan."},{"jp":"沖縄（おきなわ） 料理（りょうり） は おいしいし、ヘルシーだし、つまも 私も 気（き） に いりました。","id":"Makanan Okinawa lezat dan sehat, jadi istri saya dan saya sangat menyukainya."},{"jp":"A)： ホテルは よかったですか。","id":"Apakah hotelnya bagus? B)： へやは 広くて 明"},{"jp":"あか るかったし、海（うみ） も 見（み） えたし、さいこうでした。","id":"kamarnya luas dan terang, dan bisa melihat laut, terbaik."}]}],"kaiwa":[{"t":"旅行にいこう！","lines":[{"s":"リサ","x":"ロイさん、沖縄に 行ったこと、ありますか。"},{"s":"ロイ","x":"はい、ありますよ。"},{"s":"リサ","x":"どうでしたか。"},{"s":"ロイ","x":"海も きれいだし、食べ物も おいしいし、いい ところですよ。"},{"s":"リサ","x":"おかえりなさい。"},{"s":"あきこ","x":"ただいま。"},{"s":"リサ","x":"あきこさん、沖縄に 行ってみたいんですが、５月は どうですか。"},{"s":"あきこ","x":"５月は できれば 行かない ほうが いいですよ。つゆですから。"},{"s":"リサ","x":"そうですか。７月は どうですか。"},{"s":"あきこ","x":"７月は いいと 思いますよ。でも、ぼうしや サングラスを持って いった ほうが いいですよ。暑いですから。"},{"s":"リサ","x":"ロイさん、沖縄に 行く とき、どうやって 行きましたか。"},{"s":"ロイ","x":"行く ときは、ひこうきで 行きました。帰るときは、船に乗りました"},{"s":"リサ","x":"え、船？ 船は、どうでしたか。"},{"s":"ロイ","x":"ちょっと つかれました。でも、おもしろかったです。"},{"s":"リサ","x":"そうですか。"}]},{"t":"沖縄へ！","lines":[{"s":"あきこ","x":"あ、リサさんの ガイドブック。"},{"s":"リサ","x":"あのう、きれいな 魚とか イルカを 見てみたいんですが。"},{"s":"ホテルの人","x":"それなら、この ツアー、いかがですか。 イルカの ショーが 見られますよ。"},{"s":"リサ","x":"へえ、おもしろそうですね。"},{"s":"ホテルの人","x":"今日の ツアー、どうでしたか。"},{"s":"リサ","x":"よかったですよ。イルカの ショーも 見たし、イルカと いっしょに 泳いだし、一日中 楽しめました。"},{"s":"あきこ","x":"リサさん、ゴーヤチャンプルー、おいしかったですか。"}]},{"t":"","lines":[{"s":"リサ","x":"あのう、きれいな 魚とか イルカを 見てみたいんですが。"},{"s":"ホテルの人","x":"それなら、この ツアー、いかがですか。 イルカの ショーが 見られますよ。"},{"s":"リサ","x":"へえ、おもしろそうですね。"},{"s":"ホテルの人","x":"ええ。イルカと いっしょに 泳げますよ。"}]},{"t":"","lines":[{"s":"ホテルの人","x":"今日の ツアー、どうでしたか。"},{"s":"リサ","x":"よかったですよ。イルカの ショーも 見たし、イルカと いっしょに 泳いだし、一日中 楽しめました。"},{"s":"ホテルの人","x":"そうですか。よかったです。"}]},{"t":"","lines":[{"s":"あきこ","x":"リサさん、ゴーヤチャンプルー、おいしかったですか。"},{"s":"リサ","x":"あー、ゴーヤチャンプルー。"}]}],"soal":["１．（   ）に じょし（は、も、が）を 書きましょう。","２．しつもんの こたえを えらびましょう。","おきなわの ホテルから ジョイさんは よしださんに はなしました。","「ツアーの かんそう」","ツアーの かんそうを 読みましょう。３人は どの ツアーに さんかしましたか。"],"ck":{"a":[{"l":"1","n":"094_5_3_3[1].mp3","p":"sound/094_5_3_3[1].mp3","tr":"094","d":"1p0XLyaGTuGcbiAlH37ePblG4LzV7vO-U"},{"l":"2","n":"095_5_3_3[2].mp3","p":"sound/095_5_3_3[2].mp3","tr":"095","d":"1r_xZ5lvQ-_BWDMoRI6LMGKY8Od5nCX8V"},{"l":"3","n":"096_5_3_3[3].mp3","p":"sound/096_5_3_3[3].mp3","tr":"096","d":"1xhokfiYfkzL6-6lM0sFfkOe60tNRzqfi"},{"l":"4","n":"113_6_3_2(2)_shitsumon[1]ü`[6].mp3","p":"sound/113_6_3_2(2)_shitsumon[1]ü`[6].mp3","tr":"113","d":"1Y8f_FLKerH0--jTNBJwjl6L5vvyLiCjb"}],"f":["1. Joshi は/も/が yang diisi (tulis urut)","2. Jawaban pilihan (huruf)"],"t":"ホテルの人        ：そうですか。よかったです。\n\n―    ―   ―   ―    ―   ―   ―   ―   ―   ―\n\nあきこ          ：リサさん、ゴーヤチャンプルー、おいしかったですか。\n\nリサ           ：あー、ゴーヤチャンプルー。\n\n１．（          ）に   じょし（は、も、が）を               書きましょう。\n\n２．しつもんの           こたえを    えらびましょう。\n\nおきなわの        ホテルから       ジョイさんは        よしださんに    はなしました。","d":"https://drive.google.com/drive/folders/1ThTqSe9FuCpYfNZLLgcxctlwZ9NNP8w7"}},
{"no":21,"title":"日本まつり","target":["Meminta bantuan teman untuk menjadi sukarelawan dalam suatu acara","Bertanya tentang instruksi yang telah didengar pada saat rapat staf","Menuliskan informasi penting untuk pendaftaran sukarelawan","Bertanya kepada resepsionis tentang waktu dan tempat acara","Bertanya kepada resepsionis tentang bagaimana acara berlangsung saat ini","Sebagai pembawa acara, mengucapkan salam dan membuat permintaan kepada para penonton sambil melihat catatan"],"tips":"21. Matsuri dan Mikoshi","kotoba":[{"jp":"あした","id":"besok"},{"jp":"あつまります 【あつまる1】","id":"berkumpul"},{"jp":"アンケート","id":"angket"},{"jp":"いいえ","id":"tidak"},{"jp":"いす","id":"kursi"},{"jp":"いそがしい","id":"sibuk"},{"jp":"いつか","id":"tanggal 5"},{"jp":"イベント","id":"acara"},{"jp":"うけつけ","id":"resepsionis"},{"jp":"うちわ","id":"uchiwa (kipas Jepang)"},{"jp":"エアコン","id":"pendingin ruangan (AC)"},{"jp":"おおあめ","id":"hujan deras"},{"jp":"おどります 【おどる1】","id":"menari"},{"jp":"おひるごはん（ひるごはん）","id":"makan siang"},{"jp":"おべんとう（べんとう）","id":"bekal makan siang"},{"jp":"おれい（れい）","id":"ungkapan terima kasih <santun>"},{"jp":"おわります 【おわる1】","id":"menyelesaikan"},{"jp":"かいじょう","id":"ruang pertemuan"},{"jp":"かきます 【かく1】","id":"menulis"},{"jp":"カタカナ","id":"katakana (huruf Jepang)"},{"jp":"かたづけ","id":"rapikan/bereskan"},{"jp":"かたづけます 【かたづける2】","id":"merapikan/membereskan"},{"jp":"カラオケ","id":"karaoke"},{"jp":"カラオケコンテスト","id":"kontes karaoke"},{"jp":"かんじ","id":"kanji"},{"jp":"ききます 【きく1】","id":"bertanya"},{"jp":"きゅう（な）","id":"mendadak/mendesak"},{"jp":"きゅうけい","id":"istirahat"},{"jp":"きょうしつ","id":"ruang kelas"},{"jp":"きょうみ","id":"minat"},{"jp":"きょうみが あります（～に）","id":"memiliki ketertarikan pada …"},{"jp":"きょねん","id":"tahun lalu"},{"jp":"グループ","id":"kelompok"},{"jp":"けいたいでんわ","id":"telepon seluler (ponsel)"},{"jp":"ご／～ご","id":"bahasa …"},{"jp":"こうたい","id":"bergantian"},{"jp":"ごご","id":"setelah tengah hari sampai malam hari (PM)"},{"jp":"ごぜん","id":"pagi hari (sebelum tengah hari)/AM"},{"jp":"コンテスト","id":"kontes/kejuaraan"},{"jp":"コンピューター","id":"komputer"},{"jp":"さがします 【さがす1】","id":"mencari"},{"jp":"さつえい","id":"pemotretan/pengambilan gambar/pengambilan film"},{"jp":"さま／～さま Bapak/Ibu/Ny./Tn./Nn. <bentuk formal dari ～さん> じ／～じ","id":"jam .../pukul …"},{"jp":"しかい","id":"memandu acara"},{"jp":"じしん","id":"percaya diri/kepercayaan atas diri sendiri"},{"jp":"じむしつ","id":"ruang kantor"},{"jp":"じゅんび","id":"persiapan"},{"jp":"すぐ（に）","id":"dengan segera"},{"jp":"せつめいかい","id":"sesi penjelasan"},{"jp":"ちゅうし（します） （【する3】）","id":"menghentikan"},{"jp":"つうやく","id":"penerjemahan"},{"jp":"つけます（でんきを） 【つける2】","id":"menyalakan (lampu)"},{"jp":"つごう","id":"keadaaan/kenyamanan"},{"jp":"テーブル","id":"meja"},{"jp":"でんわ","id":"telepon"},{"jp":"トイレ","id":"toilet"},{"jp":"となり","id":"sebelah/samping"},{"jp":"にちかん／～にちかん／かかん／ ～かかん","id":"selama ... hari"},{"jp":"にほんご","id":"bahasa Jepang"},{"jp":"にほんまつり","id":"Festival Jepang"},{"jp":"のりか／のりかさん","id":"Norika/Nona Norika"},{"jp":"はじまります 【はじまる1】","id":"mulai"},{"jp":"はりがみ","id":"poster"},{"jp":"はん／～はん","id":"setengah ... (untuk waktu)"},{"jp":"ひつよう（な）","id":"perlu"},{"jp":"ビデオカメラ","id":"kamera video"},{"jp":"ひま（な）","id":"waktu luang"},{"jp":"ひろば","id":"tanah lapang"},{"jp":"ふじい／ふじいさん","id":"Fujii/Nona Fuji"},{"jp":"ふつか","id":"tanggal 2/dua hari"},{"jp":"ふべん（な）","id":"tidak praktis"},{"jp":"プログラム","id":"program"},{"jp":"ホール","id":"aula"},{"jp":"ぼしゅう","id":"perekrutan"},{"jp":"ボランティア","id":"sukarelawan"},{"jp":"ボランティアスタッフ","id":"staf sukarelawan"},{"jp":"ぼんおどり","id":"Bon Odori/Tarian Bon"},{"jp":"まつり","id":"festival"},{"jp":"マンガきょうしつ","id":"kelas komik"},{"jp":"みっか","id":"tanggal 3/tiga hari"},{"jp":"もうしこみます 【もうしこむ1】","id":"mendaftar"},{"jp":"やすみます 【やすむ1】","id":"beristirahat"},{"jp":"やります 【やる1】","id":"melakukan"},{"jp":"よみます 【よむ1】","id":"membaca"},{"jp":"よろしく","id":"Salam."},{"jp":"らいしゅう","id":"minggu depan"},{"jp":"れんらく（します） （【する3】）","id":"menghubungi"},{"jp":"れんらくさき","id":"informasi kontak"},{"jp":"わすれもの","id":"barang hilang/tertinggal"},{"jp":"わたしたち","id":"kami/kita"},{"jp":"わるい","id":"jelek"},{"jp":"あさって","id":"lusa"},{"jp":"いそぎます 【いそぐ1】","id":"lekas/cepat/buru-buru"},{"jp":"イベントプログラム","id":"program acara"},{"jp":"いりぐち","id":"pintu masuk"},{"jp":"ううん／うーん","id":"hmm.. tidak"},{"jp":"うしろ","id":"belakang"},{"jp":"うまい","id":"pintar/terampil"},{"jp":"オーケー／ＯＫ","id":"oke"},{"jp":"おとな","id":"dewasa"},{"jp":"かきます 【かく1】","id":"menggambar"},{"jp":"からて","id":"karate (seni bela diri Jepang)"},{"jp":"からてデモンストレーション","id":"demo karate"},{"jp":"きん（きんようび）","id":"hari Jumat"},{"jp":"コンサート","id":"konser"},{"jp":"こんばん","id":"malam ini"},{"jp":"さんかしゃ","id":"peserta"},{"jp":"ジェイポップコンサート／Jポップコンサ ート","id":"konser J-pop"},{"jp":"たいこ","id":"taiko"},{"jp":"たいこきょうしつ","id":"kelas Taiko"},{"jp":"だいにんき","id":"sangat populer"},{"jp":"チェック","id":"periksa/memeriksa"},{"jp":"つまらない","id":"membosankan"},{"jp":"できます（じゅんびが） 【できる2】","id":"selesai/siap (persiapan…)"},{"jp":"デモンストレーション","id":"demonstrasi"},{"jp":"ドア","id":"pintu"},{"jp":"にち（にちようび）","id":"... hari"},{"jp":"にちじ","id":"tanggal dan jam"},{"jp":"にゅうじょうりょう","id":"biaya masuk"},{"jp":"ひとばんじゅう","id":"semalaman"},{"jp":"ぶんかセンター","id":"pusat kebudayaan"},{"jp":"ペン","id":"pulpen"},{"jp":"マイク","id":"pelantang suara/mikrofon"},{"jp":"むずかしい","id":"susah/sulit"},{"jp":"もってきます 【もってくる3】","id":"datang membawa"},{"jp":"ゆうしょう（します） （【する3】）","id":"menjuarai"},{"jp":"らいねん","id":"tahun depan"}],"kanji":[{"k":"受付","r":"うけつけ","m":"Resepsionis"},{"k":"広場","r":"ひろば","m":"Tanah lapang"},{"k":"問題","r":"もんだい","m":"Masalah"},{"k":"同じ","r":"おなじ","m":"Sama"},{"k":"集まります","r":"あつまります","m":"Berkumpul"},{"k":"始まります","r":"はじまります","m":"Mulai"},{"k":"終わります","r":"おわります","m":"Selesai"},{"k":"中止します","r":"ちゅうしします","m":"Dibatalkan"},{"k":"教えます","r":"おしえます","m":"Memberi tahu"},{"k":"祭り","r":"まつり","m":"Festival"},{"k":"日本祭","r":"にほんまつり","m":"Festival Jepang"},{"k":"会場","r":"かいじょう","m":"Ruang pertemuan"},{"k":"入場料","r":"にゅうじょうりょう","m":"Biaya masuk"},{"k":"参加者","r":"さんかしゃ","m":"Peserta"},{"k":"急ぎます","r":"いそぎます","m":"Cepat/buru-buru"},{"k":"決めます","r":"きめます","m":"Memutuskan"},{"k":"知ります","r":"しります","m":"Mengetahui"}],"bunpou":[{"t":"N が V（かのうけい）― N が V（かのうけい）～る＋ひと","exp":"Digunakan saat membicarakan kemampuan atau keahlian seseorang.","pola":["Pola","N","が","V （かのうけい）","N","が","V （かのうけい）～る","ひと"],"ex":[{"jp":"A)： フリオさんは 日本の 歌（うた） が 教（おし） えられますか。","id":"Pak Frio, bisakah Anda mengajarkan saya lagu Jepang? B)： 日本"},{"jp":"にほん の 歌（うた） は 大好（だいす） きですが、教（おし） えられません。","id":"Tidak… Saya suka lagu-lagu Jepang, tapi saya tidak bisa mengajarkannya."},{"jp":"日本の おどりが おどれる 人を さがしています。","id":"Saya sedang mencari seseorang yang bisa menari tarian Jepang."},{"jp":"日本（にほん） 祭（さい） で つうやくが できる 人を だれか しりませんか。","id":"Apakah Anda mengenal seseorang yang bisa menjadi penerjemah di Festival Jepang?"}]},{"t":"S１ ～たら、 S2","exp":"Digunakan saat menyatakan apa yang akan dilakukan seseorang dalam kondisi tertentu.","pola":["Pola","S1 ～た＋ら","S2"],"ex":[{"jp":"人が たくさん 来たら、はやく 受付（うけつけ） を はじめます。","id":"Jika banyak orang datang, kami akan memulai penerimaan lebih awal."},{"jp":"A)： かいじょうに わすれものが あったら、どうしますか。","id":"Apa yang harus kita lakukan , ika ada barang yang hilang di lokasi acara? B) わすれものは 全部"},{"jp":"ぜんぶ 受付（うけつけ） に 持（も） っていって ください。","id":"Silakan serahkan semua barang yang hilang ke resepsionis."},{"jp":"かいじょうが 暑（あつ） かったら、エアコンを つけましょう。","id":"Jika ruangan panas, mari nyalakan pendingin udara."},{"jp":"あした 雨（あめ） だったら、イベントは 中止（ちゅうし） です。","id":"Jika besok hujan, acara dibatalkan."},{"jp":"カメラの 使（つか） いかたが わからなかったら、たなかさんに 聞（き） いてください。","id":"Jika Anda tidak memahami cara menggunakan kamera, silakan tanyakan kepada pak Tanaka."}]},{"t":"もう V ～ました ― まだ V ～て いません","exp":"Digunakan untuk menyatakan apakah suatu tindakan atau peristiwa telah berakhir.","pola":["Pola","もう","V ～ました","まだ","V ～て いません"],"ex":[{"jp":"受付（うけつけ） の じゅんびは もう できました。","id":"Persiapan penerimaan sudah selesai."},{"jp":"14時（じ） からの えいがは もう 始（はじ） まりました。つぎは 16 時からです。","id":"Film yang dimulai pukul 2 sudah dimulai. berikutnya dimulai pukul 4 sore."},{"jp":"A)： カラオケコンテストの 参加者（さんかしゃ） は もう 来（き） ましたか。","id":"Apakah peserta lomba karaoke sudah tiba? B)： いいえ、まだ 来"},{"jp":"き ていません。","id":"Tidak, mereka belum tiba."}]},{"t":"まだ V ～ます／ています ― もう V ～ません／ました","exp":"Digunakan untuk menyatakan apakah suatu tindakan atau peristiwa belum berakhir.","pola":["Pola","まだ","V   ～ます","V ～ています","もう","V ～ません","V ～ました"],"ex":[{"jp":"A)： カラオケコンテスト、まだ さんかできますか。","id":"Apakah saya masih bisa ikut lomba karaoke? B)： はい、まだ できますよ。 Ya, masih bisa."},{"jp":"A)： おかしは まだ ありますか。","id":"Apakah masih ada camilan? B)： いいえ、もう ありません。おかしは もう 全部 食べました。 Tidak, sudah tidak ada lagi. Saya sudah makan semua camilan."},{"jp":"A)： すみません。からて デモンストレーションは まだ やっていますか。","id":"Maaf. Apakah demonstrasi karate masih berlangsung? B)： はい、まだ やっていますよ。こちらから どうぞ。 Ya, masih berlangsung. Silakan lewat sini."}]},{"t":"“kalimat tanya” （ふつうけい）か、 していますか／わかりますか","exp":"Digunakan saat meminta informasi yang tidak diketahui oleh diri sendiri.","pola":["Pola","S “kalimat tanya”（ふつうけい）","か","していますか","わかりますか"],"ex":[{"jp":"A)： 何時（なんじ） に マンガきょうしつが 終（お） わるか、知（し） っていますか。","id":"Apakah Anda tahu jam berapa kelas manga akan selesai? B)： わかりません。受付"},{"jp":"うけつけ で 聞（き） いてみましょう。","id":"Saya tidak tahu. Mari kita tanya di resepsionis."},{"jp":"A)： どこで カラオケコンテストを やるか、わかりますか。","id":"Apakah Anda tahu di mana kontes karaoke akan diadakan? B)： あの 大"},{"jp":"おお きい ホールですよ。","id":"Di ruang besar di sana."},{"jp":"A)： たいこ きょうしつは どこで やっているか、わかりますか。","id":"Apakah Anda tahu, kelas drum diselenggarakan di mana? B) たいこ きょうしつは 1 かいの ホールですよ。 Kelas drum di ruang serbaguna lantai pertama."}]}],"kaiwa":[{"t":"じゅんびはOK！","lines":[{"s":"ジェームズ","x":"エドワードさん、すみません。"},{"s":"エドワード","x":"はい、何ですか。"},{"s":"ジェームズ","x":"今、日本祭で ヨサコイが 教 おし えられる 人を さがしてるんです が・・・。おねがいできませんか。"},{"s":"エドワード","x":"ヨサコイですか。じしん、ありません。すみません。"},{"s":"ェームズ","x":"そうですか。ざんねんです。"},{"s":"エドワード","x":"すみません。でも、なにか てつだいます。"},{"s":"ジェームズ","x":"ほんとうですか。じゃ、この カード 書いて ください。"},{"s":"かとう","x":"おかえりなさい。"},{"s":"ジェームズ","x":"みなさん、あしたは よろしく お願いします。"},{"s":"みんな","x":"よろしく お願いします。"},{"s":"みんな","x":"朝９時に、さくら広場ですね。わかりました。 雨が ふったら、どうしますか。"},{"s":"ジェームズ","x":"雨が ふったら、みどりホールに 集まって ください。"},{"s":"みんな","x":"はい、わかりました。"}]},{"t":"","lines":[{"s":"かとう","x":"おかえりなさい。"},{"s":"かとう","x":"私も ヨサコイ 好きです。"}]},{"t":"","lines":[{"s":"ジェームズ","x":"みなさん、あしたは よろしく お願いします。"},{"s":"みんな","x":"よろしく お願いします。"},{"s":"ジェームズ","x":"朝９時に さくら広場 ひろば に 集 あつ まって ください。"},{"s":"みんな","x":"朝９時に、さくら広場ですね。わかりました。 雨が ふったら、どうしますか。"},{"s":"ジェームズ","x":"雨が ふったら、みどりホールに 集まって ください。"},{"s":"みんな","x":"はい、わかりました。"}]},{"t":"祭りの日","lines":[{"s":"リサ","x":"J ポップコンサート、何時に 始まるか、知ってますか。"},{"s":"ロイ","x":"わかりません。受付で 聞いてみましょう。"},{"s":"リサ","x":"あのう、すみません。J ポップコンサートは 何時からですか。"},{"s":"受付","x":"２時からです。"},{"s":"リサ","x":"ありがとうございます。"},{"s":"ロイ","x":"私は じゅうどうの デモンストレーションを 見に 行きます。"},{"s":"リサ","x":"私は ヨサコイの 写真を とりに 行きます。"},{"s":"ロイ","x":"オッケー。コンサートで 会いましょう。"},{"s":"受付","x":"いいえ、まだ 始まってません。"},{"s":"ロイ","x":"入っても いいですか。"},{"s":"ジェームズ","x":"はじめに みなさんに おねがいが あります。この かいじょうでは 飲食は ごえんりょください。よろしく お願いいたします。"},{"s":"ロイ","x":"すみません。J ポップコンサート、まだ やってますか。"},{"s":"受付","x":"はい、まだ やってます。"},{"s":"ロイ","x":"よかった。入っても いいですか。"},{"s":"ロイ","x":"すみませんでした。"}]},{"t":"","lines":[{"s":"ロイ","x":"すみません。じゅうどうデモンストレーション、もう 始まりました か。"},{"s":"受付","x":"いいえ、まだ 始まってません。"},{"s":"ロイ","x":"入っても いいですか。"},{"s":"受付","x":"どうぞ。"}]},{"t":"","lines":[{"s":"メッセージ","x":"すみません。おくれます。"},{"s":"メッセージ","x":"じゃ、私は コンサートに 行きます。"}]},{"t":"","lines":[{"s":"ジェームズ","x":"みなさん、ほんじつは おいそがしい 中、 J ポップコンサートに おいでくださって、ありがとうございます。"},{"s":"ジェームズ","x":"はじめに みなさんに おねがいが あります。この かいじょうでは 飲食は ごえんりょください。よろしく お願いいたします。"},{"s":"ジェームズ","x":"写真は だいじょうぶです。"}]},{"t":"","lines":[{"s":"ロイ","x":"すみません。J ポップコンサート、まだ やってますか。"},{"s":"受付","x":"はい、まだ やってます。"},{"s":"ロイ","x":"よかった。入っても いいですか。"},{"s":"受付","x":"どうぞ。"}]},{"t":"","lines":[{"s":"ロイ","x":"すみませんでした。"},{"s":"リサ","x":"だいじょうぶです。"}]}],"soal":["１．２人は ①―④の 仕事が できますか。（はい O、いいえ X）","２．もう じゅんびは 終わりましたか。（もう O、まだ X）","３．まだ だいじょうぶですか。（まだ O、もう X）","「日本祭りの アンケート」","下の アンケートは 参加した イベントか 何か わかりません。","アンケートの（かんそう）を よんで こたえましょう。"],"ck":{"a":[{"l":"1","n":"122_7_2_2(2)[1]ü^7_2_2(3)[1].mp3","p":"sound/122_7_2_2(2)[1]ü^7_2_2(3)[1].mp3","tr":"122","d":"1wcU1CqjXPGs7S7XF98clHlZxCrzHcomQ"},{"l":"2","n":"123_7_2_2(2)[2]ü^7_2_2(3)[2].mp3","p":"sound/123_7_2_2(2)[2]ü^7_2_2(3)[2].mp3","tr":"123","d":"1_FtHZhc8WeD5TTWl9fyRzb92g9tfh6ry"},{"l":"3","n":"124_7_2_2(2)[3]ü^7_2_2(3)[3].mp3","p":"sound/124_7_2_2(2)[3]ü^7_2_2(3)[3].mp3","tr":"124","d":"1VO6M06lFERG5tddq514zye9Bptzmoozf"},{"l":"4","n":"125_7_2_2(2)[4]ü^7_2_2(3)[4].mp3","p":"sound/125_7_2_2(2)[4]ü^7_2_2(3)[4].mp3","tr":"125","d":"1BpdCOPj5KjCpgULqJ4Jj46bNvM8Bi0fH"},{"l":"5","n":"142_8_2_2(1)[1]ü^8_2_2(2)[1].mp3","p":"sound/142_8_2_2(1)[1]ü^8_2_2(2)[1].mp3","tr":"142","d":"1hj-wJ59FaGgLFCC5I6L3VoY4agv6APM3"},{"l":"6","n":"143_8_2_2(1)[2]ü^8_2_2(2)[2].mp3","p":"sound/143_8_2_2(1)[2]ü^8_2_2(2)[2].mp3","tr":"143","d":"1creYQecsux0B58igxNxpX6ww6u_NdWbx"},{"l":"7","n":"144_8_2_2(1)[3]ü^8_2_2(2)[3].mp3","p":"sound/144_8_2_2(1)[3]ü^8_2_2(2)[3].mp3","tr":"144","d":"1LOM8mHvcw8zO8WKS_THhllixbgeUOB8k"},{"l":"8","n":"145_8_2_2(1)[4]ü^8_2_2(2)[4].mp3","p":"sound/145_8_2_2(1)[4]ü^8_2_2(2)[4].mp3","tr":"145","d":"1NDrhKT6VQrEEw1y3P4wQss6JOjMj1D9Q"},{"l":"9","n":"147_8_2_3(1)[1]ü^8_2_3(2)[1].mp3","p":"sound/147_8_2_3(1)[1]ü^8_2_3(2)[1].mp3","tr":"147","d":"1NjJDX6ph2HS-9VET7u4ynsSNcEnH3SNO"},{"l":"10","n":"148_8_2_3(1)[2]ü^8_2_3(2)[2].mp3","p":"sound/148_8_2_3(1)[2]ü^8_2_3(2)[2].mp3","tr":"148","d":"1aAjwPM6jVlL2do5A7lgkaO0GffapV5yn"},{"l":"11","n":"149_8_2_3(1)[3]ü^8_2_3(2)[3].mp3","p":"sound/149_8_2_3(1)[3]ü^8_2_3(2)[3].mp3","tr":"149","d":"1gM2XBUroEAA1os8iWRYLuWDsDYLzLT-t"},{"l":"12","n":"150_8_2_3(1)[4]ü^8_2_3(2)[4].mp3","p":"sound/150_8_2_3(1)[4]ü^8_2_3(2)[4].mp3","tr":"150","d":"1drDfx01jdxrN34QrpcTq4uBJHrEDvN2r"}],"f":["1. Tabel O/X: 2 orang × kerja ①–④","2. O / X","3. O / X"],"t":"１．２人は   ①―④の   仕事が   できますか。（はい    O、いいえ     X）\n\n２．もう   じゅんびは   終わりましたか。（もう      O、まだ   X）\n\n３．まだ   だいじょうぶですか。（まだ     O、もう   X）","d":"https://drive.google.com/drive/folders/1VqKr7A74W3xRbfq6W9ocYRtN1nXLgIda"}},
{"no":22,"title":"とくべつな日","target":["Bercerita tentang kegiatan saat Tahun Baru","Bertanya kepada teman tentang cara Anda melewati libur Tahun Baru","Membaca kartu ucapan Tahun Baru","Menulis kartu ucapan Tahun Baru","Bercerita tentang “Acara Musiman”, alasan diadakannya acara tersebut, dan berbagai kegiatan yang dilakukan","Bercerita tentang acara yang ada di negara atau kota sendiri sambil melihat catatan"],"tips":"22. Tahun Baru di Jepang","kotoba":[{"jp":"あいさつ","id":"salam"},{"jp":"アルバイト","id":"kerja paruh waktu"},{"jp":"いま","id":"ruang tamu"},{"jp":"うりきれ","id":"habis terjual"},{"jp":"おおそうじ","id":"membersihkan rumah dalam rangka tahun baru"},{"jp":"おおみそか","id":"malam tahun baru"},{"jp":"おおゆき","id":"salju tebal"},{"jp":"おかあさん","id":"ibu"},{"jp":"おしょうがつ（しょうがつ）","id":"Tahun Baru"},{"jp":"おせわ（せわ）","id":"bantuan/perhatian"},{"jp":"おめでとう","id":"Selamat!"},{"jp":"おや","id":"orang tua"},{"jp":"カード","id":"kartu"},{"jp":"がいこく","id":"luar negeri"},{"jp":"かお","id":"wajah"},{"jp":"かぜ","id":"masuk angin/flu"},{"jp":"かわの／かわのさん","id":"Kawano/Bapak Kawano"},{"jp":"きこく（します） （【する3】）","id":"kembali ke negara asal"},{"jp":"きやま／きやまさん","id":"Kiyama/Bapak Kiyama"},{"jp":"クリスマス","id":"Natal"},{"jp":"クリスマスコンサート","id":"konser Natal"},{"jp":"ごろごろします 【ごろごろする3】","id":"santai/tidur-tiduran"},{"jp":"さくねん","id":"tahun lalu"},{"jp":"しけん","id":"ujian"},{"jp":"しゅうかん／～しゅうかん","id":"… minggu"},{"jp":"しょうがつ","id":"tahun baru"},{"jp":"しょうがつやすみ","id":"libur tahun baru"},{"jp":"しんせき","id":"kerabat/sanak saudara"},{"jp":"しんねん","id":"tahun baru"},{"jp":"すごします 【すごす1】","id":"menghabiskan waktu"},{"jp":"ずっと","id":"terus menerus"},{"jp":"スペイン","id":"Spanyol"},{"jp":"そうじ（します） （【する3】）","id":"membersihkan/bersih-bersih"},{"jp":"ソウル","id":"Seoul"},{"jp":"だいがく","id":"universitas"},{"jp":"たいくつ（な）","id":"bosan"},{"jp":"たいへん","id":"amat/sangat"},{"jp":"チケット","id":"tiket/karcis"},{"jp":"でかけます 【でかける2】","id":"pergi ke luar"},{"jp":"ドイツ","id":"Jerman"},{"jp":"とうきょう","id":"Tokyo"},{"jp":"とくべつ（な）","id":"spesial/istimewa"},{"jp":"とし","id":"tahun"},{"jp":"なのか","id":"tanggal 7/tujuh hari"},{"jp":"にち（じゅうごにち）","id":"hari ... (hari Minggu)"},{"jp":"ニューイヤーパーティー","id":"Pesta Tahun Baru"},{"jp":"ねんし","id":"awal tahun"},{"jp":"ねんまつ","id":"akhir tahun"},{"jp":"ねんまつねんし","id":"akhir tahun dan awal tahun baru"},{"jp":"ひさしぶり","id":"setelah sekian lama"},{"jp":"ふくおか","id":"Fukuoka"},{"jp":"ふゆやすみ","id":"liburan musim dingin"},{"jp":"プレゼント","id":"hadiah"},{"jp":"ほっかいどう","id":"Hokkaido"},{"jp":"ほんとうに","id":"benar-benar"},{"jp":"まいとし","id":"setiap tahun"},{"jp":"みせます 【みせる2】","id":"memperlihatkan"},{"jp":"むいか","id":"tanggal 6/enam hari"},{"jp":"むかえます 【むかえる2】","id":"menyambut (tahun baru)"},{"jp":"メキシコ","id":"Meksiko"},{"jp":"もどります 【もどる1】","id":"kembali"},{"jp":"やぎ／やぎさん","id":"Yagi/Bapak Yagi"},{"jp":"ゆうびんきょく","id":"kantor pos"},{"jp":"ゆっくり","id":"perlahan/pelan-pelan"},{"jp":"よっか","id":"tanggal 4/empat hari"},{"jp":"よろこびます 【よろこぶ1】","id":"bergembira"},{"jp":"りょうしん","id":"orang tua"},{"jp":"いけばな","id":"ikebana (seni merangkai bunga)"},{"jp":"いちど","id":"satu kali"},{"jp":"いのります 【いのる1】","id":"berdoa"},{"jp":"いわいます 【いわう1】","id":"merayakan"},{"jp":"うけます（しけんを） 【うける2】","id":"mengikuti ujian"},{"jp":"うまく いきます","id":"berhasil dengan baik/berjalan lancar"},{"jp":"えま","id":"ema (papan bergambar berisi permohonan)"},{"jp":"おいわい（いわい）","id":"perayaan/hadiah"},{"jp":"おくれます 【おくれる2】","id":"terlambat"},{"jp":"おこります 【おこる1】","id":"timbul/terjadi"},{"jp":"おしらせ（しらせ）","id":"pengumuman"},{"jp":"おちます（しけんに） 【おちる2】","id":"tidak lulus tes/ujian"},{"jp":"おばあちゃん","id":"nenek (panggilan akrab)"},{"jp":"おります 【おる1】","id":"melipat"},{"jp":"かいめ／～かいめ","id":"per/ke…kali (pertama/kedua..)"},{"jp":"かざり","id":"pajangan/hiasan"},{"jp":"かてい","id":"rumah tangga"},{"jp":"かのじょ","id":"dia perempuan"},{"jp":"かみ","id":"kertas"},{"jp":"かみさま","id":"Tuhan"},{"jp":"かわかみ／かわかみさん","id":"Kawakami/Bapak Kawakami"},{"jp":"きゅうりょう","id":"gaji"},{"jp":"けが","id":"luka/cedera"},{"jp":"けっこん（します） （【する3】）","id":"menikah"},{"jp":"けっこんしき","id":"upacara pernikahan"},{"jp":"ごうかく（します） （【する3】）","id":"lulus"},{"jp":"こまります 【こまる1】","id":"mengalami kesulitan"},{"jp":"さいたまし","id":"Kota Saitama"},{"jp":"し","id":"kota"},{"jp":"し／～し","id":"kota …"},{"jp":"しあわせ","id":"kebahagiaan"},{"jp":"しあわせ（な）","id":"bahagia"},{"jp":"しき／～しき","id":"upacara …"},{"jp":"じしん","id":"gempa bumi"},{"jp":"しちごさん","id":"perayaan Shichi-Go-San (perayaan ritus peralihan"},{"jp":"じぶん","id":"diri sendiri"},{"jp":"しもやま／しもやまさん","id":"Shimoyama/Nona Shimoyama"},{"jp":"しょうらい","id":"masa depan"},{"jp":"じょし","id":"putri/anak perempuan"},{"jp":"じんじゃ","id":"kuil Shinto"},{"jp":"すてき（な）","id":"bagus"},{"jp":"せいじん","id":"dewasa"},{"jp":"せいじんしき","id":"upacara hari kedewasaan"},{"jp":"せいじんのひ","id":"hari kedewasaan"},{"jp":"せいちょう","id":"pertumbuhan/perkembangan"},{"jp":"ぜったい","id":"tanpa gagal/mutlak/pasti"},{"jp":"だいがくせい","id":"mahasiswa"},{"jp":"だから","id":"jadi"},{"jp":"だします 【だす1】","id":"memberikan"},{"jp":"たなばた","id":"Tanabata (Festival Bintang)"},{"jp":"ため","id":"untuk"},{"jp":"たんざく","id":"tanzaku (kertas kecil yang digunakan untuk"},{"jp":"たんじょうび","id":"hari ulang tahun"},{"jp":"であいます 【であう1】","id":"bertemu/(secara kebetulan) bertemu"},{"jp":"ながいき（します） （【する3】）","id":"panjang umur"},{"jp":"なかた（なかだ）／なかたさん","id":"Nakada/Nona Nakada"},{"jp":"にほんじゅう","id":"seluruh Jepang"},{"jp":"にゅうがく（します） （【する3】）","id":"masuk sekolah"},{"jp":"にゅうがくしけん","id":"ujian masuk"},{"jp":"ねがいごと","id":"harapan/hal yang dipinta"},{"jp":"ねがいます 【ねがう1】","id":"meminta/berharap"},{"jp":"ばん","id":"malam"},{"jp":"ひっし（な）","id":"mati-matian/sungguh-sungguh"},{"jp":"ひみつ","id":"rahasia"},{"jp":"ふるさと","id":"kampung halaman"},{"jp":"プロポーズ（します） （【する3】）","id":"melamar"},{"jp":"ぼく","id":"saya <digunakan oleh laki-laki>"},{"jp":"ほし","id":"bintang"},{"jp":"ほとけさま","id":"Sang Buddha"},{"jp":"まいしゅう","id":"setiap minggu"},{"jp":"まり／まりさん","id":"Mari/Nona Mari"},{"jp":"むすめ","id":"anak perempuan"},{"jp":"もう","id":"lebih/lagi"},{"jp":"ゆめ","id":"mimpi"},{"jp":"わかい","id":"muda"}],"kanji":[{"k":"正月","r":"しょうがつ","m":"Tahun baru"},{"k":"年末","r":"ねんまつ","m":"Akhir tahun"},{"k":"年始","r":"ねんし","m":"Awal tahun"},{"k":"親","r":"おや","m":"Orang tua"},{"k":"忙しい","r":"いそがしい","m":"Sibuk"},{"k":"特別","r":"とくべつ","m":"Special/istimewa"},{"k":"帰国","r":"きこく","m":"Kembali ke negara asal"},{"k":"喜びます","r":"よろこびます","m":"Bergembira"},{"k":"幸せ","r":"しあわせ","m":"Bahagia"},{"k":"成長","r":"せいちょう","m":"Pertumbuhan/perkembangn"},{"k":"長生き","r":"ながいき","m":"Panjang umur"},{"k":"願い事","r":"ねがいごと","m":"Harapan/hal yg diminta"},{"k":"合格","r":"ごうかく","m":"Lulus"},{"k":"試験","r":"しけん","m":"Ujian"},{"k":"大人","r":"おとな","m":"Dewasa"},{"k":"～式（成人式）","r":"～しき（せいじんし","m":"き） Upacara"},{"k":"～市（さいたま市","r":"～し","m":"Kota ～"}],"bunpou":[{"t":"V ～て いました","exp":"Digunakan saat menjelaskan bagaimana Anda menghabiskan suatu periode waktu di masa lalu.","pola":["Pola","V ～て","いました"],"ex":[{"jp":"お正月（しょうがつ） の 休（やす） みは、ホンコンに 旅行（りょこう） に 行っていました。","id":"Saya pergi berlibur ke Hong Kong selama liburan Tahun Baru."},{"jp":"A)： 年末（ねんまつ） 年始（ねんし） の 休み（やすみ） は どう していましたか。","id":"Apa yang Anda lakukan selama liburan akhir tahun dan Tahun Baru? B)： ゆうびんきょくで アルバイトを していました。 Saya bekerja paruh waktu di kantor pos."},{"jp":"冬休（ふゆやす） みは、うちで ごろごろ していました。","id":"liburan musim dingin saya santai di rumah."}]},{"t":"V （かのうけい）～て／～なくて、","exp":"Digunakan saat menjelaskan alasan yang berkaitan dengan perasan.","pola":["Pola","V   （かのうけい）～て、","V （かのうけい）～なくて、","S","(perasaan)"],"ex":[{"jp":"長（なが） い 休（やす） みは ゆっくり 好（す） きな ことが できて、うれしいです。","id":"Saya merasa senang, karena bisa melakuan hal yang disukai dengan santai selama libur panjang."},{"jp":"冬休（ふゆやす） みは ひさしぶりに 国（くに） に 帰（かえ） れて、よかったです。","id":"Saya merasa lega, karena bisa pulang ke negara asal setelah sekian lama."},{"jp":"クリスマスコンサートの チケットが うりきれで 買（か） えなくて、ざんねんです","id":"Sangat disayangkan, tidak bisa membeli tiket konser natal karena sudah habis."},{"jp":"かぜで パーティーに さんかできなくて、ざんねんでした。","id":"Sangat disayangkan, tidak bisa berpartisipasi di acara pesta karena masuk angin."}]},{"t":"N しか ～ません ― N だけ","exp":"Digunakan untuk menekankan bahwa jumlah, tingkat, atau rentang tersebut terbatas.","pola":["Pola","N","しか","V ～ません","N","だけ"],"ex":[{"jp":"クリスマスに プレゼントを 1 つしか もらいませんでした。","id":"Saya hanya menerima satu hadiah saat Natal."},{"jp":"去年、私は 1 日だけ 仕事を 休みました。","id":"Tahun lalu, saya libur kerja hanya satu hari."},{"jp":"A)： ひこうきの チケット、もう 買いましたか。","id":"Apakah Anda sudah membeli tiket pesawat Anda? B)： いいえ、高い チケットしか なかったので、買いませんでした。 Tidak, saya tidak membeli tiket karena hanya ada tiket yang mahal."}]},{"t":"S1 （ふつうけい）ように、 S2","exp":"Digunakan saat menyatakan tujuan.","pola":["Pola","S1 （ふつうけい）","ように、","S2"],"ex":[{"jp":"子どもの日は、子どもが 元気（げんき） に 成長（せいちょう） するように、こいのぼりを かざります","id":"Pada Hari Anak-Anak, bendera koinobori dikibarkan agar anak-anak tumbuh menjadi kuat dan sehat."},{"jp":"たくさんの 人が 入（はい） るように、会場（かいじょう） は とても 広い（ひろい） 場所（ばしょ） です。","id":"Tempat tersebut sangat luas sehingga dapat menampung banyak orang."},{"jp":"せつぶんは、わるいことが 来（こ） ないように、おにに まめを なげます。","id":"Pada hari Setsubun, kacang-kacangan dilemparkan ke arah oni (setan) agar nasib buruk tidak masuk."}]},{"t":"V ～たり して、","exp":"Digunakan saat memberikan contoh tindakan.","pola":["Pola","V ～た＋り","して、","S"],"ex":[{"jp":"七五三（しちごさん） の とき、子どもたちは きれいな きものを 着（き） たり します。","id":"Saat Shichi-Go-San, anak-anak mengenakan kimono yang indah, dan sebagainya."},{"jp":"たなばたの とき、かみを おったりして、かざりを 作（つく） ります。","id":"Selama Tanabata, membuat hiasan dengan melipat kertas dan sebagainya."},{"jp":"A)： せつぶんの とき、どんな ことを しますか。","id":"Apa saja yang Anda lakukan selama Setsubun? B)： おにに まめを なげたり、まめを 食"},{"jp":"た べたりして、長（なが） 生（い） きを 願（ねが） います。","id":"Kami berharap untuk umur Panjang, lalu makan kacan, dan melemparkan kacang-  kacangan ke arah oni (setan) dan sebagainya."}]},{"t":"S （V～ふつうけい） ように ねがいます／いのります","exp":"Digunakan saat berharap atau berdoa agar harapan atau doa seseorang terkabul.","pola":["Pola","S （V ～ ふつうけい）","ように、","ねがいます","いのります"],"ex":[{"jp":"結婚式（けっこんしき） の 日に、私は むすめが 幸（しあわ） せに なるように いのりました。","id":"Pada hari pernikahan, saya berdoa untuk kebahagiaan putri saya."},{"jp":"子どもたちが 学校（がっこう） で けがを しないように 願（ねが） っています。","id":"Saya berdoa agar anak-anak tidak terluka di sekolah."},{"jp":"試験（しけん） に ぜったい 合格（ごうかく） できますように。","id":"Saya berharap bisa lulus ujian dengan sempurna."}]}],"kaiwa":[{"t":"あけましておめでとう","lines":[{"s":"ジェームズ","x":"正月の じゅんびは どうですか。"},{"s":"あきこ","x":"忙しいですよ。買い物とか 料理とか じゅんびが たくさん ありますから。"},{"s":"ジェームズ","x":"正月の 料理ですか。"},{"s":"あきこ","x":"はい。正月は 料理を たくさん 作ります。"},{"s":"ジェームズ","x":"そうですか。"},{"s":"リサ","x":"あけまして おめでとうございます。"},{"s":"リサ","x":"お正月の 休みは どう してましたか。"},{"s":"エドワード","x":"ずっと オーストラリアに 帰ってました。"},{"s":"リサ","x":"ああ、そうですか。どうでしたか。"},{"s":"エドワード","x":"親に 会えて、よかったです。"},{"s":"リサ","x":"そうですか。それは よかったですね。"}]},{"t":"","lines":[{"s":"あきこ","x":"はい。"},{"s":"ジェームズ","x":"ありがとうございます。"},{"s":"ジェームズ","x":"あけまして おめでとうございます。 今年も どうぞ よろしく お願いします。"}]},{"t":"","lines":[{"s":"リサ","x":"あけまして おめでとうございます。"},{"s":"エドワード","x":"あけまして おめでとうございます。"},{"s":"リサ","x":"お正月の 休みは どう してましたか。"},{"s":"エドワード","x":"ずっと オーストラリアに 帰ってました。"},{"s":"リサ","x":"ああ、そうですか。どうでしたか。"},{"s":"エドワード","x":"親に 会えて、よかったです。"},{"s":"リサ","x":"そうですか。それは よかったですね。"}]},{"t":"特別なもの","lines":[{"s":"ロイ","x":"この にんぎょう、特別な ものですか。"},{"s":"あきこ","x":"ああ、これは ひなまつりの にんぎょうです。"},{"s":"ロイ","x":"ひなまつりって 何ですか。"},{"s":"あきこ","x":"ひなまつりは、女の子の ための 祭りですよ。毎年 3 月3 日です。"},{"s":"ロイ","x":"そうですか。"},{"s":"あきこ","x":"にんぎょうを かざったりして、女の子が 幸せに なるように 願います。"},{"s":"ロイ","x":"おもしろいですね。"},{"s":"あきこ","x":"インドでは どんな お祭りが ありますか。"},{"s":"ロイ","x":"インドでも 3 月に お祭りが ありますよ。ホーリーと いう お祭りで す。いろいろな 色の 水を かけたりして、春 はる を いわいます。"},{"s":"あきこ","x":"へえ、そうですか。おもしろそうですね。"}]},{"t":"","lines":[{"s":"あきこ","x":"あ、そうだ、おこめ。"}]}],"soal":["１．３人は お正月に 何を しましたか。","２．４人の わかい人は どんな ゆめを 持っていますか。","a  結婚したい","b 外国に 行きたい","c  いけばなを 教えたい","d けんこうに なりたい","「私の願い事」","日本では じんじゃや おてらで いろいろな 願い事を します。","① 、② の 人の 願い事は どれですか。"],"ck":{"a":[{"l":"1","n":"165_9_2_3(2)[1]ü^9_2_3(3).mp3","p":"sound/165_9_2_3(2)[1]ü^9_2_3(3).mp3","tr":"165","d":"1ql8Ms7xesZUspfq51U_E9UFPW_yjbt1j"},{"l":"2","n":"166_9_2_3(2)[2]ü^9_2_3(3).mp3","p":"sound/166_9_2_3(2)[2]ü^9_2_3(3).mp3","tr":"166","d":"16vQeaE6i3c7yawjvcP5PckdOS0W4RAVJ"},{"l":"3","n":"167_9_2_3(2)[3]ü^9_2_3(3).mp3","p":"sound/167_9_2_3(2)[3]ü^9_2_3(3).mp3","tr":"167","d":"1eLQP1yKEAmNKolyLyuCeLzQ87k6p_AMh"},{"l":"4","n":"179_10_2_3(1)[1]ü^10_2_3(2)[1].mp3","p":"sound/179_10_2_3(1)[1]ü^10_2_3(2)[1].mp3","tr":"179","d":"1PrHBCwDTIfyQ3ebSbmW52V0FTfHhZ2HM"},{"l":"5","n":"180_10_2_3(1)[2]ü^10_2_3(2)[2].mp3","p":"sound/180_10_2_3(1)[2]ü^10_2_3(2)[2].mp3","tr":"180","d":"1lVVj_SIgbXfQxgG0EEuPOKiJx330X87B"},{"l":"6","n":"181_10_2_3(1)[3]ü^10_2_3(2)[3].mp3","p":"sound/181_10_2_3(1)[3]ü^10_2_3(2)[3].mp3","tr":"181","d":"185pKUwF5zd5XVeWtj8z6a4aFP1Spx4kq"},{"l":"7","n":"182_10_2_3(1)[4]ü^10_2_3(2)[4].mp3","p":"sound/182_10_2_3(1)[4]ü^10_2_3(2)[4].mp3","tr":"182","d":"18pPaFtHajJzUBb5j5iZd1-UANegnEPqH"}],"f":["1. 3 orang: tahun baru ngapain","2. 4 orang: mimpinya apa"],"t":"あきこ         ：へえ、そうですか。おもしろそうですね。\n\n―   ―   ―   ―   ―   ―   ―   ―   ―   ―     ―   ―   ―   ―   ―\n\nあきこ         ：あ、そうだ、おこめ。\n\n１．３人は       お正月に     何を     しましたか。\n\n２．４人の       わかい人は       どんな     ゆめを 持っていますか。","d":"https://drive.google.com/drive/folders/1rSssOUyjCpg79iY8ccG59F31R2OHSvQQ"}},
{"no":23,"title":"ネットショッピング","target":["Berbicara tentang barang yang akan dibeli serta alasan membeli barang tersebut","Mengatakan yang Anda pikirkan tentang belanja secara online","Berbicara tentang alat-alat elektronik","Membandingkan dua produk dan menyatakan pendapat Anda tentang produk tersebut"],"tips":"23. Ukuran Baju","kotoba":[{"jp":"アイロン","id":"setrika"},{"jp":"あきます 【あく1】","id":"buka"},{"jp":"あらいます 【あらう1】","id":"mencuci"},{"jp":"うごきます 【うごく1】","id":"bergerak"},{"jp":"おとします 【おとす1】","id":"menjatuhkan"},{"jp":"おんがくプレーヤー","id":"pemutar musik"},{"jp":"かかります 【かかる1】","id":"memerlukan (waktu)/memakan (waktu)"},{"jp":"がまん（します） （【する3】）","id":"bersabar"},{"jp":"かんがえます 【かんがえる2】","id":"berpikir"},{"jp":"き（そうじき）","id":"mesin …(mesin penghisap debu)"},{"jp":"きに します","id":"khawatir"},{"jp":"くらべます 【くらべる2】","id":"membandingkan"},{"jp":"クレジットカード","id":"kartu kredit"},{"jp":"けいけん","id":"pengalaman"},{"jp":"けっか","id":"hasil"},{"jp":"コメント","id":"komentar"},{"jp":"こわれます 【こわれる2】","id":"rusak"},{"jp":"シーディープレーヤー／CDプレーヤー","id":"pemutar CD"},{"jp":"じかん／～じかん","id":"… jam"},{"jp":"します（Aモデルに） 【する3】","id":"memutuskan/memilih (model A)"},{"jp":"します（きれいに） 【する3】","id":"membuat jadi rapi"},{"jp":"しょうひん","id":"produk/barang komoditi"},{"jp":"しょくせんき","id":"mesin pencuci piring"},{"jp":"ショッピング","id":"berbelanja"},{"jp":"しんぱい（な）","id":"khawatir/cemas"},{"jp":"ぜんぜん（～ない）","id":"(tidak) sama sekali"},{"jp":"ぜんたい","id":"keseluruhan"},{"jp":"せんたくき","id":"mesin cuci"},{"jp":"せんぷうき","id":"kipas angin"},{"jp":"そうじき","id":"mesin penyedot debu"},{"jp":"たかい","id":"mahal"},{"jp":"ちょうさ","id":"penelitian"},{"jp":"ちょうし","id":"kondisi/keadaan"},{"jp":"つきます（でんきが） 【つく1】","id":"(listrik/lampu) menyala"},{"jp":"てんいん","id":"pegawai toko"},{"jp":"でんき","id":"lampu/listrik"},{"jp":"でんきせいひん","id":"peralatan elektronik"},{"jp":"でんしレンジ","id":"oven microwave"},{"jp":"とどきます 【とどく1】","id":"tiba/sampai"},{"jp":"どのぐらい","id":"kira-kira berapa lama (dalam jumlah/waktu)"},{"jp":"ねだん","id":"harga"},{"jp":"ネット","id":"internet"},{"jp":"ネットショッピング","id":"belanja online"},{"jp":"ねます 【ねる2】","id":"tidur"},{"jp":"ねん／～ねん","id":"tahun …"},{"jp":"パーセント／～パーセント","id":"… persen"},{"jp":"ふた","id":"penutup"},{"jp":"みず","id":"air"},{"jp":"めんどう（な）","id":"kesulitan/kesusahan/kerepotan"},{"jp":"ゆうこ／ゆうこさん","id":"Yuuko/Nona Yuuko"},{"jp":"ユーザーコメント","id":"komentar pengguna"},{"jp":"りゆう","id":"alasan"},{"jp":"れいぞうこ","id":"lemari es/kulkas"},{"jp":"うるさい","id":"berisik"},{"jp":"エネルギー","id":"energi"},{"jp":"おしゃれ（な）","id":"modelnya bagus/gaya/canggih"},{"jp":"おもい","id":"berat"},{"jp":"おもさ","id":"beratnya"},{"jp":"カラー","id":"warna"},{"jp":"かるい","id":"ringan"},{"jp":"きのう","id":"fungsi"},{"jp":"キロ／～キロ","id":"kilogram"},{"jp":"グレー","id":"abu-abu"},{"jp":"くろ","id":"hitam"},{"jp":"ご／～ご","id":"setelah"},{"jp":"こっち","id":"yang ini/(di) sini"},{"jp":"サイズ","id":"ukuran"},{"jp":"さら","id":"piring"},{"jp":"しょうエネ","id":"hemat energi"},{"jp":"しょうひでんりょく","id":"konsumsi daya"},{"jp":"しろ","id":"putih"},{"jp":"すくない","id":"sedikit"},{"jp":"ぜいきん","id":"pajak/bea"},{"jp":"ぜいこみ","id":"pajak"},{"jp":"せいひん","id":"barang produksi/produk"},{"jp":"せまい","id":"sempit"},{"jp":"そうりょう","id":"ongkos kirim"},{"jp":"そっち","id":"itu"},{"jp":"たぶん","id":"mungkin"},{"jp":"デザイン","id":"desain"},{"jp":"でんりょく","id":"tenaga listrik"},{"jp":"とくちょう","id":"keistimewaan/ciri khas"},{"jp":"どちら","id":"yang mana (di antara dua pilihan)"},{"jp":"どっち","id":"yang mana (dari antara dua pilihan) <gaya"},{"jp":"とりだします 【とりだす1】","id":"mengeluarkan"},{"jp":"にほんせい","id":"buatan Jepang"},{"jp":"ねん","id":"tahun"},{"jp":"びっくり","id":"mengejutkan"},{"jp":"ふくざつ（な）","id":"rumit"},{"jp":"ほう","id":"sisi/pihak <menunjukkan salah satu sisi/pihak"},{"jp":"まんぞく（します） （【する3】）","id":"puas"},{"jp":"モデル","id":"model"},{"jp":"よくじつ","id":"hari berikutnya"},{"jp":"よしだ／よしださん","id":"Yoshida/Bapak Yoshida"},{"jp":"よわい","id":"lemah"}],"kanji":[{"k":"商品","r":"しょうひん","m":"Produk/barang komoditif"},{"k":"電気製品","r":"でんきせいひん","m":"Peralatan elektronik"},{"k":"電子レンジ","r":"でんしレンジ","m":"Oven microwave"},{"k":"～機（そうじ機）","r":"～き","m":"Mesin ～"},{"k":"店員","r":"てんいん","m":"Pegawai took"},{"k":"調子","r":"ちょうし","m":"Kondisi/keadaan"},{"k":"悪い","r":"わるい","m":"Jelek/buruk"},{"k":"動きます","r":"うごきます","m":"Bergerak"},{"k":"考えます","r":"かんがえます","m":"Berfikir"},{"k":"音","r":"おと","m":"Bunyi"},{"k":"出ます","r":"でます","m":"Keluar"},{"k":"機能","r":"きのう","m":"Fungsi"},{"k":"省エネ","r":"しょうエネ","m":"Hemat energi"},{"k":"日本製","r":"にほんせい","m":"Buatan Jepang"},{"k":"重い","r":"おもい","m":"Berat"},{"k":"軽い","r":"かるい","m":"Ringan"},{"k":"静か","r":"しずか","m":"Tenang"},{"k":"早く","r":"はやく","m":"Cepat"},{"k":"方（こっちの方）","r":"ほう","m":"Bagian"},{"k":"洗います","r":"あらいます","m":"Mencuci"},{"k":"満足します","r":"まんぞくします","m":"Puas"}],"bunpou":[{"t":"V ～なく なりました","exp":"Digunakan ketika sesuatu suatu keadaan telah berubah.","pola":["Pola","V ～なく","なりました"],"ex":[{"jp":"電気（でんき） が つかなく なりました。","id":"Lampu tidak menyala lagi."},{"jp":"テレビの 音（おと） が 出（で） なく なりました。","id":"TV tidak mengeluarkan suara lagi."},{"jp":"せんぷう機（き） が 動（うご） かなく なりました。","id":"Kipas angin berhenti berputar."}]},{"t":"V ～て しまいました","exp":"Digunakan saat mengekspresikan kekecewaan atau kesedihan karena suatu hal terjadi tanpa kita inginkan.","pola":["Pola","V ～て","しまいました"],"ex":[{"jp":"音楽（おんがく） プレーヤーを 水（みず） の 中（なか） に おとして しまいました。","id":"Saya menjatuhkan pemutar musik ke dalam air."},{"jp":"そうじ機（き） が こわれて しまったので、新（あたら） しいのを さがしています。","id":"Vacuum cleaner-nya rusak, jadi saya sedang mencari yang baru."},{"jp":"A)： 何か 買（か） うんですか。","id":"Apakah akan membeli sesuatu? B)： れいぞうこを さがしています。今"},{"jp":"いま 使（つか） っている れいぞうこの 調子（ちょうし） が 悪（わる） くなって しまったんです。","id":"Saya mencari lemari es. Lemari es yang saya gunakan sekarang sering bermasalah."}]},{"t":"V１ ～ないで、 V2","exp":"Digunakan saat melakukan sesuatu tanpa melakukan tindakan tertentu.","pola":["Pola","V１ ～ないで、","V2"],"ex":[{"jp":"店（みせ） で 商品（しょうひん） を 見（み） ないで 買（か） うのは しんぱいです。","id":"Membeli tanpa melihat produk nya di toko, saya merasa khawatir."},{"jp":"ネットショッピングは 店に 行かないで 買い物できるので、らくです。","id":"Online shoping itu mudah karena bisa berbelanja tanpa pergi ke tokonya."},{"jp":"ネットショッピングは 時間を気にしないで、買い物できます。","id":"Online shoping bisa berbelanja tanpa perlu khawatir masalah waktu."}]},{"t":"V１ ～る まで、 V２","exp":"Digunakan untuk menyatakan hingga kapan suatu tindakan akan berlanjut.","pola":["Pola","V1 ～る","まで、","V２"],"ex":[{"jp":"買（か） う れいぞうこを 決（き） めるまで、インターネットで 2時間（じかん） さがしました。","id":"Saya mencari selama 2 jam di internet, hingga akhirnya memutuskan untuk membeli lemari es."},{"jp":"この そうじ機（き） は とても 高（たか） いので、こわれるまで 使（つか） います。","id":"Karena penyedot debu ini sangat mahal, saya akan menggunakannya sampai rusak."},{"jp":"A)： インターネットで 買（か） った テレビが とどくまで、どのぐらい かかりまし たか。","id":"Berapa lama waktu yang dibutuhkan hingga televisi yang Anda beli secara online dikirimkan? B)： 1週間"},{"jp":"しゅうかん かかりました。","id":"Butuh satu minggu."}]},{"t":"V ～にくい／やすい です","exp":"Digunakan saat mengatakan bahwa melakukan sesuatu itu sulit atau mudah.","pola":["Pola","V ～ます","にくいです","やすいです"],"ex":[{"jp":"新（あたら） しく 買（か） った 音楽（おんがく） プレーヤーは 使（つか） い方（かた） の せつめいが わかりにくくて、こ まりました。","id":"Pemutar music yang baru saya beli, karena penjelasan cara menggunakannya susah dimengerti saya jadi bingung."},{"jp":"日本製（にほんせい） の 電気（でんき） 製品（せいひん） は こわれにくいので、長（なが） く 使（つか） えます。","id":"Karena Peralatan elektronik buatan Jepang  tidak mudah rusak, jadi bisa digunakan dlam waktu lama."},{"jp":"この れいぞうこは 中が 広いので、そうじしやすくて、気に いっています。","id":"Kulkas ini karena dalamnya luas, jadi mudah dibersihkan, dan saya suka."},{"jp":"A)： この 音楽（おんがく） プレーヤー、どう 思（おも） いますか。","id":"Bagaimana pendapatmu tentang pemutar listrik ini ? B)： いいと 思います。機能"},{"jp":"きのう が かんたんで、使（つか） いやすそうですね。","id":"Menurut saya bagus. Fitur nya sederhana dan sepertinya mudah digunakan."}]},{"t":"N1 と N2 と どちら／どっち が か","exp":"Digunakan saat membandingkan dua hal.","pola":["Pola","N1","と","N2","と","どちら／どっち  が イ／ナ／V か","（ N1 より ）","N2","の","ほう  が  イ／ナA／V"],"ex":[{"jp":"A)： 新（あたら）","id":"しい れいぞうこは、A モデルと B モデル、どっちが いいですか。 Kulkas baru manakah yang bagus, model A atau model B ? B)： ねだんは A モデルの 方"},{"jp":"ほう が 安（やす） いですよ。","id":"Dari segi harga model A lebih murah."},{"jp":"B モデルの 方が 省（しょう）","id":"エネですから、B モデルの 方が いいと思"},{"jp":"おも います。","id":"Karena model B lebih hemat energi, jadi menurut saya model B lebih baik."},{"jp":"B モデルより A モデルの 方が 早（はや）","id":"く とどくので、A モデルにします。 Karena model A bisa dikirim lebih cepat daripada model B, jadi saya pilih model A."}]}],"kaiwa":[{"t":"ネットで","lines":[{"s":"かとう","x":"すみません。"},{"s":"ロイ","x":"かとうさん、どうしましたか。"},{"s":"かとう","x":"うちの れいぞうこの調子 ちょうし が 悪 わる くなって しまったんです。"},{"s":"ロイ","x":"たいへんですね。"},{"s":"かとう","x":"ロイさんは何を 見ているんですか。"},{"s":"ロイ","x":"ネットショッピングの サイトです。"},{"s":"かとう","x":"何か 買うんですか。"},{"s":"ロイ","x":"はい。音楽 おんがく プレーヤーを さがしてます。"},{"s":"ロイ","x":"今、使ってるのが こわれて しまったんです。"},{"s":"かとう","x":"それは こまりましたね。"},{"s":"かとう","x":"ロイさんは よく ネットショッピングを しますか。"},{"s":"ロイ","x":"はい、よく します。店に 行かないで 買い物できますから。"},{"s":"ロイ","x":"かとうさんは？"},{"s":"かとう","x":"私は あまり しません。"},{"s":"かとう","x":"店で 見ないで 買うのは ちょっと しんぱいですから。"},{"s":"ロイ","x":"そうですか。"},{"s":"ロイ","x":"ちょっと れいぞうこ 見ますか。"}]},{"t":"","lines":[{"s":"かとう","x":"ロイさんは よく ネットショッピングを しますか。"},{"s":"ロイ","x":"はい、よく します。店に 行かないで 買い物できますから。"},{"s":"ロイ","x":"かとうさんは？"},{"s":"かとう","x":"私は あまり しません。"},{"s":"かとう","x":"店で 見ないで 買うのは ちょっと しんぱいですから。"},{"s":"ロイ","x":"そうですか。"},{"s":"ロイ","x":"ちょっと れいぞうこ 見ますか。"},{"s":"かとう","x":"はい。"}]},{"t":"どっち？","lines":[{"s":"ロイ","x":"新しい れいぞうこは、これと、これと、どっちが いいですか。"},{"s":"かとう","x":"ねだんは どっちが 安いですか。"},{"s":"ロイ","x":"ねだんは 白い れいぞうこの ほうが 安いです。"},{"s":"かとう","x":"じゃあ、どっちが 省 しょう エネですか。"},{"s":"ロイ","x":"たぶん、赤い れいぞうこだと 思います。"},{"s":"かとう","x":"そうですか。じゃあ、赤い れいぞうこに します。"},{"s":"かとう","x":"あきこさん、これ、どう 思いますか。"},{"s":"あきこ","x":"ちょっと 小さすぎると 思います。"},{"s":"かとう","x":"でも、うちは 家族が 少ないので、だいじょうぶです。"},{"s":"あきこ","x":"ううん…、小さすぎて、使いにくいと 思いますよ。"}]},{"t":"","lines":[{"s":"かとう","x":"あきこさん、これ、どう 思いますか。"},{"s":"あきこ","x":"ちょっと 小さすぎると 思います。"},{"s":"かとう","x":"でも、うちは 家族が 少ないので、だいじょうぶです。"},{"s":"あきこ","x":"ううん…、小さすぎて、使いにくいと 思いますよ。"},{"s":"かとう","x":"そうかもしれませんね。"}]},{"t":"","lines":[{"s":"メッセージ","x":"今日は ありがとう ございました。私は 来月 京都に 行きます。京都に 父と 母が 住んでいます。みなさん、いっしょに 行きませんか？"}]}],"soal":["１．４人は ネットショッピングを よく しますか。（はい O、いいえ X）","２．聞いて、メモを しましょう。メモは 何語でも いいです。","メモ：","「ネットショッピングの アンケート」","アンケートの けっかを 読んで こたえましょう。","（   ）に ことばや すうじを 書きましょう。","① （    ）％の 人が ネットショッピングの けいけんが あります。","②  したくない 人は（    ）％しか いません。"],"ck":{"a":[{"l":"1","n":"195_11_3_2(1)[1]ü^11_3_2(2)[1].mp3","p":"sound/195_11_3_2(1)[1]ü^11_3_2(2)[1].mp3","tr":"195","d":"19ZZA8uigbTGO_1x4ILgE3mVyfG54Pgo0"},{"l":"2","n":"196_11_3_2(1)[2]ü^11_3_2(2)[2].mp3","p":"sound/196_11_3_2(1)[2]ü^11_3_2(2)[2].mp3","tr":"196","d":"1RXrI-2U5a3aC9vAUezOHGypJIOdxuTOU"},{"l":"3","n":"197_11_3_2(1)[3]ü^11_3_2(2)[3].mp3","p":"sound/197_11_3_2(1)[3]ü^11_3_2(2)[3].mp3","tr":"197","d":"1k4Ovdlaf2HEGGKLpKoG6Lqt-GK3Nafg8"},{"l":"4","n":"198_11_3_2(1)[4]ü^11_3_2(2)[4].mp3","p":"sound/198_11_3_2(1)[4]ü^11_3_2(2)[4].mp3","tr":"198","d":"1Nlb952ikXrCmZy4HYk-mf5cnDzXks1G0"},{"l":"5","n":"212_12_3_2(2)[1]ü^12_3_2(3)[1].mp3","p":"sound/212_12_3_2(2)[1]ü^12_3_2(3)[1].mp3","tr":"212","d":"1gukw8CwKbemsDSdkcRf_5c9M2_KT2DfF"},{"l":"6","n":"213_12_3_2(2)[2]ü^12_3_2(3)[2].mp3","p":"sound/213_12_3_2(2)[2]ü^12_3_2(3)[2].mp3","tr":"213","d":"1drgnyiJjfltNjPY-1O7X5ivm2q1KbBlq"},{"l":"7","n":"214_12_3_2(2)[3]ü^12_3_2(3)[3].mp3","p":"sound/214_12_3_2(2)[3]ü^12_3_2(3)[3].mp3","tr":"214","d":"1BhDmfYT7DEI4tcoZUD-sApVu7iHxFtrZ"},{"l":"8","n":"215_12_3_2(2)[4]ü^12_3_2(3)[4].mp3","p":"sound/215_12_3_2(2)[4]ü^12_3_2(3)[4].mp3","tr":"215","d":"1I8HhaUbVv-us0OZGyePZ572kVYyvYSoF"}],"f":["1. Orang 1: O / X","1. Orang 2","1. Orang 3","1. Orang 4","2. Memo lu"],"t":"１．４人は   ネットショッピングを   よく     しますか。（はい   O、いいえ   X）\n\n２．聞いて、メモを   しましょう。メモは       何語でも   いいです。\n\nメモ：","d":"https://drive.google.com/drive/folders/1jjxS02iYJ2K0YULNK46WvUKtm1keR1r3"}},
{"no":24,"title":"れきしとぶんか","target":["Bertanya kepada seseorang dalam grup tur yang sama mengenai apakah kedatangannya ke tempat wisata tersebut adalah yang pertama kalinya","Berbicara secara singkat tentang tempat yang terkenal","Membaca komentar yang tertulis pada buku komentar para pengunjung tempat wisata","Menulis komentar pada buku yang berisikan komentar para pengunjung tempat wisata","Memberitahukan teman secara sederhana tentang gambaran pameran di museum","Berbicara tentang peraturan di museum"],"tips":"24. Pusat Kebudayaan","kotoba":[{"jp":"あしかがよしみつ","id":"Ashikaga Yoshimitsu (tokoh bersejarah)"},{"jp":"いくら","id":"berapa (untuk harga)"},{"jp":"うま","id":"kuda"},{"jp":"おこないます 【おこなう1】","id":"mengadakan/menyelenggarakan"},{"jp":"おわり","id":"selesai"},{"jp":"おわりごろ","id":"sekitar akhir"},{"jp":"かんこうきゃく","id":"wisatawan"},{"jp":"かんむてんのう","id":"Kaisar Kanmu"},{"jp":"ぎおんまつり","id":"Festival Gion (festival yang terkenal di Kyoto)"},{"jp":"きょうことば","id":"dialek Kyoto"},{"jp":"きょうと","id":"Kyoto"},{"jp":"きん","id":"emas"},{"jp":"きんいろ","id":"warna emas"},{"jp":"きんかくじ／きんかく","id":"kuil Kinkaku-ji"},{"jp":"きんぱく","id":"lembaran emas"},{"jp":"けいかく","id":"rencana"},{"jp":"けいかくてき（な）","id":"terencana"},{"jp":"こうこうせい","id":"anak SMA"},{"jp":"ごかぞく（かぞく）","id":"keluarga orang lain"},{"jp":"ごきょうだい（きょうだい）","id":"saudara orang lain"},{"jp":"ごしょ","id":"Gosho (istana Kekaisaran Jepang yang dahulu)"},{"jp":"こんかい","id":"kali ini"},{"jp":"さきます 【さく1】","id":"mekar"},{"jp":"さくら","id":"bunga sakura"},{"jp":"しゅっぱつ（します） （【する3】）","id":"berangkat"},{"jp":"しょうかい（します） （【する3】）","id":"memperkenalkan"},{"jp":"しょうぐん","id":"Shogun (komandan tertinggi dalam kemiliteran)"},{"jp":"しろ","id":"benteng"},{"jp":"せいかつ","id":"hidup/kehidupan"},{"jp":"せいき／～せいき","id":"abad …"},{"jp":"せかい","id":"dunia"},{"jp":"せかいいさん","id":"warisan dunia"},{"jp":"せかいじゅう","id":"seluruh dunia"},{"jp":"たてます（たてものを） 【たてる2】","id":"mendirikan/membangun"},{"jp":"たてもの","id":"bangunan"},{"jp":"たのしみ","id":"kegembiraan/tidak sabar untuk menantikan"},{"jp":"たのしみに します","id":"menantikan"},{"jp":"だれ","id":"siapa"},{"jp":"ちゅうがくせい","id":"murid SMP"},{"jp":"ちゅうしん","id":"tengah"},{"jp":"つれます 【つれる2】","id":"mengajak/membawa"},{"jp":"てき／～てき","id":"<akhiran untuk membentuk adjektiva -NA>"},{"jp":"てら","id":"kuil"},{"jp":"てんのう","id":"kaisar"},{"jp":"とうろく（します） （【する3】）","id":"mendaftar"},{"jp":"とおり","id":"jalan"},{"jp":"とくがわしょうぐん","id":"Shogun Tokugawa (Shogun pada era Edo)"},{"jp":"なかごろ","id":"sekitar tengah"},{"jp":"にぎやか（な）","id":"ramai/meriah"},{"jp":"にじょうじょう","id":"Benteng Nijoo-joo"},{"jp":"にほんてき（な）","id":"ala/tradisi Jepang"},{"jp":"にもつ","id":"barang"},{"jp":"にわ","id":"taman"},{"jp":"はこびます 【はこぶ1】","id":"mengangkut/membawa"},{"jp":"はじめごろ","id":"waktu awal"},{"jp":"はる","id":"musim semi"},{"jp":"ぶっきょう","id":"agama Buddha"},{"jp":"ふんいき","id":"suasana"},{"jp":"まちじゅう","id":"seluruh kota"},{"jp":"まっすぐ（な）","id":"lurus"},{"jp":"れきしてき（な）","id":"bersejarah"},{"jp":"わあ","id":"Wah!"},{"jp":"アイスクリーム","id":"es krim"},{"jp":"いじょう","id":"lebih dari"},{"jp":"イベントカレンダー","id":"kalender acara"},{"jp":"いんしょく","id":"makanan dan minuman"},{"jp":"うさぎ","id":"kelinci"},{"jp":"えいが","id":"film"},{"jp":"えいがかん","id":"bioskop"},{"jp":"えー","id":"ya/mmm…"},{"jp":"ええと／ええっと","id":"hmmm …"},{"jp":"おかね（かね）","id":"uang"},{"jp":"おきます 【おく1】","id":"menaruh/meletakkan"},{"jp":"おちゃ","id":"upacara minum teh"},{"jp":"おまつり（まつり）","id":"perayaan/festival"},{"jp":"おりもの","id":"kain tenunan"},{"jp":"かい／～かい","id":"lantai…(kata bantu bilangan untuk menunjukkan"},{"jp":"がいこくご","id":"bahasa asing"},{"jp":"かえる","id":"katak/kodok"},{"jp":"がっき","id":"alat musik"},{"jp":"がっきてん","id":"pameran (ekshibisi) alat musik"},{"jp":"カフェ","id":"kafe"},{"jp":"カレンダー","id":"kalender"},{"jp":"きもの","id":"kimono (baju tradisional Jepang)"},{"jp":"きんし","id":"dilarang"},{"jp":"コース","id":"kursus"},{"jp":"こちら ini <bentuk santun/formal dari これ, ここ> こんげつ","id":"bulan ini"},{"jp":"サービス","id":"pelayanan"},{"jp":"サイト","id":"situs web"},{"jp":"さかもとりょうま","id":"Sakamoto Ryooma (tokoh sejarah)"},{"jp":"じしょ","id":"kamus"},{"jp":"しゅう","id":"minggu"},{"jp":"ショップ","id":"toko"},{"jp":"しらせます 【しらせる2】","id":"mengumumkan/memberitahukan"},{"jp":"しらべます 【しらべる2】","id":"memeriksa"},{"jp":"すもう","id":"sumo"},{"jp":"ぜひ","id":"bagaimanapun juga (dengan pasti/bersungguh-"},{"jp":"セミナー","id":"seminar"},{"jp":"それで","id":"lalu"},{"jp":"だい／～だい","id":"<kata penggolong untuk mesin dan kendaraan>"},{"jp":"つき","id":"bulan"},{"jp":"てがみ","id":"surat"},{"jp":"でぐち","id":"pintu Keluar"},{"jp":"デジタルとしょかん","id":"perpusatakaan digital"},{"jp":"では","id":"Baiklah, kalau begitu ..."},{"jp":"てん／～てん","id":"pagelaran/ekshibisi"},{"jp":"てんじひん","id":"benda-benda pameran"},{"jp":"とおか","id":"tanggal 10"},{"jp":"としょかん","id":"perpustakaan"},{"jp":"ねんかんパスポート","id":"kartu langganan tahunan"},{"jp":"はくぶつかん","id":"museum"},{"jp":"はります 【はる1】","id":"menempel"},{"jp":"パンフレット","id":"pamflet"},{"jp":"びじゅつかん","id":"gedung kesenian"},{"jp":"ひらがな","id":"hiragana (huruf Jepang)"},{"jp":"ぶし","id":"prajurit"},{"jp":"ブログ","id":"blog"},{"jp":"ぶんかざい","id":"aset budaya"},{"jp":"ポスター","id":"poster"},{"jp":"まい／～まい","id":"<kata penggolong untuk benda datar>"},{"jp":"まいつき","id":"setiap bulan"},{"jp":"まっちゃ","id":"matcha (teh hijau)"},{"jp":"ミュージアム","id":"museum"},{"jp":"ミュージアムショップ","id":"toko-toko di Museum"},{"jp":"もくようび","id":"hari Kamis"},{"jp":"やきもの","id":"tembikar"},{"jp":"ヨーロッパ","id":"Eropa"},{"jp":"ロッカー","id":"loker"},{"jp":"ロビー","id":"lobi"},{"jp":"わりびき","id":"potongan harga/diskon"}],"kanji":[{"k":"京都","r":"きょうと","m":"Kyoto"},{"k":"神社","r":"じんじゃ","m":"Kuil Shinto"},{"k":"お寺","r":"おてら","m":"Kuil Budha/wihara"},{"k":"仏教","r":"ぶっきょう","m":"Agama Budha"},{"k":"歴史","r":"れきし","m":"Sejarah"},{"k":"世界","r":"せかい","m":"Dunia"},{"k":"中心","r":"ちゅうしん","m":"Tengah/pusat"},{"k":"～世紀（８世紀","r":"～せいき（はっせいき）","m":"Abad ～"},{"k":"～的","r":"～てき","m":"Ala/tradisi ～"},{"k":"日本的","r":"にほんてき","m":"Ala/tradisi Jepang"},{"k":"歴史的","r":"れきしてき","m":"Bersejarah"},{"k":"飲食","r":"いんしょく","m":"Makanan dan minuman"},{"k":"禁止","r":"きんし","m":"Dilarang"},{"k":"説明","r":"せつめい","m":"Menjelaskan/menerangkan"},{"k":"道具","r":"どうぐ","m":"Alat/perlengkapan"},{"k":"博物館","r":"はくぶつかん","m":"Museum"},{"k":"必要","r":"ひつよう","m":"Perlu"},{"k":"～階（２階）","r":"～かい（にかい）","m":"Lantai ～"}],"bunpou":[{"t":"(kata tanya) V ～ても、","exp":"Digunakan untuk menyatakan bahwa hal tersebut berlaku untuk semua kasus tanpa kecuali.","pola":["Pola","( kata tanya )","V ～て＋も、","S"],"ex":[{"jp":"京都（きょうと） は どこに 行っても、おみやげの 店（みせ） が あります。","id":"Di Kyoto, kamu pergi kemanapun ada toko souvenir."},{"jp":"この レストランは 何を 食べても おいしいです。","id":"Di restoran ini makan apapun enak."},{"jp":"京都（きょうと） は 世界中（せかいじゅう） の 人に 人気（にんき） が あります。だれに 聞（き） いても、いちど 行ってみ たいと 言（い） います。","id":"Kyoto popular dikalangan orang-orang di seluruh dunia. Bertanya kepada siapapun. Mereka akan mengatakan ingin mengunjunginya setidaknya sekali."}]},{"t":"N （人）と N （すじ）で","exp":"Digunakan saat menyebutkan dengan siapa dan berapa banyak dari kalian yang melakukan tindakan tersebut.","pola":["Pola","N ( orang )","と","N ( angka )","で"],"ex":[{"jp":"兄（あに） と 2 人（ふたり） で 旅行（りょこう） に 行きました。","id":"Pergi jalan-jalan berdua bersama kakak laki-laki saya."},{"jp":"まえは、母（はは） と 2 人で 来（き） ましたが、こんかいは 1 人で 観光（かんこう） します。","id":"Sebelumnya, saya datang berdua bersama ibu, tapi kali ini saya berwisata sendiri."},{"jp":"家族 4 人で 食事します。","id":"Saya akan makan-makan keluarga berempat."},{"jp":"今日は 友だち 2 人と 京都に 来ました。3 人で 京都を 楽しみます。","id":"Hari ini, saya Bersama dua teman saya akan datang ke Kyoto. Kami akan bersenang- senang di Kyoto bertiga."}]},{"t":"V ～ うけみ ( kata kerja pasif )","exp":"Digunakan saat menjelaskan keadaan.","pola":["Pola","N １","は／が","（N２ によって）","V ～うけみ","【kata kerja pasif うけみ】","グループ","ますけい","うけみけい","かいます      わ","まちます      た","かえります     ら","のみます      ま    れます","よびます      ば","おきます      か","いそぎます     が","かえします     さ","かわれます","またれます","かえられます","のまれます","よばれます","おかれます","いそがれます","かえされます","たべます","ねます       られます","みます","たべられます","ねられます","みられます","きます","します","こられます","されます"],"ex":[{"jp":"この お寺（てら） は 14世紀（せいき） に しょうぐんによって たてられました。","id":"Kuil ini dibangun pada abad ke-14 oleh shogun."},{"jp":"毎年（まいとし） 7 月に 有名（ゆうめい） な 祇園（ぎおん） 祭（まつり） が おこなわれます。","id":"Festival Gion yang terkenal diadakan pada bulan 7 setiap tahun."},{"jp":"この 店（みせ） では むかしから この おかしが つくられています。","id":"Camilan ini diproduksi di toko ini dari dulu."}]},{"t":"S （ふつうけい） そうです","exp":"Digunakan saat menyampaikan informasi yang dibaca atau didengar oleh pembicara.","pola":["Pola","S （ふつうけい）","そうです"],"ex":[{"jp":"この 絵（え） は とても 有名（ゆうめい） だそうです。","id":"Lukisan ini katanya sangat terkenal"},{"jp":"これは とても 古（ふる） くて、だれが かいたか わからないそうです。","id":"Ini sangat antik, katanya tidak ada yang tau siapa yang melukisnya"},{"jp":"この おりものは 今から 500 年ぐらい前（まえ） に 作（つく） られたそうです。","id":"Kain ini katanya dibuat sekitar 500 tahun yang lalu ."}]},{"t":"V ～る／ N の ために、","exp":"Digunakan saat menyatakan tujuan suatu tindakan.","pola":["Pola","V ～る","N ＋ の","ために、","S"],"ex":[{"jp":"つかれた 人が 休（やす） むために、いろいろな ところに いすが あります。","id":"Ada kursi di berbagai tempat, untuk orang-orang yang lelah beristirahat."},{"jp":"これは ヨーロッパに ゆしゅつするために、作（つく） られました。","id":"Ini dibuat untuk diekspor ke Eropa."},{"jp":"大（おお） きい にもつを 持（も） っている 人の ために、ロッカーが あります。","id":"Tersedia loker untuk orang yang membawa barang bawaan besar."}]},{"t":"V ～て あります","exp":"Digunakan saat menyatakan kondisi setelah seseorang sengaja melakukan suatu tindakan.","pola":["Pola","（ N  が ）","V ～て","あります"],"ex":[{"jp":"出口（でぐち） の 近（ちか） くに ポスターが はってあります。","id":"Poster digantung didekat pintu keluar."},{"jp":"A)： あ、ここは 飲（の） み物、だめですよ。あそこに 飲食（いんしょく） 禁止（きんし） と 書（か） いてありま すよ。","id":"Ah, Maaf? Minuman tidak diperbolehkan di sini. Di sana tertulis tidak boleh membawa makananatau minuman. B)： すみません。 Maaf."},{"jp":"受付（うけつけ） にイベントカレンダーがおいてあります。","id":"Ada kalender acara di resepsionis."}]},{"t":"V ～た まま です","exp":"Digunakan untuk menyatakan bahwa suatu kondisi terus berlanjut tanpa perubahan.","pola":["Pola","V ～た","ままです"],"ex":[{"jp":"ドアが あいたままです。","id":"Pintu dibiarkan terbuka."},{"jp":"A)： プリンターの スイッチが ついたままですよ。帰る まえに、きって く ださいね。","id":"Printer masih menyala. Tolong matikan sebelum pulang. B)： わかりました。 Ya saya mengerti."},{"jp":"まどを あけたまま（で）、帰らないで ください。","id":"Jangan pulang dengan jendela terbuka."}]}],"kaiwa":[{"t":"京都ツアー ①","lines":[{"s":"かとう","x":"京都は はじめてですか。"},{"s":"ジェームズ","x":"はい、はじめてです。"},{"s":"リサ","x":"私は 2 回目です。去年の 春、来ました。"},{"s":"かとう","x":"そうですか。どうでしたか。"},{"s":"リサ","x":"さくらが とても きれいでした。"},{"s":"かとう","x":"京都は いつ 来ても 自然 しぜん が きれいですよ。"},{"s":"リサ","x":"はい、今日も 楽しみです。"},{"s":"ジェームズ","x":"かとうさん、この あたりは 日本的で、きれいですね。"},{"s":"かとう","x":"はい。この あたりは 祇園と いう ところです。 ぎ お ん まいこさんの 町として、よく 知られています。"},{"s":"ジェームズ","x":"そうですか。友だちから 聞いたことが あります。"},{"s":"かとう","x":"ここから いい 写真が とれますよ。よかったら、写真を とって ください。"}]},{"t":"","lines":[{"s":"ジェームズ","x":"かとうさん、この あたりは 日本的 にほんてき で、きれいですね。"},{"s":"かとう","x":"はい。この あたりは 祇園 ぎおん と いう ところです。 まいこさんの 町として、よく 知られています。"},{"s":"ジェームズ","x":"そうですか。友だちから 聞いたことが あります。"},{"s":"かとう","x":"ここから いい 写真が とれますよ。よかったら、写真を とって ください。"}]},{"t":"京都ツアー ②","lines":[{"s":"ロイ","x":"これ、おもしろいですね。"},{"s":"かとう","x":"はい、これは 有名な 絵です。こくほうだそうです。"},{"s":"ロイ","x":"いつごろ かかれた ものですか。"},{"s":"かとう","x":"16世紀 せいき に かかれたそうです。"},{"s":"ロイ","x":"そうですか。すごいですね。"},{"s":"リサ","x":"この 絵、きれいですね。写真、とっても いいですか。"},{"s":"かとう","x":"ごめんなさい。写真は だめです。あそこに さつえい禁止と 書いて ありますから。"},{"s":"リサ","x":"そうですか。ざんねんです。"},{"s":"かとう","x":"すみません。"}]}],"soal":["１．（１）４人は 京都に はじめて 来ましたか。何回目ですか。","（２）今日は 何人で きましたか。","２．博物館の スタッフは お客さんに 話を きいて、どんな サービズをしょ","うかいしましたか。","「むかしの 京都」","ぶんを 読んで こたえましょう。"],"ck":{"a":[{"l":"1","n":"226_13_2_3(1)[1]_hose_san.mp3","p":"sound/226_13_2_3(1)[1]_hose_san.mp3","tr":"226","d":"1yk90jrCIDg1x0RTm5KSeUMQcIDMOWLki"},{"l":"2","n":"227_13_2_3(1)[2]_joi_san.mp3","p":"sound/227_13_2_3(1)[2]_joi_san.mp3","tr":"227","d":"1LgnbcBffTbNnYDnO94urZYxUcjsZmtlw"},{"l":"3","n":"228_13_2_3(1)[3]_yamada_san.mp3","p":"sound/228_13_2_3(1)[3]_yamada_san.mp3","tr":"228","d":"1MhTCGQjeAP1C0gvsceE1aforA10MNNoE"},{"l":"4","n":"229_13_2_3(1)[éS]_pauro_san.mp3","p":"sound/229_13_2_3(1)[éS]_pauro_san.mp3","tr":"229","d":"1ZY854ZHuKA1wjJM8QWg2bYAGStYSZPSh"},{"l":"5","n":"247_14_3_2(2)[1]ü^14_3_2(3)[1].mp3","p":"sound/247_14_3_2(2)[1]ü^14_3_2(3)[1].mp3","tr":"247","d":"1xMIvB-ZPJ2t1E0JcZUYjExaRFkQBU1Um"},{"l":"6","n":"248_14_3_2(2)[2]ü^14_3_2(3)[2].mp3","p":"sound/248_14_3_2(2)[2]ü^14_3_2(3)[2].mp3","tr":"248","d":"1prOR1Dbgs7Tj7oFUePMjusGF7RrDg53E"},{"l":"7","n":"249_14_3_2(2)[3]ü^14_3_2(3)[3].mp3","p":"sound/249_14_3_2(2)[3]ü^14_3_2(3)[3].mp3","tr":"249","d":"1zI4XTsoKFMCYeEFyegOC6k4Yzvm6MOa5"},{"l":"8","n":"250_14_3_2(2)[4]ü^14_3_2(3)[4].mp3","p":"sound/250_14_3_2(2)[4]ü^14_3_2(3)[4].mp3","tr":"250","d":"1elnO563EvlcUqx7L933MVA_t7ktVg4zx"}],"f":["(1) ホセさん: ke 京都 berapa kali","(1) ジョイさん","(1) やまださん","(1) パウロさん","(2) ホセさん: huruf a–d","(2) ジョイさん","(2) やまださん","(2) パウロさん"],"t":"かとう   ：すみません。\n\n１．（１）４人は   京都に   はじめて   来ましたか。何回目ですか。\n\n（２）今日は   何人で   きましたか。","d":"https://drive.google.com/drive/folders/1fMVtMV1rg3ztDM_vIXP4dIrlbhk9ZxeV"}},
{"no":25,"title":"せいかつ と エコ","target":["Menemukan hal yang tidak baik bagi lingkungan serta memperingatkan hal tersebut","Berbicara tentang kegiatan ramah lingkungan yang dilakukan oleh diri sendiri","Berbicara tentang hal yang dilakukan untuk memanfaatkan barang bekas","Berbicara tentang barang yang dibuat dengan mendaur ulang barang yang sudah tidak terpakai lagi"],"tips":"25. Pemilahan Sampah","kotoba":[{"jp":"あけます 【あける2】","id":"buka/terbuka"},{"jp":"あびます 【あびる2】","id":"mandi"},{"jp":"あぶら","id":"minyak"},{"jp":"エコ","id":"ramah lingkungan"},{"jp":"エコかつどう","id":"kegiatan ramah lingkungan"},{"jp":"オフィス","id":"kantor"},{"jp":"おんど","id":"temperatur"},{"jp":"かいぎ","id":"rapat"},{"jp":"かいぎしつ","id":"ruang rapat"},{"jp":"かいだん","id":"tangga"},{"jp":"かつどう","id":"aktivitas"},{"jp":"かばん","id":"tas"},{"jp":"きります（スイッチを） 【きる1】","id":"mematikan (off)"},{"jp":"グリーンカーテン","id":"tirai hijau"},{"jp":"グリーンルーフ","id":"atap hijau (dengan tanaman)"},{"jp":"けします 【けす1】","id":"mematikan (off)"},{"jp":"コピー","id":"fotokopi"},{"jp":"コピーき","id":"mesin fotokopi"},{"jp":"ごみ","id":"sampah"},{"jp":"コンポスト","id":"kompos"},{"jp":"さげます 【さげる2】","id":"menurunkan"},{"jp":"しめます 【しめる2】","id":"menutup"},{"jp":"シャワー","id":"mandi dengan air pancuran (shower)"},{"jp":"スイッチ","id":"sakelar"},{"jp":"すてます 【すてる2】","id":"membuang"},{"jp":"ソーラーパネル","id":"panel tenaga surya"},{"jp":"だいどころ","id":"dapur"},{"jp":"ちゅうい（します） （【する3】）","id":"memperingatkan"},{"jp":"できるだけ","id":"sedapat mungkin"},{"jp":"てん／～てん","id":"poin/nilai"},{"jp":"でんきじどうしゃ","id":"mobil listrik"},{"jp":"ど／～ど","id":"… derajat (untuk temperatur)"},{"jp":"ながします 【ながす1】","id":"mengalirkan/membuang (cairan)"},{"jp":"なるほど","id":"pantas/memang benar (ujaran ketika memahami"},{"jp":"はし","id":"sumpit"},{"jp":"バッグ","id":"tas"},{"jp":"ふくろ","id":"kantong plastik"},{"jp":"ふゆ","id":"musim dingin"},{"jp":"プリンター","id":"alat pencetak (printer)"},{"jp":"へらします 【へらす1】","id":"mengurangi"},{"jp":"まど","id":"jendela"},{"jp":"むだ（な）","id":"mubazir/sia-sia"},{"jp":"むだに します","id":"menyia-nyiakan"},{"jp":"メモ","id":"catatan"},{"jp":"もったいない","id":"sia-sia"},{"jp":"やくに たちます","id":"berguna/bermanfaat"},{"jp":"よごします 【よごす1】","id":"mengotori"},{"jp":"わけます 【わける2】","id":"memisahkan"},{"jp":"わりばし","id":"sumpit kayu (sekali pakai)"},{"jp":"あお","id":"biru"},{"jp":"あきます 【あきる2】","id":"bosan"},{"jp":"あな","id":"lubang"},{"jp":"いります 【いる1】","id":"perlu/butuh"},{"jp":"いろ","id":"warna"},{"jp":"うります 【うる1】","id":"menjual"},{"jp":"エプロン","id":"celemek"},{"jp":"おんなのこ","id":"anak perempuan"},{"jp":"かげつ","id":"…bulan (lamanya dalam bulan)"},{"jp":"かします 【かす1】","id":"meminjamkan"},{"jp":"かわります 【かわる1】","id":"berubah"},{"jp":"かんがえ","id":"ide/pemikiran"},{"jp":"きいろ","id":"kuning"},{"jp":"くつした","id":"kaus kaki"},{"jp":"ゲームソフト","id":"perangkat lunak permainan (game software)"},{"jp":"ごぜんちゅう","id":"sepanjang pagi hari"},{"jp":"ジーンズ","id":"denim/jeans"},{"jp":"しつれい（します） （【する3】）","id":"tidak sopan (Maaf/Permisi )"},{"jp":"しゅうり（します） （【する3】）","id":"memperbaiki"},{"jp":"しゅっちょう","id":"dinas luar"},{"jp":"しんぶんし","id":"kertas koran"},{"jp":"スーツケース","id":"koper"},{"jp":"スカーフ","id":"syal"},{"jp":"タオル","id":"handuk"},{"jp":"ちょうど","id":"tepat/pas"},{"jp":"ちょうど いい","id":"sesuai/pas"},{"jp":"てぶくろ","id":"sarung tangan"},{"jp":"トイレットペーパー","id":"tisu toilet"},{"jp":"にんぎょう","id":"boneka"},{"jp":"ねんかん／～ねんかん","id":"tahunan"},{"jp":"はらいます 【はらう1】","id":"membayar"},{"jp":"ひろいます 【ひろう1】","id":"memungut"},{"jp":"ブラウス","id":"blus"},{"jp":"フリーマーケット","id":"pasar loak"},{"jp":"ペットボトル","id":"botol plastik"},{"jp":"みずしま／みずしまさん","id":"Mizushima/Bapak Mizushima/Ibu Mizushima"},{"jp":"もりかわ／もりかわさん","id":"Morikawa/Bapak Morikawa/Ibu Morikawa"},{"jp":"やぶれます 【やぶれる2】","id":"sobek"},{"jp":"やまもと／やまもとさん","id":"Yamamoto/Bapak Yamamoto/Ibu Yamamoto"},{"jp":"よう／～よう","id":"untuk ... (guna)"},{"jp":"よごれます 【よごれる2】","id":"kotor"},{"jp":"らいげつ","id":"bulan depan"},{"jp":"リサイクル","id":"daur ulang"},{"jp":"リサイクルショップ","id":"toko barang bekas"},{"jp":"レンタルショップ","id":"toko penyewaan"}],"kanji":[{"k":"油","r":"あぶら","m":"Minyak"},{"k":"紙","r":"かみ","m":"Kertas"},{"k":"温度","r":"おんど","m":"Temperature"},{"k":"活動","r":"かつどう","m":"Aktivitas"},{"k":"会議室","r":"かいぎしつ","m":"Ruang rapat"},{"k":"寒い","r":"さむい","m":"Dingin"},{"k":"出します","r":"だします","m":"Memberikan"},{"k":"～度（28 度）","r":"～ど（にじゅうはちど）","m":"～ derajat (temperature)"},{"k":"～点（100 点） ～てん（ひゃくてん）","r":"","m":"Poin/nilai"},{"k":"服","r":"ふく","m":"Pakain"},{"k":"自転車","r":"じてんしゃ","m":"Speda"},{"k":"自動車","r":"じどうしゃ","m":"Mobil"},{"k":"売ります","r":"うります","m":"Menjual"},{"k":"貸します","r":"かします","m":"Meminjamkan"},{"k":"返します","r":"かえします","m":"Mengembalikan"},{"k":"変わります","r":"かわります","m":"Berubah"},{"k":"～用","r":"～よう","m":"Untuk ～"},{"k":"子ども用","r":"こどもよう","m":"Untuk anak-anak"}],"bunpou":[{"t":"V ～る／ない ように しています","exp":"Digunakan saat berusaha untuk melakukan suatu hal  secara rutin yang sebelumnya jarang dilakukan atau bahkan tidak pernah.","pola":["Pola","V ～る","V ～ない","ように しています"],"ex":[{"jp":"私は 買い物の とき、自分（じぶん） の バッグを 持（も） っていくように しています。","id":"Saya berusaha membawa tas sendiri saat berbelanja."},{"jp":"スーパーの ふくろを できるだけ もらわないように しています。","id":"Saya berusaha sebisa mungkin untuk tidak menerima kantong plastic supermarket."},{"jp":"私は むだな コピーを しないように しています。","id":"Saya berusaha untuk tidak memfotocopy yang tidak perlu."}]},{"t":"V ～る のに","exp":"Digunakan saat menyatakan tujuan/fungsi dari sebuah topik/subjek.","pola":["Pola","N  は","V ～る","のに","いいです","つかいます","やくにたちます","……"],"ex":[{"jp":"エコバッグは、ごみを へらすのに いいです。","id":"Tas ramah lingkungan baik untuk mengurangi limbah."},{"jp":"この ふくろは ごみを 入れるのに 使います。","id":"Tas ini digunakan untuk menampung sampah."},{"jp":"グリーンカーテンは へやの 温度を さげるのに やくに たちます。","id":"Dinding hijau bermanfaat untuk menurunkan suhu ruangan."}]},{"t":"V （かのうけい）～なくなりました","exp":"Digunakan saat mengatakan sesuatu yang tidak bisa dilakukan lagi.","pola":["Pola","V （かのうけい）","なくなりました"],"ex":[{"jp":"この服が着られなくなりました。","id":"saya tidak bisa lagi memakai pakaian ini."},{"jp":"バッグが やぶれて 使えなくなったので、来週  新しいのを 買いに 行 きます。","id":"Karena tas nya sobek dan tidak bisa lagi digunakan, minggu depan saya akan pergi membeli yang baru."},{"jp":"サイズが 変わって、スカートが はけなく なったので、妹に あげま した。","id":"Karena ukurannya berubah dan rok nya tidak bisa lagi dipakai, saya memberikannya kepada adik perempuan saya."}]},{"t":"S１ ～たら、 S2","exp":"Digunakan saat menyatakan apa yang akan dilakukan seseorang dalam kondisi tertentu.","pola":["Pola","S１ ～たら、","S２"],"ex":[{"jp":"くつしたが はけなく なったら、もったいないけど、すてます。","id":"Kalau kaus kaki nya tidak bisa lagi dipakai, saya akan membuangnya meskipun sayang sekali."},{"jp":"スーツケースが ひつように なったら、レンタルショップで 借（か） ります。","id":"Kalau saya membutuhkan koper, saya akan meminjamnya dari toko penyewaan."},{"jp":"A)： 電気（でんき） 製品（せいひん） が こわれたら、どうしますか。","id":"Apa yang Anda lakukan ketika alat-alat listrik rusak? B)： しゅうりして 使"},{"jp":"つか います。","id":"Saya memperbaiki dan menggunakannya."}]},{"t":"N１ を N2 にします","exp":"Digunakan ketika mengatakan bahwa suatu hal diubah menjadi hal lain.","pola":["Pola","N １","を","N ２","に します"],"ex":[{"jp":"着（き） られなくなった ブラウスを スカーフに しました。","id":"Saya mengubah blus yang sudah tidak bisa saya pakai lagi menjadi syal."},{"jp":"はけなくなった ジーンズを ぼうしに しました。","id":"Saya mengubah jeans yang sudah tidak bisa dipakai lagi menjadi topi."},{"jp":"A)： すてきな スカートですね。","id":"Rok yang bagus ya. B)： ありがとうございます。古"},{"jp":"ふる い きものを スカートに したんです。","id":"Terimakasih. Saya telah mengubah kimono yang dulu menjadi rok ini."}]},{"t":"N１ が N ２ に なります","exp":"Digunakan ketika mengatakan bahwa suatu hal diubah menjadi hal lain.","pola":["Pola","N １","が","N ２","に なります"],"ex":[{"jp":"きものが かさに なりました。","id":"Kimono berubah menjadi payung."},{"jp":"しんぶんしが トイレットペーパーに なりました。","id":"Surat kabar berubah menjadi kertas toilet."},{"jp":"ネクタイが バッグに なりました。","id":"Dasi berubah menjadi tas."}]}],"kaiwa":[{"t":"いろいろなえエコ活動","lines":[{"s":"先生","x":"会議 かいぎ は もう 終わりましたか。"},{"s":"ジェームズ","x":"はい、終わりました。"},{"s":"先生","x":"会議室 かいぎしつ の エアコンが ついたままですよ。"},{"s":"ジェームズ","x":"すみません。けすのを わすれました。すぐ けします。"},{"s":"先生","x":"気を つけて くださいね。"},{"s":"ジェームズ","x":"今日、いろいろな エコかつどうを 見ました。"},{"s":"ジェームズ","x":"あきこさんは、どんな エコかつどうを してますか。"},{"s":"あきこ","x":"買い物の とき、自分の バッグを 持っていくように してますよ。"},{"s":"ジェームズ","x":"そうですか。私も エコバッグ、持っていきます。"},{"s":"ジェームズ","x":"スーパーの ふくろを できるだけ もらわないように してます。"},{"s":"あきこ","x":"エコバッグは ごみを へらすのに いいですからね。"},{"s":"ジェームズ","x":"そうですね。"}]},{"t":"","lines":[{"s":"ジェームズ","x":"今日、いろいろな エコかつどうを 見ました。"},{"s":"あきこ","x":"へえ。"},{"s":"ジェームズ","x":"あきこさんは、どんな エコかつどうを してますか。"},{"s":"あきこ","x":"買い物の とき、自分の バッグを 持っていくように してますよ。"},{"s":"ジェームズ","x":"そうですか。私も エコバッグ、持っていきます。"},{"s":"ジェームズ","x":"スーパーの ふくろを できるだけ もらわないように してます。"},{"s":"あきこ","x":"エコバッグは ごみを へらすのに いいですからね。"},{"s":"ジェームズ","x":"そうですね。"}]},{"t":"リサイクル","lines":[{"s":"ロイ","x":"リサさんは、服 ふく が 着 き られなく なったら、どう しますか。"},{"s":"リサ","x":"私は フリーマーケットで 売ります。"},{"s":"ロイ","x":"フリーマーケットですか。"},{"s":"リサ","x":"ええ。近 ちか くの こうえんで ときどき やっているんです。知らない 人 と 話せて 楽しいですよ。"},{"s":"ロイ","x":"それは いいですね。"},{"s":"ロイ","x":"すてきな スカートですね。"},{"s":"あきこ","x":"ありがとう。古い きものを スカートに したんです。"},{"s":"ロイ","x":"へえ。前は きものだったんですか。"},{"s":"あきこ","x":"ええ。もったいないので スカートに したんです。"},{"s":"ロイ","x":"みなさん。シャツを エコバッグに しました。"},{"s":"あきこ","x":"すてきですね。いいと 思います。"}]},{"t":"","lines":[{"s":"ロイ","x":"すてきな スカートですね。"},{"s":"あきこ","x":"ありがとう。古い きものを スカートに したんです。"},{"s":"ロイ","x":"へえ。前は きものだったんですか。"},{"s":"あきこ","x":"ええ。もったいないので スカートに したんです。"},{"s":"ロイ","x":"きものを スカートに。"}]},{"t":"","lines":[{"s":"ロイ","x":"みなさん。シャツを エコバッグに しました。"},{"s":"あきこ","x":"すてきですね。いいと 思います。"},{"s":"リサ","x":"私も ほしいです。"}]}],"soal":["１．何か エコ活動を していますか。","２．かいわを 聞いて、どう しますか。","３．前は きものでしたか。（はい O, いいえ X）","「売ります ．あげます」","メッセージを 読んで こたえましょう。どの 自転車に しますか。（   ）"],"ck":{"a":[{"l":"1","n":"261_15_3_2(1)[1]ü^15_3_2(2)[1].mp3","p":"sound/261_15_3_2(1)[1]ü^15_3_2(2)[1].mp3","tr":"261","d":"11hNdwnQGzX65VR4X-orPkkY2POesN2zi"},{"l":"2","n":"262_15_3_2(1)[2]ü^15_3_2(2)[2].mp3","p":"sound/262_15_3_2(1)[2]ü^15_3_2(2)[2].mp3","tr":"262","d":"1OE2ilo5dvFdRBTX--9jrg7fuTNoY81Im"},{"l":"3","n":"263_15_3_2(1)[3]ü^15_3_2(2)[3].mp3","p":"sound/263_15_3_2(1)[3]ü^15_3_2(2)[3].mp3","tr":"263","d":"1P4SZ9Or8wlPaO6z2WtUDGfxAC1kK9dnr"},{"l":"4","n":"264_15_3_2(1)[4]ü^15_3_2(2)[4].mp3","p":"sound/264_15_3_2(1)[4]ü^15_3_2(2)[4].mp3","tr":"264","d":"1uaS_3HJmcKRAlmg8dpH9yuL36IMsOXjy"},{"l":"5","n":"273_16_2_3(1)[1]ü^16_2_3(2)[1].mp3","p":"sound/273_16_2_3(1)[1]ü^16_2_3(2)[1].mp3","tr":"273","d":"1JWPaFpc797ZP4x2OXrmad3lg6rfAfWap"},{"l":"6","n":"274_16_2_3(1)[2]ü^16_2_3(2)[2].mp3","p":"sound/274_16_2_3(1)[2]ü^16_2_3(2)[2].mp3","tr":"274","d":"1XEwTQpxSkumbsfVtia0fELqELph-ckjJ"},{"l":"7","n":"275_16_2_3(1)[3]ü^16_2_3(2)[3].mp3","p":"sound/275_16_2_3(1)[3]ü^16_2_3(2)[3].mp3","tr":"275","d":"17ChCjjJ79IeeHwA623O3Vp_YXA2bgy5f"},{"l":"8","n":"276_16_2_3(1)[4]ü^16_2_3(2)[4].mp3","p":"sound/276_16_2_3(1)[4]ü^16_2_3(2)[4].mp3","tr":"276","d":"1ds6Te_7aEootzDEeRPn4x22lUmgbbWNF"},{"l":"9","n":"279_16_3_2(1)_mae_wa[1]ü`[4].mp3","p":"sound/279_16_3_2(1)_mae_wa[1]ü`[4].mp3","tr":"279","d":"1Bg-7_IWQgoRCgN_vH-ok4RYEdIIAhe6p"}],"f":["1. Orang 1: O/X + kegiatan ekonya","1. Orang 2","1. Orang 3","1. Orang 4","2. Nanti mau ngapain","3. O / X"],"t":"１．何か   エコ活動を   していますか。\n\n２．かいわを   聞いて、どう   しますか。\n\n３．前は   きものでしたか。（はい   O,   いいえ X）","d":"https://drive.google.com/drive/folders/1arJaAzsPRM_JeIxZPSPcHTp-aqELguAV"}},
{"no":26,"title":"じんせい","target":["Mengatakan hal-hal yang Anda ketahui tentang orang terkenal","Mengatakan bagaimana Anda menjadi suka kepada seseorang yang terkenal","Melakukan presentasi sederhana tentang orang terkenal yang berasal dari negara Anda sambil melihat catatan","Berbicara tentang kenangan pada masa kanak-kanak / sewaktu masih bersekolah","Berbicara tentang hal-hal baru yang Anda mulai di dalam kehidupan serta bagaimana perubahan yang terjadi setelah itu"],"tips":"26. Wadaiko","kotoba":[{"jp":"あきはばら","id":"Akihabara"},{"jp":"あさくさ","id":"Asakusa"},{"jp":"アルル","id":"Arles"},{"jp":"えほん","id":"buku bergambar"},{"jp":"おおきな","id":"besar"},{"jp":"おもいだします 【おもいだす1】","id":"mengingat"},{"jp":"オリンピック","id":"olimpiade"},{"jp":"おんがくか","id":"musisi"},{"jp":"か／～か","id":"pe- (penulis)/(pengarang)"},{"jp":"がか","id":"pelukis"},{"jp":"かしゅ","id":"penyanyi"},{"jp":"きょうみを もちます（～に）","id":"tertarik pada…"},{"jp":"きんメダル","id":"medali emas"},{"jp":"くろう（します） （【する3】）","id":"berjuang/bersusah payah"},{"jp":"げいじゅつか","id":"seniman"},{"jp":"こうこう","id":"sekolah menengah atas (SMA)"},{"jp":"こうじょう","id":"pabrik"},{"jp":"コーチ","id":"pelatih"},{"jp":"サッカー","id":"sepak bola"},{"jp":"じこ","id":"kecelakaan"},{"jp":"じつぎょうか","id":"pengusaha/wiraswasta"},{"jp":"しゅしょう","id":"Perdana Menteri"},{"jp":"しょう","id":"penghargaan"},{"jp":"じょゆう","id":"aktris/pemain film wanita"},{"jp":"じんせい","id":"kehidupan manusia"},{"jp":"しんぶん","id":"koran/surat kabar"},{"jp":"すいえい","id":"renang"},{"jp":"せいじか","id":"politikus"},{"jp":"せんしゅ","id":"atlet"},{"jp":"せんもん","id":"keahlian/spesialisasi"},{"jp":"そつぎょう（します） （【する3】）","id":"lulus"},{"jp":"だいがくいん","id":"pascasarjana"},{"jp":"だいとうりょう","id":"presiden"},{"jp":"たしか","id":"kalau tidak salah"},{"jp":"たやま／たやまさん","id":"Tayama/Bapak Tayama/Ibu Tayama"},{"jp":"ちゅうごくご","id":"bahasa Mandarin"},{"jp":"テレビ","id":"televisi"},{"jp":"なくなります 【なくなる1】","id":"meninggal dunia"},{"jp":"ニュース","id":"berita"},{"jp":"はいゆう","id":"aktor"},{"jp":"ピアノ","id":"piano"},{"jp":"ひきます 【ひく1】","id":"bermain musik"},{"jp":"ビジネス","id":"bisnis"},{"jp":"びっくりします 【びっくりする3】","id":"terkejut/kaget"},{"jp":"ぼうえき","id":"perdagangan"},{"jp":"ぼうえきがいしゃ","id":"perusahaan dagang"},{"jp":"ほんとう","id":"benar/sungguh"},{"jp":"まずしい","id":"miskin"},{"jp":"マレーシア","id":"Malaysia"},{"jp":"マレーシアご","id":"bahasa Malaysia"},{"jp":"みずの／みずのさん","id":"Mizuno/Bapak Mizuno/Ibu Mizuno"},{"jp":"みなみ","id":"selatan"},{"jp":"メダル","id":"medali"},{"jp":"やめます 【やめる2】","id":"berhenti/pensiun"},{"jp":"ゆずります 【ゆずる1】","id":"meneruskan/menyerahkan"},{"jp":"ゆっくりします 【ゆっくりする3】","id":"beristirahat/rileks"},{"jp":"ゆみ／ゆみさん","id":"Yumi/Nona Yumi"},{"jp":"ラーメン","id":"mi ramen"},{"jp":"りこん（します） （【する3】）","id":"bercerai"},{"jp":"りゅうがくせい","id":"siswa asing/mahasiswa asing/pelajar asing"},{"jp":"あかい","id":"merah"},{"jp":"えらびます 【えらぶ1】","id":"memilih"},{"jp":"おきます 【おきる2】","id":"bangun"},{"jp":"おそい（おそく）","id":"larut/lambat"},{"jp":"かなしい","id":"sedih"},{"jp":"かなり","id":"lumayan"},{"jp":"クラス","id":"kelas"},{"jp":"ゲーム","id":"pertandingan"},{"jp":"こうはい","id":"adik kelas"},{"jp":"さくぶん","id":"karangan"},{"jp":"さそいます 【さそう1】","id":"mengajak"},{"jp":"ざんぎょう","id":"lembur"},{"jp":"しかります 【しかる1】","id":"memarahi"},{"jp":"しにます 【しぬ1】","id":"meninggal"},{"jp":"しゅうしょく（します） （【する3】）","id":"memperoleh pekerjaan"},{"jp":"しょうがっこう","id":"sekolah dasar (SD)"},{"jp":"スピーチ","id":"pidato"},{"jp":"せんぱい","id":"kakak kelas/senior"},{"jp":"たけし／たけしさん","id":"Takeshi/Bapak Takeshi"},{"jp":"たのみます 【たのむ1】","id":"meminta bantuan"},{"jp":"チーム","id":"tim/regu"},{"jp":"テスト","id":"tes/ujian"},{"jp":"どうして","id":"kenapa"},{"jp":"とおい","id":"jauh"},{"jp":"とおく","id":"yang jauh"},{"jp":"とし","id":"usia"},{"jp":"とります（としを） 【とる1】","id":"bertambah tua/menua"},{"jp":"ねむい","id":"mengantuk"},{"jp":"はずかしい","id":"malu"},{"jp":"バラ","id":"bunga mawar"},{"jp":"ひどい","id":"kejam/keterlaluan"},{"jp":"ほめます 【ほめる2】","id":"memuji"},{"jp":"まちあわせ","id":"janji bertemu"},{"jp":"まよいます 【まよう1】","id":"tersesat/kehilangan arah"},{"jp":"もじ","id":"huruf"},{"jp":"よる","id":"malam"},{"jp":"リーダー","id":"pemimpin"}],"kanji":[{"k":"人生","r":"じんせい","m":"Kehidupan manusia"},{"k":"歌手","r":"かしゅ","m":"Penyanyi"},{"k":"選手","r":"せんしゅ","m":"Atlet"},{"k":"画家","r":"がか","m":"Pelukis"},{"k":"作家","r":"さっか","m":"Penulis"},{"k":"入学","r":"にゅうがく","m":"Masuk sekolah"},{"k":"卒業","r":"そつぎょう","m":"Lulus"},{"k":"病気","r":"びょうき","m":"Sakit"},{"k":"若い","r":"わかい","m":"Muda"},{"k":"生まれます","r":"うまれます","m":"Lahir/melahirkan"},{"k":"思い出","r":"おもいで","m":"Kenangan"},{"k":"生活","r":"せいかつ","m":"Hidup/kehidupan"},{"k":"映画","r":"えいが","m":"Film"},{"k":"夫","r":"おっと","m":"Suami"},{"k":"妻","r":"つま","m":"Istri"},{"k":"両親","r":"りょうしん","m":"Orang tua"},{"k":"不便","r":"ふべん","m":"Tidak praktis"},{"k":"選びます","r":"えらびます","m":"Memilih"},{"k":"寝ます","r":"ねます","m":"Tidur"}],"bunpou":[{"t":"S （ふつうけい） そうです","exp":"Digunakan saat menyampaikan informasi yang dibaca atau didengar oleh pembicara.","pola":["Pola","S （ふつうけい）","そうです"],"ex":[{"jp":"この 歌手（かしゅ） は 10年前（ねんまえ） は あまり 有名（ゆうめい） じゃなかったそうです。","id":"Saya dengar penyanyi ini tidak begitu terkenal 10 tahun yang lalu."},{"jp":"しんぶんで 読（よ） んだんですが、新（あたら） しい しゅしょうは じょせいだそうです。","id":"Saya membaca di koran bahwa perdana menteri baru adalah seorang wanita."},{"jp":"ニュースによると、歌手（かしゅ） の マイケルさんは 今日（きょう） 浅草（あさくさ） に お寺（てら） を 見（み） に行ったそ うです。","id":"Menurut berita, penyanyi Michael mengunjungi kuil di Asakusa hari ini."}]},{"t":"V１ ～て から、 V２","exp":"Digunakan saat menyatakan tindakan atau kondisi setelah melakukan suatu tindakan.","pola":["Pola","V１ ～て ＋ から、","V２"],"ex":[{"jp":"この 画家（が） か は なくなってから、しょうを もらいました。","id":"Pelukis ini menerima penghargaan setelah meninggal dunia."},{"jp":"子どもの とき、しあいを 見てから、ずっと この 人の ファンです。","id":"Saya sudah menjadi penggemar orang ini setelah melihat permainannya saat masih kecil."},{"jp":"フランスに行ってから、ずっとお金がありませんでした。","id":"Setelah saya pergi ke Prancis, saya benar-benar kehabisan uang."}]},{"t":"V１ ～る まで、 V2","exp":"Digunakan ketika menyatakan bahwa sesuatu berlanjut hingga titik waktu tertentu.","pola":["Pola","V１ ～る","まで、","V2"],"ex":[{"jp":"この 人は 画家（が） か に なるまで、とても くろうしました。","id":"Orang ini mengalami kesulitan yang sangat besar hingga akhirnya menjadi seorang pelukis."},{"jp":"結婚（けっこん） するまで、パリに 住（す） んでいました。","id":"Saya tinggal di Paris sampai saya menikah."},{"jp":"山下（やました） 選手（せんしゅ） は 金（きん） メダルを とるまで がんばりました。","id":"Yamashita bekerja keras hingga ia meraih medali emas."}]},{"t":"S （ふつうけい） かもしれません","exp":"Digunakan saat menyatakan dugaan seseorang.","pola":["Pola","S （ふつうけい）","かもしれません"],"ex":[{"jp":"この 画家（が） か は なくなるまで、好（す） きな 絵（え） が かけて 幸（しあわ） せだったかもしれません","id":"Pelukis ini mungkin merasa bahagia karena ia dapat melukis apa pun yang ia inginkan hingga ia meninggal dunia."},{"jp":"A)： この画家が 生（う） まれたのは どこですか。","id":"Di mana pelukis ini dilahirkan? B)： 私も 知"},{"jp":"し りません。インターネットで しらべたら、わかるかもしれませ んよ。","id":"Saya juga tidak tahu. Mungkin Anda bisa mengetahuinya, kalau mencarinya di internet."},{"jp":"この 絵（え） の 女の 人は 画家の おくさんかもしれません。","id":"Wanita dalam gambar ini mungkin adalah istri pelukis."}]},{"t":"A は B に V（うけみけい）","exp":"Digunakan saat menyatakan tindakan dari sudut pandang penerima tindakan.","pola":["Pola","A","は","B","に","V（うけみけい）","A","は","B","に","N","を","V（うけみけい）"],"ex":[{"jp":"私は 帰（かえ） るのが おそくなって、両親（りょうしん） に しかられました。","id":"Saya dimarahi oleh orang tua saya karena pulang terlambat."},{"jp":"若（わか） い とき、私は せんぱいに よく むずかしい 仕事（しごと） を たのまれて、こまりまし た。","id":"Ketika saya masih muda, saya merasa terganggu karena sering diminta untuk melakukan pekerjaan yang sulit oleh senior saya."},{"jp":"私は テストの まえも 友だちに さそわれて、あそびに 行（い） っていました。","id":"Saya pergi bermain, karena diundang oleh teman sebelum ujian."},{"jp":"私は 高校（こうこう） の とき、友だちに 0点（てん） の テストを 見（み） られて、とても はずかしかっ たです。","id":"Ketika saya masih di sekolah menengah, saya merasa sangat malu karena lembar ujian saya dengan nilai nol dilihat oleh teman."}]},{"t":"V ～る ように なりました","exp":"V ～ なく なりますた Digunakan ketika suatu perubahan perilaku atau  kebiasaanyang sebelumnya tidak dilakukan mulai dilakukan, dan sebaliknya.","pola":["Pola","V  ～る","V ～ない","ように","なく","なりました"],"ex":[{"jp":"しゅうしょくしてから、夜（よる） 早（はや） く 寝（ね） るように なりました。","id":"Setelah mendapatkan pekerjaan, saya mulai tidur lebih awal di malam hari."},{"jp":"私は からい 料理（りょうり） が 好（す） きですが、妻（つま） は あまり 好きじゃないので、さいき ん 私も 食べなくなりました。","id":"Saya suka makanan pedas, tapi karena istri saya tidak terlalu menyukainya, jadi belakangan ini saya juga berhenti makan makanan pedas."},{"jp":"大学（だいがく） に 入ってから 料理を するように なりました。","id":"Saya mulai memasak setelah masuk perguruan tinggi."}]},{"t":"V （かのうけい）～る ように なりました","exp":"V （かのうけい）～なく なりました Digunakan untuk menyatakan perubahan kondisi/keadaan atau kemampuan yang sebelumnya tidak bisa dilakukan menjadi bisa dilakukan, dan sebaliknya.","pola":["Pola","V （かのうけい） ～る","V（かのうけい） ～ない","ように","なく","なりました"],"ex":[{"jp":"仕事（しごと） を やめてから、時間（じかん） が できて、 夫（おっと） と いろいろな ところに 旅行（りょこう） できる ように なりました。","id":"Setelah resign dari pekerjaan saya, saya memiliki lebih banyak waktu dan bisa bepergian ke berbagai tempat bersama suami saya."},{"jp":"日本語（にほんご） が 少（すこ） し 話（はな） せるように なりました。","id":"Sekarang saya bisa berbicara sedikit bahasa Jepang."},{"jp":"ちょっと 年（とし） を とって、ざっしの 小（ちい） さい もじが 読（よ） めなく なりました。","id":"Saya sudah sedikit lebih tua dan tidak bisa lagi membaca huruf-huruf kecil di majalah."},{"jp":"子（こ） どもが よく なくので、ゆっくり 寝（ね） られなく なりました。","id":"Saya tidak bisa tidur lebih lama lagi karena anak saya sering menangis."}]}],"kaiwa":[{"t":"好きな有名人","lines":[{"s":"あきこ","x":"ロイさん、ロイさんが 好きな 有名人は だれですか。"},{"s":"ロイ","x":"この人、知ってますか。"},{"s":"リサ","x":"いいえ、知りません。だれですか。"},{"s":"ロイ","x":"山下 やました 泰裕 やすひろ さんです。日本の じゅうどうの 選手 せんしゅ です。"},{"s":"あきこ","x":"オリンピックで 金メダルを とった 人ですね。"},{"s":"ロイ","x":"はい。今は じゅうどうを 教えているそうです。"},{"s":"リサ","x":"へえ。そうですか。"},{"s":"あきこ","x":"だれの ファンですか。"},{"s":"ジェームズ","x":"映画 えいが かんとくの 黒澤 くろさわ 明 あきら です。大学の とき、はじめて 映画を 見てから、ずっと ファンです。"},{"s":"あきこ","x":"そうですか。"},{"s":"ジェームズ","x":"ことばを おぼえるまで、なんども 映画を 見ましたよ。"},{"s":"あきこ","x":"すごいですね。"},{"s":"あきこ","x":"リサさんは だれが 好きですか。"},{"s":"リサ","x":"岡本 おかもと 太郎 たろう と いう 画家 が か が 好きです。"},{"s":"リサ","x":"太陽 たいよう の塔 どう を 作った 人として 有名です。"},{"s":"あきこ","x":"ああ。"}]},{"t":"みんなの人生","lines":[{"s":"あきこ","x":"サイトに みんなの 写真を のせたいです。写真が ありますか。"},{"s":"あきこ","x":"これ、リサさん？"},{"s":"リサ","x":"はい、そうです。"},{"s":"あきこ","x":"へえ。リサさんは、どんな 子どもでしたか。"},{"s":"リサ","x":"そうですね。よく 外で いぬと あそんでました。"},{"s":"リサ","x":"そして、家に 帰るのが おそく なって、両親 りょうしん に しかられました。"},{"s":"あきこ","x":"元気な 子どもだったんですね。"},{"s":"ロイ","x":"私が 大学生の ときの 写真です。"},{"s":"あきこ","x":"わあ、かっこいい。"},{"s":"ジェームズ","x":"この人は？"},{"s":"ロイ","x":"日本語の 先生です。"},{"s":"あきこ","x":"へえ。ロイさんは、どうして 日本語の 勉強を はじめたんですか。"},{"s":"ロイ","x":"じゅうどうを ならってるので、日本語を 勉強したいと 思いまし た。"},{"s":"あきこ","x":"そうですか。今、勉強は どうですか。"},{"s":"ロイ","x":"楽しいです。しんぶんが 少し 読めるように なりました。"},{"s":"あきこ","x":"すごいですね。"},{"s":"リサ","x":"岡本太郎と いう 画家が 好きです。"},{"s":"リサ","x":"太陽の塔を 作った 人として 有名です。"}]},{"t":"","lines":[{"s":"あきこ","x":"はい。"},{"s":"あきこ","x":"ええ！"},{"s":"ロイ","x":"何ですか。"},{"s":"ジェームズ","x":"マンガで しょうを とりました。"},{"s":"リサ","x":"へえ、すごいですね。"},{"s":"リサ","x":"マンガ、見せてください。"}]}],"soal":["１．４人は どんな 子どもでしたか。","２．「ヤンさんの人生」","時間の じゅんに ぶんを ならべましょう。","（ a ）→（   ）→（   ）→（ b ）→（   ）","「子どもの ときの 思い出」","すずきさんと お兄さんの ぶんを読んで、答えましょう。"],"ck":{"a":[{"l":"1","n":"308_18_2_2(3)[1]_joi_san.mp3","p":"sound/308_18_2_2(3)[1]_joi_san.mp3","tr":"308","d":"1kqwPqyEqg54sSdXE2g9zQwniO9sAGzur"},{"l":"2","n":"309_18_2_2(3)[2]_kimu_san.mp3","p":"sound/309_18_2_2(3)[2]_kimu_san.mp3","tr":"309","d":"1woXIZ6ecz5xqbFDiZTE2no_MQVbrwCAa"},{"l":"3","n":"310_18_2_2(3)[3]_tanaka_san.mp3","p":"sound/310_18_2_2(3)[3]_tanaka_san.mp3","tr":"310","d":"1l-ByMtx-Y7QNxI0YXIpmj_jEA_QUHvHs"},{"l":"4","n":"311_18_2_2(3)[4]_yan_san.mp3","p":"sound/311_18_2_2(3)[4]_yan_san.mp3","tr":"311","d":"1gZaVdFeEWzwJ6qgxmbxT1jDKXHM5vnV0"},{"l":"a","n":"1297_17_4[a].mp3","p":"sound/1297_17_4[a].mp3","tr":"1297","d":"1bs02EUSqAjB_AnXTaFXBvZUMgMHE5vZc"},{"l":"b","n":"1298_17_4[b].mp3","p":"sound/1298_17_4[b].mp3","tr":"1298","d":"1j0orshm18x8B2z80ZpesrmURcUxBk7XO"},{"l":"c","n":"1299_17_4[c].mp3","p":"sound/1299_17_4[c].mp3","tr":"1299","d":"1tMrb8HKDrvMlffbd9gHlJJCCO4vdqAa_"},{"l":"d","n":"1300_17_4[d].mp3","p":"sound/1300_17_4[d].mp3","tr":"1300","d":"1SkW28lWv7ZAaSLAnlFvIagrc9c3VN6uX"},{"l":"e","n":"1301_17_4[e].mp3","p":"sound/1301_17_4[e].mp3","tr":"1301","d":"1YJ9NQp74mvFcQsVxhlHDKSvBC7mbSqCG"}],"f":["1. ジョイさん: anak kayak gimana (a–d)","1. キムさん","1. たなかさん","1. ヤンさん","2. Urutan hidup ヤンさん: (a)→□→□→(b)→□"],"t":"１．４人は   どんな   子どもでしたか。\n\n２．「ヤンさんの人生」\n\n時間の   じゅんに   ぶんを   ならべましょう。\n（   a   ）→（     ）→（     ）→（     b ）→（   ）","d":"https://drive.google.com/drive/folders/1ifxpelROW-yYP6jJWoJA1OoqdYVZLk08"}}
]

/* ============ blok script #2/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* =================== IKON (SVG inline) =================== */
/* penyimpanan lokal dipisah per akun: kunci progres diberi awalan id akun */
let LS_NS='';
const PROG_KEYS=['name','xp','streak','lastDay','known','kwords','plan','best','custom','kg','kgbest'];
function lk(k){return 'bk_'+((LS_NS&&PROG_KEYS.indexOf(k)>=0)?LS_NS+'_':'')+k;}
const ICONS={
vol:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
chev:'<path d="m6 9 6 6 6-6"/>',
re:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
play:'<path d="M6 3l14 9-14 9V3z"/>',
arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
pencil:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
swords:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="M5 14l4 4"/><path d="M7 17l-4 4"/><path d="M3 19l2 2"/>',
ok:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
pause:'<rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/>',
heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'
};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;

/* =================== DATA KANA =================== */
const pk=s=>s.split(',').map(x=>{const p=x.trim().split(' ');return{r:p[0],c:p[1]}});
const KANA={
 hiragana:{
  seion:pk("a あ,i い,u う,e え,o お,ka か,ki き,ku く,ke け,ko こ,sa さ,shi し,su す,se せ,so そ,ta た,chi ち,tsu つ,te て,to と,na な,ni に,nu ぬ,ne ね,no の,ha は,hi ひ,fu ふ,he へ,ho ほ,ma ま,mi み,mu む,me め,mo も,ya や,yu ゆ,yo よ,ra ら,ri り,ru る,re れ,ro ろ,wa わ,wo を,n ん"),
  dakuon:pk("ga が,gi ぎ,gu ぐ,ge げ,go ご,za ざ,ji じ,zu ず,ze ぜ,zo ぞ,da だ,ji ぢ,zu づ,de で,do ど,ba ば,bi び,bu ぶ,be べ,bo ぼ"),
  handakuon:pk("pa ぱ,pi ぴ,pu ぷ,pe ぺ,po ぽ"),
  youon:pk("kya きゃ,kyu きゅ,kyo きょ,sha しゃ,shu しゅ,sho しょ,cha ちゃ,chu ちゅ,cho ちょ,nya にゃ,nyu にゅ,nyo にょ,hya ひゃ,hyu ひゅ,hyo ひょ,mya みゃ,myu みゅ,myo みょ,rya りゃ,ryu りゅ,ryo りょ,gya ぎゃ,gyu ぎゅ,gyo ぎょ,ja じゃ,ju じゅ,jo じょ,bya びゃ,byu びゅ,byo びょ,pya ぴゃ,pyu ぴゅ,pyo ぴょ")
 },
 katakana:{
  seion:pk("a ア,i イ,u ウ,e エ,o オ,ka カ,ki キ,ku ク,ke ケ,ko コ,sa サ,shi シ,su ス,se セ,so ソ,ta タ,chi チ,tsu ツ,te テ,to ト,na ナ,ni ニ,nu ヌ,ne ネ,no ノ,ha ハ,hi ヒ,fu フ,he ヘ,ho ホ,ma マ,mi ミ,mu ム,me メ,mo モ,ya ヤ,yu ユ,yo ヨ,ra ラ,ri リ,ru ル,re レ,ro ロ,wa ワ,wo ヲ,n ン"),
  dakuon:pk("ga ガ,gi ギ,gu グ,ge ゲ,go ゴ,za ザ,ji ジ,zu ズ,ze ゼ,zo ゾ,da ダ,ji ヂ,zu ヅ,de デ,do ド,ba バ,bi ビ,bu ブ,be ベ,bo ボ"),
  handakuon:pk("pa パ,pi ピ,pu プ,pe ペ,po ポ"),
  youon:pk("kya キャ,kyu キュ,kyo キョ,sha シャ,shu シュ,sho ショ,cha チャ,chu チュ,cho チョ,nya ニャ,nyu ニュ,nyo ニョ,hya ヒャ,hyu ヒュ,hyo ヒョ,mya ミャ,myu ミュ,myo ミョ,rya リャ,ryu リュ,ryo リョ,gya ギャ,gyu ギュ,gyo ギョ,ja ジャ,ju ジュ,jo ジョ,bya ビャ,byu ビュ,byo ビョ,pya ピャ,pyu ピュ,pyo ピョ")
 }
};
const SEION_ORDER=["a","i","u","e","o","ka","ki","ku","ke","ko","sa","shi","su","se","so","ta","chi","tsu","te","to","na","ni","nu","ne","no","ha","hi","fu","he","ho","ma","mi","mu","me","mo","ya",null,"yu",null,"yo","ra","ri","ru","re","ro","wa",null,null,"wo","n"];
const GROUP_INFO={
 seion:{label:"Seion",desc:"Seion (seion) — 46 suara dasar gojuon. Ini fondasi semua bunyi bahasa Jepang. Kuasai dulu baris ini sebelum lanjut ke dakuon dan yoon."},
 dakuon:{label:"Dakuon・Handakuon",desc:"Dakuon ditandai dua garis kecil (゛): k→g, s→z, t→d, h→b. Handakuon ditandai lingkaran kecil (゜): h→p. Bentuk karakternya sama, hanya bunyinya yang berubah."},
 youon:{label:"Yoon",desc:"Yoon: suara kecil ゃ・ゅ・ょ menempel setelah suku berakhiran -i dan menggabungkannya jadi SATU ketukan — kya, sha, cha, ryo... Bukan dua suku terpisah!"}
};
const KANA_EX={
 "を":["ほんをよむ","ほんをよむ","hon o yomu","membaca buku"],
 "ぢ":null,"づ":null,"ヲ":null,"ヂ":null,"ヅ":null,
 "へ":["へや","へや","heya","kamar"],
 "む":["みかん","みかん","mikan","jeruk"],
 "ぬ":["ぬの","ぬの","nuno","kain"],
 "ちゃ":["ちゃいろ","ちゃいろ","chairo","warna coklat"],
 "ちゅ":["ちゅうがっこう","ちゅうがっこう","chuugakkou","sekolah menengah pertama"],
 "ちょ":["ちょう","ちょう","chou","kupu-kupu"],
 "じゃ":["じゃがいも","じゃがいも","jagaimo","kentang"],
 "じゅ":["じゅう","じゅう","juu","sepuluh"],
 "じょ":["じょし","じょし","joshi","gadis"],
 "りょ":["りょかん","りょかん","ryokan","penginapan Jepang"],
 "しゃ":["しゃいん","しゃいん","shain","karyawan"],
 "しょ":["しょくじ","しょくじ","shokuji","makanan/makan"],
 "きょ":["きょうしつ","きょうしつ","kyoushitsu","ruang kelas"],
 "きゅ":["きゅう","きゅう","kyuu","sembilan"],
 "にゃ":["にゃんこ","にゃんこ","nyanko","meong, anak kucing"]
};

/* =================== DATA KOTOBA (N5-N4, tanpa kanji) =================== */
const KOTOBA_RAW=[
["おはようございます","ohayou gozaimasu","Selamat pagi","Sapaan",5],
["こんにちは","konnichiwa","Selamat siang","Sapaan",5],
["こんばんは","konbanwa","Selamat malam","Sapaan",5],
["ありがとう","arigatou","Terima kasih","Sapaan",5],
["すみません","sumimasen","Permisi / maaf","Sapaan",5],
["ごめんなさい","gomen nasai","Maafkan saya","Sapaan",5],
["はい","hai","Ya","Sapaan",5],
["いいえ","iie","Bukan / tidak","Sapaan",5],
["さようなら","sayounara","Selamat tinggal","Sapaan",5],
["おやすみなさい","oyasuminasai","Selamat tidur","Sapaan",5],
["おねがいします","onegaishimasu","Tolong / mohon","Sapaan",5],
["はじめまして","hajimemashite","Senang berkenalan","Sapaan",5],
["わたし","watashi","Saya","Orang",5],
["あなた","anata","Kamu / Anda","Orang",5],
["かれ","kare","Dia (pria)","Orang",5],
["かのじょ","kanojo","Dia (wanita); pacar","Orang",5],
["ともだち","tomodachi","Teman","Orang",5],
["せんせい","sensei","Guru","Orang",5],
["がくせい","gakusei","Murid / mahasiswa","Orang",5],
["かぞく","kazoku","Keluarga","Orang",5],
["ひと","hito","Orang","Orang",5],
["ほん","hon","Buku","Benda",5],
["みず","mizu","Air","Benda",5],
["おちゃ","ocha","Teh","Benda",5],
["パン","pan","Roti","Benda",5],
["たまご","tamago","Telur","Benda",5],
["おかね","okane","Uang","Benda",5],
["しゃしん","shashin","Foto","Benda",5],
["でんわ","denwa","Telepon","Benda",5],
["くるま","kuruma","Mobil","Benda",5],
["いぬ","inu","Anjing","Benda",5],
["ねこ","neko","Kucing","Benda",5],
["がっこう","gakkou","Sekolah","Tempat",5],
["いえ","ie","Rumah","Tempat",5],
["としょかん","toshokan","Perpustakaan","Tempat",5],
["こうえん","kouen","Taman","Tempat",5],
["えき","eki","Stasiun","Tempat",5],
["デパート","depaato","Pusat perbelanjaan","Tempat",5],
["トイレ","toire","Toilet","Tempat",5],
["ゆうびんきょく","yuubinkyoku","Kantor pos","Tempat",5],
["レストラン","resutoran","Restoran","Tempat",5],
["きょう","kyou","Hari ini","Waktu",5],
["あした","ashita","Besok","Waktu",5],
["きのう","kinou","Kemarin","Waktu",5],
["いま","ima","Sekarang","Waktu",5],
["あさ","asa","Pagi","Waktu",5],
["よる","yoru","Malam","Waktu",5],
["じかん","jikan","Waktu / jam","Waktu",5],
["しゅうまつ","shuumatsu","Akhir pekan","Waktu",5],
["たべる","taberu","Makan","Verba",5],
["のむ","nomu","Minum","Verba",5],
["いく","iku","Pergi","Verba",5],
["くる","kuru","Datang","Verba",5],
["みる","miru","Melihat / menonton","Verba",5],
["よむ","yomu","Membaca","Verba",5],
["かく","kaku","Menulis","Verba",5],
["はなす","hanasu","Berbicara","Verba",5],
["かう","kau","Membeli","Verba",5],
["ねる","neru","Tidur","Verba",5],
["きく","kiku","Mendengar; bertanya","Verba",5],
["あるく","aruku","Berjalan","Verba",5],
["はたらく","hataraku","Bekerja","Verba",5],
["おおきい","ookii","Besar","Sifat",5],
["ちいさい","chiisai","Kecil","Sifat",5],
["たかい","takai","Tinggi; mahal","Sifat",5],
["やすい","yasui","Murah","Sifat",5],
["あたらしい","atarashii","Baru","Sifat",5],
["ふるい","furui","Tua (benda)","Sifat",5],
["いい","ii","Bagus","Sifat",5],
["おいしい","oishii","Enak","Sifat",5],
["はやい","hayai","Cepat; pagi","Sifat",5],
["あつい","atsui","Panas (cuaca)","Sifat",5],
["さむい","samui","Dingin (cuaca)","Sifat",5],
["たのしい","tanoshii","Menyenangkan","Sifat",5],
["むずかしい","muzukashii","Sulit","Sifat",5],
["せかい","sekai","Dunia","Benda",4],
["きもち","kimochi","Perasaan","Benda",4],
["よてい","yotei","Rencana / jadwal","Benda",4],
["けいけん","keiken","Pengalaman","Benda",4],
["りょうり","ryouri","Masakan; memasak","Benda",4],
["そうじ","souji","Membersihkan; bersih-bersih","Benda",4],
["しごと","shigoto","Pekerjaan","Benda",4],
["びょういん","byouin","Rumah sakit","Tempat",4],
["くすり","kusuri","Obat","Benda",4],
["じてんしゃ","jitensha","Sepeda","Benda",4],
["ちず","chizu","Peta","Benda",4],
["しゅみ","shumi","Hobi","Benda",4],
["うた","uta","Lagu","Benda",4],
["さら","sara","Piring","Benda",4],
["まち","machi","Kota; perkampungan","Tempat",4],
["まつ","matsu","Menunggu","Verba",4],
["かんがえる","kangaeru","Berpikir","Verba",4],
["おくる","okuru","Mengirim","Verba",4],
["てつだう","tetsudau","Membantu","Verba",4],
["つかれる","tsukareru","Lelah","Verba",4],
["おわる","owaru","Selesai","Verba",4],
["はじまる","hajimaru","Mulai","Verba",4],
["しらべる","shiraberu","Memeriksa; menyelidiki","Verba",4],
["さがす","sagasu","Mencari","Verba",4],
["あらう","arau","Mencuci","Verba",4],
["おぼえる","oboeru","Menghafal; mengingat","Verba",4],
["まがる","magaru","Berbelok","Verba",4],
["きれい","kirei","Bersih; cantik","Sifat",4],
["しずか","shizuka","Tenang; sepi","Sifat",4],
["にぎやか","nigiyaka","Ramai","Sifat",4],
["げんき","genki","Sehat; bersemangat","Sifat",4],
["じょうず","jouzu","Mahir; pandai","Sifat",4],
["へた","heta","Canggung; kurang bisa","Sifat",4],
["おもしろい","omoshiroi","Menarik; seru","Sifat",4],
["べんり","benri","Praktis; berguna","Sifat",4],
["つまらない","tsumaranai","Membosankan","Sifat",4],
["たいへん","taihen","Berat; luar biasa susah","Sifat",4]
];
/* ===== Kotoba Minna no Nihongo bab 1-50 (dari PDF): bab|no|kata|kanji|arti ===== */
const MINNA_RAW=`1|1|わたし|私|Saya
1|2|わたしたち|私達|Kami, kita
1|3|あなた||Anda, sdr, tuan
1|4|あのひと/あのかた|あの人/あの方|Orang itu, dia
1|5|みなさん|皆さん|Anda sekalian, para hadirin
1|6|―さん||Sdr-, tuan-, nyonya-, nona
1|7|―ちゃん||Dipakai dibelakang setelah nama anak laki-laki/perempuan
1|8|―くん||Dipakai setelah nama anak laki-laki
1|9|―じん|―人|Dipakai setelah nama kewarganegaraan
1|10|せんせい|先生|Guru (tidak dipakai untuk pekerjaan sendiri)
1|11|きょうし|教師|Guru (dipakai untuk kalangan sendiri)
1|12|がくせい|学生|Murid, mahasiswa
1|13|かいしゃいん|会社員|Pegawai perusahaan
1|14|しゃいん|社員|Pegawai perusahaan/dipakai mengikuti perusahaan
1|15|ぎんこういん|銀行員|Pegawai bank
1|16|いしゃ|医者|Dokter
1|17|けんきゅうしゃ|研究者|Peneliti
1|18|エンジニア||Insinyur
1|19|だいがく|大学|Universitas
1|20|びょういん|病院|Rumah sakit
1|21|でんき|電気|Listrik/lampu
1|22|だれ/どなた|誰/どなた|Siapa (どなた bentuk sopan dari だれ)
1|23|―さい|―歳/－才|Umur, -tahun
1|24|なんさい/おいくつ|何歳/おいくつ|Umur berapa (おいくつbentuk sopan dari なん さい)
1|25|はい||Ya
1|26|いいえ||Tidak
1|27|しつれいですが|失礼ですが|Permisi
1|28|おなまえは|お名前は|Siapa nama anda
1|29|はじめまして|初めまして|Apa kabar? (ucapan pertama kali berkenalan)
1|30|どうぞよろしくおねがいします|どうぞよろしくお願いします|Senang bertemu dengan anda (ucapan salam perkenalan)
1|31|こちらはーさんです||Ini adalah tuan, nyonya, nona-
1|32|―からきました|―から来ました|Datang dari- (menunjukkan tempat asal)
1|33|アメリカ||Amerika
1|34|イギリス||Inggris
1|35|インド||India
1|36|インドネシア||Indonesia
1|37|かんこく|韓国|Korea
1|38|タイ||Thailand
1|39|ちゅうごく|中国|Cina
1|40|ドイツ||Jerman
1|41|にほん|日本|Jepang
1|42|フランス||Perancis
1|43|ブラジル||Brazil
1|44|ベトナム||Vietnam
1|45|マレーシア||Malaysia
1|46|サウジアラビア||Saudi Arabia
1|47|オーストラリア||Australia
1|48|シンガポール||Singapura
1|49|エジプト||Mesir
2|1|これ||Ini (dekat si pembicara)
2|2|それ||Itu (dekat lawan bicara)
2|3|あれ||Itu (jauh dari si pembicara dan lawan bicara)
2|4|この||Ini (pemakaiannya harus diikuti dengan bendanya)
2|5|その||Itu (pemakaiannya harus diikuti dengan bendanya)
2|6|あの||Itu (pemakaiannya harus diikuti dengan bendanya)
2|7|ほん|本|Buku
2|8|じしょ|辞書|Kamus
2|9|ざっし|雑誌|Majalah
2|10|しんぶん|新聞|Koran
2|11|ノート||Buku catatan, notes
2|12|てちょう|手帳|Buku catatan
2|13|めいし|名刺|Kartu nama
2|14|カード||Kartu
2|15|テレホンカード||Kartu telepon
2|16|えんぴつ|鉛筆|Pensil
2|17|ボールペン||Ball point
2|18|シャープペンシル||Pensil mekanik, pensil isi
2|19|かぎ|鍵|Kunci
2|20|とけい|時計|Jam, arloji
2|21|かさ|傘|Payung
2|22|かばん|鞄|Tas
2|23|[カセット]テープ||Kaset, kaset tape
2|24|テープレコーダー||Tape recorder
2|25|テレビ||Televisi
2|26|ラジオ||Radio
2|27|カメラ||Kamera
2|28|コンピューター||Komputer
2|29|じどうしゃ|自動車|Mobil
2|30|つくえ|机|Meja tulis
2|31|いす|椅子|Kursi
2|32|チョコレート||Coklat
2|33|コーヒー||Kopi
2|34|えいご|英語|Bahasa Inggris
2|35|にほんご|日本語|Bahasa Jepang
2|36|―ご|―語|Bahasa-
2|37|なん|何|Apa
2|38|そう||Begitu
2|39|ちがいます|違います|Bukan, tidak betul, salah
2|40|そうですか||Begitukah
2|41|あのう||Eu…. (ungkapan tang digunakan sebelum menanyakan sesuatu secara langsung kepada orang lain)
2|42|ほんのきもちです|本の気持ちです|(Ini)ungkapan perasaan saya
2|43|どうぞ||Silahkan
2|44|どうも||Terima kasih
2|45|[どうも]ありがとう[ございます]||Terima kasih banyak
2|46|これからおせわになります|これからお世話になります|Mulai sekarang saya akan meminta bantuan anda (dipakai ketika pertama kali bertemu)
2|47|こちらこそよろしく||Ya, sama-sama (jawaban どうぞよろしく)
3|1|ここ||(Di)sini (dekat si pembicara)
3|2|そこ||(Di)situ (dekat lawan bicara)
3|3|あそこ||(Di)sana (tempat yang jauh dari pembicara dan lawan bicara)
3|4|どこ||(Di)mana
3|5|こちら||Sini, sebelah sini (arah)/bentuk sopan dari ここ
3|6|そちら||Situ, sebelah situ (arah)/bentuk sopan dari そこ
3|7|あちら||Sana, sebelah sana (arah)/bentuk sopan dari あ そこ
3|8|どちら||Mana, sebelah mana (bentuk sopan dari どこ)
3|9|きょうしつ|教室|Kelas
3|10|しょくどう|食堂|Ruang makan/kantin
3|11|じむしょ|事務所|Kantor
3|12|かいぎしつ|会議室|Ruang rapat
3|13|うけつけ|受付|Bagian penerima tamu, meja informasi
3|14|ロビー||Lobi
3|15|へや|部屋|Kamar
3|16|トイレ(おてあらい)|トイレ(お手洗い)|Toilet
3|17|かいだん|階段|Tangga
3|18|エレベーター||Lift
3|19|エスカレータ||Eskalator
3|20|(お)くに|(お)国|Negeri, Negara
3|21|かいしゃ|会社|Perusahaan
3|22|うち|家|Rumah
3|23|でんわ|電話|Telepon
3|24|くつ|靴|Sepatu
3|25|ネクタイ||Dasi
3|26|ワイン||Wine, anggur
3|27|たばこ|煙草|Rokok
3|28|うりば|売り場|Tempat penjualan
3|29|ちか|地下|Bawah tanah
3|30|―かい/－がい|―階/－がい|Lantai-, tingkat-
3|31|なんがい|何階|Lantai berapa
3|32|―えん|円|-yen
3|33|いくら|幾ら|Berapa (harga)
3|34|ひゃく|百|Seratus
3|35|せん|千|Seribu
3|36|まん|万|Sepuluh ribu
3|37|すみません||Maaf, permisi
3|38|―でございます||Bentuk sopan dari です
3|39|―をみせてください|―を見せて下さい|Tolong perlihatkan
3|40|じゃ||Baiklah kalau begitu, (menerima pernyataan bicara)
3|41|―をください|―を下さい|Minta (-)/tolong berikan (-)
3|42|しんおおさか|新大阪|Nama stasiun di Osaka
3|43|もよおしものかいじょう|催し物会場|Tempat pertunjukan
3|44|めがね|眼鏡|Kacamata
3|45|スポーツようひん|スポーツ用品|Alat-alat olahraga
3|46|りょこうようひん|旅行用品|Perlengkapan pariwisata
3|47|こどもふく|子供服|Pakaian anak-anak
3|48|おもちゃ|玩具|Mainan
3|49|かぐ|家具|Perkakas rumah
3|50|しょっき|食器|Alat-alat makan-minum
3|51|でんきせいひん|電気製品|Peralatan listrik
3|52|しんしふく|紳士服|Pakaian pria
3|53|ふじんふく|婦人服|Pakaian wanita
3|54|けしょうひん|化粧品|Alat-alat kecantikan
3|55|しょくりょうひん|食料品|Bahan makanan
3|56|ちゅうしゃじょう|駐車場|Tempat parker
4|1|おきます|起きます|Bangun
4|2|ねます|寝ます|Tidur
4|3|はたらきます|働きます|Bekerja
4|4|やすみます|休みます|Beristirahat, berlibur
4|5|べんきょうします|勉強します|Belajar
4|6|おわります|終わります|Selesai
4|7|デパート||Toko serba ada, dept store
4|8|ぎんこう|銀行|Bank
4|9|ゆうびんきょく|郵便局|Kantor pos
4|10|としょかん|図書館|Perpustakaan
4|11|びじゅつかん|美術館|Gedung kesenian
4|12|いま|今|Sekarang
4|13|―じ|―時|Pukul-
4|14|―ふん|―分|-menit
4|15|はん|半|Setengah
4|16|なんじ|何時|Jam berapa
4|17|なんぷん|何分|Berapa menit
4|18|ごぜん|午前|Waktu sebelum jam 12 siang ( a.m )
4|19|ごご|午後|Waktu sesudah jam 12 siang ( p.m )
4|20|あさ|朝|Pagi
4|21|ひる|昼|Siang
4|22|ばん|晩|Malam
4|23|おととい|一昨日|Kemarin dulu, 2 hari yang lalu
4|24|きのう|昨日|Kemarin
4|25|きょう|今日|Hari ini
4|26|あした|明日|Besok
4|27|あさって|明後日|Lusa
4|28|けさ|今朝|Tadi pagi, pagi ini
4|29|こんばん|今晩|Nanti malam, malam ini
4|30|やすみ|休み|Istirahat, libur
4|31|ひるやすみ|昼休み|Istirahat siang
4|32|まいあさ|毎朝|Setiap pagi
4|33|まいばん|毎晩|Setiap malam
4|34|まいにち|毎日|Setiap hari
4|35|げつようび|月曜日|Hari senin
4|36|かようび|火曜日|Hari selasa
4|37|すいようび|水曜日|Hari rabu
4|38|もくようび|木曜日|Hari kamis
4|39|きんようび|金曜日|Hari jum’at
4|40|どようび|土曜日|Hari sabtu
4|41|にちようび|日曜日|Hari minggu
4|42|なんようび|何曜日|Hari apa
4|43|ばんごう|番号|Nomor
4|44|なんばん|何番|Nomor berapa
4|45|―から||Dari-
4|46|―まで||Sampai-
4|47|―とー||-dan- ( digunakan utk penghubung kata benda )
4|48|そちら||Disana
4|49|たいへんですね|大変ですね|Sangat menyusahkan ya ( ungkapan rasa simpati dari lawan bicara terhadap si pembicara yang mengalami suatu hal yang dianggap susah/sulit )
4|50|えーと||Aa….. ( memikirkan sesuatu )
4|51|おねがいします|お願いします|Minta tolong
4|52|かしこまりました|畏まりました|Ya, telah mengerti
4|53|おといあわせのばんごう|お問い合わせの番号|Nomor yang ditanyakan
4|54|ニューヨーク||New York
4|55|ペキン||Beijing
4|56|ロンドン||London
4|57|バンコク||Bangkok
4|58|ロサンゼルス||Los Angels
4|59|けいさつ|警察|Polisi
4|60|しょうぼうしょ|消防署|Gedung pemadam kebakaran
4|61|じほう|時報|Pemberitahuan waktu
4|62|てんきよほう|天気予報|Ramalan cuaca
4|63|でんわばんごうあんあい|電話番号案内|Petunjuk nomor telepon
5|1|いきます|行きます|Pergi
5|2|きます|来ます|Datang
5|3|かえります|帰ります|Pulang, kembali
5|4|がっこう|学校|Sekolah
5|5|スーパー||Pasar swalayan
5|6|えき|駅|Stasiun kereta api
5|7|ひこうき|飛行機|Pesawat terbang
5|8|ふね|船|Kapal laut
5|9|でんしゃ|電車|Kereta api
5|10|ちかてつ|地下鉄|Kereta api bawah tanah
5|11|しんかんせん|新幹線|Kereta api super cepat
5|12|バス||Bis
5|13|タクシー||Taksi
5|14|じてんしゃ|自転車|Sepeda
5|15|あるいて|歩いて|Dengan jalan kaki
5|16|ひと|人|Orang
5|17|ともだち|友達|Teman, kawan
5|18|かれ|彼|Dia ( laki-laki )
5|19|かれし|彼氏|Pacar ( laki-laki )
5|20|かのじょ|彼女|Dia ( perempuan ), pacar
5|21|かぞく|家族|Keluarga
5|22|ひとりで|一人で|Sendiri, seorang diri
5|23|せんしゅう|先週|Minggu kemarin
5|24|こんしゅう|今週|Minggu ini
5|25|らいしゅう|来週|Minggu depan
5|26|せんげつ|先月|Bulan yang lalu
5|27|こんげつ|今月|Bulan ini
5|28|らいげつ|来月|Bulan depan
5|29|きょねん|去年|Tahun yang lalu
5|30|ことし|今年|Tahun ini
5|31|らいねん|来年|Tahun depan
5|32|―がつ|―月|Bulan-
5|33|なんがつ|何月|Bulan berapa
5|34|ついたち|一日|Tanggal 1
5|35|ふつか|二日|Tanggal 2, dua hari
5|36|みっか|三日|Tanggal 3, tiga hari
5|37|よっか|四日|Tanggal 4, empat hari
5|38|いつか|五日|Tanggal 5, lima hari
5|39|むいか|六日|Tanggal 6, enam hari
5|40|なのか|七日|Tanggal 7, tujuh hari
5|41|ようか|八日|Tanggal 8, delapan hari
5|42|ここのか|九日|Tanggal 9, sembilan hari
5|43|とおか|十日|Tanggal 10, sepuluh hari
5|44|じゅうよっか|十四日|Tanggal 14, empat belas hari
5|45|はつか|二十日|Tanggal 20, dua puluh hari
5|46|にじゅうよっか|二十四日|Tanggal 24, dua puluh empat bari
5|47|―にち|―日|Tanggal-, -hari
5|48|なんにち|何日|Tanggal berapa, berapa hari
5|49|いつ||Kapan
5|50|たんじょうび|誕生日|Hari ulang tahun
5|51|ふつう|普通|Kereta api biasa
5|52|きゅうこう|急行|Kereta api lebih cepat
5|53|とっきゅう|特急|Kereta api expres
5|54|つぎの|次の|Berikutnya
5|55|どういたしまして||Sama-sama
5|56|―ばんせん|何番線|Jalur nomor
5|57|おおさかじょう|大阪城|Benteng Oosaka
6|1|たべます|食べます|Makan
6|2|のみます|飲みます|Minum
6|3|すいます|吸います|Merokok, menghisap ( rokok )
6|4|みます|見ます|Melihat, menonton
6|5|ききます|聞きます|Mendengar
6|6|よみます|読みます|Membaca
6|7|かきます|書きます|Menulis
6|8|かいます|買います|Membeli
6|9|とります|取ります|Mengambil
6|10|します||Mengerjakan, berbuat, melakukan
6|11|あさごはん|朝ご飯|Makan pagi, sarapan
6|12|ひるごはん|昼ご飯|Makan siang
6|13|ばんごはん|夜ご飯|Makan malam
6|14|パン||Roti
6|15|たまご|卵|Telur
6|16|にく|肉|Daging
6|17|さかな|魚|Ikan
6|18|やさい|野菜|Sayur-sayuran
6|19|くだもの|果物|Buah-buahan
6|20|みず|水|Air
6|21|おちゃ|お茶|Teh, teh Jepang
6|22|こうちゃ|紅茶|Teh coklat
6|23|ぎゅうにゅう|牛乳|Susu sapi
6|24|ミルク||Susu
6|25|ジュース||Jus
6|26|ビール||Bir
6|27|さけ|酒|Sake, minuman keras
6|28|ビデオ||Video
6|29|えいが|映画|Film
6|30|てがみ|手紙|Surat
6|31|レポート||Laporan
6|32|しゃしん|写真|Foto
6|33|みせ|店|Toko
6|34|レストラン||Restorant
6|35|にわ|庭|Halaman, kebun
6|36|しゅくだい|宿題|PR
6|37|テニス||Tenis
6|38|サッカー||Sepak bola
6|39|おはなみ|お花見|Melihat dan menikmati bunga sakura
6|40|なに|何|Apa
6|41|いっしょに|一緒に|Bersama-sama
6|42|ちょっと||Sebentar, sedikit
6|43|いつも|何時も|Selalu
6|44|ときどき|時々|Kadang-kadang
6|45|それから||Setelah itu, kemudian
6|46|ええ||Ya
6|47|いいですね||Baik/itu bagus ya
6|48|わかりました|分かりました|Mengerti
6|49|なんですか|何ですか|Apa
6|50|じゃ、また(あした)|じゃ、また(明日)|Sampai ketemu ( besok )
6|51|メキシコ||Meksiko
6|52|やさい|野菜|Sayur-sayuran
6|53|きゅうり|胡瓜|Ketimun
6|54|トマト||Tomat
6|55|なす|茄子|Terong
6|56|まめ|豆|Kacang
6|57|キャベツ||Kol
6|58|ねぎ|葱|Daun bawang
6|59|はくさい|白菜|Sawi putih
6|60|ほうれんそう|ほうれん草|Sawi hijau
6|61|レタス||Letas
6|62|じゃがいも|じゃが芋|Kentang
6|63|だいこん|大根|Lobak
6|64|たまねぎ|玉ねぎ|Bawang Bombay
6|65|にんじん|人参|Wortel
6|66|くだもの|果物|Buah-buahan
6|67|いちご|苺|Strawberry
6|68|もも|桃|Buah persik
6|69|すいか|西瓜|Semangka
6|70|ぶどう|葡萄|Anggur
6|71|なし|梨|Buah pir
6|72|かき|柿|Kesemek
6|73|みかん|蜜柑|Jeruk
6|74|りんご|林檎|Apel
6|75|バナナ||Pisang
6|76|にく|肉|Daging
6|77|ぎゅうにく|牛肉|Daging sapi
6|78|とりにく|鶏肉|Daging ayam
6|79|ぶたにく|豚肉|Daging babi
6|80|ソーセージ||Sosis
6|81|ハム||Ham
6|82|こめ|米|Beras
6|83|たまご|卵|Telur
6|84|さかな|魚|Ikan
6|85|あじ|味|Ikan laut
6|86|いわし|鰯|Ikan sarden, horse mackerel
6|87|さば|鯖|Ikan laut, mackerel
6|88|さんま|秋刀魚|Ikan laut ( mackerel pike )
6|89|さけ|鮭|Ikan salmon
6|90|まぐろ|鮪|Ikan tongkol
6|91|たい|鯛|Kakap merah
6|92|たら|鱈|Ikan laut ( cod )
6|93|えび|海老|Udang
6|94|かに|蟹|Kepiting
6|95|いか|賊|Cumi-cumi
6|96|たこ|蛸|Gurita
6|97|かい|貝|Kerang
7|1|きります|切ります|Memotong, Menggunting
7|2|おくります|送ります|Mengirim
7|3|あげます|上げます|Memberikan
7|4|もらいます|貰います|Menerima
7|5|かします|貸します|Meminjamkan
7|6|おしえます|教えます|Mengajar
7|7|ならいます|習います|Belajar
7|8|かけます|掛けます|Menelpon
7|9|て|手|Tengan
7|10|はし|箸|Sumpit
7|11|スプーン||Sendok
7|12|ナイフ||Pisau
7|13|フォク|フォーク|Garpu
7|14|はさみ|鋏|Gunting
7|15|ファクス||Fax
7|16|ワープロ||Mesin Pengolahan Data
7|17|パソコン||PC
7|18|パンチ||Alat Pelubang Kertas
7|19|ホッチキス||Stepler
7|20|セロテープ||Pita perekat, Selotip
7|21|けしゴム|消しゴム|Karet penghapus
7|22|かみ|紙|Kertas
7|23|はな|花|Bunga
7|24|シャツ||Baju kaos, kemeja
7|25|プレゼント||Hadiah
7|26|にもつ|荷物|Barang bawaan
7|27|おかね|お金|Uang
7|28|きっぷ|切符|Karcis
7|29|クリスマス||Natal
7|30|ちち|父|Ayah, bapak (sendiri)
7|31|はは|母|Ibu (sendiri)
7|32|おとうさん|お父さん|Ayah (orang lain)
7|33|おかあさん|お母さん|Ibu (orang lain)
7|34|もう||Sudah
7|35|まだ||Belum
7|36|これから||Mulai dari sekarang
7|37|ごめんください|ごめん下さい|Permisi
7|38|いらっしゃい||Selamat dating
7|39|どうぞおあがりください|どうぞお上がりください|Silakan masuk
7|40|しつれいします|失礼します|Permisi
7|41|（－は）いかがですか||Bagaimana (-)/Menawarkan sesuatu,
7|42|りょこう|旅行|Perjalanan/piknik
7|43|おみやげ|お土産|Oleh-oleh, Tanda mata
7|44|ヨーロッパ||Eropa
7|45|スパイン||Spanyol
7|46|かぞく|家族|Keluarga
7|47|そぼ|祖母|Nenek
7|48|そふ|祖父|Kakek
7|49|そふぼ|祖父母|Kakek nenek, eyang
7|50|はは|母|Ibu sendiri
7|51|ちち|父|Bapak
7|52|りょうしん|両親|Kedua orang tua
7|53|いもうと|妹|Adik perempuan
7|54|おとうと|弟|Adik laki-laki
7|55|あね|姉|Kakak perempuan
7|56|あに|兄|Kakak laki-laki
7|57|きょうだい|兄弟|Saudara
7|58|つま|妻|Istri sendiri
7|59|おっと|夫|Suami sendiri
7|60|ふうふ|夫婦|Suami-istri
7|61|むすめ|娘|Anak perempuan
7|62|むすこ|息子|Anak laki-laki
7|63|こども|子供|Anak-anak
7|64|おばあさん|お祖母さん|Nenek orang lain
7|65|おじいさん|お祖父さん|Kakek orang lain
7|66|おかあさん|お母さん|Ibu orang lain
7|67|おとうさん|お父さん|Bapak orang lain
7|68|ごりょうしん|ご両親|Kedua orang tua orang lain
7|69|いもうとさん|妹さん|Adik perempuan orang lain
7|70|おとうとさん|弟さん|Adik laki-laki orang lain
7|71|あねさん|姉さん|Kakak perempuan orang lain
7|72|おにさん|鬼さん|Kakak laki-laki orang lain
7|73|ごきょうだい|ご兄弟|Saudara orang lain
7|74|おくさん|奥さん|Istri orang lain
7|75|ごしゅじん|ご主人|Suami orang lain
7|76|ごふうふ|ご夫婦|Suami istri orang lain
7|77|むすめさん|娘さん|Anak perempuan orang lain
7|78|むすこさん|息子さん|Anak laki-laki orang lain
7|79|おこさん|お子さん|Anak-anak orang lain
8|1|ハンサム(な)||Tampan,ganteng
8|2|きれい(な)|綺麗(な)|Indah,cantik,bersih
8|3|しずか(な)|静か(な)|Tenang,sunyi
8|4|にぎやか(な)|賑やか(な)|Ramai
8|5|ゆうめい(な)|有名(な)|Terkenal,ternama
8|6|しんせつ(な)|親切(な)|Ramah,baik hati
8|7|げんき(な)|元気(な)|Sehat,kuat,semangat
8|8|ひま(な)|暇(な)|Senggang,luang
8|9|べんり(な)|便利(な)|Praktis
8|10|すてき(な)|素敵(な)|Indah,bagus sekali
8|11|おおきい|大きい|Besar
8|12|ちいさい|小さい|Kecil
8|13|あたらしい|新しい|Baru
8|14|ふるい|古い|Lama,kuno
8|15|いい（よい）|いい（良い）|Baik,bagus
8|16|わるい|悪い|Jelek,buruk,jahat
8|17|あつい|暑い|Panas (cuaca)
8|18|あつい|熱い|Panas (benda)
8|19|さむい|寒い|Dingin (cuaca)
8|20|つめたい|冷たい|Dingin (benda)
8|21|むずかしい|難しい|Sulit,sukar,susah
8|22|やさしい|易しい|Gampang,mudah
8|23|たかい|高い|Tinggi,mahal
8|24|やすい|安い|Murah
8|25|ひくい|低い|Rendah
8|26|おもしろい|面白い|Menarik,menyenangkan,lucu
8|27|おいしい|美味しい|Enak,lezat
8|28|いそがしい|忙しい|Sibuk
8|29|たのしい|楽しい|Menyenangkan
8|30|しろい|白い|Putih
8|31|くろい|黒い|Hitam
8|32|あかい|赤い|Merah
8|33|あおい|青い|Biru
8|34|さくら|桜|Bunga sakura
8|35|やま|山|Gunung
8|36|まち|町|Kota
8|37|たべもの|食べ物|Makanan
8|38|くるま|車|Kendaraan (mobil)
8|39|ところ|所|Tempat
8|40|りょう|寮|Asrama
8|41|べんきょう|勉強|Pelajaran
8|42|せいかつ|生活|Kehidupan
8|43|しごと|仕事|Pekerjaan
8|44|どう||Bagaimana
8|45|どんな||Yang bagaimana,macam apa
8|46|どれ||Yang mana (lebih dari tiga)
8|47|とても||Sangat,amat
8|48|あまり||Tidak begitu (diikuti bentuk negatif)
8|49|そして||Dan,kemudian
8|50|―がー||-,tetapi-
8|51|おげんきですか|お元気ですか|Apa kabar?
8|52|そうですね||Bagaimana, ya…
8|53|にほんのせいかつになれましたか|日本の生活に慣れましたか|Apakah Anda terbiasa dengan kehidupan di Jepang?
8|54|もういっぱいいかがですか|もう一杯かがですか|Bagaimana kalau tambah lagi?
8|55|いいえ、けっこうです|いいえ、結構です|Terima kasih, sudah cukup
8|56|もうーです||Sudah - …
8|57|そろそろしつれいします|そろそろ失礼します|Maaf, saatnya kami mohon diri
8|58|またいらっしゃってください|またいらっしゃって下さい|Silakan datang kembali
8|59|みどり|緑|Hijau
8|60|むらさき|紫|Ungu
8|61|きいろい|黄色い|Kuning
8|62|ちゃいろい|茶色い|Cokelat
8|63|ピンク||Pink
8|64|オレンジ||Oranye
8|65|グレー||Abu-abu
8|66|ベージュ||Abu-abu kecoklatan
8|67|あじ|味|Rasa
8|68|あまい|甘い|Manis
8|69|からい|辛い|Pedas
8|70|にがい|苦い|Pahit
8|71|しおからい|塩辛い|Asin
8|72|すっぱい|酸っぱい|Asam
8|73|うすい|薄い|Tipis
8|74|こい|濃い|Kental
9|1|わかります|分かります|Mengerti,paham
9|2|あります||Ada,mempunyai
9|3|すき（な）|好き（な）|Suka,gemar
9|4|きらい（な）|嫌い（な）|Tidak suka,benci
9|5|じょうず（な）|上手（な）|Pandai,pintar,jago
9|6|へた（な）|下手（な）|Tidak pandai,bodoh,tidak mahir
9|7|りょうり|料理|Masakan
9|8|のみもの|飲み物|Minuman
9|9|スポーツ||Olahraga
9|10|やきゅう|野球|Baseball,bisbol
9|11|ダンス||Dansa
9|12|おんがく|音楽|Music
9|13|うた|歌|Lagu
9|14|クラシック||Klasik
9|15|ジャズ||Jazz
9|16|コンサート||Konser
9|17|カラオケ||Karaoke
9|18|かぶき|歌舞伎|Kabuki (drama tradisional Jepang)
9|19|え|絵|Gambar
9|20|じ|字|Huruf
9|21|かんじ|漢字|Kanji,aksara China
9|22|ひらがな||Huruf hiragana
9|23|カタカナ||Huruf katakana
9|24|ローマじ|ローマ字|Huruf latin
9|25|こまかいおかね|細かいお金|Uang kecil,uang koin
9|26|チケット||Tiket
9|27|じかん|時間|Waktu
9|28|ようじ|用事|Keperluan
9|29|やくそく|約束|Janji
9|30|ごしゅじん|ご主人|Suami (orang lain)
9|31|おっと／しゅじん|夫／主人|Suami (sendiri)
9|32|おくさん|奥さん|Istri (orang lain)
9|33|つま／かない|妻／家内|Istri (sendiri)
9|34|こども|子供|Anak
9|35|よく||Dengan baik,sering
9|36|だいたい|大体|Hampir,kira-kira,sebagian besar
9|37|たくさん|沢山|Banyak
9|38|すこし|少し|Sedikit
9|39|ぜんぜん|全然|Sama sekali tidak
9|40|はやく|早く|Cepat
9|41|―から||Dari -
9|42|どうして||Kenapa,mengapa
9|43|ざんねんですね|残念ですね|Sayang sekali ya…
9|44|すみません||Permisi,maaf
9|45|もしもし||Halo
9|46|ああ||Ah/oh… (ungkapan saat mengetahui siapa lawan bicara)
9|47|―いっしょにいかがですか|一緒にいかがですか|Bagaimana kalau bersama-sama? (ajakan)
9|48|（は）ちょっと||Maaf ya, saya tidak bisa… (menolak ajakan)
9|49|だめですか|駄目ですか|Tidak bisa, ya?
9|50|またこんどおねがいします|また今度お願いします|Tolong lain kali saja
9|51|ポップス||Music pop
9|52|ロック||Music rock
9|53|ラテン||Music latin
9|54|みんよう|民謡|Lagu rakyat
9|55|ミュージカル||Musical
9|56|オペラ||Opera
9|57|えいが|映画|Film
9|58|ホラー||Horror
9|59|アニメ||Animasi,kartun
9|60|ドキュメンタリー||Dokumenter
9|61|れんあい|恋愛|Percintaan
9|62|ミステリー||Misteri
9|63|ぶんげい|文芸|Kesusastraan
9|64|せんそう|戦争|Perang
9|65|きげき|喜劇|Komedi
9|66|アクション||Aksi
9|67|ソフトボール||Softball
9|68|ラグビー||Rugby
9|69|バレーボール||Bola voli
9|70|バスケットボール||Bola basket
9|71|テニス||Tenis
9|72|ボーリング||Bowling
9|73|スキー||Ski
9|74|スケート||Skate
9|75|ピンポン、たっきゅう|ピンポン、卓球|Pingpong
9|76|すもう|相撲|Sumo
9|77|じゅうどう|柔道|Judo
9|78|けんどう|剣道|Kendo
9|79|すいえい|水泳|Renang
10|1|います||Ada (untuk benda hidup)
10|2|あります||Ada (untuk benda mati)
10|3|いろいろ（な）|色々（な）|Bermacam-macam
10|4|おとこのひと|男の人|Laki-laki,pria
10|5|おんなのひと|女の人|Wanita
10|6|おとこのこ|男の子|Anak laki-laki
10|7|おんなのこ|女の子|Anak perempuan
10|8|いぬ|犬|Anjing
10|9|ねこ|猫|Kucing
10|10|き|木|Pohon
10|11|もの|物|Barang
10|12|フィルム||Film
10|13|でんち|電池|Baterai
10|14|はこ|箱|Kotak,peti
10|15|スイッチ||Tombol
10|16|れいぞうこ|冷蔵庫|Lemari es,kulkas
10|17|テーブル||Meja
10|18|ベッド||Tempat tidur
10|19|たな|棚|Lemari
10|20|ドア||Pintu
10|21|まど|窓|Jendela
10|22|ポスト||Kotak pos
10|23|ビル||Bangunan
10|24|こうえん|公園|Taman
10|25|きっさてん|喫茶店|Kedai minum
10|26|ほんや|本屋|Toko buku
10|27|―や|―屋|Toko -
10|28|のりば|乗り場|Tempat naik (kendaraan)
10|29|けん|県|Prefektur -
10|30|うえ|上|Atas
10|31|した|下|Bawah
10|32|まえ|前|Depan
10|33|うしろ|後ろ|Belakang
10|34|みぎ|右|Kanan
10|35|ひだり|左|Kiri
10|36|なか|中|Tengah
10|37|そと|外|Luar
10|38|となり|隣|Sebelah,tetangga
10|39|ちかく|近く|Di dekat
10|40|あいだ|間|Di antara
10|41|―やー（など）||, dan lain lain
10|42|いちばん|一番|Paling
10|43|―だんめ|―段目|Tingkat yang ke -
10|44|（どうも）すみません||Terima kasih
10|45|チリソース||Saus sambal cabe
10|46|おく|奥|Bagian belakang dalam
10|47|スパイス・コーナー||Tempat penjualan bumbu di swalayan
10|48|ディズニーランド||Disneyland
10|49|げんかん|玄関|Pintu masuk rumah Jepang
10|50|トイレ||Toilet
10|51|ふろば|風呂場|Kamar mandi
10|52|せんめんじょ|洗面所|Tempat cuci tangan
10|53|だいどころ|台所|Dapur
10|54|しょくどう|食堂|Ruang makan,kantin
10|55|いま|居間|Ruang tamu
10|56|ろうか|廊下|Lorong,koridor
10|57|ベランダ||Serambi,beranda
11|1|います||Ada,mempunyai
11|2|います||Ada,tinggal
11|3|かかります|掛かります|Memakan,memerlukan (waktu,uang)
11|4|やすみます|休みます|Tidak masuk (kerja)
11|5|ひとつ|一つ|Satu buah (bilangan untuk barang)
11|6|ふたつ|二つ|Dua
11|7|みっつ|三つ|Tiga
11|8|よっつ|四つ|Empat
11|9|いつつ|五つ|Lima
11|10|むっつ|六つ|Enam
11|11|ななつ|七つ|Tujuh
11|12|やっつ|八つ|Delapan
11|13|ここのつ|九つ|Sembilan
11|14|とお|十|Sepuluh
11|15|いくつ||Berapa banyak (buah)
11|16|ひとり|一人|Seorang
11|17|ふたり|二人|Dua orang
11|18|―にん|―人|~orang
11|19|―だい|―台|~buah (mesin,mobil)
11|20|―まい|―枚|~lembar (benda tipis)
11|21|―かい|―回|~kali
11|22|りんご|林檎|Apel
11|23|みかん|蜜柑|Jeruk
11|24|サンドイッチ||Sandwich
11|25|カレー（ライス）||Nasi kare
11|26|アイスクリーム||Es krim
11|27|きって|切手|Perangko
11|28|はがき|葉書|Kartu pos
11|29|ふうとう|封筒|Amplop
11|30|そくたつ|速達|Surat kilat
11|31|かきとめ|書留|Surat tercatat
11|32|エアメール/こうくうびん|航空便|Pos udara
11|33|ふなびん|船便|Pos laut
11|34|りょうしん|両親|Orang tua
11|35|きょうだい|兄弟|Saudara
11|36|あに|兄|Kakak laki-laki (sendiri)
11|37|おにいさん|お兄さん|Kakak laki-laki (orang lain)
11|38|あね|姉|Kakak perempuan (sendiri)
11|39|おねえさん|お姉さん|Kakak perempuan (orang lain)
11|40|おとうと|弟|Adik laki-laki sendiri
11|41|おとうとさん|弟さん|Adik laki-laki orang lain
11|42|いもうと|妹|Adik perempuan sendiri
11|43|いもうとさん|妹さん|Adik perempuan orang lain
11|44|がいこく|外国|Luar negeri
11|45|～じかん|～時間|~jam
11|46|～しゅうかん|～週間|~minggu
11|47|～かげつ|～ヶ月|~bulan
11|48|～ねん|～年|~tahun
11|49|～ぐらい||~kira-kira,sekitar
11|50|どのくらい||Berapa lama
11|51|ぜんぶで|全部で|Semuanya
11|52|みんな|皆|Semuanya,seluruhnya (orang)
11|53|～だけ||Hanya ~saja
11|54|いらっしゃいませ||Selamat datang
11|55|いい(お)てんきですね|いい(お)天気ですね|Cuacanya bagus, ya…
11|56|おでかけですか|お出かけですか|Mau pergi keluar?
11|57|ちょっと～まで||Ke ~
11|58|いっていらっしゃい|行っていらっしゃい|Saya pergi
11|59|いってまいります|行って参ります|Saya segera kembali
11|60|それから||Kemudian
11|61|オーストラリア||Australia
11|62|ていしょく|定食|Satu set makanan/paketan makanan
11|63|ランチ||Makan siang
11|64|てんどん|天丼|Nasi dengan tempura di atasnya
11|65|おやこどん|親子丼|Nasi dengan daging ayam dan telur di atasnya
11|66|ぎゅうどん|牛丼|Nasi dengan daging sapi di atasnya
11|67|やさいいため|野菜炒め|Sayur tumis
11|68|やきにく|焼肉|Daging panggang
11|69|つけもの|漬物|Asinan (sayur)
11|70|みそしる|味噌汁|Soto tauco Jepang
11|71|おにぎり|お握り|Nasi kepal
11|72|てんぷら||Gorengan
11|73|すし|寿司|Sushi
11|74|うどん|饂|Mi putih Jepang
11|75|ラーメン|ラー麺|Mi kuah cina
11|76|そば|蕎麦|Mi hitam Jepang
11|77|やきそば|焼き蕎麦|Mi goreng Jepang
11|77|おこのみやき|お好み焼き|Martabak ala Jepang
11|78|ハンバーグ||Hamburg (nama kota di jerman)
11|79|コロッケ||Kroket
11|80|えびフライ|海老フライ|Udang goring tepung roti
11|81|フライドチキン||ayam goring
11|82|サラダ||Selada
11|83|スープ||Soto\\sup
11|84|スパゲティー||Spaghetti
11|85|ピザ||Pizza
11|86|ハンバーガー||Hamburger
11|87|サンドウィッチ||Sandwich
11|88|トースト||Toast (roti panggang)
11|89|ココア||Minuman kokoa
11|90|コーラ||Cola-cola
12|1|かんたん（な）|簡単(な)|Mudah
12|2|ちかい|近い|Dekat
12|3|とおい|遠い|Jauh
12|4|はやい|早い|Cepat
12|5|おそい|遅い|Lambat
12|6|すくない|少ない|Sedikit
12|7|あたたかい|暖かい|Hangat
12|8|すずしい|涼しい|Sejuk
12|9|あまい|甘い|Manis
12|10|からい|辛い|Pedas
12|11|おもい|重い|Berat
12|12|かるい|軽い|Ringan
12|13|いい||Baik
12|14|きせつ|季節|Musim
12|15|はる|春|Musim semi
12|16|なつ|夏|Musim panas
12|17|あき|秋|Musim gugur
12|18|ふゆ|冬|Musim dingin
12|19|てんき|天気|Cuaca
12|20|あめ|雨|Hujan
12|21|ゆき|雪|Salju
12|22|くもり|曇り|Mendung
12|23|ホテル||Hotel
12|24|くうこう|空港|Bandara
12|25|うみ|海|Laut
12|26|せかい|世界|Dunia
12|27|パーティー||Pesta
12|28|（お）まつり|（お）祭り|Perayaan,festival
12|29|しけん|試験|Ujian
12|30|すきやき|すき焼き|Sukiyaki (semur daging sapi)
12|31|（お）すし|(お)寿司|Sushi (nasi yang dicampur dengan cuka diatasnya diberi ikan mentah)
12|32|さしみ|刺身|Sashimi (irisan daging ikan mentah)
12|33|てんぷら||Tempura (gorengan cumi-cumi,udang,sayur)
12|34|いけばな|活け花|Seni merangkai bunga
12|35|もみじ|紅葉|Daun momiji/maple,daun warna merah
12|36|どちら||Yang mana (dari dua)
12|37|どちらも||Keduanya
12|38|ずっと||Jauh lebih (untuk perbandingan)
12|39|はじめまして|始めまして|Untuk pertama kali
12|40|ただいま||Saya kembali (ungkapan ketika sampai rumah)
12|41|おかえりなさい|お帰りなさい|Selamat datang kembali
12|42|すごいですね|凄いですね|Hebat,ya
12|43|でも||Akan tetapi
12|44|つかれた|疲れた|Capek, lelah
13|1|あそびます|遊びます|Bermain
13|2|およぎます|泳ぎます|Berenang
13|3|むかえます|迎えます|Menjemput
13|4|つかれます|疲れます|Lelah,capek
13|5|だします（てがみを～）|出します|Mengirim (surat)
13|6|はいります（きっさてんに～）|入ります|Masuk (ke ruang minum/coffe shop)
13|7|でます（きっさてんを～）|出ます|Keluar (dari ruang minum/coffe shop)
13|8|けっこんします|結婚します|Menikah
13|9|かいものします|買い物します|Berbelanja
13|10|しょくじします|食事します|Makan besar
13|11|さんぽします（こうえんを～）|散歩します|Berjalan-jalan (taman)
13|12|たいへん（な）|大変（な）|Berat,sulit,sukar
13|13|ほしい|欲しい|Ingin,menginginkan
13|14|さびしい|寂しい|Sepi,sunyi
13|15|ひろい|広い|Luas,lebar
13|16|せまい|狭い|Sempit
13|17|しやくしょ|市役所|Kantor walikota
13|18|プール||Kolam renang
13|19|かわ|川|Sungai
13|20|けいざい|経済|Ekonomi
13|21|びじゅつ|美術|Seni
13|22|つりします|釣りします|Memancing
13|23|スキー||Bermain ski
13|24|かいぎ|会議|Rapat
13|25|とうろく|登録|Pendaftaran,registrasi
13|26|しゅうまつ|週末|Akhir minggu/pecan
13|27|げつまつ|月末|Akhir bulan
13|28|ねんまつ|年末|Akhir tahun
13|29|～ごろ||Kira-kira (menyatakan waktu)
13|30|なにか|何か|Sesuatu
13|31|どこか|何処か|Di suatu tempat
13|32|おなかがすきました|お腹が空きました|Lapar
13|33|おなかがいっぱい|お腹がいっぱい|Kenyang
13|34|のどがかわきました|喉が渇きました|Haus
13|35|そうですか||Ya,betul
13|36|そうしましょう||Ya,mari/baiklah
13|37|ごちゅうもんは|ご注文は|Pesanan anda?
13|38|ていしょく|定食|Makanan set/paketan
13|39|ぎゅうどん|牛丼|Gyudon (nasi dengan daging sapi di atasnya)
13|40|しょうしょうおまちください|少々お待ちください|Tolong tunggu sebentar
13|41|べつべつに|別々に|Sendiri-sendiri,masing-masing
13|42|ロシア||Rusia
13|43|つるや|鶴や|Tsuruya (nama restoran)
13|44|おはようテレビ||Nama acara televise
13|45|はくぶつかん|博物館|Museum
13|46|びじゅつかん|美術館|Gedung kesenian
13|47|としょかん|図書館|Gedung perpustakaan
13|48|えいがかん|映画館|Gedung bioskop
13|49|どうぶつえん|動物園|Kebun binatang
13|50|しょくぶつえん|植物園|Kebun raya
13|51|ゆうえんち|遊園地|Taman bermain
13|52|おてら|お寺|Kuil Budha
13|53|じんじゃ|神社|Kuil Shinto
13|54|きょうかい|協会|Gereja
13|55|モスク||Masjid
13|56|たいいくかん|体育館|Gedung olahraga
13|57|プール||Kolam renang
13|58|こうえん|公園|Taman
13|59|たいしかん|大使館|Kedutaan besar
13|60|にゅうこくかんりきょく|入国管理局|Biro imigrasi
13|61|しやくしょ|市役所|Kantor balaikota
13|62|けいさつしょ|警察署|Kantor polisi
13|63|こうばん|交番|Pos polisi
13|64|しょうぼうしょ|消防署|Pos pemadam kebakaran
13|65|ちゅうしゃじょう|駐車場|Tempat parkir
13|66|だいがく|大学|Universitas
13|67|こうこう|高校|SMU
13|68|ちゅうがっこう|中学校|SMP
13|69|しょうがっこう|小学校|SD
13|70|ようちえん|幼稚園|TK
13|71|にくや|肉屋|Toko daging
13|72|パンや|パン屋|Toko roti
13|73|さかなや|魚屋|Toko ikan
13|74|さかや|酒屋|Toko minuman keras
13|75|やおや|八百屋|Toko sayur-sayuran
13|76|きっさてん|喫茶店|Kedai minum
13|77|コンビに||Toko kecil 24 jam
13|78|スーパー||Super market, swalayan
13|79|デパート||Departemen store, toserba
14|1|つけます|附けます|Menyalakan,memasang (listrik)
14|2|けします|消します|Memadamkan,mematikan (listrik)
14|3|あけます|開けます|Membuka
14|4|しめます|閉めます|Menutup
14|5|いそぎます|急ぎます|Terburu-buru,tergesa-gesa
14|6|まちます|待ちます|Menunggu
14|7|とめます|止めます|Menghentika
14|8|まがります（みぎへ～）|曲がります（右へ～）|Belok (ke kanan)
14|9|もちます|持ちます|Memegang,membawa
14|10|とります|取ります|Mengambil
14|11|てつだいます|手伝います|Membantu
14|12|よびます|呼びます|Memanggil
14|13|はなします|話します|Berbicara
14|14|みせます|見せます|Memperlihatkan
14|15|おしえます（じゅしょうを～）|教えます（住所を～|Memberitahukan,mengajar
14|16|はじめます|始めます|Memulai
14|17|ふります（あめが～）|降ります（雨が～）|Turun (hujan,salju)
14|18|コピーします||Mengkopi
14|19|エアコン||AC,pendingin ruangan
14|20|パスポート||Paspor
14|21|なまえ|名前|Nama
14|22|じゅうしょ|住所|Alamat
14|23|ちず|地図|Peta
14|24|しお|塩|Garam
14|25|さとう|砂糖|Gula
14|26|よみかた|読み方|Cara membaca
14|27|～かた|～方|Cara -
14|28|ゆっくり||Pelan-pelan
14|29|すぐ||Segera
14|30|また||Lagi,berikutnya
14|31|あとで|後で|Nanti,setelah ini
14|32|もうすこし|もう少し|Sedikit lagi
14|33|もう||~lagi
14|34|いいですよ||Tentu
14|35|さあ||Mari/ayo (digunakan ketika mengajak dengan
14|36|あれ？||He? (digunakan ketika menemukan hal aneh)
14|37|しんごうをみぎへまがってください|信号を右へ曲がってください|Tolong belok kanan di tempat lampu lalu lintas
14|38|まっすぐ|真っ直ぐ|Terus
14|39|これでおねがいします|これでお願いします|Tolong yang ini
14|40|おつり|お釣り|Uang kembalian
14|41|うめだ|梅田|Nama kota di Osaka
15|1|たちます|立ちます|Berdiri
15|2|すわります|座ります|Duduk
15|3|つかいます|使います|Memakai,menggunakan
15|4|おきます|置きます|Menaruh,meletakkan
15|5|つくります|作ります|Membuat,memproduksi
15|6|うります|売ります|Menjual
15|7|しります|知ります|Tahu,kenal
15|8|すみます|住みます|Tinggal,menempati
15|9|けんきゅうします|研究します|Meneliti
15|10|しっています|知っています|Mengetahui,mengenal
15|11|すんでいます（おおさかに～）|住んでいます（大阪に～）|Sedang tinggal/menempati (di oosaka)
15|12|しりょう|資料|Data,bahan-bahan
15|13|カタログ||Catalog
15|14|じこくひょう|時刻表|Jadwal
15|15|ふく|服|Pakaian
15|16|せいひん|製品|Komoditi,barang jadi
15|17|ソフト||Software,perangkat lunak
15|18|せんもん|専門|Jurusan,keahlian
15|19|はいしゃ|歯医者|Dokter gigi
15|20|とこや|床屋|Tukang pangkas rambut, tukang cukur
15|21|プレイガイド||Tempat penjualan karcis
15|22|どくしん|独身|Bujang,belum berkeluarga
15|23|とくに|特に|Khususnya, terutama
15|24|おもいだします|思い出します|Mengingat,merasa
15|25|（ご）かぞく|（ご）家族|Keluarga (untuk orang lain)
15|26|いらっしゃいます||Ada (lebih sopan dari います)
15|27|こうこう|高校|SMU
15|28|にほんばし|日本橋|Nama tempat di Osaka
16|1|のります（でんしゃに～）|乗ります（電車に～）|Naik (ke kereta api)
16|2|おります（でんしゃを～）|降ります（電車を～）|Turun (ke kereta api)
16|3|のりかえます|乗り換えます|Ganti/pindah kendaraan
16|4|あびます（シャワーを～）|浴びます（シャワーを～）|Mandi
16|5|いれます|入れます|Memasukkan
16|6|だします|出します|Mengeluarkan (barang,pendapat)
16|7|はいります（だいがくに～)|入ります（大学に～）|Masuk (universitas)
16|8|でます（だいがくを～）|出ます（大学を～）|Menamatkan (universitas)
16|9|やめます（かいしゃを～）|止めます（会社を～）|Meninggalkan,berhenti (kerja)
16|10|おします|押します|Menekan,mendorong
16|11|わかい|若い|Muda
16|12|ながい|長い|Panjang
16|13|みじかい|短い|Pendek,singkat
16|14|あかるい|明るい|Terang
16|15|くらい|暗い|Gelap
16|16|せがたかい|背が高い|Postur tinggi
16|17|あたまがいい|頭がいい|Pintar,pandai
16|18|からだ|体|Badan,tubuh
16|19|あたま|頭|Kepala
16|20|かみ|髪|Rambut kepala
16|21|かお|顔|Wajah
16|22|め|目|Mata
16|23|みみ|耳|Telinga
16|24|くち|口|Mulut
16|25|は|歯|Gigi
16|26|おなか|お腹|Perut
16|27|あし|足|Kaki
16|28|サービス||Pelayanan
16|29|ジョギング||Jogging
16|30|シャワー||Shower
16|31|みどり|緑|Hijau
16|32|おてら|お寺|Kuil Budha
16|33|じんじゃ|神社|Kuil Shinto
16|34|りゅうがくせい|留学生|Mahasiswa asing
16|35|～ばん|～番|Nomor -
16|36|どうやって||Dengan cara bagaimana
16|37|どの||Yang mana (lebih dari tiga)
16|38|（いいえ）まだまだです||Tidak, belum memuaskan (ungkapan merendahkan diri)
16|39|おひきだしですか|お引き出しですか|Apakah anda mau mengambil uang? (bank/atm)
16|40|まず||Pertama-tama
16|41|キャッシュカード||Kartu cash, kartu ATM
16|42|あんしょうばんごう|暗証番号|Nomor PIN
16|43|つぎに|次に|Selanjutnya,kemudian
16|44|きんがく|金額|Jumlah uang
16|45|かくにん|確認|Penegasan,konfirmasi
16|46|ボタン||Tombol
16|47|JR||Japan Railways (perusahaan kereta api Jepang)
16|48|アジア||Asia
16|49|バンドン||Bandung
16|50|ベラクルス||Velacruz (Mexico)
16|51|フランケン||Franken (Jerman)
16|52|ベトナム||Vietnam
16|53|フェ||Hue (Vietnam)
16|54|だいがくまえ||Nama halte bus (hanya perumpamaan)
17|1|おぼえます|覚えます|Mengingat,menghafal
17|2|わすれます|忘れます|Lupa
17|3|なくします|無くします|Hilang,kehilangan
17|4|だします（レポートを～）|出します（レポートを～）|Menyerahkan (laporan)
17|5|はらいます|払います|Membayar
17|6|かえします|返します|Mengembalikan
17|7|でかけます|出かけます|Pergi ke luar, berangkat ke luar
17|8|ぬぎます|脱ぎます|Menanggalkan,mencopoti,melepaskan (pakaian)
17|9|もっていきます|持って行きます|Membawa pergi (barang)
17|10|もってきます|持って来ます|Membawa datang (barang)
17|11|もってかえります|持って帰ります|Membawa pulang (barang)
17|12|しんぱいします|心配します|Cemas,khawatir
17|13|ざんぎょうします|残業します|Lembur (kerja)
17|14|しゅっちょうします|出張します|Dinas ke luar kota
17|15|のみます（くすりを～）|飲みます（薬を～）|Minum (obat)
17|16|はいります（おふろに～）|入ります（お風呂に～）|Masuk (ke kamar mandi)
17|17|たいせつ（な）|大切（な）|Penting,berharga,bernilai
17|18|だいじょうぶ（な）|大丈夫（な）|Tidak apa-apa
17|19|あぶない|危ない|Berbahaya
17|20|もんだい|問題|Pertanyaan,masalah
17|21|こたえ|答え|Jawaban
17|22|きんえん|禁煙|Larangan merokok
17|23|（けんこう）ほうけんしょう|（健康）法検証|Kartu asuransi (kesehatan)
17|24|かぜ|風|Angin
17|25|かぜ|風邪|Masuk angin
17|26|ねつ|熱|Panas badan,demam
17|27|びょうき|病気|Penyakit,sakit
17|28|くすり|薬|Obat
17|29|おふろ|お風呂|Kamar mandi
17|30|うわぎ|上着|Jaket
17|31|したぎ|下着|Pakaian dalam
17|32|せんせい|先生|Dokter (panggilan untuk dokter)
17|33|２，３にち|２，３日|2 atau 3 hari
17|34|～までに||Paling lambat sebelum (batas waktu)
17|35|ですから||Oleh karena itu
17|36|どうしましたか||Ada apa?
17|37|（が）いたいです|（が）痛いです|(-)sakit
17|38|のど|喉|Tenggorokan
17|39|おだいじに|お大事に|Semoga lekas sembuh
18|1|できます|出来ます|Dapat,bisa,mampu
18|2|あらいます|洗います|Mencuci
18|3|ひきます|引きます|Menarik
18|4|ひきます|弾きます|Bermain (piano,gitar)
18|5|うたいます|歌います|Bernyanyi
18|6|あつめます|集めます|Mengumpulkan
18|7|すてます|捨てます|Membuang
18|8|かえます|変えます|Mengganti,menukar
18|9|うんてんします|運転します|Mengemudi,menyetir
18|10|よやくします|予約します|Memesan
18|11|ピアノ||Piano
18|12|～メートル||～Meter
18|13|こくさい|国際|Internasional
18|14|げんきん|現金|Uang kontan,uang tunai
18|15|しゅみ|趣味|Kegemaran,hobi
18|16|にっき|日記|Catatan harian,buku diary
18|17|おいのり|お祈り|Doa,sembahyang
18|18|おいのりします|お祈りします|Berdoa,bersembahyang
18|19|いのります|祈ります|Berdoa,bersembahyang
18|20|かいちょう|会長|Presiden (komunitas),kepala komunitas
18|21|ぶちょう|部長|Kepala bagian,kepala departemen
18|22|しゃちょう|社長|Kepala perusahaan
18|23|どうぶつ|動物|Binatang
18|24|うま|馬|Kuda
18|25|へえ||Masa? (digunakan ketika terkejut/kagum)
18|26|それはおもしろいですね|それは面白いですね|Itu menarik ya…
18|27|なかなか|中々|Tidak mudah,sulit sekali (diikuti bentuk negative)
18|28|ぼくじょう|牧場|Padang rumput ternak
18|29|ほんとうですか|本当ですか|Benarkah?
18|30|ぜひ|是非|Benar-benar,mesti (berkeinginan atau mengajak)
18|31|ビートルズ||Beatles (band Inggris)
19|1|のぼります|上ります/登ります|Naik,mendaki
19|2|とまります（ホテルに～）|泊まります（ホテルに～）|Menginap,bermalam (di hotel)
19|3|そうじします|掃除します|Membersihkan
19|4|せんたくします|選択します|Mencuci
19|5|れんしゅうします|練習します|Berlatih
19|6|なります|成ります|Menjadi
19|7|ねむい|眠い|Mengantuk
19|8|つよい|強い|Kuat
19|9|よわい|弱い|Lemah
19|10|ちょうしがいい|調子がいい|Kondisi badan baik
19|11|ちょうしがわるい|調子が悪い|Kondisi badan kurang baik
19|12|ちょうし|調子|Kondisi,keadaan (badan)
19|13|ゴルフ||Golf
19|14|すもう|相撲|Sumo
19|15|パチンコ||Alat judi Jepang
19|16|お茶||The
19|17|ちゃのゆ|茶の湯|Upacara minum teh
19|18|ひ|日|Hari
19|19|いちど|一度|Satu kali
19|20|いちども|一度も|Satu kalipun tidak (diikuti bentuk negatif)
19|21|だんだん||Berangsur-angsur
19|22|もうすぐ||Tidak lama lagi
19|23|おかげさまで|お蔭様で|Berkat doa/bantuan Anda
19|24|かんぱい|乾杯|Tos,bersulang (diucapkan ketika bersulang)
19|25|じつは|実は|Sebenarnya…
19|26|ダイエット||Diet
19|27|ダイエットします||Berdiet
19|28|なんかいも|何回も|Beberapa kali pun
19|29|しかし||Akan tetapi
19|30|むり（な）|無理（な）|Berlebihan,mustahil
19|31|からだにいい|体にいい|Baik untuk badan
19|32|ケーキ||Cake, kue Eropa
19|33|かつしかほくさい|葛飾北斎|Pelukis dan pengukir papan kayu pada zaman edo (1760-1849)
20|1|いります（ビザが～）|要ります（ビザが～）|Memerlukan (visa)
20|2|しらべます|調べます|Memeriksa,menyelidiki
20|3|なおします|直します|Memperbaiki,membetulkan
20|4|しゅうりします|修理します|Memperbaiki (alat/service)
20|5|でんわします|電話します|Menelepon
20|6|ぼく|僕|Aku (kata ganti orang informal pengganti 私)
20|7|きみ|君|Kamu (kata ganti orang informal pengganti あな た)
20|8|～くん|～君|Saudara ~ (pengganti ~さん)
20|9|うん||Ya (informal)
20|10|ううん||Tidak (informal)
20|11|サラリーマン||Pegawai,karyawan perusahaan
20|12|ことば|言葉|Kata,Bahasa,Istilah
20|13|ぶっか|物価|Harga barang
20|14|きもの|着物|Kimono
20|15|ビザ||Visa
20|16|はじめ|始め|Awal,mula-mula
20|17|おわり|終わり|Akhir,selesai
20|18|こっち||Sini (informal dari こちら)
20|19|そっち||Situ (informal dari そちら)
20|20|あっち||Sana (informal dari あちら)
20|21|どっち||Yang mana/sebelah mana (informal dari どち ら)
20|22|このあいだ|この間|Tempo hari,beberapa hari yang lalu
20|23|みんなで|皆で|Kita semua, kami semua
20|24|～けど||～、tetapi (informal dari ~が)
20|25|くにへかえるの？|国へ帰るの？|Apakah kamu pulang ke negaramu?
20|26|どうするの？||Bagaimana kamu akan melakukannya?
20|27|どうしようかな～||Bagaimana melakukannya ya.. (ngomong sendiri)
20|28|よかったら||Jika kamu bersedia,jika kamu mau
20|29|いろいろ|色々|Segala sesuatunya…
21|1|おもいます|思います|Mengira,berpikir,menduga
21|2|いいます|言います|Berkata,mengatakan
21|3|たります|足ります|Cukup,mencukupi
21|4|かちます|勝ちます|Menang
21|5|まけます|負けます|Kalah
21|6|あります（おまつりが～）|あります（お祭りが～）|Ada (festival)
21|7|やくにたちます|役に立ちます|Berguna,berfaedah,bermanfaat
21|8|むだ（な）|無駄（な）|Tidak berguna,sia-sia
21|9|ふべん（な）|不便（な）|Tidak praktis
21|10|おなじ|同じ|Sama
21|11|すごい|凄い|Hebat,bukan main
21|12|しゅしょう|首相|Perdana menteri
21|13|だいとうりょう|大統領|Presiden
21|14|せいじ|政治|Politik
21|15|ニュース||Berita
21|16|スピーチ||Pidato
21|17|しあい|試合|Pertandingan
21|18|アルバイト||Kerja sambilan
21|19|いけん|意見|Pendapat
21|20|（お）はなし|（お）話|Pembicaraan,cerita
21|21|ユーモア||Lelucon,humor
21|22|むだ|無駄|Kesia-siaan
21|23|デザイン||Desain,model
21|24|こうつう|交通|Lalu lintas,transportasi
21|25|ラッシュ||Jam sibuk
21|26|さいきん|最近|Akhir-akhir ini,belakangan ini
21|27|たぶん|多分|Barangkali,mungkin
21|28|きっと||Pasti
21|29|ほんとうに|本当に|Benar-benar
21|30|そんなに||Tidak begitu (diikuti bentuk negatif)
21|31|～について||Tentang
21|32|しかたがありません|仕方がありません|Apa boleh buat/Tidak ada pilihan lain
21|33|～でものみませんか|～でも飲みませんか|Bagaimana kalau kita minum/apa saja
21|34|しばらくですね||Sudah lama tidak berjumpa…
21|35|もちろん||Tentu saja
21|36|みないと。。。|見ないと。。。|Saya harus menonton itu
21|37|カンガルー||Kangguru
21|38|キャプテンクック||Kapten james cook (1728-1779
22|1|きます（シャツを～）|着ます（シャツを～）|Memakai (baju,kemeja)
22|2|はきます（くつを～）|履きます（靴を～）|Memakai (sepatu,rok)
22|3|かぶります（ぼうしを～）|被ります（防止を～）|Memakai (topi,dll)
22|4|かけます（めがねを～）|掛けます（眼鏡を～）|Memakai (kacamata)
22|5|うまれます|生まれます|Lahir
22|6|コート||Mantel,jas
22|7|スーツ||Setelan pakaian/jas
22|8|セーター||Sweater,pakaian hangat
22|9|ぼうし|帽子|Topi
22|10|めがね|眼鏡|Kacamata
22|11|よく||Sering kali,dengan baik
22|12|おめでとうございます||Selamat! (untuk ulang tahun,pernikahan,tahun baru,dll)
22|13|こちら||Ini (bentuk sopan dari こちら)
22|14|やちん|家賃|Sewa rumah
22|15|うーん||Ehm
22|16|ダイニングキチン||Ruang makan dengan dapur jadi satu
22|17|わしつ|和室|Kamar ala Jepang
22|18|おしいれ|押入れ|Closet,lemari dinding ala Jepang
22|19|ふとん|布団|Futon,kasur ala Jepang
22|20|アパート||Apartemen
22|21|パリ||Paris
22|22|ばんりのちょうじょう|万里の長城|Tembok Besar China
22|23|よかかいはつセンター|余暇開発センター|Pusat pengembangan pemanfaatan waktu luang
22|24|レジャーはくしょ|レジャー白書|Buku putih yang memuat tentang pemanfaatan waktu luang
23|1|ききます（せんせいに～）|聞きます（先生に～）|Bertanya (ke guru)
23|2|まわします|回します|Memutar
23|3|ひきます|引きます|Menarik
23|4|かえます|変えます|Mengubah
23|5|さわります（ドアに～）|触ります（ドアに～）|Mengetuk,menyentuh,meraba (pintu)
23|6|でます（おつりが～）|出ます（おつりが～）|Keluar (kembalian)dari mesin
23|7|うごきます（とけいが～）|動きます（時計が～）|Bergerak,berputar (jam)
23|8|あるきます（みちを～）|歩きます（道を～）|Berjalan kaki
23|9|わたります（はしを～）|渡ります（橋を～）|Menyeberang (jembatan)
23|10|きをつけます（くるまに～）|気を付けます（車に～）|Berhati-hati,memperhatikan (mobil)
23|11|ひっこしします|引越しします|Pindah rumah
23|12|でんきや|電気屋|Toko elektronik,tukang alat-alat listrik
23|13|サイズ||Ukuran
23|14|おと|音|Bunyi
23|15|きかい|機械|Mesin
23|16|つまみ|撮み|Tuas,engsel,tombol
23|17|こしょう|故障|Kerusakan
23|18|こしょうします|故障します|Rusak
23|19|みち|道|Jalan
23|20|こうさてん|交差点|Persimpangan/perempatan jalan
23|21|しんごう|信号|Lampu lalu lintas
23|22|かど|角|Sudut
23|23|はし|橋|Jembatan
23|24|ちゅうしゃじょう|駐車場|Tempat parkir
23|25|―め|―目|Ke-
23|26|（お）しょうがつ|（お）正月|Tahun Baru
23|27|ごちそうさまでした|ご馳走様でした|Terima kasih atas hidangannya
23|28|たてもの|建物|Gedung,bangunan
23|29|がいこくじんとうろくしょう|外国人登録証|Surat izin pendaftaran orang asing
23|30|しょうとくたいし|承徳大子|Putera shouoku (574-622)
23|31|ほりゅうじ|保留時|Kuil di daerah Nara didirikan oleh putera shoutoku pada permulaan abad ke-7
23|32|げんきちゃ|元気茶|Nama teh (hanya perumpamaan)
23|33|ほんだえき|本田駅|Nama stasiun (hanya perumpamaan)
23|34|としょかんえき|図書館駅|Nama halte bis (hanya perumpamaan)
24|1|くれます|呉れます|Memberi (ke pembicara)
24|2|あげます|上げます|Memberi (ke orang lain)
24|3|もらいます|貰います|Menerima (dari orang lain)
24|4|つれていきます|連れて行きます|Membawa pergi (orang)
24|5|つれてきます|連れて来ます|Membawa datang (orang)
24|6|つれてかえります|連れて帰ります|Membawa pulang (orang)
24|7|おくります（ひとを～）|送ります（人を～）|Mengantar (orang), mengirim (barang)
24|8|しょうかいします|紹介します|Memperkenalkan
24|9|あんないします|案内します|Mengantar melihat-lihat
24|10|せつめいします|説明します|Menjelaskan,menerangkan
24|11|いれます（コーヒーを～）|淹れます（コーヒーを～）|Menyeduh (teh,kopi,dll)
24|12|おじいさん|お祖父さん|Kakek
24|13|おばあさん|お祖母さん|Nenek
24|14|じゅんび|準備|Persiapan
24|15|じゅんびします|準備します|Mempersiapkan
24|16|いみ|意味|Arti,makna
24|17|おかし|お菓子|Kue,makanan kecil
24|18|ぜんぶ|全部|Semua,seluruh
24|19|じぶんで|自分で|(Oleh)diri sendiri
24|20|ほかに|他に|Yang lain
24|21|わごんしゃ|ワゴン車|Mobil stasiun-wagon
24|22|おべんとう|お弁当|Makanan kotak/bekal
24|23|ははのひ|母の日|Hari Ibu
25|1|かんがえます|考えます|Memikirkan
25|2|つきます（えきに～）|着きます（駅に～）|Tiba,sampai (di stasiun)
25|3|りゅうがくします|留学します|Belajar di luar negeri
25|4|とります（としを～）|取ります（年を～）|Menjadi tua/menua
25|5|いなか|田舎|Kampung halaman
25|6|たいしかん|大使館|Kedutaan besar
25|7|グループ||Kelompok,grup
25|8|チャンス||Kesempatan
25|9|おく|億|Ratusan juta
25|10|いくら（～ても）||Bagaimana –juga,seberapa-pun
25|11|もし（～たら）||Kalau,jika
25|12|てんきんします|転勤します|Pindah kerja
25|13|こと|事|Hal,perkara
25|14|（いろいろ）おせわになりました|（色々）お世話になりました|Terima kasih atas bantuannya/Telah banyak merepotkan
25|15|がんばります|頑張ります|Berusaha,bekerja keras
25|16|どうぞおげんきで|どうぞお元気で|Mudah-mudahan sehat selalu
25|17|いっぱいのみましょう|一杯飲みましょう|Mari kita minum (bir)
26|1|みます|見ます|Melihat
26|2|みます「いしゃに～」|診ます「医者に～」|Memeriksa [ke Dokter]
26|3|さがします|探します・捜します|Mencari
26|4|おくれます（じかんに～）|遅れます「時間に～」|Terlambat
26|5|まにあいます（じかんに～）|間に合います「時間に～」|Tepat waktu
26|6|やります|遣ります|Melakukan, mengerjakan
26|7|さんかします（パーティーに～）|参加します（パーティーに～）|Turut serta,ikut (dalam pesta)
26|8|もうしこみます|申し込みます|Mendaftar,melamar
26|9|つごうがいい|都合がいい|Tidak ada halangan (waktu)
26|10|つごうがわるい|都合が悪い|Berhalangan/ada halangan (waktu)
26|11|きぶんがいい|気分がいい|Kondisi badan/perasaan baik
26|12|きぶんがわるい|気分が悪い|Tidak enak badan (waktu sakit)
26|13|しんぶんしゃ|新聞社|Perusahaan surat kabar/kantor surat kabar
26|14|じゅうどう|柔道|Judo (olahraga)
26|15|うんどうかい|運動会|Pesta olahraga
26|16|ばしょ|場所|Tempat
26|17|ボランティア||Volunteer,sukarelawan
26|18|～べん|～弁|Logat,dialek
26|19|こんど|今度|Lain kali,berikutnya
26|20|ずいぶん|随分|Cukup (lebih dari perkiraan)
26|21|ちょくせつ|直接|Langsung
26|22|いつでも|何時でも|Kapanpun
26|23|どこでも||Dimanapun
26|24|だれでも|誰でも|Siapapun
26|25|なんでも|何でも|Apapun
26|26|こんな～||～Seperti ini
26|27|そんな～||～Seperti itu
26|28|あんな～||～Seperti yang disana
26|29|NHK||Nippon hoso kyoukai (perusahaan penyiaran)
26|30|こどものひ|子供の日|Hari anak-anak
26|31|エドヤストア||Nama supermarket (hanya perumpamaan)
26|32|かたづきます（にもつが～）|片付きます（荷物が～）|(barang-barang)Dibereskan,dirapikan
26|33|かたづけます（にもつを～）|片付けます（荷物を～）|Membereskan,merapikan (barang-barang)
26|34|ごみ|塵|Sampah
26|35|だします（ごみを～）|出します（塵を～）|Membuang (sampah)
26|36|もえます（ごみが～）|燃えます（塵が～）|(sampah)Terbakar/dapat dibakar
26|37|げつ。すい。きん|月。水。きん|Senin,rabu,jumat
26|38|おきば|置き場|Tempat pembuangan
26|39|よこ|横|Horizontal,sebelah,sederet
26|40|びん|瓶|Botol
26|41|かん|缶|Kaleng
26|42|（お）ゆ|（お）湯|Air panas
26|43|ガス||Gas
26|44|～がいしゃ|～会社|Perusahaan
26|45|れんらくします|連絡します|Menghubungi
26|46|こまります|困ります|Mendapat masalah
26|47|こまったなあ。|困ったなあ。|Payah ya.Gawat.
26|48|でんしメール|電子メール|E-mail
26|49|うちゅう|宇宙|Luar angkasa
26|50|こわい|怖い|Takut,ngeri
26|51|うちゅうせん|宇宙船|Pesawat luar angkasa
26|52|べつの|別の|Yang lain
26|53|うちゅうひこうし|宇宙飛行士|Astronot
26|54|どいたかお|土井隆雄|Takao Doi (astronot jepang)
26|55|ごみのだしかた|塵の出し方|Cara membuang sampah
26|56|ごみしゅうしゅうびのおしらせ|塵収集日のお知らせ|Pemberitahuan hari pembuangansampah
26|57|かねんごみ（もえるごみ|可燃塵（燃える塵|Sampah yang dapat dibakar
26|58|しゅうしゅうび：げつ、すい、きんようび|収集日：月、水、金曜日|Hari pengumpulan sampah:Senin,Rabu,Jumat
26|59|かみくず|紙屑|Sampah kertas, misalnya: kertas pembungkus,tissue,dll
26|60|なまごみ|生塵|Sampah dapur
26|61|ふねんごみ（もえないごみ）|不燃塵（燃えない塵|Sampah yang Tidak Dapat Dibakar
26|62|しゅうしゅう：もうようび|収集：木曜日|Hari pengumpulan sampah:Kamis
26|63|ガラスせいひん|ガラス製品|Barang-arang yang terbuat dari kaca
26|64|プラスチックせいひん|プラスチック製品|Barang-arang yang terbuat dari plastic
26|65|きんぞくせいだいどころようひん|金属製台所用品|Barang-barang yang dipakai di dapur dan terbuat dari logam
26|66|そだいごみ|粗大塵|Sampah besar
26|67|しゅうしゅうび：だい３かようび|収集日：第３火曜日|hari pengumpulan sampah:Selasa, minggu ke-3
26|68|かぐ|家具|Perabot rumah tangga
26|69|かていでんかせいひん|家庭電化製品|Barang-barang elektronik rumah tangga
26|70|しげんごみ|資源塵|Sampah yang dapat didaur ulang
26|71|じてんしゃ|自転車|Sepeda
26|72|しゅうしゅうび：だい２、だい４、かようび|収集日：第２、第４、火曜日|Hari pengumpulan sampah:Selasa,minggu ke-2 dan ke-4
26|73|あきかん|空き缶|Kaleng bekas
26|74|あきびん|空き瓶|Botol bekas
26|75|ふるしんぶん|古新聞|Koran bekas
27|1|かいます|飼います|Memelihara (binatang)
27|2|たてます|建てます|Membangun,mendirikan
27|3|はしります（みちを～）|走ります（道を～）|Berlari,berjalan (di jalan)
27|4|とります（やすみを～）|取ります（休みを～）|Mengambil (libur), cuti
27|5|みえます（やまが～）|見えます（山が～）|Kelihatan,terlihat (gunung)
27|6|きこえます（おとが～）|聞こえます（音が～）|Terdengar (suara)
27|7|できます（くうこうが～）|出来ます（空港が～）|(Bandara)Bisa,rampung,selesai,didirikan
27|8|ひらきます（きょうしつを～）|開きます（教室を～）|Membuka (kursus)
27|9|ペット||Binatang peliharaan
27|10|とり|鳥|Burung
27|11|こえ|声|Suara
27|12|なみ|波|Ombak
27|13|はなび|花火|Kembang api
27|14|けしき|景色|Pemandangan
27|15|ひるま|昼間|Siang hari
27|16|むかし|昔|Masa lalu,dahulu kala
27|17|どうぐ|道具|Perkakas,alat
27|18|じどうはんばいき|自動販売機|Mesin penjual otomatis
27|19|つうしんはんばい|通信販売|Penjualan melalui pos
27|20|クリーニング||Pembersihan, pencucian
27|21|マンション||Kondominium, apartemen
27|22|だいどころ|台所|Dapur
27|23|～きょうしつ|～教室|Kursus ～
27|24|パーティールーム||Tempat/ruang untuk pesta
27|25|～ご|～後|Sesudah/setelah (diikuti waktu,jangka waktu)
27|26|～しか||Tidak ～lain selain (diikuti dengan bentuk negatif)
27|27|ほかの|他の|Yang lain,lainnya
27|28|はっきり||Dengan jelas
27|29|ほとんど|殆ど|Hampir,hampir-hampir
27|30|かんさいくうこう|関西空港|Bandara Internasional Kansai
27|31|あきはばら|秋葉原|Nama daerah belanja di Tokyo dimana ada banyak toko elektronik
27|32|いず|伊豆|Semenanjung di prefektur Shizuoka
27|33|にちょうだいく|日曜大工|Bertukang di hari minggu
27|34|ほんだな|本棚|Lemari/rak buku
27|35|ゆめ|夢|Mimpi,impian （～をみます:bermimpi ）
27|36|いつか|何時か|Suatu hari nanti, kapan-kapan
27|37|いえ|家|Rumah
27|38|すばらしい|素晴らしい|Sangat menarik, cemerlang, hebat
27|39|こどもたち|子供達|Anak-anak
27|40|だいすき（な）|大好き（な）|Suka sekali,sangat suka
27|41|まんが|漫画|Komik,kartun
27|42|しゅじんこう|主人公|Peran utama,tokoh utama
27|43|かたち|形|Bentuk
27|44|ロボット||Robot
27|45|ふしぎ（な）|不思議（な）|Luar biasa, aneh
27|46|ポケット||Kantong, saku
27|47|たとえば|例えば|Misalnya,contohnya
27|48|つけます|付けます|Menyematkan,memakai,memasang
27|49|じゆう（な）|自由（な）|Bebas
27|50|じゆうに|自由に|Dengan bebas
27|51|そら|空|Langit
27|52|とびます|飛びます|Terbang
27|53|じぶん|自分|Diri sendiri
27|54|しょうらい|将来|Masa depan,hari depan
27|55|ドラえもん||Nama peran dalam komik jepang
27|56|ちかくのみせ|近くの店|Toko di sekitar rumah
27|57|しゃしんや|写真屋|Tempat Cucu Cetak Foto
27|58|げんぞう|現像|Cuci film
27|59|プリント||Cetak
27|60|やきまし|焼き増し|Cetak tambah
27|61|ひきのばし|引き伸ばし|Cetak perbesar
27|62|ネガ||Klise
27|63|スライド||Slide
27|64|サービスサイズ||Ukuran servis
27|65|パノラマサイズ||Ukuran panorama
27|66|クリーニングや|クリーニング屋|Binatu
27|67|ドライクリーニング||Dry-cleaning
27|68|みずあらい|水洗い|Mencuci
27|69|しみぬき|染み抜き|Menghilangkan noda
27|70|ぼうすいかこう|防水加工|Tahan air
27|71|サイズなおし|サイズ直し|Perbaikan ukuran
27|72|ちぢむ|縮む|Menyusut
27|73|のびる|伸びる|Melebar
27|74|コンビニ||Minimarket (yang buka 24 jam)
27|75|たくはいびんのうけつけ|宅配便の受付|Jasa pengantaran barang/paket
27|76|しゃしんげんぞう|写真現像|Cuci-cetak foto
27|77|こうきょうりょうきんふりこむ|公共料金振り込む|Pembayaran rekening listrik, air ledeng, telepon, tarif jasa-jasa pemerintah dll.
27|78|コピー、ファクス||Fotokopi, faks
27|79|はがき、きってのはんばい|葉書、切手の販売|Penjualan kartu pos dan perangko
27|80|コンサートチケットのはんばい|コンサートチケットの販売|Penjualan tiket konser
28|1|うれます（パンが～）|売れます（パンが～）|(Roti)Terjual
28|2|おどります|踊ります|Menari
28|3|かみます|噛みます|Mengunyah ,mengggigit
28|4|えらびます|選びます|Memilih
28|5|ちがいます|違います|Berbeda
28|6|かよいます（だいがくに～）|通います（大学に～）|Pulang-pergi { (hadir setiap hari)ke Universitas}
28|7|メモします||Membuat catatan
28|8|まじめ（な）|真面目（な）|Rajin,tekun,sungguh-sungguh
28|9|ねっしん（な）|熱心（な）|Tekun,antusias
28|10|やさしい|優しい|Lemah lembut,baik hati
28|11|えらい|偉い|Hebat,luar biasa
28|12|けいけん|経験|Pengalaman
28|13|しゅうかん|習慣|Kebiasaan
28|14|ちから|力|Kekuatan,tenaga
28|15|にんき|人気|Populer,terkenal
28|16|かたち|形|Bentuk
28|17|いろ|色|Warna
28|18|あじ|味|Rasa
28|19|ガム||Karet
28|20|しなもの|品物|Barang,komoditas
28|21|ねだん|値段|Harga
28|22|きゅうりょう|給料|Gaji (konteks gaji harian)
28|23|ボーナス||Bonus
28|24|ばんぐみ|番組|Acara,program
28|25|ドラマ||Drama
28|26|しょうせつ|小説|Novel
28|27|しょうせつか|小説家|Pengarang novel/novelis
28|28|かしゅ|歌手|Penyanyi
28|29|かんりにん|管理人|Pengawas,penjaga
28|30|むすこ|息子|Putra (sendiri)
28|31|むすこさん|息子さん|Putra (orang lain)
28|32|むすめ|娘|Putri (sendiri)
28|33|むすめさん|娘さん|Putri (orang lain)
28|34|じぶん|自分|Diri sendiri
28|35|しょうらい|将来|Masa depan,hari depan
28|36|しばらく|暫く|Sementara,sementara waktu,sebentar
28|37|たいてい|大抵|Biasanya,kebanyakan
28|38|それに||Dan lagi
28|39|それで||Jadi,lalu
28|40|「ちょっと」おねがいがあります|「ちょっと」お願いがあります|Saya ada (sedikit)permintaan.Saya harapkan bantuan anda
28|41|ホムーステイ||Homestay
28|42|かいわ|会話|Percakapan
28|43|しゃべります|喋ります|Ngobrol
28|44|おしゃべりします|お喋りします|Ngobrol
28|45|おしらせ|お知らせ|Pengumuman
28|46|ひにち|日にち|Tanggal
28|47|ど|土|Hari sabtu
28|48|たいいくかん|体育館|Gedung olahraga
28|49|むりょう|無料|Gratis
28|50|うちをかりる|家を借りる|Penyewaan rumah
28|51|ちゅうおうせん|中央線|Nama jalur kereta listrik
28|52|にしおぎくぼえき|西荻窪駅|Stasiun Nishiogikuboeki (Nama stasiun kereta listrik terdekat)
28|53|マンション||Kondominium {*アパト:apartemen, *いっこだて（一戸建て）:rumah }
28|54|ちく３ねん|築３年|Didirikan 3 tahun yang lalu
28|55|やちん|家賃|Uang sewa
28|56|ほ５分|歩５分|5 menit berjalan kaki dari stasiun
28|57|しききん|敷金|Uang jaminan (Uang yang dititipkan pada pemilik apartemen,dan dikembalikan sebagian saat penyewa akan pindah)
28|58|れいきん|礼金|Uang tanda terima kasih (uang yang diberikan kepada pemilik rumah)
28|59|かんりひ|管理費|Biaya perawatan
28|60|みなみむき|南向き|Menghadap ke selatan
28|61|１０かいたての８かい|１０階建ての８階|Di tingkat 8 dari 10 tingkat
28|62|2LDK|～|Rumah yang terdiri dari 2 kamar dan 1 ruangan yang sekaligus berfungsi sebaai ruang makan,ruang keluarga, dan ruang dapur
28|63|６じょう|６畳|6 tatami (畳:ukuran yang digunakan untuk mengukur luas ruangan jepang,{ 1 畳=1 lembar tatami (180cm X90cm)}
28|64|やすいふどうさん|やすい不動産|Nama agen perumahan
29|1|あきます「ドアが～」|開きます「ドアが～」|[pintu]Terbuka
29|2|しまります「ドアが～」|閉まります「ドアが～」|[pintu]Tertutup
29|3|つきます「でんきが～」|点きます「電気が～」|[lampu]Nyala
29|4|きえます「でんきが～」|消えます「電気が～」|[lampu]Mati,padam,lenyap
29|5|こみます「みちが～」|込みます「道が～」|[Jalannya]Ramai,macet,padat,penuh sesak
29|6|すきます「みちが～」|空きます「道が～」|[Jalannya]Sepi,kosong
29|7|こわれます「いすが～」|壊れます「椅子が～」|[Kursi]Rusak
29|8|われます「コップが～」|割れます「コップが～」|[Gelas]Pecah,retak
29|9|おれます「きが～」|折れます「木が～」|[Pohon]Patah
29|10|やぶれます「かみが～」|破れます「紙が～」|[Kertas]Sobek,robek
29|11|よごれます「ふくが～」|汚れます「服が～」|[Baju]Kotor
29|12|つきます「ポケットが～」|付きます「ポケットが～」|[saku]Terdapat,dilengkapi
29|13|はずれます「ボタンが～」|外れます「ボタンが～」|[Kancing]Terlepas,terbuka
29|14|とまります「エレベーターが～」|止まります「エレベーターが～」|[Lift]Berhenti
29|15|まちがえます|間違えます|Berbuat salah, keliru
29|16|おとします|落とします|Menjatuhkan,kehilangan
29|17|かかります「かぎが～」|掛かります「鍵が～」|Terkunci
29|18|（お）さら|（お）皿|Piring
29|19|（お）ちゃわん|（お）茶碗|Mangkuk
29|20|コップ||Gelas
29|21|ガラス||Kaca
29|22|ふくろ|袋|Kantong
29|23|てぶくろ|手袋|Sarung tangan
29|24|さいふ|財布|Dompet
29|25|えだ|枝|Ranting,dahan
29|26|えきいん|駅員|Pegawai stasiun
29|27|このへん|この辺|Sekitar sini
29|28|～へん|～辺|Area,sekitar
29|29|このくらい||Kira-kira sebesar ini
29|30|わすれもの|忘れ物|Barang terlupa,barang hilang
29|31|～がわ|～側|Sebelah~
29|32|おさきにどうぞ|お先にどうぞ|Silahkan duluan
29|33|「ああ。。」よかった|「ああ。。」良かった|Syukurlah [dipakai saat lega]
29|34|いまのでんしゃ|今の電車|Kereta api yang barusan
29|35|わすれもの|忘れ物|Barang yang ketinggalan
29|36|～がわ|～側|Sebelah～
29|37|ポケット||Saku
29|38|おぼえます|覚えます|Ingat,menghafal
29|39|おぼえていません|覚えていません|Saya tidak ingat
29|40|あみだな|網棚|Rak jaring (rak kereta api)
29|41|たしか|確か|Kalau tidak salah
29|42|よつや|四谷|Nama stasiun di jepang
29|43|じしん|地震|Gempa bumi
29|44|かべ|壁|Dinding
29|45|はり|針|Jarum
29|46|さします|指します|Menunjukkan
29|47|えきまえ|駅前|Depan stasiun
29|48|たおれます|倒れます|Roboh,tumbang
29|49|にし|西|Barat
29|50|ひがし|東|Timur
29|51|みなみ|南|Selatan
29|52|きた|北|Utara
29|53|ほう|方|Arah
29|54|さんのみや|三宮|Nama tempat di Kobe
29|55|じょうたい|状態|Keadaan
29|56|ようす|様子|Penampilan
29|57|ふとっている|太っている|Gemuk
29|58|やせている|痩せている|Kurus
29|59|ふくらんでいる|膨らんでいる|Gembung
29|60|あながはいっている|穴が入っている|Berlubang
29|61|まがっている|曲がっている|Bengkok
29|62|ゆがんでいる|歪んでいる|Mencong
29|63|へこんでいる|凹んでいる|Penyok
29|64|ねじれている|捩じれている|Berbelit
29|65|かけている|欠けている|Pecah pinggirnya
29|66|ひびがはいっている|罅が入っている|Retak
29|67|くさっている|腐っている|Busuk
29|68|かわいている|乾いている|Kering
29|69|ぬれている|濡れている|Basah
29|70|こおっている|凍っている|Beku
30|1|はります|貼ります|Menempelkan
30|2|かけます|掛けます|Menggantungkan
30|3|かざります|飾ります|Menghias,mendekor
30|4|ならべます|並べます|Menjajarkan,menderetkan
30|5|うえます|植えます|Menanam
30|6|もどします|戻します|Mengembalikan
30|7|まとめます|纏めます|Meringkas,menyusun
30|8|かたづけます|片付けます|Membereskan,merapikan
30|9|しまいます|仕舞います|Memasukkan,menyimpan
30|10|きめます|決めます|Memutuskan,menentukan,menetapkan
30|11|しらせます|知らせます|Memberitahukan
30|12|そうだんします|相談します|Berunding,membicarakan
30|13|よしゅうします|予習します|Mempersiapkan pelajaran
30|14|ふくしゅうします|復習します|Mengulang pelajaran/mereview kembali
30|15|そのままにします|その儘にします|Membiarkan begitu saja
30|16|おこさん|お子さん|Anak (orang lain)
30|17|じゅぎょう|授業|Pelajaran
30|18|こうぎ|講義|Perkuliahan
30|19|ミーティング||Rapat, pertemuan
30|20|よてい|予定|Acara,rencana
30|21|おしらせ|お知らせ|Pengumuman,pemberitahuan
30|22|あんないしょ|案内書|Buku panduan
30|23|カレンダー||Kalender
30|24|ポスター||Poster
30|25|ごみばこ|塵箱|Tempat sampah
30|26|にんぎょう|人形|Boneka
30|28|かびん|花瓶|Vas bunga
30|29|かがみ|鏡|Cermin
30|30|ひきだし|引き出し|Laci
30|31|げんかん|玄関|Pintu masuk ala Jepang,ruang muka depan
30|32|ろうか|廊下|Lorong,koridor
30|33|かべ|壁|Dinding
30|34|いけ|池|Kolam
30|35|こうばん|交番|Pos polisi
30|36|もとのところ|元の所|Tempat semula
30|37|まわり|周り|Sekeliling,sekitar
30|38|まんなか|真ん中|Tengah-tengah,pusat
30|39|すみ|隅|Sudut,pojok
30|40|まだ||Masih (diikuti bentuk positif)
30|41|～ほど||Kira-kira
30|42|よていひょう|予定表|Daftar/rencana
30|43|ごくろうさま|ご苦労様|Terima kasih atas kerja kerasnya hari ini (ungkapan)
30|44|きぼう|希望|Keinginan,harapan,permohonan
30|45|なにかごきぼうがありますか|何かご希望がありますか|Apakah ada sesuatu keinginan?
30|46|ミュージカル||Drama musik
30|47|それはいいですね||Ide yang baik ya.
30|48|ブロードウェイ||Broadway
30|49|まるい|丸い|Bulat
30|50|つき|月|Bulan
30|51|ある～||Pada suatu malam
30|52|ちきゅう|地球|Bumi
30|53|うれしい|嬉しい|Senang,gembira
30|54|いや（な）|嫌（な）|Tidak suka,tidak setuju
30|55|すると||Jadi, lalu
30|56|めざめます|目覚めます|Terbangun,tersadar
30|57|めがさめる|目が覚める|Terbangun,tersadar
30|58|いち|位置|Letak
30|59|（テレビの）よこ|（テレビの）横|Disebelah (televisi)
30|60|うえから２だんめ|上から２段目|Ke-2 dari atas
30|61|すみ|隅|Pojok, sudut
30|62|おく|奥|Bagian dalam
30|63|てまえ|手前|Bagian depan
30|64|まえから２れつめ|前から２列目|Baris ke-2 dari depan
30|65|ななめまえ|斜め前|Samping depan
30|66|「つくえの」まわり|「机の」周り|Sekitar (meja)
30|67|「きょうしつの」まんなか|「教室の」真ん中|Di tengah-tengah (kelas)
30|68|ななめうしろ|斜め後ろ|Samping belakang
30|69|「ほんの」そば|「ほんの」側|Di samping (buku)
30|70|２ぎょうめ|２行目|Baris ke-2
30|71|４ページ||Halaman ke-4
30|72|３ぎょうめ|３行目|Baris ke-3
31|1|はじまります「しきが～」|始まります「式が～」|[upacara]Mulai,dimulai
31|2|つづけます|続けます|Meneruskan,melanjutkan
31|3|みつけます|見つけます|Menemukan
31|4|うけます「しけんを～」|受けます「試験を～」|Menempuh,mengikuti (ujian)
31|5|にゅうがくします|入学します|Masuk (universitas)
31|6|そつぎょうします「だいがくを～」|卒業します「大学を～」|Lulus (dari universitas)
31|7|しゅっせきします「かいぎに～」|出席します「会議に～」|Menghadiri (rapat)
31|8|きゅうけいします|休憩します|Beristirahat
31|9|れんきゅう|連休|Hari libur beruntun/berurutan
31|10|さくぶん|作文|Karangan
31|11|てんらんかい|展覧会|Pameran
31|12|けっこんしき|結婚式|Upacara perkawinan
31|13|「お」そうしき|「お」葬式|Upacara kematian
31|14|しき|式|Upacara
31|15|ほんしゃ|本社|Kantor pusat
31|16|してん|支店|Kantor cabang
31|17|きょうかい|協会|Gereja
31|18|だいがくいん|大学院|Pasca sarjana
31|19|どうぶつえん|動物園|Kebun binatang
31|20|おんせん|温泉|Sumber air panas,pemandian air panas
31|21|「お」きゃく「さん」|「お」客「さん」|Tamu,pelanggan
31|22|だれか|誰か|Seseorang,siapapun
31|23|～のほう|～の方|(Tempat duduk)bagian
31|24|ずっと||Terus-menerus
31|25|ピカソ||Pablo Picasso, pelukis Spanyol (1881-1973)
31|26|うえのこうえん|上野公園|Taman Ueno (di Tokyo)
31|27|のこります|残ります|Tinggal,sisa
31|28|つきに|月に|Sebulan
31|29|ふつう|普通|Umum,biasa
31|30|インターネット||Internet
31|31|むら|村|Desa,kampong
31|32|えいがかん|映画館|Gedung bioskop
31|33|いや（な）|嫌（な）|Tidak suka,tidak setuju
31|34|そら|空|Langit
31|35|とじます|閉じます|Menutup,memejamkan
31|36|とかい|都会|Kota
31|37|こどもたち|子供達|Anak-anak
31|38|じゆう|自由|Bebas
31|39|じゆうに|自由に|Dengan bebas
31|40|せかいじゅう|世界中|Seluruh dunia
31|41|あつまります|集まります|Berkumpul
31|42|うつくしい|美しい|Indah
31|43|しぜん|自然|Alam,alamiah
31|44|すばらしい|素晴らしい|Bijak,luar biasa
31|45|すばらしさ|素晴らしさ|Kebaikan, Kebajikan
31|46|きがつきます|気が付きます|Menyadari,ingat,merasa
31|47|せんもん|専門|Bidang Keilmuan, Keahlian
31|48|いがく|医学|Kedokteran
31|49|やくがく|薬学|Farmasi
31|50|かがく|科学|Kimia
31|51|せいかがく|生化学|Biokimia
31|52|せいぶつがく|生物学|Biologi
31|53|のうがく|農学|Pertanian
31|54|ちがく|地学|Geologi
31|55|ちりがく|地理学|Geografi
31|56|すうがく|数学|Matematika
31|57|ぶつりがく|物理学|Fisika
31|58|こうがく|工学|Teknik
31|59|どぼくこうがく|土木工学|Teknik Sipil
31|60|でんしかがく|電子工学|Elektronika
31|61|でんきこうがく|電気工学|Teknik Listrik
31|62|きかいこうがく|機械工学|Teknik Mesin
31|63|コンピューターこうがく|コンピューター工学|Informatika
31|64|いでんしこうがく|遺伝子工学|Genetika
31|65|けんちくがく|建築学|Arsitektur
31|66|てんもんがく|天文学|Astronomi
31|67|かんきょうかがく|環境科学|Ilmu Tata Lingkungan
31|68|せいじがく|政治学|Illmu Politik
31|69|こくさいかんけいがく|国際関係学|Hubungan Internasional
31|70|ほうりつがく|法律学|Hokum
31|71|けいざいがく|経済学|Ekonomi
31|72|けいえいがく|経営学|Manajemen Bisnis
31|73|しゃかいがく|社会学|Sosiologi
31|74|きょういくがく|教育学|Kependidikan
31|75|ぶんがく|文学|Sastra
31|76|げんごがく|言語学|Linguistik
31|77|しんりがく|心理学|Psikologi
31|78|てつがく|哲学|Filsafat
31|79|しゅうきょうがく|宗教学|Teologi
31|80|げいじゅつ|芸術|Seni
31|81|びじゅつ|美術|Seni Murni
31|82|おんがく|音楽|Seni Musik
31|83|たいいくがく|体育学|Pendidikan Jasmani
32|1|うんどうします|運動します|Berolahraga
32|2|せいこうします|成功します|Berhasil,sukses
32|3|しっぱいします「しけんに～」|失敗します「試験に～」|Gagal,mengalami kegagalan (dalam ujian)
32|4|ごうかくします「しけんに～」|合格します「試験に～」|Lulus (ujian)
32|5|もどります|戻ります|Kembali
32|6|やみます「あめが～」|止みます「雨が～」|(hujan)Berhenti
32|7|はれます|晴れます|Menjadi cerah
32|8|くもります|曇ります|Menjadi mendung
32|9|ふきます「かぜが～」|吹きます「風が～」|Bertiup (angin)
32|10|なおります「びょうきが～」「こしょうが～」|直ります・治ります「病気が～」「故障が～」|Sembuh (dari penyakit) (Mesin)diperbaiki
32|11|つづきます「ねつが～」|続きます「熱が～」|(demam yang tinggi)Berlanjut,bersambung
32|12|かぜをひきます|風邪を引きます|Masuk angin
32|13|ひやします|冷やします|Mendinginkan
32|14|しんぱい（な）|心配（な）|Mengkhawatirkan,khawatir
32|15|じゅうぶん（な）|十分（な）|Cukup
32|16|やけど|焼けど|Luka bakar (～を します:terbakar)
32|17|けが|怪我|Luka,cedera (～を します:terluka)
32|18|せき|咳|Batuk (～が でます)
32|19|インフルエンザ||Influenza
32|20|そら|空|Langit
32|21|たいよう|太陽|Matahari
32|22|ほし|星|Bintang
32|23|つき|月|Bulan
32|24|かぜ|風|Angin
32|25|すいどう|水道|Air ledeng
32|26|エンジン||Mesin
32|27|チーム||Tim
32|28|こんや|今夜|Malam ini
32|29|ゆうがた|夕方|Sore,senja
32|30|まえ|前|Depan,sebelumnya
32|31|おそく|遅く|Larut (malam)
32|32|こんなに||Seperti ini
32|33|そんなに||Seperti itu (tentang suatu hal/barang yang berhubungan dengan lawan bicara)
32|34|あんなに||Seperti itu (tentang suatu hal/barang yang tidak berhubungan baik dengan si pembicara/lawan bicara)
32|35|もしかしたら|若しかしたら|Kemungkinannya
32|36|それはいけませんね。|それは行けませんね。|Kasihan,ya. (Pada saat megucapkan rasa simpati)
32|37|オリンピック||Olimpiade
32|38|げんき（な）|元気（な）|Sehat
32|39|い|胃|Lambung,perut
32|40|はたらきすぎ|働き過ぎ|Terlalu banyak bekerja
32|41|ストレス||Stress
32|42|むりをします|無理をします|Memaksakan diri
32|43|ゆっくりします||Beristirahat
32|44|ほしうらない|星占い|Ramalan bintang
32|45|おうしざ|牡牛座|Bintang Taurus
32|46|たからくじ|宝くじ|Lotre
32|47|あたります|当たります|Menang [lotre]
32|48|けんこう|健康|Kesehatan
32|49|れんあい|恋愛|Percintaan
32|50|こいびと|恋人|Pacar
32|51|「お」かねもち|「お」金持ち|Orang kaya
32|52|てんきよほう|天気予報|Prakiraan cuaca
32|53|はれ|晴れ|Cerah
32|54|くもり|曇り|Berawan
32|55|あめ|雨|Hujan
32|56|ゆき|雪|Salju
32|57|はれのちくもり|晴れのち曇り|Cerah, kemudian berawan
32|58|くもりときどき「いちじ」あめ|曇り時々「一時」雨|Berawan, kadang-kadang turun hujan
32|59|くもりところによってあめ|曇り所によって雨|Berawan dan Hujan di beberapa tempat
32|60|こうすいかくりつ|降水確率|Kemungkinan Hujan
32|61|さいこうきおん|最高気温|Suhu Tertinggi
32|62|さいていきおん|最低気温ん|Suhu Terendah
32|63|ほっかいどうちほう|北海道地方|Wilayah Hokkaidou
32|64|とうほくちほう|東北地方|Wilayah Touhoku
32|65|かんとうちほう|関東地方|Wilayah Kantou
32|66|ちゅうぶちいほう|中部地方|Wilayah Chubu
32|67|きんきちほう|近畿地方|Wilayah Kinki
32|68|しこくちほう|四国地方|Wilayah Shikoku
32|69|ちゅうごくちほう|中国地方|Wilayah Chuugoku
32|70|きゅうしゅうちほう|九州地方|Wilayah Kyuushuu
32|71|にわかあめ/ゆだち|俄雨/夕立|Hhujan yang turun mendadak
32|72|かみなり|雷|Petir
32|73|たいふう|台風|Topan
32|74|にじ|虹|Pelangi
32|75|かぜ|風|Angin
32|76|くも|雲|Awan
32|77|しつど|湿度|Kelembaban
32|78|むしあつい|蒸し暑い|Panas Lembab
32|79|さわやか「な」|爽やか「な」|Segar
33|1|にげます|逃げます|Melarikan diri
33|2|さわぎます|騒ぎます|Berbuat gaduh,berisik
33|3|あきらめます|諦めます|Menyerah,putus asa
33|4|なげます|投げます|Melempar
33|5|まもります|守ります|Menjaga,mematuhi,melindungi
33|6|あげます|上げます|Menaikkan
33|7|さげます|下げます|Menurunkan
33|8|つたえます|伝えます|Menyampaikan
33|9|ちゅういします「くるまに～」|注意します「車に～」|Memperhatikan (mobil)
33|10|はずします「せきを～」|外します「席を～」|Tidak ada (ditempat) [*Mengendurkan,melepaskan,menjauhkan diri]
33|11|だめ（な）|駄目（な）|Jangan,tidak boleh
33|12|せき|席|Tempat duduk
33|13|ファイト||Berjuang
33|14|マーク||Tanda
33|15|ボール||Bola
33|16|せんたくき|洗濯機|Mesin cuci
33|17|～き|～機|Mesin
33|18|きそく|規則|Aturan,peraturan
33|19|しようきんし|使用禁止|Dilarang pakai
33|20|たちいりきんし|立入禁止|Dilarang masuk
33|21|いりぐち|入り口|Pintu masuk
33|22|でぐち|出口|Pintu keluar
33|23|ひじょうぐち|非常口|Pintu keluar darurat
33|24|むりょう|無料|Gratis
33|25|ほんじつ|本日|Hari ini
33|26|きゅうぎょう|休業|Tidak beroperasi (libur)
33|27|ほんじつきゅうぎょう|本日休業|Hari ini Tutup
33|28|えいぎょうちゅう|営業中|Sedang beroperasi (buka)
33|29|しようちゅう|使用中|Sedang dipakai
33|30|～ちゅう|～中|Sedang,dalam
33|31|どういう||Apa～,bagaimana～
33|32|もう||(Tidak)～lagi (diikuti bentuk negative)
33|33|あと～||Tinggal～lagi
33|34|ちゅうしゃいはん|駐車違反|Pelanggaran parker
33|35|そりゃあ||Hal itu
33|36|～いない|～以内|Dalam~
33|37|けいさつ|警察|Polisi
33|38|ばっきん|罰金|Denda
33|39|でんぽう|電報|Telegram
33|40|ひとびと|人々|Orang-orang
33|41|きゅうよう|急用|Urusan/tugas mendadak
33|42|うちます「でんぽうを～」|打ちます「電報を～」|Mengirim (telegram)
33|43|でんぽうだい|電報代|Biaya telegram
33|44|できるだけ|出来るだけ|Sebisa mungkin
33|45|みじかい|短い|Pendek,singkat
33|46|みじかく|短く|Dengan singkat
33|47|また||Dan
33|48|たとえば|例えば|Misalnya,contohnya
33|49|きとく|危篤|Genting,kritis,koma
33|50|おもい|重い|Berat,genting
33|51|びょうき|病気|Penyakit
33|52|おもいびょうき|重い病気|Sakit keras/parah
33|53|あす|明日|Besok
33|54|るす|留守|Tidak ada di rumah
33|55|るすばん|留守番|Penjaga rumah
33|56|「お」いわい|「お」祝い|Perayaan
33|57|なくなります|亡くなります|Meninggal
33|58|かなしい|悲しい|Sedih
33|59|かなしみます|悲しみます|Sedih
33|60|かなしみ|悲しみ|Kesedihan
33|61|りようします|利用します|Memanfaatkan,menggunakan,memakai
33|62|ひょうしき|標識|Petunjuk
33|63|じゅんびちゅう|準備中|Dalam persiapan
33|64|へいてん|閉店|Tutup
33|65|ていきゅうび|定休日|Hari Libur Tetap
33|66|けしょうしつ|化粧室|Kamara Kecil (untuk merias)
33|67|きねんせき|記念席|Tempat duduk bebas rokok
33|68|きつえんせき|喫煙席|Tempat duduk untuk merokok
33|69|よやくせき|予約席|Tempat duduk yang sudah dipesan
33|70|かきげんきん|火気厳禁|Mudah Terbakar
33|71|われものちゅうい|割れ物注意|Hati-hati barang pecah belah
33|72|うんてんしょうしんしゃちゅうい|運転昇進者注意|Tanda bagi pengemudi yang baru mendapatkan SIM
33|73|こうじちゅう|工事中|Dalam perbaikan
33|74|えんそけいひょうはくざいふか|塩素系漂白剤不可|Jangan gunakan pemutih (chlorine)
33|75|てあらい|手新相|Cuci dengan tangan
33|76|アイロン「ていおん」|アイロン「低音」|Harus disetrika (dengan suhu rendah)
33|77|ドライクリーニング||Hanya untuk dry-cleaning
34|1|みがきます「はを～」|磨きます「歯を～」|Menggosok (gigi)
34|2|くみたてます|組み立てます|Merakit
34|3|おります|折ります|Melipat,mematahkan
34|4|きがつきます「わすれものに～」|気が付きます「忘れ物に～」|Menyadari,ingat,merasa (barang yang tertinggal)
34|5|つけます「しょうゆを～」|附けます「醤油を～」|Membubuhi,mencelupkan (kecap asin jepang)
34|5|みつかります「かぎが～」|見つかります「鍵が～」|(Kunci)Ketemu,diketemukan
34|6|します「ネクタイを～」||Memakai (dasi)
34|7|しつもんします|質問します|Bertanya
34|8|ほそい|細い|Tipis
34|9|ふとい|太い|Tebal
34|10|ぼんおどり|盆踊り|Festival tarian Bon
34|11|ツポーツクラブ||Perkumpulan / klub olahraga
34|12|かぐ|家具|Perabot rumah tangga
34|13|キー||Tombol jari, Tuts
34|14|シートベルト||Sabuk pengaman
34|15|せつめいしょ|説明書|Buku petunjuk/instruksi
34|16|ず|図|Gambar,denah
34|17|せん|線|Garis
34|18|やじるし|矢印|Tanda panah
34|19|くろ|黒|Hitam (kata benda)
34|20|しろ|白|Putih (kata benda)
34|21|あか|赤|Merah (kata benda)
34|22|あお|青|Biru (kata benda)
34|23|こん|紺|Biru tua (kata benda)
34|24|きいろ|黄色|Kuning (kata benda)
34|25|ちゃいろ|茶色|Coklat (kata benda)
34|26|しょうゆ|醤油|Kecap asin, shoyu
34|27|ソース||Saus
34|28|～か～||～atau～
34|29|ゆうべ|夕べ|Tadi malam
34|32|さっき|先|Tadi, Beberapa waktu yang lalu
34|33|さどう|茶道|Upacara minum Teh
34|34|おちゃをたてます|お茶を点てます|Membuat teh Jepang
34|35|さきに|先に|Terlebih dahulu,duluan (Dipakai untuk mengatakan urutan perbuatan)
34|36|のせます|載せます|Memuat,menaruh
34|37|これでいいですか。||Ini sudah benar kan? (pada saat minta pertimbangan)
34|38|にがい|苦い|Pahit
34|39|おやこどん|親子丼|Oyakodon
34|40|ざいりょう|材料|Bahan,material
34|41|～ぶん|～分|Bagian, jatah (untuk kwalitas)
34|42|とりにく|鶏肉|Daging ayam
34|43|～グラム||Gram
34|44|～こ|～個|Satuan untuk benda kecil
34|45|たまねぎ|玉ねぎ|Bawang bombai
34|46|４ぶんの１|４分の１|Satu per empat/seper empat
34|48|なべ|鍋|Panci
34|49|ひ|火|Api
34|50|ひにかけます|火にかけます|Meletakkan di atas api
34|51|にます|煮ます|Merebus
34|52|にえます|煮えます|Matang (direbus matang)
34|53|どんぶり|丼|Mangkuk besar
34|54|りょうり|料理|Masakan
34|55|やく|焼く|Membakar, Memanggang
34|56|あげる|揚げる|Menggoreng
34|57|いためる|炒める|Menumis
34|58|ゆでる|茹でる|Merebus (telur,kentang,dll)
34|59|むす|蒸す|Mengukus
34|60|たく|炊く|Menanak (nasi)
34|61|むく|剥く|Megupas
34|62|きざむ|刻む|Mencincang
34|63|かきまぜる|かき混ぜる|Megaduk
34|64|ちょうみりょう|調味料|Bumbu dapur/masak
34|65|しょうゆ|醤油|Kecap asin jepang
34|66|さとう|砂糖|Gula
34|67|しお|塩|Garam
34|68|す|酢|Cuka
34|69|みそ|味噌|Miso (tauco jepang)
34|70|あぶら|油|Minyak
34|71|ソース||Saus
34|72|マヨネース||Mayones
34|73|ケチャップ||Saus tomat
34|74|からし「マスタード」|辛子「マスタード」|Mustard
34|75|こしょう|胡椒|Merica
34|76|とうがらし|唐辛子|Cabe Merah
34|77|しょうが「ジンジャー」|生姜「ジンジャー」|Jahe
34|78|わさび|山葵|Wasabi (lobak hijau jepang)
34|79|カレーこ|カレー粉|Tepung kari
34|80|だいどころようひん|台所用品|Perabot Dapur
34|81|なべ|鍋|Panci
34|82|やかん|薬缶|Ceret, teko
34|83|おたま|お玉|Tutup gelas, Panci, dll
34|84|ふた|蓋|Sendok Sayur
34|85|まないた|俎板|Talenan
34|86|ほうちょう|包丁|Pisau Dapur
34|87|ふきん|布巾|Kain Lap Dapur
34|88|フライパン||Wajan
34|89|でんしオーブンレンジ|電子オーブンレンジ|Oven Microwave
34|90|すいはんき|炊飯器|Rice Cooker
34|91|しゃもじ|杓文字|Sendok Nasi
34|92|かんきり|缶切り|Pembuka Kaleng
34|93|せんぬき|栓抜き|Pembuka Botol
34|94|ざる|笊|Saringan Bambu
34|95|ポット||Termos
34|96|ガスだい|ガス台|Kompor Gas
34|97|ながし「だい」|流し「台」|Bak untuk cuci piring
34|98|かんきせん|換気扇|Kipas Ventilasi
35|1|さきます「はなが～」|咲きます「花が～」|[Bunga]Mekar
35|2|かわります「いろが～」|変わります「色が～」|[Warna]Berganti,berubah
35|3|こまります|困ります|Mendapat masalah/kesulitan
35|4|つけます「まるを～」|付けます「丸を～」|Memberi tanda [lingkaran]
35|5|ひろいます|拾います|Memungut,mengambil
35|6|かかります「でんわが～」|掛かります「電話が～」|Ada [telepon]
35|7|らく（な）|楽（な）|Mudah,ringan,gampang
35|8|ただしい|正しい|Betul,benar
35|9|めずらしい|珍しい|Aneh,langka
35|10|かた|方|Orang (versi sopan dari ひと)
35|11|むこう|向こう|Seberang sana, sebelah sana
35|12|しま|島|Pulau
35|13|むら|村|Kampung,desa
35|14|みなと|港|Pelabuhan
35|15|きんじょ|近所|Tetangga,~terdekat
35|16|おくじょう|屋上|Atap,lantai puncak
35|17|かいがい|海外|Luar negeri
35|18|やまのぼり|山登り|Pendakian gunung
35|19|ハイキング||Hiking, piknik
35|20|きかい|機会|Kesempatan
35|21|きょか|許可|Izin
35|22|まる|丸|Bulat
35|23|そうさ|操作|Pengoperasian
35|24|ほうほう|方法|Cara,langkah,metode
35|25|せつび|設備|Peralatan,fasilitas
35|26|カーテン||Korden
35|27|ひも|紐|Tali
35|28|ふた|蓋|Tutup,penutup
35|29|は|葉|Daun
35|30|きょく|曲|Lagu,music
35|31|たのしみ|楽しみ|Kesenangan
35|32|もっと||Lebih
35|33|はじめに|初めに|Awal,mula-mula,pertama-tama
35|34|これでおわります|これで終わります|Kita akhiri sampai disini, Sekian dulu
35|35|はこね|箱根|Tempat beristirahat di Prefektur Kanagawa
35|36|にっこう|日光|Tempat wisata di Prefektur Tochigi
35|37|はくば|白馬|Tempat beristirahat di Prefektur Nagano
35|38|アフリカ||Afrika
35|39|それなら||Kalau begitu
35|40|やこうバス|夜行バス|Bis malam
35|41|りょこうしゃ|旅行者|Agen perjalanan
35|42|くわしい|詳しい|Terperinci,detil
35|43|スキーじょう|スキー場|Tempat bermain ski
35|44|くさつ|草津|Tempat untuk beristirahat di Prefektur Gunma
35|45|しがこうげん|志賀高原|Taman Nasional
35|46|しゅ|朱|Warna Merah terang
35|47|まじわります|交わります|Bergaul
35|48|なかよくします|仲良くします|Berteman akrab, hidup rukun
35|49|ひつよう（な）|必要（な）|Perlu
35|50|ことわざ|諺|Peribahasa
35|51|すめばみやこ|住めば都|Dimana bumi dipijak,disitu langit dijunjung. Dimanapun kita berada.jika kita lama tinggal disana, kita akan merasa bahwa tempat itu
35|52|さんにんよればもんじゅちえ|三人寄れば文殊の知恵|Dua kepala lebih baik daripada satu. Pemikiran dari banyak orang lebih baik daripada pemikiran dari satu orng saja.
35|53|たてばしゃくやく、すわればぼたん、あるくすがたはゆりのはな|立てばしゃくやく、座ればぼたん、歩く姿はゆりの花|Senyummu bak mawar merekah, dagunya bak lebah bergantung,dan suaranya merdu bak buluh perindu. Perumpamaan terhadap seorang gadis cantik, jika ia ber diri langkahnya bagai bunga rumput, jika ia duduk eloknya bagai bunga peony, jika ia berjalan indahnya bagai bunga lili.
35|54|ちりもつもればやまとなる|塵も積もれば山となる|Sedikit demi sedikit lama-lama menjadio bukit. Benda/hal sekecil apapun jika dikumpulkan sedikit demi sedikit akan menjadi banyak.
35|55|うわさをすればかげ|噂をすれば影|Panjang umur. Perumpamaan terhadap orang yang sering kali muncul jika ia sedang dibicarakan.
35|56|はなよりだんご|花より団子|Leih baik kue daripada bunga. Kualitas lebih baik daripada penampilan.
35|57|てんせきこけをしょうぜず|転石苔を生ぜず|Lumut tidak akan tumbuh kalau batu berguling. Memiliki 2 arti: ①Orang yang selalu aktif akan maju. ②Orsng yang suka berpindah pekerjaan atau rumah tidak akan memperoleh kesuksesan.
36|1|とどきます「にもつが～」|届きます「荷物が～」|(barang)Sampai,tersampaikan
36|2|でます「しあいに～」|出ます「試合に～」|Ikutan
36|3|うちます「ワープロを～」|打ちます「ワープロを～」|Mengetik (word prosessor)
36|4|ちょきんします|貯金します|Menabung
36|5|ふとります|太ります|Menjadi gemuk
36|6|やせます|痩せます|Menjadi kurus
36|7|すぎます「７じに～」|過ぎます「７時に～」|Berlalu,lebih (pukul 7)
36|8|なれます「しゅうかんに～」|慣れます「習慣に～」|Terbiasa (dengan kebiasaan)
36|9|かたい|硬い|Keras
36|10|やわらかい|軟らかい|Lunak,empuk,kenyal
36|11|でんし～|電子～|～Elektronik
36|12|けいたい～|携帯～|～Telepon genggam,barang genggaman, yang mudah dibawa.
36|13|こうじょう|工場|Pabrik
36|14|けんこう|健康|Kesehatan
36|15|けんどう|剣道|Kendo
36|16|まいしゅう|毎週|Setiap minggu
36|17|まいつき|毎月|Setiap bulan
36|18|まいとし・まいねん|毎年|Setiap tahun
36|19|やっと||Akhirnya
36|20|かなり|可也|Lumayan,agak
36|21|かならず|必ず|Selalu,pasti
36|22|ぜったい|絶対|Mutlak,absolute
36|23|ぜったいに|絶対に|Sama sekali, Bagaimanapun (diikuti bentuk negative)
36|24|じょうず（な）|上手（な）|Pandai,jago,mahir
36|25|へた（な）|下手（な）|Bodoh,tidak terampil
36|26|じょうずに|上手に|Dengan pandai
36|27|できるだけ|出来るだけ|Sedapat mungkin
36|28|このごろ|この頃|Akhir-akhir ini
36|29|～ずつ||～demi～
36|30|そのほうが～||Yang lebih～
36|31|ショパン||Chopin, pemusik Polandia
36|32|おきゃくさま|お客様|Pelanggan, Tamu
36|33|とくべつ（な）|特別（な）|Istimewa,special,khusus
36|34|していらっしゃいます||Sedang melakukan (kata hormat untuk していま す)
36|35|すいえい|水泳|Renang
36|36|～とか、～とか||～, ～,dll
36|37|タンゴ||Tango (jenis tarian dari Argentina)
36|38|チャレンジします||Menantang
36|39|きもち|気持ち|Keinginan,perasaan
36|40|のりもの|乗り物|Kendaraan
36|41|れきし|歴史|Sejarah
36|42|～せいき|～世紀|Abad～
36|43|とおい|遠い|Jauh
36|44|とおく|遠く|Kejauhan,tempat yang jauh
36|45|きしゃ|汽車|Kereta uap
36|46|きせん|汽船|Kapal uap
36|47|おおぜいの～|大勢の～|Banyak,kebanyakan (orang)
36|48|はこびます|運びます|Mengangkut,membawa
36|49|とびます|飛びます|Terbang
36|50|あんぜん（な）|安全（な）|Aman
36|51|うちゅう|宇宙|Luar angkasa
36|52|ちきゅう|地球|Bumi
36|53|ライトきょうだい|ライト兄弟|Wright bersaudara, pelopor dalam aviasi Wilbur Wright (1867-1912) Orville Wright (1871-1948)
36|54|けんこう|健康|Kesehatan
36|55|きそくただしをする|規則正しをする|Hidup secara teratur
36|56|はやね、はやおきをする|早寝、早起きをする|Cepat bangun dan bangun lebih awal
36|57|うんどうする/スポーツする|運動する/スポーツする|Berolah raga
36|58|よくあるく|よく歩く|Banyak berjalan kaki
36|59|すききらいがない|好き嫌いがない|Tidak pilih-pilih makanan
36|60|えいようのバランスをかんがえてたべる|栄養のバランスを考えて食べる|Makan dengan menpertimbangkan gizinya
36|61|けんこうしんだんをうける|健康診断を受ける|Memeriksakan kesehatan
36|62|よふかしをする|夜更かしをする|Sering begadang
36|63|あまりうんどうしない|あまり運動しない|Kurang berolah raga
36|64|すききらいがある|好き嫌いがある|Pilih-pilih makanan
36|65|よくインスタントしょくいひんをたべる|よくインスタント食品を食べる|Sering menkonsumsi makanan instan
36|66|がいしょくがおおい|外食が多い|Sering makan di luar
36|67|たばこをすう|煙草を吸う|Banyak merokok
36|68|よくおさけをのむ|よくお酒を飲む|Sering minum minuman keras
36|69|いつつのたいせつなえいようとそれぞれをふくむたべもの|五つの大切な栄養とそれぞれをを含む食べ物|Lima nutrisi penting dan makanan yang mengandung nutrisi
36|70|たんすいかぶつ|炭水化物|Karbohidrat
36|71|いも|芋|Umbi-umbian
36|72|しぼう|脂肪|Lemak
36|73|たんぽくしつ|たんぽく質|Protein
36|74|とうふ|豆腐|Tahu
36|75|まめ|豆|Kacang-kacangan
36|76|カルシウム||Kalsium
36|77|のり|海苔|Nori (rumput laut yang dikeringkan membentuk lembaran)
36|78|かいそう|海草|Rumput laut
36|79|ビタミン||Vitamin
37|1|ほめます|褒めます|Memuji
37|2|しかります|叱ります|Memarahi
37|3|さそいます|誘います|Mengajak
37|4|おこします|起こします|Membangungkan
37|5|しょうたいします|招待します|Mengundang
37|6|たのみます|頼みます|Meminta tolong
37|7|ちゅういします|注意します|Memperingatkan
37|8|とります|取ります|Mencuri
37|9|ふみます|踏みます|Menginjak
37|10|こわします|壊します|Merusakkan
37|11|よごします|汚します|Mengotori
37|12|おこないます|行います|Mengadakan
37|13|ゆしゅつします|輸出します|Mengekspor
37|14|ゆにゅうします|輸入します|Mengimpor
37|15|ほんやくします|翻訳します|Menerjemahkan
37|16|はつめいします|発明します|Menciptakan
37|17|はっけんします|発見します|Menemukan
37|18|せっけいします|設計します|Merancang,mendesain
37|19|こめ|米|Beras
37|20|むぎ|麦|Gandum
37|21|せきゆ|石油|Minyak tanah
37|22|げんりょう|原料|Bahan mentah (hasil alam)
37|23|デート||Kencan, Pacaran
37|24|どろぼう|泥棒|Pencuri
37|25|けいかん|警官|Polisi
37|26|けんちくか|建築家|Arsitek
37|27|かがくしゃ|科学者|Ahli ilmu pengetahuan
37|28|まんが|漫画|Komik
37|29|せかいじゅう|世界中|Seluruh dunia
37|30|～じゅう|～中|Seluruh～
37|31|～によって||oleh～
37|32|よかったね。|良かったね。|Bagus, ya.
37|33|ドミニカ||Dominika
37|34|ライトきょうだい|ライト兄弟|Wright bersaudara, pelopor dalam aviasi Wilbur Wright (1867-1912) Orville Wright (1871-1948)
37|35|げんじものがたり|源氏物語|“Hikayat Genji” (cerita roman jepang)
37|36|むらさきしきぶ|紫式部|Pengarang cerita roman Zaman Heian (abad 9) yang membuat “Hikayat Genji” (973?-1014?)
37|37|グラハム・ベル||Alexander Graham Bell, penemu Amerika (1847- 1922)
37|38|とうしょうぐう|東照宮|Kuil Shinto yan dipersembahkan kepada Tokugawa Ieyasu, yang ada di Nikko, Prefektur Tochigi
37|39|えどじだい|江戸時代|Zaman Edo (1603-1868)
37|40|サウジアラビア||Saudi Arabia
37|41|うめたてます|埋め立てます|Menimbuni
37|42|ぎじゅつ|技術|Teknik,teknologi
37|43|とち|土地|Tanah
37|44|そうおん|騒音|Suara bising,kebisingan,kegaduhan
37|45|りようします|利用します|Memanfaatkan,menggunakan
37|46|アクセス||Jalan masuk, akses
37|47|～せいき|～世紀|Abad～
37|48|ごうか（な）|豪華（な）|Megah
37|49|ちょうこく|彫刻|Seni ukir/pahat
37|50|ねむります|眠ります|Tidur
37|51|ほります|彫ります|Memahat
37|52|なかま|仲間|Teman,kawan,sahabat
37|53|そのあと|その後|Sesudah itu
37|54|いっしょうけんめい|一生懸命|Dengan sekuat tenaga
37|55|ねずみ|鼠|Tikus
37|56|いっぴきもいません|一匹もいません|Seekor (tikus)pun tidak ada
37|57|ねむりねこ|眠り猫|Kucing Tidur
37|58|ひだりじんごろう|左甚五郎|Ahli ukir Jepang, terkenal pada jaman Edo (1594-1651)
37|59|じこ・じけん|事故・事件|Kecelakaan
37|60|ころす|殺す|Membunuh
37|61|うつ|撃つ|Menembak
37|62|さす|刺す|Menusuk
37|63|かむ|噛む|Menggigit
37|64|ひく|挽く|Menggilas
37|65|はねる|撥ねる|Menabrak
37|66|しょうとつする|衝突する|Tabrakan
37|67|ついとつする|追突する|Menabrak dari belakang
37|68|ぬすむ|盗む|Mencuri
37|69|ゆうかいする|誘拐する|Menculik
37|70|ハイジャックする||Membajak
37|71|ついらくする|墜落する|Jatuh
37|72|はこぶ|運ぶ|Membawa
37|73|ばくはつする|爆発する|Meledak
37|74|たすける|助ける|Menolong
37|75|ちんぼつする|沈没する|Tenggelam
38|1|そだてます|育てます|Membesarkan,merawat,mengasuh
38|2|はこびます|運びます|Membawa,mengangkut
38|3|なくなります|亡くなります|Meninggal (dipakai untuk menyatakan しにます secara halus)
38|4|にゅういんします|入院します|Masuk rumah sakit (rawat inap)
38|5|たいいんします|退院します|Keluar rumah sakit
38|6|いれます「でんげんを～」|入れます「電源を～」|Menghidupkan
38|7|でんげん|電源|Sumber listrik/arus listrik
38|8|きります「でんげんを～」|切ります「電源を～」|Memutus,mematikan (Sumber listrik/arus listrik)
38|9|かけます「かぎを～」|掛けます「鍵を～」|Mengunci
38|10|かぎ|鍵|Kunci
38|11|きもちがいい|気持ちがいい|Senang,merasa enak
38|12|きもちがわるい|気持ちが悪い|Jijik,merasa tidak enak
38|13|おおき（な）|大き（な）|Besar
38|14|ちいさ（な）|小さ（な）|Kecil
38|15|あかちゃん|赤ちゃん|Bayi
38|16|しょうがっこう|小学校|SD
38|17|ちゅうがっこう|中学校|SMP
38|18|こうこう|高校|SMA
38|19|えきまえ|駅前|Depan stasiun
38|20|かいがん|海岸|Pantai
38|21|うそ|嘘|Kebohongan
38|22|しょるい|書類|Dokumen,surat
38|23|～せい|～製|Buatan～
38|24|「あ」いけない|「あ」行けない|Aduh,celaka. (dipakai waktu keliru/gagal)
38|25|おさきに「しつれいします」|お先に「失礼します」|Saya permisi duluan
38|26|しつれいします|失礼します|Permisi
38|27|げんばくどーむ|原爆ドーム|Monumen peringatan jatuhnya bom atom di Hiroshima
38|28|かいらん|回覧|Edaran
38|29|けんきゅうしつ|研究室|Ruang penelitian
38|30|きちんと||Dengan rapi
38|31|せいりします|整理します|Merapikan
38|32|～というほん|～という本|Buku yang berjudul～
38|33|はんこ|判子|Cap
38|34|おします「はんこを～」|押します「判子を～」|Menekan,mencap
38|35|ふたご|双子|Anak kembar
38|36|しまい|姉妹|Saudara (perempuan)
38|37|５ねんせい|5年生|Kelas 5
38|38|にます|似ます|Mirip,menyerupai
38|39|せいかく|性格|Tabiat,sifat
38|40|おとなしい|大人しい|Pendiam,patuh,penurut
38|41|おとな|大人|Orang Dewasa
38|42|せわします|世話します|Merawat,mengurus
38|43|じかんがたちます|時間がたちます|Waktu berlalu
38|44|だいすき「な」|大好き「な」|Suka sekali
38|45|～てん|～点|angka～,skor～
38|46|クラス||Kelas
38|47|けんかします|喧嘩します|Bertengkar,berkelahi
38|48|ふしぎ（な）|不思議（な）|Luar biasa,aneh
38|49|ねんちゅうぎょうじ|年中行事|Acara Tahunan di Jepang
38|50|おしょうがつ|お正月|Tahun Baru Perayaan dimulainya tahun yang baru.Orang-orang pergi ke kuil Shinto dan Budha demi keselamatan dan kebahagiaan mereka di tahun berikutnya.Kartu pos tahun baru diterima pada tanggal 1 Januari 「1 月1 日～3 日」
38|51|ひなまつり|雛祭り|Festival anak perempuan Keluarga yang mempunyai anak perempuan merayakannya dengan memajang boneka-boneka (ひなにんぎょう)dirumahnya. 「3 月3 日」
38|52|こどものひ|子供の日|Hari anak-anak Hari raya untuk merayakan pertumbuhan dan kesehatan anak.Dahulu sebenarnya merupakan perayaan untuk merayakan pertumbuhan untuk anak laki-laki saja.「5 月5 日」
38|53|たなばた|七夕|Festival Bintang Merupakan legenda yang berasal dari Cina yang menceritakan pertemuan Altair dan Vega yang tinggal di timur barat sungai yang ada di langit. 「7 月7 日」
38|54|おぼん|お盆|Festival Obon Merupakan perayaan agama budha, yaitu menyediakan sesaji untuk menyambut kedatangan arwah para leluhur.「8 月13 日～
38|55|おつきみ|お月見|Memandang Bulan Melihat dan Menikmati keindahan bulan purnama. 「9 月15 日ごろ」
38|56|おおみそか|大晦日|Hari Terakhir Tahun Merupakan hari terakhir dalam satu tahun. Orang-orang membersihkan rumah dan makan “おせちりょうり” (masakan khas tahun baru) sebagai persiapan menyambut tahun baru.Pada pukul 12 malam dibunyikan lonceng besar di kuil. 「12 月31 日」
39|1|こたえます「しつもんを～」|答えます「質問を～」|Menjawab (pertanyaan)
39|2|たおれます「ビルが～」|倒れます「ビルが～」|[gedung]Roboh,tumbang
39|3|やけます「うちが～」「パンが～」「にくが～」|焼けます「内が～」「パンが～」「肉が～」|Terbakar,terpanggang [rumah]Terbakar [roti]terpanggang [daging]terpanggang
39|4|とおります「みちを～」|通ります「道を～」|Lewat,melewati [jalan]
39|5|しにます|死にます|Mati,meninggal
39|6|びっくりします|吃驚します|Terkejut
39|7|がっかりします||Kecewa
39|8|あんしんします|安心します|Lega
39|9|ちこくします|遅刻します|Terlambat masuk/datang
39|10|そうたいします|早退します|Pulang lebih awal/sebelum waktunya
39|11|けんかします|喧嘩します|Bertengkar, berkelahi
39|12|りこんします|離婚します|Bercerai
39|13|さいこんします|再婚します|Rujuk, pernikahan kembali
39|14|ふくざつ（な）|複雑（な）|Rumit
39|15|じゃま（な）|邪魔（な）|Mengganggu
39|16|きたない|汚い|Kotor
39|17|うれしい|嬉しい|Senang,gembira
39|18|かなしい|悲しい|Sedih
39|19|はずかしい|恥ずかしい|Malu
39|20|じしん|地震|Gempa bumi
39|21|じしん|自信|Percaya diri/kepercayaan diri
39|22|たいふう|台風|Topan,taifun
39|23|かじ|家事|Kebakaran
39|24|じこ|事故|Kecelakaan
39|25|（お）みあい|（お）見合い|Pertemuan pertama karena perjodohan
39|26|でんわだい|電話代|Tagihan telepon
39|27|～だい|～代|Rekening, ongkos, biaya, ariff, sewa
39|28|フロント||Bagian resepsionis (front office)di hotel
39|29|～ごうしつ|～号室|Nomor kamar～
39|30|あせ|汗|Keringat (～をかけます：berkeringat)
39|31|せっけん|石鹸|Sabun
39|32|おおぜい|大勢|Banyak,kebanyakan [orang]
39|33|おつかれさまでした|お疲れ様でした|Terima kasih atas kerja keras anda.[ucapan penghargaan atas suatu pekerjaan atau kegiatan yang telah dilakukan kepad teman sejawat/bawahan]
39|34|うかがいます|伺います|Pergi (bahasa merendahkan diri untuk いきま す)
39|35|とちゅう|途中|Dalam perjalanan/OTW
39|36|トラック||Truk
39|37|ぶつかります||Bertubrukan
39|38|ならびます|並びます|Berjejer,berderet,antri
39|39|おとな|大人|Orang dewasa
39|40|ようふく|洋服|Pakaian ala barat
39|41|せいようかします|西洋化します|Westernisasi,penggalakan budaya barat
39|42|あいます|合います|Cocok,sesuai,pantas
39|43|いまでは|今では|Sekarang
39|44|せいじんしき|成人式|Upacara pada Hari Menjadi Dewasa
39|45|きもち|気持ち|Perasaan
39|46|うれしい|嬉しい|Bahagia, senang
39|47|たのしい|楽しい|Gembira
39|48|さびしい|寂しい|Kesepian
39|49|かなしい|悲しい|Sedih
39|50|おもしろい|面白い|Lucu,menarik
39|51|うらやましい|羨ましい|Iri
39|52|はずかしい|恥ずかしい|Malu
39|53|なつかしい|懐かしい|Rindu ,kangen
39|54|びっくりする|吃驚する|Terkejut,kaget
39|55|がっかりする||Kecewa
39|56|うっとりする||Terpesona
39|57|いらいらする||Gelisah,kesal
39|58|どきどきする||Berdebar-debar,dag dig dug
39|59|はらはらする||Hati berdebar-debar (merasa khawatir)
39|60|わくわくする||Tidak sabar menunggu
40|1|かぞえます|数えます|Menghitung
40|2|はかります|測ります|Mengukur
40|3|はかります|量ります|Menimbang (volume)
40|4|たしかめます|確かめます|Memastikan
40|5|あいます「セイズが～」|合います「セイズが～」|[ukurannya]Tepat,cocok,sesuai
40|6|しゅっぱつします|出発します|Berangkat
40|7|とうちゃくします|到着します|Tiba
40|8|よいます|酔います|Mabuk
40|9|きけん（な）|危険（な）|Berbahaya,beresiko
40|10|ひつよう（な）|必要（な）|Perlu
40|11|うちゅう|宇宙|Luar angkasa
40|12|ちきゅう|地球|Bumi
40|13|ぼうねんかい|忘年会|Pesta akhir tahun
40|14|しんねんかい|新年会|Pesta tahun baru
40|15|にじかい|二次会|Pertemuan setelah pesta
40|16|たいかい|大会|Perlombaan
40|17|マラソン||Lari Marathon
40|18|コンテスト||Lomba,kontes
40|19|おもて|表|Bagian muka/depan/cover
40|20|うら|裏|Bagian belakang/cover belakang
40|21|へんじ|返事|Respon,balasan
40|22|もうしこみ|申し込み|Lamaran,pendaftaran
40|23|ほんとう|本当|Benar-benar,kebenaran,fakta
40|24|まちがい|間違い|Kesalahan
40|25|きず|傷|Luka,cacat,goresan
40|26|ズボン||Celana panjang
40|27|ながさ|長さ|Panjangnya
40|28|おもさ|重さ|Beratnya
40|29|たかさ|高さ|Tingginya
40|30|おおきさ|大きさ|Besarnya
40|31|～びん|～便|Nomor pesawat terbang
40|32|～ごう|～号|Nomor kereta api,skala angin topan
40|33|～こ|～個|Satuan untuk benda kecil
40|34|～ほん「～ぽん、～ぼん」|～本|Satuan untuk benda panjang/silinder
40|35|～はい「～ぱい、～ばい」|～杯|Satuan untuk cangkir,gelas,dll
40|36|～グラム||Gram
40|37|～センチ||Cm
40|38|～ミリ||Mm
40|39|～キロ||Kilo
40|40|～いじょう|～以上|Lebih dari
40|41|～いか|～以下|Kurang dari
40|42|さあ||Bagaimana ya?[dipakai ketika jawabannya tak pasti]
40|43|ゴッホ||Vincent van Gogh, pelukis Belanda [1853-1890]
40|44|ゆきまつり|雪祭り|Festival salju di Sapporo
40|45|のぞみ||Nama kereta shinkansen
40|46|JL||Perusahaan Penerbangan Jepang
40|47|どうでしょうか||Bagaimana～?[kata hormat untuk どうですか]
40|48|クラス||Kelas
40|49|テスト||Ujian
40|50|せいせき|成績|Raihan,hasil,prestasi
40|51|ところで|所で|Ngomong-ngomong [untuk mengganti topic
40|52|いらっしゃいます||Datang [kata hormat untuk きます]
40|53|ようす|様子|Keadaan,sikap,tingkah laku
40|54|じけん|事件|Peristiwa,perkara
40|55|ばくだん|爆弾|Bom
40|56|つみます|積みます|Memuat
40|57|うんてんしゅ|運転手|Pengemudi/sopir
40|58|はなれます|離れます|Terpisah,terpencil
40|59|が||Tetapi
40|60|きゅうに|急に|Mendadak,tiba-tiba
40|61|うごかします|動かします|Menjalankan,menggerakkan
40|62|うごきます|動きます|Bergerak,berputar
40|63|いっしょうけんめい|一所懸命|Dengan sungguh-sungguh
40|64|はんにん|犯人|Pelaku kejahatan,tersangka
40|65|てにいれます|手に入れます|Mendapat,memperoleh
40|66|いまでも|今でも|Sekarang pun
40|67|うわさします|噂します|Menggunjing,menggosip
40|68|たんい|単位|Ukuran
40|69|せん|線|Garis
40|70|かたち|形|Bentuk
40|71|もよう|模様|Pola
40|72|めんせき|面積|Luas
40|73|へいほうセンチメートル|平方センチメートル|2Cm [sentimeter persegi]
40|74|へいほうメートル|平方メートル|m2[meter persegi]
40|75|へいほうキロメートル|平方キロメートル|2km [kilometer persegi]
40|76|ながさ|長さ|Panjangnya
40|77|ミリ「メートル」||Mm [millimeter]
40|78|センチ「メートル」||Cm [sentimeter]
40|79|メートル||Meter
40|80|キロ「メートル」||Km [kilometer]
40|81|たいせき・ようせき|体積・容積|Volume
40|82|りっぽうセンチメートル|立法センチメートル|Cm3[sentimeter kubik]
40|83|りっぽうメートル|立法メートル|3m [meter kubik]
40|84|ミリリットル||Milliliter
40|85|シーシー||Cc
40|86|リットル||Liter
40|87|おもさ|重さ|Beratnya
40|88|ミリグラム||Mg [milligram]
40|89|グラム||g [gram]
40|90|キロ「グラム」||Kg [kilogram]
40|91|トン||Ton
40|92|けいさん|計算|Hitungan
40|93|たす|足す|Tambah [+]
40|94|ひく|引く|Kurang [-]
40|95|かける|掛ける|Kali [x]
40|96|わる|割る|Bagi [:]
40|97|は「イコール」||Sama dengan [=]
40|98|せん|線|Garis
40|99|ちょくせん|直線|Garis lurus
40|100|きょくせん|曲線|Garis lengkung
40|101|てんせん|点線|Garis titik-titik
40|102|かたち|形|Bentuk
40|103|えん「まる」|円「丸」|Lingkaran
40|104|さんかく「けい」|三角「形」|Segitiga
40|105|しかく「けい」|四角「形」|Segiempat
40|106|もよう|模様|Pola
40|107|たてじま|縦縞|Garis vertical
40|108|よこじま|横縞|Garis horizontal
40|109|チェック||Kotak-kotak
40|110|みずたま|水玉|Polkadot
40|111|はながら|花柄|Motif bunga
40|112|むじ|無地|Polos
41|1|いただきます|頂きます|Menerima (bahasa merendah dari もらう)
41|2|くださいます|下さいます|Memberi [bahasa merendah dari くれる]
41|3|やります||Memberikan [kepada bawahan,binatang/tanaman]
41|5|よびます|呼びます|Memanggil
41|6|とりかえます|取り替えます|Mengganti,menukar
41|7|しんせつにします|親切にします|Bersikap ramah
41|8|かわいい|可愛い|Manis,cantik,lucu,imut
41|9|「お」いわい|「お」祝い|Perayaan,hadiah
41|10|いわいます|祝います|Merayakan
41|11|おいわいします|お祝いします|Merayakan
41|12|おとしだま|お年玉|Angpao tahun baru
41|13|（お）みまい|（お）見舞い|Jengukan untuk orang sakit
41|14|きょうみ|興味|Minat,ketertarikan
41|15|じょうほう|情報|Informasi
41|16|ぶんぽう|文法|Pola kalimat,tata bahasa
41|17|はつおん|発音|Ucapan,pelafalan
41|18|さる|猿|Monyet
41|19|えさ|餌|Makanan hewan
41|20|おもちゃ|玩具|Mainan
41|21|えほん|絵本|Buku bergambar
41|22|えはがき|絵葉書|Kartu pos bergambar
41|23|ドライバー||Obeng
41|24|ハンカチ||Sapu tangan
41|25|くつした|靴下|Kaos kaki
41|26|くつひも|靴紐|Tali sepatu
41|27|てぶくろ|手袋|Sarung tangan
41|28|ゆびわ|指輪|Cincin
41|29|バッグ||Tas
41|30|そふ|祖父|Kakek (sendiri)
41|31|そぼ|祖母|Nenek (sendiri)
41|32|まご|孫|Cucu
41|33|おじ|叔父|Paman (sendiri)
41|34|おじさん|叔父さん|Paman (orang lain)
41|35|おば|叔母|Bibi (sendiri)
41|36|おばさん|叔母さん|Bibi (orang lain)
41|37|おととし|一昨年|Dua tahun yang lalu
41|38|はあ||Ya,ya?
41|39|もうしわけありません|申し訳ありません|Saya minta maaf
41|40|あずかります|預かります|Menjagakan sesuatu (titipan)
41|41|せんじつ|先日|Beberapa hari yang lalu,tempo hari
41|42|たすかります|助かります|Tertolong
41|43|むかしばなし|昔話|Dongeng,cerita zaman dahulu
41|44|ある～||Sesuatu～
41|45|おとこ|男|Laki-laki
41|46|こどもたち|子供達|Anak-anak
41|47|いじめます|苛めます|Membully,menindas,menyiksa
41|48|かめ|亀|Kura-kura
41|49|たすけます|助けます|Menolong
41|50|（お）しろ|（お）城|Kastil,istana
41|51|「お」ひめさま|「お」姫様|Putri raja,tuan putri
41|52|たのしく|楽しく|Dengan gembira
41|53|くらします|暮らします|Hidup (melewati hari-hari)
41|54|りく|陸|Daratan
41|55|すると||Kemudian,lalu
41|56|けむり|煙|Asap
41|57|まっしろ（な）|真っ白（な）|Putih sekali
41|58|まっくろ（な）|真っ黒（な）|Hitam pekat
41|59|まっか（な）|真っ赤（な）|Merah menyala
41|60|なかみ|中身|Isi
41|61|べんりじょうほう|便利情報|Informasi praktis
41|62|たくはいびんなら、ペンキンびん！|宅配便なら、ペンキン便！|Untuk jasa antar barang,hubungi jasa penguin!
41|63|りょこうのにもつをいえからくうこうまではいたつします|旅行の荷物を家から空港まで配達します|Melayani jasa antar bagasi darirumah sampai bandara
41|64|がくせいやたんしんしゃのちいさいひっこしをします|学生や単身者の小さい引っ越しをします|Melayani pula jasa antaran untuk mahasiswa atau bujangan yang akan pindah rumah dengan jumlah barang yang sedikit
41|65|とまりませんか|止まりませんか|Mari menginap
41|66|みんしゅくみうら|民宿三浦|Guest House “Miura”
41|67|やすい、しんせつ、かていてきなやど|安い,親切、家庭的な宿|Guest House dengan harga murah, pelayanan ramah dan harga bersahabat
41|68|こうみんかんからのおしらせ|公民館からのお知らせ|Pengumuman dari balai kota
41|69|げつようび：にほんりょうりこうしゅうかい|月曜日:日本料理講習会|Senin:pelajaran masak makanan jepang
41|70|かようび：いけばなスクール|火曜日：生け花スクール|Selasa:Kelas merangkai bunga
41|71|すいようび：にほんごきょうしつ|水曜日：日本語教室|Rabu:kelas bahasa jepang
41|72|まいつきだい3にちようび：バザー|毎月第3日曜日：バザー|Tiap hari minggu ke-3 dalam sebulan:bazaar
41|73|レンタルサービス||Jasa Penyewaan Barang
41|74|なんでもかします|何でも貸します|Menyewakan apa saja!!
41|75|カラオケ||Karaoke
41|76|ビデオカメラ||Kamera video
41|77|きもの|着物|Kimono
41|78|けいたいでんわ|携帯電話|Handphone
41|79|ベビーようひん|ベビー用品|Peralatan bayi
41|80|レジャーようひん|レジャー用品|Peralatan santai
41|81|りょこうようひん|旅行用品|Peralatan piknik
41|82|べんりや|便利屋|Jasa rupa-rupa
41|83|なんでもします！！|何でもします！！|Melakukan pekerjaan apapun!!
41|84|いえのしゅうり、そうじ|家の修理、掃除|Perbaikan dan pembersihan rumah
41|85|あかちゃん、こどものせわ|赤ちゃん、子供の世話|Menjaga bayi atau anak-anak
41|86|いぬのさんぽ|犬の散歩|Membawa anjing jalan-jalan
41|87|はなしあいて|話し相手|Jasa teman bicara
41|88|おてらでたいけんできます|お寺で体験出来ます|Anda dapat mencoba hal berikut di kuil kami
41|89|ぜんができます|禅が出来ます|Meditasi Zen
41|90|しょうじんりょうりがたべられます|精進料理が食べられます|Makanan Vegetarian
42|1|つつみます|包みます|Membungkus,menutup
42|2|わかします|沸かします|Mendidihkan
42|3|わきます|沸きます|Mendidih
42|4|まぜます|混ぜます|Mencampur
42|5|けいさんします|計算します|Menghitung
42|6|あつい|厚い|Tebal
42|7|うすい|薄い|Tipis
42|8|べんごし|弁護士|Pengacara
42|9|おんがくか|音楽家|Pemusik,musisi
42|10|ふたり|二人|Berdua,dua orang
42|11|きょういく|教育|Pendidikan
42|12|れきし|歴史|Sejarah
42|13|ぶんか|文化|Kebudayaan
42|14|しゃかい|社会|Masyarakat
42|15|ほうりつ|法律|Hokum
42|16|せんそう|戦争|Perang
42|17|へいわ|平和|Damai,tenteram
42|18|もくてき|目的|Tujuan,maksud
42|19|あんぜん（な）|安全（な）|Keselamatan,keamanan
42|20|ろんぶん|論文|Tesis,skripsi
42|21|かんけい|関係|Hubungan,koneksi,relasi
42|22|やかん|薬缶|Ceret,teko
42|23|せんぬき|栓抜き|Pembuka tutup botol
42|24|かんきり|缶切り|Pembuka kaleng
42|25|かんづめ|缶詰|Makanan kaleng
42|26|ふろしき|風呂敷|Kain pembungkus barang
42|27|そろばん|十露盤|Alat hitung sempoa
42|28|たいおんけい|体温計|Thermometer
42|29|げんりょう|原料|Bahan mentah alam
42|30|ざいりょう|材料|Bahan-bahan mentah (sayuran,kacang dll)
42|31|いし|石|Batu
42|32|ピラミッド||Piramida
42|33|データ||Data
42|34|ファイル||File
42|35|ある～||Sesuatu～
42|36|いっしょうけんめい|一生懸命|Dengan sungguh-sunguh
42|37|なぜ|何故|Mengapa,kenapa
42|38|こくれん|国連|Negara kesatuan
42|39|エリーゼのために|エリーゼの為に|Untuk elize
42|40|ベートーベン||Ludwig van Beethoven, composer jerman (1770- 1827)
42|41|ポーランド||Polandia
42|42|ローン||Kredit
42|43|セット||Set
42|44|あと||Sisa
42|45|カップラーメン||Mie instan gelas
42|46|インスタントラーメン||Mie instan
42|47|なべ|鍋|Panic
42|48|どんぶり|丼|Mangkuk besar
42|49|しょくひん|食品|Makanan
42|50|ちょうさ|調査|Pemeriksaan,penyelidikan
42|51|カップ||Gelas
42|52|また||Dan
42|53|～のかわりに|～の代わりに|Pengganti～
42|54|どこでも|何処でも|Dimanapun
42|55|いまでも|今でも|Sekarangpun
42|56|じむようひん・どうぐ|事務用品・道具|Perlengkapan kantor dan alat-alat
42|57|とじる|綴じる|Menjilid
42|58|ホッチキス||Hekter,staples
42|59|はさむ・とじる|挟む・綴じる|menjepit
42|60|クリップ||Klip
42|61|とめる|留める|Menyemat
42|62|がびょう「おしピン」|画鋲「押しピン」|Paku payung
42|63|はる|張る|menempelkan
42|64|セロテープ||Selotip
42|65|ガムテープ||Selotip kertas
42|66|のり|糊|Lem
42|67|けずる|削る|Meruncingkan
42|68|えんぴつけずり|鉛筆削り|Peruncing pensil
42|69|ファイルする||Mengarsipkan
42|70|ファイル||Arsip
42|71|けす|消す|Menghapus
42|72|けしゴム|消しゴム|Penghapus
42|73|しゅうえいえき|修正液|Tipe-Ex
42|74|「あなを」あける|「穴を」開ける|Melubangi
42|75|パンチ||Alat pelubang kertas
42|76|けいさんする|計算する|Menghitung
42|77|でんたく|電卓|Kalkulator
42|78|「せんを」ひく・はかる|「線を」引く・測る|Menggaris
42|79|じょうぎ「ものさし」|定規「物指」|Penggaris
42|80|きる|切る|Memotong
42|81|のこぎり|鋸|Gergaji
42|82|「くぎを」うつ|「釘を」打つ|Memaku
42|83|かなづち|金槌|Palu
42|84|はさむ・まげる・きる|挟む・曲げる・きる|Menjepit/membengkokkan/memotong
42|85|ペンチ||Tang
42|86|「ねじを」しめる|「螺子を」締める|Mengencangkan [sekrup]
42|87|「ねじを」ゆるめる|「螺子を」緩める|Melonggarkan [sekrup]
42|88|ドライバー||Obeng
43|1|ふえます「ゆしゅつが～」|増えます「輸出が～」|[Ekspor]Meningkat,bertambah
43|2|ふやします「ゆしゅつを～」|増やします「輸出を～」|Meningkatkan,menambah [Ekspor]
43|3|へります「ゆしゅつが～」|減ります「輸出が～」|[Ekspor]Berkurang,menurun
43|4|へらします「ゆしゅつを～」|減らします「輸出を～」|Mengurangi,menurunkan [Ekspor]
43|5|あがります「ねだんが～」|上がります「値段が～」|[Harganya]Naik
43|6|さがります「ねだんが～」|下がります「値段が～」|[Harganya]Turun
43|7|きれます「ひもが～」|切れます「紐が～」|[Talinya]Putus
43|8|とれます「ボタンが～」|取れます「ボタンが～」|[Kancing]Lepas,copot
43|9|おちます「にもつが～」|落ちます「荷物が～」|[Barang]Jatuh
43|10|おとします「にもつを～」|落とします「荷物を～」|Menjatuhkan [Barang]
43|11|なくなります「ガソリンが～」|無くなります「ガソリンが～」|[bensin/bahan bakar]Habis/hilang
43|12|じょうぶ（な）|丈夫（な）|Kuat,sehat
43|13|へん（な）|変（な）|Aneh
43|14|しあわせ（な）|幸せ（な）|Bahagia
43|15|うまい|上手い|Enak,terampil,jago
43|16|まずい|不味い|Tidak enak,menjijikkan
43|17|つまらない|詰らない|Membosankan,tidak menarik
43|18|ガソリン||bensin/bahan bakar
43|19|ひ|火|Api
43|20|だんぼう|暖房|Penghangan/pemanas ruangan
43|21|れいぼう|冷房|Pendingin ruangan [AC]
43|22|センス||Selera (「ふくの」～があります：mempunyai selera yang baik [dalam pakaian])
43|23|いまにも|今にも|Sekarangpun [dipakai untuk menjelaskan situasi sebelum bertukar]
43|24|わあ||Oh!/ Wow!/ Wah!
43|25|かいいん|会員|Anggota kongres
43|26|てきとう（な）|適当（な）|Tepat,sesuai,layak
43|27|ねんれい|年齢|Umur,usia
43|28|しゅうにゅう|収入|Pendapatan
43|29|ぴったり||Pas sekali
43|30|そのうえ|その上|Lagi pula
43|31|～といいます|～と言います|Bernama～
43|32|ばら|バラ|Mawar
43|33|ドライブ||Bepergian naik mobil
43|34|せいかく|性格|Kepribadian
43|35|せいじつ|性質|Sifat
43|36|あかるい|明るい|Ceria
43|37|くらい|暗い|Muram
43|38|やさしい|優しい|Baik hati, ramah
43|39|おとなしい|大人しい|Tenang, Pendiam, Patuh
43|40|つめたい|冷たい|Kaku, Dingin
43|41|きびしい|厳しい|Keras, Disiplin
43|42|きがながい|気が長い|Penyabar
43|43|きがみじかい|気が短い|Cepat marah, Tidak sabaran
43|44|きがつようい|気が強い|Berkemauan keras
43|45|きがよわい||Penakut, berjiwa lemah
43|46|かつぱつ「な」|活発「な」|Aktif
43|47|せいじつ「な」|誠実「な」|Tulus
43|48|わがまま「な」|我が儘「な」|Egois
43|49|まじめ「な」|真面目「な」|Serius, sungguh-sungguh
43|50|ふまじめ「な」|不真面目「な」|Tidak serius
43|51|がんこ「な」|頑固「な」|Keras kepala
43|52|すなお「な」|素直「な」|Penurut, jujur
43|53|いじわる「な」|意地悪「な」|Jahat
43|54|かちき「な」|勝ち気「な」|Tidak mau kalah
43|55|しんけいしつ「な」|神経質「な」|Penggugup, mudah gelisah
44|1|なきます|泣きます|Menangis
44|2|わらいます|笑います|Tertawa
44|3|かわきます|乾きます|Kering
44|4|かわかします|乾かします|Mengeringkan
44|5|ぬれます|濡れます|Basah
44|6|ぬらします|濡らします|Membasahi
44|7|すべります|滑ります|Tergelincir,terpeleset
44|8|おきます「じこが～」|起きます「事故が～」|[kecelakaan]Terjadi,timbul
44|9|ちょうせつします|調節します|Mencocokkan
44|10|あんぜん（な）|安全（な）|Aman
44|11|ていねい（な）|丁寧（な）|Sopan,hati-hati,rapi
44|12|こまかい|細かい|Kecil,receh
44|13|こい|濃い|Kental,pekat,tua (warna)
44|14|うすい|薄い|Encer,hambar (rasa),muda (warna)
44|15|くうき|空気|Udara
44|16|なみだ|涙|Air mata
44|17|わしょく|和食|Makanan Jepang
44|18|ようしょく|洋食|Makanan Barat
44|19|おかず|御数|Lauk-pauk
44|20|りょう|量|Jumlah,volume,kuantitas
44|21|～ばい|～倍|~kali
44|22|はんぶん|半分|Setengah,separo
44|23|シングル||Kamar untuk satu orang [di hotel]
44|24|ツイン||Kamar untuk dua orang [di hotel]
44|25|たんす|箪笥|Lemari
44|26|せんたくもの|洗濯物|Cucian
44|27|りゆう|理由|Alasan
44|28|どうなさいますか||Anda mau bagaimana?
44|29|カット||Potong
44|30|シャンプー||Shampo
44|31|どういうふうになさいますか|どういう風になさいますか|Bagaimana modalnya?/Mau model apa?
44|32|ショート||Potong pendek
44|33|～みたいにしてください||Tolong buat seperti ini～
44|34|これでよろしでしょうか|これで宜しいでしょうか|Begini cocok?
44|35|「どうも」おつかれさまでした|「どうも」お疲れ様でした|Maaf, lama ya.
44|36|いやがります|嫌がります|Merasa keberatan
44|37|また||Dan
44|38|じゅんじょ|順序|Urutan
44|39|ひょうげん|表現|Ungkapan,ekspresi
44|40|たとえば|例えば|Contohnya,misalnya
44|41|わかれます|別れます|Berpisah
44|42|えんぎがわるい|縁起が悪い|Membawa sial
44|43|これら||Kata-kata ini
44|44|びよういん|美容院|Salon
44|45|りはつてん|理髪店|Pangkas Rambut
44|46|カット||Potong rambut
44|47|パーム||Keriting
44|48|セット||Tata rambut (sanggul,dll)
44|49|シャンプー||Sampo
44|50|リンス||Conditioner
44|51|トリートメント||Perawatan rambut
44|52|ブロー||Blow
44|53|ヘアダイ||Pewarna rambut
44|54|そります「ひげ/かおを～」|剃ります「髭/顔を～」|Mencukur [jenggot/kumis (muka)]
44|55|わける「かみを～」|分ける「髪を～」|Membelah [rambut]
44|56|～きってください|～切ってください|Tolong potong rambut saya
44|57|みみがみえるくらいに|耳が見えるくらいに|Sampai telinga terlihat
44|58|かたにかかるくらいに|肩に掛かるくらいに|Sebahu
44|59|まゆがかくれるくらいに|眉が隠れるくらいに|Sebatas alis
44|60|1センチぐらいに|1センチくらいに|Dengan jarak 1cm
44|61|このしゃしんみたいに|この写真みたいに|Sesuai foto ini
44|62|いろいろなヘアスタイル|色々なヘアスタイル|Macam-macam gaya rambut
44|63|ボブ||Bob
44|64|レイヤーカット||Ditrap,dipotong trap
44|65|ソバージュ||Keriting spiral
44|66|おかっぽ|お闊歩|Bob lurus
44|67|みつあみ|三つ編み|Kepang tiga
44|68|ポニーテール||Buntut kuda
44|69|まるがり|丸刈り|Cepak
44|70|ちょうはつ|長髪|Rambut panjang
44|71|リーゼント||Potong jambul gaya Elvis Presly
45|1|あやまります|謝ります|Meminta maaf
45|2|あいます「じこに～」|遭います「事故に～」|Mengalami (kejadian buruk) [kecelakaan]
45|3|しんじます|信じます|Percaya,mempercayai
45|4|よういします|用意します|Mempersiapkan,menyiapkan
45|5|キャンセルする||Membatalkan
45|6|うまくいきます|上手くいきます|Berjalan lancer
45|7|ほしょうしょ|保証書|Garansi
45|8|りょうしゅうしょ|領収書|Kuitansi
45|9|おくりもの|贈り物|Hadiah [～をします:memberikan hadiah]
45|10|まちがいでんわ|間違い電話|Telepon salah sambung
45|11|キャンプ||Kemping, berkemah
45|12|かかり|係り|Petugas, tugas
45|13|ちゅうし|中止|Membatalkan
45|14|てん|点|Skor,angka
45|15|レバー||Pengungkit, tuas
45|16|「～えん」さつ|「～円」札|Satuan lembar uang [-yen]
45|17|ちゃんと||Secara teratur
45|18|きゅうに|急に|Mendadak,tiba-tiba
45|19|たのしみにしています|楽しみにしています|Mengharapkan dengan gembira, akan senang sekali
45|20|いじょうです|以上です|Sekian,selesai
45|21|かかりいん|係員|Petugas
45|22|コース||Lintasan
45|23|スタート||Start
45|24|～い|～位|Ranking ke ~
45|25|ゆうしょうします|優勝します|Menjuarai
45|26|なやみ|悩み|Kesusahan,kesulitan
45|27|なやみます|悩みます|Mendapat kesulitan,keruwetan
45|28|めざまし「どけい」|目覚まし「時計」|Jam beker
45|29|ねむります|眠ります|Tidur
45|30|めがさめます|目が覚めます|Terbangun,tersadar
45|31|だいがくせい|大学生|Mahasiswa
45|32|かいとう|回答|Jawaban
45|33|なります|鳴ります|Berbunyi
45|34|セットします||Menyetel
45|35|それでも||Meskipun demikian
45|36|ひじょうのばあい|非常の場合|Keadaan darurat
45|37|じしんのばあい|地震の場合|Saat terjadi gempa
45|38|そなえがたいせつ|備えが大切|Persiapan adalah hal yang terpenting
45|39|かぐがたおれないようにしておく|家具が倒れないようにしておく|Aturlah agar perabotan tidak berjatuhan
45|40|しょうかきをそなえる・みずをたくわておく|消火器を備える・水を咥えておく|Sediakan alat pemadam kebakaran dan siapkan air
45|41|ひじょうようもちだしぶくろをよういしておく|非常用持ち出し袋を用意しておく|Siapkan tas untuk perlengkapan yang dibutuhkan dalam keadaan darurat
45|42|ちいきのひなんばしょをかくにんしておく|地域の避難場所を確認しておく|Pastikan anda megetahui dimana letak tempat perlindungan bencana
45|43|かぞく、ちじん、ゆうじんと、もしものばあいのれんらくさきをきめておく|家族、知人、友人と、もしもの場合の連絡先をきめておく|Tetapkan nama dan alamat keluarga dan kenalan yang harus dihubungi saat darurat
45|44|まんにちじしんがおきたばあい|万一地震が起きた場合|Saat terjadi gempa
45|45|すばやくひのしまつ|素早く火の始末|Cepat-cepat matikan api
45|46|とをあけてでぐちのかくほ|戸を開けて出口の確保|Pastikan pintu terbuka dan ada jalan keluar
45|47|あわててそとにとびださない|慌てて外に飛び出さない|Tidak panik berebutan keluar
45|48|テーブルのしたにもぐる|テーブルの下に潜る|Berlindung dibawah meja
45|49|じしんがおさまったら|地震が収まったら|Ketika gempa sudah berhenti
45|50|ただしいじょうほうをきく「やまくずれ、がけくずれ、つなみにちゅうい」|正しい情報を聞く「山崩れ、崖崩れ、津波に注意」|Dapatkan berita yang akurat [hati-hati terhadap tanah longsor atau badai tsunami]
45|51|ひなんするばあい|避難する場合|Ketika harus mengungsi
45|52|くるまをつかわず、かならずあるいて|車を使わず、必ず歩いて|Jangan menggunakan mobil, pastikan bahwa anda berjalan kaki
45|53|たいふうのばあい|台風の場合|Jika terjadi topan
45|54|きしょうじょうほうをきく|気象情報を聞く|Mendengarkan prakiraan cuaca
45|55|いえのまわりのてんけん|家の周りの点検|Periksalah sekeliling rumah
45|56|ラジオのでんちのそなえを|ラジオの電地の備えを|Persiapkanlah baterai radio
45|57|みず、きんきゅうしょくひんのじゅんび|水、緊急食品の準備|Persiapkanlah air dan makanan untuk keadaaan darurat
46|1|やきます|焼きます|Membakar
46|2|わたします|渡します|Menyerahkan
46|3|かえってきます|帰って来ます|Pulang untuk kembali lagi
46|4|でます「バスが～」|出ます「バスが～」|Berangkat
46|5|るす|留守|Sedang tidak ada di rumah
46|6|たくはいびん|宅配便|Jasa pengantaran barang
46|7|げんいん|原因|Penyebab
46|8|ちゅうしゃ|注射|Suntikan
46|9|しょくよく|食欲|Nafsu makan
46|10|パンフレット||Pamflet, brosur
46|11|ステレオ||Stereo
46|12|こちら||Sebelah sini
46|13|～のところ|～の所|Sekitar～
46|14|ちょうど|丁度|Pas, tepat
46|15|たったいま|たった今|Baru saja [digunakan untuk waktu lampau; menunjukkan yang baru saja terjadi]
46|16|いまいいでしょうか|今いいでしょうか|Bolehkah saya berbicara sekarang?
46|17|ガスサビースセンター||Pusat pelayanan gas
46|18|ガスレンジ||Tungku gas
46|19|ぐあい|具合|Keadaan
46|20|どちらさまでしょうか|どちら様でしょうか|Anda siapa?
46|21|むかいます|向かいます|Menuju,menghadap
46|22|おまたせしましいた|お待たせしました|Maaf anda telah menunggu lama
46|23|ちしき|知識|Pengetahuan
46|24|ほうこ|宝庫|Perbendaharaan,brankas,khazanah
46|25|てにはいります「じょうほうが～」|手に入ります「情報が～」|Mendapatkan [informasi]
46|26|システム||System
46|27|たとえば|例えば|Contohnya, misalnya
46|28|キーワード||Keyword [kata kunci]
46|29|いちぶぶん|一部分|Satu bagian
46|30|にゅうりょくします|入力します|Memasukkan
46|31|びょう|秒|Detik
46|32|でます「ほんが～」|出ます「本が～」|[buku]Terbit,diterbitkan
46|33|かたかなごのルーツ|片仮名語のルーツ|Asal kata “katakana”
46|34|たべもの・のみもの|食べ物・飲み物|*makanan dan miniman
46|35|ジャム||Selai
46|36|ハム||Ham
46|37|クッキー||Biskuit
46|38|チーズ||Keju
46|39|コロッケ||Kroket
46|40|オメレツ||Telur dadar
46|41|ピーマン||Paprika
46|42|フランクフルト「ソーセージ||Sosis frankurt
46|43|ビール||Bir
46|44|コーヒー||Kopi
46|45|パン||Roti
46|46|カステラ||Sponge cake
46|47|マカロニ||Macaroni
46|48|スパゲッティ||Spaghetti
46|49|いふく|衣服|*Busana
46|50|エプロン||Celemek
46|51|スカート||Rok
46|52|スーツ||Setelan
46|53|ズボン||Celana
46|54|ランジェリー||Pakaian dalam wanita
46|55|キュロット||Kulot
46|56|ズック||Sepatu karet
46|57|ホック||Kancing hak
46|58|ビロード||Beludru
46|59|チョッキ||Rompi
46|60|びょうき|病気|*penyakit
46|61|インフルエンザ||Influenza
46|62|ストレス||Stress
46|63|レントゲン||Sinar rontgen
46|64|ノイローゼ||Sakit syaraf
46|65|アレルギー||Alergi
46|66|メス||Pisau bedah
46|67|ピンセット||Pinset
46|68|げいじゅつ|芸術|*Seni
46|69|ドラマ||Drama
46|70|コーラス||Paduan suara
46|71|メロディー||Melodi
46|72|バレエ||Balet
46|73|シャンソン||Lagu rakyat perancis
46|74|アトリエ||Studio
46|75|メルヘン||Cerita dongeng
46|76|オペラ||Opera
46|77|バレリーナ||Ballerina
46|78|そのた|その他|*Lain-lain
46|79|スケジュール||Jadwal
46|80|ティッシュペーパー||Tissue
46|81|トラブル||Kesulitan
46|82|レジャー||Waktu santai
46|83|アンケート||Angket
46|84|コンクール||Konkurensi
46|85|ピエロ||Badut
46|86|アルバイト||Kerja sambilan
46|87|エネルギー||Energy
46|88|ゲレンデ||Tempat bermain ski
46|89|テーマ||Tema
46|90|ゴム||Karet
46|91|ガラス||Kaca
46|92|ペンキ||Cat
46|93|コック||Koki
46|94|カルタ||Kartu
47|1|あつまります「ひとが～」|集まります「人が～」|[Orang]Berkumpul
47|2|あつめます「ひとを～」|集めます「人を～」|Mengumpulkan [Orang]
47|3|わかれます「ひとが～」|別れます「人が～」|[Orang]Berpisah
47|4|ながいきします|長生きします|Berumur panjang
47|5|します「おと/こえが～」「あじが～」「においが～」|します「音/声が～」「味が～」「匂いが～」|Terdengar [bunyi/suara] Terasa Tercium/berbau
47|6|さします「かさを～」|差します「傘を～」|Membuka (payung)
47|7|ひどい|酷い|Kejam,galak,tega,luar biasa
47|8|こわい|怖い|Ngeri,takut
47|9|てんきよほう|天気予報|Prakiraan cuaca
47|10|はっぴょう|発表|Presentasi,pengumuman
47|11|じっけん|実験|Eksperimen,percobaan
47|12|じんこう|人口|Populasi,jumlah penduduk
47|13|におい|匂い|Bau
47|14|かがく|科学|Ilmu pengetahuan
47|15|いがく|医学|Ilmu kedokteran
47|16|パトカー||Mobil patroli
47|17|ぶんがく|文学|Ilmu kesusastraan
47|18|きゅうきゅうしゃ|救急車|Ambulans
47|19|さんせい|賛成|Setuju
47|20|はんたい|反対|Tidak setuju/pertentangan
47|21|だんせい|男性|Pria
47|22|じょせい|女性|Wanita
47|23|どうも||Kelihatannya [digunakan ketika menyatakan prakiraan]
47|24|～によると||Menurut [menyatakan sumber informasi]
47|25|バリ「とう」|バリ「島」|Pulau Bali [Indonesia]
47|26|イラン||Iran
47|27|カリフォルニア||California [Amerika Serikat]
47|28|グアム||Guam
47|30|こいびと|恋人|Pacar
47|31|こんやくします|婚約します|Bertunangan
47|32|あいて|相手|Pasangan,partner,lawan bicara
47|33|しりあいます|知り合います|Saling mengenal
47|34|へいきんじゅみょう|平均寿命|Rata-rata usia lanjut
47|35|くらべます|比べます|Membandingkan
47|36|はかせ|博士|Doctor
47|37|のう|脳|Otak
47|38|けしょうひん|化粧品|Kosmetik
47|39|ホルモン||Hormon
47|40|しらべ|調べ|Penelitian,pemeriksaan
47|41|けしょうします|化粧します|Berdandan
47|42|けしょう|化粧|Dandanan
47|43|ぎおんご・ぎたいご|擬音語・擬態語|Onomatope
47|44|ザーザー「ふる」|ザーザー「降る」|[hujan]lebat
47|45|ピューピュー「ふく」|ピューピュー「吹く」|[angin]bertiup kencang
47|46|ゴロゴロ「なる」|ゴロゴロ「鳴る」|[petir]menggelegar
47|47|ワンワン「ほえる」|ワンワン「吠える」|Guk!Guk!
47|48|ニャーニャー「なく」|ニャーニャー「鳴く」|Meong!Meong!
47|49|カーカー「なく」||Gak!Gak!
47|50|げらげら「わらう」|げらげら「笑う」|[tertawa]terbahak-bahak
47|51|しくしく「なく」|しくしく「泣く」|[menagis]tersedu-sedu
47|52|きょろきょろ「みる」|きょろきょろ「見る」|[menoleh]kanan kiri
47|53|ぱくぱく「たべる」||[makan]dengan lahap
47|54|ぐうぐう「ねる」|ぐうぐう「寝る」|[tidur]nyenyak
47|55|すらすら「よむ」|すらすら「読む」|[membaca]dengan lancer
47|56|ざらざら「している」||[terasa]kasar
47|57|べたべた「している」||[terasa]lengket
47|58|つるつる「している」||[terasa]licin
48|1|おろします|降ろします・下ろします|Menurunkan
48|2|とどけます|届けます|Mengantarkan
48|3|せわします|世話します|Mengurus,merawat
48|4|いや（な）|嫌（な）|Tidak disukai,tidak diingini
48|5|きびしい|厳しい|Disiplin,keras,ketat
48|6|じゅく|塾|Les,kursus
48|7|スケジュール||Jadwal
48|8|せいと|生徒|Murid
48|9|もの|者|Orang (berhubungan relasi,keluarga,bawahan)
48|10|にゅうかん|入管|Kantor imigrasi
48|11|さいにゅうこくビザ|再入国ビザ|Via masuk kembali ke suatu Negara
48|12|じゆうに|自由に|Dengan bebas
48|13|～かん|～間|Selama～ [berhubungan dengan lamanya waktu]
48|14|いいことですね|いい事ですね|Itu hal yang baik ya
48|15|おいそがしいですか|お忙しいですか|Apakah anda sibuk?[dipakai ketika bertanya kepada seseorang yang lebih tua atau senior]
48|16|ひさしぶり|久しぶり|Sudah lama tidak bertemu
48|17|えいぎょう|営業|Bisnis,pemasaran
48|18|それまでに||Sampai waktu itu
48|19|かまいません|構いません|Tidak apa-apa/Boleh
48|20|たのしみます|楽しみます|Menikmati,bersenang-senang
48|21|もともと|元々|Dasarnya,awalnya
48|22|～せいき|～世紀|Abad～
48|23|かわりします|代わりします|Menggantikan
48|24|スピード||Kecepatan
48|25|きょうそうします|競争します|Berlomba lari
48|26|サーカス||Sirkus
48|27|げい|芸|Keahlian
48|28|うつくしい|美しい|Indah
48|29|すがた|姿|Penampakan,penampilan,wujud
48|30|こころ|心|Hati
48|31|とらえます|捉えます・捕らえます|Berkesan,menangkap
48|32|～にとって||Bagi
48|33|しつける|躾ける|Melatih
48|34|きたえる|鍛える|Melatih kedisiplinan
48|35|こどもになにをさせますか|子供に何をさせますか|Apa yang ingin anak anda lakukan?
48|36|しぜんのなかであそぶ|自然の中で遊ぶ|Bermaian di alam bebas
48|37|スポーツをする||Berolah raga
48|38|ひとりでりょこうする|一人で旅行する|Melakukan perjalanan sendiri
48|39|いろいろなけいけんをする|色々な経験をする|Membekali dengan beragam pengalaman
48|40|いいほんをたくさんよむ|いい本を沢山読む|Banyak membaca buku yang bermutu
48|41|おとしよりのはなしをきく|お年寄りの話を聞く|Mendengarkan cerita orang tua
48|42|ボランティアにさんかする|ボランティアに参加する|Mengikuti kegiatan sukarela
48|43|うちのしごとをてつだう|家の仕事を手伝う|Membantu pekerjaan ornag tua
48|44|おとうとやいもうと、おじいちゃん、おばあちゃんのせわをする|弟や妹、お祖父ちゃん、お祖母ちゃんの世話をする|Merawat adik, kakek, serta nenek
48|45|じぶんがやりたいことをやる|自分がやりたい事をやる|Melakukan apa yang ingin dilakukan
48|46|じぶんのことじぶんでけめる|自分の事自分で決める|Mengambil keputusan atas pertimbanganya sendiri
48|47|じしんをもつ|自信を持つ|Memiliki rasa kepercayaan diri
48|48|せきにんをもつ|責任を持つ|Memiliki rasa tanggung jawab
48|49|がまんする|我慢する|Bersabar
48|50|じゅくへいく|塾へ行く|Pergi belajar ke tempat bmbingan belajar
48|51|パアノやえいごをならう|ピアノや英語を習う|Belajar bermain piano, bahasa inggris, dll
49|1|つとめます「かいしゃに～」|勤めます「会社に～」|Bekerja [untuk perusahaan]
49|2|やすみます|休みます|Beristirahat
49|3|かけます「いすに～」0|掛けます「椅子に～」|Duduk [di kursi]
49|4|すごします|過ごします|Menghabiskan [waktu]
49|5|よります「ぎんこうに～」|寄ります「銀行に～」|Mampir [ke Bank]
49|6|いらっしゃいます||Ada,pergi,datang (bahasa hormat untuk いま す、 いきます、きます)
49|7|めしあがります|召し上がります|Makan,minum (bahasa hormat untuk たべます、 のみます)
49|8|おっしゃいます||Mengatakan (bahasa hormat untuk いいます)
49|9|なさいます||Melakukan (kata hormat untuk します)
49|10|ごらんになります|ご覧になります|Melihat (bahasa hormat untuk みます)
49|11|ごぞんじです|ご存知です|Mengetahui (bahasa hormat untuk しっていま す)
49|12|あいさつ|挨拶|Salam
49|13|あいさつをします|挨拶をします|Mengucapkan salam
49|14|はいざら|灰皿|Asbak
49|15|りょかん|旅館|Penginapan ala Jepang
49|16|かいじょう|会場|Tempat pertemuan
49|17|バスてい|バス停|Halte bus
49|18|ぼうえき|貿易|Perdagangan
49|19|～さま|～様|Kata hormat untuk さん
49|20|かえりに|帰りに|Pada waktu pulang
49|21|たまに|偶に|Kadang-kadang,sesekali
49|22|ちっとも||Sama sekali [diikuti bentuk negative]
49|23|えんりょなく|遠慮なく|Tanpa segan-segan/malu-malu
49|24|～ねん、～ぐみ|～年、～組|kelas～, ～
49|25|では||Kalau begitu [kata hormat untuk じゃ]
49|26|だします「ねつを～」|出します「熱を～」|Demam
49|27|よろしくおつたえください|よろしくお伝えください|Tolong sampaikan salam saya
49|28|しつれいいたします|失礼いたします|Permisi
49|29|ひまわりしょうがっこう|向日葵小学校|Nama SD [hanya perumpamaan]
49|30|こうし|講師|Pembicara
49|31|おおくの～|多くの～|banyak～
49|32|さくひん|作品|Hasil karya
49|33|じゅしょうします|受賞します|Menerima hadiah
49|34|せかいてきに|世界的に|Seluruh dunia
49|35|さっか|作家|Pengarang
49|36|～でいらっしゃいます||Adalah [kata hormat untuk です]
49|37|ちょうなん|長男|Anak laki-laki sulung
49|38|ちょうじょ|長女|Anak perempuan sulung
49|39|しょうがい|障害|Gangguan,rintangan,cacat
49|40|おもちです|お持ちです|Mempunyai (bahasa hormat untuk もっていま す)
49|41|さっきょく|作曲|Komposisi/aransemen lagu
49|42|かつどう|活動|Kegiatan,aktivitas
49|43|それでは||Baiklah [menunjukkan akhir atau awal]
49|44|おおえけんざぶろう|大江健三郎|Pengarang novel [1935-]
49|45|とうきょうだいがく|東京大学|Universitas Tokyo
49|46|ノーベルぶんがくしょう|ノーベル文学賞|Hadiah nobel untuk kesusastraan
49|47|でんわのかけかた|電話の掛け方|Cara menelepon
49|48|もしもし、＿＿さんのおたくでいらっしゃいますか|もしもし、＿＿さんのお宅でいらっしゃいますか|Hallo,apakah ini rumah___?
49|49|はい、＿＿でございます||Ya,benar.
49|50|わたくし、＿＿ともうします|私、＿＿と申します|Saya___.
49|51|＿＿さんはいらっしゃいますか||Apakah bisa bicara dengan ___?
49|52|いいえ、ちがいます|いいえ、違います|Bukan,salah sambung.
49|53|あ、しつれいしました|あ、失礼しました|Maaf.
49|54|はい、ちょっとおまちください|はい、ちょっとお待ちください|Ya,baik.Tunggu sebentar
49|55|もしもし、＿＿ですが||Hallo, ini___.
49|56|＿＿はがいしゅつちゅうですが|＿＿は外出中ですが|___sedang keluar.
49|57|ああ、そうですか||O,begitu, ya.
49|58|あのう、でんごんをおねがいできますか|あのう、伝言をお願い出来ますか|Apakah saya bisa titip pesan?
49|59|はい、どうぞ||Ya,silahkan.
49|60|では、すみませんが、かいぎは10じにはじめるとおつたえてください|では、すみませんが、会議は10時に始めるとお伝えてください|Kalau begitu, tolong beritahukan padanya bahwa rapat akan dimulai pukul 10.
49|61|はい、わかりました|はい、分かりました|Baik, akan saya sampaikan
49|62|＿＿はでかけておりますが|＿＿は出かけておりますが|___sedang pergi.
49|63|なんじごろおかえりになりますか|何時ごろお帰りになりますか|Jam berapa beliau akan pulang?
49|64|10じごろになるとおもいます|10時ごろになると思います|Sayakira dia akan kembali pukul 10.
49|65|では、そのごろまたおでんわします|では、そのごろまたお電話します|Kalau begitu, nanti saya akan telepon lagi sekitar pukul 10.
49|66|そうですか||Baiklah.
49|67|しつれいします|失礼します|Terima kasih.
50|1|まいります|参ります|Pergi,datang (bahasa merendahkan diri untuk いきます、きます)
50|2|おります|居ります|Ada (bahasa merendah kan diri untuk います)
50|3|いただきます|頂きます|Makan,minum,menerima (bahasa merendah kan diri untuk たべます、のみます、もらいます)
50|4|もうします|申します|Mengatakan (bahasa merendah kan diri untuk いいます)
50|5|いたします||Melakukan (bahasa merendah kan diri untuk します)
50|6|はいけんします|拝見します|Melihat (bahasa merendah kan diri untuk みます)
50|7|ぞんじます|存じます|Mengetahui (bahasa merendah kan diri untuk しります)
50|8|うかがいます|伺います|Bertanya,mendengar,mengunjungi (bahasa merendahkan diri untuk ききます、いきます)
50|9|おめにかかります|お目にかかります|Bertemu (bahasa merendahkan diri untuk あいます)
50|10|ございます||Ada (kata hormat untuk あります)
50|11|～でございます||Kata hormat untuk です
50|12|わたくし|私|Saya (bahasa merendah わたし)
50|13|ガイド||Pemandu, guide
50|14|おたく|お宅|Rumah (orang lain)
50|15|こうがい|郊外|Pinggiran kota
50|16|アルバム||Album
50|17|さらいしゅう|再来週|2 minggu yang akan datang
50|18|さらいげつ|再来月|2 bulan yang akan datang
50|19|さらいねん|再来年|2 tahun yang akan datang
50|20|はんとし|半年|Setengah tahun
50|21|さいしょに|最初に|Awalnya,mula-mula
50|22|さいごに|最後に|Terakhir
50|23|ただいま|ただ今|Sekarang [kata hormat untuk いま]
50|24|えどとうきょうはくぶつえん|江戸東京博物円|Museum Edo-Tokyo
50|25|きんちょうします|緊張します|Gugup,grogi
50|26|ほうそうします|放送します|Menyiarkan
50|27|とります「ビデオを～」|撮ります「ビデオを～」|Merekam [video]
50|28|しょうきん|賞金|Uang hadiah
50|29|しぜん|自然|Alam
50|30|きりん|麒麟|Jerapah
50|31|ぞう|像|Gajah
50|32|ころ|頃|Masa
50|33|かないます「ゆめが～」|叶います「夢が～」|[mimpi,khayalan]Terkabul, manjadi kenyataan
50|34|ひとことよろしいですか|一言宜しいですか|Bolehkah saya menyampaikan sesuatu?
50|35|きょうりょくします|協力します|Bekerja sama
50|36|こころから|心から|Setulusnya
50|37|かんしゃします|感謝します|Berterima kasih
50|38|（お）れい|（お）礼|Ucapan terima kasih
50|39|はいけい|拝啓|Dengan hormat
50|40|うつくしい|美しい|Indah
50|41|おげんきでいらっしゃいますか|お元気で苛社いますか|Apa kabar?[kata hormat untuk げんきですか]
50|46|ムンチェン||Munchen [jerman]
50|47|ふうとう・はがきのあてなのかきかた|封筒・葉書の宛名の書き方|Cara menulis alamat di Amplop dan Kartu Pos`;
const _old=KOTOBA_RAW.map((a,i)=>({kana:a[0],r:a[1],id:a[2],cat:a[3],lvl:a[4],key:'k'+i}));
const _oldBy=new Map(_old.map(w=>[w.kana,w]));
const _used=new Set();
const KOTOBA=[];
MINNA_RAW.split('\n').forEach((l,i)=>{
  const p=l.split('|'),b=+p[0],o=_oldBy.get(p[2]);let key='m'+i;
  if(o&&!_used.has(o.key)){key=o.key;_used.add(o.key);}
  KOTOBA.push({kana:p[2],r:'',id:p[4],cat:'Bab '+b,lvl:b<=25?5:4,kj:p[3]||'',no:+p[1],bab:b,key});
});
_old.forEach(w=>{if(!_used.has(w.key))KOTOBA.push({...w,cat:'Tambahan',kj:'',no:0,bab:0});});
const kOK=w=>w.id.length<=32&&w.kana.length<=12&&!/[―「」（）～()\/、。：:0-9０-９]/.test(w.kana);
const K5=KOTOBA.filter(w=>w.lvl===5&&(w.custom||kOK(w)));
const CATS=[...new Set(KOTOBA.map(w=>w.cat))];

/* ---- Gambar kata (emoji) untuk kata bawaan ---- */
const KOTOBA_EMOJI={
"おはようございます":"🌅","こんにちは":"☀️","こんばんは":"🌃","ありがとう":"🙏","すみません":"🙇","ごめんなさい":"😔","はい":"✅","いいえ":"❌","さようなら":"👋","おやすみなさい":"😴","おねがいします":"🤲","はじめまして":"🤝",
"わたし":"🙋","あなた":"👉","かれ":"👨","かのじょ":"👩","ともだち":"🧑‍🤝‍🧑","せんせい":"👨‍🏫","がくせい":"🧑‍🎓","かぞく":"👨‍👩‍👧","ひと":"🧍",
"ほん":"📖","みず":"💧","おちゃ":"🍵","パン":"🍞","たまご":"🥚","おかね":"💴","しゃしん":"📷","でんわ":"☎️","くるま":"🚗","いぬ":"🐶","ねこ":"🐱",
"がっこう":"🏫","いえ":"🏠","としょかん":"📚","こうえん":"🌳","えき":"🚉","デパート":"🏬","トイレ":"🚻","ゆうびんきょく":"📮","レストラン":"🍴",
"きょう":"📅","あした":"🌄","きのう":"⏪","いま":"⏰","あさ":"🌞","よる":"🌙","じかん":"⌛","しゅうまつ":"🎉",
"たべる":"🍚","のむ":"🥤","いく":"🚶","くる":"🚪","みる":"👀","よむ":"👓","かく":"✍️","はなす":"🗣️","かう":"🛒","ねる":"🛏️","きく":"👂","あるく":"👣","はたらく":"💼",
"おおきい":"🐘","ちいさい":"🐜","たかい":"🗼","やすい":"🏷️","あたらしい":"🆕","ふるい":"🕰️","いい":"👍","おいしい":"😋","はやい":"⚡","あつい":"🔥","さむい":"🥶","たのしい":"🎡","むずかしい":"🤯",
"せかい":"🌏","きもち":"💭","よてい":"🗓️","けいけん":"🎒","りょうり":"🍳","そうじ":"🧹","しごと":"👔","びょういん":"🏥","くすり":"💊","じてんしゃ":"🚲","ちず":"🗺️","しゅみ":"🎨","うた":"🎵","さら":"🍽️","まち":"🏙️",
"まつ":"⏳","かんがえる":"🤔","おくる":"📤","てつだう":"🙌","つかれる":"😩","おわる":"🏁","はじまる":"🚦","しらべる":"🔍","さがす":"🔎","あらう":"🧼","おぼえる":"🧠","まがる":"↪️",
"きれい":"✨","しずか":"🤫","にぎやか":"🎊","げんき":"💪","じょうず":"👏","へた":"😅","おもしろい":"😆","べんり":"🛠️","つまらない":"🥱","たいへん":"😰"
};
/* ---- Kata buatan sendiri (tersimpan per akun, ikut sinkron ke cloud) ---- */
let CUSTOM_WORDS=[];
function applyCustomWords(list){
  CUSTOM_WORDS=(Array.isArray(list)?list:[]).filter(w=>w&&w.kana&&w.id&&w.key).map(w=>({
    kana:String(w.kana),r:String(w.r||''),id:String(w.id),cat:String(w.cat||'Kustom'),
    lvl:+w.lvl===4?4:5,img:typeof w.img==='string'?w.img:'',key:String(w.key),custom:true
  }));
  for(let i=KOTOBA.length-1;i>=0;i--)if(KOTOBA[i].custom)KOTOBA.splice(i,1);
  KOTOBA.push(...CUSTOM_WORDS);
  K5.length=0;K5.push(...KOTOBA.filter(w=>w.lvl===5&&(w.custom||kOK(w))));
  CATS.length=0;CATS.push(...new Set(KOTOBA.map(w=>w.cat)));
}
function wordImg(x){return x.img||KOTOBA_EMOJI[x.kana]||'';}
function wimgHTML(x){
  const g=wordImg(x);
  if(!g)return '<span class="wimg empty">🖼️</span>';
  return g.indexOf('data:image/')===0?`<img class="wimg" src="${g}" alt="">`:`<span class="wimg">${esc(g)}</span>`;
}
function fimgHTML(x){
  const g=wordImg(x);
  if(!g)return '';
  return g.indexOf('data:image/')===0?`<img class="fimg" src="${g}" alt="">`:`<span class="fimg">${esc(g)}</span>`;
}
/* kana → romaji otomatis (untuk form tambah kata) */
const _K2R=(()=>{const m={};['hiragana','katakana'].forEach(sc=>['seion','dakuon','handakuon','youon'].forEach(g=>KANA[sc][g].forEach(k=>{if(!(k.c in m))m[k.c]=k.r;})));return m;})();
function kanaToRomaji(str){
  str=String(str).trim();let out='',i=0,dbl=false;
  while(i<str.length){
    const ch=str[i];
    if(ch===' '||ch==='　'){out+=' ';i++;continue;}
    if(ch==='っ'||ch==='ッ'){dbl=true;i++;continue;}
    if(ch==='ー'){const v=out.match(/[aiueo](?=[^aiueo]*$)/);out+=v?v[0]:'';i++;continue;}
    let r,len=1;const two=str.substr(i,2);
    if(two.length===2&&_K2R[two]!==undefined){r=_K2R[two];len=2;}
    else if(_K2R[ch]!==undefined){r=_K2R[ch];}
    else return null;
    if(dbl){r=(r.indexOf('ch')===0?'t':r[0])+r;dbl=false;}
    out+=r;i+=len;
  }
  return out;
}
const _KX={'ファ':'fa','フィ':'fi','フェ':'fe','フォ':'fo','ティ':'ti','ディ':'di','ウィ':'wi','ウェ':'we','ウォ':'wo','シェ':'she','ジェ':'je','チェ':'che','デュ':'dyu','トゥ':'tu','ドゥ':'du','ヴァ':'va','ヴィ':'vi','ヴ':'vu','ツァ':'tsa','テュ':'tyu','フュ':'fyu'};
const _KXR=new RegExp('('+Object.keys(_KX).join('|')+')');
function kRomaji(s){
  return String(s).split(/[/／]/).map(p=>{
    p=p.trim();
    const c=p.replace(/[―－\-～〜~、。？！?!（）()「」［］\[\]・…\s]+/g,' ').trim();
    let out='',dbl=false;
    for(let part of c.split(_KXR)){
      if(!part)continue;
      if(_KX[part]){let r=_KX[part];if(dbl){r=r[0]+r;dbl=false;}out+=r;continue;}
      if(part[0]==='ー'){const v=out.match(/[aiueo](?=[^aiueo]*$)/);out+=v?v[0]:'';part=part.slice(1);}
      if(/[っッ]$/.test(part)){dbl=true;part=part.slice(0,-1);}
      if(!part)continue;
      const r=kanaToRomaji(part);if(r===null)return '';out+=r;
    }
    if(p.length>=2&&p.endsWith('は')&&p!=='はは')out=out.replace(/ha$/,'wa');
    return out;
  }).filter(Boolean).join(' / ');
}
KOTOBA.forEach(w=>{if(!w.r)w.r=kRomaji(w.kana);});
applyCustomWords(ls('custom',[]));

/* =================== DATA BUNPOU (semua contoh dalam kana) =================== */
const PARTICLES=[
/* ---- DASAR ---- */
{cat:"dasar",p:"は",r:"wa",t:"Penanda topik",d:"Menandai TOPIK kalimat: 'kalau soal X, ya beginilah...'. Kata di depan は jadi pusat pembicaraan. Ditulis は (ha) tapi sebagai partikel dibaca 'wa' — pengecualian paling terkenal bahasa Jepang.",ex:[["わたしは がくせいです。","Watashi wa gakusei desu.","Saya adalah murid."],["これは ほんです。","Kore wa hon desu.","Ini adalah buku."],["にほんごは たのしいです。","Nihongo wa tanoshii desu.","Bahasa Jepang itu seru."]],n:"は vs が: は nunjukin topik yang sudah dikenal atau kontras (kalau soal X...); が nunjukin info baru. Pemula cukup hafal: pembuka cerita pakai は."},
{cat:"dasar",p:"が",r:"ga",t:"Penanda subjek / info baru",d:"Menandai subjek — terutama info baru, jawaban dari 'siapa/apa', dan hal yang sedang diamati. Dipakai juga untuk keberadaan (います/あります) dan kalimat perasaan.",ex:[["ねこが います。","Neko ga imasu.","Ada kucing."],["あめが ふっています。","Ame ga futte imasu.","Hujan sedang turun."],["すしが たべたいです。","Sushi ga tabetai desu.","Ingin makan sushi."]],n:"Di tengah kalimat が juga bisa berarti 'tapi': すみませんが、えきは どこですか = Permisi, (tapi) stasiunnya di mana ya?"},
{cat:"dasar",p:"を",r:"o",t:"Penanda objek langsung",d:"Menandai benda yang kena aksi kata kerja. Ditulis を, dibaca 'o'. Kata kerja selalu nyusul di belakangnya — itu pola SOV bahasa Jepang.",ex:[["パンを たべます。","Pan o tabemasu.","Makan roti."],["みずを のみます。","Mizu o nomimasu.","Minum air."],["おんがくを ききます。","Ongaku o kikimasu.","Mendengarkan musik."]],n:"にほんごを べんきょうします = belajar bahasa Jepang. Kebalik dari Indonesia: objek dulu, kata kerja belakangan."},
{cat:"dasar",p:"に",r:"ni",t:"Tujuan / waktu spesifik / penerima",d:"Tiga fungsi utama: tujuan gerakan (ke mana), waktu yang spesifik (jam, hari, tanggal), dan penerima sesuatu (kepada siapa).",ex:[["がっこうに いきます。","Gakkou ni ikimasu.","Pergi ke sekolah."],["しちじに おきます。","Shichi-ji ni okimasu.","Bangun jam tujuh."],["ともだちに でんわを かけます。","Tomodachi ni denwa o kakemasu.","Menelepon teman."]],n:"Waktu spesifik pakai に, tapi きょう・あした・きのう・まいにち TIDAK boleh pakai に. Beda dengan で: に = titik tujuan, で = tempat aksi terjadi."},
{cat:"dasar",p:"で",r:"de",t:"Tempat kegiatan / alat / cara",d:"Menandai tempat aksi berlangsung, alat atau cara melakukan sesuatu, dan bahan. 'Belajar DI perpustakaan', 'pergi NAIK bus', 'menulis DENGAN pensil' — semua pakai で.",ex:[["としょかんで べんきょうします。","Toshokan de benkyou shimasu.","Belajar di perpustakaan."],["バスで いきます。","Basu de ikimasu.","Pergi naik bus."],["はしで たべます。","Hashi de tabemasu.","Makan pakai sumpit."]],n:"Wajib paham bedanya に dan で: がっこうに いきます (pergi KE sekolah) vs がっこうで べんきょうします (belajar DI sekolah)."},
{cat:"dasar",p:"へ",r:"e",t:"Arah",d:"Menekankan ARAH gerakan. Ditulis へ (he) tapi sebagai partikel dibaca 'e'. Maknanya hampir sama dengan に untuk tujuan.",ex:[["にほんへ いきます。","Nihon e ikimasu.","Pergi ke Jepang."],["どちらへ いきますか。","Dochira e ikimasu ka.","Mau ke mana?"],["うみへ およぎに いきます。","Umi e oyogi ni ikimasu.","Pergi berenang ke pantai."]],n:"へ fokus ke arah gerakannya, に fokus ke titik tujuannya. Setelah gerakan selesai, pakai に: にほんに つきます = tiba di Jepang."},
{cat:"dasar",p:"と",r:"to",t:"Dan / dengan / kutipan",d:"Tiga fungsi: menyambung dua benda secara lengkap ('dan'), berarti 'bersama/dengan' seseorang, dan menandai isi kutipan atau pikiran.",ex:[["パンと たまごを かいます。","Pan to tamago o kaimasu.","Beli roti dan telur."],["ともだちと えいがを みます。","Tomodachi to eiga o mimasu.","Nonton film bareng teman."],["『はい』と いいました。","『Hai』 to iimashita.","Berkata 'ya'."]],n:"と menyambung benda dengan benda. Kalau daftarnya belum lengkap ('dan semacamnya'), pakai や. Buat nyambung kalimat dengan kalimat pakai そして/それから."},
{cat:"dasar",p:"も",r:"mo",t:"Juga",d:"Berarti 'juga / pun'. Posisinya menggantikan は atau が — dua-duanya tidak boleh nempel sekaligus.",ex:[["わたしも がくせいです。","Watashi mo gakusei desu.","Saya juga murid."],["コーヒーも ください。","Koohii mo kudasai.","Kopinya juga, ya."],["きょうも いそがしいです。","Kyou mo isogashii desu.","Hari ini juga sibuk."]],n:"Angka + も bisa berarti 'sampai/sebanyak itu': さんじかんも べんきょうしました = belajar sampai 3 jam (terasa lama)."},
{cat:"dasar",p:"の",r:"no",t:"Kepemilikan / penjelas",d:"Menyambung dua kata benda: 'A no B' = B milik A atau B yang khas A. Urutannya kebalik dari bahasa Indonesia!",ex:[["わたしの ほんです。","Watashi no hon desu.","Itu buku saya."],["にほんごの せんせい。","Nihongo no sensei.","Guru bahasa Jepang."],["がっこうの ともだち。","Gakkou no tomodachi.","Teman sekolah."]],n:"の juga bisa menggantikan kata benda yang sudah jelas: あかい ぺんと しろいのを ください = pensil merah sama yang putih, ya."},
{cat:"dasar",p:"か",r:"ka",t:"Tanda tanya / atau",d:"Ditempel di akhir kalimat untuk jadi pertanyaan — urutan kata tidak perlu dibalik. Di antara dua kata benda, か berarti 'atau'.",ex:[["あなたは がくせいですか。","Anata wa gakusei desu ka.","Apakah kamu murid?"],["ひらがなか カタカナを かきます。","Hiragana ka katakana o kakimasu.","Menulis hiragana atau katakana."],["なんじですか。","Nan-ji desu ka.","Jam berapa sekarang?"]],n:"か yang berarti 'atau' cuma menyambung kata benda. Kalimat tanya pilihan (apakah ... atau ...?) tetap pakai pola ですか、〜ですか."},
/* ---- WAKTU & ARAH ---- */
{cat:"arah",p:"から",r:"kara",t:"Dari (mulai) / karena",d:"Menandai titik mulai — bisa tempat, waktu, atau bahan. Di akhir kalimat, から berarti 'karena'.",ex:[["くじから はたらきます。","Ku-ji kara hatarakimasu.","Kerja mulai jam sembilan."],["おおさかから とうきょうまで いきます。","Oosaka kara Toukyou made ikimasu.","Dari Osaka sampai Tokyo."],["この きっぷは かみから できています。","Kono kippu wa kami kara dekite imasu.","Tiket ini terbuat dari kertas."]],n:"いそがしいから、いきません = lagi sibuk, jadi (makanya) nggak ikut. から di akhir kalimat bukan 'dari' tapi 'karena'."},
{cat:"arah",p:"まで",r:"made",t:"Sampai (batas)",d:"Menandai titik akhir waktu atau tempat: 'sampai'. Pasangan setianya から: dari ... sampai ....",ex:[["ごじまで はたらきます。","Go-ji made hatarakimasu.","Kerja sampai jam lima."],["えきから いえまで あるきます。","Eki kara ie made arukimasu.","Jalan kaki dari stasiun sampai rumah."],["きょうは くじまで べんきょうします。","Kyou wa ku-ji made benkyou shimasu.","Hari ini belajar sampai jam 9."]],n:"Jangan tertukar dengan までに: まで = kondisi terus berlanjut sampai titik itu, までに = harus selesai SEBELUM titik itu."},
{cat:"arah",p:"までに",r:"made ni",t:"Tenggat waktu",d:"Menandai batas waktu yang harus tercapai: 'paling lambat', 'sebelum'. Aksinya harus selesai sebelum titik itu datang.",ex:[["こんしゅうまでに しゅくだいを だします。","Konshuu made ni shukudai o dashimasu.","Mengumpulkan PR paling lambat minggu ini."],["ごぜんじゅうじまでに ねます。","Gozen juu-ji made ni nemasu.","Tidur sebelum jam 10 pagi."],["こんばんまでに やります。","Konban made ni yarimasu.","Dikerjakan sebelum malam ini."]],n:"ごごさんじまで はたらきます = kerja SAMPAI jam 3 (terus kerja). ごごさんじまでに かえります = pulang PALING LAMBAT jam 3. Detail kecil yang sering ditanya!"},
{cat:"arah",p:"ごろ・ぐらい",r:"goro / gurai",t:"Sekitar (waktu) / kira-kira (jumlah)",d:"ごろ = 'sekitar jam itu' untuk titik waktu. ぐらい（くらい）= 'kira-kira' untuk jumlah dan durasi.",ex:[["まいにち しちじごろ おきます。","Mainichi shichi-ji goro okimasu.","Tiap hari bangun sekitar jam 7."],["あるいて じゅっぷんぐらいです。","Aruite juppun gurai desu.","Jalan kaki kira-kira 10 menit."],["がくせいが ごじゅうにんぐらい います。","Gakusei ga gojuunin gurai imasu.","Ada sekitar 50 murid."]],n:"ぐらい dan くらい sama saja, terserah bunyinya. ごろ hanya untuk titik waktu (jam), bukan durasi — にじかんごろ salah, yang benar にじかんぐらい."},
/* ---- JUMLAH & BATASAN ---- */
{cat:"batas",p:"だけ",r:"dake",t:"Hanya",d:"Berarti 'hanya / sebanyak itu saja' — membatasi jumlah atau hal yang dibicarakan. Netral, tanpa rasa 'kurang'.",ex:[["いちまいだけ ください。","Ippon dake kudasai.","Tolong cuma satu."],["わたしだけ しっています。","Watashi dake shitte imasu.","Cuma saya yang tahu."],["にちようびだけ やすみます。","Nichiyoubi dake yasumimasu.","Libur cuma hari Minggu."]],n:"だけ bisa menempel ke apa saja: ひとつだけ、わたしだけ、あさだけ. Netral banget — tanpa rasa kecewa."},
{cat:"batas",p:"しか〜ない",r:"shika ... nai",t:"Hanya (terasa kurang)",d:"Berarti 'hanya' dengan rasa 'cuma segini aja, kurang'. WAJIB dipasangkan dengan kata kerja negatif.",ex:[["にほんごが すこししか はなせません。","Nihongo ga sukoshi shika hanasemasen.","Bisa bahasa Jepang cuma sedikit."],["ごふんしか ありません。","Gofun shika arimasen.","Tinggal cuma 5 menit."],["やさいしか たべません。","Yasai shika tabemasen.","Makan sayur saja (yang lain tidak)."]],n:"だけ vs しか: いちまいだけ あります (ada satu, netral) vs いちまいしか ありません (cuma satu, terasa kurang). Keduanya tidak dipakai bersamaan."},
{cat:"batas",p:"や・など",r:"ya / nado",t:"Dan (daftar tidak lengkap)",d:"Menyebut contoh dari daftar yang belum lengkap: 'dan ... dan seterusnya'. Biasanya や dipakai beberapa kali lalu ditutup など.",ex:[["としょかんで ほんや ざっしなどを よみます。","Toshokan de hon ya zasshi nado o yomimasu.","Di perpustakaan baca buku, majalah, dan lain-lain."],["きってや はがきを かいます。","Kitte ya hagaki o kaimasu.","Beli perangko dan sebagainya."],["りんごや みかんなどが すきです。","Ringo ya mikan nado ga suki desu.","Suka apel, jeruk, dan sebagainya."]],n:"と = daftar lengkap (buku DAN majalah, tidak ada lainnya); や = daftar contoh (buku, majalah, dsb.). Beda tipis tapi sering ditanya di ujian."},
{cat:"batas",p:"ばかり",r:"bakari",t:"Kebanyakan / baru saja",d:"Dua rasa: (1) setelah kata benda atau て形 → 'hanya, malah itu-itu lagi'; (2) setelah た形 → 'baru saja selesai'.",ex:[["あそんでばかり います。","Asonde bakari imasu.","Main terus (nggak belajar-belajar)."],["いま かえってきたばかりです。","Ima kaette kita bakari desu.","Baru saja pulang sekarang."],["ごはんを たべたばかりです。","Gohan o tabeta bakari desu.","Baru saja selesai makan."]],n:"たばかり = baru saja selesai, waktunya masih terasa dekat. Beda dengan たことがある yang menunjuk pengalaman yang sudah lama."},
{cat:"batas",p:"ずつ",r:"zutsu",t:"Masing-masing",d:"Menandai porsi atau jumlah yang sama setiap kali: 'masing-masing', 'per ...'. Selalu menempel di angka/jumlah.",ex:[["まいにち にじかんずつ べんきょうします。","Mainichi ni-jikan zutsu benkyou shimasu.","Belajar 2 jam per hari."],["ひとりずつ どうぞ。","Hitori zutsu douzo.","Satu per satu, silakan."],["この ケーキを ひとつずつ わけます。","Kono keeki o hitotsu zutsu wakemasu.","Kue ini dibagi satu per satu."]],n:"Selalu setelah angka/jumlah: いちまいずつ (satu lembar masing-masing), さんじかんずつ (tiga jam sekali)."},
/* ---- PENYAMBUNG ---- */
{cat:"sambung",p:"し",r:"shi",t:"Alasan yang menumpuk",d:"Menyebut beberapa alasan sekaligus: '... dan juga ...'. Biasanya dipakai dua kali atau lebih, lalu ditutup から/ですから.",ex:[["この アパートは ひろいし、やすいです。","Kono apaato wa hiroi shi, yasui desu.","Apartemen ini luas dan juga murah."],["ひまだし、おかねも あるし、りょこうに いきましょう。","Hima da shi, okane mo aru shi, ryokou ni ikimashou.","Lagi longgar, uang juga ada, yuk traveling."]],n:"し menyiratkan 'masih ada alasan lain juga'. から fokus ke satu alasan — makanya kalimat 'daftar alasan' pakai し."},
{cat:"sambung",p:"ても",r:"temo",t:"Meskipun",d:"Berarti 'meskipun ... tetap ...'. Terbentuk dari te-form + も. Untuk kata sifat な dan kata benda bentuknya でも: しずかでも、げんきでも.",ex:[["たかくても かいます。","Takakute mo kaimasu.","Meskipun mahal, tetap beli."],["てんきが よくても でかけません。","Tenki ga yokute mo dekakemasen.","Meskipun cuacanya bagus, nggak jadi keluar."],["いそがしくても、まいにち べんきょうします。","Isogashikute mo, mainichi benkyou shimasu.","Meskipun sibuk, tetap belajar tiap hari."]],n:"Pola izin 〜ても いいですか (boleh ...?) juga dari sini: トイレに いっても いいですか。= Boleh pergi ke toilet?"},
{cat:"sambung",p:"のに",r:"noni",t:"Padahal",d:"Berarti 'padahal / meskipun (tapi mengecewakan)'. Ada rasa kecewa atau keganjilan antara dua hal.",ex:[["さんじかん べんきょうしたのに、しけんに おちました。","San-jikan benkyou shita noni, shiken ni ochimashita.","Padahal sudah belajar 3 jam, tapi gagal ujian."],["あめが ふったのに、ピクニックに いきました。","Ame ga futta noni, pikunikku ni ikimashita.","Padahal hujan, tetap pergi piknik."],["やすいのに、ぜんぜん うれて いません。","Yasui noni, zenzen urete imasen.","Padahal murah, tapi sama sekali nggak laku."]],n:"のに mirip けど/が, tapi けど netral sedangkan のに ada emosinya: 'kok bisa begitu sih'."},
{cat:"sambung",p:"ながら",r:"nagara",t:"Sambil",d:"Berarti 'sambil melakukan dua kegiatan bersamaan'. Bentuknya: masu-stem (ます dibuang) + ながら.",ex:[["おんがくを ききながら べんきょうします。","Ongaku o kikinagara benkyou shimasu.","Belajar sambil mendengarkan musik."],["テレビを みながら ごはんを たべます。","Terebi o minagara gohan o tabemasu.","Makan sambil menonton TV."],["あるきながら はなしましょう。","Arukinagara hanashimashou.","Ayo bicara sambil jalan."]],n:"Kegiatan UTAMA adalah yang di belakang ながら: ききながら べんきょうします = yang utama belajarnya."},
{cat:"sambung",p:"まま",r:"mama",t:"Dalam keadaan tetap",d:"Berarti 'dalam keadaan yang sama / tanpa berubah'. Setelah た形 atau ない形.",ex:[["まどを あけたまま ねてしまいました。","Mado o aketa mama nete shimaimashita.","Tertidur dengan jendela masih terbuka."],["くつを はいたまま はいらないで ください。","Kutsu o haita mama hairanaide kudasai.","Jangan masuk sambil memakai sepatu."],["でんきを つけたまま でかけました。","Denki o tsuketa mama dekakemashita.","Keluar dengan lampu masih menyala."]],n:"Keadaannya TIDAK berubah: jendela tetap terbuka, sepatu tetap di kaki. Pola penting buat perintah dan cerita."},
{cat:"sambung",p:"たら",r:"tara",t:"Kalau / begitu",d:"Syarat + urutan waktu: 'kalau (sudah) ... pasti ...' atau 'begitu ... langsung ...'. Bentuknya dari た形 + ら.",ex:[["やすみに なったら、にほんへ いきます。","Yasumi ni nattara, Nihon e ikimasu.","Kalau sudah libur, saya pergi ke Jepang."],["ひまだったら、きて ください。","Hima dattara, kite kudasai.","Kalau lagi nganggur, datang ya."],["うちに かえったら、すぐ シャワーを あびます。","Uchi ni kaettara, sugu shawaa o abimasu.","Begitu pulang, langsung mandi."]],n:"たら untuk kejadian tunggal yang mungkin sekali terjadi. Untuk kebiasaan/aturan alam pakai と: はるに なると、さくらが さきます."},
/* ---- TUJUAN & PEMBANDING ---- */
{cat:"tujuan",p:"より",r:"yori",t:"Pembanding",d:"Menandai standar pembanding dalam kalimat perbandingan: 'X yori Y' = Y lebih ... daripada X.",ex:[["ひこうきは しんかんせんより はやいです。","Hikouki wa shinkansen yori hayai desu.","Pesawat lebih cepat dari shinkansen."],["きょうは きのうより あついです。","Kyou wa kinou yori atsui desu.","Hari ini lebih panas dari kemarin."],["ざっしの ほうが しんぶんより きれいです。","Zasshi no hou ga shinbun yori kirei desu.","Majalah lebih indah daripada koran."]],n:"Jembatan keledai pola perbandingan: Xのほうが Yより ... (X lebih ... dari Y) dan superlatif いちばん (paling)."},
{cat:"tujuan",p:"ため（に）",r:"tame (ni)",t:"Untuk / demi",d:"Menandai tujuan atau manfaat: 'untuk ...'. Setelah kata benda + の, kata sifat, atau kata kerja bentuk kamus.",ex:[["けんこうの ために まいにち あるきます。","Kenkou no tame ni mainichi arukimasu.","Jalan kaki tiap hari demi kesehatan."],["しけんの ために べんきょうします。","Shiken no tame ni benkyou shimasu.","Belajar untuk ujian."],["かんじを おぼえるために ノートを つくります。","Kanji o oboeru tame ni nooto o tsukurimasu.","Membuat catatan demi menghafal kanji."]],n:"Untuk 'supaya bisa' (dengan kata kerja kemampuan), biasanya pakai ように: はなせるように れんしゅうします."},
{cat:"tujuan",p:"ように",r:"you ni",t:"Agar / supaya",d:"'Supaya / agar tercapai'. Setelah kata kerja bentuk kamus atau ない形. Sering dipakai dengan できる、わかる、なれる.",ex:[["じょうずに はなせるように れんしゅうします。","Jouzu ni hanaseru you ni renshuu shimasu.","Berlatih supaya bisa berbicara lancar."],["わすれないように メモを します。","Wasurenai you ni memo o shimasu.","Membuat catatan agar tidak lupa."],["はやく おきられるように、まいばん はやく ねます。","Hayaku okirareru you ni, maiban hayaku nemasu.","Tidur cepat tiap malam agar bisa bangun pagi."]],n:"Juga dipakai untuk pesan halus (おそくならないように = agar tidak terlambat) dan harapan: かんじが よめるように なります."},
/* ---- PENUTUP ---- */
{cat:"akhir",p:"ね",r:"ne",t:"Ya, kan?",d:"Mencari persetujuan atau mengonfirmasi: 'ya, kan? / ya, ya'. Bikin obrolan terasa akrab dan lembut.",ex:[["いいてんきですね。","Ii tenki desu ne.","Cuacanya bagus, ya."],["ぎんこうは あちらですね。","Ginkou wa achira desu ne.","Banknya ke arah sana, kan?"],["きょうは いそがしいですね。","Kyou wa isogashii desu ne.","Hari ini sibuk sekali, ya."]],n:"Jangan dipakai untuk hal yang sendiri belum yakin — terkesan sok tahu. Untuk bertanya sungguhan, pakai ですか."},
{cat:"akhir",p:"よ",r:"yo",t:"Lho",d:"Memberi informasi BARU yang belum diketahui lawan bicara: 'lho / kok'. Ada rasa antusias atau menegaskan.",ex:[["おいしいですよ。","Oishii desu yo.","Enak, lho!"],["でんきが きえていますよ。","Denki ga kiete imasu yo.","Lampunya mati, lho."],["あしたは やすみですよ。","Ashita wa yasumi desu yo.","Besok libur, lho."]],n:"ね ↔ よ: ね mencari persetujuan atas hal yang dua-duanya tahu; よ memberi info baru. Salah pakai bisa terdengar menggurui."},
{cat:"akhir",p:"かな",r:"kana",t:"Ya, gimana ya",d:"Bentuk kasual untuk bertanya ke diri sendiri atau bertanya halus ke teman dekat: 'ya, ... nggak ya'.",ex:[["あしたは いそがしいかな。","Ashita wa isogashii kana.","Besok sibuk nggak ya."],["これで いいかな。","Kore de ii kana.","Seperti ini udah oke belum ya."],["かれは もう うちに ついたかな。","Kare wa mou uchi ni tsuita kana.","Dia udah sampai rumah ya, gitu."]],n:"Hanya untuk situasi santai. Di tempat formal atau dengan orang yang belum akrab, ganti でしょうか / ですかね."}
];


const LESSONS=[
{n:"1",t:"Urutan kata: Subjek → Objek → Verba (SOV)",d:"Bahasa Indonesia menyusun 'Saya makan roti' (verba di tengah). Bahasa Jepang membaliknya: verba selalu paling akhir. 「わたしは パンを たべます」 harfiahnya 'Saya — roti — makan'.",demo:true},
{n:"2",t:"です — kata 'adalah' yang sopan",d:"です ditempel di akhir kalimat bermakna 'adalah'. Negasinya じゃありません ('bukan'). Untuk bertanya cukup tambah か di belakang — urutan kata tidak berubah sama sekali.",ex:[["わたしは がくせいです。","Saya adalah murid."],["わたしは がくせいじゃありません。","Saya bukan murid."],["あなたは せんせいですか。","Apakah Anda guru?"]]},
{n:"3",t:"あります vs います — dua kata 'ada'",d:"Bahasa Jepang membedakan keberadaan: います untuk makhluk hidup yang bisa bergerak (orang, hewan), あります untuk benda dan tumbuhan.",ex:[["ねこが います。","Ada kucing."],["ほんが あります。","Ada buku."],["こうえんに ひとが います。","Ada orang di taman."]]},
{n:"4",t:"Kata sifat い dan な",d:"Kata sifat い berakhiran い (たかい = tinggi/mahal). Kata sifat な butuh な saat mendahului kata benda (きれいな はな = bunga yang cantik). Negasi い: ganti い jadi くない.",ex:[["たかい やま。","Gunung yang tinggi."],["きれいな まち。","Kota yang indah."],["たかくない。","Tidak mahal."]]},
{n:"5",t:"Bentuk ます — verba sopan + waktu",d:"Bentuk sopan verba diakhiri ます. Ganti akhirannya untuk mengubah waktu: ました (sudah), ません (tidak), ませんでした (tidak, lampau). Satu pola untuk semua verba!",ex:[["たべます。","Makan (sekarang / akan)."],["たべました。","Sudah makan."],["たべません。","Tidak makan."],["たべませんでした。","Tidak makan (tadi)."]]},
{n:"6",t:"Pola penting level N4",d:"Pola-pola yang wajib dikenali di N4. Hafalkan lewat contohnya, nanti pola lain tinggal nempel.",ex:[["にほんへ いきたいです。","Aku ingin pergi ke Jepang. (~たい = ingin)"],["はいっても いいですか。","Bolehkah masuk? (~てもいい = boleh)"],["ふじさんに のぼったことが あります。","Aku pernah mendaki Fuji. (~たことがある = pernah)"],["さわらないで ください。","Tolong jangan disentuh. (~ないでください)"],["べんきょうしなければ なりません。","Aku harus belajar. (~なければならない = harus)"]]}
];
const PARTICLE_QUIZ=[
{q:"わたし ___ がくせいです。",opts:["は","を","で","の"],ans:"は",note:"Topik kalimat ditandai は (dibaca 'wa')."},
{q:"パン ___ たべます。",opts:["が","を","に","へ"],ans:"を",note:"Objek langsung dari verba ditandai を."},
{q:"がっこう ___ いきます。",opts:["で","を","に","も"],ans:"に",note:"に menunjukkan tujuan gerakan: pergi KE sekolah."},
{q:"としょかん ___ べんきょうします。",opts:["に","で","へ","か"],ans:"で",note:"で menandai tempat kegiatan dilakukan."},
{q:"ともだち ___ えいがをみます。",opts:["と","の","を","が"],ans:"と",note:"と = 'dengan' seseorang."},
{q:"A: 「がくせいです。」 B: 「わたし ___ がくせいです。」",opts:["は","も","を","で"],ans:"も",note:"も = 'juga', dipakai menggantikan は/が."},
{q:"これ ___ わたしのほんです。",opts:["は","に","で","へ"],ans:"は",note:"は menandai topik: 'kalau soal ini, itu buku saya'."},
{q:"7じ ___ おきます。",opts:["で","を","に","と"],ans:"に",note:"に dipakai untuk waktu spesifik seperti jam 7."},
{q:"バス ___ えきへいきます。",opts:["で","に","を","が"],ans:"で",note:"で juga berarti alat/cara: 'naik bus'."},
{q:"ねこ ___ います。",opts:["が","を","で","の"],ans:"が",note:"が menandai subjek/informasi baru: 'ada kucing'."},
{q:"この コーヒーは まずいです ___。",opts:["ね","を","に","の"],ans:"ね",note:"Pernyataan yang mencari persetujuan ditutup ね: 'kopinya pahit banget, ya'."},
{q:"ひこうきは でんしゃ ___ はやいです。",opts:["より","で","へ","か"],ans:"より",note:"より menandai pembanding: 'pesawat lebih cepat DARIPADA kereta'."},
{q:"わたしは にほんご ___ べんきょうします。",opts:["を","へ","と","が"],ans:"を",note:"Hal yang dipelajari adalah objek → ditandai を."},
{q:"ゆびんきょく ___ きってを かいます。",opts:["で","が","の","か"],ans:"で",note:"で menandai tempat aksi: 'membeli DI kantor pos'."},
{q:"いちまい ___ ください。",opts:["だけ","へ","と","が"],ans:"だけ",note:"だけ = 'hanya': 'cuma satu lembar, ya'."},
{q:"ともだち ___ じてんしゃを かします。",opts:["に","を","で","の"],ans:"に",note:"Penerima aksi ditandai に: 'meminjamkan KEPADA teman'."},
{q:"にちようび ___ としょかんで べんきょうします。",opts:["に","を","へ","が"],ans:"に",note:"Nama hari (にちようび、かようび…) memakai に — beda dengan きょう・あした・まいにち yang tanpa に."},
{q:"じかんが ありません ___、あさごはんを たべません。",opts:["から","まで","だけ","に"],ans:"から",note:"から berarti 'karena': 'karena nggak ada waktu, makanya nggak sarapan'."},
{q:"コーヒー ___ おちゃを ください。",opts:["か","が","で","も"],ans:"か",note:"か di antara dua kata benda berarti 'atau': 'kopi atau teh, ya'."},
{q:"ぎんこうは あさ くじ ___ ごじまでです。",opts:["から","を","で","へ"],ans:"から",note:"から = titik mulai: 'bank buka DARI jam 9 sampai jam 5'."}
];


const PLAN=[
{t:"Hari 1 — Hiragana seion: あ〜こ",d:"Buka tabel hiragana, dengarkan tiap suara, lalu flashcard"},
{t:"Hari 2 — Hiragana seion: さ〜の",d:"Lanjutkan tabel + flashcard, ulangi baris kemarin"},
{t:"Hari 3 — Hiragana seion: は〜ん",d:"Selesaikan seion, coba quiz hiragana seion"},
{t:"Hari 4 — Dakuon, handakuon & yoon",d:"Pahami tanda ゛゜ dan suara gabungan ゃゅょ"},
{t:"Hari 5 — Katakana seion",d:"Bentuk beda, bunyi sama — pakai trik mnemonic"},
{t:"Hari 6 — Katakana dakuon & yoon",d:"Rampungkan semua kana + quiz katakana"},
{t:"Hari 7 — Kotoba pertama & quiz campuran",d:"Hafalkan sapaan & kata benda N5, lalu uji diri"}
];
const LEVELS=[["しょしんしゃ","Shoshinsha"],["にゅうもん","Nyuumon"],["きそ","Kiso"],["しんぽ","Shinpo"],["じょうたつ","Joutatsu"],["じゅくれん","Jukuren"],["たつじん","Tatsujin"]];
const BOTS=[{name:"Yuki",base:96},{name:"Haruto",base:84},{name:"Sora",base:71},{name:"Sakura",base:60},{name:"Aoi",base:48}];

/* =================== STATE & UTIL =================== */
function ls(k,d){try{const v=localStorage.getItem(lk(k));return v!==null?JSON.parse(v):d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(lk(k),JSON.stringify(v))}catch(e){}}
const store={
  name:ls('name','Pelajar'), xp:ls('xp',0), streak:ls('streak',0), lastDay:ls('lastDay',''),
  known:new Set(ls('known',[])), kwords:new Set(ls('kwords',[])),
  plan:ls('plan',[false,false,false,false,false,false,false]), best:ls('best',0),
  kg:new Set(ls('kg',[])), kgbest:ls('kgbest',0),
  bots:ls('bots',null)
};
if(!Array.isArray(store.bots)||!store.bots.length){store.bots=BOTS.map(b=>({name:b.name,score:b.base}));sv('bots',store.bots);}
function todayStr(off=0){const d=new Date();d.setDate(d.getDate()+off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function addXP(n){
  const t=todayStr();
  if(store.lastDay!==t){
    store.streak=(store.lastDay===todayStr(-1))?store.streak+1:1;
    store.lastDay=t;sv('streak',store.streak);sv('lastDay',t);
  }
  store.xp+=n;sv('xp',store.xp);updateHeader();
}
function levelInfo(xp){
  const lvl=Math.floor(xp/120)+1,base=(lvl-1)*120,need=120-(xp-base);
  const nm=LEVELS[Math.min(lvl-1,LEVELS.length-1)];
  return{lvl,name:nm[0],romaji:nm[1],prog:(xp-base)/120,need};
}
function kanaProgress(sc){
  const all=[...KANA[sc].seion,...KANA[sc].dakuon,...KANA[sc].handakuon,...KANA[sc].youon];
  const n=all.filter(k=>store.known.has(sc+':'+k.c)).length;
  return{n,t:all.length,p:Math.round(n/all.length*100)};
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function todayWords(n){
  const d=new Date();let s=d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();
  s%=2147483647;if(s<=0)s+=2147483646;
  const rnd=()=>{s=s*16807%2147483647;return(s-1)/2147483646;};
  const P=KOTOBA.filter(w=>w.custom||kOK(w));const idxs=new Set();while(idxs.size<n)idxs.add(Math.floor(rnd()*P.length));
  return[...idxs].map(i=>P[i]);
}
function kanaSet(sc,gr){
  const srcs=sc==='mix'?['hiragana','katakana']:[sc];
  const out=[];
  srcs.forEach(s=>{
    const g=KANA[s];
    const groups=gr==='all'?{seion:g.seion,dakuon:g.dakuon,handakuon:g.handakuon,youon:g.youon}
      :gr==='dakuon'?{dakuon:g.dakuon,handakuon:g.handakuon}
      :{[gr]:g[gr]};
    Object.values(groups).forEach(arr=>arr.forEach(k=>out.push({c:k.c,r:k.r,sc:s})));
  });
  return out;
}
function uniqR(arr){const s=new Set(),o=[];arr.forEach(k=>{if(!s.has(k.r)){s.add(k.r);o.push(k);}});return o;}
function findExample(c){
  const w=KOTOBA.find(x=>x.kana.includes(c)&&x.kana!==c&&kOK(x));
  if(w)return w;
  if(Object.prototype.hasOwnProperty.call(KANA_EX,c)){const e=KANA_EX[c];return e?{kana:e[0],r:e[2],id:e[3]}:null;}
  return null;
}

/* =================== SUARA (TTS Jepang browser) =================== */
let jpVoice=null;
function pickVoice(){
  if(!('speechSynthesis' in window))return;
  const vs=speechSynthesis.getVoices();
  jpVoice=vs.find(v=>v.lang==='ja-JP')||vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith('ja'))||null;
}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice;}
function speak(text,rate=0.85){
  if(!('speechSynthesis' in window)){toast('Browser ini tidak mendukung suara');return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang='ja-JP';if(jpVoice)u.voice=jpVoice;u.rate=rate;
  speechSynthesis.speak(u);
}

/* =================== TOAST & MODAL =================== */
function toast(msg){
  const t=document.createElement('div');t.className='toast';t.innerHTML=msg;
  document.getElementById('toasts').appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateY(8px)';setTimeout(()=>t.remove(),320);},2600);
}
const modalEl=document.getElementById('modal'),mbox=document.getElementById('mbox');
function showModal(html){mbox.innerHTML=html;modalEl.classList.add('show');}
function closeModal(){modalEl.classList.remove('show');}
modalEl.addEventListener('click',e=>{if(e.target===modalEl)closeModal();});

/* =================== KAIWA — かいわ (percakapan) =================== */
const KAIWA=[
 {t:'はじめまして — Perkenalan diri',sc:'Kenalan pertama kali di kampus',lines:[
  {n:'Yuki',me:false,jp:'はじめまして。ゆきです。',ro:'Hajimemashite. Yuki desu.',id:'Senang berkenalan. Aku Yuki.'},
  {n:'Kamu',me:true,jp:'はじめまして。ぼくは だいきです。',ro:'Hajimemashite. Boku wa Daiki desu.',id:'Senang berkenalan. Aku Daiki.'},
  {n:'Yuki',me:false,jp:'だいきさんは がくせいですか。',ro:'Daiki-san wa gakusei desu ka.',id:'Apakah kamu pelajar, Daiki?'},
  {n:'Kamu',me:true,jp:'はい、にほんごを べんきょうしています。',ro:'Hai, nihongo o benkyou shite imasu.',id:'Ya, aku sedang belajar bahasa Jepang.'},
  {n:'Yuki',me:false,jp:'すごいですね！がんばってください。',ro:'Sugoi desu ne! Ganbatte kudasai.',id:'Hebat sekali! Semangat terus, ya!'},
  {n:'Kamu',me:true,jp:'ありがとうございます。',ro:'Arigatou gozaimasu.',id:'Terima kasih banyak.'}]},
 {t:'ともだちを しょうかい — Memperkenalkan teman',sc:'Memperkenalkan Hana pada Yuki',lines:[
  {n:'Kamu',me:true,jp:'ゆきさん、こちらは ともだちの ハナさんです。',ro:'Yuki-san, kochira wa tomodachi no Hana-san desu.',id:'Yuki, ini temanku, Hana.'},
  {n:'Yuki',me:false,jp:'はじめまして、ゆきです。',ro:'Hajimemashite, Yuki desu.',id:'Senang berkenalan, aku Yuki.'},
  {n:'Hana',me:false,jp:'ハナです。よろしく おねがいします。',ro:'Hana desu. Yoroshiku onegaishimasu.',id:'Aku Hana. Senang berkenalan.'},
  {n:'Yuki',me:false,jp:'ハナさんの しゅみは なんですか。',ro:'Hana-san no shumi wa nan desu ka.',id:'Apa hobi Hana?'},
  {n:'Hana',me:false,jp:'おんがくを きくことです。',ro:'Ongaku o kiku koto desu.',id:'Mendengarkan musik.'},
  {n:'Yuki',me:false,jp:'わたしも です！',ro:'Watashi mo desu!',id:'Aku juga!'}]},
 {t:'レストランで — Di restoran',sc:'Pesan makan untuk dua orang',lines:[
  {n:'Pramutamu',me:false,jp:'いらっしゃいませ。なんめいさまですか。',ro:'Irasshaimase. Nanmei-sama desu ka.',id:'Selamat datang. Berapa orang?'},
  {n:'Kamu',me:true,jp:'ふたりです。',ro:'Futari desu.',id:'Dua orang.'},
  {n:'Pramutamu',me:false,jp:'こちらへ どうぞ。ごちゅうもんは？',ro:'Kochira e douzo. Go-chuumon wa?',id:'Silakan ke sini. Pesanan Anda?'},
  {n:'Kamu',me:true,jp:'ラーメンを ひとつ ください。',ro:'Raamen o hitotsu kudasai.',id:'Satu ramen, ya.'},
  {n:'Yuki',me:false,jp:'わたしは ぎょうざを おねがいします。',ro:'Watashi wa gyouza o onegaishimasu.',id:'Aku gyoza, ya.'},
  {n:'Pramutamu',me:false,jp:'かしこまりました。',ro:'Kashikomarimashita.',id:'Baik, tersedia.'}]},
 {t:'みせで — Belanja',sc:'Tanya harga buku dan pulpen',lines:[
  {n:'Kamu',me:true,jp:'すみません、この ほんは いくらですか。',ro:'Sumimasen, kono hon wa ikura desu ka.',id:'Permisi, buku ini harganya berapa?'},
  {n:'Kasir',me:false,jp:'それは せんえんです。',ro:'Sore wa sen-en desu.',id:'Itu 1000 yen.'},
  {n:'Kamu',me:true,jp:'たかいですね…。じゃ、この ぺんは？',ro:'Takai desu ne... Ja, kono pen wa?',id:'Mahal ya... Kalau pulpen ini?'},
  {n:'Kasir',me:false,jp:'ひゃくごじゅうえんです。',ro:'Hyaku-gojuu-en desu.',id:'150 yen.'},
  {n:'Kamu',me:true,jp:'じゃ、それを ください。',ro:'Ja, sore o kudasai.',id:'Kalau begitu, yang itu ya.'},
  {n:'Kasir',me:false,jp:'ありがとうございました。',ro:'Arigatou gozaimashita.',id:'Terima kasih.'}]},
 {t:'でんわで — Mengajak lewat telepon',sc:'Mengajak Yuki nonton film',lines:[
  {n:'Kamu',me:true,jp:'もしもし、ゆきさん？',ro:'Moshi moshi, Yuki-san?',id:'Halo, dengan Yuki?'},
  {n:'Yuki',me:false,jp:'はい、ゆきです。',ro:'Hai, Yuki desu.',id:'Ya, ini Yuki.'},
  {n:'Kamu',me:true,jp:'あした、えいがを みに いきませんか。',ro:'Ashita, eiga o mi ni ikimasen ka.',id:'Besok mau nonton film, yuk?'},
  {n:'Yuki',me:false,jp:'いいですね！なんじに？',ro:'Ii desu ne! Nan-ji ni?',id:'Boleh! Jam berapa?'},
  {n:'Kamu',me:true,jp:'あさ じゅうじは どうですか。',ro:'Asa juu-ji wa dou desu ka.',id:'Jam 10 pagi bagaimana?'},
  {n:'Yuki',me:false,jp:'わかりました。また あした。',ro:'Wakarimashita. Mata ashita.',id:'Baik. Sampai besok.'}]},
 {t:'みちを きく — Tanya arah',sc:' mencari jalan ke stasiun',lines:[
  {n:'Kamu',me:true,jp:'すみません、えきは どこですか。',ro:'Sumimasen, eki wa doko desu ka.',id:'Permisi, stasiunnya di mana?'},
  {n:'Yuki',me:false,jp:'この みちを まっすぐ いってください。',ro:'Kono michi o massugu itte kudasai.',id:'Lewati jalan ini terus lurus.'},
  {n:'Yuki',me:false,jp:'こうさてんを みぎへ まがってください。',ro:'Kousaten o migi e magatte kudasai.',id:'Lalu belok kanan di lampu merah.'},
  {n:'Kamu',me:true,jp:'とおいですか。',ro:'Tooi desu ka.',id:'Apakah jauh?'},
  {n:'Yuki',me:false,jp:'いいえ、あるいて ごふんです。',ro:'Iie, aruite go-fun desu.',id:'Tidak, 5 menit jalan kaki.'},
  {n:'Kamu',me:true,jp:'どうも ありがとうございます。',ro:'Doumo arigatou gozaimasu.',id:'Terima kasih banyak.'}]},
 {t:'ともだちの いえで — Di rumah teman',sc:'Diajak masuk dan disuguhi teh',lines:[
  {n:'Yuki',me:false,jp:'ようこそ！どうぞ おあがり ください。',ro:'Youkoso! Douzo o-agari kudasai.',id:'Selamat datang! Silakan masuk.'},
  {n:'Kamu',me:true,jp:'おじゃまします。',ro:'Ojama shimasu.',id:'Permisi, maaf mengganggu.'},
  {n:'Yuki',me:false,jp:'おちゃは いかがですか。',ro:'Ocha wa ikaga desu ka.',id:'Bagaimana dengan teh?'},
  {n:'Kamu',me:true,jp:'ありがとうございます。おねがいします。',ro:'Arigatou gozaimasu. Onegaishimasu.',id:'Terima kasih. Ya, silakan.'},
  {n:'Yuki',me:false,jp:'おかしも どうぞ。うちで つくったんです。',ro:'Okashi mo douzo. Uchi de tsukutta n desu.',id:'Cemilannya juga, silakan. Buatan sendiri lho.'},
  {n:'Kamu',me:true,jp:'うわあ、おいしそう！',ro:'Uwaa, oishisou!',id:'Wah, kelihatannya lezat!'}]},
 {t:'しゅくだい — Ngerjain PR bareng',sc:'Mengajak Yuki ke perpustakaan',lines:[
  {n:'Kamu',me:true,jp:'ゆきさん、きょうは いそがしいですか。',ro:'Yuki-san, kyou wa isogashii desu ka.',id:'Yuki, hari ini kamu sibuk?'},
  {n:'Yuki',me:false,jp:'いいえ、ひまですよ。',ro:'Iie, hima desu yo.',id:'Tidak, aku senggang kok.'},
  {n:'Kamu',me:true,jp:'いっしょに しゅくだいを しませんか。',ro:'Issho ni shukudai o shimasen ka.',id:'Mau sekalian ngerjain PR?'},
  {n:'Yuki',me:false,jp:'いいですね。としょかんで やりましょう。',ro:'Ii desu ne. Toshokan de yarimashou.',id:'Boleh. Ayo kerjakan di perpustakaan.'},
  {n:'Kamu',me:true,jp:'さんじに としょかんの まえで。',ro:'San-ji ni toshokan no mae de.',id:'Jam 3 di depan perpustakaan.'},
  {n:'Yuki',me:false,jp:'わかりました。あとで ね。',ro:'Wakarimashita. Ato de ne.',id:'Oke. Sampai nanti!'}]}
];
const KW={dlg:null,practice:false,step:0,rewarded:false};
function renderKaiwa(w){
  if(KW.dlg!==null&&KW.practice){kwPractice(w);return;}
  if(KW.dlg!==null){kwChat(w);return;}
  w.innerHTML=vhead('かいわ','Kaiwa','かいわ','Percakapan Jepang sehari-hari untuk pemula. Buka salah satu dialog, dengarkan tiap kalimat lewat tombol suara, lalu uji kemampuanmu di mode Latihan Bicara — dapat +3 XP.')+
   `<div class="kwgrid">${KAIWA.map((d,i)=>`
    <div class="panel kwcard" data-i="${i}">
      <div class="kw-no">会話 ${i+1}</div>
      <h3>${esc(d.t)}</h3>
      <p class="rsub">${esc(d.sc)} · ${d.lines.length} kalimat</p>
      <button class="btn sm">${ic('play')} Buka percakapan</button>
    </div>`).join('')}</div>`;
  w.querySelectorAll('.kwcard').forEach(c=>c.onclick=()=>{KW.dlg=+c.dataset.i;KW.practice=false;KW.step=0;KW.rewarded=false;renderView();window.scrollTo({top:0,behavior:'smooth'});});
}
function kwChat(w){
  const d=KAIWA[KW.dlg];
  w.innerHTML=vhead('かいわ','Kaiwa','かいわ',d.t)+'<div class="panel">'+
    `<button class="btn sm" id="kwback">← Semua percakapan</button>
     <div class="kwflow">${d.lines.map(l=>`
       <div class="kwrow ${l.me?'me':''}">
         <div class="kwbubble">
           <span class="kwname">${esc(l.n)}</span>
           <div class="kwjp">${esc(l.jp)}</div>
           <div class="kwro">${esc(l.ro)}</div>
           <div class="kwid">${esc(l.id)}</div>
         </div>
         <button class="iconbtn spk" data-say="${esc(l.jp)}" title="Dengarkan">${ic('vol')}</button>
       </div>`).join('')}</div>
     <button class="btn red wfull" id="kwsay">${ic('vol')} Latihan Bicara — dapat +3 XP</button>
   </div>`;
  document.getElementById('kwback').onclick=()=>{KW.dlg=null;KW.practice=false;renderView();};
  document.getElementById('kwsay').onclick=()=>{KW.practice=true;KW.step=0;KW.rewarded=false;renderView();window.scrollTo({top:0,behavior:'smooth'});};
}
function kwPractice(w){
  const d=KAIWA[KW.dlg];
  if(KW.step>=d.lines.length){
    if(!KW.rewarded){KW.rewarded=true;addXP(3);toast('+3 XP — hebat, latihan selesai!');}
    w.innerHTML=vhead('かいわ','Latihan Bicara','かいわ','Latihan selesai!')+`<div class="panel" style="text-align:center;padding:34px 18px">
      <div style="font-size:44px">🎉</div>
      <h3 style="margin:10px 0 6px">Latihan selesai!</h3>
      <p class="rsub">Kamu sudah melatih semua kalimat di 「${esc(d.t)}」. Bonus +3 XP masuk ke progresmu.</p>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap">
        <button class="btn sm" id="kwagain">Ulangi latihan</button>
        <button class="btn sm" id="kwtolist">Semua percakapan</button>
      </div></div>`;
    document.getElementById('kwagain').onclick=()=>{KW.step=0;KW.rewarded=false;renderView();};
    document.getElementById('kwtolist').onclick=()=>{KW.dlg=null;KW.practice=false;renderView();};
    return;
  }
  const l=d.lines[KW.step];
  w.innerHTML=vhead('かいわ','Latihan Bicara','かいわ',d.t)+`<div class="panel" style="max-width:540px;margin:0 auto">
    <div class="kw-step">KALIMAT ${KW.step+1} DARI ${d.lines.length}</div>
    <p class="kw-task">${l.me?'Katakan dalam bahasa Jepang:':'Dengarkan, lalu tirukan dengan suaramu:'}</p>
    <div class="kwbubble" style="max-width:none;margin:12px 0">
      <span class="kwname">${esc(l.n)}</span>
      <div class="kwid" style="font-size:15px">${esc(l.id)}</div>
      <div class="kwjp" id="kwjp" hidden>${esc(l.jp)}</div>
      <div class="kwro" id="kwro" hidden>${esc(l.ro)}</div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
      <button class="btn sm" id="kwhear">${ic('vol')} Dengar jawaban</button>
      <button class="btn sm red" id="kwnext">${KW.step+1>=d.lines.length?'Selesai':'Lanjut'} →</button>
      <button class="btn sm" id="kwquit">Berhenti</button>
    </div></div>`;
  document.getElementById('kwhear').onclick=()=>{speak(l.jp,0.8);const j=document.getElementById('kwjp'),r=document.getElementById('kwro');if(j)j.hidden=false;if(r)r.hidden=false;};
  document.getElementById('kwnext').onclick=()=>{KW.step++;renderView();};
  document.getElementById('kwquit').onclick=()=>{KW.practice=false;renderView();};
  setTimeout(()=>{try{speak(l.jp,0.8);}catch(e){}},400);
}


/* =================== MODUL (materi 26 bab) =================== */
const MOD={bab:0,tab:'kotoba',q:'',quiz:null,qb:0};
function mdKey(){return 'bk_'+(LS_NS?LS_NS+'_':'')+'modhafal';}
function mdGet(){try{return JSON.parse(localStorage.getItem(mdKey())||'{}');}catch(e){return{};}}
function mdSet(v){try{localStorage.setItem(mdKey(),JSON.stringify(v));}catch(e){}}
function mdHaf(b,i){const h=mdGet();return !!(h[b]&&h[b][i]);}
function mdTog(b,i){const h=mdGet();if(!h[b])h[b]={};if(h[b][i])delete h[b][i];else h[b][i]=1;mdSet(h);}
function mdCnt(b){return Object.keys(mdGet()[b]||{}).length;}
function mdSay(t){return String(t).replace(/【[^】]*】/g,'').replace(/[／/]/g,'、');}
function renderModul(w){
  if(!window.MODUL_DATA){w.innerHTML='<div class="panel" style="max-width:540px;margin:20px auto">Data modul belum termuat.</div>';return;}
  if(!MOD.bab)mdList(w);else mdBab(w);
}
function mdList(w){
  const D=window.MODUL_DATA,tot=D.reduce((a,b)=>a+b.kotoba.length,0),totk=D.reduce((a,b)=>a+b.kanji.length,0);
  w.innerHTML=vhead('きょうざい','Modul','きょうざい ・ bahan ajar','Materi lengkap 26 bab dari modul internal JFT-Basic A2: '+tot+' kotoba, '+totk+' kanji, tata bahasa + contoh, percakapan, dan kuis. Pilih bab untuk mulai.')+
    '<div class="md-grid">'+D.map(b=>
      `<button class="md-card" data-bab="${b.no}"><div class="n">BAB ${b.no}</div><div class="t">${esc(b.title||'－')}</div><div class="m">${b.kotoba.length} kotoba · ${b.bunpou.length} bunpou · ${b.kaiwa.length} kaiwa${mdCnt(b.no)?`<br>✔ ${mdCnt(b.no)} kotoba udah hafal`:''}</div></button>`).join('')+'</div>';
  w.querySelectorAll('.md-card').forEach(c=>c.onclick=()=>{MOD.bab=+c.dataset.bab;MOD.tab='kotoba';MOD.q='';MOD.quiz=null;MOD.qb=0;renderView();});
}
function mdBab(w){
  const b=window.MODUL_DATA[MOD.bab-1];
  const chips=[['target','Target'],['kotoba','Kotoba'],['kanji','Kanji'],['bunpou','Bunpou'],['kaiwa','Kaiwa'],['ck','Choukai'],['latihan','Latihan']];
  w.innerHTML=`<div class="md-top">
    <button class="btn sm" id="md-back">← Daftar bab</button>
    <div class="md-title">BAB ${b.no} <span class="jt">${esc(b.title||'')}</span></div></div>
    <div class="md-chips">${chips.map(c=>`<button class="md-chip ${MOD.tab===c[0]?'on':''}" data-tab="${c[0]}">${c[1]}</button>`).join('')}</div>
    <div class="md-wrap" id="md-body"></div>`;
  document.getElementById('md-back').onclick=()=>{MOD.bab=0;renderView();};
  w.querySelectorAll('.md-chip').forEach(c=>c.onclick=()=>{MOD.tab=c.dataset.tab;renderView();});
  const body=document.getElementById('md-body');
  ({target:mdTarget,kotoba:mdKotoba,kanji:mdKanji,bunpou:mdBunpou,kaiwa:mdKaiwa,ck:mdChoukai,latihan:mdLatihan}[MOD.tab]||mdKotoba)(body,b);
}
function mdTarget(el,b){
  el.innerHTML=`<div class="md-panel"><h3 style="margin:0 0 8px">${ic('target')} Target pembelajaran (Can-Do)</h3>
    ${(b.target||[]).map(t=>`<div style="display:flex;gap:9px;padding:5px 0"><span style="color:var(--blue);font-weight:800">•</span><span>${esc(t)}</span></div>`).join('')||'<p class="md-id">—</p>'}</div>
    ${b.tips?`<div class="md-panel"><h3 style="margin:0 0 6px">${ic('book')} Tips budaya ・ にほん の せいかつ</h3><p style="margin:0;line-height:1.6">${esc(b.tips)}</p></div>`:''}
    <div class="md-panel" style="border-style:dashed;font-size:13.5px;line-height:1.7"><b>Alur ngajarnya:</b> mulai dari target → kenalin kotoba (ketuk ikon vol buat dengerin cara bacanya) → jelasin bunpou pakai contoh → latih kaiwa rame-rame → tutup dengan kuis di tab Latihan. Kotoba yang udah hafal tinggal diklik biar ketandain (tersimpan per akun).</div>`;
}
function mdRow(bno,i,k){
  return `<div class="md-row ${mdHaf(bno,i)?'on':''}" data-i="${i}">
    <span class="md-num">${i+1}</span>
    <span class="md-jp">${esc(k.jp)} <span class="spk" data-say="${esc(mdSay(k.jp))}">${ic('vol')}</span></span>
    <span class="md-id">${esc(k.id)}</span>
    <span class="md-chk">${mdHaf(bno,i)?ic('check'):''}</span></div>`;
}
function mdKotoba(el,b){
  const q=(MOD.q||'').toLowerCase();
  const rows=b.kotoba.map((k,i)=>({k,i})).filter(r=>!q||r.k.jp.toLowerCase().includes(q)||r.k.id.toLowerCase().includes(q));
  el.innerHTML=`<div class="md-panel" style="padding:12px 14px">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
      <input class="md-inp" id="md-q" placeholder="Cari kotoba / arti…" value="${esc(MOD.q||'')}" autocomplete="off">
      <span class="md-cnt" id="md-cnt">${rows.length} / ${b.kotoba.length} ditampilkan · hafal ${mdCnt(b.no)}</span>
      <button class="btn sm" id="md-all">Tandain semua</button>
      <button class="btn sm" id="md-clear">Reset</button></div>
    <div id="md-rows">${rows.map(r=>mdRow(b.no,r.i,r.k)).join('')||'<p class="md-id" style="padding:8px 2px">Tidak ada yang cocok.</p>'}</div></div>`;
  const inp=document.getElementById('md-q');
  inp.oninput=()=>{MOD.q=inp.value;const pos=inp.selectionStart;mdKotoba(el,b);const n=document.getElementById('md-q');n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}};
  document.getElementById('md-all').onclick=()=>{const h=mdGet();if(!h[b.no])h[b.no]={};b.kotoba.forEach((_,i)=>h[b.no][i]=1);mdSet(h);renderView();};
  document.getElementById('md-clear').onclick=()=>{const h=mdGet();delete h[b.no];mdSet(h);renderView();};
  document.getElementById('md-rows').onclick=e=>{
    const r=e.target.closest('.md-row');if(!r||e.target.closest('.spk'))return;
    const i=+r.dataset.i;mdTog(b.no,i);r.classList.toggle('on');
    r.querySelector('.md-chk').innerHTML=r.classList.contains('on')?ic('check'):'';
    const c=document.getElementById('md-cnt');if(c)c.textContent=`${rows.length} / ${b.kotoba.length} ditampilkan · hafal ${mdCnt(b.no)}`;
  };
}
function mdKanji(el,b){
  el.innerHTML=b.kanji.length?
    `<div class="md-panel">${b.kanji.map(k=>`<div class="md-kj"><div class="k">${esc(k.k)}</div><div style="flex:1;min-width:0"><div class="r">${esc(k.r||'—')}</div><div class="md-id">${esc(k.m||'')}</div></div><span class="spk" data-say="${esc(mdSay(k.r||k.k))}">${ic('vol')}</span></div>`).join('')}</div>`
    :'<div class="md-panel md-id">Bab ini tidak punya daftar kanji.</div>';
}
function mdBunpou(el,b){
  el.innerHTML=b.bunpou.map((p,i)=>`<div class="md-pat">
    <h4>${i+1}. ${esc(p.t)}</h4>
    ${p.exp?`<p class="md-id" style="margin:4px 0 0;line-height:1.6">${esc(p.exp)}</p>`:''}
    ${p.pola.length?`<div class="md-pola">${esc(p.pola.join('\n'))}</div>`:''}
    ${p.ex.map(e=>`<div class="md-ex"><div class="jp">${esc(e.jp)} <span class="spk" data-say="${esc(mdSay(e.jp))}">${ic('vol')}</span></div><div class="id">${esc(e.id)}</div></div>`).join('')}
  </div>`).join('')||'<div class="md-panel md-id">—</div>';
}
function mdKaiwa(el,b){
  el.innerHTML=b.kaiwa.map((dw,i)=>`<div class="md-panel">
    ${dw.t?`<h4 style="margin:0 0 4px;line-height:1.5">${esc(dw.t)}</h4>`:''}
    ${dw.lines.map(l=>`<div class="md-bub ${l.s==='B'?'r':''}"><span class="who">${esc(l.s)}</span><div class="say spk" data-say="${esc(mdSay(l.x))}">${esc(l.x)}</div></div>`).join('')}</div>`).join('')||'<div class="md-panel md-id">—</div>';
}
let CKS={au:null,i:-1,bab:0,fb:false,sb:false};
function mdChoukai(el,b){
  const ck=b.ck;
  if(!ck||!ck.a||!ck.a.length){el.innerHTML='<div class="md-panel md-id">Choukai bab ini belum ada audionya.</div>';return;}
  const tag='bab-'+String(b.no).padStart(2,'0')+'.jpg';
  let A=CKS.au;
  if(CKS.bab!==b.no){if(A)A.pause();A=new Audio();A.preload='none';CKS.au=A;CKS.bab=b.no;CKS.i=-1;}
  const isOn=i=>CKS.i===i&&!A.paused;
  const rows=ck.a.map((x,i)=>`<div class="ck-row ${isOn(i)?'on':''}" data-i="${i}">
    <button class="ck-play" data-i="${i}" title="Putar / pause">${ic(isOn(i)?'pause':'play')}</button>
    <div class="ck-mid"><div class="ck-lab">Audio ${esc(x.l)}${x.tr?`<span class="ck-tr">trek ${esc(x.tr)}</span>`:''}</div>
    <div class="ck-file">${esc(x.n)}</div></div>
    <div class="ck-bar"><i></i></div></div>`).join('');
  el.innerHTML=`<div class="md-panel"><h3 style="margin:0 0 6px">${ic('vol')} ちょうかい ・ Choukai — Latihan Dengar</h3>
    <p class="rsub" style="margin:0 0 4px">Ini soal listening dari modul (yang di PDF ada QR-nya). Putar audionya, kerjakan soalnya, jawaban lu kesimpan otomatis di browser ini.</p>
    <p class="md-id" style="margin:0">🎧 Audio main dari folder <b>sound/</b> di repo — begitu pernah diputar, bisa diputar ulang walau offline. Kalau filenya belum ada, buka folder Drive bab ini lewat link di bawah.</p>
    <div class="ck-list">${rows}</div>
    ${ck.d?`<p class="md-id" style="margin:10px 0 0"><a href="${esc(ck.d)}" target="_blank" rel="noopener" style="font-weight:700">↗ Buka folder Google Drive bab ini</a> (cadangan, sumber asli QR di modul)</p>`:''}</div>
    <div class="ck-img"><a href="./gambar/${tag}" target="_blank" rel="noopener"><img loading="lazy" alt="Soal choukai bab ${b.no}" src="./gambar/${tag}"></a>
    <p class="md-id" style="margin:6px 0 0">Ketuk gambar buat perbesar — itu soal asli dari modul.</p></div>
    <div class="md-panel"><h3 style="margin:0 0 8px">${ic('pencil')} Lembar Jawaban</h3>
      <div class="ck-form">${ck.f.map((lab,i)=>`<label class="ck-f"><span>${esc(lab)}</span><input data-k="ck${b.no}_${i}" value="${esc(localStorage.getItem('ck'+b.no+'_'+i)||'')}" placeholder="Jawaban lu..."></label>`).join('')}</div>
      <button class="btn sm" id="ck-clear" style="margin-top:10px">${ic('re')} Hapus jawaban bab ini</button></div>
    <details class="md-panel"><summary>${ic('book')} Teks soal (dari modul)</summary><div class="ck-t">${esc(ck.t)}</div></details>`;
  el.querySelectorAll('.ck-row').forEach(r=>{
    r.querySelector('.ck-play').onclick=()=>{
      const i=+r.dataset.i;
      if(CKS.i===i&&!A.paused){A.pause();return;}
      if(CKS.i!==i){CKS.i=i;CKS.fb=false;CKS.sb=false;A.src=encodeURI('./'+ck.a[i].p);}
      const pr=A.play();if(pr)pr.catch(()=>{});
    };
  });
  const paint=()=>{
    el.querySelectorAll('.ck-row').forEach(r=>{
      const i=+r.dataset.i,on=CKS.i===i&&!A.paused;
      r.classList.toggle('on',on);
      r.querySelector('.ck-play').innerHTML=ic(on?'pause':'play');
    });
  };
  A.onplay=paint;A.onpause=paint;A.onended=paint;
  A.onerror=()=>{
    if(CKS.i>=0){
      const t=ck.a[CKS.i];
      if(!CKS.sb){CKS.sb=true;A.src=CK_CLOUD+encodeURI(t.p);const pr=A.play();if(pr)pr.catch(()=>{});return;}
      if(!CKS.fb&&t&&t.d){CKS.fb=true;A.src='https://drive.usercontent.google.com/download?id='+t.d;const pr=A.play();if(pr)pr.catch(()=>{});return;}
      toast('Audio gagal diputar — cek koneksi internet lu, atau buka folder Drive bab ini');
      if(ck.d&&!el.querySelector('#ck-drv')){
        const p=document.createElement('p');p.id='ck-drv';p.className='md-id';p.style.margin='10px 0 0';
        p.innerHTML=`⚠️ Audio nggak bisa diputar. <a href="${esc(ck.d)}" target="_blank" rel="noopener" style="font-weight:700">Buka folder Drive bab ${b.no} ↗</a>`;
        el.querySelector('.ck-list').after(p);
      }
    }
    paint();
  };
  A.ontimeupdate=()=>{
    if(CKS.i<0)return;
    const bar=el.querySelector(`.ck-row[data-i="${CKS.i}"] .ck-bar i`);
    if(bar&&A.duration)bar.style.width=Math.round(A.currentTime/A.duration*100)+'%';
  };
  el.querySelectorAll('.ck-f input').forEach(inp=>inp.oninput=()=>localStorage.setItem(inp.dataset.k,inp.value));
  const cl=document.getElementById('ck-clear');
  if(cl)cl.onclick=()=>{for(let i=0;i<ck.f.length;i++)localStorage.removeItem('ck'+b.no+'_'+i);mdChoukai(el,b);};
  el.querySelectorAll('.ck-img img').forEach(im=>im.addEventListener('error',()=>{
    if(!im.dataset.ckc){im.dataset.ckc='1';im.src=CK_CLOUD+'gambar/'+tag;return;}
    im.closest('.ck-img').innerHTML='<div class="md-panel md-id">🖼️ Gambar soalnya belum ter-upload. Buka <b>Panel Upload</b> (tap logo べ 5x) buat upload dari HP — teks soal & lembar jawaban di bawah tetap jalan.</div>';
  }));
}
function mdQuizBuild(b){
  const pool=shuffle(b.kotoba.slice()).slice(0,10),ids=b.kotoba.map(k=>k.id);
  MOD.quiz={i:0,score:0,pick:null,done:false,qs:pool.map(k=>{
    let wrong=shuffle(b.kotoba.filter(x=>x.id&&x.id!==k.id)).slice(0,4).map(x=>x.id);
    wrong=[...new Set(wrong)].filter(x=>x!==k.id).slice(0,3);
    let gi=0;while(wrong.length<3&&gi<ids.length){if(ids[gi]!==k.id&&!wrong.includes(ids[gi]))wrong.push(ids[gi]);gi++;}
    const opts=shuffle([k.id].concat(wrong));return{jp:k.jp,a:opts.indexOf(k.id),opts};
  })};
  MOD.qb=MOD.bab;
}
function mdLatihan(el,b){
  const soal=b.soal&&b.soal.length?`<details class="md-panel"><summary>${ic('book')} Soal listening & membaca dari modul (teks)</summary><div class="md-soal" style="margin-top:8px">${b.soal.map(s=>`<div>${esc(s)}</div>`).join('')}</div><p class="md-id" style="margin:8px 0 0">Audio & gambar soal listening-nya ada di tab <b>Choukai</b>.</p></details>`:'';
  let quizHTML;
  if(!MOD.quiz||MOD.qb!==MOD.bab)mdQuizBuild(b);
  const qz=MOD.quiz;
  if(qz.done){
    quizHTML=`<div class="md-panel" style="text-align:center">
      <div class="md-score">${qz.score} / ${qz.qs.length} benar</div>
      <p class="md-id" style="margin:0 0 12px">${qz.score===qz.qs.length?'Sempurna! Sugoi!':'Ganbatte! Ulangi lagi biar makin hapal.'}</p>
      <button class="btn sm red" id="md-retry">Ulangi kuis</button></div>`;
  }else{
    const q=qz.qs[qz.i];
    quizHTML=`<div class="md-panel md-q">
      <div class="md-cnt" style="text-align:center;display:block;margin-bottom:2px">Soal ${qz.i+1} dari ${qz.qs.length} · benar ${qz.score}</div>
      <div class="q">${esc(q.jp)} <span class="spk" data-say="${esc(mdSay(q.jp))}">${ic('vol')}</span></div>
      <div class="md-opts">${q.opts.map((o,oi)=>`<button class="md-opt ${qz.pick!=null?(oi===q.a?'good':(oi===qz.pick?'bad':'')):''}" data-oi="${oi}" ${qz.pick!=null?'disabled':''}>${esc(o)}</button>`).join('')}</div>
      <div style="text-align:center;margin-top:12px">${qz.pick!=null?`<button class="btn sm red" id="md-next">${qz.i+1>=qz.qs.length?'Lihat hasil':'Lanjut'} →</button>`:''}</div></div>`;
  }
  el.innerHTML=quizHTML+soal;
  el.querySelectorAll('.md-opt').forEach(bt=>bt.onclick=()=>{
    if(qz.pick!=null)return;qz.pick=+bt.dataset.oi;if(qz.pick===qz.qs[qz.i].a)qz.score++;mdLatihan(el,b);
  });
  const nx=document.getElementById('md-next');
  if(nx)nx.onclick=()=>{if(qz.i+1>=qz.qs.length){qz.done=true;}else{qz.i++;qz.pick=null;}mdLatihan(el,b);};
  const rt=document.getElementById('md-retry');
  if(rt)rt.onclick=()=>{MOD.quiz=null;mdLatihan(el,b);};
}

/* =================== NAVIGASI =================== */
const VIEWS={
  home:{jp:'ホーム',label:'Beranda',render:renderHome},
  kana:{jp:'かな',label:'Kana',render:renderKana},
  tulis:{jp:'かく',label:'Tulis',render:renderTulis},
  modul:{jp:'きょうざい',label:'Modul',render:renderModul},
  musik:{jp:'おんがく',label:'Musik',render:renderMusik},
  kotoba:{jp:'ことば',label:'Kotoba',render:renderKotoba},
  bunpou:{jp:'ぶんぽう',label:'Bunpou',render:renderBunpou},
  kaiwa:{jp:'かいわ',label:'Kaiwa',render:renderKaiwa},
  kyousou:{jp:'きょうそう',label:'Kompetisi',render:renderKyousou}
};
let cur='home';
const navEl=document.getElementById('nav'),mainEl=document.getElementById('main');
function buildNav(){
  navEl.innerHTML=Object.entries(VIEWS).map(([k,v])=>
    `<button class="ntab" data-nav="${k}"><span class="nk">${v.jp}</span><span class="nl">${v.label}</span></button>`).join('');
}
navEl.addEventListener('click',e=>{const b=e.target.closest('.ntab');if(b)go(b.dataset.nav);});
function go(v){cur=v;renderView();window.scrollTo({top:0,behavior:'smooth'});try{navFocus();}catch(e){}try{saibTutorCheck();}catch(e){}}
function renderView(){
  document.querySelectorAll('.ntab').forEach(b=>b.classList.toggle('active',b.dataset.nav===cur));
  try{navFabSync();}catch(e){}
  mainEl.innerHTML='';
  const w=document.createElement('div');w.className='view-anim';mainEl.appendChild(w);
  VIEWS[cur].render(w);
  muMini();
}
document.addEventListener('click',e=>{
  const s=e.target.closest('.spk');
  if(s){speak(s.dataset.say,s.dataset.rate?+s.dataset.rate:0.85);return;}
  const g=e.target.closest('[data-go]');
  if(g)go(g.dataset.go);
});
function vhead(kj,title,jp,desc){
  return `<div class="vhead"><div class="watermark">${kj}</div>
    <div class="big"><h1>${title}</h1><span class="vj">${jp}</span></div><p>${desc}</p></div>`;
}
function updateHeader(){
  const li=levelInfo(store.xp);
  document.getElementById('pill-xp').innerHTML=
    `${ic('zap')}<b>Lv ${li.lvl}</b><div class="xpbar"><i style="width:${Math.round(li.prog*100)}%"></i></div><span>${store.xp} XP</span>`;
  document.getElementById('pill-streak').innerHTML=
    `${ic('flame')}<b>${store.streak}</b><span class="plab">hari streak</span>`;
}

/* ---- Rapikan teks yang kepanjangan (kuis & flashcard) ---- */
function fitShrink(e,maxH,min){
  let fs=parseFloat(getComputedStyle(e).fontSize)||16,n=0;
  while(n++<22&&fs>min&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>maxH)){fs*=.9;e.style.fontSize=fs+'px';}
}
function fitQuiz(root){
  root.querySelectorAll('.qbig .kq,.qbig .tq,.qbig .pq,.qbig .rq').forEach(e=>fitShrink(e,170,15));
  root.querySelectorAll('.qopt').forEach(e=>fitShrink(e,92,10.5));
}
function fitFlash(root){
  root.querySelectorAll('.fface').forEach(f=>{
    const els=[...f.querySelectorAll('*')].filter(e=>!e.closest('.seal,.fhint,button,svg')&&e.children.length===0||e.matches('.fimg'));
    let n=0;
    while(n++<14&&f.scrollHeight>f.clientHeight+2){
      let any=false;
      els.forEach(e=>{const fs=parseFloat(getComputedStyle(e).fontSize);if(fs>13){e.style.fontSize=(fs*.9)+'px';any=true;}});
      if(!any)break;
    }
  });
}

/* =================== ENGIN: QUIZ =================== */
function stamp(wrap,text){
  const s=document.createElement('div');
  s.className='stamp'+(text==='せいかい'?'':' ng');
  s.textContent=text;wrap.appendChild(s);
}
function runQuiz(box,cfg){
  const qs=cfg.questions;let qi=0,score=0;
  function draw(){
    if(qi>=qs.length)return finish();
    const q=qs[qi];
    box.innerHTML=`
      <div class="quiz-top"><span>Soal ${qi+1} / ${qs.length}</span><span>${ic('ok')} ${score} benar</span></div>
      <div class="qprog"><i style="width:${qi/qs.length*100}%"></i></div>
      <div class="qbig">${q.q}<div class="stampwrap"></div></div>
      ${q.sub?`<div class="qsub-c">${q.sub}</div>`:''}
      <div class="qopts">${q.opts.map((o,i)=>`<button class="qopt ${q.mnc?'mnc':''}" data-i="${i}">${o}</button>`).join('')}</div>
      <div class="qfb"></div>`;
    fitQuiz(box);
    const btns=[...box.querySelectorAll('.qopt')];
    btns.forEach(b=>b.onclick=()=>{
      btns.forEach(x=>x.disabled=true);
      const i=+b.dataset.i,good=i===q.a;
      btns[q.a].classList.add('correct');
      if(good){score++;stamp(box.querySelector('.stampwrap'),'せいかい');}
      else{
        b.classList.add('wrong');
        stamp(box.querySelector('.stampwrap'),'ざんねん');
        if(q.note)box.querySelector('.qfb').innerHTML=`<div class="qnote">${q.note}</div>`;
      }
      setTimeout(()=>{qi++;draw();},good?800:1700);
    });
  }
  function finish(){
    const pct=score/qs.length;
    const msg=pct===1?'パーフェクト! — Sempurna!':pct>=0.8?'すごい! — Luar biasa!':pct>=0.6?'いいね — Bagus, terus tingkatkan.':pct>=0.4?'だいじょうぶ — Oke, ulangi bagian yang keliru.':'がんばって — Jangan menyerah, coba lagi!';
    const xp=score*(cfg.xpEach||10);
    if(xp>0)addXP(xp);
    box.innerHTML=`
      <div class="qdone">
        <div class="rb">${score} / ${qs.length}</div>
        <p class="qdmsg">${msg}</p>
        ${xp>0?`<div class="qdxp">${ic('zap')} +${xp} XP</div>`:''}
        <div class="fc-btns">
          <button class="btn red" id="qagain">${ic('re')} Ulangi</button>
          <button class="btn" id="qback">Kembali</button>
        </div>
      </div>`;
    box.querySelector('#qagain').onclick=()=>runQuiz(box,{...cfg,questions:cfg.regenerate?cfg.regenerate():cfg.questions});
    box.querySelector('#qback').onclick=()=>renderView();
    toast(xp>0?`+${xp} XP · quiz selesai`:'Quiz selesai');
  }
  draw();
}

/* =================== ENGIN: FLASHCARD =================== */
/* ===== PENGATURAN KUIS & FLASHCARD: jumlah & arah =====
   Pilihan user disimpan per akun (sv/ls pakai namespace akun). */
const QZ_NOPT=[['all','Semua'],['10','10'],['20','20'],['30','30'],['50','50']];
function qzPick(list,n){n=+n||0;const s=shuffle(list.slice());return n>0&&n<s.length?s.slice(0,n):s;}

function runFlashcards(box,cfg){
  const queue=shuffle(cfg.cards.slice());
  const total=cfg.cards.length;let done=0;
  function draw(){
    if(!queue.length){
      addXP(5);toast('+5 XP · deck selesai! おめでとう');
      box.innerHTML=`
        <div class="fcdone">
          <div class="rb">ぜんぶクリア!</div>
          <p>Kamu menghafal semua ${total} kartu di deck ini. Lanjut deck lain, atau langsung quiz?</p>
          <div class="fc-btns">
            <button class="btn" id="fcagain">${ic('re')} Ulangi deck</button>
            <button class="btn" id="fcback">${ic('arrow')} Kembali</button>
          </div>
        </div>`;
      box.querySelector('#fcagain').onclick=()=>runFlashcards(box,cfg);
      box.querySelector('#fcback').onclick=()=>renderView();
      return;
    }
    const c=queue[0];
    box.innerHTML=`
      <div class="fc-top"><span>${ic('ok')} ${done}/${total} hafal</span><span>${queue.length} kartu tersisa</span></div>
      <div class="pbar"><i style="width:${done/total*100}%"></i></div>
      <div class="fcard"><div class="fcard-inner">
        <div class="fface ffront">${c.front}<div class="seal">${cfg.seal}</div><span class="fhint">klik kartu untuk membuka</span></div>
        <div class="fface fback">${c.back}</div>
      </div></div>
      <div class="fc-btns">
        <button class="btn" id="fno">${ic('re')} Belum hafal</button>
        <button class="btn blue" id="fok">${ic('check')} Hafal</button>
      </div>`;
    fitFlash(box);
    const card=box.querySelector('.fcard');
    card.onclick=e=>{if(e.target.closest('.spk'))return;card.classList.toggle('flipped');};
    box.querySelector('#fok').onclick=()=>{if(cfg.onKnown)cfg.onKnown(c);done++;queue.shift();draw();};
    box.querySelector('#fno').onclick=()=>{queue.shift();queue.push(c);draw();};
  }
  draw();
}

/* =================== VIEW: BERANDA =================== */
function renderHome(w){
  const h=new Date().getHours();
  const g=h<10?["おはようございます","Selamat pagi"]:h<17?["こんにちは","Selamat siang"]:["こんばんは","Selamat malam"];
  const hk=kanaProgress('hiragana'),kk=kanaProgress('katakana');
  const li=levelInfo(store.xp);
  const words=todayWords(3);
  const ktotal=hk.t+kk.t,know=hk.n+kk.n;
  const kotobaPct=Math.round(store.kwords.size/KOTOBA.length*100);
  w.innerHTML=`
  <div class="hero">
    <div class="hgreet">
      <div class="hg-jp">${g[0]}</div>
      <h2>Selamat datang kembali di ichimangosen<br><span class="nm">${esc(store.name)}</span><button class="mini-edit" id="editname" title="Ganti nama">${ic('pencil')}</button></h2>
      <p class="hg-sub">一日一歩 — satu langkah kecil setiap hari. Itu cara paling cepat menguasai bahasa Jepang.</p>
      <div class="hg-cta">
        <button class="btn red" data-go="kana">${ic('book')} Mulai Belajar Kana</button>
        <button class="btn" data-go="tulis">${ic('pencil')} Latihan Menulis</button>
        <button class="btn" data-go="kyousou">${ic('swords')} Tantangan 60 Detik</button>
      </div>
    </div>
    <div class="hinomaru" id="hinomaru" title="Klik aku!"><span>きょうもがんばろう</span></div>
  </div>
  <div class="statstrip">
    <div class="stat"><span>Level</span><b>${li.lvl}</b><div class="sub" title="${li.romaji}">${li.name}</div></div>
    <div class="stat"><span>XP</span><b>${store.xp}</b><div class="sub">${li.need} XP ke Lv ${li.lvl+1}</div></div>
    <div class="stat"><span>Streak</span><b>${store.streak}<small> hari</small></b><div class="sub">jangan putus!</div></div>
    <div class="stat"><span>Kana Dikuasai</span><b>${know}<small>/${ktotal}</small></b><div class="sub">${Math.round(know/ktotal*100)}%</div></div>
    <div class="stat"><span>Kotoba</span><b>${store.kwords.size}<small> kata</small></b><div class="sub">dari ${KOTOBA.length}</div></div>
  </div>
  <div class="panel today">
    <h3>${ic('vol')} Kotoba Hari Ini <span class="vj">きょうの ことば</span></h3>
    <div class="tw">${words.map(x=>`
      <div class="tw-item">
        <div class="tw-jp">${esc(x.kana)}<button class="iconbtn spk" data-say="${esc(x.kana)}" title="Dengar">${ic('vol')}</button></div>
        <div class="tw-id">${x.id}</div>
      </div>`).join('')}
    </div>
  </div>
  <div class="hgrid">
    <div class="panel">
      <h3>${ic('book')} Rencana 7 Hari <span class="vj">なのかプラン</span></h3>
      <p class="psub">Roadmap pemula: dari nol sampai siap masuk materi N5. Klik untuk mencentang.</p>
      <div id="planlist">${PLAN.map((p,i)=>`
        <div class="planrow ${store.plan[i]?'done':''}" data-i="${i}">
          <div class="cbx">${store.plan[i]?ic('check'):''}</div>
          <div><b class="pt">${p.t}</b><span class="pd">${p.d}</span></div>
        </div>`).join('')}
      </div>
    </div>
    <div class="panel">
      <h3>${ic('target')} Progres Kamu</h3>
      <div class="pgroup"><div class="prow"><span>Hiragana</span><b>${hk.p}%</b></div><div class="pbar"><i style="width:${hk.p}%"></i></div></div>
      <div class="pgroup"><div class="prow"><span>Katakana</span><b>${kk.p}%</b></div><div class="pbar"><i style="width:${kk.p}%"></i></div></div>
      <div class="pgroup"><div class="prow"><span>Kotoba N5-N4</span><b>${kotobaPct}%</b></div><div class="pbar"><i class="g" style="width:${kotobaPct}%"></i></div></div>
      <div class="pg-cta">
        <button class="btn sm" data-go="kokoro">${ic('heart')} Kokorogame</button>
        <button class="btn sm" data-go="kotoba">${ic('arrow')} Belajar Kotoba</button>
        <button class="btn sm" data-go="bunpou">${ic('book')} Papan Materi</button>
      </div>
    </div>
  </div>`;
  w.querySelector('#hinomaru').onclick=e=>{
    speak('きょうもがんばりましょう');
    const el=e.currentTarget;el.classList.remove('wob');void el.offsetWidth;el.classList.add('wob');
  };
  w.querySelector('#editname').onclick=e=>{
    const h2=e.currentTarget.closest('h2');
    const span=h2.querySelector('.nm');
    const inp=document.createElement('input');
    inp.className='namein';inp.maxLength=16;inp.value=store.name;
    span.replaceWith(inp);e.currentTarget.style.display='none';
    inp.focus();inp.select();
    const done=()=>{const v=inp.value.trim();if(v){store.name=v;sv('name',store.name);}renderView();};
    inp.onblur=done;
    inp.onkeydown=ev=>{if(ev.key==='Enter')inp.blur();};
  };
  w.querySelector('#planlist').onclick=e=>{
    const r=e.target.closest('.planrow');if(!r)return;
    const i=+r.dataset.i;store.plan[i]=!store.plan[i];sv('plan',store.plan);
    r.classList.toggle('done',store.plan[i]);
    r.querySelector('.cbx').innerHTML=store.plan[i]?ic('check'):'';
    if(store.plan[i]&&store.plan.every(Boolean)){addXP(10);toast('+10 XP · rencana 7 hari selesai semua! すばらしい!');}
  };
}

/* =================== VIEW: KANA =================== */
const KS={sub:'tabel',sc:'hiragana',gr:'seion',sel:null};
const KFC=Object.assign({sc:'hiragana',gr:'seion',n:'all',dir:'k2r'},ls('qz_kfc',{}));
const KQZ=Object.assign({src:'hiragana',scope:'seion',dir:'k2r',n:10},ls('qz_kqz',{}));
function renderKana(w){
  w.innerHTML=vhead('かな','Kana','かな','Hiragana & katakana — abjad pertama bahasa Jepang. Lengkap dari seion, dakuon, handakuon, sampai yoon. Klik karakter untuk dengar dan tandai hafal.')+`
  <div class="subtabs" id="ksub">
    <button data-s="tabel" class="${KS.sub==='tabel'?'active':''}">Tabel Kana</button>
    <button data-s="kartu" class="${KS.sub==='kartu'?'active':''}">Flashcard</button>
    <button data-s="quiz" class="${KS.sub==='quiz'?'active':''}">Quiz</button>
  </div>
  <div id="kbody"></div>`;
  w.querySelector('#ksub').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    KS.sub=b.dataset.s;renderView();
  };
  renderKanaBody(w.querySelector('#kbody'));
}
function renderKanaBody(b){
  if(KS.sub==='tabel'){
    b.innerHTML=`
    <div class="toolbar">
      <div class="scswitch">
        <button data-sc="hiragana" class="${KS.sc==='hiragana'?'active':''}"><span>あ</span><span class="small">HIRAGANA</span></button>
        <button data-sc="katakana" class="${KS.sc==='katakana'?'active':''}"><span>ア</span><span class="small">KATAKANA</span></button>
      </div>
      <div class="chips">${['seion','dakuon','youon'].map(g=>`<button class="chip ${KS.gr===g?'active':''}" data-gr="${g}">${GROUP_INFO[g].label}</button>`).join('')}</div>
    </div>
    <div class="group-desc">${GROUP_INFO[KS.gr].desc}</div>
    <div class="kana-layout">
      <div id="kgridzone"></div>
      <aside class="detail" id="kdetail"></aside>
    </div>`;
    b.querySelector('.scswitch').onclick=e=>{const x=e.target.closest('button');if(!x)return;KS.sc=x.dataset.sc;KS.sel=null;renderView();};
    b.querySelector('.chips').onclick=e=>{const x=e.target.closest('.chip');if(!x)return;KS.gr=x.dataset.gr;KS.sel=null;renderView();};
    renderKGrid(b.querySelector('#kgridzone'));
    renderKDetail(b.querySelector('#kdetail'));
  }
  else if(KS.sub==='kartu'){
    const cards=kanaSet(KFC.sc,KFC.gr);
    const picked=qzPick(cards,KFC.n);
    b.innerHTML=`
    <div class="toolbar">
      <span class="tlab">Abjad</span>
      <div class="chips">${[['hiragana','Hiragana'],['katakana','Katakana'],['mix','Campuran']].map(([v,l])=>`<button class="chip ${KFC.sc===v?'active':''}" data-sc="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Grup</span>
      <div class="chips">${[['all','Semua'],['seion','Seion'],['dakuon','Dakuon・Handakuon'],['youon','Yoon']].map(([v,l])=>`<button class="chip ${KFC.gr===v?'active':''}" data-gr="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Jumlah kartu</span>
      <div class="chips">${QZ_NOPT.map(([v,l])=>`<button class="chip ${String(KFC.n)===String(v)?'active':''}" data-n="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Arah</span>
      <div class="chips">${[['k2r','Kana → Romaji'],['r2k','Romaji → Kana']].map(([v,l])=>`<button class="chip ${KFC.dir===v?'active':''}" data-fd="${v}">${l}</button>`).join('')}</div>
    </div>
    <div id="fzone" class="panel" style="text-align:center">
      <h3>${ic('book')} Deck Siap: ${picked.length} Kartu <span style="font-weight:400;font-size:13px">· dari ${cards.length} tersedia</span></h3>
      <p class="psub">Klik kartu untuk membuka. Yang belum hafal akan muncul lagi di belakang sampai lo hafal semua.</p>
      ${picked.length?`<button class="btn red" id="fstart">${ic('play')} Mulai Flashcard</button>`:'<p class="muted">Gak ada kartu untuk filter ini.</p>'}
    </div>`;
    b.querySelector('.toolbar').onclick=e=>{const x=e.target.closest('.chip');if(!x)return;let ch=false;
      if(x.dataset.sc){KFC.sc=x.dataset.sc;ch=true}
      if(x.dataset.gr){KFC.gr=x.dataset.gr;ch=true}
      if(x.dataset.n){KFC.n=x.dataset.n;ch=true}
      if(x.dataset.fd){KFC.dir=x.dataset.fd;ch=true}
      if(ch){sv('qz_kfc',{n:KFC.n,dir:KFC.dir});renderView();}};
    b.querySelector('#fstart').onclick=()=>{
      const picked=qzPick(kanaSet(KFC.sc,KFC.gr),KFC.n);
      const cs=picked.map(k=>KFC.dir==='r2k'?{
        front:`<div class="fbig" style="font-size:28px">${esc(k.r)}</div>`,
        back:`<div class="fbig">${k.c}</div><button class="btn sm spk" data-say="${k.c}" data-rate="0.6">${ic('vol')} Dengar</button>`,
        sc:k.sc,c:k.c
      }:{
        front:`<div class="fbig">${k.c}</div>`,
        back:`<div class="fb-r">${k.r}</div><button class="btn sm spk" data-say="${k.c}" data-rate="0.6">${ic('vol')} Dengar</button>`,
        sc:k.sc,c:k.c
      });
      runFlashcards(b.querySelector('#fzone'),{
        cards:cs,seal:'かな',
        onKnown:c=>{store.known.add(c.sc+':'+c.c);sv('known',[...store.known]);}
      });
    };
  }
  else{
    b.innerHTML=`
    <div class="toolbar">
      <span class="tlab">Sumber</span>
      <div class="chips">${[['hiragana','Hiragana'],['katakana','Katakana'],['mix','Campuran']].map(([v,l])=>`<button class="chip ${KQZ.src===v?'active':''}" data-src="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Cakupan</span>
      <div class="chips">${[['seion','Seion saja'],['all','Semua grup']].map(([v,l])=>`<button class="chip ${KQZ.scope===v?'active':''}" data-scope="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Arah</span>
      <div class="chips">${[['k2r','Kana → Romaji'],['r2k','Romaji → Kana']].map(([v,l])=>`<button class="chip ${KQZ.dir===v?'active':''}" data-dir="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Jumlah soal</span>
      <div class="chips">${QZ_NOPT.map(([v,l])=>`<button class="chip ${String(KQZ.n)===String(v)?'active':''}" data-n="${v}">${l}</button>`).join('')}</div>
    </div>
    <div id="qzone"></div>`;
    b.querySelector('.toolbar').onclick=e=>{
      const x=e.target.closest('.chip');if(!x)return;
      if(x.dataset.src)KQZ.src=x.dataset.src;
      if(x.dataset.scope)KQZ.scope=x.dataset.scope;
      if(x.dataset.dir)KQZ.dir=x.dataset.dir;
      if(x.dataset.n){KQZ.n=x.dataset.n==='all'?'all':+x.dataset.n;sv('qz_kqz',{n:KQZ.n});}
      renderView();
    };
    const zone=b.querySelector('#qzone');
    zone.innerHTML=`<div class="panel qsetup">
      <h3>${ic('target')} ${KQZ.n==='all'?'Semua':KQZ.n} Soal Acak</h3>
      <p class="psub">Pilih jawaban yang benar, ada stempel せいかい buat jawaban tepat. Semakin sering latihan, makin cepat baca kana.</p>
      <button class="btn red" id="qstart">${ic('play')} Mulai Quiz</button>
    </div>`;
    zone.querySelector('#qstart').onclick=()=>runQuiz(zone,{questions:buildKanaQuiz(KQZ.n==='all'?999:+KQZ.n),regenerate:()=>buildKanaQuiz(KQZ.n==='all'?999:+KQZ.n),xpEach:10});
  }
}
function renderKGrid(zone){
  const cellHTML=k=>{
    const known=store.known.has(KS.sc+':'+k.c);
    const sel=KS.sel&&KS.sel.c===k.c;
    return `<button class="kcell ${known?'known':''} ${sel?'sel':''}" data-c="${k.c}" data-r="${k.r}"><span class="c">${k.c}</span><span class="r">${k.r}</span></button>`;
  };
  let html='';
  if(KS.gr==='seion'){
    html='<div class="kana-grid">'+SEION_ORDER.map(r=>r?cellHTML(KANA[KS.sc].seion.find(x=>x.r===r)):'<div class="kcell empty"></div>').join('')+'</div>';
  }else{
    const parts=KS.gr==='dakuon'
      ?[['dakuon','Dakuon (゛)'],['handakuon','Handakuon (゜)']]
      :[['youon','Yoon (ゃゅょ)']];
    parts.forEach(([g,label])=>{
      html+=`<div class="gsub">${label}</div><div class="kana-grid ${g==='youon'?'g3':''}">`+KANA[KS.sc][g].map(cellHTML).join('')+'</div>';
    });
  }
  zone.innerHTML=html;
  zone.onclick=e=>{
    const c=e.target.closest('.kcell');
    if(!c||c.classList.contains('empty'))return;
    KS.sel={c:c.dataset.c,r:c.dataset.r};
    renderKGrid(zone);renderKDetail(document.getElementById('kdetail'));
    speak(c.dataset.c,0.6);
  };
}
function renderKDetail(d){
  if(!KS.sel){
    d.innerHTML=`<div class="dempty"><span class="mn">かな</span><p>Klik karakter mana pun di tabel untuk melihat contoh kata, mendengar cara bacanya, dan menandainya hafal.</p></div>`;
    return;
  }
  const k=KS.sel,known=store.known.has(KS.sc+':'+k.c);
  const ex=findExample(k.c);
  let exHTML;
  if(ex===null){
    exHTML=`<p class="muted">– belum ada contoh kata umum. Dengarkan cara bacanya di atas.</p>`;
  }else{
    exHTML=`<div class="exjp">${esc(ex.kana)}</div><div class="exr">${ex.r} — ${ex.id}</div>
      <button class="btn sm spk" data-say="${esc(ex.kana)}">${ic('vol')} Dengar contoh</button>`;
  }
  d.innerHTML=`
    <div class="dc">${k.c}</div>
    <div class="dr"><b>${k.r}</b><span>${KS.sc==='hiragana'?'Hiragana':'Katakana'} · ${GROUP_INFO[KS.gr].label}</span></div>
    <div style="text-align:center"><button class="btn sm spk" data-say="${k.c}" data-rate="0.6">${ic('vol')} Dengar</button></div>
    <div class="dex">${exHTML}</div>
    <button class="btn ${known?'blue':''} wfull" id="kmark">${known?ic('check')+' Sudah hafal — klik untuk hapus':ic('ok')+' Tandai hafal'}</button>`;
  d.querySelector('#kmark').onclick=()=>{
    const key=KS.sc+':'+k.c;
    if(store.known.has(key)){store.known.delete(key);}
    else{store.known.add(key);addXP(2);toast('+2 XP · '+k.c+' ('+k.r+') ditandai hafal');}
    sv('known',[...store.known]);
    renderView();
  };
}
function buildKanaQuiz(n){n=+n||10;
  const pool=kanaSet(KQZ.src,KQZ.scope==='seion'?'seion':'all');
  const use=KQZ.dir==='r2k'?uniqR(pool):pool;
  return shuffle(use.slice()).slice(0,n).map(k=>{
    const ans=KQZ.dir==='k2r'?k.r:k.c;
    const ds=shuffle(use.filter(x=>x.r!==k.r)).slice(0,3).map(x=>KQZ.dir==='k2r'?x.r:x.c);
    const opts=shuffle([ans,...ds]);
    return{
      q:KQZ.dir==='k2r'?`<span class="kq">${k.c}</span>`:`<span class="rq">${k.r}</span>`,
      sub:KQZ.dir==='k2r'?'Apa bacaan romaji-nya?':'Karakter mana yang bunyinya begini?',
      opts,a:opts.indexOf(ans),mnc:KQZ.dir==='r2k'
    };
  });
}

/* =================== VIEW: TULIS (latihan menulis kana) =================== */
const tlEl=id=>document.getElementById(id);
Object.assign(ICONS,{
  undo:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
  redo:'<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>',
  eraser:'<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'
});
const TL_DEF={sc:'hiragana',gr:'seion',i:0,mode:'trace',grid:'cross',gop:30,size:9,color:'#252B47',font:'sans',smooth:50,press:true,auto:true,tool:'pen'};
const TL=Object.assign({},TL_DEF,ls('tulis',{}));
const TL_FONT={sans:"'Noto Sans JP','Hiragino Sans','Yu Gothic',sans-serif",serif:"'Noto Serif JP','Hiragino Mincho ProN','Yu Mincho',serif",kyo:"'Klee One','UD Digi Kyokasho NK-R','Yu Kyokasho','Hiragino Maru Gothic ProN',sans-serif"};
const TL_COL=['#252B47','#D8465C','#2F55B8','#1F9D6B','#8B4FD8','#E58A1F'];
const TL_GR=[['seion','Seion'],['dakuon','Dakuon'],['handakuon','Handakuon'],['youon','Yoon']];
const TL_S={strokes:[],redo:[],cur:null,showKey:false,ro:null,S:0,dpr:1,cnt:ls('tulisCnt',{}),day:ls('tulisDay',{d:'',n:0})};
function tlSave(){const o={};Object.keys(TL_DEF).forEach(k=>o[k]=TL[k]);sv('tulis',o);}
function tlList(){return KANA[TL.sc][TL.gr]||KANA[TL.sc].seion;}
function tlToday(){return TL_S.day.d===todayStr()?TL_S.day.n:0;}
function tlInk(){let n=0;for(const s of TL_S.strokes){if(s.clr)n=0;else if(!s.e)n++;}return n>0;}
function tlCtx(id){const c=tlEl(id),x=c.getContext('2d');x.setTransform(TL_S.dpr,0,0,TL_S.dpr,0,0);return x;}
function tlSize(){
  const wr=tlEl('tl-cw');if(!wr)return;
  const S=Math.round(wr.clientWidth);if(S<20)return;
  const dpr=Math.min(window.devicePixelRatio||1,3);
  if(TL_S.S===S&&TL_S.dpr===dpr)return;
  TL_S.S=S;TL_S.dpr=dpr;
  ['tl-g','tl-c'].forEach(id=>{const c=tlEl(id);c.width=c.height=Math.round(S*dpr);});
  tlGuide();tlReplay();
}
function tlGuide(){
  const S=TL_S.S;if(!S||!tlEl('tl-g'))return;
  const x=tlCtx('tl-g');x.clearRect(0,0,S,S);
  x.save();x.strokeStyle='rgba(37,43,71,.24)';x.lineWidth=1.2;x.setLineDash([6,6]);x.beginPath();
  const g=TL.grid;
  if(g==='cross'||g==='diag'){x.moveTo(S/2,0);x.lineTo(S/2,S);x.moveTo(0,S/2);x.lineTo(S,S/2);}
  if(g==='diag'){x.moveTo(0,0);x.lineTo(S,S);x.moveTo(S,0);x.lineTo(0,S);}
  if(g==='box'){[1/3,2/3].forEach(t=>{x.moveTo(S*t,0);x.lineTo(S*t,S);x.moveTo(0,S*t);x.lineTo(S,S*t);});}
  x.stroke();x.restore();
  const k=tlList()[TL.i];
  const show=TL.mode==='trace'||(TL.mode==='recall'&&TL_S.showKey);
  if(show&&k){
    const fam=TL_FONT[TL.font]||TL_FONT.sans;let fs=S*.74;
    x.font=`500 ${fs}px ${fam}`;
    const w=x.measureText(k.c).width;
    if(w>S*.86){fs*=S*.86/w;x.font=`500 ${fs}px ${fam}`;}
    x.textAlign='center';x.textBaseline='middle';
    x.fillStyle=TL.mode==='recall'?'rgba(216,70,92,.4)':`rgba(37,43,71,${TL.gop/100})`;
    x.fillText(k.c,S/2,S*.52);
  }
}
function tlSeg(x,s,i,S){
  const p=s.p,a=p[Math.max(0,i-1)],b=p[i];
  x.save();x.lineCap='round';x.lineJoin='round';
  x.globalCompositeOperation=s.e?'destination-out':'source-over';
  x.strokeStyle=s.c;
  const f=s.pr?(.35+.9*((a.q+b.q)/2))/.8:1;
  x.lineWidth=Math.max(1,s.w*S*f);
  x.beginPath();x.moveTo(a.x*S,a.y*S);x.lineTo(b.x*S+.01,b.y*S);x.stroke();x.restore();
}
function tlReplay(){
  const S=TL_S.S;if(!S||!tlEl('tl-c'))return;
  const x=tlCtx('tl-c');x.clearRect(0,0,S,S);
  for(const s of TL_S.strokes){
    if(s.clr){x.clearRect(0,0,S,S);continue;}
    for(let i=0;i<s.p.length;i++)tlSeg(x,s,i,S);
  }
}
function tlBtns(){
  if(!tlEl('tl-un'))return;
  tlEl('tl-un').disabled=!TL_S.strokes.length;
  tlEl('tl-re').disabled=!TL_S.redo.length;
  tlEl('tl-pen').classList.toggle('on',TL.tool==='pen');
  tlEl('tl-er').classList.toggle('on',TL.tool==='eraser');
  tlEl('tl-cw').dataset.tool=TL.tool;
}
function tlUndo(){if(!TL_S.strokes.length)return;TL_S.redo.push(TL_S.strokes.pop());tlReplay();tlBtns();}
function tlRedo(){if(!TL_S.redo.length)return;TL_S.strokes.push(TL_S.redo.pop());tlReplay();tlBtns();}
function tlClear(){if(!tlInk())return;TL_S.strokes.push({clr:1});TL_S.redo=[];tlReplay();tlBtns();}
function tlTool(t){TL.tool=t;tlSave();tlBtns();}
function tlHead(){
  const list=tlList(),k=list[TL.i];if(!k||!tlEl('tl-target'))return;
  const free=TL.mode==='free';
  tlEl('tl-target').innerHTML=free?'<span class="tl-ch free">自由</span>':(TL.mode==='recall'&&!TL_S.showKey)?'<span class="tl-q">?</span>':`<span class="tl-ch">${k.c}</span>`;
  tlEl('tl-rom').textContent=free?'Kanvas bebas':TL.mode==='recall'?'Tulis: '+k.r:k.r;
  tlEl('tl-cnt').textContent=(free?'':'Sudah ditulis '+(TL_S.cnt[k.c]||0)+'× · ')+'Hari ini '+tlToday()+' huruf';
  tlEl('tl-pos').textContent=(TL.i+1)+' / '+list.length;
  tlEl('tl-spk').dataset.say=k.c;
  const kb=tlEl('tl-key');kb.innerHTML=`${ic('eye')} ${TL_S.showKey?'Sembunyikan jawaban':'Lihat jawaban'}`;
}
function tlPick(){
  const el=tlEl('tl-pick');if(!el)return;
  el.innerHTML=tlList().map((k,i)=>`<button class="kcell ${i===TL.i?'sel':''} ${(TL_S.cnt[k.c]||0)>=3?'known':''}" data-i="${i}"><span class="c">${k.c}</span><span class="r">${k.r}</span></button>`).join('');
}
function tlGo(i){
  const n=tlList().length;TL.i=((i%n)+n)%n;
  TL_S.strokes=[];TL_S.redo=[];TL_S.cur=null;TL_S.showKey=false;
  tlSave();tlHead();tlGuide();tlReplay();tlBtns();tlPick();
}
function tlDone(){
  if(!tlInk()){toast('Tulis hurufnya dulu ya');return;}
  const k=tlList()[TL.i];
  if(TL.mode!=='free'){TL_S.cnt[k.c]=(TL_S.cnt[k.c]||0)+1;sv('tulisCnt',TL_S.cnt);}
  const t=todayStr();if(TL_S.day.d!==t)TL_S.day={d:t,n:0};TL_S.day.n++;sv('tulisDay',TL_S.day);
  addXP(2);toast(TL.mode==='free'?'+2 XP · tulisanmu tersimpan di progres':'+2 XP · '+k.c+' ditulis');
  if(TL.auto&&TL.mode!=='free')tlGo(TL.i+1);
  else{TL_S.strokes=[];TL_S.redo=[];TL_S.showKey=false;tlHead();tlGuide();tlReplay();tlBtns();tlPick();}
}
function tlSavePNG(){
  const c=tlEl('tl-c'),o=document.createElement('canvas');o.width=c.width;o.height=c.height;
  const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);
  x.drawImage(tlEl('tl-g'),0,0);x.drawImage(c,0,0);
  const name='tulis-'+(TL.mode==='free'?'bebas':tlList()[TL.i].r)+'.png';
  o.toBlob(b=>{if(!b){toast('Gagal menyimpan gambar');return;}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Gambar disimpan');});
}
function tlBindCanvas(){
  const cv=tlEl('tl-c');
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,q:(e.pointerType==='pen'&&e.pressure>0)?e.pressure:.5};};
  cv.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(_){}
    const er=TL.tool==='eraser';
    const s={e:er,c:TL.color,w:(er?TL.size*2.6:TL.size)/480,pr:TL.press&&e.pointerType==='pen',p:[pos(e)]};
    TL_S.cur=s;TL_S.strokes.push(s);TL_S.redo=[];
    tlSeg(tlCtx('tl-c'),s,0,TL_S.S);tlBtns();
  });
  cv.addEventListener('pointermove',e=>{
    const s=TL_S.cur;if(!s)return;e.preventDefault();
    const evs=(e.getCoalescedEvents&&e.getCoalescedEvents())||[];
    const list=evs.length?evs:[e],x=tlCtx('tl-c'),k=1-TL.smooth/100*.75;
    for(const ev of list){
      const r=pos(ev),l=s.p[s.p.length-1];
      const n={x:l.x+(r.x-l.x)*k,y:l.y+(r.y-l.y)*k,q:r.q};
      if(Math.hypot(n.x-l.x,n.y-l.y)<.002)continue;
      s.p.push(n);tlSeg(x,s,s.p.length-1,TL_S.S);
    }
  });
  const up=e=>{
    const s=TL_S.cur;if(!s)return;TL_S.cur=null;
    const r=pos(e),l=s.p[s.p.length-1];
    if(Math.hypot(r.x-l.x,r.y-l.y)>.002){s.p.push(r);tlSeg(tlCtx('tl-c'),s,s.p.length-1,TL_S.S);}
    tlBtns();
  };
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',()=>{TL_S.cur=null;});
  cv.addEventListener('contextmenu',e=>e.preventDefault());
}
function renderTulis(w){
  if(TL_S.ro){TL_S.ro.disconnect();TL_S.ro=null;}
  TL_S.strokes=[];TL_S.redo=[];TL_S.cur=null;TL_S.showKey=false;TL_S.S=0;
  if(TL.i<0||TL.i>=tlList().length)TL.i=0;
  const ch=(arr,key,cur)=>arr.map(([v,l])=>`<button class="chip ${cur===v?'active':''}" data-${key}="${v}">${l}</button>`).join('');
  w.innerHTML=vhead('書','Tulis','かく','Latihan menulis hiragana & katakana langsung di kanvas: jiplak huruf, tulis dari ingatan, atau corat-coret bebas. Bisa pakai jari, mouse, atau stylus.')+`
  <div class="toolbar" id="tl-top">
    <span class="tlab">Huruf</span><div class="chips">${ch([['hiragana','Hiragana'],['katakana','Katakana']],'sc',TL.sc)}</div>
    <span class="tlab">Bagian</span><div class="chips">${ch(TL_GR,'gr',TL.gr)}</div>
    <span class="tlab">Mode</span><div class="chips">${ch([['trace','Jiplak'],['recall','Dari ingatan'],['free','Bebas']],'mode',TL.mode)}</div>
  </div>
  <div class="tl-wrap ${TL.mode==='free'?'tl-free':''}">
    <div class="panel">
      <div class="tl-info">
        <div class="tl-target" id="tl-target"></div>
        <div class="tl-meta"><div class="tl-rom" id="tl-rom"></div><div class="tl-cnt" id="tl-cnt"></div></div>
        <div class="tl-nav">
          <button class="btn sm" id="tl-prev" title="Sebelumnya (←)">‹</button><span class="tl-pos" id="tl-pos"></span><button class="btn sm" id="tl-next" title="Berikutnya (→)">›</button>
          <button class="btn sm" id="tl-rnd">${ic('re')} Acak</button>
          <button class="btn sm spk" id="tl-spk" data-say="" title="Dengar">${ic('vol')}</button>
        </div>
      </div>
      <div class="tl-canvaswrap" id="tl-cw"><canvas id="tl-g"></canvas><canvas id="tl-c"></canvas></div>
      <div class="tl-tools">
        <button class="btn sm" id="tl-pen">${ic('pencil')} Pena</button>
        <button class="btn sm" id="tl-er">${ic('eraser')} Penghapus</button>
        <button class="btn sm" id="tl-un" title="Undo (Ctrl+Z)">${ic('undo')} Undo</button>
        <button class="btn sm" id="tl-re" title="Redo (Ctrl+Shift+Z)">${ic('redo')} Redo</button>
        <button class="btn sm" id="tl-clr">${ic('trash')} Bersihkan</button>
        <button class="btn sm" id="tl-save">${ic('download')} Simpan PNG</button>
      </div>
      <div class="tl-row"><label>UKURAN</label><input type="range" id="tl-size" min="2" max="40" value="${TL.size}"><b id="tl-sizev">${TL.size}</b></div>
      <div class="tl-row"><label>WARNA</label>${TL_COL.map(c=>`<button class="tl-sw ${TL.color.toLowerCase()===c.toLowerCase()?'on':''}" data-c="${c}" style="background:${c}" title="${c}"></button>`).join('')}<input type="color" id="tl-col" value="${TL.color}" title="Warna lain"></div>
      <div class="tl-actions">
        <button class="btn" id="tl-key" style="${TL.mode==='recall'?'':'display:none'}"></button>
        <button class="btn blue" id="tl-ok">${ic('check')} Sudah bisa · +2 XP</button>
      </div>
    </div>
    <div class="tl-side">
      <div class="panel tl-pickpanel"><h3>Pilih huruf</h3><div class="tl-pick" id="tl-pick"></div></div>
      <div class="panel" id="tl-set">
        <h3>Pengaturan</h3>
        <div class="tl-set"><label>Huruf panduan (transparansi) <b id="tl-gopv">${TL.gop}%</b></label><input type="range" id="tl-gop" min="5" max="70" value="${TL.gop}"></div>
        <div class="tl-set"><label>Garis bantu</label><div class="chips">${ch([['none','Tanpa'],['cross','Silang'],['diag','Diagonal'],['box','9 kotak']],'grid',TL.grid)}</div></div>
        <div class="tl-set"><label>Gaya huruf panduan</label><div class="chips">${ch([['sans','Gothic'],['serif','Mincho'],['kyo','Tulisan tangan']],'font',TL.font)}</div></div>
        <div class="tl-set"><label>Kehalusan garis <b id="tl-smv">${TL.smooth}%</b></label><input type="range" id="tl-sm" min="0" max="90" value="${TL.smooth}"></div>
        <label class="tl-chk"><input type="checkbox" id="tl-press" ${TL.press?'checked':''}> Sensitif tekanan (stylus)</label>
        <label class="tl-chk"><input type="checkbox" id="tl-auto" ${TL.auto?'checked':''}> Otomatis lanjut setelah “Sudah bisa”</label>
        <button class="btn sm" id="tl-reset">Reset pengaturan</button>
        <p class="tl-hint"><b>Pintasan:</b> P pena · E penghapus · Ctrl+Z undo · Ctrl+Shift+Z redo · ← → ganti huruf · Enter sudah bisa · Delete bersihkan · [ ] ukuran pena.<br>Tips: tulis dari atas ke bawah dan kiri ke kanan. Di mode “Dari ingatan”, coba tulis dulu baru intip jawabannya.</p>
      </div>
    </div>
  </div>`;
  tlBindCanvas();tlHead();tlPick();tlBtns();
  w.querySelector('#tl-top').onclick=e=>{
    const b=e.target.closest('.chip');if(!b)return;const d=b.dataset;
    if(d.sc){TL.sc=d.sc;TL.i=0;}if(d.gr){TL.gr=d.gr;TL.i=0;}if(d.mode)TL.mode=d.mode;
    tlSave();renderView();
  };
  tlEl('tl-prev').onclick=()=>tlGo(TL.i-1);tlEl('tl-next').onclick=()=>tlGo(TL.i+1);
  tlEl('tl-rnd').onclick=()=>{const n=tlList().length;let j=TL.i;if(n>1)while(j===TL.i)j=(Math.random()*n)|0;tlGo(j);};
  tlEl('tl-pick').onclick=e=>{const b=e.target.closest('.kcell');if(b)tlGo(+b.dataset.i);};
  tlEl('tl-pen').onclick=()=>tlTool('pen');tlEl('tl-er').onclick=()=>tlTool('eraser');
  tlEl('tl-un').onclick=tlUndo;tlEl('tl-re').onclick=tlRedo;tlEl('tl-clr').onclick=tlClear;tlEl('tl-save').onclick=tlSavePNG;
  tlEl('tl-ok').onclick=tlDone;
  tlEl('tl-key').onclick=()=>{TL_S.showKey=!TL_S.showKey;tlHead();tlGuide();};
  tlEl('tl-size').oninput=e=>{TL.size=+e.target.value;tlEl('tl-sizev').textContent=TL.size;tlSave();};
  w.querySelectorAll('.tl-sw').forEach(b=>b.onclick=()=>{
    TL.color=b.dataset.c;TL.tool='pen';tlEl('tl-col').value=TL.color;
    w.querySelectorAll('.tl-sw').forEach(x=>x.classList.toggle('on',x===b));tlSave();tlBtns();
  });
  tlEl('tl-col').oninput=e=>{TL.color=e.target.value;TL.tool='pen';w.querySelectorAll('.tl-sw').forEach(x=>x.classList.remove('on'));tlSave();tlBtns();};
  tlEl('tl-gop').oninput=e=>{TL.gop=+e.target.value;tlEl('tl-gopv').textContent=TL.gop+'%';tlSave();tlGuide();};
  tlEl('tl-sm').oninput=e=>{TL.smooth=+e.target.value;tlEl('tl-smv').textContent=TL.smooth+'%';tlSave();};
  tlEl('tl-press').onchange=e=>{TL.press=e.target.checked;tlSave();};
  tlEl('tl-auto').onchange=e=>{TL.auto=e.target.checked;tlSave();};
  tlEl('tl-set').addEventListener('click',e=>{
    const b=e.target.closest('.chip');if(!b)return;
    if(b.dataset.grid){TL.grid=b.dataset.grid;tlGuide();}
    if(b.dataset.font){TL.font=b.dataset.font;tlGuide();}
    b.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.toggle('active',x===b));tlSave();
  });
  tlEl('tl-reset').onclick=()=>{['grid','gop','size','color','font','smooth','press','auto','tool'].forEach(k=>TL[k]=TL_DEF[k]);tlSave();renderView();toast('Pengaturan menulis direset');};
  if(window.ResizeObserver){TL_S.ro=new ResizeObserver(()=>tlSize());TL_S.ro.observe(tlEl('tl-cw'));}
  tlSize();
  requestAnimationFrame(tlSize);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(tlEl('tl-g'))tlGuide();});
}
window.addEventListener('resize',()=>{if(typeof cur!=='undefined'&&cur==='tulis')tlSize();});
document.addEventListener('keydown',e=>{
  if(typeof cur==='undefined'||cur!=='tulis'||!tlEl('tl-c'))return;
  if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;
  const k=e.key.toLowerCase(),m=e.ctrlKey||e.metaKey;
  if(m&&k==='z'){e.preventDefault();e.shiftKey?tlRedo():tlUndo();}
  else if(m&&k==='y'){e.preventDefault();tlRedo();}
  else if(m||e.altKey)return;
  else if(k==='p')tlTool('pen');
  else if(k==='e')tlTool('eraser');
  else if(k==='arrowleft'){e.preventDefault();tlGo(TL.i-1);}
  else if(k==='arrowright'){e.preventDefault();tlGo(TL.i+1);}
  else if(k==='delete'||k==='backspace'){e.preventDefault();tlClear();}
  else if(k==='enter'){e.preventDefault();tlDone();}
  else if(k==='['||k===']'){TL.size=Math.min(40,Math.max(2,TL.size+(k===']'?2:-2)));tlEl('tl-size').value=TL.size;tlEl('tl-sizev').textContent=TL.size;tlSave();}
});

/* =================== VIEW: MUSIK (pemutar + lirik manual) =================== */
const muEl=id=>document.getElementById(id);
Object.assign(ICONS,{
  pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  next:'<path d="m5 4 10 8-10 8V4z"/><path d="M19 5v14"/>',
  prev:'<path d="m19 20-10-8 10-8v16z"/><path d="M5 19V5"/>',
  shuffle:'<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
  repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  volx:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>'
});
const MU_P=Object.assign({vol:.8,rate:1,rep:'off',shuf:false,fs:20,auto:true,muted:false},ls('music',{}));
const MU={a:new Audio(),songs:[],loaded:false,cur:null,lrc:{timed:false,lines:[]},edit:null,cover:undefined,q:'',url:'',li:-1,drag:false,db:null,mem:[],warned:false};
MU.a.preload='metadata';MU.a.volume=MU_P.vol;MU.a.muted=MU_P.muted;
function muSaveP(){sv('music',MU_P);}
function muFmt(s){if(!isFinite(s)||s<0)s=0;s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function muSong(id){return MU.songs.find(s=>s.id===id);}
/* ---- penyimpanan (IndexedDB, cadangan: memori) ---- */
function muOpen(){return new Promise(res=>{
  try{
    if(!window.indexedDB){res(false);return;}
    const r=indexedDB.open('ichiman-music',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});
    r.onsuccess=()=>{MU.db=r.result;res(true);};
    r.onerror=()=>res(false);
  }catch(e){res(false);}
});}
function muStore(m){return MU.db.transaction('songs',m).objectStore('songs');}
function muDbAll(){return new Promise(res=>{if(!MU.db)return res(MU.mem.slice());const r=muStore('readonly').getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>res([]);});}
function muDbPut(s){return new Promise(res=>{
  if(!MU.db){const i=MU.mem.findIndex(x=>x.id===s.id);if(i>=0)MU.mem[i]=s;else MU.mem.push(s);res(true);return;}
  try{const t=MU.db.transaction('songs','readwrite');t.objectStore('songs').put(s);t.oncomplete=()=>res(true);t.onerror=t.onabort=()=>{toast('Gagal menyimpan lagu (penyimpanan penuh?)');res(false);};}
  catch(e){toast('Gagal menyimpan lagu');res(false);}
});}
function muDbDel(id){return new Promise(res=>{
  if(!MU.db){MU.mem=MU.mem.filter(x=>x.id!==id);res(true);return;}
  const t=MU.db.transaction('songs','readwrite');t.objectStore('songs').delete(id);t.oncomplete=()=>res(true);t.onerror=()=>res(false);
});}
async function muLoad(){
  const ok=await muOpen();
  if(!ok&&!MU.warned){MU.warned=true;toast('Penyimpanan lagu tidak tersedia — lagu hanya sementara');}
  MU.songs=(await muDbAll()).sort((a,b)=>a.added-b.added);MU.loaded=true;
}
function muDur(blob){return new Promise(res=>{
  try{
    const u=URL.createObjectURL(blob),a=new Audio();a.preload='metadata';
    let done=false;const fin=v=>{if(done)return;done=true;try{URL.revokeObjectURL(u);}catch(e){}res(v);};
    a.onloadedmetadata=()=>fin(isFinite(a.duration)?a.duration:0);a.onerror=()=>fin(0);
    setTimeout(()=>fin(0),5000);a.src=u;
  }catch(e){res(0);}
});}
/* ---- lirik: teks biasa atau berpenanda waktu [mm:ss.xx] ---- */
function muParse(t){
  const out=[];let timed=false;
  for(const raw of String(t||'').split('\n')){
    const tags=[...raw.matchAll(/\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g)];
    const txt=raw.replace(/\[\d{1,2}:\d{2}(?:[.:]\d{1,3})?\]/g,'').trim();
    if(tags.length){timed=true;tags.forEach(m=>out.push({t:(+m[1])*60+(+m[2])+(m[3]?+('0.'+m[3]):0),s:txt}));}
    else if(/^\[(ti|ar|al|by|offset|length|au):/i.test(raw.trim())){}
    else out.push({t:null,s:raw.replace(/\s+$/,'')});
  }
  if(timed)return{timed:true,lines:out.filter(o=>o.t!==null).sort((a,b)=>a.t-b.t)};
  while(out.length&&!out[0].s.trim())out.shift();
  while(out.length&&!out[out.length-1].s.trim())out.pop();
  return{timed:false,lines:out};
}
/* ---- pemutaran ---- */
function muCoverHTML(s){return s&&s.cover?`<img src="${s.cover}" alt="" data-cvp="${esc(s.cover_path||'')}" onerror="if(this.dataset.cvp&&window.muFixCover)muFixCover(this,this.dataset.cvp);else{this.onerror=null;this.outerHTML=ic('music')}">`:ic('music');}
function muPlay(id){
  const s=muSong(id);if(!s)return;
  if(MU.url){try{URL.revokeObjectURL(MU.url);}catch(e){}MU.url='';}
  MU.cur=id;MU.lrc=muParse(s.lyrics);
  if(s.blob){MU.url=URL.createObjectURL(s.blob);MU.a.src=MU.url;}else MU.a.src=s.url;
  MU.a.playbackRate=MU_P.rate;
  const p=MU.a.play();if(p&&p.catch)p.catch(()=>toast('Lagu tidak bisa diputar. Cek file atau link audionya.'));
  muFillNow();muState();muMedia(s);muMini();
}
function muToggle(){
  if(MU.cur===null){if(MU.songs.length)muPlay(MU.songs[0].id);return;}
  if(MU.a.paused){const p=MU.a.play();if(p&&p.catch)p.catch(()=>{});}else MU.a.pause();
}
function muNext(auto){
  const L=MU.songs;if(!L.length)return;let i=L.findIndex(s=>s.id===MU.cur);
  if(MU_P.shuf&&L.length>1){let j=i;while(j===i)j=(Math.random()*L.length)|0;i=j;}
  else{i++;if(i>=L.length){if(auto&&MU_P.rep!=='all'){MU.a.pause();MU.a.currentTime=0;muState();return;}i=0;}}
  muPlay(L[i].id);
}
function muPrev(){
  const L=MU.songs;if(!L.length)return;
  if(MU.a.currentTime>3){MU.a.currentTime=0;return;}
  let i=L.findIndex(s=>s.id===MU.cur);i=i<=0?L.length-1:i-1;muPlay(L[i].id);
}
function muEnded(){if(MU_P.rep==='one'){MU.a.currentTime=0;const p=MU.a.play();if(p&&p.catch)p.catch(()=>{});}else muNext(true);}
function muMedia(s){
  try{
    if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;
    navigator.mediaSession.metadata=new MediaMetadata({title:s.title,artist:s.artist||'',artwork:s.cover?[{src:s.cover}]:[]});
    navigator.mediaSession.setActionHandler('play',()=>MU.a.play());
    navigator.mediaSession.setActionHandler('pause',()=>MU.a.pause());
    navigator.mediaSession.setActionHandler('previoustrack',muPrev);
    navigator.mediaSession.setActionHandler('nexttrack',()=>muNext(false));
  }catch(e){}
}
/* ---- sinkron tampilan ---- */
function muState(){
  const pl=!MU.a.paused&&MU.cur!==null;
  const b=muEl('mu-play');if(b)b.innerHTML=ic(pl?'pause':'play');
  const t=document.querySelector('.ntab[data-nav="musik"]');if(t)t.classList.toggle('playing',pl);
  muRenderList();muMini();
}
function muFillNow(){
  if(!muEl('mu-title'))return;
  const s=muSong(MU.cur);
  muEl('mu-title').textContent=s?s.title:'Belum ada lagu dipilih';
  muEl('mu-artist').textContent=s?(s.artist||'Artis tidak diisi'):'Pilih lagu dari daftar, atau tambah lagu baru';
  muEl('mu-cover').innerHTML=muCoverHTML(s);
  const L=muEl('mu-lyr');MU.li=-1;L.style.fontSize=MU_P.fs+'px';
  if(!s){L.innerHTML='<p class="mu-empty">Pilih lagu untuk menampilkan liriknya.</p>';return;}
  const lr=MU.lrc;
  if(!lr.lines.some(l=>l.s.trim()))L.innerHTML='<p class="mu-empty">Belum ada lirik untuk lagu ini.<br><button class="btn sm" id="mu-fill" style="margin-top:10px">Isi lirik</button></p>';
  else L.innerHTML=lr.lines.map((l,i)=>lr.timed?`<div class="mu-ln" data-i="${i}">${esc(l.s)||'♪'}</div>`:`<div class="mu-ln plain">${esc(l.s)||'&nbsp;'}</div>`).join('');
  L.scrollTop=0;muTick();
}
function muTick(){
  const a=MU.a,d=isFinite(a.duration)?a.duration:0,t=a.currentTime||0;
  if(muEl('mu-seek')&&!MU.drag)muEl('mu-seek').value=d?Math.round(t/d*1000):0;
  if(muEl('mu-cur'))muEl('mu-cur').textContent=muFmt(t);
  if(muEl('mu-dur'))muEl('mu-dur').textContent=muFmt(d);
  const bar=muEl('mu-mbar');if(bar)bar.style.width=(d?t/d*100:0)+'%';
  const L=muEl('mu-lyr'),lr=MU.lrc;if(!L||!lr)return;
  if(lr.timed){
    let i=-1;for(let k=0;k<lr.lines.length;k++){if(lr.lines[k].t<=t+.15)i=k;else break;}
    if(i!==MU.li){
      MU.li=i;const els=L.querySelectorAll('.mu-ln');
      els.forEach((e,k)=>e.classList.toggle('on',k===i));
      const e=els[i];if(e&&L.scrollTo)L.scrollTo({top:e.offsetTop-L.clientHeight/2+e.clientHeight/2,behavior:'smooth'});
    }
  }else if(MU_P.auto&&d&&!a.paused){L.scrollTop=(t/d)*(L.scrollHeight-L.clientHeight);}
}
function muRenderList(){
  const el=muEl('mu-list');if(!el)return;
  if(!MU.songs.length){el.innerHTML='<p class="mu-empty">Belum ada lagu. Tekan <b>Tambah lagu</b>, pilih file audio dari perangkatmu (mp3, m4a, wav, ogg) atau tempel link audio, lalu ketik liriknya sendiri.</p>';return;}
  const q=MU.q.trim().toLowerCase();
  const L=MU.songs.filter(s=>!q||(s.title+' '+(s.artist||'')).toLowerCase().includes(q));
  if(!L.length){el.innerHTML='<p class="mu-empty">Tidak ada lagu yang cocok.</p>';return;}
  el.innerHTML=L.map(s=>{
    const on=s.id===MU.cur,pl=on&&!MU.a.paused;
    const mine=!s.user_id||s.user_id===(ME&&ME.id);
    return `<div class="mu-item ${on?'on':''}" data-id="${s.id}">
      <button class="mu-pl" data-act="play" title="${pl?'Jeda':'Putar'}">${ic(pl?'pause':'play')}</button>
      <div class="mu-cv">${muCoverHTML(s)}</div>
      <div class="mu-im"><b>${esc(s.title)}</b><span>${esc(s.artist||'—')}</span>${mine?'':`<span class="mu-owner">oleh ${esc(s.owner||'pemain lain')}</span>`}</div>
      <span class="mu-d">${s.dur?muFmt(s.dur):''}</span>
      ${mine?`<button class="iconbtn" data-act="edit" title="Edit">${ic('pencil')}</button>
      <button class="iconbtn" data-act="del" title="Hapus">${ic('trash')}</button>`:''}
    </div>`;}).join('');
}
let muMiniHidden=false,muMiniSong=null;
function muMini(){
  const m=muEl('mu-mini');if(!m)return;
  const s=muSong(MU.cur),show=!!s&&cur!=='musik';
  document.body.classList.toggle('mu-on',show);
  if(!show){m.innerHTML='';return;}
  /* lagu ganti → popup mini muncul lagi walau sempat ditutup pakai ✕ */
  if(MU.cur!==muMiniSong){muMiniSong=MU.cur;muMiniHidden=false;}
  m.classList.toggle('mu-off',muMiniHidden);
  const pl=!MU.a.paused;
  m.innerHTML=`<div class="mu-mbar" id="mu-mbar"></div><div class="mu-mcv" data-go="musik">${muCoverHTML(s)}</div>
    <div class="mu-mt" data-go="musik"><b>${esc(s.title)}</b><span>${esc(s.artist||'Buka Musik untuk lihat lirik')}</span></div>
    <button class="iconbtn" id="mu-mprev" title="Sebelumnya">${ic('prev')}</button>
    <button class="iconbtn mu-mplay" id="mu-mplay" title="${pl?'Jeda':'Putar'}">${ic(pl?'pause':'play')}</button>
    <button class="iconbtn" id="mu-mnext" title="Berikutnya">${ic('next')}</button>
    <button class="mu-mx" id="mu-mx" title="Tutup popup musik" aria-label="Tutup popup musik">✕</button>`;
  muEl('mu-mprev').onclick=muPrev;muEl('mu-mplay').onclick=muToggle;muEl('mu-mnext').onclick=()=>muNext(false);
  muEl('mu-mx').onclick=()=>{muMiniHidden=true;muMini();toast('Popup musik ditutup — bakal muncul lagi pas lagu ganti');};
  muTick();
}
function muCoverFrom(file,cb){
  const fr=new FileReader();
  fr.onload=()=>{const im=new Image();
    im.onload=()=>{const M=360,sc=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');
      c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.85));};
    im.onerror=()=>toast('Gambar tidak bisa dibaca');im.src=fr.result;};
  fr.readAsDataURL(file);
}
/* ---- CRUD MUSIK---- */
function muEdit(id){MU.edit=id;MU.cover=undefined;if(cur==='musik')renderView();else go('musik');}
function muEditorHTML(){
  if(!MU.edit)return '';
  const s=MU.edit==='new'?{}:(muSong(MU.edit)||{});
  const cov=MU.cover!==undefined?MU.cover:(s.cover||'');
  return `<div class="panel mu-editor" id="mu-editor"><h3>${MU.edit==='new'?'Tambah lagu':'Edit lagu'}</h3>
    <label>Judul<input class="mu-inp" id="mu-f-title" value="${esc(s.title||'')}" placeholder="Judul lagu" autocomplete="off"></label>
    <label>Artis <small>(opsional)</small><input class="mu-inp" id="mu-f-artist" value="${esc(s.artist||'')}" placeholder="Nama artis" autocomplete="off"></label>
    <label>File audio <small>${s.blob?'— kosongkan kalau tidak diganti':'— mp3, m4a, wav, ogg dari perangkat'}</small><input class="mu-inp" type="file" id="mu-f-file" accept="audio/*"></label>
    <label>Atau link audio <small>(alamat langsung ke file audio)</small><input class="mu-inp" id="mu-f-url" value="${esc(s.url||'')}" placeholder="https://…" autocomplete="off"></label>
    <div class="mu-covrow"><div class="mu-cover sm" id="mu-f-cov">${cov?`<img src="${cov}" alt="">`:ic('music')}</div>
      <button class="btn sm" type="button" id="mu-f-covbtn">Pilih cover</button><button class="btn sm" type="button" id="mu-f-covclr">Hapus cover</button>
      <input type="file" id="mu-f-covfile" accept="image/*" style="display:none"></div>
    <label>Lirik <small>— ketik atau tempel sendiri. Mau jalan otomatis? Tulis penanda waktu di awal baris, mis. [00:12.50]</small>
      <textarea class="mu-inp" id="mu-f-lyr" rows="9" placeholder="Ketik liriknya di sini…">${esc(s.lyrics||'')}</textarea></label>
    <div class="mu-edact"><button class="btn sm" type="button" id="mu-f-ts" title="Sisipkan waktu lagu saat ini di awal baris">⏱ Sisipkan waktu</button>
      <button class="btn red" type="button" id="mu-f-save">Simpan</button><button class="btn" type="button" id="mu-f-cancel">Batal</button></div></div>`;
}
function muStamp(){
  const ta=muEl('mu-f-lyr');
  if(MU.edit==='new'){toast('Simpan lagunya dulu, lalu buka Edit untuk menyisipkan waktu');return;}
  if(MU.cur!==MU.edit){toast('Putar lagu ini dulu, lalu klik tombol saat barisnya dinyanyikan');return;}
  const t=MU.a.currentTime||0,mm=String(Math.floor(t/60)).padStart(2,'0'),ss=(t%60).toFixed(2).padStart(5,'0'),tag=`[${mm}:${ss}]`;
  const v=ta.value,pos=ta.selectionStart||0,st=v.lastIndexOf('\n',pos-1)+1;let en=v.indexOf('\n',st);if(en<0)en=v.length;
  const line=v.slice(st,en).replace(/^(\s*\[\d{1,2}:\d{2}(?:[.:]\d{1,3})?\])+\s*/,'');
  ta.value=v.slice(0,st)+tag+line+v.slice(en);
  const np=st+tag.length+line.length+1;ta.focus();
  if(np>ta.value.length)ta.value+='\n';
  ta.setSelectionRange(Math.min(np,ta.value.length),Math.min(np,ta.value.length));
}
async function muSave(){
  const title=muEl('mu-f-title').value.trim();
  if(!title){toast('Isi judul lagu dulu');muEl('mu-f-title').focus();return;}
  const old=MU.edit==='new'?null:muSong(MU.edit);
  const file=muEl('mu-f-file').files&&muEl('mu-f-file').files[0],url=muEl('mu-f-url').value.trim();
  if(!old&&!file&&!url){toast('Pilih file audio atau isi link audio');return;}
  if(file&&!/^audio\//.test(file.type||'audio/x')){toast('File harus berupa audio');return;}
  const s=old?{...old}:{id:'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),added:Date.now()};
  s.title=title;s.artist=muEl('mu-f-artist').value.trim();s.lyrics=muEl('mu-f-lyr').value;
  if(MU.cover!==undefined)s.cover=MU.cover;else s.cover=s.cover||'';
  let changedSrc=false;
  if(file){s.blob=file;s.url='';s.dur=await muDur(file);changedSrc=true;}
  else if(url&&url!==(old&&old.url)){s.url=url;s.blob=null;s.dur=0;changedSrc=true;}
  if(!(await muDbPut(s)))return;
  const i=MU.songs.findIndex(x=>x.id===s.id);if(i>=0)MU.songs[i]=s;else MU.songs.push(s);
  MU.edit=null;MU.cover=undefined;
  if(MU.cur===s.id){if(changedSrc)muPlay(s.id);else{MU.lrc=muParse(s.lyrics);}}
  toast(old?'Lagu diperbarui':'Lagu ditambahkan');
  renderView();
}
async function muRemove(id){
  const s=muSong(id);if(!s)return;
  if(!confirm('Hapus lagu “'+s.title+'” dari daftar?'))return;
  await muDbDel(id);MU.songs=MU.songs.filter(x=>x.id!==id);
  if(MU.cur===id){
    MU.a.pause();MU.a.removeAttribute('src');try{MU.a.load();}catch(e){}
    if(MU.url){try{URL.revokeObjectURL(MU.url);}catch(e){}MU.url='';}
    MU.cur=null;MU.lrc={timed:false,lines:[]};
  }
  if(MU.edit===id)MU.edit=null;
  toast('Lagu dihapus');renderView();muState();
}
/* ---- tampilan ---- */
function renderMusik(w){
  const head=vhead('音','Musik','おんがく','Putar lagu favoritmu sambil belajar. Tambah lagu sendiri, ketik liriknya manual, dan lirik bisa ikut berjalan kalau diberi penanda waktu.');
  if(!MU.loaded){
    w.innerHTML=head+'<div class="panel">Memuat daftar lagu…</div>';
    muLoad().then(()=>{if(cur==='musik')renderView();});return;
  }
  w.innerHTML=head+`<div class="mu-wrap">
    <div>
      <div class="panel mu-player">
        <div class="mu-top"><div class="mu-cover" id="mu-cover"></div>
          <div class="mu-meta"><div class="mu-title" id="mu-title"></div><div class="mu-artist" id="mu-artist"></div></div></div>
        <input type="range" id="mu-seek" min="0" max="1000" value="0" aria-label="Posisi lagu">
        <div class="mu-times"><span id="mu-cur">0:00</span><span id="mu-dur">0:00</span></div>
        <div class="mu-ctrl">
          <button class="iconbtn mu-b ${MU_P.shuf?'on':''}" id="mu-shuf" title="Acak">${ic('shuffle')}</button>
          <button class="iconbtn mu-b" id="mu-prev" title="Sebelumnya">${ic('prev')}</button>
          <button class="mu-playbtn" id="mu-play" title="Putar / jeda"></button>
          <button class="iconbtn mu-b" id="mu-next" title="Berikutnya">${ic('next')}</button>
          <button class="iconbtn mu-b ${MU_P.rep!=='off'?'on':''} ${MU_P.rep==='one'?'one':''}" id="mu-rep" title="Ulangi: ${MU_P.rep==='off'?'mati':MU_P.rep==='all'?'semua':'satu lagu'}">${ic('repeat')}<i class="mu-one">1</i></button>
        </div>
        <div class="mu-row"><button class="iconbtn" id="mu-mute" title="Bisukan">${ic(MU_P.muted?'volx':'vol')}</button>
          <input type="range" id="mu-vol" min="0" max="100" value="${Math.round(MU_P.vol*100)}" aria-label="Volume">
          <span class="tlab">Kecepatan</span><div class="chips">${[.75,1,1.25,1.5].map(r=>`<button class="chip ${MU_P.rate===r?'active':''}" data-rate="${r}">${r}×</button>`).join('')}</div></div>
      </div>
      <div class="panel mu-lyrpanel">
        <div class="mu-lyrhead"><h3>Lirik</h3>
          <div class="mu-fs"><button class="btn sm" id="mu-fsm" title="Perkecil">A−</button><button class="btn sm" id="mu-fsp" title="Perbesar">A+</button>
            <label class="tl-chk" style="margin:0"><input type="checkbox" id="mu-auto" ${MU_P.auto?'checked':''}> Gulir otomatis</label></div></div>
        <div class="mu-lyr" id="mu-lyr"></div>
      </div>
    </div>
    <div>
      ${muEditorHTML()}
      <div class="panel">
        <div class="mu-lhead"><h3>Daftar lagu <small>${MU.songs.length}</small></h3><button class="btn sm red" id="mu-add">${ic('plus')} Tambah lagu</button></div>
        <input class="mu-inp" id="mu-search" placeholder="Cari judul atau artis…" value="${esc(MU.q)}" autocomplete="off" style="margin:0 0 12px">
        <div id="mu-list"></div>
      </div>
    </div></div>`;
  muBind(w);muFillNow();muRenderList();muState();muTick();
}
function muBind(w){
  muEl('mu-play').onclick=muToggle;muEl('mu-next').onclick=()=>muNext(false);muEl('mu-prev').onclick=muPrev;
  const sk=muEl('mu-seek');
  sk.addEventListener('pointerdown',()=>{MU.drag=true;});
  sk.addEventListener('change',()=>{MU.drag=false;});
  sk.addEventListener('pointerup',()=>{MU.drag=false;});
  sk.oninput=()=>{const d=MU.a.duration;if(isFinite(d)&&d)MU.a.currentTime=sk.value/1000*d;muTick();};
  muEl('mu-shuf').onclick=e=>{MU_P.shuf=!MU_P.shuf;muSaveP();e.currentTarget.classList.toggle('on',MU_P.shuf);};
  muEl('mu-rep').onclick=e=>{
    MU_P.rep=MU_P.rep==='off'?'all':MU_P.rep==='all'?'one':'off';muSaveP();
    const b=e.currentTarget;b.classList.toggle('on',MU_P.rep!=='off');b.classList.toggle('one',MU_P.rep==='one');
    b.title='Ulangi: '+(MU_P.rep==='off'?'mati':MU_P.rep==='all'?'semua':'satu lagu');
  };
  muEl('mu-vol').oninput=e=>{MU_P.vol=e.target.value/100;MU.a.volume=MU_P.vol;if(MU_P.muted&&MU_P.vol>0){MU_P.muted=false;MU.a.muted=false;muEl('mu-mute').innerHTML=ic('vol');}muSaveP();};
  muEl('mu-mute').onclick=e=>{MU_P.muted=!MU_P.muted;MU.a.muted=MU_P.muted;e.currentTarget.innerHTML=ic(MU_P.muted?'volx':'vol');muSaveP();};
  w.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{
    MU_P.rate=+b.dataset.rate;MU.a.playbackRate=MU_P.rate;muSaveP();
    w.querySelectorAll('[data-rate]').forEach(x=>x.classList.toggle('active',x===b));
  });
  muEl('mu-fsm').onclick=()=>{MU_P.fs=Math.max(13,MU_P.fs-2);muSaveP();muEl('mu-lyr').style.fontSize=MU_P.fs+'px';};
  muEl('mu-fsp').onclick=()=>{MU_P.fs=Math.min(40,MU_P.fs+2);muSaveP();muEl('mu-lyr').style.fontSize=MU_P.fs+'px';};
  muEl('mu-auto').onchange=e=>{MU_P.auto=e.target.checked;muSaveP();};
  muEl('mu-lyr').onclick=e=>{
    if(e.target.closest('#mu-fill')){muEdit(MU.cur);return;}
    const ln=e.target.closest('.mu-ln');
    if(ln&&MU.lrc.timed&&ln.dataset.i!==undefined){const l=MU.lrc.lines[+ln.dataset.i];if(l){MU.a.currentTime=l.t;}}
  };
  muEl('mu-add').onclick=()=>{MU.edit='new';MU.cover=undefined;renderView();};
  muEl('mu-search').oninput=e=>{MU.q=e.target.value;muRenderList();};
  muEl('mu-list').onclick=e=>{
    const it=e.target.closest('.mu-item');if(!it)return;
    const id=it.dataset.id,b=e.target.closest('[data-act]'),act=b?b.dataset.act:'play';
    if(act==='edit')muEdit(id);else if(act==='del')muRemove(id);
    else if(id===MU.cur)muToggle();else muPlay(id);
  };
  if(muEl('mu-editor')){
    muEl('mu-f-save').onclick=muSave;
    muEl('mu-f-cancel').onclick=()=>{MU.edit=null;MU.cover=undefined;renderView();};
    muEl('mu-f-ts').onclick=muStamp;
    muEl('mu-f-covbtn').onclick=()=>muEl('mu-f-covfile').click();
    muEl('mu-f-covclr').onclick=()=>{MU.cover='';muEl('mu-f-cov').innerHTML=ic('music');};
    muEl('mu-f-covfile').onchange=e=>{
      const f=e.target.files[0];if(!f)return;
      if(!/^image\//.test(f.type)){toast('Pilih file gambar');return;}
      muCoverFrom(f,d=>{MU.cover=d;muEl('mu-f-cov').innerHTML=`<img src="${d}" alt="">`;});
    };
    muEl('mu-editor').scrollIntoView&&muEl('mu-editor').scrollIntoView({block:'nearest'});
  }
}
(function muInit(){
  const a=MU.a;
  a.addEventListener('timeupdate',muTick);
  a.addEventListener('loadedmetadata',muTick);
  a.addEventListener('durationchange',muTick);
  a.addEventListener('play',muState);
  a.addEventListener('pause',muState);
  a.addEventListener('ended',muEnded);
  a.addEventListener('error',()=>{if(MU.cur!==null)toast('Lagu tidak bisa diputar (format atau link bermasalah)');});
  const m=document.createElement('div');m.id='mu-mini';document.body.appendChild(m);
  document.addEventListener('keydown',e=>{
    if(typeof cur==='undefined'||cur!=='musik'||e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(e.target.tagName))return;
    if(e.key===' '){e.preventDefault();muToggle();}
    else if(e.key==='ArrowRight'){MU.a.currentTime=Math.min(MU.a.duration||1e9,MU.a.currentTime+5);}
    else if(e.key==='ArrowLeft'){MU.a.currentTime=Math.max(0,MU.a.currentTime-5);}
  });
})();

/* =================== VIEW: KOTOBA =================== */
const KL={sub:'belajar',cat:'Bab 1',lvl:'all'};
const KFC2=Object.assign({cat:'Semua',lvl:'all',n:'all',dir:'j2i'},ls('qz_kfc2',{}));
const KBQ=Object.assign({src:'n5',dir:'j2a',cat:'Semua',n:10},ls('qz_kbq',{}));
const KJQ=Object.assign({n:10,tipe:'mix'},ls('qz_kjq',{}));
function renderKotoba(w){
  [KL,KFC2,KBQ].forEach(o=>{if(o.cat!=='Semua'&&!CATS.includes(o.cat))o.cat='Semua';});
  w.innerHTML=vhead('ことば','Kotoba','ことば','Kosakata Minna no Nihongo Bab 1–50 — '+KOTOBA.length+' kata, disusun per bab seperti di buku: No · Kata · Kanji · Arti. Bab 1–25 = N5, Bab 26–50 = N4.')+`
  <div class="subtabs" id="klsub">
    <button data-s="belajar" class="${KL.sub==='belajar'?'active':''}">Kamus</button>
    <button data-s="kartu" class="${KL.sub==='kartu'?'active':''}">Flashcard</button>
    <button data-s="quiz" class="${KL.sub==='quiz'?'active':''}">Quiz</button>
    <button data-s="tambah" class="${KL.sub==='tambah'?'active':''}">＋ Tambah Kata</button>
  </div>
  <div id="kobody"></div>`;
  w.querySelector('#klsub').onclick=e=>{const b=e.target.closest('button');if(b){KL.sub=b.dataset.s;renderView();}};
  renderKotobaBody(w.querySelector('#kobody'));
}
function kotobaFilter(cat,lvl){
  return KOTOBA.filter(x=>(lvl==='all'||(lvl==='n5'?x.lvl===5:x.lvl===4))&&(cat==='Semua'||x.cat===cat));
}
function babTables(list){
  if(!list.length)return '<div class="kcount">Belum ada kata di filter ini — coba ganti level atau bab.</div>';
  const g=[];list.forEach(x=>{let t=g[g.length-1];if(!t||t.c!==x.cat){t={c:x.cat,l:x.lvl,a:[]};g.push(t);}t.a.push(x);});
  return g.map(t=>`<div class="babbox"><div class="babh"><b>${esc(t.c.toUpperCase())}</b><span class="tag">N${t.l}</span><span class="babn">${t.a.length} kata</span></div>
  <div class="mtw"><table class="mt"><thead><tr><th>NO</th><th>KATA</th><th>KANJI</th><th>ARTI</th><th></th></tr></thead><tbody>${t.a.map(x=>`<tr>
    <td class="mno">${x.no?x.no+'.':'–'}</td>
    <td class="mka">${wimgHTML(x)}<span class="kjp">${esc(x.kana)}</span></td>
    <td class="mkj">${esc(x.bab?(x.kj||x.kana):'')}</td>
    <td class="mid">${esc(x.id)}${x.custom?' <span class="tag">KUSTOM</span>':''}</td>
    <td class="mact"><button class="iconbtn spk" data-say="${esc(x.kana)}" title="Dengar">${ic('vol')}</button><button class="iconbtn kmarkbtn ${store.kwords.has(x.key)?'known':''}" data-k="${x.key}" title="Tandai hafal">${ic('check')}</button>${x.custom?`<button class="iconbtn cwdel" data-del="${x.key}" title="Hapus kata ini">✕</button>`:''}</td>
  </tr>`).join('')}</tbody></table></div></div>`).join('');
}
function renderKotobaBody(b){
  if(KL.sub==='belajar'){
    const list=kotobaFilter(KL.cat,KL.lvl);
    b.innerHTML=`
    <div class="toolbar">
      <span class="tlab">Level</span>
      <div class="chips">${[['all','Semua'],['n5','N5'],['n4','N4']].map(([v,l])=>`<button class="chip ${KL.lvl===v?'active':''}" data-lvl="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Kategori</span>
      <div class="chips babchips">${['Semua',...CATS].map(c=>`<button class="chip ${KL.cat===c?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    </div>
    <div class="kcount">${list.length} kata — tandai ${ic('check')} kalau udah hafal biar kehitung di progres.</div>
    <div class="klist" id="klist">${babTables(list)}</div>`;
    b.querySelector('.toolbar').onclick=e=>{
      const x=e.target.closest('.chip');if(!x)return;
      if(x.dataset.lvl)KL.lvl=x.dataset.lvl;
      if(x.dataset.cat)KL.cat=x.dataset.cat;
      renderView();
    };
    b.querySelector('#klist').onclick=e=>{
      const d=e.target.closest('.cwdel');if(d){askDelCustom(d.dataset.del);return;}
      const t=e.target.closest('.kmarkbtn');if(!t)return;
      const key=t.dataset.k;
      if(store.kwords.has(key)){store.kwords.delete(key);t.classList.remove('known');}
      else{store.kwords.add(key);t.classList.add('known');addXP(1);toast('+1 XP · kata baru ditandai hafal');}
      sv('kwords',[...store.kwords]);
    };
  }
  else if(KL.sub==='kartu'){
    const cards=kotobaFilter(KFC2.cat,KFC2.lvl);
    const picked=qzPick(cards,KFC2.n);
    b.innerHTML=`
    <div class="toolbar">
      <span class="tlab">Level</span>
      <div class="chips">${[['all','Semua'],['n5','N5'],['n4','N4']].map(([v,l])=>`<button class="chip ${KFC2.lvl===v?'active':''}" data-lvl="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Kategori</span>
      <div class="chips babchips">${['Semua',...CATS].map(c=>`<button class="chip ${KFC2.cat===c?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <span class="tlab">Jumlah kartu</span>
      <div class="chips">${QZ_NOPT.map(([v,l])=>`<button class="chip ${String(KFC2.n)===String(v)?'active':''}" data-n="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Arah</span>
      <div class="chips">${[['j2i','Kata → Arti'],['i2j','Arti → Kata'],['j2kj','Kata → Kanji']].map(([v,l])=>`<button class="chip ${KFC2.dir===v?'active':''}" data-fd="${v}">${l}</button>`).join('')}</div>
    </div>
    <div id="fzone" class="panel" style="text-align:center">
      <h3>${ic('book')} Deck Siap: ${picked.length} Kartu <span style="font-weight:400;font-size:13px">· dari ${cards.length} tersedia</span></h3>
      <p class="psub">Depan & belakang kartu ngikutin pilihan <b>Arah</b> di atas. Yang belum hafal muncul lagi di belakang sampai lo hafal semua.</p>
      ${picked.length?`<button class="btn red" id="fstart">${ic('play')} Mulai Flashcard</button>`:'<p class="muted">Tidak ada kata untuk kombinasi level & kategori ini. Coba ganti filter.</p>'}
    </div>`;
    b.querySelector('.toolbar').onclick=e=>{
      const x=e.target.closest('.chip');if(!x)return;let ch=false;
      if(x.dataset.lvl){KFC2.lvl=x.dataset.lvl;ch=true}
      if(x.dataset.cat){KFC2.cat=x.dataset.cat;ch=true}
      if(x.dataset.n){KFC2.n=x.dataset.n;ch=true}
      if(x.dataset.fd){KFC2.dir=x.dataset.fd;ch=true}
      if(ch){sv('qz_kfc2',{n:KFC2.n,dir:KFC2.dir});}
      renderView();
    };
    const fsb=b.querySelector('#fstart');
    if(fsb)fsb.onclick=()=>{
      const picked=qzPick(kotobaFilter(KFC2.cat,KFC2.lvl),KFC2.n);
      const cs=picked.map(x=>{
        if(KFC2.dir==='i2j')return{
          front:`<div class="fbig" style="font-size:20px;line-height:1.35">${esc(x.id)}</div>`,
          back:`${fimgHTML(x)}<div class="fb-r" style="font-size:22px">${esc(x.kana)}</div><button class="btn sm spk" data-say="${esc(x.kana)}">${ic('vol')} Dengar</button>`,key:x.key};
        if(KFC2.dir==='j2kj')return{
          front:`<div class="fbig">${esc(x.kana)}</div>`,
          back:`${fimgHTML(x)}<div class="fb-id" style="font-size:26px">${esc(x.kj||x.kana)}</div><button class="btn sm spk" data-say="${esc(x.kana)}">${ic('vol')} Dengar</button>`,key:x.key};
        return{
          front:`<div class="fbig">${esc(x.kana)}</div>`,
          back:`${fimgHTML(x)}<div class="fb-id">${x.id}</div><button class="btn sm spk" data-say="${esc(x.kana)}">${ic('vol')} Dengar</button>`,key:x.key};
      });
      runFlashcards(b.querySelector('#fzone'),{
        cards:cs,
        seal:'ことば',
        onKnown:c=>{store.kwords.add(c.key);sv('kwords',[...store.kwords]);}
      });
    };
  }
  else if(KL.sub==='tambah'){renderKotobaAdd(b);}
  else{
    b.innerHTML=`
    <div class="toolbar">
      <span class="tlab">Sumber</span>
      <div class="chips">${[['n5','Kotoba N5'],['n4','Kotoba N4'],['mix','Campuran']].map(([v,l])=>`<button class="chip ${KBQ.src===v?'active':''}" data-src="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Kategori</span>
      <div class="chips babchips">${['Semua',...CATS].map(c=>`<button class="chip ${KBQ.cat===c?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <span class="tlab">Arah</span>
      <div class="chips">${[['j2a','Jepang → Arti'],['a2j','Arti → Jepang']].map(([v,l])=>`<button class="chip ${KBQ.dir===v?'active':''}" data-dir="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Jumlah soal</span>
      <div class="chips">${QZ_NOPT.map(([v,l])=>`<button class="chip ${String(KBQ.n)===String(v)?'active':''}" data-n="${v}">${l}</button>`).join('')}</div>
    </div>
    <div id="qzone"></div>`;
    b.querySelector('.toolbar').onclick=e=>{
      const x=e.target.closest('.chip');if(!x)return;
      if(x.dataset.src)KBQ.src=x.dataset.src;
      if(x.dataset.cat)KBQ.cat=x.dataset.cat;
      if(x.dataset.dir)KBQ.dir=x.dataset.dir;
      if(x.dataset.n){KBQ.n=x.dataset.n==='all'?'all':+x.dataset.n;sv('qz_kbq',{n:KBQ.n});}
      renderView();
    };
    const zone=b.querySelector('#qzone');
    const avail=kotobaQuizPool().length;
    zone.innerHTML=`<div class="panel qsetup">
      <h3>${ic('target')} ${KBQ.n==='all'?avail:Math.min(+KBQ.n||10,avail)} Soal Acak</h3>
      <p class="psub">Tes kosakata: cocokkan kata Jepang dengan artinya (atau sebaliknya). ${avail} kata tersedia untuk pilihan ini.</p>
      ${avail?`<button class="btn red" id="qstart">${ic('play')} Mulai Quiz</button>`:'<p class="muted">Tidak ada kata untuk kombinasi sumber & kategori ini. Coba ganti filter.</p>'}
    </div>`;
    const qsb=zone.querySelector('#qstart');
    if(qsb)qsb.onclick=()=>runQuiz(zone,{questions:buildKotobaQuiz(KBQ.n==='all'?999:+KBQ.n),regenerate:()=>buildKotobaQuiz(KBQ.n==='all'?999:+KBQ.n),xpEach:10});
  }
}
function kotobaQuizPool(){
  const lvl=KBQ.src==='n5'?5:KBQ.src==='n4'?4:null;
  return KOTOBA.filter(x=>(!lvl||x.lvl===lvl)&&(KBQ.cat==='Semua'||x.cat===KBQ.cat));
}
function buildKotobaQuiz(n){n=+n||10;
  const pool=kotobaQuizPool();
  const lvl=KBQ.src==='n5'?5:KBQ.src==='n4'?4:null;
  const key=KBQ.dir==='j2a'?'id':'kana';
  /* pengecoh: ambil dari pool; kalau kategori terlalu kecil, ambil dari level yang sama / semua kata */
  const uniq=a=>new Set(a.map(y=>y[key])).size;
  let base=pool;
  if(uniq(base)<4)base=KOTOBA.filter(x=>!lvl||x.lvl===lvl);
  if(uniq(base)<4)base=KOTOBA;
  const pick=(ex)=>{const seen=new Set([ex]),out=[];
    for(const y of shuffle(base.slice())){if(!seen.has(y[key])){seen.add(y[key]);out.push(y[key]);if(out.length>=3)break;}}
    return out;};
  return shuffle(pool.slice()).slice(0,n).map(x=>{
    if(KBQ.dir==='j2a'){
      const opts=shuffle([x.id,...pick(x.id)]);
      return{q:`<span class="kq">${esc(x.kana)}</span>`,sub:'Apa artinya?',opts,a:opts.indexOf(x.id)};
    }
    const opts=shuffle([x.kana,...pick(x.kana)]);
    return{q:`<span class="tq">${esc(x.id)}</span>`,sub:'Mana kata Jepang yang tepat?',opts,a:opts.indexOf(x.kana),mnc:true};
  });
}

/* ---- Tambah / hapus kata buatan sendiri ---- */
const CW={photo:'',emo:'',editKey:null};
function saveCustomList(list){
  sv('custom',list);
  if((ls('custom',[])||[]).length!==list.length)toast('Penyimpanan browser penuh — hapus beberapa gambar foto.');
  applyCustomWords(list);
}
function askDelCustom(key){
  const w=CUSTOM_WORDS.find(x=>x.key===key);if(!w)return;
  showModal(`
    <h3 style="font-size:22px">Hapus kata ini?</h3>
    <p class="rsub"><b>${esc(w.kana)}</b> — ${esc(w.id)} akan dihapus dari kamus, flashcard, dan quiz.</p>
    <div class="mrow">
      <button class="btn red" id="cwok">Ya, hapus</button>
      <button class="btn" id="cwcl">Batal</button>
    </div>`);
  document.getElementById('cwok').onclick=()=>{
    const list=CUSTOM_WORDS.filter(x=>x.key!==key).map(({custom,...r})=>r);
    store.kwords.delete(key);sv('kwords',[...store.kwords]);
    if(CW.editKey===key){CW.editKey=null;CW.photo='';CW.emo='';}
    saveCustomList(list);closeModal();renderView();toast('Kata dihapus');
  };
  document.getElementById('cwcl').onclick=closeModal;
}
function resizeToDataUrl(file,cb){
  const fr=new FileReader();
  fr.onload=()=>{const im=new Image();
    im.onload=()=>{const M=128,sc=Math.min(1,M/Math.max(im.width,im.height));
      const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));
      const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
      cb(c.toDataURL('image/jpeg',0.72));};
    im.onerror=()=>toast('File gambar tidak bisa dibaca');
    im.src=fr.result;};
  fr.readAsDataURL(file);
}
function renderKotobaAdd(b){
  const editing=CW.editKey?CUSTOM_WORDS.find(x=>x.key===CW.editKey):null;
  const quick=['🐱','🍎','🍙','🚗','🏠','📚','👨','👩','🌸','🌧️','⭐','💼','🎵','🏃','😊','🔥','💧','🌳','🍜','📱','🎒','✈️','🕐','❤️'];
  b.innerHTML=`
  <div class="panel">
    <h3>${editing?'✎ Edit Kata':'＋ Tambah Kata Sendiri'}</h3>
    <p class="psub">Kata buatanmu langsung masuk ke Kamus, Flashcard, dan Quiz. Kalau levelnya N5, ikut juga jadi soal di Kompetisi. Tersimpan di akunmu.</p>
    <div class="cw-form">
      <label>Kata Jepang (kana)<input class="cw-inp" id="cw-kana" placeholder="contoh: ねこ" autocomplete="off"></label>
      <label>Arti (Indonesia)<input class="cw-inp" id="cw-id" placeholder="Kucing" autocomplete="off"></label>
      <div class="cw-two">
        <label>Level<select class="cw-inp" id="cw-lvl"><option value="5">N5</option><option value="4">N4</option></select></label>
        <label>Kategori<select class="cw-inp" id="cw-cat">${CATS.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}<option value="__new">＋ Kategori baru…</option></select></label>
      </div>
      <input class="cw-inp" id="cw-newcat" placeholder="Nama kategori baru" style="display:none" autocomplete="off">
      <div>
        <div class="tlab" style="margin-bottom:6px">Gambar <span class="muted" style="text-transform:none;letter-spacing:0;font-weight:600">(opsional, bantu menghafal)</span></div>
        <div class="cw-imgrow">
          <span id="cw-prev"></span>
          <input class="cw-inp" id="cw-emo" placeholder="ketik / tempel emoji" style="width:170px" autocomplete="off">
          <button class="btn sm" id="cw-up" type="button">Upload foto</button>
          <button class="btn sm" id="cw-clr" type="button">Hapus gambar</button>
          <input type="file" id="cw-file" accept="image/*" style="display:none">
        </div>
        <div class="cw-emo" id="cw-quick">${quick.map(e=>`<button type="button" data-e="${e}">${e}</button>`).join('')}</div>
      </div>
      <div class="mrow" style="justify-content:flex-start">
        <button class="btn red" id="cw-save" type="button">${editing?'Simpan Perubahan':'Simpan Kata'}</button>
        ${editing?'<button class="btn" id="cw-cancel" type="button">Batal edit</button>':''}
      </div>
    </div>
  </div>
  <div class="kcount" style="margin-top:22px">Kata buatanmu: ${CUSTOM_WORDS.length}</div>
  <div class="klist">${CUSTOM_WORDS.length?CUSTOM_WORDS.map(x=>`
    <div class="krow">
      ${wimgHTML(x)}
      <div class="kjp">${esc(x.kana)}</div>
      <div class="kid">${esc(x.id)}</div>
      <span class="tag">${esc(x.cat)}</span><span class="tag">N${x.lvl}</span>
      <div class="cw-act"><button class="btn sm" data-edit="${x.key}">Edit</button><button class="iconbtn cwdel" data-del="${x.key}" title="Hapus">✕</button></div>
    </div>`).join(''):'<p class="muted" style="padding:14px 4px">Belum ada. Isi form di atas untuk menambah kata pertamamu.</p>'}</div>`;
  const $=id=>b.querySelector('#'+id);
  const prev=()=>{const g=CW.photo||CW.emo;
    $('cw-prev').innerHTML=!g?'<span class="wimg empty">🖼️</span>':(CW.photo?`<img class="wimg" src="${CW.photo}" alt="">`:`<span class="wimg">${esc(g)}</span>`);};
  if(editing){
    $('cw-kana').value=editing.kana;$('cw-id').value=editing.id;
    $('cw-lvl').value=String(editing.lvl);$('cw-cat').value=editing.cat;
    if(editing.img&&editing.img.indexOf('data:image/')===0){CW.photo=editing.img;CW.emo='';}
    else{CW.photo='';CW.emo=editing.img||'';}
    $('cw-emo').value=CW.emo;
  }
  prev();
  $('cw-cat').onchange=()=>{$('cw-newcat').style.display=$('cw-cat').value==='__new'?'block':'none';};
  $('cw-emo').oninput=e=>{CW.emo=e.target.value.trim();if(CW.emo)CW.photo='';prev();};
  $('cw-quick').onclick=e=>{const t=e.target.closest('button');if(!t)return;CW.emo=t.dataset.e;CW.photo='';$('cw-emo').value=CW.emo;prev();};
  $('cw-up').onclick=()=>$('cw-file').click();
  $('cw-file').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
    if(!/^image\//.test(f.type)){toast('Pilih file gambar');return;}
    resizeToDataUrl(f,d=>{CW.photo=d;CW.emo='';$('cw-emo').value='';prev();});};
  $('cw-clr').onclick=()=>{CW.photo='';CW.emo='';$('cw-emo').value='';prev();};
  if($('cw-cancel'))$('cw-cancel').onclick=()=>{CW.editKey=null;CW.photo='';CW.emo='';renderView();};
  $('cw-save').onclick=()=>{
    const kana=$('cw-kana').value.trim(),idv=$('cw-id').value.trim();
    let r='';
    const lvl=+$('cw-lvl').value===4?4:5;
    let cat=$('cw-cat').value;if(cat==='__new')cat=$('cw-newcat').value.trim();
    if(!kana){toast('Isi kata Jepang-nya dulu');$('cw-kana').focus();return;}
    if(!idv){toast('Isi artinya dulu');$('cw-id').focus();return;}
    if(!cat){toast('Isi nama kategori baru');$('cw-newcat').focus();return;}
    r=kRomaji(kana)||'';
    if(KOTOBA.some(w=>w.kana===kana&&w.id.toLowerCase()===idv.toLowerCase()&&w.key!==CW.editKey)){toast('Kata ini sudah ada di kamus');return;}
    if(!CW.editKey&&CUSTOM_WORDS.length>=300){toast('Maksimal 300 kata buatan sendiri');return;}
    const img=CW.photo||CW.emo||'';
    let list=CUSTOM_WORDS.map(({custom,...x})=>x);
    if(CW.editKey){list=list.map(x=>x.key===CW.editKey?{...x,kana,r,id:idv,cat,lvl,img}:x);}
    else list.push({kana,r,id:idv,cat,lvl,img,key:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)});
    const wasEdit=!!CW.editKey;
    CW.editKey=null;CW.photo='';CW.emo='';
    saveCustomList(list);
    toast(wasEdit?'Perubahan disimpan':'Kata ditambahkan · '+esc(kana));
    renderView();
  };
  b.onclick=e=>{
    const d=e.target.closest('.cwdel');if(d){askDelCustom(d.dataset.del);return;}
    const ed=e.target.closest('[data-edit]');if(ed){CW.editKey=ed.dataset.edit;CW.photo='';CW.emo='';renderView();window.scrollTo({top:0,behavior:'smooth'});}
  };
}

/* =================== VIEW: BUNPOU =================== */
let BP={cat:'semua'};
const PCAT=[["semua","Semua"],["dasar","Dasar"],["arah","Waktu & Arah"],["batas","Jumlah & Batasan"],["sambung","Penyambung"],["tujuan","Tujuan & Pembanding"],["akhir","Penutup Kalimat"]];
function particleCard(p,open){
  return `<div class="particle ${open?'open':''}" data-cat="${p.cat||'dasar'}">
    <div class="phead">
      <div class="pglyph">${p.p}</div>
      <div class="pmid"><b>${p.r}</b><span>${p.t}</span></div>
      <span class="pchev">${ic('chev')}</span>
    </div>
    <div class="pbody" ${open?'':'hidden'}>
      <p>${p.d}</p>
      ${p.ex.map(e=>`
        <div class="pex">
          <div class="pj">${e[0]}</div>
          <div class="pr">${e[1]}</div>
          <div class="pf"><span>${e[2]}</span><button class="iconbtn spk" data-say="${e[0]}" title="Dengar">${ic('vol')}</button></div>
        </div>`).join('')}
      ${p.n?`<div class="pnote"><b>CATATAN</b>${p.n}</div>`:''}
    </div>
  </div>`;
}
function renderBunpou(w){
  w.innerHTML=vhead('ぶんぽう','Bunpou','ぶんぽう','Papan materi: '+PARTICLES.length+' partikel lengkap dengan kategori, keterangan gampang, dan contoh yang bisa didengarkan — plus cara menyusun kalimat. Pilih kategori buat fokus belajar satu kelompok dulu.')+`
  <div class="bsec">
    <h2 class="bh"><span class="bj">その1</span> Partikel — jembatan antar kata <span class="bcount">${PARTICLES.length} partikel</span></h2>
    <p class="bintro">Partikel adalah sufiks kecil setelah kata yang menentukan perannya dalam kalimat — bagian yang paling sering bikin pemula bingung. Klik kategori di bawah buat memfilter, buka kartu satu-satu, dan dengarkan contohnya.</p>
    <div class="chips bchips" id="pchips">${PCAT.map(c=>`<button class="chip ${BP.cat===c[0]?'active':''}" data-cat="${c[0]}">${c[1]}</button>`).join('')}</div>
    <div id="plist"></div>
  </div>
  <div class="panel" style="margin:30px 0">
    <h3>${ic('book')} Perubahan Kata Kerja <span class="vj">どうしの かつよう</span></h3>
    <p class="psub">Partikel sudah mulai nempel? Lanjut ke verba: 3 kelompok kata kerja, ${DFORMS.length} bentuk dari ます sampai kausatif-pasif, mesin konjugasi interaktif, dan kuis — semuanya ada di tab Kata Kerja.</p>
    <button class="btn red" data-go="doushi">${ic('arrow')} Buka tab Kata Kerja (どうし)</button>
  </div>
  <div class="bsec">
    <h2 class="bh"><span class="bj">その2</span> Struktur Kalimat — cara menyusun kalimat</h2>
    <div id="lessons">${LESSONS.map(l=>`
      <div class="lesson">
        <div class="lnum">${l.n}</div>
        <div class="lbody">
          <h4>${l.t}</h4>
          <p class="ld">${l.d}</p>
          ${l.ex?l.ex.map(e=>`
            <div class="lex">
              <span class="ljp">${e[0]}</span>
              <button class="iconbtn spk" data-say="${e[0]}" title="Dengar">${ic('vol')}</button>
              <span class="lid">${e[1]}</span>
            </div>`).join(''):''}
          ${l.demo?sovDemo():''}
        </div>
      </div>`).join('')}
    </div>
  </div>
  <div class="panel bquiz">
    <h3>${ic('swords')} Latihan Partikel <span class="vj">パーティクルクイズ</span></h3>
    <p>Uji pemahamanmu: isi bagian kosong dengan partikel yang tepat. 10 soal acak dari ${PARTICLE_QUIZ.length} bank soal, langsung ada pembahasannya kalau keliru.</p>
    <div id="pq"></div>
  </div>`;
  const plist=w.querySelector('#plist');
  function drawList(){
    const vis=PARTICLES.filter(p=>BP.cat==='semua'||p.cat===BP.cat);
    plist.innerHTML=vis.map((p,i)=>particleCard(p,i===0)).join('');
  }
  drawList();
  w.querySelector('#pchips').onclick=e=>{
    const b=e.target.closest('.chip');if(!b)return;
    BP.cat=b.dataset.cat;
    w.querySelectorAll('#pchips .chip').forEach(x=>x.classList.toggle('active',x.dataset.cat===BP.cat));
    drawList();
  };
  plist.onclick=e=>{
    const h=e.target.closest('.phead');if(!h)return;
    const p=h.parentElement;
    const open=p.classList.toggle('open');
    p.querySelector('.pbody').hidden=!open;
  };
  const sov=w.querySelector('#sov');
  if(sov){
    sov.querySelector('#sovhl').onclick=()=>sov.classList.toggle('hl');
    sov.querySelector('#sovpl').onclick=()=>sovReplay(sov);
    sovReplay(sov);
  }
  const pq=w.querySelector('#pq');
  pq.innerHTML=`<button class="btn red" id="pqstart">${ic('play')} Mulai Latihan</button>`;
  pq.querySelector('#pqstart').onclick=()=>runQuiz(pq,{questions:buildPartikelQuiz(),regenerate:buildPartikelQuiz,xpEach:12});
}

function sovDemo(){
  return `<div class="sov" id="sov">
    <div class="sovline"><span class="sovlab">Bahasa Indonesia · SVO</span>
      <div class="blocks">
        <div class="blk">Saya</div><div class="blk vb">makan</div><div class="blk">roti</div><div class="blk">di restoran</div>
      </div>
    </div>
    <div class="sovline"><span class="sovlab">Bahasa Jepang · SOV</span>
      <div class="blocks jpblocks">
        <div class="blk">わたしは<span class="rm">watashi wa</span></div>
        <div class="blk">レストランで<span class="rm">resutoran de</span></div>
        <div class="blk">パンを<span class="rm">pan o</span></div>
        <div class="blk vb">たべます<span class="rm">tabemasu</span></div>
      </div>
    </div>
    <div class="sovbtns">
      <button class="btn sm" id="sovhl">${ic('target')} Sorot verba</button>
      <button class="btn sm" id="sovpl">${ic('play')} Susun ulang</button>
    </div>
    <p class="sovnote">Kuncinya satu: verba bahasa Jepang <b>selalu di akhir kalimat</b>. 「わたしは レストランで パンを たべます」 harfiahnya: "Saya — di restoran — roti — makan."</p>
  </div>`;
}
function sovReplay(sov){
  const bl=[...sov.querySelectorAll('.jpblocks .blk')];
  bl.forEach(b=>b.classList.remove('anim'));
  void sov.offsetWidth;
  bl.forEach((b,i)=>{b.style.animationDelay=(i*0.14)+'s';b.classList.add('anim');});
}
function buildPartikelQuiz(){
  return shuffle(PARTICLE_QUIZ.slice()).slice(0,10).map(p=>{
    const opts=shuffle(p.opts.slice());
    return{q:`<span class="pq">${p.q}</span>`,sub:'Partikel mana yang tepat?',opts,a:opts.indexOf(p.ans),note:p.note,mnc:true};
  });
}

/* =================== VIEW: DOUSHI (PERUBAHAN KATA KERJA) =================== */
let DS={tab:'panduan',vi:null,q:''};

/* --- Daftar kata kerja (ikhtisar Minna no Nihongo I, semua dalam kana) --- */
const DVERBS=[
/* kelompok 1 — godan */
{k:"かく",g:1,m:"menulis",ex:["ともだちに てがみを かきます。","Tomodachi ni tegami o kakimasu.","Menulis surat untuk teman."]},
{k:"きく",g:1,m:"mendengar; menanyakan",ex:["せんせいに しつもんを ききます。","Sensei ni shitsumon o kikimasu.","Menanyakan sesuatu kepada guru."]},
{k:"はたらく",g:1,m:"bekerja",ex:["くじから ごじまで はたらきます。","Ku-ji kara go-ji made hatarakimasu.","Bekerja dari jam 9 sampai jam 5."]},
{k:"いく",g:1,m:"pergi",ex:["あした とうきょうへ いきます。","Ashita Toukyou e ikimasu.","Besok pergi ke Tokyo."]},
{k:"およぐ",g:1,m:"berenang",ex:["なつに うみで およぎます。","Natsu ni umi de oyogimasu.","Berenang di laut saat musim panas."]},
{k:"いそぐ",g:1,m:"bergegas",ex:["もう ちこくです。いそぎましょう！","Mou chikoku desu. Isogimashou!","Sudah telat. Ayo bergegas!"]},
{k:"のむ",g:1,m:"minum",ex:["あさ コーヒーを のみます。","Asa koohii o nomimasu.","Minum kopi di pagi hari."]},
{k:"よむ",g:1,m:"membaca",ex:["まいばん しんぶんを よみます。","Maiban shinbun o yomimasu.","Membaca koran tiap malam."]},
{k:"やすむ",g:1,m:"istirahat",ex:["にちようびは うちで やすみます。","Nichiyoubi wa uchi de yasumimasu.","Minggu istirahat di rumah."]},
{k:"まつ",g:1,m:"menunggu",ex:["えきで ともだちを まちます。","Eki de tomodachi o machimasu.","Menunggu teman di stasiun."]},
{k:"あそぶ",g:1,m:"bermain",ex:["こうえんで こどもと あそびます。","Kouen de kodomo to asobimasu.","Bermain dengan anak di taman."]},
{k:"よぶ",g:1,m:"memanggil",ex:["せんせいが がくせいの なまえを よびます。","Sensei ga gakusei no namae o yobimasu.","Guru memanggil nama murid."]},
{k:"はなす",g:1,m:"berbicara",ex:["ともだちと にほんごを はなします。","Tomodachi to nihongo o hanashimasu.","Berbicara bahasa Jepang dengan teman."]},
{k:"かす",g:1,m:"meminjamkan",ex:["ともだちに ほんを かします。","Tomodachi ni hon o kashimasu.","Meminjamkan buku kepada teman."]},
{k:"かう",g:1,m:"membeli",ex:["スーパーで やさいを かいます。","Suupaa de yasai o kaimasu.","Membeli sayur di supermarket."]},
{k:"あう",g:1,m:"bertemu",ex:["えきの まえで ともだちに あいます。","Eki no mae de tomodachi ni aimasu.","Bertemu teman di depan stasiun."]},
{k:"いう",g:1,m:"berkata; menyebut",ex:["なまえを いって ください。","Namae o itte kudasai.","Tolong sebutkan namanya."]},
{k:"のる",g:1,m:"naik (kendaraan)",ex:["バスに のって がっこうへ いきます。","Basu ni notte gakkou e ikimasu.","Naik bus menuju sekolah."]},
{k:"つくる",g:1,m:"membuat",ex:["きょうしつで ぶんしょうを つくります。","Kyoushitsu de bunshou o tsukurimasu.","Membuat karangan di kelas."]},
{k:"とる",g:1,m:"mengambil; memotret",ex:["きれいな しゃしんを とります。","Kirei na shashin o torimasu.","Memotret foto yang bagus."]},
{k:"わかる",g:1,m:"mengerti; paham",ex:["この ぶんは ちょっと わかりません。","Kono bun wa chotto wakarimasen.","Kalimat ini agak tidak saya pahami."]},
{k:"ある",g:1,m:"ada (benda)",ex:["つくえの うえに ほんが あります。","Tsukue no ue ni hon ga arimasu.","Ada buku di atas meja."]},
{k:"はしる",g:1,m:"berlari",ex:["まいあさ こうえんを はしります。","Maiasa kouen o hashirimasu.","Berlari di taman tiap pagi."]},
{k:"かえる",g:1,m:"pulang",ex:["ごご ろくじに うちへ かえります。","Gogo roku-ji ni uchi e kaerimasu.","Pulang ke rumah jam 6 sore."]},
{k:"はいる",g:1,m:"masuk",ex:["ゆびんきょくに はいります。","Yuubinkyoku ni hairimasu.","Masuk ke kantor pos."]},
{k:"きる",g:1,m:"memotong（切る）",ex:["パンを はんぶん きります。","Pan o hanbun kirimasu.","Memotong roti jadi setengah."]},
{k:"しる",g:1,m:"tahu; mengenal",ex:["その ひとの なまえを しりません。","Sono hito no namae o shirimasen.","Saya tidak tahu nama orang itu."]},
{k:"すわる",g:1,m:"duduk",ex:["いすに すわって ください。","Isu ni suwatte kudasai.","Tolong duduk di kursi."]},
{k:"ぬぐ",g:1,m:"melepas (pakaian)",ex:["へやで セーターを ぬぎます。","Heya de seetaa o nugimasu.","Melepas sweater di kamar."]},
/* kelompok 2 — ichidan */
{k:"たべる",g:2,m:"makan",ex:["まいあさ パンを たべます。","Maiasa pan o tabemasu.","Makan roti tiap pagi."]},
{k:"みる",g:2,m:"melihat; menonton",ex:["こんばん えいがを みます。","Konban eiga o mimasu.","Menonton film malam ini."]},
{k:"ねる",g:2,m:"tidur",ex:["まいばん ごごじゅういちじに ねます。","Maiban gogo juuichi-ji ni nemasu.","Tiap malam tidur jam 11."]},
{k:"おきる",g:2,m:"bangun",ex:["まいあさ ろくじに おきます。","Maiasa roku-ji ni okimasu.","Bangun jam 6 tiap pagi."]},
{k:"みせる",g:2,m:"menunjukkan",ex:["きっぷを みせて ください。","Kippu o misete kudasai.","Tolong tunjukkan tiketnya."]},
{k:"あける",g:2,m:"membuka",ex:["まどを あけて も いいですか。","Mado o akete mo ii desu ka.","Bolehkah buka jendelanya?"]},
{k:"しめる",g:2,m:"menutup",ex:["どあを しめて ください。","Doa o shimete kudasai.","Tolong tutup pintunya."]},
{k:"いれる",g:2,m:"memasukkan",ex:["コーヒーに さとうを いれます。","Koohii ni satou o iremasu.","Memasukkan gula ke kopi."]},
{k:"おしえる",g:2,m:"mengajar; memberi tahu",ex:["いもうとに ひらがなを おしえます。","Imouto ni hiragana o oshiemasu.","Mengajari adik perempuan hiragana."]},
{k:"おぼえる",g:2,m:"menghafal; mengingat",ex:["まいにち かんじを ごっこ おぼえます。","Mainichi kanji o gokko oboemasu.","Menghafal 5 kanji tiap hari."]},
{k:"でかける",g:2,m:"keluar; jalan-jalan",ex:["きょうは ともだちと でかけます。","Kyou wa tomodachi to dekakemasu.","Hari ini keluar bareng teman."]},
{k:"できる",g:2,m:"bisa; selesai jadi",ex:["にほんごが できます。","Nihongo ga dekimasu.","Bisa bahasa Jepang."]},
{k:"かりる",g:2,m:"meminjam",ex:["としょかんで ほんを かりります。","Toshokan de hon o karirimasu.","Meminjam buku di perpustakaan."]},
{k:"かんがえる",g:2,m:"berpikir",ex:["よく かんがえてから こたえて ください。","Yoku kangaete kara kotaete kudasai.","Pikirkan dulu baik-baik sebelum menjawab."]},
{k:"いる",g:2,m:"ada (orang/hewan)（居る）",ex:["へやに こどもが います。","Heya ni kodomo ga imasu.","Ada anak kecil di kamar."]},
{k:"きる",g:2,m:"memakai (baju)（着る）",ex:["あたらしい シャツを きます。","Atarashii shatsu o kimasu.","Memakai kemeja baru."]},
{k:"あびる",g:2,m:"bermandi (シャワーを)",ex:["あさ シャワーを あびます。","Asa shawaa o abimasu.","Mandi shower di pagi hari."]},
/* kelompok 3 — fukisoku */
{k:"する",g:3,m:"melakukan",ex:["まいにち うんどうを します。","Mainichi undou o shimasu.","Berolahraga setiap hari."]},
{k:"くる",g:3,m:"datang",ex:["ともだちが うちに きます。","Tomodachi ga uchi ni kimasu.","Teman datang ke rumah."]},
{k:"べんきょうする",g:3,m:"belajar",ex:["としょかんで にほんごを べんきょうします。","Toshokan de nihongo o benkyou shimasu.","Belajar bahasa Jepang di perpustakaan."]}
];

/* --- Info 3 kelompok --- */
const DGROUPS=[
{g:1,name:"Kelompok 1 — ごだん (Godan)",sub:'kata kerja "u" · berubah 5 arah',
 d:"Disebut godan (lima dan) karena akhirannya 'jalan-jalan' ke 5 baris vokal saat berubah bentuk: かく → かきます → かける → かこう. Ciri: bentuk kamusnya berakhiran bunyi -u: く・ぐ・す・つ・ぬ・ぶ・む・う・る.",
 pola:["かく → かきます（ます）","かく → かいて（て）","かく → かかない（ない）","かく → かける（potensial）"],
 v:["かく","のむ","まつ","あそぶ","はなす","かう","いく","よむ"]},
{g:2,name:"Kelompok 2 — いちだん (Ichidan)",sub:'kata kerja "ru" · buang る beres',
 d:"Disebut ichidan (satu dan) karena perubahannya cuma satu langkah: buang る, sisanya TIDAK pernah berubah. Ciri: bentuk kamusnya berakhir る dan bunyi sebelum る adalah -i atau -e（たべる、みる、おきる）.",
 pola:["たべる → たべます（ます）","たべる → たべて（て）","たべる → たべない（ない）","たべる → たべられる（potensial）"],
 v:["たべる","みる","ねる","おきる","あける","おしえる"]},
{g:3,name:"Kelompok 3 — ふきそく (Fukisoku)",sub:'tidak beraturan · cuma 2!',
 d:"Fukisoku = tidak beraturan. Kabar baiknya cuma DUA kata kerja murni: する dan くる — plus kata benda + する seperti べんきょうする. Perubahannya total, jadi harus dihafal — tapi hanya dua-dua ini!",
 pola:["する → します・して・した・しない・できる","くる → きます・きて・きた・こない・こられる","べんきょうする → べんきょうします・べんきょうして"],
 v:["する","くる","べんきょうする"]}
];
const DTRAPS=[
["かえる（帰る）","pulang","1","Bunyi -e sebelum る, tapi kelompok 1 → かえます"],
["はしる（走る）","berlari","1","Bunyi -i sebelum る, tapi kelompok 1 → はしります"],
["きる（切る）","memotong","1","Kembarannya きる 着る (kelompok 2). Lihat konteksnya!"],
["きる（着る）","memakai baju","2","Kembarannya きる 切る (kelompok 1) → 着る: きます"],
["はいる（入る）","masuk","1","Bunyi -i, tapi kelompok 1 → はいります"],
["しる（知る）","tahu","1","→ しっています、しりません"],
["いる（要る）","butuh; perlu","1","vs いる 居る 'ada' (kelompok 2) → 要る: いります"],
["いる（居る）","ada (orang/hewan)","2","vs いる 要る 'butuh' (kelompok 1) → 居る: います"],
["かう（買う）","membeli","1","Akhiran う: negasinya かわない (bukan かあない)"],
["する","melakukan","3","Berubah total: します・して・した・しない・できる"],
["くる","datang","3","Berubah total: きます・きて・きた・こない"]
];

/* --- Mesin konjugasi --- */
const _GI={"く":"き","ぐ":"ぎ","す":"し","つ":"ち","ぬ":"に","ぶ":"び","む":"み","る":"り","う":"い"};
const _GA={"く":"か","ぐ":"が","す":"さ","つ":"た","ぬ":"な","ぶ":"ば","む":"ま","る":"ら","う":"わ"};
const _GE={"く":"け","ぐ":"げ","す":"せ","つ":"て","ぬ":"ね","ぶ":"べ","む":"め","る":"れ","う":"え"};
const _GO={"く":"こ","ぐ":"ご","す":"そ","つ":"と","ぬ":"の","ぶ":"ぼ","む":"も","る":"ろ","う":"お"};
const _TE={"く":"いて","ぐ":"いで","す":"して","つ":"って","る":"って","う":"って","む":"んで","ぶ":"んで","ぬ":"んで"};
function dStem(v){const g=v.g,k=v.k;
  if(g===3)return k==='する'?'し':(k==='くる'?'き':k.replace(/する$/,'し'));
  if(g===2)return k.slice(0,-1);
  return k.slice(0,-1)+_GI[k.slice(-1)];
}
function dTe(v){const g=v.g,k=v.k;
  if(g===3)return k==='くる'?'きて':(k==='する'?'して':k.replace(/する$/,'して'));
  if(g===2)return k.slice(0,-1)+'て';
  if(k==='いく')return 'いって';
  return k.slice(0,-1)+_TE[k.slice(-1)];
}
function dTa(v){const t=dTe(v);return t.slice(0,-1)+(t.slice(-1)==='で'?'だ':'た');}
function dNai(v){const g=v.g,k=v.k;
  if(g===3)return k==='くる'?'こない':(k==='する'?'しない':k.replace(/する$/,'しない'));
  if(g===2)return k.slice(0,-1)+'ない';
  if(k==='ある')return 'ない';
  if(k==='いく')return 'いかない';
  return k.slice(0,-1)+_GA[k.slice(-1)]+'ない';
}
function dConj(v){
  const g=v.g,k=v.k;
  const st=dStem(v),te=dTe(v),ta=dTa(v),nai=dNai(v);
  let pot,imp,vol,ba,pass,caus,cp;
  if(g===1){
    const e=k.slice(0,-1)+_GE[k.slice(-1)],o=k.slice(0,-1)+_GO[k.slice(-1)],a=k.slice(0,-1)+_GA[k.slice(-1)];
    if(k==='ある'){pot=null;imp='あれ';vol='あろう';ba='あれば';pass=null;caus=null;cp=null;}
    else{pot=e+'る';imp=e;vol=o+'う';ba=e+'ば';pass=a+'れる';caus=a+'せる';cp=a+'せられる';}
  }else if(g===2){
    const m=k.slice(0,-1);
    pot=m+'られる';imp=m+'ろ';vol=m+'よう';ba=m+'れば';pass=m+'られる';caus=m+'させる';cp=m+'させられる';
  }else if(k==='する'){pot='できる';imp='しろ';vol='しよう';ba='すれば';pass='される';caus='させる';cp='させられる';}
  else if(k==='くる'){pot='こられる';imp='こい';vol='こよう';ba='くれば';pass='こられる';caus='させる';cp='こさせられる';}
  else{const p=k.replace(/する$/,'');pot=p+'できる';imp=p+'しろ';vol=p+'しよう';ba=p+'すれば';pass=p+'される';caus=p+'させる';cp=p+'させられる';}
  return{jisho:k,masu:st+'ます',masen:st+'ません',mashita:st+'ました',masendeshita:st+'ませんでした',
    te:te,ta:ta,nai:nai,tai:st+'たい',teiru:te+'います',mashou:st+'ましょう',masenka:st+'ませんか',
    kanou:pot,jikan:k+'ことができます',ukemi:pass,shieki:caus,cp:cp,meirei:imp,ishi:vol,ba:ba};
}
function dGLabel(g){return g===1?'Kelompok 1 ・ ごだん (godan)':g===2?'Kelompok 2 ・ いちだん (ichidan)':'Kelompok 3 ・ ふきそく (irregular)';}
function dGroupNote(v){
  if(v.g===3)return v.k+' = kelompok 3 (fukisoku). Cuma 2 kata kerja murni yang begini: する dan くる — plus kata benda + する.';
  if(v.g===2)return v.k+' = kelompok 2 (ichidan): perubahan cuma buang る ('+dStem(v)+'ます、'+dTe(v)+'、'+dNai(v)+').';
  return v.k+' = kelompok 1 (godan): akhiran berubah 5 arah ('+dStem(v)+'ます、'+dTe(v)+'、'+dNai(v)+').'+((kRomaji(v.k).match(/[ei]ru$/))?' Awas: bunyi -i/-e sebelum る, tapi tetap kelompok 1!':'');
}
function dFormNote(v,fname){
  const g=v.g,st=dStem(v);
  if(fname==='ます形')return g===1?'V1: akhiran diganti bunyi baris-i + ます → '+st+'ます':g===2?'V2: buang る + ます → '+st+'ます':'V3: する→します、くる→きます';
  if(fname==='て形')return g===1?'V1: irama いちて・いで・して・って・んで → '+dTe(v):g===2?'V2: る→て → '+dTe(v):'V3: する→して、くる→きて';
  if(fname==='た形')return 'Sama seperti te-form, tinggal て→た / で→だ → '+dTa(v);
  if(fname==='ない形')return g===1?'V1: akhiran diganti bunyi baris-a + ない → '+dNai(v):g===2?'V2: る→ない → '+dNai(v):'V3: する→しない、くる→こない';
  return '';
}

/* --- Data 15 bentuk & pola --- */
const DFORMS=[
{t:"Bentuk ます — sopan & sehari-hari",jp:"ますけい",
 d:"Bentuk wajib buat ngobrol sopan dengan guru, teman kerja, atau orang yang belum akrab. Satu bentuk untuk dua makna waktu: sekarang DAN akan datang.",
 r:["V1 (godan): akhiran diganti bunyi baris-i + ます（かく→かきます、のむ→のみます）","V2 (ichidan): buang る + ます（たべる→たべます）","V3: する→します、くる→きます、べんきょうする→べんきょうします"],
 ex:[["まいあさ ろくじに おきます。","Maiasa roku-ji ni okimasu.","Bangun jam 6 tiap pagi."],["コーヒーを のみます。","Koohii o nomimasu.","Minum kopi."],["きょう なにを しますか。","Kyou nani o shimasu ka.","Hari ini mau ngapain?"]],
 n:"Turunannya tinggal ganti ekor: ません（tidak）・ました（sudah）・ませんでした（tidak, lampau）. かきます→かきません→かきました→かきませんでした — pola seragam untuk semua kelompok."},
{t:"Bentuk negatif & lampau sopan",jp:"ません・ました",
 d:"Versi negatif dan lampau dari bentuk ます. Tidak ada pengecualian — semua kelompok tinggal ganti ekor ます-nya.",
 r:["Semua grup: ます → ません（tidak）／ました（sudah）／ませんでした（tidak, lampau）","Ingat: ある punya negasi ありません, tapi bentuk polosnya khusus: ない (bukan *あらない)"],
 ex:[["あした がっこうへ いきません。","Ashita gakkou e ikimasen.","Besok tidak masuk sekolah."],["きのう しごとが ありました。","Kinou shigoto ga arimashita.","Kemarin ada kerjaan."],["きのう にくを たべませんでした。","Kinou niku o tabemasen deshita.","Kemarin tidak makan daging."]],
 n:"ます形 itu 'gerbang' menuju bentuk lain: たい、ましょう、ながら semuanya lahir dari masu-stem (ます dibuang)."},
{t:"Bentuk て — juara satu terpenting",jp:"てけい",
 d:"Bentuk yang PALING sering dipakai di percakapan. Fungsinya menyambung kalimat dan jadi dasar banyak pola: 〜てください（tolong）、〜ています（sedang）、〜てもいいです（boleh）、〜てから（setelah）.",
 r:["V1: く→いて・ぐ→いで・す→して・つ/る/う→って・む/ぶ/ぬ→んで（かく→かいて、のむ→のんで）","V1 pengecualian: いく→いって","V2: buang る + て（たべる→たべて）","V3: する→して、くる→きて"],
 ex:[["ちょっと まって ください。","Chotto matte kudasai.","Tolong tunggu sebentar."],["いま ごはんを たべています。","Ima gohan o tabete imasu.","Sedang makan sekarang."],["あさ おきて、シャワーを あびます。","Asa okite, shawaa o abimasu.","Bangun, lalu mandi."]],
 n:"Jembatan keledai V1: 『いちて・いで・して・って・んで』. Hafalin iramanya sekali, lalu konjugasi godan mana pun jalan otomatis."},
{t:"Bentuk た — lampau polos",jp:"たけい",
 d:"Versi lampau dari te-form: tinggal ganti て→た dan で→だ. Dipakai untuk ngobrol santai ke teman dekat, dan sebagai bahan pola 〜たことがあります（pernah）、〜たり〜たり、〜たほうがいい（lebih baik）.",
 r:["Semua grup: te-form dengan て→た、で→だ（のんで→のんだ、たべて→たべた、いって→いった）"],
 ex:[["きのう えいがを みた。","Kinou eiga o mita.","Kemarin nonton film. (santai)"],["ふじさんに のぼったことが あります。","Fujisan ni nobotta koto ga arimasu.","Pernah mendaki Gunung Fuji."],["きょうは かいものしたり、べんきょうしたり しました。","Kyou wa kaimono shitari benkyou shitari shimashita.","Hari ini belanja, belajar, dan sebagainya."]],
 n:"Ngobrol santai: た形 boleh berdiri sendiri tanpa です — きのう たべた = kemarin udah makan."},
{t:"Bentuk ない — negatif polos",jp:"ないけい",
 d:"Negatif versi polos — dasar untuk pola 〜ないでください（jangan）、〜なければなりません（harus）、〜ないほうがいい（lebih baik jangan）.",
 r:["V1: akhiran diganti bunyi baris-a + ない（のむ→のまない、かう→かわない）","V1 pengecualian: ある→ない、いく→いかない","V2: buang る + ない（たべる→たべない）","V3: する→しない、くる→こない"],
 ex:[["ここで しゃしんを とらないで ください。","Koko de shashin o toranaide kudasai.","Tolong jangan foto di sini."],["まいにち れんしゅうしなければ なりません。","Mainichi renshuu shinakereba narimasen.","Harus latihan setiap hari."],["あした がっこうへ いかない。","Ashita gakkou e ikanai.","Besok nggak sekolah. (santai)"]],
 n:"Paling sering salah: かう→かわない (bukan かあない). Akhiran う berubah jadi わ, bukan あ!"},
{t:"Bentuk たい — ingin melakukan",jp:"たいけい",
 d:"'Ingin melakukan'. Dipakai untuk orang pertama (saya) dan pertanyaan orang kedua (kamu). Bentuknya masu-stem + たい, lalu berlaku seperti kata sifat い: negatifnya たくない, lampau たかった.",
 r:["Semua grup: masu-stem + たい（のみます→のみたい、たべます→たべたい、します→したい）"],
 ex:[["にほんへ いきたいです。","Nihon e ikitai desu.","Ingin pergi ke Jepang."],["すしが たべたいです。","Sushi ga tabetai desu.","Ingin makan sushi."],["きょうは なにも したくないです。","Kyou wa nani mo shitakunai desu.","Hari ini nggak mau ngapa-ngapain."]],
 n:"Objek boleh pakai を atau が: すしを／が たべたい — dua-duanya benar, が terasa lebih natural."},
{t:"Potensial — bisa melakukan",jp:"かのうけい",
 d:"Menyatakan kemampuan 'bisa melakukan'. Ada dua gaya: pola formal 『masu-stem + ことができます』 (Minna no Nihongo I) dan bentuk potensial langsung (Minna II).",
 r:["V1: akhiran diganti bunyi baris-e + る（かく→かける、よむ→よめる）","V2: buang る + られる（たべる→たべられる）","V3: する→できる、くる→こられる"],
 ex:[["わたしは にほんごが はなせます。","Watashi wa nihongo ga hanasemasu.","Saya bisa berbahasa Jepang."],["ここで およぐことが できます。","Koko de oyogu koto ga dekimasu.","Bisa berenang di sini."],["かんじが よめますか。","Kanji ga yomemasu ka.","Bisa baca kanji?"]],
 n:"Objeknya pindah ke が: にほんごを／が はなせます. Pengecualian: わかる sudah bermakna 'bisa paham', jadi tidak punya bentuk potensial."},
{t:"Ajakan — ましょう・ませんか",jp:"しょうたい",
 d:"Dua cara mengajak: 〜ませんか = 'maukah ...?' (sopan, kasih ruang buat menolak), 〜ましょう = 'ayo ...' (ajakan yang sudah dianggap setuju). 〜ましょうか bisa berarti 'maukah saya bantu?'.",
 r:["Semua grup: masu-stem + ませんか／ましょう／ましょうか（いきます→いきませんか・いきましょう）"],
 ex:[["いっしょに れんしゅうしませんか。","Issho ni renshuu shimasen ka.","Maukah berlatih bareng?"],["さあ、いきましょう！","Saa, ikimashou!","Yuk, pergi!"],["にもつを もちましょうか。","Nimotsu o mochimashou ka.","Mau saya bawakan tasnya?"]],
 n:"Mau menolak dengan sopan? すみません、ちょっと…（maaf, agak…）— jangan langsung いいえ."},
{t:"ています — sedang / kebiasaan",jp:"ています",
 d:"te-form + います. Tiga makna: (1) sedang berlangsung, (2) kebiasaan/status, (3) keadaan yang tetap.",
 r:["Semua grup: te-form + います（たべています、ふっています、しています）"],
 ex:[["いま あめが ふっています。","Ima ame ga futte imasu.","Hujan sedang turun sekarang."],["とうきょうで はたらいています。","Toukyou de hataraite imasu.","(Saya) bekerja di Tokyo."],["いもうとは けっこんしています。","Imouto wa kekkon shite imasu.","Adik saya sudah menikah."]],
 n:"Di percakapan cepat, います sering dicrotok jadi 'masu': たべています → たべてます. Maknanya tetap sama."},
{t:"たことがあります — pernah",jp:"けいけん",
 d:"'Pernah melakukan' — pengalaman sampai hari ini. Bentuknya た形 + ことがあります. Negatifnya たことがありません（belum pernah）.",
 r:["Semua grup: た-form + ことがあります（いったことがあります、たべたことがあります）"],
 ex:[["にほんりょうりを たべたことが あります。","Nihon ryouri o tabeta koto ga arimasu.","Pernah makan masakan Jepang."],["ふじさんに のぼったことが ありますか。","Fujisan ni nobotta koto ga arimasu ka.","Pernah mendaki Gunung Fuji?"],["いったことが ありません。","Itta koto ga arimasen.","Belum pernah pergi."]],
 n:"Pola ini untuk pengalaman 'sepanjang hidup'. Pengalaman baru-baru ini langsung pakai ました: きのう いきました."},
{t:"Izin & larangan",jp:"きょか・きんし",
 d:"Tiga pola sehari-hari: 〜てもいいですか（boleh ...?）、〜てはいけません（dilarang ...）、〜ないでください（tolong jangan ...）. Semuanya lahir dari te-form dan ない-form.",
 r:["Semua grup: te-form + もいいです／はいけません","Semua grup: ない-form + でください","Kewajiban dari ない-form: 〜なければなりません（harus）"],
 ex:[["トイレに いっても いいですか。","Toire ni itte mo ii desu ka.","Boleh pergi ke toilet?"],["ここで たばこを すっては いけません。","Koko de tabako o sutte wa ikemasen.","Dilarang merokok di sini."],["まどを あけないで ください。","Mado o akenaide kudasai.","Tolong jangan buka jendela."]],
 n:"Jawaban izin: boleh = いいですよ、dilarang = すみません、いけません. Tanda rambu di Jepang juga banyak pakai 〜ないでください / 〜てはいけません."},
{t:"Pasif — kena / di-",jp:"うけみ（られます）",
 d:"Sudut pandang 'kena aksi': subjeknya yang menerima. Dipakai untuk fakta netral, kena masalah (dicuri, dimarahi), dan kalimat sopan halus.",
 r:["V1: akhiran diganti bunyi baris-a + れる（のむ→のまれる、いう→いわれる）","V2: buang る + られる（たべる→たべられる）","V3: する→される、くる→こられる"],
 ex:[["この ほんは たくさん よまれています。","Kono hon wa takusan yomarete imasu.","Buku ini banyak dibaca orang."],["でんしゃの なかで かばんを ぬすまれました。","Densha no naka de kaban o nusumaremashita.","Tas saya dicuri di dalam kereta."],["せんせいに ほめられました。","Sensei ni homeraremashita.","Dipuji oleh guru."]],
 n:"Pelakunya ditandai に: ともだちに よばれました = diundang oleh teman. Hati-hati, V2 pasif dan potensial bentuknya sama (たべられる) — bedakan dari konteks."},
{t:"Kausatif — menyuruh",jp:"しえき（せます）",
 d:"'Menyuruh / membiarkan seseorang melakukan'. Orang yang DISURUH ditandai に (kadang を untuk verba tanpa objek).",
 r:["V1: akhiran diganti bunyi baris-a + せる（のむ→のませる、いく→いかせる）","V2: buang る + させる（たべる→たべさせる）","V3: する→させる、くる→させる"],
 ex:[["おかあさんは こどもに やさいを たべさせます。","Okaasan wa kodomo ni yasai o tabesasemasu.","Ibu menyuruh anak makan sayur."],["せんせいは がくせいに しゅくだいを させます。","Sensei wa gakusei ni shukudai o sasemasu.","Guru menyuruh murid mengerjakan PR."],["こどもを こうえんで あそばせます。","Kodomo o kouen de asobasemasu.","Membiarkan anak bermain di taman."]],
 n:"Objek bisa pindah ke に saat pelaku juga に: こどもに やさいを たべさせます — pelaku に, objek tetap を."},
{t:"Kausatif-pasif — disuruh terpaksa",jp:"しえきうけみ",
 d:"Gabungan keduanya: 'disuruh (terpaksa) melakukan'. Bunyinya panjang, tapi polanya teratur — dan jagoan soalnya di ujian N4!",
 r:["V1: akhiran baris-a + せられる（のむ→のませられる, sering dipendek: のまされる）","V2: buang る + させられる（たべる→たべさせられる）","V3: する→させられる、くる→こさせられる"],
 ex:[["あさから ばんまで しごとを させられました。","Asa kara ban made shigoto o saseraremashita.","Disuruh kerja dari pagi sampai malam."],["こどものとき、やさいを たべさせられました。","Kodomo no toki, yasai o tabesaseraremashita.","Semasa kecil, dipaksa makan sayur."],["らいしゅうまでに ぜんぶ おぼえさせられます。","Raishuu made ni zenbu oboesaseraremasu.","Disuruh menghafal semuanya sebelum minggu depan."]],
 n:"V1 punya dua bentuk: 〜させられます (penuh) dan 〜まされる (pendek): のませられる = のまされる. Dua-duanya benar."},
{t:"ば・たら — kalau / begitu",jp:"じょうけん",
 d:"Dua cara bilang 'kalau': 〜ば（syarat umum, dari baris-e + ば）dan 〜たら（dari た形 + ら — kalau/begitu sesudahnya）. Percakapan sehari-hari lebih sering pakai たら.",
 r:["V1: baris-e + ば（かえば）／た-form + ら（かいたら）","V2: れば（たべれば）／た-form + ら（たべたら）","V3: すれば／したら、くれば／きたら"],
 ex:[["ひまでしたら、いっしょに いきませんか。","Hima deshitara, issho ni ikimasen ka.","Kalau luang, maukah ikut?"],["あめが ふれば、うちで あそびます。","Ame ga fureba, uchi de asobimasu.","Kalau hujan, main di rumah."],["やすみに なったら、りょこうします。","Yasumi ni nattara, ryokou shimasu.","Begitu liburan, jalan-jalan."]],
 n:"Jangan menumpuk: setelah たら tidak perlu から lagi. たら untuk kejadian tunggal, ば untuk syarat umum."}
];

(function(){
/* Penjelasan mendalam per bentuk — disusun dari Genki/Minna no Nihongo, Tae Kim, Tofugu,
   dan riset Yi dkk. 2023 (Heliyon), Akçin 2024 (JLT), Haristiani dkk. 2021 (ICOLLITE) */
const E=[
{i:0,lvl:'N5',long:[
"Kalau kamu masuk kelas bahasa Jepang di mana pun di dunia — atau buka Minna no Nihongo pelajaran 1 — kalimat pertama yang kamu pelajari pasti memakai ます. Bukan kebetulan: ます adalah bentuk 『aman ke segala arah』. Sopan ke guru, ke senior, ke orang baru, ke pelayan restoran. Bahasa Indonesia tidak punya padanan langsung — kita tidak mengubah kata kerja sesuai lawan bicara. Di Jepang, level kesopanan itu menempel di ekor kata kerja, dan ます adalah ekor paling aman.",
"Satu hal yang sering bikin bingung: bentuk ini memuat DUA makna waktu sekaligus — kejadian sekarang dan kejadian yang belum terjadi. あした いきます = besok pergi; まいにち いきます = pergi tiap hari. Pembedanya bukan kata kerja, melainkan kata waktu di kalimat: きのう (kemarin), あした (besok), まいばん (tiap malam).",
"Cara membuatnya satu langkah: ganti ujung kata kerja ke baris-i, tempel ます. Untuk kelompok 2 lebih gampang lagi: buang る. Detail per kelompok ada di langkah di bawah — lalu cek di Mesin Konjugasi biar polanya masuk ke tanganmu, bukan cuma ke mata."],
steps:[
{g:'Kelompok 1 — godan: ujung naik ke baris-i',s:[['かく','かき','ます','ujung く naik ke baris-i (き)'],['のむ','のみ','ます','む → み'],['まつ','まち','ます','つ → ち'],['はなす','はなし','ます','す → し'],['あそぶ','あそび','ます','ぶ → び'],['かう','かい','ます','う → い']]},
{g:'Kelompok 2 — ichidan: buang る',s:[['たべる','たべ','ます','buang る, selesai'],['みる','み','ます','buang る']]},
{g:'Kelompok 3 — fukisoku',s:[['する','し','ます',''],['くる','き','ます',''],['べんきょうする','べんきょうし','ます','kata benda + する ikut する']]}],
mist:[
['かくます','かきます','godan: ujungnya naik dulu, tidak bisa ditempel mentah'],
['たべまする','たべます','ichidan: る dibuang, bukan ditambah']]},
{i:1,lvl:'N5',long:[
"Di balik penampilannya yang polos, ます sebenarnya adalah gerbang: semua turunan sopan tinggal mengganti ekornya. ます → ません (tidak), → ました (sudah), → ませんでした (dulu tidak). Satu bentuk, empat kemampuan — tanpa aturan baru sama sekali, bahkan untuk kata kerja jebakan sekalipun. Ini alasan buku pemula selalu mulai dari sini.",
"Perhatikan juga bahwa lampau kalimat sopan tetap bekerja di ekor ます: かきます → かきました. Tidak seperti bahasa Inggris (go → went) yang bentuk lampauya total ganti. Pola seragam seperti inilah yang membuat konjugasi Jepang lebih ramah daripada reputasinya.",
"Satu pengecualian kecil yang wajib ditandai: ある (ada, untuk benda) negatifnya ありません — ekornya berubah seperti biasa, tapi versi polosnya benar-benar spesial: ない, bukan あらない."],
steps:[
{g:'Semua kelompok: cukup ganti ekor ます',s:[['かきます','かき','ません','ekor ます → ません'],['かきます','かき','ました',''],['かきます','かき','ませんでした','negatif + lampau dalam satu ekor'],['たべます','たべ','ませんでした','ichidan: pola sama persis']]}],
mist:[
['いきましたでした','いきました','lampau cukup ました; でした hanya untuk kata benda / na-adj'],
['あるない','ありません','sopan: ある → ありません (versi polos: ない)']]},
{i:2,lvl:'N5',long:[
"Ini bentuk paling sibuk di bahasa Jepang. Buka percakapan apa pun, dalam sepuluh kalimat hampir pasti ada 〜て: menyuruh (〜てください), menyambung cerita (…して、…します), sedang berlangsung (〜ています), izin (〜てもいいです), urutan kejadian (〜てから). Kuasai te-form = setengah jalan menuju N4, karena puluhan pola bertengger di punggungnya.",
"Bentuk ini memang terlihat aneh: のむ → のんで (kok muncul ん?), かう → かって (kok ada っ kecil?). Jawabannya ada di konsep 音便 (onbin) — perubahan bunyi supaya enak diucapkan. Coba ucapkan 『のむて』: lidahmu nyangkut. 『のんで』 lancar. Jadi perubahan ini bukan pengecualian misterius, tapi logika pelafalan yang berlaku seragam per BUNYI akhiran.",
"Karena itu jangan hafal per kata — hafal per bunyi akhiran. Lima baris jembatan keledai di bawah (いちり→って, みびぬ→んで, dst.) dipakai kelas dunia dalam bentuk lagu te-form — Japan Society mengajarnya persis seperti itu. Hafalkan iramanya sekali; setelah itu te-form kata kerja godan mana pun berjalan otomatis.",
"Dua catatan penting: (1) いく punya te-form sendiri: いって, bukan いいて. (2) Belajar て itu beli satu dapat dua — bentuk た tinggal ganti て→た dan で→だ."],
steps:[
{g:'Kelompok 1 — godan, hafal per bunyi akhiran',s:[['かく','かい','て','く → いて'],['およぐ','およい','で','ぐ → いで'],['はなす','はなし','て','す → して'],['まつ','まっ','て','つ → って'],['よむ','よん','で','む → んで'],['あそぶ','あそん','で','ぶ → んで'],['しぬ','しん','で','ぬ → んで'],['かう','かっ','て','う → って'],['いく','いっ','て','PENGECUALIAN: いく → いって']]},
{g:'Kelompok 2 — ichidan',s:[['たべる','たべ','て','buang る']]},
{g:'Kelompok 3 — fukisoku',s:[['する','し','て',''],['くる','き','て','hafal: vokal e']]}],
mist:[
['のむて','のんで','onbin: む → んで'],
['かいで','かって','かう → かって (っ kecil)'],
['いきいて','いって','eksepsi iku'],
['よんて','よんで','よむ → んで']]},
{i:3,lvl:'N5',long:[
"て dan た itu kembar: た adalah て yang vokalnya diganti — て→た, で→だ. のんで → のんだ, たべて → たべた. Kalau te-formmu sudah jalan, bentuk ini gratis, tanpa satu aturan baru pun.",
"Bedanya di kapan dipakai: た adalah lampau versi polos — untuk teman dekat, keluarga, jurnal, caption. Kalimat sopan tetap pakai ました. Selain itu た adalah bahan bangunan pola-pola N4: 〜たことがあります (pernah), 〜たり〜たり (ini-itu), 〜たほうがいい (lebih baik), 〜たら (kalau). Jadi meski terlihat sampingan, bentuk ini paling banyak dipinjam pola lain.",
"Riset pemrosesan (Yi dkk., 2023) menempatkan te/ta sebagai bentuk yang paling cepat dan akurat dipahami learner — persis karena muncul di mana-mana. Semakin banyak kamu membaca dan mendengar bahasa Jepang, bentuk ini mengeras sendiri."],
steps:[
{g:'Semua kelompok: dari te-form, ganti vokal',s:[['のんで','のんだ','','て → た'],['たべて','たべた','','て → た'],['いって','いった','','で → だ'],['かって','かった','','て → た'],['たべる','たべ','た','ichidan: buang る + た'],['する','し','た',''],['くる','き','た','']]}],
mist:[
['たべった','たべた','ichidan tidak pernah gemini っ'],
['のんででした','のみました','sopan: kembali ke ました, bukan て+でした']]},
{i:4,lvl:'N5',long:[
"Bentuk ない adalah versi polos dari 『tidak』. Di percakapan santai dia langsung dipakai: いかない (gak pergi). Di kalimat sopan dia jadi bahan pola: 〜ないでください (tolong jangan), 〜なければなりません (harus), 〜ないほうがいい (lebih baik jangan). Kelompok pola lain juga menunggu di punggungnya.",
"Riset menarik: dalam studi pemrosesan konjugasi (Yi dkk., 2023), bentuk ない punya tingkat kesalahan paling tinggi kedua (15.8%) — artinya kalau kamu sering slip di sini, itu memang titik terlicin, bukan tanda kamu lambat. Tamengnya cuma satu hafalan: ekor godan pindah ke baris-a, dan う berubah jadi わ, bukan あ (かう → かわない). Penulisan わ ini warisan bunyi kuno; simpan sebagai kasus khusus.",
"Dua pengecualian yang harus ditanam sejak sekarang: ある → ない (bukan あらない) dan いく → いかない (biasa saja — jangan ikut-ikutan te-form)."],
steps:[
{g:'Kelompok 1 — godan: ujung pindah ke baris-a',s:[['のむ','のま','ない','む → ま'],['かう','かわ','ない','u → わ (bukan かあ!)'],['わかる','わから','ない','る → ら'],['かく','かか','ない','く → か'],['はなす','はなさ','ない','す → さ'],['いく','いか','ない','biasa saja']]},
{g:'Kelompok 2 — ichidan',s:[['たべる','たべ','ない','buang る'],['みる','み','ない','']]},
{g:'Kelompok 3 — fukisoku',s:[['する','し','ない',''],['くる','こ','ない','hafal: vokal e → o']]}],
mist:[
['かあない','かわない','u → わ, bukan あ'],
['わかるない','わからない','ekor pindah ke baris-a'],
['たべるない','たべない','ichidan: buang る'],
['あらない','ない','ある spesial: langsung ない']]},
{i:5,lvl:'N5',long:[
"Ambil batang masu (yang sudah kamu kuasai), tempel たい: のみます → のみたい. Selesai. Ingin pergi? いきたい. Ingin makan? たべたい. Bentuk ini favorit pemula karena rasanya langsung berguna untuk menyatakan keinginan sendiri.",
"Perhatikan perilakunya: setelah jadi たい, dia berlaku seperti kata sifat-i — negatifnya たくない, lampau たかった. いきたいです lampau: いきたかったです. Partikel objeknya longgar: すしを/が たべたい — dua-duanya benar, が terasa lebih dekat ke rasa keinginan.",
"Satu batasan halus yang sering di-skip: たい hanya untuk keinginan PENUTUR sendiri (atau pertanyaan ke lawan bicara). Untuk orang ketiga — dia, kakak, pacar — bahasa Jepang memakai bentuk lain: たがっている (N4). Jadi かれは いきたいです terdengar janggal; pakai いきたがっています."],
steps:[
{g:'Semua kelompok: batang masu + たい',s:[['のみます','のみ','たい',''],['たべます','たべ','たい',''],['します','し','たい',''],['きます','き','たい','hafal: くる → き']]}],
mist:[
['たべたいました','たべたいです','たい memakai です (seperti sifat-i), bukan ました'],
['いきたいない','いきたくない','turunannya seperti sifat-i: たくない'],
['かれは たべたいです','かれは たべたがっています','orang ketiga pakai たがる']]},
{i:6,lvl:'N4',long:[
"Ada dua gaya bilang 『bisa melakukan』. Gaya pertama sudah kamu kenal dari Minna I: bentuk kamus + ことができます (ここで およぐことができます). Gaya kedua lebih pendek dan dominan di percakapan: bentuk potensial langsung — のめる, かける, はなせる. Minna II dan Genki memperkenalkan bentuk pendek ini di level N4.",
"Polanya: godan ganti ekor ke baris-e + る (かく → かける); ichidan tempel られる (たべる → たべられる); dan dua pengecualian tetap: する → できる, くる → こられる. Perhatikan ichidan: bentuk potensialnya 100% identik dengan pasifnya (たべられる). Konteks yang membedakan — dan ini sumber tertawaan klasik di kelas bahasa.",
"Konsekuensi partikel: objek yang biasanya を cenderung berubah が: にほんごを はなします → にほんごが はなせます. Dan わかる tidak punya bentuk potensial — dia sudah bermakna 『bisa paham』 sejak lahir."],
steps:[
{g:'Kelompok 1 — godan: ujung pindah ke baris-e',s:[['かく','かけ','る','baris-e + る'],['のむ','のめ','る','む → め'],['はなす','はなせ','る','す → せ'],['あそぶ','あそべ','る','ぶ → べ'],['まつ','まて','る','つ → て']]},
{g:'Kelompok 2 — ichidan',s:[['たべる','たべ','られる','+ られる'],['みる','み','られる','']]},
{g:'Kelompok 3 — fukisoku',s:[['する','できる','','hafal'],['くる','こられる','','hafal']]}],
mist:[
['するれる','できる','potensial する = できる'],
['のむれる','のめる','baris-e: む → め'],
['たべれます','たべられます','untuk JLPT pakai bentuk penuh (たべれる itu gaya kasual, ら抜き)']]},
{i:7,lvl:'N5',long:[
"Dua rasa mengajak. 〜ませんか = 『maukah …?』 — sopan, menggantung pilihan di tangan lawan bicara; cocok untuk undangan yang belum pasti. 〜ましょう = 『ayo …』 — asumsinya sudah sepaham; cocok untuk teman atau saat kamu yakin dia mau. 〜ましょうか punya rasa ketiga: tawaran bantuan — もちましょうか = mau saya bawakan?",
"Keduanya lahir dari batang masu: buang ます, tempel ませんか atau ましょう. Karena itu kalau masu-mu lancar, ajakanmu juga langsung lancar — tidak ada aturan baru.",
"Bonus budaya: kalau perlu menolak dengan sopan, orang Jepang jarang bilang いいえ. Cukup すみません、ちょっと… (maaf, agak…) — lawan bicara langsung paham."],
steps:[
{g:'Semua kelompok: batang masu + akhiran ajakan',s:[['いきます','いき','ませんか','maukah pergi?'],['いきます','いき','ましょう','ayo pergi'],['たべます','たべ','ましょうか','mau saya ajak/tawarkan makan?']]}],
mist:[
['いきますませんか','いきませんか','buang ます dulu'],
['のみましょうです','のみましょう','ajakan tidak perlu です']]},
{i:8,lvl:'N5',long:[
"te-form + います menghasilkan pola yang di buku teks disebut punya tiga makna, tapi di kehidupan sehari-hari kamu akan merasakannya sebagai dua: (1) sedang berlangsung — いま あめが ふっています (hujan sedang turun); (2) keadaan yang menempel sampai sekarang — けっこんしています (sudah menikah, dan statusnya masih itu), とうきょうで はたらいています (bekerja di Tokyo).",
"Kasus (2) inilah yang paling sering salah oleh pemula Indonesia. 『Adik saya menikah』 yang kamu maksud biasanya bukan laporan acara lima menit yang lalu, tapi status — maka Jepangnya いもうとは けっこんしています, bukan けっこんします. Riset analisis kesalahan pada learner ber-L1 Indonesia (Haristiani dkk., 2021) menemukan titik error tertinggi justru di penggunaan te-iru: bahasa kita tidak menandai 『sedang / keadaan』 pada kata kerja, jadi naluri kita memang belum terlatih. Pelan-pelan, ini bisa dibiasakan.",
"Trik cepat memilih: kalau versi bahasa Indonesianya terasa seperti 『sedang …』 atau status yang masih berlaku (menikah, tinggal di, punya) → pakai ています. Kalau laporan kejadian berjangka (kemarin makan sushi) → cukup ました. Dan di percakapan cepat, います sering dicrotok: たべています → たべてます."],
steps:[
{g:'Semua kelompok: te-form dulu, baru います',s:[['たべる','たべて','います',''],['のむ','のんで','います',''],['する','して','います',''],['ふる','ふって','います','hujan turun = ふっています']]}],
mist:[
['たべますいます','たべています','wajib lewat te-form'],
['ねっています','ねています','ねる → ねて (buang る)'],
['けっこんします。','けっこんしています。','untuk status, pakai ています']]},
{i:9,lvl:'N4',long:[
"た + ことがあります = 『pernah melakukan』 — pengalaman yang dihitung sepanjang hidup sampai hari ini. にほんへ いったことがあります = pernah ke Jepang. Negatifnya たことがありません = belum pernah. Bentuknya khas, jadi sering keluar di kuis dan soal N4.",
"Batas pentingnya: pola ini untuk pengalaman yang punya 『jarak waktu』 — pernah/tidak pernah dari dulu sampai kini. Pengalaman baru-baru ini tidak pakai ini: kemarin pergi cukup きのう いきました. Dan bentuknya tidak berubah ke lampau: たことがありました itu salah — waktunya sudah disimpan di makna 『pernah』.",
"Dalam percakapan, pertanyaan favoritnya adalah 〜たことがありますか: すしを たべたことが ありますか? — cara paling natural menggali pengalaman lawan bicara."],
steps:[
{g:'Semua kelompok: た-form + ことがあります',s:[['いきます','いった','ことがあります','た-form dulu'],['たべる','たべた','ことがあります',''],['する','した','ことがあります','']]}],
mist:[
['たべますことがあります','たべたことがあります','wajib た-form, bukan masu'],
['いったことがありました','いったことがあります','akhirannya tetap あります']]},
{i:10,lvl:'N5',long:[
"Tiga kalimat wajib sehari-hari, dan semuanya ringan karena bahan-bahannya sudah kamu punya: 〜てもいいですか (boleh …? — dari te-form), 〜てはいけません (dilarang … — juga dari te-form), 〜ないでください (tolong jangan … — dari ない-form). Perhatikan: bahan menentukan rasa. Izin pakai te-form, larangan pakai ない-form.",
"Di jalanan, stasiun, dan gedung Jepang, rambu hampir selalu memakai dua pola ini — 〜てはいけません untuk larangan tegas, 〜ないでください untuk permintaan halus. Kalau kamu bisa membaca te-form dan ない-form dengan lancar, kamu bisa membaca sebagian besar rambu di Jepang.",
"Bentuk kewajiban 〜なければなりません (harus) juga tinggal di sekitar ない-form, dengan logika yang menarik: なければ = 『kalau tidak …』 → kalau tidak lakukan, tidak baik → 『harus』. Bahasa Jepang sering membangun makna dari negatif-berantai seperti ini."],
steps:[
{g:'Semua kelompok: pilih bahan sesuai maksud',s:[['いきます','いって','もいいですか','izin: te-form + もいい'],['のむ','のんで','はいけません','larangan: te-form + はいけません'],['あける','あけないで','ください','jangan: ない-form + でください'],['する','しなければ','なりません','harus: ない-form turunannya']]}],
mist:[
['あけますもいいですか','あけてもいいですか','izin lewat te-form'],
['たべないてもいいですか','たべてもいいですか','izin pakai te-form, bukan nai-form']]},
{i:11,lvl:'N4',long:[
"Pasif membalik kalimat: yang jadi subjek bukan pelaku, tapi yang menerima aksi. こどもが ほんを よみます (anak membaca buku) → ほんが こどもに よまれます (buku dibaca oleh anak). Pola bentuk: godan baris-a + れる, ichidan + られる, する → される, くる → こられる.",
"Di percakapan nyata, pasif paling sering dipakai untuk dua rasa: (1) fakta netral — この ほんは たくさん よまれています (buku ini banyak dibaca orang); (2) kena masalah atau menerima perlakuan — かばんを ぬすまれました (tas saya dicuri), せんせいに ほめられました (dipuji oleh guru). Untuk rasa 『kena / oleh』, pelakunya ditandai partikel に.",
"Kesamaan bentuk dengan potensial ichidan (たべられる) adalah jebakan terbesar: hanya konteks yang bisa membedakan. Kalimat にくが たべられます bisa berarti 『dagingnya bisa dimakan』 (potensial) atau 『dagingnya dimakan oleh …』 (pasif) — lihat kalimat di sekitarnya."],
steps:[
{g:'Kelompok 1 — godan: baris-a + れる',s:[['のむ','のま','れる',''],['いう','いわ','れる','u → わ'],['かく','かか','れる','']]},
{g:'Kelompok 2 — ichidan',s:[['たべる','たべ','られる','+ られる'],['みる','み','られる','']]},
{g:'Kelompok 3 — fukisoku',s:[['する','される','','hafal'],['くる','こられる','','hafal']]}],
mist:[
['やさいが こどもを たべられました','やさいが こどもに たべられました','pelaku dalam pasif ditandai に'],
['みました（makna di-）','みられました','pasif みる = みられる']]},
{i:12,lvl:'N4',long:[
"Kausatif = 『menyuruh / membiarkan seseorang melakukan』. Ibu menyuruh anak makan sayur: おかあさんは こどもに やさいを たべさせます. Kalimatnya jadi berlapis dua, dan kuncinya dilacak tiga: siapa PENYURUH (subjek), siapa yang DISURUH (ditandai に), apa yang dikerjakan (tetap を).",
"Bentuknya: godan baris-a + せる (のむ → のませる); ichidan + させる; する → させる; くる → こさせる. Untuk verba yang tidak punya objek, yang disuruh bisa ditandai を: こどもを こうえんで あそばせます (membiarkan anak bermain di taman).",
"Nuansa antara 『menyuruh paksa』 dan 『membiarkan』 tidak ditandai bentuk — dibaca dari konteks dan kata di sekitarnya. あそばせます bisa berarti dua-duanya; yang menentukan adalah situasi kalimat."],
steps:[
{g:'Kelompok 1 — godan: baris-a + せる',s:[['のむ','のま','せる',''],['いく','いか','せる',''],['かう','かわ','せる','u → わ']]},
{g:'Kelompok 2 — ichidan',s:[['たべる','たべ','させる','+ させる'],['みる','み','させる','']]},
{g:'Kelompok 3 — fukisoku',s:[['する','させる',''],['くる','こさせる','hafal: こ + させる']]}],
mist:[
['たべせる','たべさせる','ichidan pakai させる'],
['こどもが やさいを たべさせます。','おかあさんは こどもに やさいを …','siapa penyuruh itu subjek kalimat']]},
{i:13,lvl:'N4',long:[
"Gabungan dua bentuk sebelumnya: kausatif lalu pasif = 『disuruh terpaksa melakukan』. Semasa kecil dipaksa makan sayur: やさいを たべさせられました. Bunyinya panjang, tapi polanya teratur — dan bentuk ini jagoan soal di ujian N4: hampir selalu muncul.",
"Godan punya dua bentuk yang dua-duanya benar: penuh 〜させられます (のませられました) dan versi pendek 〜まされる (のまされました) — versi pendek lebih sering di percakapan. Ichidan: させられる. する → させられる; くる → こさせられる.",
"Rasa bahasanya: keluhan, cerita masa kecil, pengalaman tak terhindarkan. Kalau kamu mau mengeluh tentang kerja dengan gaya Jepang asli, bentuk ini sahabatmu: あさから ばんまで しごとを させられました."],
steps:[
{g:'Semua kelompok: kausatif + pasif',s:[['のむ','のませ','られる','gabungan: せる + られる'],['のむ','のま','される','versi pendek godan'],['たべる','たべ','させられる','ichidan'],['する','させられる',''],['くる','こさせられる','']]}],
mist:[
['たべせられました','たべさせられました','ichidan pakai させられる']]},
{i:14,lvl:'N4',long:[
"Bahasa Jepang punya beberapa kata 『kalau』, dan di level N4 kamu perlu dua: 〜たら dan 〜ば. 〜たら lahir dari bentuk た + ら — untuk kejadian tunggal atau 『begitu … sesudahnya』: やすみに なったら、りょこうします (begitu liburan, jalan-jalan). 〜ば lahir dari baris-e — untuk syarat umum: あめが ふれば… (kalau hujan…). Percakapan sehari-hari jauh lebih sering memakai たら.",
"Cara memilih yang gampang: kalau kamumu bicara satu kejadian yang memicu kejadian lain → たら. Kalau bicara aturan umum / syarat → ば. Ada satu lagi, 〜と, untuk 『hukum alam』 (ditekan otomatis bunyi; musim semi datang bunga mekar) — itu biasanya N4-N3, nanti ketemu sendiri.",
"Satu larangan yang sering dikejar guru: jangan tumpuk dua kata sebab dalam satu kalimat — 『たら … から …』 itu ganda. Cukup salah satu."],
steps:[
{g:'Pola たら: dari た-form',s:[['かく → かいた','+','ら','た-form + ら'],['たべる → たべた','+','ら',''],['する','した','ら','']]},
{g:'Pola ば: dari baris-e',s:[['かく','かけ','ば','godan: baris-e + ば'],['たべる','たべ','れば','ichidan: れば'],['する','すれば',''],['くる','くれば','']]}],
mist:[
['ひまだら','ひまだったら','kata benda / na-adj: だったら'],
['あめが ふったら、から、いきます','あめが ふったら、いきます','jangan tumpuk から di belakang たら'],
['のむば','のめば','godan: baris-e, む → め']]}
];
E.forEach(e=>{const f=DFORMS[e.i];if(!f)return;f.lvl=e.lvl;f.long=e.long;f.steps=e.steps;f.mist=e.mist;});
})();
/* --- Render tab Kata Kerja --- */
function renderDoushi(w){
  w.innerHTML=vhead('どうし','Kata Kerja','どうし ・ doushi','Belajar konjugasi mulai dari nol: Panduan jalur belajar N5-N4, anatomi batang-ekor, '+DFORMS.length+' bentuk dengan penjelasan langkah-demi-langkah plus daftar kesalahan umum, mesin konjugasi untuk '+DVERBS.length+' kata kerja, daftar '+KVRB.length+' verba per golongan, dan kuis. Disusun dari metode Genki, Minna no Nihongo, Tae Kim & Tofugu.')+`
  <div class="subtabs" id="dsub">
    <button data-s="panduan" class="${DS.tab==='panduan'?'active':''}">Panduan</button>
    <button data-s="grup" class="${DS.tab==='grup'?'active':''}">Kelompok</button>
    <button data-s="bentuk" class="${DS.tab==='bentuk'?'active':''}">Bentuk &amp; Pola</button>
    <button data-s="mesin" class="${DS.tab==='mesin'?'active':''}">Mesin Konjugasi</button>
    <button data-s="daftar" class="${DS.tab==='daftar'?'active':''}">Daftar Verba</button>
    <button data-s="kuis" class="${DS.tab==='kuis'?'active':''}">Kuis</button>
  </div>
  <div id="dbody"></div>`;
  w.querySelector('#dsub').onclick=e=>{const b=e.target.closest('button');if(!b)return;DS.tab=b.dataset.s;renderView();};
  renderDoushiBody(w.querySelector('#dbody'));
}
function renderDoushiBody(b){({panduan:dPanduan,grup:dGrup,bentuk:dBentuk,mesin:dMesin,daftar:dList,kuis:dKuis}[DS.tab]||dPanduan)(b);}
function dPanduan(b){
  b.innerHTML=`
  <div class="dl-block">
    <h5><span class="dl-num">1</span> Mulai di sini — cara pandang yang benar <span class="vj">まず ここから</span></h5>
    <p class="dl-p">Dalam bahasa Jepang, kata kerja itu <b>mesin kalimat</b>. Dia selalu berdiri di AKHIR kalimat, dan semua info penting menempel padanya: waktu, negasi, kesopanan, sampai niat kamu. Bandingkan dengan bahasa Indonesia: kita bilang 「tidak makan」「sudah makan」「akan makan」 — kata kerjanya tetap 『makan』, yang berubah kata lain di depannya. Di bahasa Jepang, yang berubah justru kata kerjanya sendiri: たべます・たべません・たべました・たべたい.</p>
    <p class="dl-p">Konsekuensinya bagus: begitu kamu paham <b> cara kata kerja berubah (かつよう)</b>, kamu otomatis bisa menyusun 90% kalimat sehari-hari sendiri. Dan aturannya teratur — hanya ada 3 kelompok kata kerja + 2 pengecualian (する・くる). Tidak ada 50 macam akhiran seperti bahasa Spanyol atau Arab.</p>
    <p class="dl-p">Hal yang biasanya bikin pusing sebenarnya cuma satu: mencoba hafal semua bentuk sekaligus tanpa urutan. Di tab ini bentuk-bentuk sudah diurutkan persis seperti buku standar dunia (Genki dan Minna no Nihongo) dan level JLPT — ikuti jalurnya, tidak perlu semua malam ini.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">2</span> Anatomi kata kerja: batang + ekor <span class="vj">ごかん と ごび</span></h5>
    <p class="dl-p">Setiap kata kerja Jepang bisa dipotong jadi dua bagian: <b>BATANG</b> (bagian yang membawa arti) dan <b>EKOR</b> (bagian yang berubah-ubah). Contoh: たべる = たべ (batang) + る (ekor). Seluruh ilmu konjugasi hanya satu kalimat: <b>ganti ekornya, batang tidak pernah disentuh</b>.</p>
    <div class="dl-flow" style="margin:10px 0">
      <span class="fnode">たべる</span><span class="fa">potong →</span>
      <span class="fnode" style="color:var(--blue)">たべ</span><span class="fa">+</span>
      <span class="fnode" style="color:var(--red)">る</span><span class="fa">ganti ekor →</span>
      <span class="fnode" style="color:var(--blue)">たべ</span><span class="fa">+</span>
      <span class="fnode" style="color:var(--red)">ます</span><span class="fa">=</span>
      <span class="fnode">たべます</span>
    </div>
    <p class="dl-p">Tae Kim (penulis guide terkenal dunia) menyarankan satu kebiasaan kecil yang mengubah segalanya: <b>tiap kali ketemu kata kerja baru, potong dia di kepala</b> — か【く】, の【む】, はし【る】. Kalau kebiasaan ini nempel, semua bentuk terasa seperti main ganti ekor, bukan menghafal ulang kata baru.</p>
    <p class="dl-p">Terus kenapa kelompok 1 dijuluki <b>ごだん (godan) = lima baris</b>? Karena ekornya bisa naik-tangga ke 5 baris vokal tabel kana (a-i-u-e-o). Lihat かく yang ekornya く:</p>
    <div class="mtw" style="margin:8px 0"><table class="godaan-t">
      <tr><th>Baris</th><th>Hasil</th><th>Bentuk apa</th></tr>
      <tr><td>baris-i</td><td><span class="hi">かき</span>ます</td><td style="font-family:'Plus Jakarta Sans',sans-serif;font-size:12.5px">sopan (masu)</td></tr>
      <tr><td>baris-a</td><td><span class="hi">かわ</span>ない</td><td style="font-family:'Plus Jakarta Sans',sans-serif;font-size:12.5px">negatif polos</td></tr>
      <tr><td>baris-e</td><td><span class="hi">かけ</span>る</td><td style="font-family:'Plus Jakarta Sans',sans-serif;font-size:12.5px">potensial (bisa)</td></tr>
      <tr><td>baris-o</td><td><span class="hi">かこ</span>う</td><td style="font-family:'Plus Jakarta Sans',sans-serif;font-size:12.5px">ajakan kasual</td></tr>
    </table></div>
    <p class="dl-p">Sebaliknya kelompok 2 dijuluki <b>いちだん (ichidan) = satu baris</b>: ekornya cuma satu langkah — buang る — dan batangnya diam di tempat. たべる・みる・おきる semuanya begitu. Jadi nama kelompoknya sendiri sudah berisi petunjuk cara berubahnya.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">3</span> Jalur belajar — ikuti urutan ini <span class="vj">がくしゅうの じゅんばん</span></h5>
    <p class="dl-p">Urutan di bawah mengikuti buku kelas dunia: <b>Genki I-II</b> (pelajaran 3 → 23) dan <b>Minna no Nihongo</b> (pelajaran 1 → 50) — dua buku yang paling banyak dipakai kelas bahasa Jepang di seluruh dunia, termasuk LBI di Indonesia. Tandanya juga level sasaran JLPT. Aturan mainnya: <b>nempel dulu 3-4 hari tiap bentuk</b> (mainkan Mesin Konjugasi + Kuis), baru naik satu. Jangan loncat — bentuk berikutnya selalu memakai bentuk sebelumnya sebagai bahan.</p>
    <ul class="dl-road">
      <li><span class="road-n">1</span><div><b>Bentuk ます</b> — dasar sopan, gerbang semua bentuk lain <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">2</span><div><b>ません・ました</b> — negatif &amp; lampau, gratis dari ます <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">3</span><div><b>Bentuk て</b> — juara satu; jembatan ke puluhan pola penting <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">4</span><div><b>Bentuk た</b> — lampau polos, gratis dari て <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">5</span><div><b>Bentuk ない</b> — negatif polos; paling sering salah, pelan-pelan <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">6</span><div><b>Bentuk たい</b> — ingin melakukan <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">7</span><div><b>ましょう・ませんか</b> — ajakan &amp; tawaran <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">8</span><div><b>ています</b> — sedang / kebiasaan / keadaan <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">9</span><div><b>Izin &amp; larangan</b> — てもいい・てはいけない・ないでください <span class="lvl-tag lvl-n5">N5</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">10</span><div><b>Potensial</b> — bisa melakukan <span class="lvl-tag lvl-n4">N4</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">11</span><div><b>たことがあります</b> — pernah melakukan <span class="lvl-tag lvl-n4">N4</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">12</span><div><b>Pasif</b> — kena / di- <span class="lvl-tag lvl-n4">N4</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">13</span><div><b>Kausatif</b> — menyuruh / membiarkan <span class="lvl-tag lvl-n4">N4</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">14</span><div><b>Kausatif-pasif</b> — disuruh terpaksa <span class="lvl-tag lvl-n4">N4</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
      <li><span class="road-n">15</span><div><b>ば・たら</b> — kalau / begitu <span class="lvl-tag lvl-n4">N4</span> <button class="btn sm" data-go-sub="bentuk">Buka</button></div></li>
    </ul>
    <p class="dl-p" style="margin-top:8px">Daftar lengkapnya memang ada di tab <b>Bentuk &amp; Pola</b> — sudah urut persis seperti jalur ini. Kamu sedang di mana? Kalau baru berhenti di bentuk て, itu normal — て-form memang gerbang besar menuju N4.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">4</span> Cara latihan yang terbukti riset <span class="vj">れんしゅうほう</span></h5>
    <p class="dl-p"><b>Aturan dulu, baru latihan.</b> Studi 2024 (Akçin, Journal of Language Teaching) membandingkan dua cara belajar struktur rumit seperti konjugasi: yang diberi ATURAN eksplisit lalu latihan terarah, vs yang cuma dibombardir contoh tanpa penjelasan. Hasilnya: kelompok yang paham aturannya menang telak dalam tes pemakaian. Jadi jadwal idealnya: baca penjelasan bentuk di tab Bentuk &amp; Pola (5 menit) → langsung main Mesin Konjugasi (10 menit) → kuis (5 menit).</p>
    <p class="dl-p"><b>Yang sering muncul paling cepat nempel.</b> Riset dengan pengukuran milidetik (Yi dkk., 2023, Heliyon) menemukan bentuk te/ta dan masu paling cepat diproses otak — karena paling sering muncul di semua materi. Sebaliknya bentuk ない paling sering salah (error rate tertinggi di studi itu). Artinya: kalau ない-form terasa susah, kamu tidak sendirian dan tidak bodoh — itu memang bentuk paling licin. Latihan dia ekstra.</p>
    <p class="dl-p"><b>Ulang dengan jeda yang makin melebar.</b> Meta-analisis Cepeda dkk. (2006, Psychological Bulletin — 317 eksperimen!) menunjukkan review jeda 1 hari → 3 hari → 1 minggu jauh lebih nempel daripada mengulang 5× di hari yang sama. Praktik: belajar hari ini → cek besok → cek 3 hari lagi → cek minggu depan. Kuis di tab ini + flashcard di tab Kotoba sudah mendukung pola ini.</p>
    <p class="dl-p"><b>Tes diri, jangan cuma baca ulang.</b> Eksperimen klasik Roediger &amp; Karpicke (2006): kelompok yang berlatih MENGINGAT (diuji) ingat 61% materi seminggu kemudian; yang cuma membaca ulang cuma 40% — padahal mereka merasa paling paham. Makanya kuis di sini bukan hiasan: 10 menit/hari efeknya jauh di atas membaca ulang catatan.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">5</span> Tiga jebakan favorit pemula <span class="vj">おとしあな</span></h5>
    <p class="dl-p"><b>(1) Mencampur kelompok.</b> かえる (pulang) itu kelompok 1, jadi negatifnya かえらない — bukan かえない. Kata kerja yang bunyi sebelum る-nya -i/-e tapi ternyata godan (帰る・走る・入る・知る) adalah jebakan paling klasik; daftar lengkapnya ada di tab <b>Kelompok</b>.</p>
    <p class="dl-p"><b>(2) Tempel mentah.</b> かく + ます = かくます ❌. Kata kerja godan tidak pernah menerima akhiran apa pun dalam bentuk kamusnya — ekornya harus "naik" dulu: かきます. Kalau hasil konjugasimu terasa lecek saat dibaca, kemungkinan besar ekornya belum diganti.</p>
    <p class="dl-p"><b>(3) Pasif vs potensial ichidan.</b> たべられる punya dua arti: 'bisa dimakan' (potensial) dan 'dimakan' (pasif) — bentuknya sama persis. Bahasa Jepang sendiri asyik menyebut たべれる (versi pendek, tanpa ら) dalam obrolan santai; untuk ujian JLPT tetap pakai bentuk penuh たべられる.</p>
  </div>
  <div class="srcbox"><b>SUMBER &amp; REFERENSI — panduan ini disusun dari sumber-sumber ternama berikut</b>
    Tae Kim, Guide to Japanese — <a href="https://guidetojapanese.org/learn/grammar/verbs" target="_blank" rel="noopener">guidetojapanese.org/learn/grammar/verbs</a><br>
    Tofugu, Verb Conjugation Groups — <a href="https://www.tofugu.com/japanese-grammar/verb-conjugation-groups" target="_blank" rel="noopener">tofugu.com/japanese-grammar/verb-conjugation-groups</a><br>
    Tofugu, Te-form — <a href="https://www.tofugu.com/japanese-grammar/te-form" target="_blank" rel="noopener">tofugu.com/japanese-grammar/te-form</a><br>
    Japan Society, Lesson 17: Te-form Conjugation — <a href="https://japansociety.org/news/japanese-language-lesson-17-te-form-conjugation" target="_blank" rel="noopener">japansociety.org · te-form lesson</a><br>
    GENKI Grammar Index (St. Olaf College) — <a href="https://wp.stolaf.edu/japanese/grammar-index/genki-i-ii-grammar-index" target="_blank" rel="noopener">wp.stolaf.edu/japanese · genki index</a><br>
    Yi, X. dkk. (2023). Heliyon 9(5): e15820 — <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10165400" target="_blank" rel="noopener">pmc.ncbi.nlm.nih.gov/articles/PMC10165400</a><br>
    Haristiani dkk. (2021). ICOLLITE, Atlantis Press — <a href="https://www.atlantis-press.com/proceedings/icollite-21/125963406" target="_blank" rel="noopener">atlantis-press.com · te-iru error analysis</a><br>
    Akçin, D. C. (2024). Journal of Language Teaching 4(3) — <a href="https://jlt.ac/home/article/view/93" target="_blank" rel="noopener">jlt.ac/home/article/view/93</a>
  </div>`;
  b.querySelectorAll('[data-go-sub]').forEach(el=>el.onclick=()=>{DS.tab=el.dataset.goSub;renderView();});
}
function dGrup(b){
  b.innerHTML=`
  ${DGROUPS.map(g=>`
  <div class="md-pat">
    <h4>${esc(g.name)} <span class="tag">${esc(g.sub)}</span></h4>
    <p class="md-id" style="margin:4px 0 0">${esc(g.d)}</p>
    <div class="md-pola">${g.pola.map(x=>esc(x)).join('\n')}</div>
    <div class="dgrp-v">${g.v.map(kk=>{const vv=DVERBS.find(x=>x.k===kk&&x.g===g.g);return vv?`<button class="chip dvchip" data-v="${esc(vv.k)}" data-g="${vv.g}">${esc(vv.k)}<span class="dvchip-m">${esc(vv.m)}</span></button>`:''}).join('')}</div>
  </div>`).join('')}
  <div class="group-desc"><b>Cara cepat nentuin kelompok:</b><br>
  1. Bentuk kamus TIDAK berakhir る（かく、のむ、はなす）？ Pasti Kelompok 1.<br>
  2. Berakhir る? Dengarkan bunyi SEBELUM る: bunyi -i / -e → biasanya Kelompok 2（たべる、みる）. Bunyi -a / -u / -o → pasti Kelompok 1（まつ、よむ）.<br>
  3. する・くる・kata benda + する（べんきょうする）→ Kelompok 3.<br>
  Hati-hati: ada kata kerja Kelompok 1 yang bunyi sebelum る-nya -i/-e juga — cek daftar jebakan di bawah!</div>
  <div class="md-pat">
    <h4>${ic('swords')} Kata kerja jebakan — jangan tertukar!</h4>
    <p class="md-id" style="margin:4px 0 10px">Bunyinya mirip kelompok 2, tapi aslinya kelompok 1 (atau sebaliknya). Bedakan dari konteks, lalu hafalin yang sering muncul.</p>
    <div class="mtw"><table class="mt">
      <tr><th>Kata kerja</th><th>Arti</th><th>Grup</th><th>Kuncinya</th></tr>
      ${DTRAPS.map(t=>`<tr><td class="mkj">${esc(t[0])} <span class="spk" data-say="${esc(t[0].replace(/（[^）]*）/g,''))}" title="Dengar">${ic('vol')}</span></td><td style="font-size:13px">${esc(t[1])}</td><td style="text-align:center;font-weight:800">${t[2]}</td><td class="md-id">${esc(t[3])}</td></tr>`).join('')}
    </table></div>
  </div>`;
  b.querySelectorAll('.dvchip').forEach(c=>c.onclick=()=>{
    DS.vi=DVERBS.findIndex(x=>x.k===c.dataset.v&&x.g===+c.dataset.g);
    DS.tab='mesin';renderView();
  });
}
function dBentuk(b){
  const LVL=e=>e?`<span class="lvl-tag ${e==='N5'?'lvl-n5':'lvl-n4'}">Sasaran ${e}</span>`:'';
  b.innerHTML=DFORMS.map((f,i)=>{
    const long=(f.long||[]).map(p=>`<p class="dl-p">${esc(p)}</p>`).join('');
    const steps=(f.steps||[]).map(g=>`
      <div style="margin:12px 0 4px;font-weight:800;font-size:13px;letter-spacing:.2px">${esc(g.g)}</div>
      ${g.s.map(r=>`<div class="dl-step"><span class="from">${esc(r[0])}</span><span class="arr">→</span><span class="stem">${esc(r[1])}</span>${r[2]?`<span class="suf">${esc(r[2])}</span>`:''}${r[3]?`<span class="note">${esc(r[3])}</span>`:''}</div>`).join('')}`).join('');
    const mist=(f.mist&&f.mist.length)?`<div class="mist"><div class="mt">SERING SALAH — Waspada yang ini</div>${f.mist.map(m=>`<div class="mist-row"><span class="mist-x">${esc(m[0])}</span><span class="arr" style="color:var(--ink2);font-family:'Plus Jakarta Sans',sans-serif">→</span><span class="mist-o">${esc(m[1])}</span>${m[2]?`<span class="mist-note">${esc(m[2])}</span>`:''}</div>`).join('')}</div>`:'';
    return `
  <div class="md-pat dfold ${i===0?'open':''}">
    <h4>${esc(f.t)} <span class="tag">${esc(f.jp)}</span>${LVL(f.lvl)}</h4>
    <div class="dfold-body" ${i===0?'':'hidden'}>
      ${long||`<p class="md-id" style="margin:4px 0 8px">${esc(f.d)}</p>`}
      ${steps}
      <div class="md-pola" style="margin-top:12px">${f.r.map(x=>esc(x)).join('\n')}</div>
      ${f.ex.map(e=>`<div class="md-ex"><div class="jp">${esc(e[0])} <span class="spk" data-say="${esc(e[0])}" title="Dengar">${ic('vol')}</span></div><div class="id">${esc(e[2])} <span style="color:var(--ink2)">· ${esc(e[1])}</span></div></div>`).join('')}
      ${mist}
      ${f.n?`<div class="pnote"><b>CATATAN</b>${esc(f.n)}</div>`:''}
    </div>
  </div>`;}).join('');
  b.querySelectorAll('.dfold h4').forEach(h=>h.onclick=()=>{const c=h.parentElement,o=c.classList.toggle('open');c.querySelector('.dfold-body').hidden=!o;});
}
function dDetail(v){
  const c=dConj(v),rom=kRomaji;
  const secs=[
   ['SOPAN — buat ngobrol formal',[
     ['Bentuk ます',c.masu,'sekarang / akan datang'],
     ['ません',c.masen,'tidak'],
     ['ました',c.mashita,'sudah (lampau)'],
     ['ませんでした',c.masendeshita,'tidak (lampau)'],
     ['ましょう',c.mashou,'ayo / mau saya…'],
     ['ませんか',c.masenka,'maukah …? (ajakan)']]],
   ['POLOS — buat teman dekat & bahan pola',[
     ['Bentuk kamus',c.jisho,'bentuk asli kamus'],
     ['て形',c.te,'tolong / sedang / menyambung'],
     ['た形',c.ta,'lampau polos / pernah'],
     ['ない形',c.nai,'tidak (polos)'],
     ['たい形',c.tai,'ingin …'],
     ['ています',c.teiru,'sedang / kebiasaan / keadaan']]],
   ['TAMBAHAN — kemampuan & suara pasif',[
     ['Potensial',c.kanou,'bisa melakukan'],
     ['ことができます',c.jikan,'versi formal dari "bisa"'],
     ['Pasif れる',c.ukemi,'kena / di-…'],
     ['Kausatif せる',c.shieki,'menyuruh / membiarkan'],
     ['Kausatif-pasif',c.cp,'disuruh (terpaksa)']]],
   ['LANJUTAN — bentuk kasual',[
     ['Perintah',c.meirei,'…lah! (kasar)'],
     ['Volisional',c.ishi,'mari kita … (kasual)'],
     ['ば形',c.ba,'kalau (syarat)']]]
  ];
  let rows='';
  secs.forEach(s=>{
    const rr=s[1].filter(x=>x[1]);
    if(!rr.length)return;
    rows+=`<tr><td colspan="3" class="dsec">${esc(s[0])}</td></tr>`;
    rows+=rr.map(x=>`<tr><td class="dfr">${esc(x[0])}<div class="dfrn">${esc(x[2])}</div></td><td class="mkj">${esc(x[1])} <span class="spk" data-say="${esc(x[1])}" title="Dengar">${ic('vol')}</span></td><td class="md-id">${esc(rom(x[1]))}</td></tr>`).join('');
  });
  return `<div class="md-panel">
    <div class="dvhead">
      <div class="dvbig">${esc(v.k)}</div>
      <div style="flex:1;min-width:150px">
        <div style="font-weight:800">${esc(v.m)}</div>
        <div class="muted">${esc(rom(v.k))}</div>
        <span class="tag" style="display:inline-block;margin-top:5px">${esc(dGLabel(v.g))}</span>
      </div>
    </div>
    <div class="pex" style="margin-bottom:14px">
      <div class="pj" style="font-size:16px">${esc(v.ex[0])} <button class="iconbtn spk" data-say="${esc(v.ex[0])}" title="Dengar">${ic('vol')}</button></div>
      <div class="pr">${esc(v.ex[1])}</div>
      <div class="pf"><span>${esc(v.ex[2])}</span></div>
    </div>
    <div class="mtw"><table class="mt">${rows}</table></div>
  </div>`;
}
function dMesin(b){
  b.innerHTML=`
  <div class="md-panel" style="padding:12px 14px">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <input class="md-inp" id="d-q" placeholder="Cari kata kerja / arti… (mis. のむ / minum)" value="${esc(DS.q||'')}" autocomplete="off">
      <span class="md-cnt" id="d-cnt"></span>
    </div>
    <div class="chips" id="d-chips" style="margin-top:10px;max-height:136px;overflow:auto"></div>
  </div>
  <div id="d-detail"></div>`;
  const inp=b.querySelector('#d-q'),chips=b.querySelector('#d-chips'),cnt=b.querySelector('#d-cnt'),det=b.querySelector('#d-detail');
  function cur(){
    const q=(DS.q||'').toLowerCase();
    return DVERBS.map((v,i)=>({v,i})).filter(r=>!q||r.v.k.includes(q)||r.v.m.toLowerCase().includes(q)||kRomaji(r.v.k).toLowerCase().includes(q));
  }
  function drawChips(){
    const l=cur();
    cnt.textContent=l.length+' / '+DVERBS.length+' kata kerja';
    chips.innerHTML=l.map(r=>`<button class="chip ${DS.vi===r.i?'active':''}" data-vi="${r.i}">${esc(r.v.k)}</button>`).join('')||'<span class="muted">Tidak ketemu — coba kata lain.</span>';
  }
  function drawDetail(){
    const v=DVERBS[DS.vi];
    det.innerHTML=v?dDetail(v):`<div class="group-desc">Pilih salah satu kata kerja di atas — semua bentuknya (dari ます sampai kausatif-pasif) langsung disusun otomatis, lengkap dengan cara baca dan tombol suara.</div>`;
  }
  inp.oninput=()=>{DS.q=inp.value;drawChips();};
  chips.onclick=e=>{const c=e.target.closest('.chip');if(!c)return;DS.vi=+c.dataset.vi;drawChips();drawDetail();};
  drawChips();drawDetail();
}
function dKuis(b){
  b.innerHTML=`<div class="panel">
    <h3>${ic('swords')} Kuis Konjugasi <span class="vj">かつよう クイズ</span></h3>
    <p class="psub">10 soal acak: kelompok kata kerja, bentuk て・た・ない・ます, dan arti. Salah langsung ada pembahasannya. Tiap jawaban benar = +12 XP.</p>
    <button class="btn red" id="dq-start">${ic('play')} Mulai Kuis</button>
  </div>
  <div id="dquiz"></div>`;
  b.querySelector('#dq-start').onclick=()=>runQuiz(b.querySelector('#dquiz'),{questions:buildDoushiQuiz(),regenerate:buildDoushiQuiz,xpEach:12});
}
function dDistract(fn,ok,v,pool){
  const out=[];
  const cand=shuffle([dStem(v)+'って',dStem(v)+'んで',dStem(v)+'して',dStem(v)+'いて',dStem(v)+'んだ',dStem(v)+'った',dStem(v)+'らない',dStem(v)+'たい',v.k+'ます',dTe(v)+'ました']);
  cand.forEach(x=>{if(x!==ok&&out.length<3&&!out.includes(x))out.push(x);});
  let i=0;
  while(out.length<3&&i<pool.length){const f=fn(pool[i++]);if(f&&f!==ok&&!out.includes(f))out.push(f);}
  return out;
}
function buildDoushiQuiz(){
  const pool=shuffle(DVERBS.slice());
  const types=['grup','te','masu','arti','nai','grup','ta','te','arti','nai'];
  return types.map((t,i)=>{
    const v=pool[i%pool.length];
    if(t==='grup'){
      const opts=['Kelompok 1 (ごだん)','Kelompok 2 (いちだん)','Kelompok 3 (ふきそく)'];
      return{q:`<span class="kq">${esc(v.k)}</span>`,sub:'Kelompok berapa kata kerja ini?',opts,a:v.g-1,note:dGroupNote(v)};
    }
    if(t==='arti'){
      const wrongs=shuffle(DVERBS.filter(x=>x.m!==v.m)).slice(0,3).map(x=>x.m);
      const opts=shuffle([v.m,...wrongs]);
      return{q:`<span class="kq">${esc(v.k)}</span>`,sub:'Apa artinya?',opts,a:opts.indexOf(v.m),note:v.k+' = '+v.m+'. Contoh: '+v.ex[2]};
    }
    const cfg={te:['て形',dTe],ta:['た形',dTa],nai:['ない形',dNai],masu:['ます形',x=>dStem(x)+'ます']}[t];
    const ok=cfg[1](v);
    const wrongs=dDistract(cfg[1],ok,v,pool.filter(x=>x.k!==v.k));
    const opts=shuffle([ok,...wrongs]);
    return{q:`<span class="kq">${esc(v.k)}</span>`,sub:'Bentuk '+cfg[0]+'-nya?',opts,mnc:true,a:opts.indexOf(ok),note:dFormNote(v,cfg[0])};
  });
}
/* daftarkan tab Kata Kerja */
VIEWS.doushi={jp:'どうし',label:'Kata Kerja',render:renderDoushi};

/* =================== VIEW: KYOUSOU (KOMPETISI) =================== */
let sp=null;
const SPK={src:'mix'};
const SP_MODES=[['hiragana','Hiragana saja'],['katakana','Katakana saja'],['mix','Kana Campur'],['kotoba','Kotoba N5']];
const PH=uniqR(kanaSet('hiragana','all'));
const PKK=uniqR(kanaSet('katakana','all'));
const PMIX=uniqR([...kanaSet('hiragana','all'),...kanaSet('katakana','all')]);
function renderKyousou(w){
  w.innerHTML=vhead('きょうそう','Kompetisi','きょうそう','Sprint 60 detik: pilih sumber soal (hiragana / katakana / campuran), jawab sebanyak mungkin, panen combo, dan kejar rival-rival di papan peringkat.')+`
  <div class="ky-grid">
    <div class="panel" id="spbox"></div>
    <div>
      <div class="panel">
        <h3>${ic('trophy')} Papan Peringkat</h3>
        <div id="lb"></div>
        <div class="lbfoot"><button class="btn sm" id="lbreset">Reset skor</button></div>
      </div>
      <p class="kynote">Rival di papan ini juga "rajin berlatih" — skornya bisa naik kapan saja kalau lo lengah. Jaga posisi!</p>
    </div>
  </div>`;
  renderLB(w);
  renderSprintIdle(w);
  w.querySelector('#lbreset').onclick=()=>{
    showModal(`
      <h3 style="font-size:22px">Reset papan peringkat?</h3>
      <p class="rsub">Semua skor (termasuk rival) akan kembali ke awal.</p>
      <div class="mrow">
        <button class="btn red" id="mok">Ya, reset</button>
        <button class="btn" id="mcl">Batal</button>
      </div>`);
    document.getElementById('mok').onclick=()=>{
      sv('lb',[]);
      store.bots=BOTS.map(b=>({name:b.name,score:b.base}));sv('bots',store.bots);
      closeModal();renderView();toast('Papan peringkat direset');
    };
    document.getElementById('mcl').onclick=closeModal;
  };
}
function renderLB(w){
  const entries=[...store.bots.map(b=>({name:b.name,score:b.score})),...ls('lb',[])];
  entries.sort((a,b)=>b.score-a.score);
  w.querySelector('#lb').innerHTML=entries.slice(0,10).map((e,i)=>`
    <div class="lbrow ${e.me?'me':''}">
      <div class="lbrank">${i<3?i+1:i+1}</div>
      <b class="lbname">${esc(e.name)}${e.me?' (kamu)':''}</b>
      <span class="lbdots"></span>
      <b>${e.score}</b>
    </div>`).join('');
}
function renderSprintIdle(w){
  const box=w.querySelector('#spbox');
  box.innerHTML=`
    <h3>${ic('clock')} Sprint 60 Detik <span class="vj">60びょうチャレンジ</span></h3>
    <div class="toolbar" style="margin-bottom:12px">
      <span class="tlab">Sumber soal</span>
      <div class="chips" id="spchips">${SP_MODES.map(([v,l])=>`<button class="chip ${SPK.src===v?'active':''}" data-src="${v}">${l}</button>`).join('')}</div>
    </div>
    <div class="rule"><span class="rj">1</span><div><b>60 detik.</b> Soal muncul terus sesuai sumber yang lo pilih di atas.</div></div>
    <div class="rule"><span class="rj">2</span><div><b>Combo.</b> 3 benar beruntun → skor ×2, 6 beruntun → ×3. Salah sekali, combo hangus.</div></div>
    <div class="rule"><span class="rj">3</span><div><b>XP.</b> Setengah dari skor akhir jadi XP.</div></div>
    <div class="rule"><span class="rj">4</span><div><b>Papan peringkat.</b> Skor langsung tercatat di papan.</div></div>
    <div class="spbest">Rekor pribadi: <b>${store.best}</b> poin</div>
    <button class="btn red" id="spstart" style="font-size:16px;padding:14px 26px">${ic('play')} MULAI — かいし</button>`;
  box.querySelector('#spchips').onclick=e=>{
    const x=e.target.closest('.chip');if(!x)return;
    SPK.src=x.dataset.src;renderView();
  };
  box.querySelector('#spstart').onclick=startSprint;
}
function startSprint(){
  sp={t:60,score:0,combo:0,maxCombo:0,maxMult:1,ok:0,ng:0,done:false,cur:null};
  renderSprintRun();
  sp.timer=setInterval(spTick,100);
  spQ();
}
function renderSprintRun(){
  const box=document.getElementById('spbox');
  box.innerHTML=`
    <div class="sptop">
      <div class="sptimer" id="sptimer">60<small>s</small></div>
      <div class="spmid"><div class="spscore">SKOR</div><div class="spnum" id="spnum">0</div></div>
      <div id="spcombo"></div>
    </div>
    <div class="tbar"><i id="spbar" style="width:100%"></i></div>
    <div class="spprompt" id="spprompt"></div>
    <div class="spq" id="spq"></div>
    <div class="qopts" id="spopts"></div>`;
}
function spTick(){
  if(!sp||sp.done)return;
  const tEl=document.getElementById('sptimer');
  if(!tEl){clearInterval(sp.timer);return;}
  sp.t-=0.1;
  if(sp.t<=0){sp.t=0;endSprint();return;}
  tEl.innerHTML=Math.ceil(sp.t)+'<small>s</small>';
  document.getElementById('spbar').style.width=(sp.t/60*100)+'%';
}
function spBuildQ(){
  if(SPK.src==='kotoba'){
    const x=K5[(Math.random()*K5.length)|0];
    const ds=new Set();
    let guard=0;
    while(ds.size<3&&guard++<200){const y=K5[(Math.random()*K5.length)|0];if(y.id!==x.id)ds.add(y.id);}
    const opts=shuffle([x.id,...ds]);
    return{prompt:'APA ARTINYA?',front:`<span>${esc(x.kana)}</span>`,opts,ai:opts.indexOf(x.id)};
  }
  const pool=SPK.src==='hiragana'?PH:SPK.src==='katakana'?PKK:PMIX;
  const k=pool[(Math.random()*pool.length)|0];
  const ds=new Set();
  let guard=0;
  while(ds.size<3&&guard++<300){const x=pool[(Math.random()*pool.length)|0];if(x.r!==k.r)ds.add(x.r);}
  const opts=shuffle([k.r,...ds]);
  const prompt=SPK.src==='hiragana'?'BACA HIRAGANA INI:':SPK.src==='katakana'?'BACA KATAKANA INI:':'APA BACAANNYA?';
  return{prompt,front:`<span>${k.c}</span>`,opts,ai:opts.indexOf(k.r)};
}
function spQ(){
  if(!sp||sp.done)return;
  sp.cur=spBuildQ();
  document.getElementById('spprompt').textContent=sp.cur.prompt;
  document.getElementById('spq').innerHTML=sp.cur.front;
  const opts=document.getElementById('spopts');
  opts.innerHTML=sp.cur.opts.map((o,i)=>`<button class="qopt" data-i="${i}">${o}</button>`).join('');
  const btns=[...opts.children];
  btns.forEach((b,i)=>b.onclick=()=>spAnswer(i,btns));
}
function spAnswer(i,btns){
  if(!sp||sp.done)return;
  btns.forEach(b=>b.disabled=true);
  const q=sp.cur,good=i===q.ai;
  if(good){
    sp.combo++;sp.maxCombo=Math.max(sp.maxCombo,sp.combo);
    const mult=sp.combo>=6?3:sp.combo>=3?2:1;
    sp.maxMult=Math.max(sp.maxMult,mult);
    sp.score+=10*mult;sp.ok++;
    btns[q.ai].classList.add('correct');
  }else{
    sp.combo=0;sp.ng++;
    btns[i].classList.add('wrong');
    btns[q.ai].classList.add('correct');
  }
  document.getElementById('spnum').textContent=sp.score;
  document.getElementById('spcombo').innerHTML=
    sp.combo>=6?'<span class="combo-badge">×3 COMBO</span>':
    sp.combo>=3?'<span class="combo-badge">×2 COMBO</span>':'';
  setTimeout(spQ,good?400:650);
}
function endSprint(){
  if(sp.done)return;
  sp.done=true;clearInterval(sp.timer);
  const xp=Math.floor(sp.score/2);
  const prevBest=store.best;
  if(sp.score>store.best){store.best=sp.score;sv('best',store.best);}
  store.bots.forEach(b=>{if(Math.random()<0.45)b.score+=2+((Math.random()*6)|0);});
  sv('bots',store.bots);
  const lb=ls('lb',[]);
  lb.push({name:store.name,score:sp.score,me:1,ts:Date.now()});
  sv('lb',lb);
  const all=[...store.bots.map(b=>({name:b.name,score:b.score})),...lb];
  all.sort((a,b)=>b.score-a.score);
  const rank=all.findIndex(e=>e.me&&e.score===sp.score)+1;
  if(xp>0)addXP(xp);
  showModal(`
    <div class="rstamp">しゅうりょう</div>
    <div class="rbig">${sp.score}<small> poin</small></div>
    <p class="rsub">${sp.ok} benar · ${sp.ng} salah · combo terbaik ×${sp.maxMult}</p>
    <div class="rxp">${ic('zap')} +${xp} XP ${sp.score>prevBest?'· REKOR BARU!':''}</div>
    <div class="rrank">${ic('trophy')} Peringkat #${rank} di papan peringkat</div>
    <div class="mrow">
      <button class="btn red" id="magain">${ic('re')} Main lagi</button>
      <button class="btn" id="mclose">Tutup</button>
    </div>`);
  document.getElementById('magain').onclick=()=>{closeModal();startSprint();};
  document.getElementById('mclose').onclick=()=>{closeModal();renderView();};
}

/* =================== INIT =================== */
buildNav();
updateHeader();
renderView();

/* ============ blok script #3/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* ===== PWA: service worker + status online ===== */
/* service worker (sw.js) dihapus: cache offline bikin app kadang muat file lama
   dan bisa ganggu banner auto-update. Pembaruan sekarang lewat cek otomatis di index.html. */
window.addEventListener('offline', () => toast('Offline — semua materi tetap bisa dibuka'));
window.addEventListener('online', () => toast('Kembali online'));
   
/* ============ blok script #4/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* ================= BENKYOU V2 — MULTIPLAYER (Supabase) =================
   1) Isi SB_URL & SB_KEY dari Project Settings → API
   2) SQL setup harus sudah dijalankan di Supabase
======================================================================== */
const SB_URL="https://sxehakdsjuszhfjtaeim.supabase.co";
const SB_KEY="sb_publishable_vJDPUKCGoVr6blTrNYuYoQ_IoC3AzW8";
let supa=null,ME=null,progReady=false;
function _svL(k,v){try{localStorage.setItem(lk(k),JSON.stringify(v))}catch(e){}}
document.head.insertAdjacentHTML('beforeend',`<style>
#gate{position:fixed;inset:0;z-index:6000;background:var(--paper);display:none;place-items:center;padding:24px;overflow:auto}
#gate.show{display:grid}
.gwrap{width:min(460px,100%)}
.gbrand{display:flex;gap:12px;align-items:center;justify-content:center;margin-bottom:20px}
.gcard{border:2.5px solid var(--ink);border-radius:18px;background:var(--paper2);padding:26px 24px;box-shadow:8px 8px 0 rgba(37,43,71,.15)}
.gfoot{margin-top:14px;font-size:12px;color:var(--ink2);text-align:center}
.glabel{font-size:11px;font-weight:800;letter-spacing:.8px;color:var(--ink2);text-transform:uppercase;display:block;margin:13px 0 5px}
.gerr{color:var(--red);font-size:12.5px;font-weight:700;min-height:18px;margin:10px 0 0}
.gload{text-align:center;padding:26px 0;color:var(--ink2);font-weight:700}
.gload .gk{font-size:42px;color:var(--blue);font-family:var(--fj);font-weight:800;animation:blink 1.4s infinite;display:block;margin-bottom:8px}
.pillout{border:none;background:rgba(37,43,71,.08);border-radius:99px;width:22px;height:22px;display:grid;place-items:center;cursor:pointer;color:var(--ink);padding:0;margin-left:2px}
.pillout:hover{background:var(--red);color:#fff}
.pillout .ic{width:12px;height:12px}
.live-badge{background:#E9EFFC;border-color:var(--blue);color:var(--blue);animation:blink 1.6s infinite}
@keyframes blink{50%{opacity:.35}}
.mp-inp{width:100%;border:2px solid var(--ink);border-radius:10px;padding:10px 12px;font:inherit;background:var(--paper);color:var(--ink)}
.mp-hint{font-size:12.5px;color:var(--ink2);line-height:1.6}
.mp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}
.mp-code{font-size:44px;font-weight:800;letter-spacing:10px;margin:6px 0 10px;color:var(--blue)}
.mp-badge{display:inline-block;font-size:11px;font-weight:800;border:1.5px solid var(--ink);border-radius:99px;padding:2px 9px;margin-left:6px}
.mp-pl{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px}
.mp-av{width:30px;height:30px;border-radius:50%;background:var(--grad);color:#fff;display:grid;place-items:center;font-weight:800}
.mp-srow{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed var(--line)}
.mp-srow .pts{font-weight:800;color:var(--blue)}
.mp-pod{display:flex;gap:10px;align-items:flex-end;justify-content:center;margin-top:14px}
.mp-pod .p{flex:1;max-width:120px;border:2px solid var(--ink);border-radius:10px;padding:10px 6px;text-align:center}
.mp-pod .p1{padding-top:26px}
</style>`);

/* ==================================================================
   BAGIAN 2 — MODUL SERVER
   LOGIN · PROGRES PER AKUN · LEADERBOARD LIVE · ROOM DI KOMPETISI
================================================================== */
if(window.supabase&&!SB_URL.startsWith("ISI_")){
  try{supa=window.supabase.createClient(SB_URL,SB_KEY);}catch(e){console.error(e);}
}
ICONS.user='<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>';
ICONS.shield='<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>';
ICONS.copy='<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';
ICONS.out='<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>';

/* ==================== A. PROGRES PER AKUN (cloud) ==================== */
let cloudSaveT=null;
function scheduleCloudSave(){if(!supa||!ME)return;clearTimeout(cloudSaveT);cloudSaveT=setTimeout(pushProgress,1200);}
{const _svO=sv;sv=function(k,v){_svO(k,v);scheduleCloudSave();};}
function progressPayload(){return{name:store.name,xp:store.xp,streak:store.streak,lastDay:store.lastDay,known:[...store.known],kwords:[...store.kwords],plan:store.plan,best:store.best,kg:[...store.kg],kgbest:store.kgbest,custom:CUSTOM_WORDS.map(({custom,...x})=>x)};}
let pushErrShown=false;
async function pushProgress(){
  if(!supa||!ME||!progReady)return;
  try{
    const {error}=await supa.from('progress').upsert({user_id:ME.id,data:progressPayload(),updated_at:new Date().toISOString()});
    if(error)throw error;
    pushErrShown=false;
  }catch(e){if(!pushErrShown){pushErrShown=true;toast('Progres belum tersimpan ke server: '+esc(e.message||e));}}
}
/* ganti akun: pakai penyimpanan lokal milik akun itu saja */
function loadStoreFromLocal(){
  store.name=ls('name','Pelajar');store.xp=ls('xp',0);store.streak=ls('streak',0);store.lastDay=ls('lastDay','');
  store.known=new Set(ls('known',[]));store.kwords=new Set(ls('kwords',[]));
  store.plan=ls('plan',[false,false,false,false,false,false,false]);store.best=ls('best',0);
  store.kg=new Set(ls('kg',[]));store.kgbest=ls('kgbest',0);
  applyCustomWords(ls('custom',[]));
}
function blankStoreInMemory(){
  store.name='Pelajar';store.xp=0;store.streak=0;store.lastDay='';store.known=new Set();store.kwords=new Set();
  store.plan=[false,false,false,false,false,false,false];store.best=0;store.kg=new Set();store.kgbest=0;applyCustomWords([]);
}
function switchLocalAccount(uid){
  LS_NS='';
  const legacy={};let hasLegacy=false;
  PROG_KEYS.forEach(k=>{const v=localStorage.getItem('bk_'+k);if(v!==null){legacy[k]=v;hasLegacy=true;}});
  LS_NS=String(uid).replace(/[^a-zA-Z0-9]/g,'').slice(0,12);
  const hasOwn=PROG_KEYS.some(k=>localStorage.getItem(lk(k))!==null);
  /* data lama dari masa sebelum ada akun: diklaim akun pertama yang masuk, sisanya mulai bersih */
  if(!hasOwn&&hasLegacy&&!localStorage.getItem('bk_legacy_owner')){
    try{PROG_KEYS.forEach(k=>{if(legacy[k]!==undefined)localStorage.setItem(lk(k),legacy[k]);});localStorage.setItem('bk_legacy_owner',LS_NS);}catch(e){}
  }
  loadStoreFromLocal();
}
function applyProgress(d){
  if(typeof d.name==='string'&&d.name)store.name=d.name;
  if(Number.isFinite(d.xp))store.xp=d.xp;
  if(Number.isFinite(d.streak))store.streak=d.streak;
  if(typeof d.lastDay==='string')store.lastDay=d.lastDay;
  if(Array.isArray(d.known))store.known=new Set(d.known);
  if(Array.isArray(d.kwords))store.kwords=new Set(d.kwords);
  if(Array.isArray(d.plan)&&d.plan.length===7)store.plan=d.plan;
  if(Number.isFinite(d.best))store.best=d.best;
  if(Array.isArray(d.kg))store.kg=new Set(d.kg);
  if(Number.isFinite(d.kgbest))store.kgbest=d.kgbest;
  if(Array.isArray(d.custom)){applyCustomWords(d.custom);_svL('custom',d.custom);}
  ['name','xp','streak','lastDay','plan','best'].forEach(k=>_svL(k,store[k]));
  _svL('known',[...store.known]);_svL('kwords',[...store.kwords]);
  _svL('kg',[...store.kg]);_svL('kgbest',store.kgbest);
}
function resetLocalProgress(){
  store.name='Pelajar';store.xp=0;store.streak=0;store.lastDay='';store.known=new Set();store.kwords=new Set();
  store.plan=[false,false,false,false,false,false,false];store.best=0;store.kg=new Set();store.kgbest=0;
  ['name','xp','streak','lastDay','plan','best'].forEach(k=>_svL(k,store[k]));_svL('known',[]);_svL('kwords',[]);applyCustomWords([]);_svL('custom',[]);_svL('kg',[]);_svL('kgbest',0);
}
async function pullProgress(){
  if(!supa||!ME)return;
  progReady=false;
  const {data,error}=await supa.from('progress').select('data').eq('user_id',ME.id).maybeSingle();
  if(error)throw error;
  const cloud=data&&data.data&&Object.keys(data.data).length?data.data:null;
  if(cloud&&!(Number.isFinite(cloud.xp)&&store.xp>cloud.xp)){
    applyProgress(cloud);          /* server lebih baru / sama → pakai server */
  }else{                           /* akun baru, atau data lokal akun ini lebih maju → kirim ke server */
    if(store.name==='Pelajar'){store.name=ME.username;_svL('name',store.name);}
    progReady=true;await pushProgress();
  }
  progReady=true;
}
async function mpLoadMe(){
  if(!supa)return null;
  const {data}=await supa.auth.getSession();
  const user=data&&data.session&&data.session.user;
  if(!user){ME=null;return null;}
  let uname=(user.user_metadata&&user.user_metadata.username)||('pemain'+user.id.slice(0,4));
  try{const {data:prof}=await supa.from('profiles').select('username').eq('id',user.id).maybeSingle();if(prof&&prof.username)uname=prof.username;}catch(e){}
  ME={id:user.id,username:uname};return ME;
}
function updateUserPill(){
  const hs=document.querySelector('.hstats');if(!hs)return;
  let p=document.getElementById('pill-user');
  if(!ME){if(p)p.remove();return;}
  if(!p){p=document.createElement('div');p.className='pill';p.id='pill-user';hs.prepend(p);}
  p.innerHTML=`${ic('user')}<b>${esc(ME.username)}</b><button class="pillout" id="btn-logout" title="Keluar akun">${ic('out')}</button>`;
  const b=document.getElementById('btn-logout');
  if(b)b.onclick=async e=>{e.stopPropagation();try{await pushProgress();}catch(x){}progReady=false;await supa.auth.signOut();};
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pushProgress();});
window.addEventListener('beforeunload',()=>pushProgress());

/* ==================== B. LEADERBOARD GLOBAL LIVE ==================== */
let LBCH=null,LBDATA=[],LBTOTAL=0;
function myRankText(){
  const i=LBDATA.findIndex(r=>r.user_id===ME.id);
  return i>=0?`Peringkat kamu: #${i+1} dari ${LBTOTAL} pemain`:'Belum ada skor tercatat';
}
function fillLB(el){
  const rows=LBDATA.slice(0,10);
  el.innerHTML=rows.length?rows.map((e,i)=>`
    <div class="lbrow ${e.user_id===ME.id?'me':''}">
      <div class="lbrank">${i+1}</div>
      <b class="lbname">${esc(e.username)}${e.user_id===ME.id?' (kamu)':''}</b>
      ${e.wins>0?`<span class="lbwin">${e.wins}x juara</span>`:''}
      <span class="lbdots"></span><b>${e.best}</b>
    </div>`).join(''):`<p class="muted" style="padding:8px 0">Belum ada skor — jadilah yang pertama!</p>`;
}
async function lbLoad(){
  if(!supa||!ME)return;
  try{
    const {data,count}=await supa.from('leaderboard').select('user_id,username,best,wins',{count:'exact'}).order('best',{ascending:false}).limit(100);
    LBDATA=data||[];LBTOTAL=count||LBDATA.length;
    const el=document.getElementById('lb');if(el)fillLB(el);
    const meta=document.getElementById('lbmeta');if(meta&&ME)meta.textContent=myRankText();
  }catch(e){}
}
function lbSubscribe(){
  if(!supa)return;
  if(LBCH){try{supa.removeChannel(LBCH);}catch(e){}}
  LBCH=supa.channel('benkyou-live-lb').on('postgres_changes',{event:'*',schema:'public',table:'leaderboard'},()=>lbLoad()).subscribe();
}
async function lbSubmit(score){
  if(!supa||!ME||!Number.isFinite(score)||score<=0)return;
  try{
    const {data:row}=await supa.from('leaderboard').select('best').eq('user_id',ME.id).maybeSingle();
    if(row&&row.best>=score)return;
    await supa.from('leaderboard').upsert({user_id:ME.id,username:store.name,best:score,updated_at:new Date().toISOString()});
  }catch(e){}
}

/* ==================== C. ROOM MULTIPLAYER ==================== */
let MP={channel:null,room:null,host:false,hostId:null,phase:'idle',
  settings:{cat:'h-all',grp:'all',count:10,dur:8},qs:[],qi:0,scores:{},names:{},final:null,
  answers:{},roundPts:{},ansCount:0,qStart:0,qEndsAt:0,myAns:null,reveal:null,curQ:null,timers:[],tick:null};
const KYOTAB={tab:'solo'};
function send(ev,payload){if(MP.channel)MP.channel.send({type:'broadcast',event:ev,payload});}
function mpT(fn,ms){const id=setTimeout(fn,ms);MP.timers.push(id);return id;}
function mpClear(){MP.timers.forEach(clearTimeout);MP.timers=[];if(MP.tick){clearInterval(MP.tick);MP.tick=null;}}
function mpWrap(html){
  const box=document.getElementById('mpbody');
  if(box){box.innerHTML=html;return box;}
  mainEl.innerHTML='';const w=document.createElement('div');w.className='view-anim';w.innerHTML=html;mainEl.appendChild(w);return w;
}
function mpRefresh(){if(cur==='kyousou')renderView();}
function mpBuildQuestions(s){
  const out=[];
  const kotobaQ=()=>{
    const x=K5[(Math.random()*K5.length)|0];
    const ds=shuffle(K5.filter(y=>y.id!==x.id)).slice(0,3).map(y=>y.id);
    const opts=shuffle([x.id,...ds]);
    return {prompt:'APA ARTINYA?',front:x.kana,opts,correct:opts.indexOf(x.id)};
  };
  const kanaQ=()=>{
    const pool=mpKanaPool(s.cat,s.grp||'all');
    const k=pool[(Math.random()*pool.length)|0];
    const seen=new Set([k.r]),ds=[];
    for(const y of shuffle(pool.slice())){if(!seen.has(y.r)){seen.add(y.r);ds.push(y.r);if(ds.length>=3)break;}}
    const opts=shuffle([k.r,...ds]);
    const pr=k.sc==='hiragana'?'BACA HIRAGANA INI:':k.sc==='katakana'?'BACA KATAKANA INI:':'APA BACAANNYA?';
    return {prompt:pr,front:k.c,opts,correct:opts.indexOf(k.r)};
  };
  if(s.cat==='kotoba'){for(let i=0;i<s.count;i++)out.push(kotobaQ());return out;}
  if(s.cat==='all'){for(let i=0;i<s.count;i++)out.push(Math.random()<0.4?kotobaQ():kanaQ());return out;}
  for(let i=0;i<s.count;i++)out.push(kanaQ());
  return out;
}
const MP_GRP=[['seion','Seion'],['dakuon','Dakuon'],['handakuon','Handakuon'],['youon','Yoon'],['dakuhan','Dakuon + Handakuon'],['all','Semua (acak)']];
const MP_CAT=[
 ['h-seion','Hiragana · Seion'],['h-dakuon','Hiragana · Dakuon'],['h-handakuon','Hiragana · Handakuon'],['h-yoon','Hiragana · Yoon'],['h-all','Hiragana · Acak'],
 ['k-seion','Katakana · Seion'],['k-dakuon','Katakana · Dakuon'],['k-handakuon','Katakana · Handakuon'],['k-yoon','Katakana · Yoon'],['k-all','Katakana · Acak'],
 ['mix','Kana Campur'],['kotoba','Kotoba N5'],['all','Acak Semua']];
function mpKanaPool(cat,grp){
  const ALL=['seion','dakuon','handakuon','youon'];
  let scs,gs;
  if(cat==='mix'||cat==='all'){scs=['hiragana','katakana'];gs=ALL;}
  else if(cat==='hiragana'||cat==='katakana'){scs=[cat];gs=(!grp||grp==='all')?ALL:(grp==='dakuhan'?['dakuon','handakuon']:[grp]);}
  else{scs=[cat[0]==='k'?'katakana':'hiragana'];const g=cat.slice(2);gs=g==='all'?ALL:[g];}
  const out=[];
  scs.forEach(sc=>gs.forEach(g=>((KANA[sc]||{})[g]||[]).forEach(k=>out.push({c:k.c,r:k.r,sc}))));
  return out;
}
function mpCatLabel(st){
  const k=st.cat||'h-all';
  const G={'seion':'Seion','dakuon':'Dakuon','handakuon':'Handakuon','yoon':'Yoon','all':'Acak'};
  if(k==='kotoba')return 'Kotoba N5';
  if(k==='mix')return 'Kana Campur';
  if(k==='all')return 'Acak Semua';
  if(k==='hiragana'||k==='katakana')return (k==='hiragana'?'Hiragana':'Katakana')+' · '+(G[st.grp||'all']||'Acak');
  return (k[0]==='h'?'Hiragana':'Katakana')+' · '+(G[k.slice(2)]||'Acak');
}
function presenceList(){
  if(!MP.channel)return[];
  const st=MP.channel.presenceState();const out=[];const seen=new Set();
  Object.values(st).forEach(arr=>{const p=arr&&arr[0];if(p&&p.id&&!seen.has(p.id)){seen.add(p.id);out.push(p);}});
  return out;
}
function scoreArr(){return Object.entries(MP.scores).map(([id,s])=>({id,s,name:MP.names[id]||'pemain'})).sort((a,b)=>b.s-a.s);}
function mpSubscribe(code){
  if(MP.channel){try{supa.removeChannel(MP.channel);}catch(e){}}
  MP.channel=supa.channel('benkyou-room:'+code,{config:{presence:{key:ME.id}}});
  MP.channel
    .on('presence',{event:'sync'},onPresenceSync)
    .on('broadcast',{event:'settings'},({payload})=>{MP.settings=payload.s;if(MP.phase==='lobby')mpRefresh();})
    .on('broadcast',{event:'start'},({payload})=>{MP.settings=payload.settings;MP.qi=0;MP.scores={};MP.phase='playing';MP.reveal=null;MP.curQ=null;KYOTAB.tab='room';mpRefresh();})
    .on('broadcast',{event:'q'},({payload})=>onQ(payload))
    .on('broadcast',{event:'ans'},({payload})=>onRemoteAns(payload))
    .on('broadcast',{event:'reveal'},({payload})=>onReveal(payload))
    .on('broadcast',{event:'end'},({payload})=>onEnd(payload))
    .on('broadcast',{event:'lobby'},()=>mpResetToLobby())
    .subscribe(async status=>{
      if(status==='SUBSCRIBED'){try{await MP.channel.track({id:ME.id,username:store.name});}catch(e){}}
    });
}
function hostSend(ev,payload){
  send(ev,payload);
  if(ev==='q')onQ(payload);else if(ev==='reveal')onReveal(payload);
  else if(ev==='end')onEnd(payload);else if(ev==='lobby')mpResetToLobby();
  else if(ev==='start'){MP.phase='playing';MP.reveal=null;MP.curQ=null;KYOTAB.tab='room';}
}
function onPresenceSync(){
  if(!MP.channel||MP.phase==='idle')return;
  presenceList().forEach(p=>{MP.names[p.id]=p.username;});
  if(!MP.host&&MP.hostId&&!presenceList().some(p=>p.id===MP.hostId)){toast('Host keluar — room ditutup');mpLeave();return;}
  if(MP.phase==='lobby')mpRefresh();
}
function onQ(p){
  mpClear();
  MP.qi=p.i;MP.curQ=p;MP.reveal=null;MP.myAns=null;MP.ansCount=0;MP.qEndsAt=p.endsAt;MP.phase='playing';
  KYOTAB.tab='room';
  if(cur==='kyousou')renderView();else toast('Match di room '+MP.room+' sedang berjalan!');
}
function onRemoteAns(p){
  if(MP.phase!=='playing'||p.i!==MP.qi||MP.reveal)return;
  MP.ansCount++;MP.names[p.pid]=p.username;
  if(MP.host)hostTally(p);
  updateAnsBadge();
}
function hostTally(p){
  if(!MP.host)return;
  if(MP.answers[p.pid]!==undefined)return;
  MP.answers[p.pid]=p.opt;
  const q=MP.qs[MP.qi];if(!q)return;
  if(p.opt===q.correct){
    const el=Math.max(0,Date.now()-MP.qStart);
    const pts=50+Math.max(0,Math.round(50*(1-el/(MP.settings.dur*1000))));
    MP.scores[p.pid]=(MP.scores[p.pid]||0)+pts;
    MP.roundPts[p.pid]=(MP.roundPts[p.pid]||0)+pts;
  }
}
function onReveal(p){
  if(MP.phase!=='playing'||p.i!==MP.qi)return;
  mpClear();MP.reveal=p;
  p.scores.forEach(r=>{MP.scores[r.id]=r.s;MP.names[r.id]=r.name;});
  mpRefresh();
}
function onEnd(p){
  mpClear();MP.phase='finished';MP.final=p.scores;
  p.scores.forEach(r=>{MP.scores[r.id]=r.s;MP.names[r.id]=r.name;});
  const myRank=p.scores.findIndex(r=>r.id===ME.id)+1;
  if(myRank===1){addXP(15);toast('+15 XP · juara 1! ゆうしょう!');}
  else if(myRank>0)addXP(5);
  mpRefresh();
}
function mpResetToLobby(){mpClear();MP.phase='lobby';MP.qi=0;MP.qs=[];MP.scores={};MP.final=null;MP.reveal=null;MP.curQ=null;KYOTAB.tab='room';mpRefresh();}
async function mpHostStart(){
  if(!MP.host)return;
  MP.qs=mpBuildQuestions(MP.settings);
  MP.scores={};
  presenceList().forEach(p=>{MP.scores[p.id]=0;MP.names[p.id]=p.username;});
  MP.qi=0;
  hostSend('start',{settings:MP.settings});
  try{await supa.from('rooms').update({status:'playing',settings:MP.settings}).eq('code',MP.room);}catch(e){}
  mpRefresh();
  mpT(mpHostNextQ,900);
}
function mpHostNextQ(){
  if(!MP.host||MP.phase!=='playing')return;
  if(MP.qi>=MP.qs.length)return mpHostEnd();
  const q=MP.qs[MP.qi];
  MP.answers={};MP.roundPts={};MP.qStart=Date.now();
  hostSend('q',{i:MP.qi,prompt:q.prompt,front:q.front,opts:q.opts,endsAt:MP.qStart+MP.settings.dur*1000});
  mpRefresh();
  mpT(mpHostReveal,MP.settings.dur*1000);
}
function mpHostReveal(){
  if(!MP.host||MP.phase!=='playing')return;
  const q=MP.qs[MP.qi];
  hostSend('reveal',{i:MP.qi,correct:q.correct,scores:scoreArr(),round:{...MP.roundPts}});
  MP.qi++;
  mpT(()=>{MP.qi>=MP.qs.length?mpHostEnd():mpHostNextQ();},3200);
}
function mpHostEnd(){
  if(!MP.host)return;
  hostSend('end',{scores:scoreArr()});
  supa.from('rooms').update({status:'finished'}).eq('code',MP.room).then(()=>{});
  const win=scoreArr()[0];
  if(win)supa.rpc('record_win',{p_user_id:win.id,p_username:win.name}).then(()=>lbLoad()).catch(()=>{});
}
async function mpRematch(){
  if(!MP.host)return;
  try{await supa.from('rooms').update({status:'lobby'}).eq('code',MP.room);}catch(e){}
  hostSend('lobby',{});
}
function mpSet(k,v){if(!MP.host)return;MP.settings[k]=(k==='cat'||k==='grp')?v:+v;send('settings',{s:MP.settings});mpRefresh();}
function genCode(){const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789';const r=new Uint8Array(5);crypto.getRandomValues(r);let s='';for(let i=0;i<5;i++)s+=A[r[i]%A.length];return s;}
async function mpCreate(){
  let code=genCode();
  for(let t=0;t<3;t++){
    const {error}=await supa.from('rooms').insert({code,host_id:ME.id,status:'lobby',settings:MP.settings});
    if(!error)break;
    if(t===2){toast('Gagal buat room: '+error.message);return;}
    code=genCode();
  }
  MP.room=code;MP.host=true;MP.hostId=ME.id;MP.phase='lobby';MP.qi=0;MP.scores={};MP.reveal=null;MP.curQ=null;
  mpSubscribe(code);mpRefresh();
}
async function mpJoin(raw){
  const code=(raw||'').trim().toUpperCase();
  if(code.length!==5){toast('Kode room harus 5 huruf');return;}
  const {data:room,error}=await supa.from('rooms').select('*').eq('code',code).maybeSingle();
  if(error){toast('Gagal cek room: '+error.message);return;}
  if(!room){toast('Room tidak ditemukan — cek lagi kodenya');return;}
  if(room.status!=='lobby'){toast('Match sedang berjalan — tunggu sampai selesai');return;}
  MP.room=code;MP.host=false;MP.hostId=room.host_id;MP.phase='lobby';
  MP.settings=room.settings||MP.settings;MP.qi=0;MP.scores={};MP.final=null;MP.reveal=null;MP.curQ=null;
  mpSubscribe(code);mpRefresh();
}
async function mpLeave(){
  mpClear();
  if(MP.channel){try{await MP.channel.untrack();}catch(e){}try{supa.removeChannel(MP.channel);}catch(e){}}
  if(MP.host&&MP.room&&supa){try{await supa.from('rooms').delete().eq('code',MP.room);}catch(e){}}
  MP.channel=null;MP.room=null;MP.host=false;MP.hostId=null;MP.phase='idle';MP.curQ=null;MP.reveal=null;
  mpRefresh();
}
function mpAnswer(i){
  if(MP.phase!=='playing'||MP.reveal||MP.myAns!==null)return;
  MP.myAns=i;
  const payload={pid:ME.id,username:store.name,i:MP.qi,opt:i};
  send('ans',payload);
  if(MP.host)hostTally(payload);
  MP.ansCount++;updateAnsBadge();mpRefresh();
}
function updateAnsBadge(){const el=document.getElementById('mpans');if(el)el.textContent=MP.ansCount+'/'+presenceList().length+' menjawab';}

function renderRoomInto(box){
  if(!box)return;
  if(!supa||!ME){box.innerHTML=`<div class="panel" style="text-align:center"><h3>Server belum terhubung</h3><p class="psub">Isi SB_URL & SB_KEY di file, lalu refresh.</p></div>`;return;}
  if(MP.phase==='lobby')return renderLobby();
  if(MP.phase==='playing')return MP.curQ?renderGame():renderWait();
  if(MP.phase==='finished')return renderResults();
  return renderMenu();
}
function renderMenu(){
  mpWrap(`
   <div class="mp-grid">
     <div class="panel"><h3>${ic('swords')} Buat Room <span class="vj">ホスト</span></h3>
       <p class="psub">Jadi host: atur aturan main, bagikan kode 5 huruf, mulai match kapan pun.</p>
       <button class="btn red wfull" id="mpcreate" style="margin-top:8px">${ic('play')} Buat Room Baru</button></div>
     <div class="panel"><h3>${ic('arrow')} Gabung Room <span class="vj">ルーム</span></h3>
       <p class="psub">Punya kode dari teman? Masukkan di sini.</p>
       <input class="mp-inp" id="mpcode" maxlength="5" placeholder="KODE" style="text-align:center;letter-spacing:8px;font-size:22px;font-weight:800;text-transform:uppercase;margin:8px 0">
       <button class="btn blue wfull" id="mpjoin">${ic('arrow')} Gabung</button></div>
   </div>
   <p class="mp-hint" style="margin-top:16px">Semua pemain dapat soal yang sama bersamaan. Jawab <b>benar</b> = 50 poin + bonus kecepatan sampai 50. Pemenang match tercatat di papan peringkat global (kolom juara).</p>`);
  document.getElementById('mpcreate').onclick=mpCreate;
  document.getElementById('mpjoin').onclick=()=>mpJoin(document.getElementById('mpcode').value);
  document.getElementById('mpcode').onkeydown=e=>{if(e.key==='Enter')mpJoin(e.target.value);};
}
function renderLobby(){
  const players=presenceList();
  const cats=MP_CAT;
  mpWrap(`
   <div class="panel" style="text-align:center;margin-bottom:20px">
     <div class="tlab">KODE ROOM — bagikan ke temanmu</div>
     <div class="mp-code">${MP.room}</div>
     <button class="btn sm" id="mpcopy">${ic('copy')} Salin kode</button>
   </div>
   <div class="mp-grid">
     <div class="panel">
       <h3>${ic('user')} Pemain di Lobby <span class="mp-badge">${players.length}</span></h3>
       <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
        ${players.map(p=>`<div class="mp-pl"><div class="mp-av">${esc((p.username||'?')[0].toUpperCase())}</div><b style="flex:1">${esc(p.username)}${p.id===MP.hostId?' <span class="tag">HOST</span>':''}${p.id===ME.id?' (kamu)':''}</b></div>`).join('')}
       </div>
       ${MP.host?'':'<p class="mp-hint" style="margin-top:12px">Menunggu host mulai match…</p>'}
       <button class="btn sm" id="mpleave" style="margin-top:14px">← Keluar room</button>
     </div>
     <div class="panel">
       <h3>${ic('target')} Aturan Main ${MP.host?'':'<span class="tag">diatur host</span>'}</h3>
       ${MP.host?`
        <div class="pgroup"><div class="prow"><span>Jenis soal</span></div><div class="chips">${cats.map(([v,l])=>`<button class="chip ${MP.settings.cat===v?'active':''}" data-k="cat" data-v="${v}">${l}</button>`).join('')}</div></div>
        <div class="pgroup"><div class="prow"><span>Jumlah soal</span></div><div class="chips">${[5,10,15].map(v=>`<button class="chip ${MP.settings.count===v?'active':''}" data-k="count" data-v="${v}">${v} soal</button>`).join('')}</div></div>
        <div class="pgroup"><div class="prow"><span>Waktu per soal</span></div><div class="chips">${[6,8,12].map(v=>`<button class="chip ${MP.settings.dur===v?'active':''}" data-k="dur" data-v="${v}">${v} detik</button>`).join('')}</div></div>
        <button class="btn red wfull" id="mpstart">${ic('play')} MULAI MATCH — かいし</button>`
       :`<div class="pgroup"><div class="prow"><span>Kategori</span><b>${mpCatLabel(MP.settings)}</b></div></div>
        <div class="pgroup"><div class="prow"><span>Jumlah soal</span><b>${MP.settings.count}</b></div></div>
        <div class="pgroup"><div class="prow"><span>Waktu / soal</span><b>${MP.settings.dur} detik</b></div></div>`}
     </div>
   </div>`);
  document.getElementById('mpcopy').onclick=async()=>{try{await navigator.clipboard.writeText(MP.room);toast('Kode '+MP.room+' disalin');}catch(e){toast('Kode: '+MP.room);}};
  document.getElementById('mpleave').onclick=mpLeave;
  if(MP.host){
    document.querySelectorAll('.chips .chip').forEach(c=>c.onclick=()=>mpSet(c.dataset.k,c.dataset.v));
    document.getElementById('mpstart').onclick=mpHostStart;
  }
}
function renderWait(){mpWrap(`<div class="panel" style="text-align:center"><h3>Menyiapkan soal…</h3><p class="psub">Match segera dimulai! かいし!</p></div>`);}
function renderGame(){
  const p=MP.curQ;if(!p)return renderWait();
  const rev=MP.reveal;
  const remain=rev?0:Math.max(0,MP.qEndsAt-Date.now());
  mpWrap(`
    <div class="quiz-top"><span>Soal ${MP.qi+1} / ${MP.settings.count}</span><span class="mp-badge" id="mpans">${MP.ansCount}/${presenceList().length} menjawab</span></div>
    <div class="tbar"><i id="mpbar" style="width:${rev?0:Math.round(remain/(MP.settings.dur*1000)*100)}%"></i></div>
    <div class="panel">
      <div class="spprompt">${p.prompt}</div>
      <div class="spq">${esc(p.front)}</div>
      <div class="qopts" id="mpopts">${p.opts.map((o,idx)=>{
        let cls='qopt';
        if(rev){if(idx===rev.correct)cls+=' correct';else if(MP.myAns===idx)cls+=' wrong';}
        return `<button class="${cls}" data-i="${idx}" ${(rev||MP.myAns!==null)?'disabled':''}>${esc(o)}</button>`;
      }).join('')}</div>
      ${rev?`<div class="qnote" style="margin-top:16px"><b>${MP.myAns===rev.correct?('BENAR! +'+((rev.round&&rev.round[ME.id])||0)+' poin'):(MP.myAns===null?('Waktu habis — jawaban: '+esc(p.opts[rev.correct])):('Kurang tepat — jawaban: '+esc(p.opts[rev.correct])))}</b></div>
      <div style="margin-top:14px"><div class="tlab" style="margin-bottom:6px">Skor sementara</div>
      ${rev.scores.slice(0,8).map((r,idx)=>`<div class="mp-srow"><b style="width:26px">${idx+1}</b><span style="flex:1">${esc(r.name)}${r.id===ME.id?' (kamu)':''}</span><span class="pts">${r.s}</span></div>`).join('')}</div>`:''}
    </div>`);
  document.querySelectorAll('#mpopts .qopt').forEach(b=>b.onclick=()=>mpAnswer(+b.dataset.i));
  fitQuiz(document);
  if(MP.tick){clearInterval(MP.tick);MP.tick=null;}
  if(!rev){
    MP.tick=setInterval(()=>{
      const b=document.getElementById('mpbar');
      if(!b){clearInterval(MP.tick);MP.tick=null;return;}
      const r=Math.max(0,MP.qEndsAt-Date.now());
      b.style.width=(r/(MP.settings.dur*1000)*100)+'%';
    },100);
  }
}
function pod(rank,row,cls){
  if(!row)return `<div class="p ${cls}" style="visibility:hidden"></div>`;
  return `<div class="p ${cls}"><div class="rk">${rank}</div><b>${esc(row.name)}</b><div class="sc">${row.s}</div></div>`;
}
function renderResults(){
  const sc=MP.final||scoreArr();
  mpWrap(`
   <div class="panel" style="text-align:center">
     ${sc[0]&&sc[0].id===ME.id?'<div class="rstamp">ゆうしょう!</div>':''}
     <h3 style="justify-content:center">Hasil Akhir <span class="vj">けっか</span></h3>
     <p class="mp-hint">${sc[0]?esc(sc[0].name)+' tercatat sebagai juara di papan peringkat global.':''}</p>
     <div class="mp-pod">${pod(2,sc[1],'p2')}${pod(1,sc[0],'p1')}${pod(3,sc[2],'p3')}</div>
     <div style="margin-top:14px;text-align:left">
       ${sc.map((r,idx)=>`<div class="mp-srow"><b style="width:26px">${idx+1}</b><span style="flex:1">${esc(r.name)}${r.id===ME.id?' (kamu)':''}</span><span class="pts">${r.s} poin</span></div>`).join('')||'<p class="muted">Belum ada skor</p>'}
     </div>
     <div class="mrow">
       ${MP.host?`<button class="btn red" id="mpagain">${ic('re')} Main Lagi</button><button class="btn" id="mpclose">Tutup Room</button>`:`<button class="btn" id="mpclose">Keluar Room</button>`}
     </div>
   </div>`);
  if(MP.host)document.getElementById('mpagain').onclick=mpRematch;
  document.getElementById('mpclose').onclick=mpLeave;
}

/* ==================== D. GATE LOGIN ==================== */
const gateEl=document.createElement('div');gateEl.id='gate';document.body.appendChild(gateEl);
let appReady=false;
function gateSkeleton(){
  gateEl.classList.add('show');
  gateEl.innerHTML=`<div class="gwrap">
    <div class="gbrand"><div class="brand-mark">べ</div><div style="text-align:left"><div class="brand-name">BENKYOU</div><div class="brand-sub">べんきょう · Belajar Bahasa Jepang</div></div></div>
    <div class="gcard" id="gbody"></div>
    <p class="gfoot">Satu akun, satu progres — milikmu sendiri.</p></div>`;
}
function gateLoading(){gateSkeleton();gateEl.querySelector('#gbody').innerHTML=`<div class="gload"><span class="gk">かな</span>Menyiapkan…</div>`;}
function gateSetup(){
  gateSkeleton();
  gateEl.querySelector('#gbody').innerHTML=`
    <h3 style="font-family:var(--fj);font-size:19px;margin-bottom:8px">${ic('target')} Setup Supabase Dulu</h3>
    <ol class="mp-hint" style="padding-left:18px;display:grid;gap:8px;margin:10px 0 14px">
      <li>Buka <b>supabase.com</b> → New Project (gratis).</li>
      <li><b>SQL Editor</b> → jalankan "SQL PERBAIKAN".</li>
      <li><b>Project Settings → API</b> → salin Project URL & anon key.</li>
      <li>Di file HTML, isi <b>SB_URL</b> & <b>SB_KEY</b> di "BAGIAN 2".</li>
      <li><b>Authentication → Providers → Email</b> → matikan "Confirm email".</li>
    </ol>
    <p class="mp-hint">Setelah diisi, refresh halaman — layar ini berubah jadi form login.</p>
    <p><b>INI JANGAN DI HIRAUKAN,HUB ADMIN SAJA</b></p>`;
}
async function enterApp(){
  if(appReady)return;appReady=true;
  await mpLoadMe();
  if(ME)switchLocalAccount(ME.id);
  updateUserPill();
  try{await pullProgress();}catch(e){toast('Progres belum bisa diambil dari server ('+esc(e.message||e)+') — memakai data lokal akun ini');}
  updateHeader();renderView();
  try{lbLoad();lbSubscribe();}catch(e){}
  gateEl.classList.remove('show');gateEl.innerHTML='';try{saibTutorCheck();}catch(e){}
  toast('Selamat datang, '+esc(ME.username)+'!');
}
/* ikon mata (lihat/sembunyikan sandi) */
function eyeSVG(shown){
  return shown?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
}
function showGate(mode='login'){
  gateSkeleton();
  const g=gateEl.querySelector('#gbody');
  g.innerHTML=`
    <div class="subtabs" style="width:100%;margin-bottom:16px">
      <button data-t="login" class="${mode==='login'?'active':''}" style="flex:1">Masuk</button>
      <button data-t="daftar" class="${mode==='daftar'?'active':''}" style="flex:1">Daftar</button>
    </div>
    <form id="gform">
      ${mode==='daftar'?`<label class="glabel">Nama pemain (unik)</label><input class="mp-inp" name="u" maxlength="16" required placeholder="mis. udin_gamer">`:''}
      <label class="glabel">${mode==='daftar'?'Email':'Email atau username'}</label><input class="mp-inp" name="e" ${mode==='daftar'?'type="email" required':'type="text" required autocomplete="username"'} placeholder="${mode==='daftar'?'email@contoh.com':'email@contoh.com / username'}">
      ${mode==='daftar'?`<label class="glabel">No. HP (opsional)</label><input class="mp-inp" name="hp" type="tel" inputmode="tel" placeholder="08xxxxxxxxxx">`:''}
      <label class="glabel">Password (min. 6 karakter)</label>
      <div class="pw-wrap"><input class="mp-inp" name="p" type="password" required minlength="6" autocomplete="${mode==='login'?'current-password':'new-password'}"><button type="button" class="eye" tabindex="-1" aria-label="Tampilkan sandi">${eyeSVG(false)}</button></div>
      <p class="gerr" id="gerr"></p>
      <button class="btn red wfull" type="submit" style="margin-top:6px">${mode==='login'?'MASUK':'DAFTAR SEKARANG'}</button>
    </form>
    ${mode==='login'?`<div class="glinkrow"><button type="button" class="glink" id="gforget">Lupa sandi?</button></div>`:''}`;
  g.querySelectorAll('.subtabs button').forEach(b=>b.onclick=()=>showGate(b.dataset.t));
  /* tombol mata: lihat/sembunyikan sandi */
  g.querySelectorAll('.pw-wrap').forEach(w=>{
    const inp=w.querySelector('input'),btn=w.querySelector('.eye');
    btn.onclick=()=>{const show=inp.type==='password';inp.type=show?'text':'password';btn.innerHTML=eyeSVG(show);btn.setAttribute('aria-label',show?'Sembunyikan sandi':'Tampilkan sandi');inp.focus();};
  });
  const forget=g.querySelector('#gforget');
  if(forget)forget.onclick=()=>showReset();
  g.querySelector('#gform').onsubmit=async ev=>{
    ev.preventDefault();
    const f=ev.target,err=g.querySelector('#gerr'),btn=f.querySelector('button[type=submit]');
    err.textContent='';btn.disabled=true;
    try{
      if(mode==='login'){
        let email=f.e.value.trim();
        if(!email.includes('@')){
          /* login via username: cari email-nya lewat fungsi SQL (benkyou_email_by_username) */
          const {data:em,error:re}=await supa.rpc('benkyou_email_by_username',{p_uname:email});
          if(re)throw new Error(/PGRST202|Could not find|schema/i.test(re.message||'')?'Login via username belum aktif — jalankan SQL terbaru (benkyou-musik-fix.sql) di Supabase dulu':(friendlyAuthErr(re)||re.message));
          if(!em)throw new Error('Username gak ketemu — pakai email lu, atau cek lagi ketikannya');
          email=em;
        }
        const {error}=await supa.auth.signInWithPassword({email,password:f.p.value});
        if(error)throw new Error(error.message==='Invalid login credentials'?'Email/username atau password salah':error.message);
        await enterApp();
      }else{
        const {error}=await supa.auth.signUp({email:f.e.value.trim(),password:f.p.value,options:{data:{username:f.u.value.trim()}}});
        if(error)throw new Error(/Database error|profiles|duplicate/i.test(error.message)?'Username sudah dipakai, coba yang lain':error.message);
        const {data:s2}=await supa.auth.getSession();
        if(!s2||!s2.session){err.textContent='Daftar berhasil — silakan masuk.';btn.disabled=false;return;}
        /* no. HP opsional: coba simpan ke profiles.phone (butuh kolom "phone" — lihat SQL perbaikan);
           kalau kolomnya belum ada, daftar tetap lanjut, cuma HP-nya tidak tersimpan */
        if(f.hp&&f.hp.value.trim()){
          try{
            const {data:me}=await supa.auth.getUser();
            if(me&&me.user)await supa.from('profiles').update({phone:hpIntl(f.hp.value)}).eq('id',me.user.id);
          }catch(e){console.warn('[gate] no. HP tidak tersimpan:',e.message||e);}
        }
        await enterApp();
      }
    }catch(ex){err.textContent=ex.message;btn.disabled=false;}
  };
}

/* ---------- LUPA SANDI (ganti sandi LANGSUNG, tanpa email) ----------
   Alur:
   1) user masukkan email -> dicek ke database lewat fungsi SQL
      benkyou_is_email_registered(): email HARUS terdaftar
   2) ketemu    -> form sandi baru -> simpan lewat
                   benkyou_reset_password_no_email() -> otomatis masuk
      gak ketemu -> ditolak (email harus kedaftar)
   Tidak ada email terkirim: SMTP & tautan reset gak perlu diatur.
   Catatan keamanan: siapa pun yang tahu email terdaftar bisa ganti
   sandinya — cukup buat aplikasi belajar bareng teman.  */
function showReset(){
  gateSkeleton();
  const g=gateEl.querySelector('#gbody');
  const st={step:1,email:''};
  /* tombol mata: lihat/sembunyikan sandi */
  function eyeWire(){
    g.querySelectorAll('.pw-wrap').forEach(w=>{
      const inp=w.querySelector('input'),btn=w.querySelector('.eye');
      btn.onclick=()=>{const show=inp.type==='password';inp.type=show?'text':'password';btn.innerHTML=eyeSVG(show);btn.setAttribute('aria-label',show?'Sembunyikan sandi':'Tampilkan sandi');inp.focus();};
    });
  }
  function draw(){
    const back='<button type="button" class="glink" id="gr-back" style="margin-bottom:10px">&#8592; Kembali ke halaman masuk</button>';
    let body='';
    if(st.step===1){
      body='<p class="muted" style="margin:0 0 10px">Masukkan email yang <b>terdaftar</b>. Kalau ketemu, langsung bisa bikin sandi baru &mdash; tanpa verifikasi email.</p>'
        +'<label class="glabel">Email terdaftar</label>'
        +'<input class="mp-inp" id="gr-a" type="email" required placeholder="email@contoh.com" value="'+esc(st.email)+'">'
        +'<p class="gerr" id="gerr"></p>'
        +'<button class="btn red wfull" type="submit">CEK EMAIL</button>';
    }else{
      body='<p class="muted" style="margin:0 0 10px">Email <b>'+esc(st.email)+'</b> ketemu &mdash; tinggal bikin sandi baru.</p>'
        +'<label class="glabel">Sandi baru (min. 6 karakter)</label>'
        +'<div class="pw-wrap"><input class="mp-inp" id="gr-p1" type="password" required minlength="6" autocomplete="new-password"><button type="button" class="eye" tabindex="-1" aria-label="Tampilkan sandi">'+eyeSVG(false)+'</button></div>'
        +'<label class="glabel">Ulangi sandi baru</label>'
        +'<div class="pw-wrap"><input class="mp-inp" id="gr-p2" type="password" required minlength="6" autocomplete="new-password"><button type="button" class="eye" tabindex="-1" aria-label="Tampilkan sandi">'+eyeSVG(false)+'</button></div>'
        +'<p class="gerr" id="gerr"></p>'
        +'<button class="btn red wfull" type="submit">SIMPAN SANDI BARU</button>';
    }
    g.innerHTML='<h3 style="font-family:var(--fj);font-size:19px;margin-bottom:12px">'+ic('shield')+(st.step===1?' Lupa Sandi':' Sandi Baru')+'</h3>'+back
      +'<form id="grform">'+body+'</form>';
    eyeWire();
    g.querySelector('#gr-back').onclick=()=>{if(st.step===1)showGate('login');else{st.step=1;draw();}};
    const form=g.querySelector('#grform'),err=g.querySelector('#gerr');
    form.onsubmit=async ev=>{
      ev.preventDefault();err.textContent='';
      const btn=form.querySelector('button[type=submit]');btn.disabled=true;
      try{
        if(st.step===1){
          st.email=form.querySelector('#gr-a').value.trim();
          if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(st.email))throw new Error('Format email-nya kayaknya salah — cek lagi ya');
          const {data:ok,error:re}=await supa.rpc('benkyou_is_email_registered',{p_email:st.email});
          if(re)throw new Error(/PGRST202|Could not find|schema/i.test(re.message||'')?'Fungsi cek email belum ada di database — jalankan SQL "Ganti sandi tanpa email" dulu (lihat panduan bab 3)':(friendlyAuthErr(re)||re.message));
          if(!ok)throw new Error('Email gak ketemu — belum terdaftar. Daftar dulu atau cek ketikan email lu');
          st.step=2;draw();
        }else{
          const p1=form.querySelector('#gr-p1').value,p2=form.querySelector('#gr-p2').value;
          if(p1!==p2)throw new Error('Dua sandi belum sama');
          if(p1.length<6)throw new Error('Sandi minimal 6 karakter');
          const {data:res,error:re}=await supa.rpc('benkyou_reset_password_no_email',{p_email:st.email,p_new:p1});
          if(re)throw new Error(/PGRST202|Could not find|schema/i.test(re.message||'')?'Fungsi ganti sandi belum ada di database — jalankan SQL "Ganti sandi tanpa email" dulu (lihat panduan bab 3)':(friendlyAuthErr(re)||re.message));
          if(res!=='ok')throw new Error(/terdaftar/i.test(res)?'Email gak ketemu — belum terdaftar':String(res).replace(/^error:\s*/,''));
          toast('Sandi diganti — masuk otomatis ya');
          const {error:le}=await supa.auth.signInWithPassword({email:st.email,password:p1});
          if(le){showGate('login');return;}
          await enterApp();
        }
      }catch(ex){err.textContent=ex.message||String(ex);btn.disabled=false;}
    };
  }
  draw();
}

/* pesan error Supabase → bahasa santai yang bisa dimengerti pemula */
function friendlyAuthErr(e){
  const m=(e&&e.message)||String(e||'');
  if(/signups not allowed/i.test(m))return 'Pendaftaran akun dimatikan di Supabase (Authentication → Providers)';
  if(/email not confirmed/i.test(m))return 'Email belum dikonfirmasi — cek email lu dulu';
  if(/user not found/i.test(m))return 'Akun dengan email itu gak ketemu';
  if(/504|gateway|timed? ?out|deadline/i.test(m))return 'Server email gak sempat ngebalas (504) — biasanya setelan Custom SMTP kurang pas (Host/Port/Password). Cek ulang Authentication → SMTP di dashboard Supabase, atau lihat Bab 3.3 panduan';
  if(/failed to fetch|networkerror|load failed/i.test(m))return 'Koneksi ke Supabase gagal — cek internet lu dulu, lalu coba lagi';
  if(/rate limit|too many/i.test(m))return 'Terlalu sering — tunggu beberapa menit, coba lagi';
  return m;
}

/* ==================== E. TAB KOMPETISI: SPRINT + ROOM ==================== */
function renderKyousouLive(w){
  w.innerHTML=vhead('きょうそう','Kompetisi','きょうそう','Sprint solo buat latihan, atau buat room buat adu cepet beneran sama temen — semuanya di sini.')+`
    <div class="subtabs" id="kyotabs" style="margin-bottom:22px">
      <button data-t="solo" class="${KYOTAB.tab==='solo'?'active':''}">Sprint 60 Detik</button>
      <button data-t="room" class="${KYOTAB.tab==='room'?'active':''}">Room Multiplayer</button>
    </div>`;
  if(KYOTAB.tab==='solo'){
    w.insertAdjacentHTML('beforeend',`<div class="ky-grid">
      <div class="panel" id="spbox"></div>
      <div>
        <div class="panel">
          <h3>${ic('trophy')} Papan Peringkat Global <span class="mp-badge live-badge">● LIVE</span></h3>
          <div id="lbmeta" class="muted" style="margin-bottom:6px"></div>
          <div id="lb"></div>
        </div>
        <p class="kynote">Papan ini <b>real-time</b> — rekor sprint dan kemenangan multiplayer otomatis tercatat di sini.</p>
      </div>
    </div>`);
    renderSprintIdle(w);
    const lb=w.querySelector('#lb'),meta=w.querySelector('#lbmeta');
    if(ME){fillLB(lb);if(meta)meta.textContent=myRankText();lbLoad();}
    else lb.innerHTML='<p class="muted" style="padding:8px 0">Papan peringkat aktif setelah masuk akun.</p>';
  }else{
    w.insertAdjacentHTML('beforeend','<div id="mpbody"></div>');
    renderRoomInto(w.querySelector('#mpbody'));
  }
  w.querySelector('#kyotabs').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    KYOTAB.tab=b.dataset.t;renderView();
  };
}

/* ==================== INIT ==================== */
VIEWS.kyousou.render=renderKyousouLive;
buildNav();
if(supa){
  mpLoadMe().then(()=>updateUserPill());
  supa.auth.onAuthStateChange(ev=>{
    if(ev==='SIGNED_OUT'){appReady=false;progReady=false;ME=null;LS_NS='';blankStoreInMemory();updateHeader();updateUserPill();showGate('login');}
  });
  (async function bootGate(){
    gateLoading();
    try{
      const {data}=await supa.auth.getSession();
      if(data&&data.session&&data.session.user)await enterApp();else showGate('login');
    }catch(e){showGate('login');}
  })();
}else{
  gateSetup();
}

/* ============ blok script #5/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* ==================================================================
   BAGIAN 3 — HALAMAN PROFIL (nama, username, password, statistik)
================================================================== */
document.head.insertAdjacentHTML('beforeend',`<style>
.pf-hero{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:22px}
.pf-av{width:84px;height:84px;border-radius:50%;background:var(--grad);color:#fff;display:grid;place-items:center;font-family:var(--fj);font-weight:800;font-size:36px;box-shadow:4px 4px 0 rgba(37,43,71,.15);flex:none}
.pf-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
.pf-row{display:flex;gap:8px}
.pf-row .mp-inp{flex:1}
.statmini{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.statmini div{border:1.5px solid var(--line);border-radius:10px;background:#fff;padding:10px 12px}
.statmini span{font-size:10px;font-weight:800;letter-spacing:.8px;color:var(--ink2);text-transform:uppercase;display:block}
.statmini b{font-family:var(--fj);font-size:20px}
@media(max-width:820px){.pf-grid{grid-template-columns:1fr}}
</style>`);

function pfLocal(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(lk(k)));localStorage.setItem(lk(k),JSON.stringify(v))}catch(e){return null}}

async function pfSaveName(val){
  const name=(val||'').trim();
  if(!name){toast('Nama tampilan tidak boleh kosong');return;}
  if(name.length>16){toast('Maksimal 16 karakter');return;}
  store.name=name;pfLocal('name',name);
  if(supa&&ME){
    try{await pushProgress();}catch(e){}
    try{await supa.from('leaderboard').update({username:name}).eq('user_id',ME.id);}catch(e){}
  }
  updateHeader();updateUserPill();renderView();
  toast('Nama tampilan diubah jadi '+esc(name));
}
async function pfSaveUser(val){
  const u=(val||'').trim().toLowerCase();
  if(!supa||!ME)return;
  if(!/^[a-z0-9_]{3,16}$/.test(u)){toast('Username: 3-16 huruf/angka/underscore');return;}
  if(u===ME.username){toast('Username tidak berubah');return;}
  try{
    const {error}=await supa.from('profiles').update({username:u}).eq('id',ME.id);
    if(error){toast(/duplicate|unique/i.test(error.message)?'Username sudah dipakai orang lain':'Gagal: '+error.message);return;}
    ME.username=u;
    try{await supa.from('leaderboard').update({username:u}).eq('user_id',ME.id);}catch(e){}
    updateUserPill();renderView();
    toast('Username baru: @'+esc(u));
  }catch(e){toast('Gagal mengubah username');}
}
async function pfSavePw(v1,v2){
  if(!supa||!ME)return;
  if((v1||'')!==(v2||'')){toast('Konfirmasi password tidak sama');return;}
  if((v1||'').length<6){toast('Password minimal 6 karakter');return;}
  const {error}=await supa.auth.updateUser({password:v1});
  if(error){toast('Gagal: '+error.message);return;}
  toast('Password berhasil diubah');renderView();
}
function renderProfile(w){
  if(!supa||!ME){w.innerHTML=`<div class="panel" style="text-align:center"><h3>Belum masuk akun</h3><p class="psub">Keluar lalu login dulu.</p></div>`;return;}
  const li=levelInfo(store.xp);
  const hk=kanaProgress('hiragana'),kk=kanaProgress('katakana');
  w.innerHTML=`
  <div class="vhead"><div class="watermark">ぷろふ</div><div class="big"><h1>Profil</h1><span class="vj">ぷろふぃーる</span></div>
  <p>Kelola identitas akunmu: nama tampilan, username, dan keamanan.</p></div>
  <div class="pf-hero">
    <div class="pf-av">${esc((ME.username||'?')[0].toUpperCase())}</div>
    <div><h3 style="font-family:var(--fj);font-size:24px">@${esc(ME.username)}</h3><div class="muted" id="pfmeta">memuat info akun…</div></div>
  </div>
  <div class="pf-grid">
    <div style="display:grid;gap:18px">
      <div class="panel">
        <h3>${ic('pencil')} Nama Tampilan</h3>
        <p class="psub">Muncul di sapaan beranda, multiplayer, dan leaderboard.</p>
        <div class="pf-row"><input class="mp-inp" id="pfname" maxlength="16" value="${esc(store.name)}"><button class="btn blue" id="pfnamebtn">Simpan</button></div>
      </div>
      <div class="panel">
        <h3>${ic('user')} Username</h3>
        <p class="psub">Identitas unik akun (3-16: huruf, angka, underscore). Login tetap pakai email.</p>
        <div class="pf-row"><input class="mp-inp" id="pfuser" maxlength="16" value="${esc(ME.username)}"><button class="btn" id="pfuserbtn">Simpan</button></div>
      </div>
      <div class="panel">
        <h3>${ic('shield')} Ganti Password</h3>
        <p class="psub">Tidak butuh email verifikasi — langsung ganti.</p>
        <input class="mp-inp" id="pfpw1" type="password" placeholder="Password baru (min. 6)" style="margin-bottom:8px">
        <div class="pf-row"><input class="mp-inp" id="pfpw2" type="password" placeholder="Ulangi password baru"><button class="btn" id="pfpwbtn">Ubah</button></div>
      </div>
    </div>
    <div style="display:grid;gap:18px">
      <div class="panel">
        <h3>${ic('target')} Statistik</h3>
        <div class="statmini">
          <div><span>Level</span><b>${li.lvl}</b></div>
          <div><span>XP</span><b>${store.xp}</b></div>
          <div><span>Streak</span><b>${store.streak} hr</b></div>
          <div><span>Rekor Sprint</span><b>${store.best}</b></div>
          <div><span>Hiragana</span><b>${hk.p}%</b></div>
          <div><span>Katakana</span><b>${kk.p}%</b></div>
          <div><span>Kotoba</span><b>${store.kwords.size}</b></div>
          <div><span>Juara MP</span><b id="pfwins">…</b></div>
        </div>
      </div>
      <div class="panel">
        <h3>Akun</h3>
        <p class="psub">Keluar dari perangkat ini. Progres aman tersimpan di akunmu.</p>
        <button class="btn red wfull" id="pflogout">${ic('out')} Keluar Akun</button>
      </div>
    </div>
  </div>`;
  w.querySelector('#pfnamebtn').onclick=()=>pfSaveName(w.querySelector('#pfname').value);
  w.querySelector('#pfname').onkeydown=e=>{if(e.key==='Enter')pfSaveName(e.target.value);};
  w.querySelector('#pfuserbtn').onclick=()=>pfSaveUser(w.querySelector('#pfuser').value);
  w.querySelector('#pfuser').onkeydown=e=>{if(e.key==='Enter')pfSaveUser(e.target.value);};
  w.querySelector('#pfpwbtn').onclick=()=>pfSavePw(w.querySelector('#pfpw1').value,w.querySelector('#pfpw2').value);
  w.querySelector('#pflogout').onclick=async()=>{await supa.auth.signOut();};
  supa.auth.getUser().then(({data})=>{
    const u=data&&data.user,el=document.getElementById('pfmeta');
    if(u&&el){const d=new Date(u.created_at);
      el.textContent=`${u.email} · bergabung ${d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}`;}
  }).catch(()=>{});
  supa.from('leaderboard').select('wins').eq('user_id',ME.id).maybeSingle().then(({data})=>{
    const el=document.getElementById('pfwins');
    if(el)el.textContent=data&&data.wins?data.wins+'x':'0';
  }).catch(()=>{});
}

/* pill di header jadi bisa diklik → buka profil */
function updateUserPill(){
  const hs=document.querySelector('.hstats');if(!hs)return;
  let p=document.getElementById('pill-user');
  if(!ME){if(p)p.remove();return;}
  if(!p){p=document.createElement('div');p.className='pill';p.id='pill-user';hs.prepend(p);p.style.cursor='pointer';p.title='Buka profil';}
  p.innerHTML=`${ic('user')}<b>${esc(ME.username)}</b><button class="pillout" id="btn-logout" title="Keluar akun">${ic('out')}</button>`;
  p.onclick=()=>go('profile');
  const b=document.getElementById('btn-logout');
  if(b)b.onclick=async e=>{e.stopPropagation();await supa.auth.signOut();};
}

/* daftarkan tab Profil + susun ulang navigasi */
VIEWS.profile={jp:'ぷろふ',label:'Profil',render:renderProfile};
(function(){
  const order=['home','kana','kotoba','bunpou','doushi','kyousou','profile'],nv={};
  order.forEach(k=>{if(VIEWS[k])nv[k]=VIEWS[k];});
  Object.keys(VIEWS).forEach(k=>{if(!nv[k])nv[k]=VIEWS[k];});
  Object.keys(VIEWS).forEach(k=>delete VIEWS[k]);Object.assign(VIEWS,nv);
})();
buildNav();
updateUserPill();

/* ============ blok script #6/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* ===== PATCH: ganti nama tersimpan ke akun (profiles + metadata + progres) ===== */
async function setDisplayName(v){
  v=(v||'').trim(); if(!v) return;
  store.name=v;
  try{localStorage.setItem(lk('name'),JSON.stringify(v))}catch(e){}
  if(window.supa&&ME){
    ME.username=v;
    try{await supa.auth.updateUser({data:{username:v}});}catch(e){}
    try{
      const {error}=await supa.from('profiles').update({username:v}).eq('id',ME.id);
      if(error)toast('Nama tampilan diubah, tapi username peringkat gagal: '+(error.code==='23505'?'nama sudah dipakai orang':error.message));
    }catch(e){}
    if(typeof pushProgress==='function')pushProgress();
    updateUserPill();
  }
  if(typeof updateHeader==='function')updateHeader();
  toast('Nama diubah menjadi '+v);
}
/* Wrapper: sinkronkan nama tampilan -> pill setiap kali pill digambar */
if(typeof updateUserPill==='function'){
  const _oldPill=updateUserPill;
  updateUserPill=function(){
    if(ME&&store.name&&store.name!=='Pelajar')ME.username=store.name;
    _oldPill();
  };
}
/* Intersep tombol pensil di Beranda (fase capture = jalan sebelum handler lama) */
document.addEventListener('click',e=>{
  const b=e.target.closest('#editname');if(!b)return;
  e.stopImmediatePropagation();e.preventDefault();
  const h2=b.closest('h2'),span=h2?h2.querySelector('.nm'):null;
  if(!span)return;
  const inp=document.createElement('input');
  inp.className='namein';inp.maxLength=16;inp.value=store.name;
  span.replaceWith(inp);b.style.display='none';inp.focus();inp.select();
  const done=()=>{const v=inp.value.trim();if(v){setDisplayName(v);if(typeof renderView==='function')renderView();}};
  inp.onblur=done;
  inp.onkeydown=ev=>{if(ev.key==='Enter')inp.blur();};
},true);

/* ============ blok script #7/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* ==================================================================
   BAGIAN 4 — MUSIK SINKRON PER AKUN (Supabase) + SPRINT KE PAPAN GLOBAL
   ----------------------------------------------------------------------------
   Yang diperbaiki:
   1) Lagu kini tersimpan ke AKUN (tabel "songs" + bucket "music" di Supabase)
      → muncul di semua perangkat yang login akun yang sama.
   2) Penyimpanan browser (IndexedDB) tetap dipakai sebagai cadangan offline,
      sekarang dipisah per akun (database-nya diberi akhiran id akun).
   3) Kalau penyimpanan browser penuh/gagal, lagu tetap aman di akun.
   4) Lagu lama yang sudah ada di perangkat dipindahkan otomatis (sekali saja)
      ke akun pertama yang login di perangkat itu.
   5) Skor Sprint 60 detik masuk papan peringkat global (versi lama masih
      memakai bot palsu karena blok script penggantinya error & tidak jalan).
   Syarat: jalankan SQL "benkyou-supabase-full.sql" di Supabase dulu.
================================================================== */
(function(){

/* ---------- penyimpanan browser per akun ---------- */
function muDbName(){return 'ichiman-music'+(LS_NS?'__'+LS_NS:'');}
muOpen=function(){return new Promise(res=>{
  try{
    if(!window.indexedDB){res(false);return;}
    const name=muDbName();
    if(MU.db&&MU.db.name===name){res(true);return;}
    try{if(MU.db)MU.db.close();}catch(e){}
    MU.db=null;
    const r=indexedDB.open(name,1);
    r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});
    r.onsuccess=()=>{MU.db=r.result;res(true);};
    r.onerror=()=>res(false);
  }catch(e){res(false);}
});};

/* ---------- bantuan cloud ---------- */
const MUC={pulling:false};
function muPub(path){try{return supa.storage.from('music').getPublicUrl(path).data.publicUrl;}catch(e){return '';}}
/* cover tahan banting: coba fetch dulu, kalau gagal decode manual base64 (data: URL) */
async function muCoverBlob(src){
  try{const r=await fetch(src);if(r.ok){const b=await r.blob();if(b&&b.size)return b;}}catch(e){}
  const m=/^data:([^;,]*)(;base64)?,([\s\S]*)$/.exec(src||'');
  if(m){try{
    if(m[2]){const bin=atob(m[3]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:m[1]||'image/jpeg'});}
    return new Blob([decodeURIComponent(m[3])],{type:m[1]||'image/jpeg'});
  }catch(e){}}
  return null;
}
/* kalau URL publik cover gagal dibuka (mis. bucket belum public) → coba signed URL → kalau tetap gagal, tampil ikon musik */
window.muFixCover=async function(img,path){
  img.onerror=null;
  if(path){
    /* 1) URL publik (bucket public → jalan buat SEMUA akun) dengan cache-buster */
    try{
      const pub=muPub(path);
      if(pub){
        img.src=pub+(pub.includes('?')?'&':'?')+'v=2';
        await new Promise(res=>{if(img.complete&&img.naturalWidth)return res();img.onload=res;img.onerror=res;setTimeout(res,4000);});
        if(img.naturalWidth)return;
      }
    }catch(e){}
    /* 2) cadangan: signed URL 7 hari */
    try{
      const {data,error}=await supa.storage.from('music').createSignedUrl(path,604800);
      if(!error&&data&&data.signedUrl){img.src=data.signedUrl;return;}
    }catch(e){}
  }
  img.outerHTML=ic('music');
};
function muRowToSong(r,local){
  const s={id:r.id,title:r.title||'Tanpa judul',artist:r.artist||'',lyrics:r.lyrics||'',
    url:r.url||'',dur:+r.dur||0,added:+r.added||0,cover:'',cover_path:r.cover_path||'',audio_path:r.audio_path||'',user_id:r.user_id||'',owner:r.username||''};
  if(s.audio_path)s.url=muPub(s.audio_path);
  if(s.cover_path)s.cover=muPub(s.cover_path);
  if(local){
    if(local.blob)s.blob=local.blob;
    if(!s.cover_path&&local.cover)s.cover=local.cover;
    if(!s.audio_path&&!s.url&&local.url)s.url=local.url;
  }
  return s;
}
async function muPush(s){
  if(!supa||!ME||!s)return false;
  try{
    if(s.blob&&(s._newAudio||!s.audio_path)){
      const p=ME.id+'/'+s.id;
      const {error}=await supa.storage.from('music').upload(p,s.blob,{upsert:true,contentType:s.blob.type||'audio/mpeg'});
      if(error)throw error;
      s.audio_path=p;s.url='';
    }else if(s.url&&s.audio_path){
      try{await supa.storage.from('music').remove([s.audio_path]);}catch(e){}
      s.audio_path='';
    }
    s._newAudio=false;
    let cov=s.cover_path||'';
    if(s.cover&&/^(data:image|blob:)/.test(s.cover)){
      const p=ME.id+'/'+s.id+'_c.jpg';
      try{
        const b=await muCoverBlob(s.cover);
        if(!b)throw new Error('cover tidak bisa dibaca dari perangkat');
        const up=await supa.storage.from('music').upload(p,b,{upsert:true,contentType:b.type||'image/jpeg'});
        if(up.error)throw up.error;
        cov=p;
        /* PENTING: simpan URL publik (bukan data:image) ke objek lagu supaya cover
           tampil di SEMUA perangkat/akun yang bisa baca lagu ini, bukan cuma di
           perangkat yang upload. Kalau HEAD gagal → bucket "music" belum publik,
           tandanya SQL perbaikan (benkyou-musik-fix.sql) belum dijalankan. */
        try{const chk=await fetch(muPub(p),{method:'HEAD'});if(!chk.ok)throw new Error('BUCKET_BUKAN_PUBLIK');}catch(e){
          if(String(e.message)==='BUCKET_BUKAN_PUBLIK'&&!muPush._pubWarn){muPush._pubWarn=true;
            toast('Cover terupload tapi gak bisa dibuka — bucket "music" belum publik. Jalankan benkyou-musik-fix.sql di Supabase.');}
          else console.warn('[musik] cek URL publik gagal (abaikan kalau offline):',e);
        }
        s.cover=muPub(p); /* tampilkan dgn URL awan; salinan lokal tetap aman */
      }catch(e){
        console.warn('[musik] upload cover gagal:',e);
        if(!muPush._covWarn){muPush._covWarn=true;toast('Cover gagal ke akun: '+esc(String(e.message||e))+' — pastikan bucket "music" publik & RLS-nya benar (lihat SQL perbaikan).');}
      }
    }
    s.cover_path=cov;
    const row={id:s.id,user_id:ME.id,title:s.title,artist:s.artist||'',lyrics:s.lyrics||'',
      url:s.url||'',audio_path:s.audio_path||'',cover_path:cov,dur:Math.round(s.dur||0),
      added:s.added||0,updated_at:new Date().toISOString(),username:(ME.username||'')};
    const {error}=await supa.from('songs').upsert(row);
    if(error)throw error;
    return true;
  }catch(e){toast('Tersimpan di perangkat, gagal ke akun: '+esc(String(e.message||e)));return false;}
}
/* pindahkan lagu-lama-perangkat (masa sebelum ada sinkron akun) — maks 1x per perangkat */
async function muImportLegacy(){
  try{
    if(!window.indexedDB||localStorage.getItem('bk_mu_migrated'))return;
    localStorage.setItem('bk_mu_migrated','1');
    const legacy=await new Promise(res=>{
      try{
        const r=indexedDB.open('ichiman-music',1);
        r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});
        r.onsuccess=()=>{const rq=r.result.transaction('songs','readonly').objectStore('songs').getAll();
          rq.onsuccess=()=>{try{r.result.close();}catch(e){}res(rq.result||[]);};rq.onerror=()=>res([]);};
        r.onerror=()=>res([]);
      }catch(e){res([]);}
    });
    if(!legacy.length)return;
    for(const s of legacy){try{await muDbPut(s);}catch(e){}}
    MU.songs=(await muDbAll()).sort((a,b)=>(a.added||0)-(b.added||0));
    toast(MU.songs.length+' lagu lama di perangkat ini dipindah ke akunmu');
  }catch(e){}
}
async function muCloudPull(){
  if(!supa||!ME||MUC.pulling)return;MUC.pulling=true;
  try{
    const {data,error}=await supa.from('songs').select('*').order('added',{ascending:true});
    if(error)throw error;
    const rows=data||[];
    console.log('[musik] lagu dari server:',rows.length);
    if(!rows.length&&!MU.songs.length)await muImportLegacy();
    const cloud=new Set(rows.map(r=>r.id)),local={};
    MU.songs.forEach(s=>local[s.id]=s);
    const out=rows.map(r=>muRowToSong(r,local[r.id]));
    MU.songs.forEach(s=>{if(!cloud.has(s.id)){muPush(s);out.push(s);}});
    /* SEMBUHAN COVER: lagu yang sudah ada di akun tapi cover_path-nya kosong,
       sementara cover-nya masih tersimpan di perangkat ini (pemilik lagu) →
       di-upload otomatis sekali, biar cover tampil juga di akun lain. */
    let healed=0;
    rows.forEach(async r=>{
      if(r.cover_path)return;
      const loc=local[r.id];
      if(!loc||!loc.cover||!/^(data:image|blob:)/.test(loc.cover))return;
      try{
        const b=await muCoverBlob(loc.cover);
        if(!b)return;
        const p=(r.user_id||ME.id)+'/'+r.id+'_c.jpg';
        const up=await supa.storage.from('music').upload(p,b,{upsert:true,contentType:b.type||'image/jpeg'});
        if(up.error)return;
        const {error:uerr}=await supa.from('songs').update({cover_path:p}).eq('id',r.id);
        if(uerr)return;
        const m=out.find(x=>x.id===r.id);
        if(m){m.cover_path=p;m.cover=muPub(p);}
        healed++;
        if(healed===1)toast('Cover lagu disinkronkan ke semua akun ✓');
        if(cur==='musik'){muRenderList();muState();}
      }catch(e){}
    });
    out.sort((a,b)=>(a.added||0)-(b.added||0));
    MU.songs=out;
    if(cur==='musik')renderView();else{muRenderList();muState();}
  }catch(e){toast('Gagal memuat lagu dari akun: '+esc(String(e.message||e)));}
  MUC.pulling=false;
}

/* ---------- muLoad / muSave / muRemove versi cloud ---------- */
muLoad=async function(){
  const ok=await muOpen();
  if(!ok&&!MU.warned){MU.warned=true;toast('Penyimpanan lagu tidak tersedia — lagu hanya sementara');}
  MU.songs=(await muDbAll()).sort((a,b)=>(a.added||0)-(b.added||0));MU.loaded=true;
  if(supa&&ME)muCloudPull();
};
muSave=async function(){
  const title=muEl('mu-f-title').value.trim();
  if(!title){toast('Isi judul lagu dulu');muEl('mu-f-title').focus();return;}
  const old=MU.edit==='new'?null:muSong(MU.edit);
  const file=muEl('mu-f-file').files&&muEl('mu-f-file').files[0],url=muEl('mu-f-url').value.trim();
  if(!old&&!file&&!url){toast('Pilih file audio atau isi link audio');return;}
  if(file&&!/^audio\//.test(file.type||'audio/x')){toast('File harus berupa audio');return;}
  const s=old?{...old}:{id:'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),added:Date.now()};
  s.title=title;s.artist=muEl('mu-f-artist').value.trim();s.lyrics=muEl('mu-f-lyr').value;
  if(MU.cover!==undefined)s.cover=MU.cover;else s.cover=s.cover||'';
  let changedSrc=false;
  if(file){s.blob=file;s.url='';s.dur=await muDur(file);s._newAudio=true;changedSrc=true;}
  else if(url&&url!==(old&&old.url)){s.url=url;s.blob=null;s.dur=0;s._newAudio=false;changedSrc=true;}
  if(!(await muDbPut(s))){
    /* penyimpanan browser penuh / gagal → lagu tetap diselamatkan ke akun */
    if(supa&&ME&&await muPush(s)){
      MU.songs.push(s);MU.edit=null;MU.cover=undefined;
      renderView();toast('Lagu aman di akunmu (penyimpanan perangkat penuh)');
    }
    return;
  }
  const i=MU.songs.findIndex(x=>x.id===s.id);if(i>=0)MU.songs[i]=s;else MU.songs.push(s);
  MU.edit=null;MU.cover=undefined;
  if(MU.cur===s.id){if(changedSrc)muPlay(s.id);else{MU.lrc=muParse(s.lyrics);}}
  toast(old?'Lagu diperbarui':'Lagu ditambahkan');
  renderView();
  if(supa&&ME)muPush(s).then(ok=>{if(ok)toast('Tersinkron ke akun ✓');});
};
muRemove=async function(id){
  const s=muSong(id);if(!s)return;
  if(s.user_id&&s.user_id!==(ME&&ME.id)){toast('Lagu ini milik '+(s.owner||'pemain lain')+' — tidak bisa dihapus');return;}
  if(!confirm('Hapus lagu “'+s.title+'” dari daftar?'))return;
  await muDbDel(id);MU.songs=MU.songs.filter(x=>x.id!==id);
  if(MU.cur===id){
    MU.a.pause();MU.a.removeAttribute('src');try{MU.a.load();}catch(e){}
    if(MU.url){try{URL.revokeObjectURL(MU.url);}catch(e){}MU.url='';}
    MU.cur=null;MU.lrc={timed:false,lines:[]};
  }
  if(MU.edit===id)MU.edit=null;
  toast('Lagu dihapus');renderView();muState();
  if(supa&&ME){
    try{supa.from('songs').delete().eq('id',id).then(()=>{},()=>{});}catch(e){}
    const objs=[s.audio_path,s.cover_path].filter(Boolean);
    if(objs.length){try{supa.storage.from('music').remove(objs).then(()=>{},()=>{});}catch(e){}}
  }
};

/* ---------- ganti akun → muat ulang daftar lagu milik akun itu ---------- */
if(typeof enterApp==='function'){
  const _enterApp=enterApp;
  enterApp=async function(){
    try{await _enterApp.apply(this,arguments);}
    finally{try{MU.loaded=false;if(ME)await muLoad();}catch(e){}}
  };
}

/* ---------- sprint 60 detik: skor masuk papan peringkat global (tanpa bot) ---------- */
endSprint=function(){
  if(!sp||sp.done)return;
  sp.done=true;clearInterval(sp.timer);
  const xp=Math.floor(sp.score/2),prevBest=store.best;
  if(sp.score>store.best){store.best=sp.score;sv('best',store.best);}
  if(xp>0)addXP(xp);
  if(supa&&ME&&sp.score>0){lbSubmit(sp.score).then(()=>lbLoad()).catch(()=>{});}
  showModal(`
    <div class="rstamp">しゅうりょう</div>
    <div class="rbig">${sp.score}<small> poin</small></div>
    <p class="rsub">${sp.ok} benar · ${sp.ng} salah · combo terbaik ×${sp.maxMult}${sp.score>prevBest?' · <b style="color:var(--blue)">REKOR BARU!</b>':''}</p>
    <div class="rxp">${ic('zap')} +${xp} XP</div>
    <div class="rrank" id="mprank">${ic('trophy')} ${supa&&ME?'Skor dikirim ke papan peringkat global':'Masuk akun untuk masuk papan global'}</div>
    <div class="mrow">
      <button class="btn red" id="magain">${ic('re')} Main lagi</button>
      <button class="btn" id="mclose">Tutup</button>
    </div>`);
  document.getElementById('magain').onclick=()=>{closeModal();startSprint();};
  document.getElementById('mclose').onclick=()=>{closeModal();renderView();};
};
})();

/* ============ blok script #8/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* =================== PATCH V2.8 — KOKOROGAME (心構え) ===================
   Sumber materi: "じっしゅうせいのこころがまえ — SIKAP PESERTA MAGANG KE JEPANG"
   (LPK Magange Jepang, 30 aturan: Jepang + romaji + arti Indonesia).
   Fitur: materi 30 aturan (+ penjelasan gampang, TTS, centang hafal),
   kuis form 2 arah, rekor & XP. Progres ikut sinkron ke akun (payload progress).
   ======================================================================== */
(function(){
ICONS.heart='<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.51 4.04 3 5.5l7 7Z"/>';

/* g: 0=Sikap Dasar 1=Kalau Nggak Paham/Salah 2=Di Tempat Kerja 3=Hidup Sehari-hari */
const KG_DATA=[
{n:1,g:0,jp:'きそくをまもります。',ro:'KISOKU WO MAMORIMASU',id:'MENTAATI PERATURAN.',gmp:'Aturan di tempat kerja, sekolah, atau asrama wajib dituruti. Di Jepang, nurut pada aturan itu tanda orang dewasa yang bisa dipercaya.'},
{n:2,g:0,jp:'いっしょうけんめいがんばります。',ro:'ISSHOUKENMEI GANBARIMASU',id:'BERUSAHA DENGAN KERAS DAN BERSUNGGUH-SUNGGUH.',gmp:'Kerjanya dikerjain dari hati, nggak setengah-setengah. Yang dinilai bukan cuma hasil, tapi juga usaha yang kelihatan.'},
{n:3,g:0,jp:'みます。ききます。かんがえます。',ro:'MIMASU, KIKIMASU, KANGAEMASU',id:'MELIHAT. MENDENGAR. BERPIKIR.',gmp:'Sebelum ngapa-ngapain: amati dulu, dengerin dulu, pikir dulu. Jangan asal gas — ini cara belajar tercepat di tempat baru.'},
{n:4,g:0,jp:'たいせつなことをメモします。',ro:'TAISETSUNA KOTO WO MEMO SHIMASU',id:'MENCATAT HAL-HAL YANG PENTING.',gmp:'Instruksi penting WAJIB dicatet. Pelatih Jepang sebel kalau hal yang sama harus dijelasin berkali-kali gara-gara nggak dicatet.'},
{n:5,g:0,jp:'あいさつします。',ro:'AISATSU SHIMASU',id:'MEMBERI SALAM DENGAN RIANG DAN BERSEMANGAT.',gmp:'"Ohayou gozaimasu" ucapkan dengan senyum dan suara jelas. Aisatsu itu "wajah" kamu di tempat kerja — salam yang semangat = kesan yang bagus.'},
{n:6,g:0,jp:'へんじをします。だまりません。',ro:'HENJI WO SHIMASU, DAMARIMASEN',id:'MENJAWAB DENGAN JUJUR. TIDAK BOLEH DIAM SAJA.',gmp:'Ditanya = dijawab apa adanya. Nggak tau? Bilang nggak tau. Diam pas ditanya dianggap nggak sopan.'},
{n:7,g:0,jp:'じかんをまもります。',ro:'JIKAN WO MAMORIMASU',id:'TEPAT WAKTU.',gmp:'Bukan cuma "nggak telat" — dateng 10 menit sebelumnya. Di Jepang telat 1 menit aja itu udah masalah besar.'},
{n:8,g:0,jp:'きょうりょくします。',ro:'KYOURYOKU SHIMASU',id:'BEKERJASAMA.',gmp:'Bantuin rekan kerja, nggak pilih-pilih tugas, nggak mikir "itu bukan kerjaan gue". Tim yang kompak yang dinilai bagus.'},
{n:9,g:0,jp:'かんしゃをわすれません。「ありがとうございます」といいます。',ro:'KANSYA WO WASUREMASEN, [ARIGATOU GOZAIMASU] TO IIMASU',id:'TIDAK LUPA BERTERIMAKASIH. MENGUCAPKAN TERIMAKASIH.',gmp:'Biasain ucap "arigatou gozaimasu" untuk hal-hal kecil. Orang yang sering berterima kasih pasti disukai semua orang.'},
{n:10,g:1,jp:'わからないときは、しつもんします。「はい」といいません。だまりません。じぶんできめません。',ro:'WAKARANAI TOKI WA SITSUMON SHIMASU, [HAI] TO IIMASEN, DAMARIMASEN, JIBUN DE KIMEMASEN',id:'JIKA BELUM MENGERTI, JANGAN MENJAWAB "HAI", TETAPI BERTANYA. TIDAK BERDIAM DIRI. TIDAK MEMUTUSKAN SENDIRI.',gmp:'Nggak ngerti? TANYA — jangan jawab "hai" sok paham, jangan diem, jangan nebak-nebak sendiri. Salah gara-gara nggak nanya itu lebih parah.'},
{n:11,g:1,jp:'まちがえたときは、すぐにあやまります。いいわけをしません。はんせいします。',ro:'MACHIGAETA TOKI WA SUGU NI AYAMARIMASU, IIWAKE WO SHIMASEN, HANSEI SHIMASU',id:'PADA SAAT MELAKUKAN KESALAHAN HARUS SEGERA MEMINTA MAAF.',gmp:'Keliru? Langsung minta maaf "sumimasen, machigaemashita" — tanpa cari alasan, terus introspeksi. Alasan-alasan malah bikin keadaan parah.'},
{n:12,g:1,jp:'まちがえたときに、わらいません。',ro:'MACHIGAETA TOKI NI, WARAIMASEN',id:'PADA SAAT MELAKUKAN KESALAHAN TIDAK BOLEH SENYUM ATAU TERTAWA.',gmp:'Pas salah atau pas dibentak, jangan senyum-tawa. Di Jepang itu dianggap nggak serius atau malah ngeyel.'},
{n:13,g:1,jp:'「まちがいはなんですか」「どうしてまちがえましたか」とかんがえて、おなじまちがいはしません。',ro:'[MACHIGAI WA NAN DESUKA], [DOUSHITE MACHIGAEMASHITAKA] TO KANGAETE, ONAJI MACHIGAI WA SHIMASEN',id:'MEMAHAMI KESALAHAN YANG TELAH DILAKUKAN, MENCARI SEBABNYA DAN MENCARI UPAYA SUPAYA TIDAK MENGULANGI KESALAHAN YANG SAMA.',gmp:'Abis salah, tanya diri sendiri: "salahnya apa? kenapa bisa?" Catet biar nggak keulang. Salah boleh, salah yang sama jangan.'},
{n:14,g:2,jp:'あんぜんにきをつけます。',ro:'ANZEN NI KI WO TSUKEMASU',id:'HATI-HATI DAN MENGUTAMAKAN KESELAMATAN KERJA.',gmp:'Keselamatan nomor satu: pake APD, ikut prosedur, jangan ngebut. Cedera itu rugi semua pihak.'},
{n:15,g:2,jp:'しごとのまえにじゅんびをします。しごとのあとでかたづけます。',ro:'SHIGOTO NO MAENI JYUNBI WO SHIMASU, SHIGOTO NO ATODE KATAZUKEMASU',id:'MEMPERSIAPKAN SEBELUM MULAI BEKERJA. MEMBERESKAN SETELAH SELESAI BEKERJA.',gmp:'Sebelum kerja siapin alat & bahan, sesudah kerja beresin & kembaliin. Ini kebiasaan wajib di pabrik Jepang.'},
{n:16,g:2,jp:'しごとのじかんはしごとをします。',ro:'SHIGOTO NO JIKAN WA SHIGOTO WO SHIMASU',id:'BEKERJA PADA JAM KERJA.',gmp:'Jam kerja = fokus kerja. Nggak main HP, nggak ngobrol lama, nggak ngelamun. Santainya ya pas jam istirahat.'},
{n:17,g:2,jp:'じぶんでしごとをさがします。',ro:'JIBUN DE SHIGOTO WO SAGASHIMASU',id:'MENCARI PEKERJAAN SENDIRI.',gmp:'Selesai satu tugas? Jangan berdiri doang — cari kerjaan berikutnya sendiri, jangan nunggu disuruh.'},
{n:18,g:2,jp:'しごとははやくします。せいかくにします。さいごにチェックします。',ro:'SHIGOTO WO HAYAKU SHIMASU, SEIKAKU NI SHIMASU, SAIGO NI CHEKKU WO SHIMASU',id:'BEKERJA CEPAT DAN TEPAT, KEMUDIAN MEMERIKSANYA.',gmp:'Kerjanya cepat + teliti, dan sebelum diserahin SELALU cek ulang. Cek ulang 1 menit bisa nyegah masalah seharian.'},
{n:19,g:2,jp:'どうぐをたいせつにつかいます。こわれたとき、なくなったとき、すぐにほうこくします。',ro:'DOUGU WO TAISETSU NI SHIMASU, KOWARETA TOKI, NAKUNATTA TOKI, SUGU NI HOUKOKU SHIMASU',id:'MENGGUNAKAN ALAT DENGAN SEBAIK-BAIKNYA. JIKA RUSAK, HILANG SEGERA MELAPOR.',gmp:'Alat dipelihara, jangan dikasaran. Rusak/hilang? Langsung lapor — jangan disembunyiin. Lapor = aman, sembunyi = masalah gede.'},
{n:20,g:2,jp:'やすむまえにきょかをもらいます。やすんだあとであやまります。ほうこくします。',ro:'YASUMU MAENI KYOKA WO MORAIMASU, YASUNDA ATODE AYAMARIMASU, HOUKOKU SHIMASU',id:'JIKA TIDAK BISA HADIR, MEMINTA IJIN SEBELUMNYA. SAAT HADIR KEMBALI, MEMINTA MAAF DAN MELAPOR.',gmp:'Mau sakit/ijin? Kabarin & minta ijin SEBELUM jam kerja. Balik kerja? Minta maaf dulu + lapor kondisi. Jangan hilang tanpa kabar.'},
{n:21,g:2,jp:'けんこうにきをつけます。',ro:'KENKOU NI KI WO TSUKEMASU',id:'MENJAGA KESEHATAN.',gmp:'Jaga badan: makan teratur, tidur cukup, olahraga ringan. Sakit = nggak bisa kerja = nggak ada penghasilan.'},
{n:22,g:2,jp:'みのまわりをせいけつにします。',ro:'MINOMAWARI WO SEIKETSU NI SHIMASU',id:'MENJAGA KEBERSIHAN DIRI SENDIRI DAN SEKITARNYA.',gmp:'Diri, seragam, dan area kerja selalu bersih rapi. Kebersihan di Jepang itu wajib, bukan gaya-gayaan.'},
{n:23,g:2,jp:'まいにちきがえます。ハンカチをもちあるきます。',ro:'MAINICHI KIGAEMASU, HANKACHI WO MOCHI ARUKIMASU',id:'SETIAP HARI GANTI PAKAIAN. SELALU MEMBAWA SAPU TANGAN.',gmp:'Baju jangan diulang terus — ganti tiap hari. Sapu tangan selalu ada di kantong, itu "perlengkapan wajib" di Jepang.'},
{n:24,g:2,jp:'かみをきります。つめをきります。ひげをそります。',ro:'KAMI WO KIRIMASU, TSUME WO KIRIMASU, HIGE WO SORIMASU',id:'MEMANGKAS RAMBUT, MEMOTONG KUKU, MENCUKUR KUMIS DAN JENGGOT DENGAN RAPI.',gmp:'Rambut rapi, kuku pendek, kumis dibersihin. Penampilan bersih = tanda orang yang disiplin.'},
{n:25,g:3,jp:'はなみずはティッシュでかみます。つばをみちにはきません。',ro:'HANAMIZU WA TISSU DE KAMIMASU, TSUBA WO MICHI NI HAKIMASEN',id:'MEMBUANG INGUS DENGAN TISSUE. TIDAK BOLEH MEMBUANG LUDAH DI JALAN DAN TEMPAT UMUM.',gmp:'Ingus pake tissue terus dibuang ke tempat sampah. Meludah sembarangan di jalan? Nggak boleh — bisa kena teguran.'},
{n:26,g:3,jp:'まいにちそうじをします。ごみはごみばこにすてます。',ro:'MAINICHI SOUJI WO SHIMASU, GOMI WA GOMI BAKO NI SUTEMASU',id:'SETIAP HARI MEMBERSIHKAN. MEMBUANG SAMPAH PADA TEMPATNYA.',gmp:'Bersih-bersih tiap hari (bukan tiap minggu!), sampah ke tempatnya. Di Jepang aturan buang sampah diatur ketat banget.'},
{n:27,g:3,jp:'たばこをすいません。',ro:'TABAKO WO SUIMASEN',id:'TIDAK MEROKOK.',gmp:'Nggak merokok. Banyak pabrik & asrama magang larang rokok total — dan ini masuk penilaian kamu.'},
{n:28,g:3,jp:'せんたくやそうじなど、じぶんのことをじぶんでします。',ro:'SENTAKU YA SOUJI NADO JIBUN NO KOTO WO JIBUN DE SHIMASU',id:'UNTUK HIDUP MANDIRI DI JEPANG, BIASAKAN MENCUCI PAKAIAN, MEMBERSIHKAN KAMAR DSB, SENDIRI.',gmp:'Cuci baju, beresin kamar, urusan diri sendiri dikerjain sendiri. Biasain dari sekarang biar nggak kaget nanti.'},
{n:29,g:3,jp:'でんきやみずなどをせつやくします。',ro:'DENKI YA MIZU NADO WO SETSUYAKU SHIMASU',id:'MENGHEMAT LISTRIK, AIR DSB.',gmp:'Matiin lampu & AC pas nggak dipake, tutup keran. Boros listrik/air di asrama itu nyisain biaya buat semua orang.'},
{n:30,g:3,jp:'ごはんをのこしません。',ro:'GOHAN WO NOKOSHIMASEN',id:'TIDAK BOLEH BOROS. TIDAK MENYISAKAN MAKANAN.',gmp:'Masak/ambil sesuai porsi, habiskan makanan. Nyisain makanan di Jepang dianggap nggak sopan ke orang yang masak.'}
];
const KG_GROUPS=[
 {jp:'きほんの こころがまえ',label:'Sikap Dasar (1-9)',desc:'Sembilan sikap inti yang paling sering ditanya pas interview & orientation. Kuasain dulu yang ini.'},
 {jp:'しつもん・あやまり',label:'Kalau Nggak Paham / Salah (10-13)',desc:'BAGIAN PENTING: cara nanya waktu nggak ngerti, dan sikap waktu keliru. Di Jepang ini dinilai berat.'},
 {jp:'しごとの とき',label:'Di Tempat Kerja (14-24)',desc:'Standar kerja harian: keselamatan, persiapan, fokus, alat, ijin, kesehatan, sampai penampilan.'},
 {jp:'まいにちの せいかつ',label:'Hidup Sehari-hari (25-30)',desc:'Aturan hidup di Jepang yang paling beda dari Indonesia. Biasain dari sekarang biar nggak kaget.'}
];
const KG={sub:'materi',grp:'all',auto:null};

function kgBonusCheck(){
  if(store.kg.size>=KG_DATA.length&&!ls('kgbonus',false)){sv('kgbonus',true);addXP(30);toast('+30 XP · semua 30 kokorogame ditandai hafal! すばらしい!');}
}
function kgPct(){return Math.round(store.kg.size/KG_DATA.length*100);}

function renderKokoro(w){
  w.innerHTML=vhead('こころ','Kokorogame','じっしゅうせいのこころがまえ','Sikap peserta magang ke Jepang — 30 aturan wajib dari materi LPK Magange Jepang. Dengarkan bunyinya, pahami artinya, centang yang udah hafal, lalu uji diri di kuis.')+`
  <div class="subtabs" id="kgsub">
    <button data-s="materi" class="${KG.sub==='materi'?'active':''}">Materi 30 Aturan</button>
    <button data-s="kuis" class="${KG.sub==='kuis'?'active':''}">Kuis Hafalan</button>
  </div>
  <div id="kgbody"></div>`;
  w.querySelector('#kgsub').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    KG.sub=b.dataset.s;renderView();
  };
  renderKokoroBody(w.querySelector('#kgbody'));
}
function renderKokoroBody(b){
  if(KG.sub==='kuis'){renderKgKuis(b);return;}
  const chips=[['all','Semua'],['0','Sikap Dasar'],['1','Kalau Salah'],['2','Di Tempat Kerja'],['3','Hidup Sehari-hari']];
  const list=KG_DATA.filter(r=>KG.grp==='all'||String(r.g)===KG.grp);
  b.innerHTML=`
  <div class="panel">
    <h3>${ic('heart')} Apa itu Kokorogame? <span class="vj">こころがまえ</span></h3>
    <p class="psub"><b>こころがまえ (kokoro-gamae)</b> artinya "sikap hati / kesiapan mental". Sebelum berangkat ke Jepang, semua peserta magang wajib hafal <b>30 sikap ini</b> — nanti dibahas terus di orientation, dan nilai lu di LPK nyambung ke sini.</p>
    <div class="kgsteps">
      <div class="kgstep"><span class="kgn">1</span><span><b>Dengarkan</b> — tekan tombol 🔊 di tiap kartu, tiru bunyinya sampai lancar.</span></div>
      <div class="kgstep"><span class="kgn">2</span><span><b>Pahami</b> — baca arti merah + kotak <b>"Gampangnya"</b> di bawahnya.</span></div>
      <div class="kgstep"><span class="kgn">3</span><span><b>Hafalkan</b> — klik kartu buat centang hafal, lalu buktiin di tab <b>Kuis Hafalan</b>.</span></div>
    </div>
  </div>
  <div class="panel kgstats">
    <div class="pgroup"><div class="prow"><span>Hafalan lu</span><b>${store.kg.size}/${KG_DATA.length} (${kgPct()}%)</b></div><div class="pbar"><i class="g" style="width:${kgPct()}%"></i></div></div>
    <div class="kgacts">
      <button class="btn sm" id="kgall">${ic('check')} Tandai semua hafal</button>
      <button class="btn sm" id="kgclear">${ic('re')} Kosongkan</button>
      <button class="btn sm red" id="kgtoquiz">${ic('swords')} Uji sekarang</button>
    </div>
  </div>
  <div class="toolbar"><div class="chips">${chips.map(c=>`<button class="chip ${KG.grp===c[0]?'active':''}" data-g="${c[0]}">${c[1]}</button>`).join('')}</div></div>
  <div class="kgwrap">${KG_GROUPS.map((g,gi)=>{
    const rows=list.filter(r=>r.g===gi);if(!rows.length)return'';
    return `<div class="kghead"><span class="khjp">${g.jp}</span><span class="khlb">${g.label}</span></div><p class="kgdesc">${g.desc}</p>`+
    rows.map(r=>`
      <div class="kgcard ${store.kg.has(r.n)?'hafal':''}" data-n="${r.n}">
        <div class="kgnum">${r.n}</div>
        <div class="kgmain">
          <div class="kgjp">${r.jp}<button class="iconbtn spk" data-say="${esc(r.jp)}" title="Dengar">${ic('vol')}</button></div>
          <div class="kgro">${r.ro}</div>
          <div class="kgid">${r.id}</div>
          <div class="kggmp"><b>Gampangnya:</b> ${r.gmp}</div>
        </div>
        <div class="kgchk" title="Tandai hafal">${store.kg.has(r.n)?ic('check'):''}</div>
      </div>`).join('');
  }).join('')}</div>`;
  b.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>{KG.grp=ch.dataset.g;renderKokoroBody(b);});
  b.querySelector('#kgall').onclick=()=>{store.kg=new Set(KG_DATA.map(r=>r.n));sv('kg',[...store.kg]);kgBonusCheck();renderKokoroBody(b);};
  b.querySelector('#kgclear').onclick=()=>{if(!confirm('Hapus semua tanda hafal kokorogame?'))return;store.kg=new Set();sv('kg',[]);renderKokoroBody(b);};
  b.querySelector('#kgtoquiz').onclick=()=>{KG.sub='kuis';KG.auto='kilat';renderView();};
  b.querySelector('.kgwrap').onclick=e=>{
    if(e.target.closest('.spk'))return;
    const c=e.target.closest('.kgcard');if(!c)return;
    const n=+c.dataset.n;
    if(store.kg.has(n))store.kg.delete(n);else store.kg.add(n);
    sv('kg',[...store.kg]);kgBonusCheck();
    renderKokoroBody(b);
  };
}

/* ---------- kuis (form latihan) ---------- */
function kgBuild(n){
  const items=(n>=KG_DATA.length)?KG_DATA.slice():shuffle(KG_DATA.slice()).slice(0,n);
  const start=Math.random()<.5;
  return items.map((r,idx)=>{
    const toJP=((idx+(start?0:1))%2===0);
    const wrong=shuffle(KG_DATA.filter(x=>x.n!==r.n)).slice(0,3);
    const four=shuffle([r].concat(wrong));
    const note=`<b>No. ${r.n}.</b> ${r.jp} <span class="muted">(${r.ro})</span><br>${r.id}`;
    if(toJP)return{r,q:`<span class="tq">${esc(r.id)}</span>`,sub:'Pilih kalimat Jepang (romaji) yang sesuai',opts:four.map(x=>x.ro),a:four.indexOf(r),note};
    return{r,q:`<span class="pq">${esc(r.jp)}</span> <button class="iconbtn spk" data-say="${esc(r.jp)}" title="Dengar">${ic('vol')}</button>`,sub:'Artinya yang mana?',opts:four.map(x=>x.id),a:four.indexOf(r),note};
  });
}
function kgRunQuiz(box,qs){
  let qi=0,score=0;const wrong=[];
  function draw(){
    if(qi>=qs.length)return finish();
    const q=qs[qi];
    box.innerHTML=`
      <div class="panel qpanel">
      <div class="quiz-top"><span>Soal ${qi+1} / ${qs.length}</span><span>${ic('ok')} ${score} benar</span></div>
      <div class="qprog"><i style="width:${qi/qs.length*100}%"></i></div>
      <div class="qbig">${q.q}<div class="stampwrap"></div></div>
      <div class="qsub-c">${q.sub}</div>
      <div class="qopts">${q.opts.map((o,i)=>`<button class="qopt" data-i="${i}">${esc(o)}</button>`).join('')}</div>
      <div class="qfb"></div></div>`;
    fitQuiz(box);
    const btns=[...box.querySelectorAll('.qopt')];
    btns.forEach(bt=>bt.onclick=()=>{
      btns.forEach(x=>x.disabled=true);
      const i=+bt.dataset.i,good=i===q.a;
      btns[q.a].classList.add('correct');
      if(good){score++;stamp(box.querySelector('.stampwrap'),'せいかい');}
      else{
        bt.classList.add('wrong');wrong.push(q);
        stamp(box.querySelector('.stampwrap'),'ざんねん');
        box.querySelector('.qfb').innerHTML=`<div class="qnote">${q.note}</div>`;
      }
      setTimeout(()=>{qi++;draw();},good?800:1900);
    });
  }
  function finish(){
    if(score>(store.kgbest||0)){store.kgbest=score;sv('kgbest',store.kgbest);}
    const xp=score*5;if(xp>0)addXP(xp);
    const pct=score/qs.length;
    const msg=pct===1?'パーフェクト! — Sempurna, semua hafal!':pct>=.9?'ごうかく! — LULUS. Hafalan lu udah kuat!':pct>=.7?'いいね — Bagus! Benehin nomor yang salah, terus ulangi.':pct>=.4?'まだまだ — Oke, balik ke materi dulu, baca kotak "Gampangnya".':'がんばって! — Jangan nyerah. Baca pelan-pelan satu-satu, pasti bisa.';
    box.innerHTML=`
      <div class="panel qpanel qdone">
        <div class="rb">${score} / ${qs.length}</div>
        <p class="qdmsg">${msg}</p>
        ${wrong.length?`<p class="muted">Pelajari lagi: nomor ${wrong.map(w=>w.r.n).sort((a,b)=>a-b).join(', ')}</p>`:''}
        <p class="muted">${xp>0?`${ic('zap')} +${xp} XP · `:''}Rekor terbaik: ${store.kgbest}/${KG_DATA.length} (lulus = 27)</p>
        <div class="fc-btns">
          ${wrong.length?`<button class="btn blue" id="kgwrong">${ic('re')} Ulangi ${wrong.length} soal yang salah</button>`:''}
          <button class="btn red" id="kgretry">${ic('zap')} Ulangi dari awal</button>
          <button class="btn" id="kgback">${ic('book')} Menu materi</button>
        </div>
      </div>`;
    const wb=box.querySelector('#kgwrong');if(wb)wb.onclick=()=>kgRunQuiz(box,wrong.map(w=>({...w})));
    box.querySelector('#kgretry').onclick=()=>kgRunQuiz(box,kgBuild(qs.length));
    box.querySelector('#kgback').onclick=()=>{KG.sub='materi';renderView();};
    toast(`Kuis kokorogame selesai: ${score}/${qs.length}`);
  }
  draw();
}
function renderKgKuis(b){
  const best=store.kgbest||0;
  b.innerHTML=`
  <div class="panel">
    <h3>${ic('swords')} Form Kuis Kokorogame <span class="vj">こころがまえ クイズ</span></h3>
    <p class="psub">Form latihan sebelum ujian hafalan di LPK. Soalnya acak, dua arah: <b>arti → Jepang</b> dan <b>Jepang → arti</b>. Tiap jawaban salah langsung dikasih pembahasannya, jadi sekalian belajar.</p>
    <div class="fc-btns">
      <button class="btn red" id="kgq10">${ic('zap')} Latihan Kilat — 10 soal acak</button>
      <button class="btn" id="kgq30">${ic('book')} Ujian Penuh — 30 soal</button>
    </div>
    <p class="muted" style="margin-top:12px">${ic('trophy')} Rekor terbaik lu: <b>${best}/${KG_DATA.length}</b>${best>0?(best>=27?' — udah level LULUS!':' — targetnya 27 biar lulus.'):' — belum ada, mulai dulu!'}</p>
    <p class="muted">Tiap jawaban benar = +5 XP. Selesaikan Ujian Penuh dengan 30/30 buat bonus pede masuk ujian.</p>
  </div>
  <div id="kgquizzone"></div>`;
  const z=b.querySelector('#kgquizzone');
  b.querySelector('#kgq10').onclick=()=>kgRunQuiz(z,kgBuild(10));
  b.querySelector('#kgq30').onclick=()=>kgRunQuiz(z,kgBuild(30));
  if(KG.auto){const m=KG.auto;KG.auto=null;kgRunQuiz(z,kgBuild(m==='kilat'?10:30));}
}

/* daftarkan tab Kokorogame + susun ulang navigasi (pola sama dgn patch Profil) */
VIEWS.kokoro={jp:'こころ',label:'Kokorogame',render:renderKokoro};
(function(){
  const order=['home','kana','kotoba','bunpou','doushi','kokoro','kyousou','profile'],nv={};
  order.forEach(k=>{if(VIEWS[k])nv[k]=VIEWS[k];});
  Object.keys(VIEWS).forEach(k=>{if(!nv[k])nv[k]=VIEWS[k];});
  Object.keys(VIEWS).forEach(k=>delete VIEWS[k]);Object.assign(VIEWS,nv);
})();
buildNav();
})();

/* ============ blok script #9/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* =================== PATCH V3.0 — INTRO VIDEO ===================
   Video pembuka pas aplikasi baru dibuka (sekali per sesi buka).
   Video-nya di-upload manual ke repo GitHub, ditaruh di folder yang SAMA
   dengan index.html, dengan nama file persis:
     - intro-hp.mp4      → rasio 9:16  (buat HP / layar tegak)
     - intro-laptop.mp4  → rasio 16:9  (buat laptop / PC / layar mendatar)
   Kelakuan:
   - Dipilih otomatis sesuai orientasi layar; kalau satu gak ada, pakai
     yang satunya (object-fit:cover jadi resolusi apapun aman).
   - Kalau dua-duanya gak ada → intro di-skip diam-diam, aplikasi langsung
     kebuka normal (gak bakal nyangkut layar item).
   - Autoplay dicoba pakai suara dulu; kalau browser blokir, lanjut mode
     bisu + muncul tombol "Putar dengan suara"; kalau autoplay total diblokir,
     muncul tombol play besar.
   - Tombol "Lewati ✕" selalu ada, esc juga bisa. Abis selesai/skip,
     dalam sesi yang sama gak diulang (sessionStorage).
*/
(function(){
  try{if(sessionStorage.getItem('intro-done'))return;}catch(e){}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const list=innerWidth<innerHeight?['./intro-hp.mp4','./intro-laptop.mp4']:['./intro-laptop.mp4','./intro-hp.mp4'];
  const ov=document.createElement('div');ov.id='intro';
  ov.innerHTML='<video playsinline preload="auto"></video>'
    +'<button class="iskip" type="button" aria-label="Lewati intro">Lewati ✕</button>'
    +'<button class="iplay" type="button" aria-label="Putar intro"><span>▶</span></button>'
    +'<button class="iunmute" type="button" aria-label="Nyalakan suara">🔊 Putar dengan suara</button>'
    +'<div class="ibar"></div>';
  document.body.appendChild(ov);
  const v=ov.querySelector('video'),bar=ov.querySelector('.ibar'),
        btSkip=ov.querySelector('.iskip'),btPlay=ov.querySelector('.iplay'),btSnd=ov.querySelector('.iunmute');
  let idx=0,gone=false,shown=false,timer=null;
  function mark(){try{sessionStorage.setItem('intro-done','1');}catch(e){}}
  function cleanup(){clearTimeout(timer);removeEventListener('keydown',onKey);}
  function done(){
    if(gone)return;gone=true;mark();cleanup();
    try{v.pause();}catch(e){}
    ov.classList.add('hide');
    setTimeout(()=>{ov.remove();document.documentElement.classList.remove('intro-lock');},480);
  }
  function abort(){ /* video gak ketemu sama sekali → buka aplikasi langsung */
    if(gone)return;gone=true;mark();cleanup();ov.remove();
  }
  function onKey(e){if(e.key==='Escape')done();}
  function next(){
    if(gone)return;clearTimeout(timer);
    if(shown){done();return;} /* error pas udah jalan → tutup aja */
    idx++;
    if(idx<list.length)load();else abort();
  }
  function load(){
    clearTimeout(timer);timer=setTimeout(next,4000);
    v.src=list[idx];v.load();
  }
  function show(){
    shown=true;
    document.documentElement.classList.add('intro-lock');
    ov.classList.add('show');
    v.addEventListener('timeupdate',()=>{if(v.duration)bar.style.width=Math.min(100,v.currentTime/v.duration*100)+'%';});
    v.addEventListener('ended',done);
    btSkip.onclick=done;
    btPlay.onclick=()=>{
      btPlay.style.display='none';v.muted=false;v.removeAttribute('muted');
      const p=v.play();
      if(p&&p.catch)p.catch(()=>{v.muted=true;v.setAttribute('muted','');const q=v.play();if(q&&q.catch)q.catch(()=>{btPlay.style.display='flex';});});
    };
    btSnd.onclick=()=>{
      btSnd.style.display='none';v.muted=false;v.removeAttribute('muted');
      const p=v.play();if(p&&p.catch)p.catch(()=>{});
    };
    addEventListener('keydown',onKey);
    v.muted=false;
    const p=v.play();
    if(p&&p.then)p.catch(()=>{ /* autoplay bersuara diblokir → mode bisu + tombol suara */
      if(gone)return;
      v.muted=true;v.setAttribute('muted','');
      const q=v.play();
      if(q&&q.then)q.then(()=>{btSnd.style.display='block';}).catch(()=>{btPlay.style.display='flex';});
      else btPlay.style.display='flex';
    });
  }
  v.addEventListener('canplay',()=>{clearTimeout(timer);if(!shown&&!gone)show();});
  v.addEventListener('error',next);
  load();
})();

/* ================= PANEL UPLOAD CHOUKAI =================
   Rahasia: tap logo べ (kiri atas) 5x berturut-turut.
   Upload audio & gambar soal ke Supabase Storage (bucket "music",
   folder "choukai/") langsung dari HP — tanpa GitHub Desktop.
   Setelah ter-upload, SEMUA pengguna bisa memutar (URL publik). */
const CK_CLOUD = SB_URL + '/storage/v1/object/public/music/choukai/';
let _ckTap = 0, _ckTapT = null;
document.getElementById('brandmark').addEventListener('click', () => {
  _ckTap++; clearTimeout(_ckTapT); _ckTapT = setTimeout(() => { _ckTap = 0; }, 1800);
  if (_ckTap >= 5) { _ckTap = 0; ckPanel(); }
});
function ckPanel() {
  if (document.getElementById('ckup')) return;
  const ov = document.createElement('div'); ov.id = 'ckup';
  ov.style.cssText = 'position:fixed;inset:0;z-index:6000;background:rgba(37,43,71,.62);display:grid;place-items:center;padding:16px;overflow:auto';
  ov.innerHTML =
    '<div style="background:var(--paper);border:2.5px solid var(--ink);border-radius:18px;max-width:440px;width:100%;padding:20px;box-shadow:8px 8px 0 rgba(37,43,71,.35);font-size:13.5px;color:var(--ink)">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">' +
    '<b style="font-size:16px">📦 Panel Upload Choukai</b>' +
    '<button id="ckup-x" class="btn sm" type="button">Tutup</button></div>' +
    '<p id="ckup-auth" class="muted" style="margin:8px 0 0">Cek login…</p>' +
    '<div style="margin-top:12px;border:1.5px dashed var(--ink);border-radius:12px;padding:12px">' +
    '<b>1) Audio — 185 MP3</b>' +
    '<p class="muted" style="margin:4px 0 8px">Pilih SEMUA file di dalam folder <b>sound/</b> (hasil extract zip). Ketuk satu file, lalu menu titik tiga → <b>Pilih semua</b>.</p>' +
    '<input id="ckup-au" type="file" multiple accept=".mp3,audio/mpeg" style="width:100%;font-size:12px">' +
    '<p id="ckup-au-n" class="muted" style="margin:6px 0 8px">Belum ada file dipilih</p>' +
    '<button id="ckup-au-b" class="btn red sm wfull" type="button" disabled>⬆ Upload Audio</button></div>' +
    '<div style="margin-top:12px;border:1.5px dashed var(--ink);border-radius:12px;padding:12px">' +
    '<b>2) Gambar soal — 26 JPG</b>' +
    '<p class="muted" style="margin:4px 0 8px">Pilih SEMUA file di dalam folder <b>gambar/</b>.</p>' +
    '<input id="ckup-im" type="file" multiple accept=".jpg,.jpeg,image/jpeg" style="width:100%;font-size:12px">' +
    '<p id="ckup-im-n" class="muted" style="margin:6px 0 8px">Belum ada file dipilih</p>' +
    '<button id="ckup-im-b" class="btn red sm wfull" type="button" disabled>⬆ Upload Gambar</button></div>' +
    '<div id="ckup-bar" style="display:none;margin-top:14px">' +
    '<div style="height:10px;border:1.5px solid var(--ink);border-radius:99px;background:#fff;overflow:hidden"><i id="ckup-fill" style="display:block;height:100%;width:0;background:var(--grad)"></i></div>' +
    '<p id="ckup-stat" style="font-weight:700;margin:6px 0 0">…</p></div>' +
    '<div id="ckup-res" style="margin-top:8px"></div>' +
    '<p class="muted" style="margin-top:12px">Jangan tutup halaman selama upload jalan. Selesai = audio & gambar langsung nyala buat semua pengguna.</p></div>';
  document.body.appendChild(ov);
  document.getElementById('ckup-x').onclick = () => ov.remove();
  ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
  (async () => {
    try {
      if (!supa) { document.getElementById('ckup-auth').textContent = '❌ Supabase belum nyambung'; return; }
      const { data } = await supa.auth.getSession();
      const u = data && data.session && data.session.user;
      document.getElementById('ckup-auth').innerHTML = u
        ? '✅ Login sebagai <b>' + esc((u.user_metadata && u.user_metadata.username) || u.email || 'user') + '</b>'
        : '❌ <b>Belum login.</b> Login dulu di layar awal aplikasi, lalu buka panel ini lagi.';
    } catch (e) {}
  })();
  const EXP_A = new Set(); (window.MODUL_DATA || []).forEach(b => ((b.ck && b.ck.a) || []).forEach(t => EXP_A.add(t.n)));
  const EXP_I = new Set(); (window.MODUL_DATA || []).forEach(b => EXP_I.add('bab-' + String(b.no).padStart(2, '0') + '.jpg'));
  const wire = (inpId, nId, btnId, exp, sub) => {
    const inp = document.getElementById(inpId), nEl = document.getElementById(nId), btn = document.getElementById(btnId);
    inp.addEventListener('change', () => {
      const fs = [...inp.files].filter(f => sub === 'sound' ? /\.mp3$/i.test(f.name) : /\.jpe?g$/i.test(f.name));
      const cocok = fs.filter(f => exp.has(f.name)).length;
      nEl.textContent = fs.length + ' file siap, ' + cocok + ' cocok daftar (target: ' + exp.size + ')' + (fs.length && cocok === fs.length ? ' ✅' : (fs.length ? ' ⚠️ ada nama yang nggak dikenal' : ''));
      btn.disabled = !fs.length;
      btn.onclick = async () => {
        btn.disabled = true;
        const ok = await ckUpload(fs, sub);
        if (ok !== null) nEl.textContent = ok + ' file terupload ke cloud ✅';
        btn.disabled = false;
      };
    });
  };
  wire('ckup-au', 'ckup-au-n', 'ckup-au-b', EXP_A, 'sound');
  wire('ckup-im', 'ckup-im-n', 'ckup-im-b', EXP_I, 'gambar');
  async function ckUpload(files, sub) {
    const bar = document.getElementById('ckup-bar'), fill = document.getElementById('ckup-fill'),
          stat = document.getElementById('ckup-stat'), res = document.getElementById('ckup-res');
    res.innerHTML = '';
    let u = null;
    try {
      const { data } = await supa.auth.getSession();
      u = data && data.session && data.session.user;
    } catch (e) {}
    if (!u) { res.innerHTML = '<b style="color:var(--red)">❌ Belum login — login dulu di layar awal, lalu buka panel ini lagi.</b>'; return null; }
    bar.style.display = 'block'; fill.style.width = '0';
    let ok = 0; const fail = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      stat.textContent = 'Upload ' + sub + ' ' + (i + 1) + '/' + files.length + ' — ' + f.name;
      let err = null;
      for (let c = 0; c < 2; c++) {
        try {
          const r = await supa.storage.from('music').upload('choukai/' + sub + '/' + f.name, f, { upsert: true, contentType: f.type || (sub === 'sound' ? 'audio/mpeg' : 'image/jpeg') });
          err = (r && r.error) || null;
        } catch (x) { err = x; }
        if (!err) break;
        await new Promise(z => setTimeout(z, 900));
      }
      if (err) fail.push(f.name + ((err && err.message) ? ' — ' + err.message : ''));
      else ok++;
      fill.style.width = Math.round((i + 1) * 100 / files.length) + '%';
    }
    stat.textContent = 'Beres: ' + ok + ' sukses, ' + fail.length + ' gagal.';
    res.innerHTML = fail.length
      ? '<details><summary style="cursor:pointer;font-weight:700">⚠️ ' + fail.length + ' gagal — ketuk buat lihat daftarnya</summary><div style="font-size:11px;color:var(--ink2);max-height:110px;overflow:auto">' + fail.map(esc).join('<br>') + '</div></details><p class="muted" style="margin:6px 0 0">Pilih ulang file yang gagal tadi lalu upload lagi (yang sukses nggak akan dobel).</p>'
      : '<b style="color:var(--blue)">✅ Semua masuk!</b> Cek: Modul → pilih bab → tab Choukai.';
    return ok;
  }
}


/* ============ blok script #10/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* =================== PATCH 4.0 — Kanji JLPT + Daftar Verba + header rapih =================== */
const KVRB=[[1,1,"会います","あいます","あう","会う","Bertemu"],[1,2,"買います","かいます","かう","買う","Membeli"],[1,3,"言います","いいます","いう","言う","Berkata"],[1,4,"使います","つかいます","つかう","使う","Menggunakan"],[1,5,"洗います","あらいます","あらう","洗う","Mencuci"],[1,6,"歌います","うたいます","うたう","歌う","Bernyanyi"],[1,7,"習います","ならいます","ならう","習う","Belajar"],[1,8,"払います","はらいます","はらう","払う","Membayar"],[1,9,"手伝います","てつだいます","てつだう","手伝う","Membantu"],[1,10,"笑います","わらいます","わらう","笑う","Tertawa"],[1,11,"書きます","かきます","かく","書く","Menulis"],[1,12,"聞きます","ききます","きく","聞く","Mendengar"],[1,13,"働きます","はたらきます","はたらく","働く","Bekerja"],[1,14,"歩きます","あるきます","あるく","歩く","Berjalan"],[1,15,"泳ぎます","およぎます","およぐ","泳ぐ","Berenang"],[1,16,"急ぎます","いそぎます","いそぐ","急ぐ","Bergegas"],[1,17,"脱ぎます","ぬぎます","ぬぐ","脱ぐ","Melepas pakaian"],[1,18,"防ぎます","ふせぎます","ふせぐ","防ぐ","Mencegah"],[1,19,"話します","はなします","はなす","話す","Berbicara"],[1,20,"貸します","かします","かす","貸す","Meminjamkan"],[1,21,"返します","かえします","かえす","返す","Mengembalikan"],[1,22,"消します","けします","けす","消す","Mematikan/menghapus"],[1,23,"押します","おします","おす","押す","Mendorong"],[1,24,"探します","さがします","さがす","探す","Mencari"],[1,25,"出します","だします","だす","出す","Mengeluarkan"],[1,26,"待ちます","まちます","まつ","待つ","Menunggu"],[1,27,"持ちます","もちます","もつ","持つ","Membawa/memegang"],[1,28,"立ちます","たちます","たつ","立つ","Berdiri"],[1,29,"勝ちます","かちます","かつ","勝つ","Menang"],[1,30,"打ちます","うちます","うつ","打つ","Memukul/mengetik"],[1,31,"死にます","しにます","しぬ","死ぬ","Meninggal"],[1,32,"読みます","よみます","よむ","読む","Membaca"],[1,33,"飲みます","のみます","のむ","飲む","Minum"],[1,34,"休みます","やすみます","やすむ","休む","Beristirahat"],[1,35,"住みます","すみます","すむ","住む","Tinggal"],[1,36,"頼みます","たのみます","たのむ","頼む","Meminta"],[1,37,"楽しみます","たのしみます","たのしむ","楽しむ","Menikmati"],[1,38,"進みます","すすみます","すすむ","進む","Maju"],[1,39,"選びます","えらびます","えらぶ","選ぶ","Memilih"],[1,40,"遊びます","あそびます","あそぶ","遊ぶ","Bermain"],[1,41,"飛びます","とびます","とぶ","飛ぶ","Terbang"],[1,42,"呼びます","よびます","よぶ","呼ぶ","Memanggil"],[1,43,"運びます","はこびます","はこぶ","運ぶ","Mengangkut"],[1,44,"並びます","ならびます","ならぶ","並ぶ","Berbaris"],[1,45,"学びます","まなびます","まなぶ","学ぶ","Mempelajari"],[1,46,"入ります","はいります","はいる","入る","Masuk"],[1,47,"走ります","はしります","はしる","走る","Berlari"],[1,48,"帰ります","かえります","かえる","帰る","Pulang"],[1,49,"切ります","きります","きる","切る","Memotong"],[1,50,"知ります","しります","しる","知る","Mengetahui"],[1,51,"要ります","いります","いる","要る","Membutuhkan"],[1,52,"作ります","つくります","つくる","作る","Membuat"],[1,53,"売ります","うります","うる","売る","Menjual"],[1,54,"取ります","とります","とる","取る","Mengambil"],[1,55,"撮ります","とります","とる","撮る","Memotret"],[1,56,"乗ります","のります","のる","乗る","Naik kendaraan"],[1,57,"降ります","ふります","ふる","降る","Turun (hujan, salju, dsb.)"],[1,58,"渡ります","わたります","わたる","渡る","Menyeberang"],[1,59,"曲がります","まがります","まがる","曲がる","Berbelok"],[1,60,"止まります","とまります","とまる","止まる","Berhenti"],[1,61,"始まります","はじまります","はじまる","始まる","Dimulai"],[1,62,"終わります","おわります","おわる","終わる","Berakhir"],[1,63,"困ります","こまります","こまる","困る","Kesulitan"],[1,64,"頑張ります","がんばります","がんばる","頑張る","Berusaha keras"],[1,65,"決まります","きまります","きまる","決まる","Diputuskan"],[1,66,"直ります","なおります","なおる","直る","Menjadi baik/kembali normal"],[1,67,"治ります","なおります","なおる","治る","Sembuh"],[1,68,"冷やします","ひやします","ひやす","冷やす","Mendinginkan"],[1,69,"残ります","のこります","のこる","残る","Tersisa"],[1,70,"増やします","ふやします","ふやす","増やす","Memperbanyak"],[1,71,"集まります","あつまります","あつまる","集まる","Berkumpul"],[1,72,"減らします","へらします","へらす","減らす","Mengurangi"],[1,73,"変わります","かわります","かわる","変わる","Berubah"],[1,74,"見つかります","みつかります","みつかる","見つかる","Ditemukan"],[1,75,"触ります","さわります","さわる","触る","Menyentuh"],[1,76,"踊ります","おどります","おどる","踊る","Menari"],[1,77,"怒ります","おこります","おこる","怒る","Marah"],[1,78,"謝ります","あやまります","あやまる","謝る","Meminta maaf"],[1,79,"送ります","おくります","おくる","送る","Mengirim"],[1,80,"受かります","うかります","うかる","受かる","Lulus ujian"],[1,81,"預かります","あずかります","あずかる","預かる","Menitipkan/menerima titipan"],[1,82,"光ります","ひかります","ひかる","光る","Bersinar"],[1,83,"滑ります","すべります","すべる","滑る","Tergelincir"],[1,84,"蹴ります","けります","ける","蹴る","Menendang"],[1,85,"握ります","にぎります","にぎる","握る","Menggenggam"],[1,86,"混みます","こみます","こむ","込む","Ramai/padat"],[1,87,"逃げ出します","にげだします","にげだす","逃げ出す","Kabur/lari"],[1,88,"申し込みます","もうしこみます","もうしこむ","申し込む","Mendaftar"],[1,89,"取り消します","とりけします","とりけす","取り消す","Membatalkan"],[1,90,"思います","おもいます","おもう","思う","Berpikir"],[1,91,"付き合います","つきあいます","つきあう","付き合う","Bergaul/berpacaran"],[1,92,"間に合います","まにあいます","まにあう","間に合う","Tepat waktu"],[1,93,"似合います","にあいます","にあう","似合う","Cocok"],[1,94,"拾います","ひろいます","ひろう","拾う","Memungut"],[1,95,"通います","かよいます","かよう","通う","Bolak-balik/pergi rutin"],[1,96,"扱います","あつかいます","あつかう","扱う","Menangani"],[1,97,"祝います","いわいます","いわう","祝う","Merayakan"],[1,98,"誘います","さそいます","さそう","誘う","Mengajak"],[1,99,"断ります","ことわります","ことわる","断る","Menolak"],[1,100,"返ります","かえります","かえる","返る","Kembali"],[1,101,"減ります","へります","へる","減る","Berkurang"],[2,1,"食べます","たべます","たべる","食べる","Makan"],[2,2,"見ます","みます","みる","見る","Melihat"],[2,3,"起きます","おきます","おきる","起きる","Bangun"],[2,4,"寝ます","ねます","ねる","寝る","Tidur"],[2,5,"教えます","おしえます","おしえる","教える","Mengajar/memberi tahu; Mengajarkan"],[2,6,"覚えます","おぼえます","おぼえる","覚える","Menghafal"],[2,7,"忘れます","わすれます","わすれる","忘れる","Melupakan"],[2,8,"開けます","あけます","あける","開ける","Membuka"],[2,9,"閉めます","しめます","しめる","閉める","Menutup"],[2,10,"入れます","いれます","いれる","入れる","Memasukkan"],[2,11,"出ます","でます","でる","出る","Keluar"],[2,12,"浴びます","あびます","あびる","浴びる","Mandi/mengguyur"],[2,13,"借ります","かります","かりる","借りる","Meminjam"],[2,14,"降ります","おります","おりる","降りる","Turun"],[2,15,"着ます","きます","きる","着る","Memakai pakaian"],[2,16,"います","","","いる","Ada (makhluk hidup)"],[2,17,"できます","","","できる","Bisa/dapat"],[2,18,"足ります","たります","たりる","足りる","Cukup"],[2,19,"似ます","にます","にる","似る","Mirip"],[2,20,"生きます","いきます","いきる","生きる","Hidup"],[2,21,"信じます","しんじます","しんじる","信じる","Percaya"],[2,22,"感じます","かんじます","かんじる","感じる","Merasakan"],[2,23,"過ぎます","すぎます","すぎる","過ぎる","Melewati"],[2,24,"捨てます","すてます","すてる","捨てる","Membuang"],[2,25,"調べます","しらべます","しらべる","調べる","Memeriksa; Menyelidiki"],[2,26,"集めます","あつめます","あつめる","集める","Mengumpulkan"],[2,27,"決めます","きめます","きめる","決める","Memutuskan"],[2,28,"始めます","はじめます","はじめる","始める","Memulai"],[2,29,"終えます","おえます","おえる","終える","Menyelesaikan"],[2,30,"変えます","かえます","かえる","変える","Mengubah"],[2,31,"考えます","かんがえます","かんがえる","考える","Memikirkan"],[2,32,"答えます","こたえます","こたえる","答える","Menjawab"],[2,33,"伝えます","つたえます","つたえる","伝える","Menyampaikan"],[2,34,"認めます","みとめます","みとめる","認める","Mengakui"],[2,35,"褒めます","ほめます","ほめる","褒める","Memuji"],[2,36,"叱ります","しかります","しかりる","叱る","Memarahi"],[2,37,"迎えます","むかえます","むかえる","迎える","Menjemput"],[2,38,"受けます","うけます","うける","受ける","Menerima/mengikuti"],[2,39,"付けます","つけます","つける","付ける","Memasang"],[2,40,"消えます","きえます","きえる","消える","Padam"],[2,41,"見せます","みせます","みせる","見せる","Memperlihatkan"],[2,42,"生まれます","うまれます","うまれる","生まれる","Dilahirkan"],[2,43,"疲れます","つかれます","つかれる","疲れる","Lelah"],[2,44,"壊れます","こわれます","こわれる","壊れる","Rusak"],[2,45,"汚れます","よごれます","よごれる","汚れる","Kotor"],[2,46,"遅れます","おくれます","おくれる","遅れる","Terlambat"],[2,47,"晴れます","はれます","はれる","晴れる","Cerah"],[2,48,"慣れます","なれます","なれる","慣れる","Terbiasa"],[2,49,"別れます","わかれます","わかれる","別れる","Berpisah"],[2,50,"折れます","おれます","おれる","折れる","Patah"],[2,51,"取れます","とれます","とれる","取れる","Terlepas"],[2,52,"売れます","うれます","うれる","売れる","Terjual"],[2,53,"見つけます","みつけます","みつける","見つける","Menemukan"],[2,54,"続けます","つづけます","つづける","続ける","Melanjutkan"],[2,55,"逃げます","にげます","にげる","逃げる","Melarikan diri"],[2,56,"変われます","かわれます","かわれる","変われる","Bisa berubah"],[2,57,"避けます","さけます","さける","避ける","Menghindari"],[2,58,"選べます","えらべます","えらべる","選べる","Bisa memilih"],[2,59,"届けます","とどけます","とどける","届ける","Mengantarkan"],[2,60,"預けます","あずけます","あずける","預ける","Menitipkan"],[2,61,"並べます","ならべます","ならべる","並べる","Menyusun"],[2,62,"温めます","あたためます","あたためる","温める","Menghangatkan"],[2,63,"育てます","そだてます","そだてる","育てる","Membesarkan"],[2,64,"建てます","たてます","たてる","建てる","Membangun"],[2,65,"立てます","たてます","たてる","立てる","Mendirikan"],[2,66,"植えます","うえます","うえる","植える","Menanam"],[2,67,"片付けます","かたづけます","かたづける","片付ける","Merapikan"],[2,68,"眺めます","ながめます","ながめる","眺める","Memandang; Melihat pemandangan"],[2,69,"受け入れます","うけいれます","うけいれる","受け入れる","Menerima"],[2,70,"取り替えます","とりかえます","とりかえる","取り替える","Mengganti"],[2,71,"引き受けます","ひきうけます","ひきうける","引き受ける","Mengambil tanggung jawab"],[2,72,"申し上げます","もうしあげます","もうしあげる","申し上げる","Menyampaikan (sopan)"],[2,73,"乗り換えます","のりかえます","のりかえる","乗り換える","Berganti kendaraan"],[2,74,"確かめます","たしかめます","たしかめる","確かめる","Memastikan"],[2,75,"知らせます","しらせます","しらせる","知らせる","Memberitahukan"],[2,76,"求めます","もとめます","もとめる","求める","Meminta/mencari"],[2,77,"勤めます","つとめます","つとめる","勤める","Bekerja di"],[2,78,"努めます","つとめます","つとめる","努める","Berusaha"],[2,79,"詰めます","つめます","つめる","詰める","Memadatkan/memasukkan"],[2,80,"進めます","すすめます","すすめる","進める","Memajukan"],[2,81,"受け止めます","うけとめます","うけとめる","受け止める","Menerima/menangkap"],[2,82,"述べます","のべます","のべる","述べる","Mengemukakan"],[2,83,"触れます","ふれます","ふれる","触れる","Menyentuh"],[2,84,"比べます","くらべます","くらべる","比べる","Membandingkan"],[2,85,"恐れます","おそれます","おそれる","恐れる","Takut"],[2,86,"応じます","おうじます","おうじる","応じる","Menanggapi"],[2,87,"閉じます","とじます","とじる","閉じる","Menutup"],[2,88,"増えます","ふえます","ふえる","増える","Bertambah"],[2,89,"生じます","しょうじます","しょうじる","生じる","Timbul/terjadi"],[3,1,"します","","","する","Melakukan"],[3,2,"来ます","きます","くる","来る","Datang"],[3,3,"勉強します","","","勉強する","Belajar"],[3,4,"仕事します","","","仕事する","Bekerja"],[3,5,"練習します","","","練習する","Berlatih"],[3,6,"運動します","","","運動する","Berolahraga"],[3,7,"掃除します","","","掃除する","Membersihkan"],[3,8,"洗濯します","","","洗濯する","Mencuci pakaian"],[3,9,"料理します","","","料理する","Memasak"],[3,10,"買い物します","","","買い物する","Berbelanja"],[3,11,"散歩します","","","散歩する","Jalan-jalan"],[3,12,"結婚します","","","結婚する","Menikah"],[3,13,"離婚します","","","離婚する","Bercerai"],[3,14,"電話します","","","電話する","Menelepon"],[3,15,"質問します","","","質問する","Bertanya"],[3,16,"説明します","","","説明する","Menjelaskan"],[3,17,"紹介します","","","紹介する","Memperkenalkan"],[3,18,"案内します","","","案内する","Memandu"],[3,19,"招待します","","","招待する","Mengundang"],[3,20,"予約します","","","予約する","Memesan"],[3,21,"準備します","","","準備する","Mempersiapkan"],[3,22,"確認します","","","確認する","Memeriksa"],[3,23,"連絡します","","","連絡する","Menghubungi"],[3,24,"相談します","","","相談する","Berkonsultasi"],[3,25,"約束します","","","約束する","Berjanji"],[3,26,"注意します","","","注意する","Memperhatikan/memperingatkan"],[3,27,"心配します","","","心配する","Khawatir"],[3,28,"安心します","","","安心する","Merasa lega"],[3,29,"感謝します","","","感謝する","Berterima kasih"],[3,30,"謝罪します","","","謝罪する","Meminta maaf"],[3,31,"成功します","","","成功する","Berhasil"],[3,32,"失敗します","","","失敗する","Gagal"],[3,33,"合格します","","","合格する","Lulus"],[3,34,"不合格になります","","","不合格になる","Tidak lulus"],[3,35,"出発します","","","出発する","Berangkat"],[3,36,"到着します","","","到着する","Tiba"],[3,37,"帰国します","","","帰国する","Pulang ke negara asal"],[3,38,"留学します","","","留学する","Belajar di luar negeri"],[3,39,"入学します","","","入学する","Masuk sekolah/kampus"],[3,40,"卒業します","","","卒業する","Lulus sekolah/kampus"],[3,41,"就職します","","","就職する","Mendapat pekerjaan"],[3,42,"退職します","","","退職する","Berhenti bekerja"],[3,43,"転職します","","","転職する","Pindah pekerjaan"],[3,44,"残業します","","","残業する","Lembur"],[3,45,"出勤します","","","出勤する","Masuk kerja"],[3,46,"欠勤します","","","欠勤する","Tidak masuk kerja"],[3,47,"早退します","","","早退する","Pulang lebih awal"],[3,48,"遅刻します","","","遅刻する","Terlambat"],[3,49,"参加します","","","参加する","Berpartisipasi"],[3,50,"出席します","","","出席する","Hadir"],[3,51,"欠席します","","","欠席する","Tidak hadir"],[3,52,"経験します","","","経験する","Mengalami"],[3,53,"利用します","","","利用する","Memanfaatkan"],[3,54,"使用します","","","使用する","Menggunakan"],[3,55,"発見します","","","発見する","Menemukan"],[3,56,"発明します","","","発明する","Menciptakan"],[3,57,"発表します","","","発表する","Mempresentasikan"],[3,58,"研究します","","","研究する","Meneliti"],[3,59,"調査します","","","調査する","Menyelidiki"],[3,60,"比較します","","","比較する","Membandingkan"],[3,61,"判断します","","","判断する","Menilai"],[3,62,"調整します","ちょうせいします","ちょうせいする","調整する","Menyesuaikan/melakukan penyesuaian"],[3,63,"決定します","","","決定する","Menetapkan"],[3,64,"解決します","","","解決する","Menyelesaikan masalah"],[3,65,"改善します","","","改善する","Memperbaiki"],[3,66,"変更します","","","変更する","Mengubah"],[3,67,"中止します","","","中止する","Menghentikan"],[3,68,"続行します","","","続行する","Melanjutkan"],[3,69,"完成します","","","完成する","Menyelesaikan"],[3,70,"完了します","","","完了する","Menuntaskan"],[3,71,"整理します","","","整理する","Menata"],[3,72,"管理します","","","管理する","Mengelola"],[3,73,"保存します","","","保存する","Menyimpan"],[3,74,"保管します","","","保管する","Menyimpan/menjaga"],[3,75,"配達します","","","配達する","Mengantarkan"],[3,76,"配送します","","","配送する","Mengirimkan"],[3,77,"輸出します","","","輸出する","Mengekspor"],[3,78,"輸入します","","","輸入する","Mengimpor"],[3,79,"販売します","","","販売する","Menjual"],[3,80,"注文します","","","注文する","Memesan"],[3,81,"支払いします","","","支払いする","Melakukan pembayaran"],[3,82,"貯金します","","","貯金する","Menabung"],[3,83,"投資します","","","投資する","Berinvestasi"],[3,84,"計算します","","","計算する","Menghitung"],[3,85,"コピーします","","","コピーする","Menyalin"],[3,86,"印刷します","","","印刷する","Mencetak"],[3,87,"登録します","","","登録する","Mendaftar"],[3,88,"申請します","","","申請する","Mengajukan permohonan"],[3,89,"許可します","","","許可する","Mengizinkan"],[3,90,"禁止します","","","禁止する","Melarang"],[3,91,"翻訳します","","","翻訳する","Menerjemahkan"],[3,92,"通訳します","","","通訳する","Menjadi penerjemah lisan"],[3,93,"発音します","","","発音する","Melafalkan"],[3,94,"複製します","ふくせいします","ふくせいする","複製する","Menduplikasi/menggandakan"],[3,95,"暗記します","","","暗記する","Menghafal"],[3,96,"復習します","","","復習する","Mengulang pelajaran"],[3,97,"予習します","","","予習する","Belajar sebelum pelajaran"],[3,98,"説得します","","","説得する","Membujuk"],[3,99,"反対します","","","反対する","Menentang"],[3,100,"賛成します","","","賛成する","Menyetujui"],[3,101,"期待します","","","期待する","Mengharapkan"],[3,102,"挑戦します","","","挑戦する","Menantang/mencoba"]];   /* [golongan, no, masu, bacaanMasu, kanaKamus, kamus, arti] */
const KJK=[[5,"安","アン","やす.い|やす.まる","tenang; aman; murah",6,[["安い","やすい","murah"],["安全","あんぜん","aman"]]],[5,"一","イチ|イツ","ひと-|ひと.つ","satu",1,[["一番","いちばん","nomor satu"],["一つ","ひとつ","satu (benda)"]]],[5,"飲","イン|オン","の.む|-の.み","minum",12,[["飲む","のむ","minum"],["飲み物","のみもの","minuman"]]],[5,"右","ウ|ユウ","みぎ","kanan",5,[["右","みぎ","kanan"],["右側","みぎがわ","sisi kanan"]]],[5,"雨","ウ","あめ|あま-","hujan",8,[["雨","あめ","hujan"],["大雨","おおあめ","hujan deras"]]],[5,"駅","エキ","","stasiun",14,[["駅","えき","stasiun"],["東京駅","とうきょうえき","Stasiun Tokyo"]]],[5,"円","エン","まる.い|まる","yen; bulat",4,[["円","えん","yen (mata uang)"],["円い","まるい","bulat"]]],[5,"下","カ|ゲ","した|しも","bawah; turun",3,[["下","した","bawah"],["地下","ちか","bawah tanah"]]],[5,"何","カ","なに|なん","apa",7,[["何","なに","apa"],["何時","なんじ","jam berapa"]]],[5,"火","カ","ひ|-び","api",4,[["火","ひ","api"],["火曜日","かようび","hari Selasa"]]],[5,"花","カ|ケ","はな","bunga",7,[["花","はな","bunga"],["花屋","はなや","toko bunga"]]],[5,"会","カイ|エ","あ.う|あ.わせる","bertemu; rapat",6,[["会う","あう","bertemu"],["会社","かいしゃ","perusahaan"]]],[5,"外","ガイ|ゲ","そと|ほか","luar",5,[["外","そと","luar"],["外国人","がいこくじん","orang asing"]]],[5,"学","ガク","まな.ぶ","belajar",8,[["学校","がっこう","sekolah"],["学生","がくせい","pelajar"]]],[5,"間","カン|ケン","あいだ|ま","antara; jeda",12,[["時間","じかん","waktu; jam"],["間","あいだ","antara; jarak"]]],[5,"気","キ|ケ","いき|き","udara; perasaan",6,[["元気","げんき","sehat; bersemangat"],["気持ち","きもち","perasaan"]]],[5,"休","キュウ","やす.む|やす.まる","istirahat",6,[["休む","やすむ","istirahat"],["休み","やすみ","hari libur"]]],[5,"魚","ギョ","うお|さかな","ikan",11,[["魚","さかな","ikan"],["魚屋","さかなや","toko ikan"]]],[5,"金","キン|コン","かね|かな-","emas; uang",8,[["お金","おかね","uang"],["金曜日","きんようび","hari Jumat"]]],[5,"九","キュウ|ク","ここの|ここの.つ","sembilan",2,[["九","きゅう","sembilan"],["九時","くじ","jam sembilan"]]],[5,"空","クウ","そら|あ.く","langit; kosong",8,[["空","そら","langit"],["空港","くうこう","bandara"]]],[5,"月","ゲツ|ガツ","つき","bulan",4,[["月","つき","bulan; candra"],["毎月","まいつき","setiap bulan"]]],[5,"見","ケン","み.る|み.える","lihat",7,[["見る","みる","melihat"],["見せる","みせる","menunjukkan"]]],[5,"言","ゲン|ゴン","い.う|こと","bilang",7,[["言う","いう","berkata"],["言葉","ことば","kata; bahasa"]]],[5,"古","コ","ふる.い|ふる-","tua; lama",5,[["古い","ふるい","tua; lama"],["古本","ふるほん","buku bekas"]]],[5,"五","ゴ","いつ|いつ.つ","lima",4,[["五つ","いつつ","lima (benda)"],["五分","ごふん","lima menit"]]],[5,"午","ゴ","うま","tengah hari",4,[["午前","ごぜん","pagi (AM)"],["午後","ごご","siang/sore (PM)"]]],[5,"後","ゴ|コウ","のち|うし.ろ","belakang; sesudah",9,[["後","あと","sesudah; sisa"],["午後","ごご","sore; PM"]]],[5,"語","ゴ","かた.る|かた.らう","bahasa",14,[["日本語","にほんご","bahasa Jepang"],["英語","えいご","bahasa Inggris"]]],[5,"口","コウ|ク","くち","mulut",3,[["口","くち","mulut"],["入口","いりぐち","pintu masuk"]]],[5,"校","コウ|キョウ","","sekolah",10,[["高校","こうこう","sekolah menengah atas"],["中学校","ちゅうがっこう","sekolah menengah pertama"]]],[5,"行","コウ|ギョウ","い.く|ゆ.く","pergi",6,[["行く","いく","pergi"],["旅行","りょこう","perjalanan; wisata"]]],[5,"高","コウ","たか.い|たか","tinggi; mahal",10,[["高い","たかい","tinggi; mahal"],["高さ","たかさ","ketinggian"]]],[5,"国","コク","くに","negara",8,[["国","くに","negara; negeri"],["国語","こくご","bahasa (negeri)"]]],[5,"今","コン|キン","いま","sekarang",4,[["今","いま","sekarang"],["今日","きょう","hari ini"]]],[5,"左","サ|シャ","ひだり","kiri",5,[["左","ひだり","kiri"],["左側","ひだりがわ","sisi kiri"]]],[5,"三","サン|ゾウ","み|み.つ","tiga",3,[["三つ","みっつ","tiga (benda)"],["三日","みっか","tanggal 3"]]],[5,"山","サン|セン","やま","gunung",3,[["山","やま","gunung"],["富士山","ふじさん","Gunung Fuji"]]],[5,"四","シ","よ|よ.つ","empat",5,[["四つ","よっつ","empat (benda)"],["四月","しがつ","bulan April"]]],[5,"子","シ|ス","こ|-こ","anak",3,[["子供","こども","anak-anak"],["息子","むすこ","anak laki-laki"]]],[5,"時","ジ","とき|-どき","waktu; jam",10,[["時","とき","waktu; saat"],["時々","ときどき","kadang-kadang"]]],[5,"耳","ジ","みみ","telinga",6,[["耳","みみ","telinga"],["耳が痛い","みみがいたい","telinga sakit"]]],[5,"七","シチ","なな|なな.つ","tujuh",2,[["七つ","ななつ","tujuh (benda)"],["七時","しちじ","jam tujuh"]]],[5,"社","シャ","やしろ","perusahaan; kuil",7,[["社員","しゃいん","karyawan"],["神社","じんじゃ","kuil Shinto"]]],[5,"車","シャ","くるま","mobil; kendaraan",7,[["車","くるま","mobil"],["電車","でんしゃ","kereta listrik"]]],[5,"手","シュ|ズ","て|て-","tangan",4,[["手","て","tangan"],["手紙","てがみ","surat"]]],[5,"週","シュウ","","minggu",11,[["週末","しゅうまつ","akhir pekan"],["毎週","まいしゅう","setiap minggu"]]],[5,"十","ジュウ|ジッ","とお|と","sepuluh",2,[["十","じゅう","sepuluh"],["十分","じゅっぷん","sepuluh menit"]]],[5,"出","シュツ|スイ","で.る|-で","keluar",5,[["出る","でる","keluar"],["出口","でぐち","pintu keluar"]]],[5,"書","ショ","か.く|-が.き","tulis",10,[["書く","かく","menulis"],["読書","どくしょ","membaca buku"]]],[5,"女","ジョ|ニョ","おんな|め","wanita",3,[["女","おんな","perempuan"],["女の子","おんなのこ","gadis"]]],[5,"小","ショウ","ちい.さい|こ-","kecil",3,[["小さい","ちいさい","kecil"],["小学校","しょうがっこう","sekolah dasar"]]],[5,"少","ショウ","すく.ない|すこ.し","sedikit",4,[["少ない","すくない","sedikit (jumlah)"],["少し","すこし","sedikit"]]],[5,"上","ジョウ|ショウ","うえ|-うえ","atas; naik",3,[["上","うえ","atas"],["上手","じょうず","pandai; mahir"]]],[5,"食","ショク|ジキ","く.う|く.らう","makan",9,[["食べる","たべる","makan"],["食堂","しょくどう","ruang makan; kedai"]]],[5,"新","シン","あたら.しい|あら.た","baru",13,[["新しい","あたらしい","baru"],["新聞","しんぶん","koran"]]],[5,"人","ジン|ニン","ひと|-り","orang",2,[["人","ひと","orang"],["人口","じんこう","jumlah penduduk"]]],[5,"水","スイ","みず|みず-","air",4,[["水","みず","air"],["水曜日","すいようび","hari Rabu"]]],[5,"生","セイ|ショウ","い.きる|い.かす","hidup; lahir",5,[["生きる","いきる","hidup"],["生活","せいかつ","kehidupan"]]],[5,"西","セイ|サイ","にし","barat",6,[["西","にし","barat"],["西口","にしぐち","pintu keluar sisi barat"]]],[5,"先","セン","さき|ま.ず","depan; sebelum",6,[["先生","せんせい","guru"],["先週","せんしゅう","minggu lalu"]]],[5,"千","セン","ち","seribu",3,[["千","せん","seribu"],["千円","せんえん","1000 yen"]]],[5,"川","セン","かわ","sungai",3,[["川","かわ","sungai"],["小川","おがわ","sungai kecil"]]],[5,"前","ゼン","まえ|-まえ","depan; sebelum",9,[["前","まえ","depan"],["名前","なまえ","nama"]]],[5,"足","ソク","あし|た.りる","kaki; cukup",7,[["足","あし","kaki"],["足りる","たりる","cukup"]]],[5,"多","タ","おお.い|まさ.に","banyak",6,[["多い","おおい","banyak"],["多分","たぶん","mungkin"]]],[5,"大","ダイ|タイ","おお-|おお.きい","besar",3,[["大きい","おおきい","besar"],["大学","だいがく","universitas"]]],[5,"男","ダン|ナン","おとこ|お","laki-laki",7,[["男","おとこ","lelaki"],["男の子","おとこのこ","anak laki-laki"]]],[5,"中","チュウ","なか|うち","tengah; dalam",4,[["中","なか","dalam; tengah"],["中学校","ちゅうがっこう","SMP"]]],[5,"長","チョウ","なが.い|おさ","panjang; kepala",8,[["長い","ながい","panjang"],["社長","しゃちょう","direktur perusahaan"]]],[5,"天","テン","あまつ|あめ","langit",4,[["天気","てんき","cuaca"]]],[5,"店","テン","みせ|たな","toko",8,[["店","みせ","toko"],["喫茶店","きっさてん","kafe"]]],[5,"電","デン","","listrik",13,[["電気","でんき","listrik; lampu"],["電話","でんわ","telepon"]]],[5,"土","ド|ト","つち","tanah; Sabtu",3,[["土","つち","tanah"],["土曜日","どようび","hari Sabtu"]]],[5,"東","トウ","ひがし","timur",8,[["東","ひがし","timur"],["東京","とうきょう","Tokyo"]]],[5,"道","ドウ|トウ","みち|いう","jalan; cara",12,[["道","みち","jalan"],["道路","どうろ","jalan raya"]]],[5,"読","ドク|トク","よ.む|-よ.み","baca",14,[["読む","よむ","membaca"],["読み方","よみかた","cara membaca"]]],[5,"南","ナン|ナ","みなみ","selatan",9,[["南","みなみ","selatan"],["南口","みなみぐち","pintu keluar sisi selatan"]]],[5,"二","ニ|ジ","ふた|ふた.つ","dua",2,[["二つ","ふたつ","dua (benda)"],["二日","ふつか","tanggal 2"]]],[5,"日","ニチ|ジツ","ひ|-び","hari; matahari",4,[["日","ひ","hari; matahari"],["日曜日","にちようび","hari Minggu"]]],[5,"入","ニュウ|ジュ","い.る|-い.る","masuk",2,[["入る","はいる","masuk"],["入れる","いれる","memasukkan"]]],[5,"年","ネン","とし","tahun",6,[["年","とし","tahun"],["毎年","まいとし","setiap tahun"]]],[5,"買","バイ","か.う","beli",12,[["買う","かう","membeli"],["買い物","かいもの","belanja"]]],[5,"白","ハク|ビャク","しろ|しら-","putih",5,[["白い","しろい","putih"],["白","しろ","warna putih"]]],[5,"八","ハチ|ハツ","や|や.つ","delapan",2,[["八つ","はっつ","delapan (benda)"],["八時","はちじ","jam delapan"]]],[5,"半","ハン","なか.ば","setengah",5,[["半分","はんぶん","setengah"],["半年","はんとし","setengah tahun"]]],[5,"百","ヒャク|ビャク","もも","seratus",6,[["百","ひゃく","seratus"],["百円","ひゃくえん","100 yen"]]],[5,"父","フ","ちち","ayah",4,[["父","ちち","ayah (saya)"],["お父さん","おとうさん","ayah (orang lain)"]]],[5,"分","ブン|フン","わ.ける|わ.け","menit; mengerti",4,[["分かる","わかる","mengerti; paham"],["気分","きぶん","suasana hati"]]],[5,"聞","ブン|モン","き.く|き.こえる","dengar; tanya",14,[["聞く","きく","mendengar; menanyakan"],["聞こえる","きこえる","terdengar"]]],[5,"母","ボ","はは|も","ibu",5,[["母","はは","ibu (saya)"],["お母さん","おかあさん","ibu (orang lain)"]]],[5,"北","ホク","きた","utara",5,[["北","きた","utara"],["北口","きたぐち","pintu keluar sisi utara"]]],[5,"本","ホン","もと","buku; asal",5,[["本","ほん","buku"],["日本","にほん","Jepang"]]],[5,"毎","マイ","ごと|-ごと.に","setiap",6,[["毎日","まいにち","setiap hari"],["毎朝","まいあさ","setiap pagi"]]],[5,"万","マン|バン","よろず","sepuluh ribu",3,[["万","まん","10.000"],["一万円","いちまんえん","10.000 yen"]]],[5,"名","メイ|ミョウ","な|-な","nama",6,[["名前","なまえ","nama"],["有名","ゆうめい","terkenal"]]],[5,"木","ボク|モク","き|こ-","pohon; kayu",4,[["木","き","pohon; kayu"],["木曜日","もくようび","hari Kamis"]]],[5,"目","モク|ボク","め|-め","mata",5,[["目","め","mata"],["目の前","めのまえ","tepat di depan"]]],[5,"友","ユウ","とも","teman",4,[["友達","ともだち","teman"],["親友","しんゆう","sahabat dekat"]]],[5,"来","ライ|タイ","く.る|きた.る","datang",7,[["来る","くる","datang"],["来年","らいねん","tahun depan"]]],[5,"立","リツ|リュウ","た.つ|-た.つ","berdiri",5,[["立つ","たつ","berdiri"],["立てる","たてる","mendirikan"]]],[5,"六","ロク|リク","む|む.つ","enam",4,[["六つ","むっつ","enam (benda)"],["六時","ろくじ","jam enam"]]],[5,"話","ワ","はな.す|はなし","bicara; cerita",13,[["話","はなし","cerita; obrolan"],["話す","はなす","berbicara"]]],[4,"悪","アク|オ","わる.い|わる-","buruk",11,[["悪い","わるい","buruk"],["悪口","わるくち","omongan jahat"]]],[4,"暗","アン","くら.い|くら.む","gelap",13,[["暗い","くらい","gelap"],["暗算","あんざん","hitung dalam hati"]]],[4,"以","イ","もっ.て","mulai dari",5,[["以内","いない","di dalam (batas)"],["以上","いじょう","di atas; lebih dari"]]],[4,"意","イ","","maksud; pikiran",13,[["意味","いみ","arti"],["意見","いけん","pendapat"]]],[4,"医","イ","い.やす|い.する","dokter; medis",7,[["医者","いしゃ","dokter"],["医療","いりょう","pelayanan medis"]]],[4,"員","イン","","anggota; staf",10,[["社員","しゃいん","karyawan"],["店員","てんいん","pramuniaga"]]],[4,"引","イン","ひ.く|ひ.ける","tarik",4,[["引く","ひく","menarik"],["引っ越し","ひっこし","pindah rumah"]]],[4,"院","イン","","lembaga; rumah sakit",10,[["病院","びょういん","rumah sakit"],["大学院","だいがくいん","pascasarjana"]]],[4,"運","ウン","はこ.ぶ","membawa; keberuntungan",12,[["運転","うんてん","menyetir"],["運動","うんどう","olahraga"]]],[4,"映","エイ","うつ.る|うつ.す","tayang; pantul",9,[["映画","えいが","film"],["映る","うつる","terpantul; tertayang"]]],[4,"英","エイ","はなぶさ","Inggris",8,[["英語","えいご","bahasa Inggris"],["英字新聞","えいじしんぶん","koran berbahasa Inggris"]]],[4,"遠","エン|オン","とお.い","jauh",13,[["遠い","とおい","jauh"],["遠く","とおく","tempat yang jauh"]]],[4,"屋","オク","や","toko; atap",9,[["部屋","へや","kamar"],["屋根","やね","atap"]]],[4,"音","オン|イン","おと|ね","suara",9,[["音楽","おんがく","musik"],["発音","はつおん","pelafalan"]]],[4,"夏","カ|ガ","なつ","musim panas",10,[["夏","なつ","musim panas"],["夏休み","なつやすみ","libur panas"]]],[4,"家","カ|ケ","いえ|や","rumah; keluarga",10,[["家","いえ","rumah"],["家族","かぞく","keluarga"]]],[4,"歌","カ","うた|うた.う","lagu; menyanyi",14,[["歌","うた","lagu"],["歌う","うたう","menyanyi"]]],[4,"画","ガ|カク","えが.く|かく.する","gambar; goresan",8,[["映画","えいが","film"],["画面","がめん","layar; tampilan"]]],[4,"回","カイ|エ","まわ.る|-まわ.る","kali; putar",6,[["一回","いっかい","satu kali"],["回る","まわる","berputar"]]],[4,"海","カイ","うみ","laut",9,[["海","うみ","laut"],["海外","かいがい","luar negeri"]]],[4,"界","カイ","","dunia; batas",9,[["世界","せかい","dunia"],["境界","きょうかい","batas (wilayah)"]]],[4,"開","カイ","ひら.く|ひら.き","buka",12,[["開ける","あける","membuka"],["開く","ひらく","terbuka; membuka"]]],[4,"楽","ガク|ラク","たの.しい|たの.しむ","musik; senang",13,[["音楽","おんがく","musik"],["楽しい","たのしい","menyenangkan"]]],[4,"寒","カン","さむ.い","dingin",12,[["寒い","さむい","dingin"],["寒暖","かんだん","panas dan dingin"]]],[4,"漢","カン","","Han; Tiongkok",13,[["漢字","かんじ","kanji"],["漢方薬","かんぽうやく","obat herbal Tiongkok"]]],[4,"館","カン","やかた|たて","gedung",16,[["図書館","としょかん","perpustakaan"],["映画館","えいがかん","bioskop"]]],[4,"顔","ガン","かお","wajah",18,[["顔","かお","wajah"],["顔色","かおいろ","warna wajah"]]],[4,"帰","キ","かえ.る|かえ.す","pulang",10,[["帰る","かえる","pulang"],["帰国","きこく","pulang ke negara sendiri"]]],[4,"起","キ","お.きる|お.こる","bangun; terjadi",10,[["起きる","おきる","bangun"],["起こる","おこる","terjadi"]]],[4,"急","キュウ","いそ.ぐ|いそ.ぎ","cepat; mendesak",9,[["急ぐ","いそぐ","bergegas"],["急に","きゅうに","tiba-tiba"]]],[4,"究","キュウ|ク","きわ.める","meneliti",7,[["研究","けんきゅう","penelitian"],["究める","きわめる","mempelajari habis-habisan"]]],[4,"牛","ギュウ","うし","sapi",4,[["牛","うし","sapi"],["牛肉","ぎゅうにく","daging sapi"]]],[4,"去","キョ|コ","さ.る|-さ.る","pergi; lewat",5,[["去る","さる","pergi; meninggalkan"],["去年","きょねん","tahun lalu"]]],[4,"京","キョウ|ケイ","みやこ","ibukota",8,[["東京","とうきょう","Tokyo"],["京都","きょうと","Kyoto"]]],[4,"強","キョウ|ゴウ","つよ.い|つよ.まる","kuat",11,[["強い","つよい","kuat"],["勉強","べんきょう","belajar"]]],[4,"教","キョウ","おし.える|おそ.わる","mengajar; agama",11,[["教える","おしえる","mengajar"],["教室","きょうしつ","kelas; ruang kelas"]]],[4,"業","ギョウ|ゴウ","わざ","usaha; pekerjaan",13,[["工業","こうぎょう","industri"],["営業","えいぎょう","operasi bisnis"]]],[4,"近","キン|コン","ちか.い","dekat",7,[["近い","ちかい","dekat"],["近所","きんじょ","lingkungan sekitar"]]],[4,"銀","ギン","しろがね","perak; bank",14,[["銀行","ぎんこう","bank"],["銀色","ぎんいろ","warna perak"]]],[4,"区","ク|オウ","","wilayah",4,[["区","く","wilayah kota"],["地区","ちく","kawasan"]]],[4,"兄","ケイ|キョウ","あに","kakak laki-laki",5,[["兄","あに","kakak laki-laki"],["お兄さん","おにいさん","kakak laki-laki (orang lain)"]]],[4,"計","ケイ","はか.る|はか.らう","rencana; hitung",9,[["計算","けいさん","perhitungan"],["時計","とけい","jam"]]],[4,"軽","ケイ|キョウ","かる.い|かろ.やか","ringan",12,[["軽い","かるい","ringan"],["気軽","きがる","santai; berat hati ringan"]]],[4,"建","ケン|コン","た.てる|た.て","membangun",9,[["建物","たてもの","gedung"],["建てる","たてる","membangun"]]],[4,"犬","ケン","いぬ|いぬ-","anjing",4,[["犬","いぬ","anjing"],["子犬","こいぬ","anak anjing"]]],[4,"研","ケン","と.ぐ","mengasah; meneliti",9,[["研究","けんきゅう","penelitian"],["研磨","けんま","penggilapan"]]],[4,"県","ケン","か.ける","prefektur",9,[["県","けん","prefektur"],["県庁","けんちょう","kantor pemerintah prefektur"]]],[4,"験","ケン|ゲン","あかし|しるし","uji; pengalaman",18,[["試験","しけん","ujian"],["経験","けいけん","pengalaman"]]],[4,"元","ゲン|ガン","もと","asal; semula",4,[["元気","げんき","sehat; semangat"],["元","もと","asal; sumber"]]],[4,"光","コウ","ひか.る|ひかり","cahaya",6,[["光","ひかり","cahaya"],["日光","にっこう","sinar matahari"]]],[4,"好","コウ","この.む|す.く","suka",6,[["好き","すき","suka"],["大好き","だいすき","sangat suka"]]],[4,"工","コウ|ク","","kerja; industri",3,[["工場","こうじょう","pabrik"],["工事","こうじ","pekerjaan konstruksi"]]],[4,"広","コウ","ひろ.い|ひろ.まる","luas",5,[["広い","ひろい","luas"],["広告","こうこく","iklan"]]],[4,"考","コウ","かんが.える|かんが.え","pikir",6,[["考える","かんがえる","berpikir"],["参考","さんこう","referensi"]]],[4,"合","ゴウ|ガッ","あ.う|-あ.う","cocok; gabung",6,[["合わせる","あわせる","menggabungkan"],["都合","つごう","keadaan; kenyamanan waktu"]]],[4,"黒","コク","くろ|くろ.ずむ","hitam",11,[["黒い","くろい","hitam"],["黒","くろ","warna hitam"]]],[4,"菜","サイ","な","sayur",11,[["野菜","やさい","sayur"],["青菜","あおな","sayuran hijau"]]],[4,"作","サク|サ","つく.る|つく.り","membuat",7,[["作る","つくる","membuat"],["作品","さくひん","karya"]]],[4,"産","サン","う.む|う.まれる","produksi; lahir",11,[["生産","せいさん","produksi"],["産業","さんぎょう","industri"]]],[4,"仕","シ|ジ","つか.える","melayani; bekerja",5,[["仕事","しごと","pekerjaan"],["仕方","しかた","cara; jalan keluar"]]],[4,"使","シ","つか.う|つか.い","pakai",8,[["使う","つかう","menggunakan"],["使い方","つかいかた","cara pakai"]]],[4,"始","シ","はじ.める|-はじ.める","mulai",8,[["始まる","はじまる","dimulai"],["始める","はじめる","memulai"]]],[4,"姉","シ","あね|はは","kakak perempuan",8,[["姉","あね","kakak perempuan"],["お姉さん","おねえさん","kakak perempuan (orang lain)"]]],[4,"市","シ","いち","kota",5,[["市","し","kota"],["市役所","しやくしょ","balai kota"]]],[4,"思","シ","おも.う|おもえら.く","pikir; rasa",9,[["思う","おもう","pikir; rasa"],["思い出","おもいで","kenangan"]]],[4,"止","シ","と.まる|-ど.まり","berhenti",4,[["止まる","とまる","berhenti"],["止める","とめる","menghentikan"]]],[4,"死","シ","し.ぬ|し.に-","mati",6,[["死ぬ","しぬ","meninggal"],["死","し","kematian"]]],[4,"私","シ","わたくし|わたし","saya; pribadi",7,[["私","わたし","saya"],["私の","わたしの","milik saya"]]],[4,"紙","シ","かみ","kertas",10,[["紙","かみ","kertas"],["手紙","てがみ","surat"]]],[4,"試","シ","こころ.みる|ため.す","mencoba; ujian",13,[["試験","しけん","ujian"],["試す","ためす","mencoba"]]],[4,"事","ジ|ズ","こと|つか.う","hal; kejadian",8,[["仕事","しごと","pekerjaan"],["事情","じじょう","keadaan; urusan"]]],[4,"字","ジ","あざ|あざな","huruf; karakter",6,[["漢字","かんじ","kanji"],["文字","もじ","huruf; aksara"]]],[4,"持","ジ","も.つ|-も.ち","pegang; bawa",9,[["持つ","もつ","memegang"],["気持ち","きもち","perasaan"]]],[4,"自","ジ|シ","みずか.ら|おの.ずから","sendiri",6,[["自分","じぶん","diri sendiri"],["自動車","じどうしゃ","mobil"]]],[4,"室","シツ","むろ","ruang",9,[["教室","きょうしつ","kelas"],["室内","しつない","dalam ruangan"]]],[4,"質","シツ|シチ","たち|ただ.す","kualitas; tanya",15,[["質問","しつもん","pertanyaan"],["品質","ひんしつ","kualitas"]]],[4,"写","シャ|ジャ","うつ.す|うつ.る","salin; foto",5,[["写真","しゃしん","foto"],["写す","うつす","menyalin"]]],[4,"者","シャ","もの","orang",8,[["学者","がくしゃ","akademisi"],["医者","いしゃ","dokter"]]],[4,"借","シャク","か.りる","pinjam",10,[["借りる","かりる","meminjam"],["借金","しゃっきん","utang"]]],[4,"弱","ジャク","よわ.い|よわ.る","lemah",10,[["弱い","よわい","lemah"],["弱点","じゃくてん","kelemahan"]]],[4,"主","シュ|ス","ぬし|おも","utama; tuan",5,[["主人","しゅじん","suami; majikan"],["主に","おもに","terutama"]]],[4,"首","シュ","くび","leher; kepala(urusan)",9,[["首","くび","leher"],["首相","しゅしょう","perdana menteri"]]],[4,"秋","シュウ","あき|とき","musim gugur",9,[["秋","あき","musim gugur"],["秋休み","あきやすみ","libur musim gugur"]]],[4,"終","シュウ","お.わる|-お.わる","selesai",11,[["終わる","おわる","selesai"],["終点","しゅうてん","terminus; ujung rute"]]],[4,"習","シュウ|ジュ","なら.う|なら.い","belajar",11,[["習う","ならう","belajar (dari guru)"],["練習","れんしゅう","latihan"]]],[4,"集","シュウ","あつ.まる|あつ.める","kumpul",12,[["集まる","あつまる","berkumpul"],["集める","あつめる","mengumpulkan"]]],[4,"住","ジュウ|ヂュウ","す.む|す.まう","tinggal",7,[["住む","すむ","tinggal (menetap)"],["住所","じゅうしょ","alamat"]]],[4,"重","ジュウ|チョウ","え|おも.い","berat; penting",9,[["重い","おもい","berat"],["重要","じゅうよう","penting"]]],[4,"春","シュン","はる","musim semi",9,[["春","はる","musim semi"],["春休み","はるやすみ","libur musim semi"]]],[4,"所","ショ","ところ|-ところ","tempat",8,[["場所","ばしょ","tempat"],["所","ところ","tempat; hal"]]],[4,"暑","ショ","あつ.い","panas (udara)",12,[["暑い","あつい","panas (cuaca)"],["猛暑","もうしょ","panas terik"]]],[4,"乗","ジョウ|ショウ","の.る|-の.り","naik",9,[["乗る","のる","naik"],["乗り換え","のりかえ","transit; ganti kendaraan"]]],[4,"場","ジョウ|チョウ","ば","tempat; lapangan",12,[["場所","ばしょ","tempat"],["駐車場","ちゅうしゃじょう","tempat parkir"]]],[4,"色","ショク|シキ","いろ","warna",6,[["色","いろ","warna"],["色々","いろいろ","macam-macam"]]],[4,"心","シン","こころ|-ごころ","hati; pikiran",4,[["心","こころ","hati"],["安心","あんしん","lega; tenteram"]]],[4,"森","シン","もり","hutan",12,[["森","もり","hutan"],["森林","しんりん","hutan (perluasan)"]]],[4,"真","シン","ま|ま-","benar",10,[["写真","しゃしん","foto"],["真面目","まじめ","serius"]]],[4,"親","シン","おや|おや-","orang tua; akrab",16,[["親","おや","orang tua"],["親切","しんせつ","ramah"]]],[4,"進","シン","すす.む|すす.める","maju",11,[["進む","すすむ","maju"],["進歩","しんぽ","kemajuan"]]],[4,"図","ズ|ト","え|はか.る","gambar; peta",7,[["図書館","としょかん","perpustakaan"],["地図","ちず","peta"]]],[4,"世","セイ|セ","よ","dunia; zaman",5,[["世界","せかい","dunia"],["一世","いっせい","satu generasi"]]],[4,"正","セイ|ショウ","ただ.しい|ただ.す","benar; lurus",5,[["正しい","ただしい","benar"],["正面","しょうめん","depan (hadap)"]]],[4,"声","セイ|ショウ","こえ|こわ-","suara (vokal)",7,[["声","こえ","suara"],["歌声","うたごえ","suara menyanyi"]]],[4,"青","セイ|ショウ","あお|あお-","biru; hijau muda",8,[["青い","あおい","biru"],["青空","あおぞら","langit biru"]]],[4,"赤","セキ|シャク","あか|あか-","merah",7,[["赤い","あかい","merah"],["赤","あか","warna merah"]]],[4,"切","セツ|サイ","き.る|-き.る","potong",4,[["切る","きる","memotong"],["切れる","きれる","terpotong; putus"]]],[4,"説","セツ|ゼイ","と.く","penjelasan",14,[["説明","せつめい","penjelasan"],["小説","しょうせつ","novel"]]],[4,"洗","セン","あら.う","cuci",9,[["洗う","あらう","mencuci"],["洗濯","せんたく","mencuci pakaian"]]],[4,"早","ソウ|サッ","はや.い|はや","pagi; cepat",6,[["早い","はやい","pagi; cepat"],["早朝","そうちょう","dini hari"]]],[4,"走","ソウ","はし.る","lari",7,[["走る","はしる","berlari"],["走り出す","はしりだす","mulai berlari"]]],[4,"送","ソウ","おく.る","kirim",9,[["送る","おくる","mengirim"],["見送る","みおくる","mengantar pergi"]]],[4,"族","ゾク","","kelompok; keluarga",11,[["家族","かぞく","keluarga"],["民族","みんぞく","suku bangsa"]]],[4,"村","ソン","むら","desa",7,[["村","むら","desa"],["村人","むらびと","penduduk desa"]]],[4,"太","タイ|タ","ふと.い|ふと.る","gemuk; tebal",4,[["太い","ふとい","gemuk; tebal"],["太る","ふとる","gemuk (bertambah berat)"]]],[4,"体","タイ|テイ","からだ|かたち","badan; tubuh",7,[["体","からだ","badan"],["体育","たいいく","pendidikan jasmani"]]],[4,"待","タイ","ま.つ|-ま.ち","tunggu",9,[["待つ","まつ","menunggu"],["待ち合わせ","まちあわせ","janjian bertemu"]]],[4,"貸","タイ","か.す|か.し-","pinjamkan",12,[["貸す","かす","meminjamkan"],["貸し出し","かしだし","peminjaman"]]],[4,"代","ダイ|タイ","か.わる|かわ.る","ganti; zaman",5,[["代わり","かわり","pengganti"],["年代","ねんだい","zaman; usia"]]],[4,"台","ダイ|タイ","うてな|われ"," alas; unit",5,[["台","だい","unit (alat); meja"],["台風","たいふう","taifun"]]],[4,"題","ダイ","","judul; soal",18,[["問題","もんだい","soal; masalah"],["話題","わだい","topik pembicaraan"]]],[4,"短","タン","みじか.い","pendek",12,[["短い","みじかい","pendek"],["短期","たんき","jangka pendek"]]],[4,"知","チ","し.る|し.らせる","tahu",8,[["知る","しる","tahu"],["知識","ちしき","pengetahuan"]]],[4,"地","チ|ジ","","tanah; bumi",6,[["地図","ちず","peta"],["地方","ちほう","daerah"]]],[4,"池","チ","いけ","kolam",6,[["池","いけ","kolam"],["池水","いけみず","air kolam"]]],[4,"茶","チャ|サ","","teh",9,[["お茶","おちゃ","teh"],["茶色","ちゃいろ","warna cokelat"]]],[4,"着","チャク|ジャク","き.る|き.せる","pakai; tiba",12,[["着る","きる","memakai (baju)"],["到着","とうちゃく","tiba"]]],[4,"昼","チュウ","ひる","siang",9,[["昼","ひる","siang hari"],["昼ご飯","ひるごはん","makan siang"]]],[4,"注","チュウ","そそ.ぐ|さ.す","tuang; catatan",8,[["注ぐ","そそぐ","menuang"],["注意","ちゅうい","perhatian; hati-hati"]]],[4,"朝","チョウ","あさ","pagi",12,[["朝","あさ","pagi"],["朝ご飯","あさごはん","makan pagi"]]],[4,"町","チョウ","まち","kota kecil; perkampungan",7,[["町","まち","kota kecil"],["町内","ちょうない","dalam kota/desa"]]],[4,"鳥","チョウ","とり","burung",11,[["鳥","とり","burung"],["小鳥","ことり","burung kecil"]]],[4,"通","ツウ|ツ","とお.る|とお.り","lalu; lewat",10,[["通る","とおる","melewati"],["通学","つうがく","berangkat sekolah"]]],[4,"低","テイ","ひく.い|ひく.める","rendah",7,[["低い","ひくい","rendah"],["最低","さいてい","terburuk; paling rendah"]]],[4,"弟","テイ|ダイ","おとうと","adik laki-laki",7,[["弟","おとうと","adik laki-laki"],["弟さん","おとうとさん","adik laki-laki (orang lain)"]]],[4,"転","テン","ころ.がる|ころ.げる","berputar; pindah",11,[["転ぶ","ころぶ","terjatuh"],["転勤","てんきん","mutasi kerja"]]],[4,"田","デン","た","sawah",5,[["田","た","sawah"],["田んぼ","たんぼ","sawah"]]],[4,"都","ト|ツ","みやこ","ibu kota; metropolis",11,[["都会","とかい","kota besar"],["都","みやこ","ibu kota"]]],[4,"度","ド|ト","たび|-た.い","kali; derajat",9,[["一度","いちど","satu kali"],["温度","おんど","suhu"]]],[4,"冬","トウ","ふゆ","musim dingin",5,[["冬","ふゆ","musim dingin"],["冬休み","ふゆやすみ","libur musim dingin"]]],[4,"答","トウ","こた.える|こた.え","jawab",12,[["答える","こたえる","menjawab"],["答え","こたえ","jawaban"]]],[4,"頭","トウ|ズ","あたま|かしら","kepala",16,[["頭","あたま","kepala"],["頭がいい","あたまがいい","pintar"]]],[4,"働","ドウ","はたら.く","bekerja",13,[["働く","はたらく","bekerja"],["労働","ろうどう","kerja fisik"]]],[4,"動","ドウ","うご.く|うご.かす","gerak",11,[["動く","うごく","bergerak"],["運動","うんどう","olahraga"]]],[4,"同","ドウ","おな.じ","sama",6,[["同じ","おなじ","sama"],["同時","どうじ","bersamaan"]]],[4,"堂","ドウ","","aula; gedung",11,[["食堂","しょくどう","ruang makan"],["公会堂","こうかいどう","aula umum"]]],[4,"特","トク","","khusus",10,[["特別","とくべつ","khusus; istimewa"],["特徴","とくちょう","ciri khas"]]],[4,"肉","ニク","しし","daging",6,[["肉","にく","daging"],["牛肉","ぎゅうにく","daging sapi"]]],[4,"売","バイ","う.る|う.れる","jual",7,[["売る","うる","menjual"],["売り場","うりば","konter penjualan"]]],[4,"発","ハツ|ホツ","た.つ|あば.く","berangkat; ledak",9,[["出発","しゅっぱつ","keberangkatan"],["発音","はつおん","pelafalan"]]],[4,"飯","ハン","めし","nasi; makan",12,[["ご飯","ごはん","nasi; makan"],["朝ご飯","あさごはん","makan pagi"]]],[4,"病","ビョウ|ヘイ","や.む|-や.み","sakit",10,[["病気","びょうき","sakit"],["病院","びょういん","rumah sakit"]]],[4,"品","ヒン|ホン","しな","barang",9,[["品物","しなもの","barang"],["食品","しょくひん","makanan (produk)"]]],[4,"不","フ|ブ","","tidak; non-",4,[["不便","ふべん","tidak praktis"],["不可能","ふかのう","tidak mungkin"]]],[4,"風","フウ|フ","かぜ|かざ-","angin; gaya",9,[["風","かぜ","angin"],["台風","たいふう","taifun"]]],[4,"服","フク","","pakaian",8,[["服","ふく","pakaian"],["洋服","ようふく","pakaian barat"]]],[4,"物","ブツ|モツ","もの|もの-","benda",8,[["物","もの","benda"],["荷物","にもつ","barang bawaan"]]],[4,"文","ブン|モン","ふみ|あや","kalimat; sastra",4,[["文章","ぶんしょう","karangan"],["文学","ぶんがく","sastra"]]],[4,"別","ベツ","わか.れる|わ.ける","pisah; lain",7,[["別れる","わかれる","berpisah"],["別の","べつの","lain; yang lain"]]],[4,"便","ベン|ビン","たよ.り","kenyamanan; surat",9,[["便利","べんり","praktis"],["郵便","ゆうびん","pos"]]],[4,"勉","ベン","つと.める","usaha belajar",10,[["勉強","べんきょう","belajar"],["勉強会","べんきょうかい","kelompok belajar"]]],[4,"歩","ホ|ブ","ある.く|あゆ.む","jalan",8,[["歩く","あるく","berjalan"],["歩道","ほどう","trotoar"]]],[4,"方","ホウ","かた|-かた","arah; cara",4,[["方","ほう","arah; pihak"],["方法","ほうほう","cara"]]],[4,"妹","マイ","いもうと","adik perempuan",8,[["妹","いもうと","adik perempuan"],["妹さん","いもうとさん","adik perempuan (orang lain)"]]],[4,"味","ミ","あじ|あじ.わう","rasa",8,[["味","あじ","rasa"],["美味しい","おいしい","lezat"]]],[4,"民","ミン","たみ","rakyat",5,[["国民","こくみん","warga negara"],["民家","みんか","rumah penduduk"]]],[4,"明","メイ|ミョウ","あ.かり|あか.るい","terang; jelas",8,[["明るい","あかるい","terang; ceria"],["説明","せつめい","penjelasan"]]],[4,"問","モン","と.う|と.い","tanya; masalah",11,[["問題","もんだい","soal; masalah"],["質問","しつもん","pertanyaan"]]],[4,"門","モン","かど|と","pintu gerbang",8,[["門","もん","gerbang"],["校門","こうもん","gerbang sekolah"]]],[4,"夜","ヤ","よ|よる","malam",8,[["夜","よる","malam"],["今夜","こんや","malam ini"]]],[4,"野","ヤ|ショ","の|の-","lapangan; liar",11,[["野菜","やさい","sayur"],["野球","やきゅう","bisbol"]]],[4,"薬","ヤク","くすり","obat",16,[["薬","くすり","obat"],["薬局","やっきょく","apotek"]]],[4,"有","ユウ|ウ","あ.る","ada; punya",6,[["有名","ゆうめい","terkenal"],["有料","ゆうりょう","berbayar"]]],[4,"夕","セキ","ゆう","sore",3,[["夕方","ゆうがた","menjelang sore"],["夕ご飯","ゆうごはん","makan malam"]]],[4,"曜","ヨウ","","hari (dalam seminggu)",18,[["日曜日","にちようび","hari Minggu"],["月曜日","げつようび","hari Senin"]]],[4,"洋","ヨウ","","barat; lautan",9,[["洋服","ようふく","pakaian barat"],["洋室","ようしつ","kamar bergaya barat"]]],[4,"用","ヨウ","もち.いる","pakai; urusan",5,[["用事","ようじ","urusan"],["使用","しよう","pemakaian"]]],[4,"理","リ","ことわり","logika; aturan",11,[["理由","りゆう","alasan"],["理髪店","りはつてん","tempat pangkas"]]],[4,"旅","リョ","たび","perjalanan",10,[["旅行","りょこう","wisata"],["旅館","りょかん","penginapan gaya Jepang"]]],[4,"料","リョウ","","biaya; bahan",10,[["料金","りょうきん","biaya"],["材料","ざいりょう","bahan; bumbu"]]],[4,"力","リョク|リキ","ちから","kekuatan",2,[["力","ちから","kekuatan"],["努力","どりょく","usaha keras"]]],[4,"林","リン","はやし","hutan kecil",8,[["林","はやし","hutan kecil"],["林業","りんぎょう","industri kehutanan"]]],[3,"政","セイ|ショウ","まつりごと|まん","pemerintahan",9,[["政治","せいじ","politik"],["政府","せいふ","pemerintah"]]],[3,"議","ギ","","musyawarah",20,[["会議","かいぎ","rapat"],["議員","ぎいん","anggota dewan"]]],[3,"連","レン","つら.なる|つら.ねる","menghubungkan",10,[["連絡","れんらく","kontak; kabar"],["連休","れんきゅう","libur beruntun"]]],[3,"対","タイ|ツイ","あいて|こた.える","melawan; pasangan",7,[["対して","たいして","terhadap"],["反対","はんたい","menentang"]]],[3,"部","ブ","-べ","bagian; departemen",11,[["部分","ぶぶん","bagian"],["部長","ぶちょう","kepala bagian"]]],[3,"党","トウ","なかま|むら","partai",10,[["政党","せいとう","partai politik"],["党員","とういん","anggota partai"]]],[3,"内","ナイ|ダイ","うち","dalam",4,[["国内","こくない","dalam negeri"],["内容","ないよう","isi"]]],[3,"相","ソウ|ショウ","あい-","saling; menteri",9,[["相談","そうだん","konsultasi"],["首相","しゅしょう","perdana menteri"]]],[3,"定","テイ|ジョウ","さだ.める|さだ.まる","tetap; tentukan",8,[["予定","よてい","jadwal"],["規定","きてい","ketentuan"]]],[3,"選","セン","えら.ぶ|え.る","pilih",15,[["選ぶ","えらぶ","memilih"],["選手","せんしゅ","atlet; pemain"]]],[3,"米","ベイ|マイ","こめ|よね","beras; Amerika",6,[["米","こめ","beras (gabah)"],["米国","べいこく","Amerika Serikat"]]],[3,"実","ジツ|シツ","み|みの.る","nyata; buah",8,[["実際","じっさい","kenyataannya"],["果実","かじつ","buah"]]],[3,"関","カン","せき|-ぜき","hubungan; pintu",14,[["関係","かんけい","hubungan"],["関西","かんさい","wilayah Kansai"]]],[3,"決","ケツ","き.める|-ぎ.め","putuskan",7,[["決める","きめる","memutuskan"],["決定","けってい","keputusan"]]],[3,"全","ゼン","まった.く|すべ.て","seluruh",6,[["全部","ぜんぶ","semua"],["安全","あんぜん","aman"]]],[3,"表","ヒョウ","おもて|-おもて","permukaan; tabel; ungkap",8,[["表","ひょう","tabel"],["発表","はっぴょう","presentasi"]]],[3,"戦","セン","いくさ|たたか.う","perang; bertarung",13,[["戦争","せんそう","perang"],["戦う","たたかう","bertarung"]]],[3,"経","ケイ|キョウ","へ.る|た.つ","melewati; ekonomi",11,[["経済","けいざい","ekonomi"],["経験","けいけん","pengalaman"]]],[3,"最","サイ|シュ","もっと.も|つま","paling",12,[["最後","さいご","yang terakhir"],["最初","さいしょ","paling awal"]]],[3,"現","ゲン","あらわ.れる|あらわ.す","sekarang; tampak",11,[["現在","げんざい","sekarang"],["現金","げんきん","uang tunai"]]],[3,"調","チョウ","しら.べる|しら.べ","suasana; cek",15,[["調べる","しらべる","memeriksa"],["調子","ちょうし","kondisi; irama"]]],[3,"化","カ|ケ","ば.ける|ば.かす","berubah",4,[["化粧","けしょう","makeup"],["文化","ぶんか","budaya"]]],[3,"当","トウ","あ.たる|あ.たり","tepat; ditugaskan",6,[["当たる","あたる","kena; tepat"],["担当","たんとう","yang bertanggung jawab"]]],[3,"約","ヤク","つづ.まる|つづ.める","janji; kira-kira",9,[["約束","やくそく","janji"],["約","やく","kira-kira"]]],[3,"法","ホウ|ハッ","のり","hukum; metode",8,[["法律","ほうりつ","hukum"],["方法","ほうほう","cara"]]],[3,"性","セイ|ショウ","さが","sifat; gender",8,[["性格","せいかく","sifat"],["女性","じょせい","wanita"]]],[3,"的","テキ","まと","target; -nya",8,[["目的","もくてき","tujuan"],["的","まと","target"]]],[3,"要","ヨウ","い.る|かなめ","butuh; penting",9,[["必要","ひつよう","perlu"],["重要","じゅうよう","penting"]]],[3,"制","セイ","","sistem; batasan",8,[["制度","せいど","sistem"],["規制","きせい","regulasi"]]],[3,"治","ジ|チ","おさ.める|おさ.まる","sembuh; tata",8,[["治る","なおる","sembuh"],["政治","せいじ","politik"]]],[3,"務","ム","つと.める","tugas",11,[["勤務","きんむ","kerja (tugas)"],["事務","じむ","pekerjaan administrasi"]]],[3,"成","セイ|ジョウ","な.る|な.す","jadi; tercapai",6,[["成功","せいこう","sukses"],["成長","せいちょう","pertumbuhan"]]],[3,"期","キ|ゴ","","periode",12,[["期間","きかん","periode; masa"],["期日","きじつ","tanggal jatuh tempo"]]],[3,"公","コウ|ク","おおやけ","publik",4,[["公共","こうきょう","publik"],["公開","こうかい","terbuka untuk umum"]]],[3,"協","キョウ","","kerja sama",8,[["協力","きょうりょく","kerja sama"],["協会","きょうかい","asosiasi"]]],[3,"取","シュ","と.る|と.り","ambil",8,[["取る","とる","mengambil"],["取り出す","とりだす","mengeluarkan"]]],[3,"和","ワ|オ","やわ.らぐ|やわ.らげる","damai; gaya Jepang",8,[["平和","へいわ","damai"],["和食","わしょく","masakan Jepang"]]],[3,"機","キ","はた","mesin; peluang",16,[["機械","きかい","mesin"],["飛行機","ひこうき","pesawat terbang"]]],[3,"平","ヘイ|ビョウ","たい.ら|たい.らげる","rata; damai",5,[["平和","へいわ","damai"],["平仮名","ひらがな","hiragana"]]],[3,"総","ソウ","す.べて|すべ.て","keseluruhan",14,[["総理","そうり","perdana menteri"],["総合","そうごう","sintesis; komprehensif"]]],[3,"加","カ","くわ.える|くわ.わる","tambah",5,[["追加","ついか","tambahan"],["参加","さんか","ikut serta"]]],[3,"受","ジュ","う.ける|-う.け","terima",8,[["受ける","うける","menerima"],["受け取る","うけとる","menerima (barang)"]]],[3,"領","リョウ","えり","wilayah; terima",14,[["領収書","りょうしゅうしょ","struk pembayaran"],["領土","りょうど","wilayah"]]],[3,"続","ゾク|ショク","つづ.く|つづ.ける","lanjut",13,[["続く","つづく","berlanjut"],["連続","れんぞく","beruntun"]]],[3,"設","セツ","もう.ける","mendirikan",11,[["設置","せっち","pemasangan"],["建設","けんせつ","konstruksi"]]],[3,"保","ホ|ホウ","たも.つ","lindung; jamin",9,[["保証","ほしょう","jaminan"],["保存","ほぞん","penyimpanan"]]],[3,"改","カイ","あらた.める|あらた.まる","ubah; perbaiki",7,[["改める","あらためる","memperbaiki"],["改善","かいぜん","perbaikan"]]],[3,"数","スウ|ス","かず|かぞ.える","angka; hitung",13,[["数字","すうじ","angka"],["数える","かぞえる","menghitung"]]],[3,"記","キ","しる.す","catat",10,[["記録","きろく","rekaman"],["記者","きしゃ","jurnalis"]]],[3,"初","ショ","はじ.め|はじ.めて","pertama",7,[["最初","さいしょ","paling awal"],["初心者","しょしんしゃ","pemula"]]],[3,"指","シ","ゆび|さ.す","jari; tunjuk",9,[["指","ゆび","jari"],["指導","しどう","bimbingan"]]],[3,"権","ケン|ゴン","おもり|かり","hak",15,[["権利","けんり","hak"],["人権","じんけん","hak asasi"]]],[3,"支","シ","ささ.える|つか.える","dukung; bayar",4,[["支える","ささえる","menopang"],["支払う","しはらう","membayar"]]],[3,"第","ダイ|テイ","","ke-",11,[["第一","だいいち","yang pertama"],["第二","だいに","yang kedua"]]],[3,"結","ケツ|ケチ","むす.ぶ|ゆ.う","simpul; hasil",12,[["結ぶ","むすぶ","mengikat"],["結果","けっか","hasil"]]],[3,"点","テン","つ.ける|つ.く","titik; nilai",9,[["点","てん","titik; poin"],["加点","かてん","tambahan poin"]]],[3,"報","ホウ","むく.いる","kabar; info",12,[["情報","じょうほう","informasi"],["報告","ほうこく","laporan"]]],[3,"済","サイ|セイ","す.む|-ず.み","selesai; lunas",11,[["済む","すむ","selesai"],["返済","へんさい","pelunasan"]]],[3,"府","フ","","kantor pemerintah",8,[["大阪府","おおさかふ","Prefektur Osaka"],["政府","せいふ","pemerintah"]]],[3,"活","カツ","い.きる|い.かす","aktif; hidup",9,[["活動","かつどう","aktivitas"],["生活","せいかつ","kehidupan"]]],[3,"原","ゲン","はら","asal; padang",10,[["原因","げんいん","penyebab"],["原稿","げんこう","naskah"]]],[3,"共","キョウ","とも|とも.に","bersama",6,[["共通","きょうつう","sama; bersama"],["共に","ともに","bersama-sama"]]],[3,"得","トク","え.る|う.る","dapat",11,[["得る","える","memperoleh"],["得点","とくてん","nilai; skor"]]],[3,"解","カイ|ゲ","と.く|と.かす","buka; paham",13,[["解決","かいけつ","penyelesaian"],["理解","りかい","pemahaman"]]],[3,"交","コウ","まじ.わる|まじ.える","saling tukar",6,[["交通","こうつう","lalu lintas"],["交換","こうかん","pertukaran"]]],[3,"資","シ","","modal; data",13,[["資料","しりょう","dokumen referensi"],["資金","しきん","dana; modal"]]],[3,"予","ヨ|シャ","あらかじ.め","sebelum; antisipasi",4,[["予定","よてい","jadwal"],["予習","よしゅう","belajar sebelum pelajaran"]]],[3,"向","コウ","む.く|む.い","arah; menghadap",6,[["向く","むく","menghadap"],["向こう","むこう","seberang; sana"]]],[3,"際","サイ","きわ|-ぎわ","saat; tepi",14,[["国際","こくさい","internasional"],["実際","じっさい","kenyataannya"]]],[3,"査","サ","","selidik",9,[["調査","ちょうさ","survei; investigasi"],["検査","けんさ","pemeriksaan"]]],[3,"勝","ショウ","か.つ|-が.ち","menang",12,[["勝つ","かつ","menang"],["勝負","しょうぶ","pertandingan"]]],[3,"面","メン|ベン","おも|おもて","wajah; sisi",9,[["面白い","おもしろい","menarik"],["画面","がめん","layar"]]],[3,"委","イ","ゆだ.ねる","komisi",8,[["委員","いいん","anggota komisi"],["委員会","いいんかい","komite"]]],[3,"告","コク","つ.げる","umumkan",7,[["広告","こうこく","iklan"],["報告","ほうこく","laporan"]]],[3,"軍","グン","いくさ","militer",9,[["軍人","ぐんじん","tentara"],["軍隊","ぐんたい","pasukan militer"]]],[3,"反","ハン|ホン","そ.る|そ.らす","anti; terbalik",4,[["反対","はんたい","menentang"],["反映","はんえい","mencerminkan"]]],[3,"判","ハン|バン","わか.る","vonis; tentukan",7,[["判断","はんだん","keputusan"],["判る","わかる","paham (terasa)"]]],[3,"認","ニン","みと.める|したた.める","akui",14,[["認める","みとめる","mengakui"],["確認","かくにん","konfirmasi"]]],[3,"参","サン|シン","まい.る|まい-","ikut; kunjung",8,[["参加","さんか","ikut serta"],["参考","さんこう","referensi"]]],[3,"利","リ","き.く","untung; lancar",7,[["利用","りよう","memanfaatkan"],["便利","べんり","praktis"]]],[3,"組","ソ","く.む|くみ","kelompok; susun",11,[["組む","くむ","bergabung"],["組織","そしき","organisasi"]]],[3,"案","アン","つくえ","usulan",10,[["案内","あんない","panduan"],["提案","ていあん","usul"]]],[3,"信","シン","","percaya",9,[["信じる","しんじる","percaya"],["自信","じしん","kepercayaan diri"]]],[3,"在","ザイ","あ.る","ada; berada",6,[["存在","そんざい","keberadaan"],["現在","げんざい","sekarang"]]],[3,"件","ケン","くだん","perkara",6,[["条件","じょうけん","syarat"],["事件","じけん","peristiwa"]]],[3,"団","ダン|トン","かたまり|まる.い","kelompok",6,[["団体","だんたい","organisasi"],["団結","だんけつ","persatuan"]]],[3,"側","ソク","かわ|がわ","sisi",11,[["側","がわ","sisi"],["両側","りょうがわ","kedua sisi"]]],[3,"任","ニン","まか.せる|まか.す","tanggung jawab",6,[["責任","せきにん","tanggung jawab"],["任せる","まかせる","titipkan; serahkan"]]],[3,"求","キュウ|グ","もと.める","mintalah",7,[["要求","ようきゅう","tuntutan"],["求める","もとめる","meminta; mencari"]]],[3,"次","ジ|シ","つ.ぐ|つぎ","berikut",6,[["次","つぎ","berikutnya"],["次第","しだい","tergantung"]]],[3,"昨","サク","","kemarin",9,[["昨日","きのう","kemarin"],["昨年","さくねん","tahun lalu"]]],[3,"論","ロン","あげつら.う","teori; bicara",15,[["議論","ぎろん","debat"],["理論","りろん","teori"]]],[3,"官","カン","","pejabat",8,[["官公庁","かんこうちょう","kantor pemerintah"],["外交官","がいこうかん","diplomat"]]],[3,"増","ゾウ","ま.す|ま.し","naik; tambah",14,[["増える","ふえる","bertambah"],["増加","ぞうか","peningkatan"]]],[3,"係","ケイ","かか.る|かかり","hubungan; petugas",9,[["関係","かんけい","hubungan"],["係り","かかり","petugas"]]],[3,"感","カン","","rasa",13,[["感じる","かんじる","merasakan"],["感謝","かんしゃ","terima kasih"]]],[3,"情","ジョウ|セイ","なさ.け","perasaan; info",11,[["情報","じょうほう","informasi"],["感情","かんじょう","emosi"]]],[3,"投","トウ","な.げる|-な.げ","lempar",7,[["投げる","なげる","melempar"],["投票","とうひょう","pemungutan suara"]]],[3,"示","ジ|シ","しめ.す","tunjukkan",5,[["示す","しめす","menunjukkan"],["表示","ひょうじ","tampilan; display"]]],[3,"変","ヘン","か.わる|か.わり","ubah; aneh",9,[["変わる","かわる","berubah"],["変化","へんか","perubahan"]]],[2,"打","ダ|ダース","う.つ|う.ち-","pukul; tekan",5,[["打つ","うつ","memukul"],["打ち合わせ","うちあわせ","rapat persiapan"]]],[2,"基","キ","もと|もとい","dasar",11,[["基本","きほん","dasar"],["基準","きじゅん","standar"]]],[2,"各","カク","おのおの","masing-masing",6,[["各国","かっこく","setiap negara"],["各自","かくじ","masing-masing orang"]]],[2,"島","トウ","しま","pulau",10,[["島","しま","pulau"],["島国","しまぐに","negara kepulauan"]]],[2,"直","チョク|ジキ","ただ.ちに|なお.す","langsung; lurus",8,[["直ぐ","すぐ","segera"],["直接","ちょくせつ","langsung"]]],[2,"両","リョウ","てる|ふたつ","kedua",6,[["両方","りょうほう","keduanya"],["両親","りょうしん","kedua orang tua"]]],[2,"革","カク","かわ","kulit; reformasi",9,[["皮革","ひかく","kulit (bahan)"],["改革","かいかく","reformasi"]]],[2,"価","カ|ケ","あたい","harga",8,[["価格","かかく","harga"],["評価","ひょうか","penilaian"]]],[2,"式","シキ","","upacara; rumus",6,[["式","しき","upacara"],["公式","こうしき","formal; resmi"]]],[2,"確","カク|コウ","たし.か|たし.かめる","pasti; yakin",15,[["確かめる","たしかめる","memastikan"],["確認","かくにん","konfirmasi"]]],[2,"果","カ","は.たす|はた.す","buah; hasil",8,[["結果","けっか","hasil"],["果物","くだもの","buah"]]],[2,"勢","セイ|ゼイ","いきお.い|はずみ","gaya; tenaga",13,[["勢い","いきおい","momentum; tenaga"],["態勢","たいせい","kesiapan"]]],[2,"減","ゲン","へ.る|へ.らす","kurang; turun",12,[["減る","へる","berkurang"],["減少","げんしょう","penurunan"]]],[2,"容","ヨウ","い.れる","isi; bentuk",10,[["内容","ないよう","isi"],["容積","ようせき","kapasitas volume"]]],[2,"必","ヒツ","かなら.ず","pasti; wajib",5,[["必ず","かならず","pasti"],["必要","ひつよう","perlu"]]],[2,"応","オウ|ヨウ","あた.る|まさに","respons; terap",7,[["応答","おうとう","jawaban"],["応用","おうよう","aplikasi; penerapan"]]],[2,"演","エン","","pentas",14,[["演奏","えんそう","pertunjukan musik"],["演説","えんぜつ","pidato"]]],[2,"歳","サイ|セイ","とし|とせ","umur; tahun",13,[["歳","さい","umur"],["二十歳","はたち","usia 20 tahun"]]],[2,"争","ソウ","あらそ.う|いか.でか","persaingan",6,[["争う","あらそう","bersaing"],["競争","きょうそう","kompetisi"]]],[2,"談","ダン","","bicara; percakapan",15,[["相談","そうだん","konsultasi"],["会談","かいだん","pembicaraan antar pihak"]]],[2,"能","ノウ","よ.く|あた.う","kemampuan",10,[["能力","のうりょく","kemampuan"],["可能","かのう","mungkin; bisa"]]],[2,"無","ム|ブ","な.い","tanpa; nihil",12,[["無料","むりょう","gratis"],["無理","むり","tidak masuk akal; memaksakan"]]],[2,"再","サイ|サ","ふたた.び","lagi; ulang",6,[["再び","ふたたび","sekali lagi"],["再放送","さいほうそう","tayangan ulang"]]],[2,"位","イ","くらい|ぐらい","posisi; tingkat",7,[["位置","いち","posisi"],["上位","じょうい","peringkat atas"]]],[2,"置","チ","お.く|-お.き","letak",13,[["置く","おく","menaruh"],["位置","いち","posisi"]]],[2,"流","リュウ|ル","なが.れる|なが.れ","aliran; mengalir",10,[["流れる","ながれる","mengalir"],["流行","りゅうこう","tren"]]],[2,"格","カク|コウ","","kelas; harga",10,[["価格","かかく","harga"],["合格","ごうかく","lulus (ujian)"]]],[2,"疑","ギ","うたが.う","ragu",14,[["疑問","ぎもん","keraguan"],["疑う","うたがう","mencurigai"]]],[2,"過","カ","す.ぎる|す.ごす","lewat; berlebih",12,[["過ぎる","すぎる","melewati"],["過去","かこ","masa lalu"]]],[2,"局","キョク","つぼね","kantor; siaran",7,[["郵便局","ゆうびんきょく","kantor pos"],["放送局","ほうそうきょく","stasiun siaran"]]],[2,"放","ホウ","はな.す|-っぱな.し","lepaskan; siar",8,[["放す","はなす","melepaskan"],["放送","ほうそう","siaran"]]],[2,"税","ゼイ","","pajak",12,[["税金","ぜいきん","pajak"],["免税","めんぜい","bebas pajak"]]],[2,"検","ケン","しら.べる","periksa",12,[["検査","けんさ","pemeriksaan"],["検討","けんとう","pertimbangan"]]],[2,"常","ジョウ","つね|とこ-","biasa",11,[["正常","せいじょう","normal"],["日常","にちじょう","sehari-hari"]]],[2,"状","ジョウ","","kondisi; surat",7,[["状態","じょうたい","kondisi"],["招待状","しょうたいじょう","kartu undangan"]]],[2,"球","キュウ","たま","bola",11,[["野球","やきゅう","bisbol"],["地球","ちきゅう","bumi"]]],[2,"営","エイ","いとな.む|いとな.み","jalankan usaha",12,[["営業","えいぎょう","operasi bisnis"],["経営","けいえい","manajemen"]]],[2,"職","ショク|ソク","","pekerjaan",18,[["職業","しょくぎょう","profesi"],["転職","てんしょく","pindah kerja"]]],[2,"与","ヨ","あた.える|あずか.る","beri",3,[["与える","あたえる","memberikan"],["給与","きゅうよ","gaji"]]],[2,"供","キョウ|ク","そな.える|とも","sedekah; pasok",8,[["供給","きょうきゅう","pasokan"],["提供","ていきょう","menyediakan"]]],[2,"可","カ|コク","-べ.き|-べ.し","bisa; boleh",5,[["可能","かのう","mungkin"],["認可","にんか","persetujuan resmi"]]],[2,"役","ヤク|エキ","","peran",7,[["役に立つ","やくにたつ","berguna"],["役割","やくわり","peran"]]],[2,"構","コウ","かま.える|かま.う","susun; masalah",14,[["構造","こうぞう","struktur"],["構成","こうせい","komposisi"]]],[2,"割","カツ","わ.る|わり","bagi; potongan",12,[["割れる","われる","pecah"],["割引","わりびき","diskon"]]],[2,"身","シン","み","badan; diri",7,[["身体","しんたい","tubuh"],["身長","しんちょう","tinggi badan"]]],[2,"費","ヒ","つい.やす|つい.える","biaya",12,[["費用","ひよう","biaya"],["消費","しょうひ","konsumsi"]]],[2,"付","フ","つ.ける|-つ.ける","tempel; lampir",5,[["付く","つく","menempel"],["付ける","つける","menempelkan"]]],[2,"由","ユ|ユウ","よし|よ.る","alasan; sebab",5,[["理由","りゆう","alasan"],["自由","じゆう","bebas"]]],[2,"比","ヒ","くら.べる","banding",4,[["比較","ひかく","perbandingan"],["比例","ひれい","proporsi"]]],[2,"難","ナン","かた.い|-がた.い","sulit",18,[["難しい","むずかしい","sulit"],["困難","こんなん","sukar"]]],[2,"防","ボウ","ふせ.ぐ","tahan; cegah",7,[["防ぐ","ふせぐ","mencegah"],["防火","ぼうか","tahan api"]]],[2,"補","ホ","おぎな.う","lengkap",12,[["補充","ほじゅう","pengisian"],["補助","ほじょ","subsidi; bantuan"]]],[2,"優","ユウ|ウ","やさ.しい|すぐ.れる","baik hati; unggul",17,[["優しい","やさしい","baik hati"],["優秀","ゆうしゅう","unggul"]]],[2,"夫","フ|フウ","おっと|それ","suami",4,[["夫","おっと","suami"],["夫婦","ふうふ","suami istri"]]],[2,"収","シュウ","おさ.める|おさ.まる","terima; simpan",4,[["収入","しゅうにゅう","penghasilan"],["収集","しゅうしゅう","pengumpulan"]]],[2,"断","ダン","た.つ|ことわ.る","putus; tolak",11,[["断る","ことわる","menolak"],["判断","はんだん","keputusan"]]],[2,"石","セキ|シャク","いし","batu",5,[["石","いし","batu"],["石油","せきゆ","minyak bumi"]]],[2,"違","イ","ちが.う|ちが.い","beda; salah",13,[["違う","ちがう","beda"],["間違い","まちがい","kesalahan"]]],[2,"消","ショウ","き.える|け.す","padam; hapus",10,[["消える","きえる","hilang"],["消す","けす","mematikan; menghapus"]]],[2,"境","キョウ|ケイ","さかい","batas",14,[["国境","こっきょう","perbatasan negara"],["環境","かんきょう","lingkungan"]]],[2,"神","シン|ジン","かみ|かん-","dewa; jiwa",9,[["神様","かみさま","Tuhan; dewa"],["精神","せいしん","mental; jiwa"]]],[2,"番","バン","つが.い","nomor; giliran",12,[["番号","ばんごう","nomor"],["一番","いちばん","nomor satu"]]],[2,"規","キ","","aturan",11,[["規則","きそく","aturan"],["規定","きてい","ketentuan"]]],[2,"術","ジュツ","すべ","seni; teknik",11,[["技術","ぎじゅつ","teknologi; teknik"],["手術","しゅじゅつ","operasi"]]],[2,"展","テン","","pamer; kembang",10,[["展覧会","てんらんかい","pameran"],["発展","はってん","perkembangan"]]],[2,"導","ドウ","みちび.く","bimbing",15,[["指導","しどう","bimbingan"],["導入","どうにゅう","pengenalan (sistem)"]]],[2,"備","ビ","そな.える|そな.わる","siapkan; lengkap",12,[["準備","じゅんび","persiapan"],["設備","せつび","fasilitas"]]],[2,"宅","タク","","rumah",6,[["宅配便","たくはいびん","jasa pengiriman"],["住宅","じゅうたく","perumahan"]]],[2,"害","ガイ","","kerugian; bahaya",10,[["災害","さいがい","bencana"],["公害","こうがい","polusi"]]],[2,"配","ハイ","くば.る","bagi; antar",10,[["配達","はいたつ","pengantaran"],["配る","くばる","membagikan"]]],[1,"氏","シ","うじ|-うじ","nama marga",4,[["氏","し","nama marga (formal)"],["氏名","しめい","nama lengkap"]]],[1,"統","トウ","す.べる","sambung; kesatuan",12,[["統計","とうけい","statistik"],["伝統","でんとう","tradisi"]]],[1,"派","ハ","","aliran; golongan",9,[["派手","はで","mencolok"],["反対派","はんたいは","kelompok penentang"]]],[1,"策","サク","","strategi",12,[["政策","せいさく","kebijakan"],["策定","さくてい","perumusan"]]],[1,"提","テイ|チョウ","さ.げる","usul; angkat",12,[["提案","ていあん","usul"],["提供","ていきょう","menyediakan"]]],[1,"挙","キョ","あ.げる|あ.がる","angkat; pilih",10,[["選挙","せんきょ","pemilu"],["挙げる","あげる","mengangkat"]]],[1,"企","キ","くわだ.てる|たくら.む","rencana",6,[["企画","きかく","rencana; proyek"],["企業","きぎょう","perusahaan"]]],[1,"裁","サイ","た.つ|さば.く","vonis; potong",12,[["裁判","さいばん","pengadilan"],["制裁","せいさい","sanksi"]]],[1,"証","ショウ","あかし","bukti",12,[["証明","しょうめい","pembuktian"],["証拠","しょうこ","bukti"]]],[1,"援","エン","","bantu; dukung",12,[["支援","しえん","dukungan"],["援助","えんじょ","bantuan"]]],[1,"施","シ|セ","ほどこ.す","laksanakan",9,[["施設","しせつ","fasilitas"],["実施","じっし","pelaksanaan"]]],[1,"護","ゴ","まも.る","lindungi",20,[["保護","ほご","perlindungan"],["看護","かんご","perawat (pasien)"]]],[1,"態","タイ","わざ.と","sikap; bentuk",14,[["態度","たいど","sikap"],["状態","じょうたい","kondisi"]]],[1,"鮮","セン","あざ.やか","segar; jelas",17,[["新鮮","しんせん","segar"],["鮮明","せんめい","jelas; tajam"]]],[1,"視","シ","み.る","pandang",11,[["視察","しさつ","inspeksi"],["視聴","しちょう","menonton (media)"]]],[1,"幹","カン","みき","batang; inti",13,[["幹","みき","batang pohon"],["幹部","かんぶ","petinggi"]]],[1,"宮","キュウ|グウ","みや","istana",10,[["宮","みや","istana; kuil"],["宮殿","きゅうでん","istana"]]],[1,"衛","エイ|エ","","pelindung; kebersihan",16,[["衛生","えいせい","kebersihan"],["防衛","ぼうえい","pertahanan"]]],[1,"監","カン","","pengawas",15,[["監視","かんし","pengawasan"],["監督","かんとく","manajer; sutradara"]]],[1,"審","シン","つまび.らか|つぶさ.に","adili",15,[["審査","しんさ","seleksi; pemeriksaan"],["審判","しんぱん","juri; wasit"]]],[1,"義","ギ","","tugas; makna",13,[["義務","ぎむ","kewajiban"],["定義","ていぎ","definisi"]]],[1,"訴","ソ","うった.える","gugat; mengadu",12,[["訴える","うったえる","menggugat"],["控訴","こうそ","banding"]]],[1,"株","シュ","かぶ","saham",10,[["株","かぶ","saham"],["株式会社","かぶしきがいしゃ","perseroan terbatas"]]],[1,"姿","シ","すがた","siluet; bentuk tubuh",9,[["姿","すがた","siluet; sosok"],["姿勢","しせい","postur; sikap"]]],[1,"閣","カク","","kabinet; gedung",14,[["内閣","ないかく","kabinet"],["閣下","かっか","yang mulia"]]],[1,"衆","シュウ|シュ","おお.い","kerumunan; banyak",12,[["衆議院","しゅうぎいん","Dewan Perwakilan"],["観衆","かんしゅう","penonton"]]],[1,"影","エイ","かげ","bayangan",15,[["影","かげ","bayangan"],["影響","えいきょう","pengaruh"]]],[1,"撃","ゲキ","う.つ","serang; tembak",15,[["攻撃","こうげき","serangan"],["射撃","しゃげき","menembak"]]],[1,"核","カク","","inti",10,[["核","かく","inti"],["核心","かくしん","inti persoalan"]]],[1,"融","ユウ","と.ける|と.かす","cair; keuangan",16,[["金融","きんゆう","keuangan"],["融資","ゆうし","penyediaan dana"]]],[1,"票","ヒョウ","","surat suara",11,[["投票","とうひょう","pemungutan suara"],["票数","ひょうすう","jumlah suara"]]],[1,"渉","ショウ","わた.る","negosiasi; lintas",11,[["交渉","こうしょう","negosiasi"],["渉外","しょうがい","urusan luar negeri"]]],[1,"響","キョウ","ひび.く","gema; pengaruh",20,[["響く","ひびく","bergema"],["響き","ひびき","gema"]]],[1,"推","スイ","お.す","dorong; perkirakan",11,[["推薦","すいせん","rekomendasi"],["推測","すいそく","perkiraan"]]],[1,"請","セイ|シン","こ.う|う.ける","minta; tagih",15,[["請求書","せいきゅうしょ","faktur; tagihan"],["請求","せいきゅう","penagihan"]]],[1,"士","シ","さむらい","prajurit; ahli",3,[["弁護士","べんごし","pengacara"],["紳士","しんし","lelaki terpelajar"]]],[1,"討","トウ","う.つ","tilik; serang",10,[["討論","とうろん","debat"],["検討","けんとう","pertimbangan"]]],[1,"攻","コウ","せ.める","serang",7,[["攻撃","こうげき","serangan"],["攻める","せめる","menyerang"]]],[1,"督","トク","","pengawas",13,[["監督","かんとく","manajer; sutradara"],["督促","とくそく","teguran"]]],[1,"催","サイ","もよう.す|もよお.す","adakan",13,[["催す","もよおす","menyelenggarakan"],["開催","かいさい","penyelenggaraan"]]]];

/* ===== DATA KANJI JFT A2 + TAMBAHAN KANJI IRODORI (dari PDF, 609 entri unik) =====
   Level 0 = chip "JFT A2" di tab Kanji. Format sama dgn KJK: [lv, kanji, on, kun, arti, goresan, contoh].
   Kolom ON kosong (—) karena daftar ini per-kata (kata + cara baca + arti), bukan per-kanji KANJIDIC2. */
const KJK_A2=[
[0,"魚","—","さかな","Ikan",0,[["魚","さかな","Ikan"]]],
[0,"肉","—","にく","Daging",0,[["肉","にく","Daging"]]],
[0,"卵","—","たまご","Telur",0,[["卵","たまご","Telur"]]],
[0,"水","—","みず","Air",0,[["水","みず","Air"]]],
[0,"食べます","—","たべます","Makan",0,[["食べます","たべます","Makan"]]],
[0,"飲みます","—","のみます","Minum",0,[["飲みます","のみます","Minum"]]],
[0,"大きい","—","おおきい","Besar",0,[["大きい","おおきい","Besar"]]],
[0,"小さい","—","ちいさい","Kecil",0,[["小さい","ちいさい","Kecil"]]],
[0,"新しい","—","あたらしい","Baru",0,[["新しい","あたらしい","Baru"]]],
[0,"古い","—","ふるい","Lama, usang",0,[["古い","ふるい","Lama, usang"]]],
[0,"～時","—","～じ","~ jam",0,[["～時","～じ","~ jam"]]],
[0,"～分","—","～ふん、ぷん、ぶん","~ menit",0,[["～分","～ふん、ぷん、ぶん","~ menit"]]],
[0,"～半","—","～はん","~ setengah",0,[["～半","～はん","~ setengah"]]],
[0,"月曜日","—","げつようび","Senin",0,[["月曜日","げつようび","Senin"]]],
[0,"火曜日","—","かようび","Selasa",0,[["火曜日","かようび","Selasa"]]],
[0,"水曜日","—","すいようび","Rabu",0,[["水曜日","すいようび","Rabu"]]],
[0,"木曜日","—","もくようび","Kamis",0,[["木曜日","もくようび","Kamis"]]],
[0,"金曜日","—","きんようび","Jumat",0,[["金曜日","きんようび","Jumat"]]],
[0,"土曜日","—","どようび","Sabtu",0,[["土曜日","どようび","Sabtu"]]],
[0,"日曜日","—","にちようび","Minggu",0,[["日曜日","にちようび","Minggu"]]],
[0,"言います","—","いいます","Berkata",0,[["言います","いいます","Berkata"]]],
[0,"話します","—","はなします","Berbicara",0,[["話します","はなします","Berbicara"]]],
[0,"読みます","—","よみます","Membaca",0,[["読みます","よみます","Membaca"]]],
[0,"見ます","—","みます","Melihat",0,[["見ます","みます","Melihat"]]],
[0,"聞きます","—","ききます","Mendengarkan",0,[["聞きます","ききます","Mendengarkan"]]],
[0,"書きます","—","かきます","Menulis",0,[["書きます","かきます","Menulis"]]],
[0,"一","—","いち","Satu",0,[["一","いち","Satu"]]],
[0,"二","—","に","Dua",0,[["二","に","Dua"]]],
[0,"三","—","さん","Tiga",0,[["三","さん","Tiga"]]],
[0,"四","—","よん、し","Empat",0,[["四","よん、し","Empat"]]],
[0,"五","—","ご","Lima",0,[["五","ご","Lima"]]],
[0,"六","—","ろく","Enam",0,[["六","ろく","Enam"]]],
[0,"七","—","なな、しち","Tujuh",0,[["七","なな、しち","Tujuh"]]],
[0,"八","—","はち","Delapan",0,[["八","はち","Delapan"]]],
[0,"九","—","きゅう、く","Sembilan",0,[["九","きゅう、く","Sembilan"]]],
[0,"十","—","じゅう","Sepuluh",0,[["十","じゅう","Sepuluh"]]],
[0,"～年","—","～ねん","~ tahun",0,[["～年","～ねん","~ tahun"]]],
[0,"～月","—","～がつ","~ bulan",0,[["～月","～がつ","~ bulan"]]],
[0,"～日","—","～にち","~ tanggal",0,[["～日","～にち","~ tanggal"]]],
[0,"東","—","ひがし","Timur",0,[["東","ひがし","Timur"]]],
[0,"西","—","にし","Barat",0,[["西","にし","Barat"]]],
[0,"南","—","みなみ","Selatan",0,[["南","みなみ","Selatan"]]],
[0,"北","—","きた","Utara",0,[["北","きた","Utara"]]],
[0,"～口","—","～ぐち","~ pintu",0,[["～口","～ぐち","~ pintu"]]],
[0,"東口","—","ひがしぐち","Pintu timur",0,[["東口","ひがしぐち","Pintu timur"]]],
[0,"西口","—","にしぐち","Pintu barat",0,[["西口","にしぐち","Pintu barat"]]],
[0,"南口","—","みなみぐち","Pintu selatan",0,[["南口","みなみぐち","Pintu selatan"]]],
[0,"北口","—","きたぐち","Pintu utara",0,[["北口","きたぐち","Pintu utara"]]],
[0,"買います","—","かいます","Membeli",0,[["買います","かいます","Membeli"]]],
[0,"買い物","—","かいもの","Belanja",0,[["買い物","かいもの","Belanja"]]],
[0,"お金","—","おかね","Uang",0,[["お金","おかね","Uang"]]],
[0,"～円","—","～えん","~ yen",0,[["～円","～えん","~ yen"]]],
[0,"百","—","ひゃく","100",0,[["百","ひゃく","100"]]],
[0,"千","—","せん","1000",0,[["千","せん","1000"]]],
[0,"万","—","まん","10000",0,[["万","まん","10000"]]],
[0,"百円","—","ひゃくえん","100 yen",0,[["百円","ひゃくえん","100 yen"]]],
[0,"千円","—","せんえん","1000 yen",0,[["千円","せんえん","1000 yen"]]],
[0,"一万円","—","いちまんえん","10000 yen",0,[["一万円","いちまんえん","10000 yen"]]],
[0,"行きます","—","いきます","Pergi",0,[["行きます","いきます","Pergi"]]],
[0,"来ます","—","きます","Datang",0,[["来ます","きます","Datang"]]],
[0,"会います","—","あいます","Bertemu",0,[["会います","あいます","Bertemu"]]],
[0,"休みます","—","やすみます","Libur,istirahat",0,[["休みます","やすみます","Libur,istirahat"]]],
[0,"日本","—","にほん","Jepang",0,[["日本","にほん","Jepang"]]],
[0,"東京","—","とうきょう","Tokyo",0,[["東京","とうきょう","Tokyo"]]],
[0,"私","—","わたし","Saya",0,[["私","わたし","Saya"]]],
[0,"父","—","ちち","Ayah",0,[["父","ちち","Ayah"]]],
[0,"母","—","はは","Ibu",0,[["母","はは","Ibu"]]],
[0,"子供","—","こども","Anak",0,[["子供","こども","Anak"]]],
[0,"男","—","おとこ","Laki-laki",0,[["男","おとこ","Laki-laki"]]],
[0,"女","—","おんな","Perempuan",0,[["女","おんな","Perempuan"]]],
[0,"人","—","ひと","Orang",0,[["人","ひと","Orang"]]],
[0,"お父さん","—","おとうさん","Ayah (orang lain)",0,[["お父さん","おとうさん","Ayah (orang lain)"]]],
[0,"お母さん","—","おかあさん","Ibu (orang lain)",0,[["お母さん","おかあさん","Ibu (orang lain)"]]],
[0,"何人","—","なんにん","Berapa orang?",0,[["何人","なんにん","Berapa orang?"]]],
[0,"国","—","くに","Negara",0,[["国","くに","Negara"]]],
[0,"外国","—","がいこく","Luar negeri",0,[["外国","がいこく","Luar negeri"]]],
[0,"～語","—","～ご","~ Bahasa",0,[["～語","～ご","~ Bahasa"]]],
[0,"日本語","—","にほんご","Bahasa jepang",0,[["日本語","にほんご","Bahasa jepang"]]],
[0,"英語","—","えいご","Bahasa inggris",0,[["英語","えいご","Bahasa inggris"]]],
[0,"中国語","—","ちゅうごくご","Bahasa china",0,[["中国語","ちゅうごくご","Bahasa china"]]],
[0,"～人","—","～じん／～にん","~ orang",0,[["～人","～じん／～にん","~ orang"]]],
[0,"日本人","—","にほんじん","Orang jepang",0,[["日本人","にほんじん","Orang jepang"]]],
[0,"好き","—","すき","Suka",0,[["好き","すき","Suka"]]],
[0,"本","—","ほん","Buku",0,[["本","ほん","Buku"]]],
[0,"読書","—","どくしょ","Bacaan",0,[["読書","どくしょ","Bacaan"]]],
[0,"何","—","なに","Apa?",0,[["何","なに","Apa?"]]],
[0,"春","—","はる","Musim semi",0,[["春","はる","Musim semi"]]],
[0,"夏","—","なつ","Musim panas",0,[["夏","なつ","Musim panas"]]],
[0,"秋","—","あき","Musim gugur",0,[["秋","あき","Musim gugur"]]],
[0,"冬","—","ふゆ","Musim dingin",0,[["冬","ふゆ","Musim dingin"]]],
[0,"今","—","いま","Sekarang",0,[["今","いま","Sekarang"]]],
[0,"花","—","はな","Bunga",0,[["花","はな","Bunga"]]],
[0,"海","—","うみ","Laut",0,[["海","うみ","Laut"]]],
[0,"山","—","やま","Gunung",0,[["山","やま","Gunung"]]],
[0,"川","—","かわ","Sungai",0,[["川","かわ","Sungai"]]],
[0,"今日","—","きょう","Hari ini",0,[["今日","きょう","Hari ini"]]],
[0,"天気","—","てんき","Cuaca",0,[["天気","てんき","Cuaca"]]],
[0,"晴れ","—","はれ","Cerah",0,[["晴れ","はれ","Cerah"]]],
[0,"雨","—","あめ","Hujan",0,[["雨","あめ","Hujan"]]],
[0,"雪","—","ゆき","Salju",0,[["雪","ゆき","Salju"]]],
[0,"雲","—","くも","Mendung",0,[["雲","くも","Mendung"]]],
[0,"風","—","かぜ","Angin",0,[["風","かぜ","Angin"]]],
[0,"空","—","そら","Langit",0,[["空","そら","Langit"]]],
[0,"町","—","まち","Kota",0,[["町","まち","Kota"]]],
[0,"店","—","みせ","Toko",0,[["店","みせ","Toko"]]],
[0,"人気","—","にんき","Popularitas, ketenaran",0,[["人気","にんき","Popularitas, ketenaran"]]],
[0,"多い","—","おおい","Banyak",0,[["多い","おおい","Banyak"]]],
[0,"少ない","—","すくない","Sedikit",0,[["少ない","すくない","Sedikit"]]],
[0,"高い","—","たかい","Mahal",0,[["高い","たかい","Mahal"]]],
[0,"安い","—","やすい","Murah",0,[["安い","やすい","Murah"]]],
[0,"広い","—","ひろい","Luas",0,[["広い","ひろい","Luas"]]],
[0,"道","—","みち","Jalan",0,[["道","みち","Jalan"]]],
[0,"通り","—","とおり","Jalan",0,[["通り","とおり","Jalan"]]],
[0,"右","—","みぎ","Kanan",0,[["右","みぎ","Kanan"]]],
[0,"左","—","ひだり","Kiri",0,[["左","ひだり","Kiri"]]],
[0,"一つ","—","ひとつ","Satu buah",0,[["一つ","ひとつ","Satu buah"]]],
[0,"二つ","—","ふたつ","Dua buah",0,[["二つ","ふたつ","Dua buah"]]],
[0,"赤い","—","あかい","Merah",0,[["赤い","あかい","Merah"]]],
[0,"青い","—","あおい","Biru",0,[["青い","あおい","Biru"]]],
[0,"黒い","—","くろい","Hitam",0,[["黒い","くろい","Hitam"]]],
[0,"白い","—","しろい","Putih",0,[["白い","しろい","Putih"]]],
[0,"時間","—","じかん","Waktu",0,[["時間","じかん","Waktu"]]],
[0,"場所","—","ばしょ","Tempat",0,[["場所","ばしょ","Tempat"]]],
[0,"駅","—","えき","Stasiun",0,[["駅","えき","Stasiun"]]],
[0,"日","—","ひ","Matahari",0,[["日","ひ","Matahari"]]],
[0,"出かけます","—","でかけます","Meninggalkan rumah",0,[["出かけます","でかけます","Meninggalkan rumah"]]],
[0,"待ちます","—","まちます","Menunggu",0,[["待ちます","まちます","Menunggu"]]],
[0,"止まります","—","とまります","Berhenti",0,[["止まります","とまります","Berhenti"]]],
[0,"食事","—","しょくじ","Makan bersama",0,[["食事","しょくじ","Makan bersama"]]],
[0,"仕事","—","しごと","Pekerjaan",0,[["仕事","しごと","Pekerjaan"]]],
[0,"前","—","まえ","Sebelum",0,[["前","まえ","Sebelum"]]],
[0,"後","—","あと","Setelah",0,[["後","あと","Setelah"]]],
[0,"朝","—","あさ","Pagi",0,[["朝","あさ","Pagi"]]],
[0,"昼","—","ひる","Siang",0,[["昼","ひる","Siang"]]],
[0,"夜","—","よる","Malam",0,[["夜","よる","Malam"]]],
[0,"乗ります","—","のります","Naik",0,[["乗ります","のります","Naik"]]],
[0,"学校","—","がっこう","Sekolahan",0,[["学校","がっこう","Sekolahan"]]],
[0,"小学校","—","しょうがっこう","SD",0,[["小学校","しょうがっこう","SD"]]],
[0,"中学校","—","ちゅうがっこう","SMP",0,[["中学校","ちゅうがっこう","SMP"]]],
[0,"高校","—","こうこう","SMA",0,[["高校","こうこう","SMA"]]],
[0,"大学","—","だいがく","Universitas",0,[["大学","だいがく","Universitas"]]],
[0,"先生","—","せんせい","Guru",0,[["先生","せんせい","Guru"]]],
[0,"学生","—","がくせい","Murid , siswa",0,[["学生","がくせい","Murid , siswa"]]],
[0,"～年生","—","～ねんせい","Kelas ~",0,[["～年生","～ねんせい","Kelas ~"]]],
[0,"勉強","—","べんきょう","Pelajaran",0,[["勉強","べんきょう","Pelajaran"]]],
[0,"文化","—","ぶんか","Kebudayaan",0,[["文化","ぶんか","Kebudayaan"]]],
[0,"音楽","—","おんがく","Musik",0,[["音楽","おんがく","Musik"]]],
[0,"旅行","—","りょこう","Wisata",0,[["旅行","りょこう","Wisata"]]],
[0,"留学","—","りゅうがく","Belajar di luar negeri",0,[["留学","りゅうがく","Belajar di luar negeri"]]],
[0,"友達","—","ともだち","Teman",0,[["友達","ともだち","Teman"]]],
[0,"楽しい","—","たのしい","Gembira",0,[["楽しい","たのしい","Gembira"]]],
[0,"週","—","しゅう","Minggu",0,[["週","しゅう","Minggu"]]],
[0,"～回","—","～かい","~kali",0,[["～回","～かい","~kali"]]],
[0,"食べ物","—","たべもの","Makanan",0,[["食べ物","たべもの","Makanan"]]],
[0,"飲物","—","のみもの","Minuman",0,[["飲物","のみもの","Minuman"]]],
[0,"お茶","—","おちゃ","Teh hijau",0,[["お茶","おちゃ","Teh hijau"]]],
[0,"お酒","—","おさけ","Sake",0,[["お酒","おさけ","Sake"]]],
[0,"作ります","—","つくります","Membuat",0,[["作ります","つくります","Membuat"]]],
[0,"持っていきます","—","もっていきます","Membawa pergi",0,[["持っていきます","もっていきます","Membawa pergi"]]],
[0,"お願いします","—","おねがいします","Tolong",0,[["お願いします","おねがいします","Tolong"]]],
[0,"料理","—","りょうり","Masakan",0,[["料理","りょうり","Masakan"]]],
[0,"味","—","あじ","Rasa",0,[["味","あじ","Rasa"]]],
[0,"色","—","いろ","Warna",0,[["色","いろ","Warna"]]],
[0,"野菜","—","やさい","Sayuran",0,[["野菜","やさい","Sayuran"]]],
[0,"少し","—","すこし","Sedikit",0,[["少し","すこし","Sedikit"]]],
[0,"中","—","なか","Dalam",0,[["中","なか","Dalam"]]],
[0,"入っています","—","はいっています","Masuk",0,[["入っています","はいっています","Masuk"]]],
[0,"会社","—","かいしゃ","Perusahaan",0,[["会社","かいしゃ","Perusahaan"]]],
[0,"本社","—","ほんしゃ","Kantor pusat",0,[["本社","ほんしゃ","Kantor pusat"]]],
[0,"支社","—","ししゃ","Kantor cabang",0,[["支社","ししゃ","Kantor cabang"]]],
[0,"出張","—","しゅっちょう","Dinas luar kota",0,[["出張","しゅっちょう","Dinas luar kota"]]],
[0,"空港","—","くうこう","Bandara",0,[["空港","くうこう","Bandara"]]],
[0,"出発","—","しゅっぱつ","Keberangkatan",0,[["出発","しゅっぱつ","Keberangkatan"]]],
[0,"到着","—","とうちゃく","Kedatangan",0,[["到着","とうちゃく","Kedatangan"]]],
[0,"午前","—","ごぜん","AM",0,[["午前","ごぜん","AM"]]],
[0,"午後","—","ごご","PM",0,[["午後","ごご","PM"]]],
[0,"自分","—","じぶん","Sendiri",0,[["自分","じぶん","Sendiri"]]],
[0,"電話","—","でんわ","Telepon",0,[["電話","でんわ","Telepon"]]],
[0,"電気","—","でんき","Listrik",0,[["電気","でんき","Listrik"]]],
[0,"電車","—","でんしゃ","Kereta",0,[["電車","でんしゃ","Kereta"]]],
[0,"車","—","くるま","Mobil",0,[["車","くるま","Mobil"]]],
[0,"送ります","—","おくります","Mengirim",0,[["送ります","おくります","Mengirim"]]],
[0,"使います","—","つかいます","Menggunakan",0,[["使います","つかいます","Menggunakan"]]],
[0,"借ります","—","かります","Meminjam",0,[["借ります","かります","Meminjam"]]],
[0,"体","—","からだ","Badan",0,[["体","からだ","Badan"]]],
[0,"頭","—","あたま","Kepala",0,[["頭","あたま","Kepala"]]],
[0,"目","—","め","Mata",0,[["目","め","Mata"]]],
[0,"口","—","くち","Mulut",0,[["口","くち","Mulut"]]],
[0,"耳","—","みみ","Telinga",0,[["耳","みみ","Telinga"]]],
[0,"手","—","て","Tangan",0,[["手","て","Tangan"]]],
[0,"足","—","あし","Kaki",0,[["足","あし","Kaki"]]],
[0,"上","—","うえ","Atas",0,[["上","うえ","Atas"]]],
[0,"下","—","した","Bawah",0,[["下","した","Bawah"]]],
[0,"毎～","—","まい～","~ setiap",0,[["毎～","まい～","~ setiap"]]],
[0,"毎朝","—","まいあさ","setiap pagi",0,[["毎朝","まいあさ","setiap pagi"]]],
[0,"毎日","—","まいにち","Setiap hari",0,[["毎日","まいにち","Setiap hari"]]],
[0,"週末","—","しゅうまつ","Akhir pekan",0,[["週末","しゅうまつ","Akhir pekan"]]],
[0,"元気","—","げんき","Sehat",0,[["元気","げんき","Sehat"]]],
[0,"外","—","そと","Luar",0,[["外","そと","Luar"]]],
[0,"起きます","—","おきます","Bangun tidur",0,[["起きます","おきます","Bangun tidur"]]],
[0,"歩きます","—","あるきます","Berjalan",0,[["歩きます","あるきます","Berjalan"]]],
[0,"走ります","—","はしります","Berlari",0,[["走ります","はしります","Berlari"]]],
[0,"泳ぎます","—","およぎます","Berenang",0,[["泳ぎます","およぎます","Berenang"]]],
[0,"お祝い","—","おいわい","Perayaan",0,[["お祝い","おいわい","Perayaan"]]],
[0,"誕生日","—","たんじょうび","Ulang tahun",0,[["誕生日","たんじょうび","Ulang tahun"]]],
[0,"結婚","—","けっこん","Pernikahan",0,[["結婚","けっこん","Pernikahan"]]],
[0,"絵","—","え","Gambar , lukisan",0,[["絵","え","Gambar , lukisan"]]],
[0,"写真","—","しゃしん","Foto",0,[["写真","しゃしん","Foto"]]],
[0,"時計","—","とけい","Jam",0,[["時計","とけい","Jam"]]],
[0,"着ます","—","きます","Memakai pakaian",0,[["着ます","きます","Memakai pakaian"]]],
[0,"先～","—","せん～","~lalu",0,[["先～","せん～","~lalu"]]],
[0,"先週","—","せんしゅう","Minggu lalu",0,[["先週","せんしゅう","Minggu lalu"]]],
[0,"今月","—","こんげつ","Bulan ini",0,[["今月","こんげつ","Bulan ini"]]],
[0,"来年","—","らいねん","Tahun depan",0,[["来年","らいねん","Tahun depan"]]],
[0,"今年","—","ことし","Tahun ini",0,[["今年","ことし","Tahun ini"]]],
[0,"去年","—","きょねん","Tahun lalu",0,[["去年","きょねん","Tahun lalu"]]],
[0,"家","—","いえ","Rumah",0,[["家","いえ","Rumah"]]],
[0,"思います","—","おもいます","Mengira",0,[["思います","おもいます","Mengira"]]],
[0,"自己紹介","—","じこしょうかい","Perkenalan",0,[["自己紹介","じこしょうかい","Perkenalan"]]],
[0,"名前","—","なまえ","Nama",0,[["名前","なまえ","Nama"]]],
[0,"意味","—","いみ","Arti",0,[["意味","いみ","Arti"]]],
[0,"本屋","—","ほんや","Toko buku",0,[["本屋","ほんや","Toko buku"]]],
[0,"近く","—","ちかく","Dekat",0,[["近く","ちかく","Dekat"]]],
[0,"住みます","—","すみます","Tinggal",0,[["住みます","すみます","Tinggal"]]],
[0,"働きます","—","はたらきます","Bekerja",0,[["働きます","はたらきます","Bekerja"]]],
[0,"～番目","—","～ばんめ","Urutan yang ~",0,[["～番目","～ばんめ","Urutan yang ~"]]],
[0,"兄","—","あに","Kakak laki2 (sendiri)",0,[["兄","あに","Kakak laki2 (sendiri)"]]],
[0,"お兄さん","—","おにいさん","Kakak laki2 (orang lain)",0,[["お兄さん","おにいさん","Kakak laki2 (orang lain)"]]],
[0,"姉","—","あね","Kakak perempuan (sendiri)",0,[["姉","あね","Kakak perempuan (sendiri)"]]],
[0,"お姉さん","—","おねえさん","Kakak perempuan (orang lain)",0,[["お姉さん","おねえさん","Kakak perempuan (orang lain)"]]],
[0,"弟","—","おとうと","Adik laki2 (sendiri)",0,[["弟","おとうと","Adik laki2 (sendiri)"]]],
[0,"妹","—","いもうと","Adik perempuan (sendiri)",0,[["妹","いもうと","Adik perempuan (sendiri)"]]],
[0,"家族","—","かぞく","Keluarga",0,[["家族","かぞく","Keluarga"]]],
[0,"長い","—","ながい","Panjang",0,[["長い","ながい","Panjang"]]],
[0,"短い","—","みじかい","Pendek",0,[["短い","みじかい","Pendek"]]],
[0,"低い","—","ひくい","Rendah",0,[["低い","ひくい","Rendah"]]],
[0,"上手","—","じょうず","Pandai",0,[["上手","じょうず","Pandai"]]],
[0,"歌","—","うた","Lagu",0,[["歌","うた","Lagu"]]],
[0,"歌います","—","うたいます","Menyanyi",0,[["歌います","うたいます","Menyanyi"]]],
[0,"客","—","きゃく","Tamu",0,[["客","きゃく","Tamu"]]],
[0,"注文","—","ちゅうもん","Pesanan",0,[["注文","ちゅうもん","Pesanan"]]],
[0,"洋食","—","ようしょく","Makanan barat",0,[["洋食","ようしょく","Makanan barat"]]],
[0,"和食","—","わしょく","Makanan jepang",0,[["和食","わしょく","Makanan jepang"]]],
[0,"牛肉","—","ぎゅうにく","Daging sapi",0,[["牛肉","ぎゅうにく","Daging sapi"]]],
[0,"地方","—","ちほう","Daerah ,wilayah",0,[["地方","ちほう","Daerah ,wilayah"]]],
[0,"有名","—","ゆうめい","Terkenal",0,[["有名","ゆうめい","Terkenal"]]],
[0,"生","—","なま","Mentah",0,[["生","なま","Mentah"]]],
[0,"冷たい","—","つめたい","Dingin (benda)",0,[["冷たい","つめたい","Dingin (benda)"]]],
[0,"ご飯","—","ごはん","Nasi",0,[["ご飯","ごはん","Nasi"]]],
[0,"塩","—","しお","Garam",0,[["塩","しお","Garam"]]],
[0,"全部","—","ぜんぶ","Semua",0,[["全部","ぜんぶ","Semua"]]],
[0,"～方","—","～かた","Cara~",0,[["～方","～かた","Cara~"]]],
[0,"食べ方","—","たべかた","Cara makan",0,[["食べ方","たべかた","Cara makan"]]],
[0,"熱い","—","あつい","Panas",0,[["熱い","あつい","Panas"]]],
[0,"苦手","—","にがて","Susah, berat,tidak begitu suka",0,[["苦手","にがて","Susah, berat,tidak begitu suka"]]],
[0,"入れます","—","いれます","Memasukkan",0,[["入れます","いれます","Memasukkan"]]],
[0,"木","—","き","Pohon",0,[["木","き","Pohon"]]],
[0,"森","—","もり","Hutan",0,[["森","もり","Hutan"]]],
[0,"島","—","しま","Pulau",0,[["島","しま","Pulau"]]],
[0,"自然","—","しぜん","Alam",0,[["自然","しぜん","Alam"]]],
[0,"船","—","ふね","Kapal",0,[["船","ふね","Kapal"]]],
[0,"暑い","—","あつい","Panas",0,[["暑い","あつい","Panas"]]],
[0,"帰ります","—","かえります","Pulang",0,[["帰ります","かえります","Pulang"]]],
[0,"予約します","—","よやくします","Memesan",0,[["予約します","よやくします","Memesan"]]],
[0,"運転します","—","うんてんします","Menyetir",0,[["運転します","うんてんします","Menyetir"]]],
[0,"旅行中","—","りょこうちゅう","Sedang wisata",0,[["旅行中","りょこうちゅう","Sedang wisata"]]],
[0,"観光地","—","かんこうち","Tempat wisata",0,[["観光地","かんこうち","Tempat wisata"]]],
[0,"女性","—","じょせい","Wanita",0,[["女性","じょせい","Wanita"]]],
[0,"男性","—","だんせい","Pria",0,[["男性","だんせい","Pria"]]],
[0,"動物","—","どうぶつ","Hewan",0,[["動物","どうぶつ","Hewan"]]],
[0,"空気","—","くうき","Udara",0,[["空気","くうき","Udara"]]],
[0,"料金","—","りょうきん","Biaya / tarif",0,[["料金","りょうきん","Biaya / tarif"]]],
[0,"無料","—","むりょう","Gratis",0,[["無料","むりょう","Gratis"]]],
[0,"明るい","—","あかるい","Terang",0,[["明るい","あかるい","Terang"]]],
[0,"便利","—","べんり","Praktis",0,[["便利","べんり","Praktis"]]],
[0,"一年中","—","いちねんじゅう","Dalam satu tahun",0,[["一年中","いちねんじゅう","Dalam satu tahun"]]],
[0,"受付","—","うけつけ","Penerima tamu",0,[["受付","うけつけ","Penerima tamu"]]],
[0,"広場","—","ひろば","Lapangan",0,[["広場","ひろば","Lapangan"]]],
[0,"問題","—","もんだい","Soal, masalah",0,[["問題","もんだい","Soal, masalah"]]],
[0,"同じ","—","おなじ","Sama",0,[["同じ","おなじ","Sama"]]],
[0,"集まります","—","あつまります","Berkumpul",0,[["集まります","あつまります","Berkumpul"]]],
[0,"始まります","—","はじまります","Mulai",0,[["始まります","はじまります","Mulai"]]],
[0,"終わります","—","おわります","Selesai",0,[["終わります","おわります","Selesai"]]],
[0,"中止します","—","ちゅうしします","Mengurungkan ,membatalkan",0,[["中止します","ちゅうしします","Mengurungkan ,membatalkan"]]],
[0,"教えます","—","おしえます","Memberitahu",0,[["教えます","おしえます","Memberitahu"]]],
[0,"祭り","—","まつり","Perayaan",0,[["祭り","まつり","Perayaan"]]],
[0,"日本祭り","—","にほんまつり","Perayaan jepang",0,[["日本祭り","にほんまつり","Perayaan jepang"]]],
[0,"会場","—","かいじょう","Ruang pertemuan",0,[["会場","かいじょう","Ruang pertemuan"]]],
[0,"入場料","—","にゅうじょうりょう","Tarif masuk",0,[["入場料","にゅうじょうりょう","Tarif masuk"]]],
[0,"参加者","—","さんかしゃ","Peserta",0,[["参加者","さんかしゃ","Peserta"]]],
[0,"急ぎます","—","いそぎます","Buru-buru",0,[["急ぎます","いそぎます","Buru-buru"]]],
[0,"決めます","—","きめます","Menentukan",0,[["決めます","きめます","Menentukan"]]],
[0,"知ります","—","しります","Kenal, tahu",0,[["知ります","しります","Kenal, tahu"]]],
[0,"正月","—","しょうがつ","Tahun baru",0,[["正月","しょうがつ","Tahun baru"]]],
[0,"年末","—","ねんまつ","Akhir tahun",0,[["年末","ねんまつ","Akhir tahun"]]],
[0,"年始","—","ねんし","Awal tahun",0,[["年始","ねんし","Awal tahun"]]],
[0,"親","—","おや","Orang tua",0,[["親","おや","Orang tua"]]],
[0,"忙しい","—","いそがしい","Sibuk",0,[["忙しい","いそがしい","Sibuk"]]],
[0,"特別","—","とくべつ","Istimewa, special",0,[["特別","とくべつ","Istimewa, special"]]],
[0,"帰国","—","きこく","Pulang ke negeri sendiri",0,[["帰国","きこく","Pulang ke negeri sendiri"]]],
[0,"喜びます","—","よろこびます","Merasa senang/gembira",0,[["喜びます","よろこびます","Merasa senang/gembira"]]],
[0,"幸せ","—","しあわせ","Bahagia",0,[["幸せ","しあわせ","Bahagia"]]],
[0,"成長","—","せいちょう","Pertumbuhan, perkembangan",0,[["成長","せいちょう","Pertumbuhan, perkembangan"]]],
[0,"長生き","—","ながいき","Umur panjang, hidup lama",0,[["長生き","ながいき","Umur panjang, hidup lama"]]],
[0,"願い事","—","ねがいこと","Keinginan, kemauan, harapan",0,[["願い事","ねがいこと","Keinginan, kemauan, harapan"]]],
[0,"合格","—","ごうかく","Lulus",0,[["合格","ごうかく","Lulus"]]],
[0,"試験","—","しけん","Ujian",0,[["試験","しけん","Ujian"]]],
[0,"大人","—","おとな","Orang Dewasa",0,[["大人","おとな","Orang Dewasa"]]],
[0,"～式","—","～しき","Upacara ~(upacara kedewasaan)",0,[["～式","～しき","Upacara ~(upacara kedewasaan)"]]],
[0,"～市","—","～し","Kota~(kota saitama)",0,[["～市","～し","Kota~(kota saitama)"]]],
[0,"商品","—","しょうひん","Barang dagangan",0,[["商品","しょうひん","Barang dagangan"]]],
[0,"電気製品","—","でんきせいひん","Peralatan listrik",0,[["電気製品","でんきせいひん","Peralatan listrik"]]],
[0,"電子レンジ","—","でんしレンジ","Oven",0,[["電子レンジ","でんしレンジ","Oven"]]],
[0,"～機","—","～き","Mesin~(mesin penghisap debu)",0,[["～機","～き","Mesin~(mesin penghisap debu)"]]],
[0,"店員","—","てんいん","Penjaga toko",0,[["店員","てんいん","Penjaga toko"]]],
[0,"調子","—","ちょうし","Keadaan, kondisi",0,[["調子","ちょうし","Keadaan, kondisi"]]],
[0,"悪い","—","わるい","Jelek",0,[["悪い","わるい","Jelek"]]],
[0,"動きます","—","うごきます","Bergerak",0,[["動きます","うごきます","Bergerak"]]],
[0,"考えます","—","かんがえます","Berfikir",0,[["考えます","かんがえます","Berfikir"]]],
[0,"音","—","おと","Suara",0,[["音","おと","Suara"]]],
[0,"出ます","—","でます","Keluar",0,[["出ます","でます","Keluar"]]],
[0,"機能","—","きのう","Fungsi",0,[["機能","きのう","Fungsi"]]],
[0,"省エネ","—","しょうエネ","Penghematan energy",0,[["省エネ","しょうエネ","Penghematan energy"]]],
[0,"日本製","—","にほんせい","Produk/buatan jepang",0,[["日本製","にほんせい","Produk/buatan jepang"]]],
[0,"重い","—","おもい","Berat",0,[["重い","おもい","Berat"]]],
[0,"軽い","—","かるい","Ringan",0,[["軽い","かるい","Ringan"]]],
[0,"静か","—","しずか","Tenang",0,[["静か","しずか","Tenang"]]],
[0,"早く","—","はやく","Cepat",0,[["早く","はやく","Cepat"]]],
[0,"方","—","ほう","Arah(arah disini)",0,[["方","ほう","Arah(arah disini)"]]],
[0,"洗います","—","あらいます","Mencuci",0,[["洗います","あらいます","Mencuci"]]],
[0,"満足します","—","まんぞくします","Puas, merasa puas",0,[["満足します","まんぞくします","Puas, merasa puas"]]],
[0,"京都","—","きょうと","Kyoto",0,[["京都","きょうと","Kyoto"]]],
[0,"神社","—","じんじゃ","Kuil sinto",0,[["神社","じんじゃ","Kuil sinto"]]],
[0,"お寺","—","おてら","Kuil",0,[["お寺","おてら","Kuil"]]],
[0,"仏教","—","ぶっきょう","Agama budha",0,[["仏教","ぶっきょう","Agama budha"]]],
[0,"歴史","—","れきし","Sejarah",0,[["歴史","れきし","Sejarah"]]],
[0,"世界","—","せかい","Dunia",0,[["世界","せかい","Dunia"]]],
[0,"中心","—","ちゅうしん","Pusat",0,[["中心","ちゅうしん","Pusat"]]],
[0,"～世紀","—","～せいき","Abad~",0,[["～世紀","～せいき","Abad~"]]],
[0,"～的","—","～てき","Berbau~ / ke~ an",0,[["～的","～てき","Berbau~ / ke~ an"]]],
[0,"日本的","—","にほんてき","Berbau jepang",0,[["日本的","にほんてき","Berbau jepang"]]],
[0,"歴史的","—","れきしてき","Bersejarah",0,[["歴史的","れきしてき","Bersejarah"]]],
[0,"飲食","—","いんしょく","Makan minum",0,[["飲食","いんしょく","Makan minum"]]],
[0,"禁止","—","きんし","Larangan",0,[["禁止","きんし","Larangan"]]],
[0,"説明","—","せつめい","Penjelasan",0,[["説明","せつめい","Penjelasan"]]],
[0,"道具","—","どうぐ","Peralatan",0,[["道具","どうぐ","Peralatan"]]],
[0,"博物館","—","はくぶつかん","Museum",0,[["博物館","はくぶつかん","Museum"]]],
[0,"必要","—","ひつよう","Keperluan, kebutuhan",0,[["必要","ひつよう","Keperluan, kebutuhan"]]],
[0,"～階","—","～かい","Lantai ~ ( lantai 2 )",0,[["～階","～かい","Lantai ~ ( lantai 2 )"]]],
[0,"油","—","あぶら","Minyak , oli",0,[["油","あぶら","Minyak , oli"]]],
[0,"紙","—","かみ","Kertas",0,[["紙","かみ","Kertas"]]],
[0,"温度","—","おんど","Suhu , derajat",0,[["温度","おんど","Suhu , derajat"]]],
[0,"活動","—","かつどう","Kegiatan , aktivitas",0,[["活動","かつどう","Kegiatan , aktivitas"]]],
[0,"会議室","—","かいぎしつ","Ruang rapat",0,[["会議室","かいぎしつ","Ruang rapat"]]],
[0,"寒い","—","さむい","Dingin ( suhu )",0,[["寒い","さむい","Dingin ( suhu )"]]],
[0,"出します","—","だします","Mengeluarkan , mengirim (surat )",0,[["出します","だします","Mengeluarkan , mengirim (surat )"]]],
[0,"～度","—","～ど","~derajat ( 28 derajat )",0,[["～度","～ど","~derajat ( 28 derajat )"]]],
[0,"～点","—","～てん","Nilai ~ ( nilai 100 )",0,[["～点","～てん","Nilai ~ ( nilai 100 )"]]],
[0,"服","—","ふく","Baju , pakaian",0,[["服","ふく","Baju , pakaian"]]],
[0,"自転車","—","じてんしゃ","Sepeda",0,[["自転車","じてんしゃ","Sepeda"]]],
[0,"自動車","—","じどうしゃ","Mobil",0,[["自動車","じどうしゃ","Mobil"]]],
[0,"売ります","—","うります","Menjual",0,[["売ります","うります","Menjual"]]],
[0,"貸します","—","かします","Meminjamkan",0,[["貸します","かします","Meminjamkan"]]],
[0,"返します","—","かえします","Mengembalikan",0,[["返します","かえします","Mengembalikan"]]],
[0,"変わります","—","かわります","Mengganti",0,[["変わります","かわります","Mengganti"]]],
[0,"～用","—","～よう","Urusan , keperluan ~",0,[["～用","～よう","Urusan , keperluan ~"]]],
[0,"子供用","—","こどもよう","Urusan anak",0,[["子供用","こどもよう","Urusan anak"]]],
[0,"人生","—","じんせい","Kehidupan",0,[["人生","じんせい","Kehidupan"]]],
[0,"歌手","—","かしゅ","Penyanyi",0,[["歌手","かしゅ","Penyanyi"]]],
[0,"選手","—","せんしゅ","Atlit, pemain",0,[["選手","せんしゅ","Atlit, pemain"]]],
[0,"画家","—","がか","Pelukis",0,[["画家","がか","Pelukis"]]],
[0,"作家","—","さっか","Pengarang",0,[["作家","さっか","Pengarang"]]],
[0,"入学","—","にゅうがく","Masuk sekolah",0,[["入学","にゅうがく","Masuk sekolah"]]],
[0,"卒業","—","そつぎょう","Lulus",0,[["卒業","そつぎょう","Lulus"]]],
[0,"病気","—","びょうき","Sakit",0,[["病気","びょうき","Sakit"]]],
[0,"若い","—","わかい","Muda",0,[["若い","わかい","Muda"]]],
[0,"生まれます","—","うまれます","Lahir",0,[["生まれます","うまれます","Lahir"]]],
[0,"思い出","—","おもいで","Kenang-kenangan, kenangan",0,[["思い出","おもいで","Kenang-kenangan, kenangan"]]],
[0,"生活","—","せいかつ","Kehidupan",0,[["生活","せいかつ","Kehidupan"]]],
[0,"映画","—","えいが","Film",0,[["映画","えいが","Film"]]],
[0,"夫","—","おっと","Suami ( sendiri )",0,[["夫","おっと","Suami ( sendiri )"]]],
[0,"妻","—","つま","Istri ( sendiri )",0,[["妻","つま","Istri ( sendiri )"]]],
[0,"両親","—","りょうしん","Orang tua",0,[["両親","りょうしん","Orang tua"]]],
[0,"不便","—","ふべん","Tidak praktis",0,[["不便","ふべん","Tidak praktis"]]],
[0,"選びます","—","えらびます","Memilih",0,[["選びます","えらびます","Memilih"]]],
[0,"寝ます","—","ねます","Tidur",0,[["寝ます","ねます","Tidur"]]],
[0,"サッカー場","—","サッカーじょう","Lapangan sepak bola",0,[["サッカー場","サッカーじょう","Lapangan sepak bola"]]],
[0,"試合","—","しあい","Pertandingan",0,[["試合","しあい","Pertandingan"]]],
[0,"強い","—","つよい","Kuat",0,[["強い","つよい","Kuat"]]],
[0,"弱い","—","よわい","Lemah",0,[["弱い","よわい","Lemah"]]],
[0,"勝ちます","—","かちます","Menang",0,[["勝ちます","かちます","Menang"]]],
[0,"負けます","—","まけます","Kalah",0,[["負けます","まけます","Kalah"]]],
[0,"～対～","—","～たい～","~lawan~ ( 2 lawan 1 )",0,[["～対～","～たい～","~lawan~ ( 2 lawan 1 )"]]],
[0,"庭","—","にわ","Halaman",0,[["庭","にわ","Halaman"]]],
[0,"公園","—","こうえん","Taman",0,[["公園","こうえん","Taman"]]],
[0,"病院","—","びょういん","Rumah sakit",0,[["病院","びょういん","Rumah sakit"]]],
[0,"交通","—","こうつう","Lalu lintas",0,[["交通","こうつう","Lalu lintas"]]],
[0,"通勤","—","つうきん","Perjalanan ke kantor",0,[["通勤","つうきん","Perjalanan ke kantor"]]],
[0,"安全","—","あんぜん","Keselamatan",0,[["安全","あんぜん","Keselamatan"]]],
[0,"危ない","—","あぶない","Bahaya",0,[["危ない","あぶない","Bahaya"]]],
[0,"遠い","—","とおい","Jauh",0,[["遠い","とおい","Jauh"]]],
[0,"努めます","—","つとめます","Bekerja",0,[["努めます","つとめます","Bekerja"]]],
[0,"～以上","—","～いじょう","~ lebih ( 2 jam lebih )",0,[["～以上","～いじょう","~ lebih ( 2 jam lebih )"]]],
[0,"～以下","—","～いか","~kurang ( kurang dari 6 man yen )",0,[["～以下","～いか","~kurang ( kurang dari 6 man yen )"]]],
[0,"海外","—","かいがい","Luar negeri",0,[["海外","かいがい","Luar negeri"]]],
[0,"食生活","—","しょくせいかつ","Susunan makanan",0,[["食生活","しょくせいかつ","Susunan makanan"]]],
[0,"健康","—","けんこう","Kesehatan",0,[["健康","けんこう","Kesehatan"]]],
[0,"家庭料理","—","かていりょうり","Masakan rumah tangga",0,[["家庭料理","かていりょうり","Masakan rumah tangga"]]],
[0,"材料","—","ざいりょう","Bahan",0,[["材料","ざいりょう","Bahan"]]],
[0,"量","—","りょう","Jumlah, kuantitas, banyaknya",0,[["量","りょう","Jumlah, kuantitas, banyaknya"]]],
[0,"米","—","こめ","Beras",0,[["米","こめ","Beras"]]],
[0,"～食","—","～しょく","Makan ~",0,[["～食","～しょく","Makan ~"]]],
[0,"朝食","—","ちょうしょく","Makan pagi",0,[["朝食","ちょうしょく","Makan pagi"]]],
[0,"昼食","—","ちゅうしょく","Makan siang",0,[["昼食","ちゅうしょく","Makan siang"]]],
[0,"夕食","—","ゆうしょく","Makan malam",0,[["夕食","ゆうしょく","Makan malam"]]],
[0,"外食","—","がいしょく","Makan di luar",0,[["外食","がいしょく","Makan di luar"]]],
[0,"定食","—","ていしょく","Makanan dengan menu tetap",0,[["定食","ていしょく","Makanan dengan menu tetap"]]],
[0,"住所","—","じゅうしょ","Alamat",0,[["住所","じゅうしょ","Alamat"]]],
[0,"訪問","—","ほうもん","Kunjungan",0,[["訪問","ほうもん","Kunjungan"]]],
[0,"経験","—","けいけん","Pengalaman",0,[["経験","けいけん","Pengalaman"]]],
[0,"親切","—","しんせつ","Ramah",0,[["親切","しんせつ","Ramah"]]],
[0,"座ります","—","すわります","Duduk",0,[["座ります","すわります","Duduk"]]],
[0,"立ちます","—","たちます","Berdiri",0,[["立ちます","たちます","Berdiri"]]],
[0,"～観","—","～かん","Pandangan ~ ( pandangan hidup )",0,[["～観","～かん","Pandangan ~ ( pandangan hidup )"]]],
[0,"約～","—","やく～","Kira2, sekitar ( sekitar 6 tahun )",0,[["約～","やく～","Kira2, sekitar ( sekitar 6 tahun )"]]],
[0,"計画","—","けいかく","Rencana , program",0,[["計画","けいかく","Rencana , program"]]],
[0,"自信","—","じしん","Percaya diri",0,[["自信","じしん","Percaya diri"]]],
[0,"方法","—","ほうほう","Cara",0,[["方法","ほうほう","Cara"]]],
[0,"目的","—","もくてき","Tujuan",0,[["目的","もくてき","Tujuan"]]],
[0,"難しい","—","むずかしい","Sulit",0,[["難しい","むずかしい","Sulit"]]],
[0,"通じます","—","つうじます","Mengalirkan,menguasai,berhubungan",0,[["通じます","つうじます","Mengalirkan,menguasai,berhubungan"]]],
[0,"習います","—","ならいます","Belajar kepada",0,[["習います","ならいます","Belajar kepada"]]],
[0,"学びます","—","まなびます","Belajar",0,[["学びます","まなびます","Belajar"]]],
[0,"～級","—","～きゅう","Kelas ,tingkat ~",0,[["～級","～きゅう","Kelas ,tingkat ~"]]],
[0,"初級","—","しょきゅう","Kelas dasar",0,[["初級","しょきゅう","Kelas dasar"]]],
[0,"中級","—","ちゅうきゅう","Kelas menengah",0,[["中級","ちゅうきゅう","Kelas menengah"]]],
[0,"上級","—","じょうきゅう","Kelas atas",0,[["上級","じょうきゅう","Kelas atas"]]],
[0,"相手","—","あいて","Pasangan, lawan",0,[["相手","あいて","Pasangan, lawan"]]],
[0,"気持ち","—","きもち","Perasaan enak",0,[["気持ち","きもち","Perasaan enak"]]],
[0,"恋人","—","こいびと","Pacar",0,[["恋人","こいびと","Pacar"]]],
[0,"出会い","—","であい","Pertemuan",0,[["出会い","であい","Pertemuan"]]],
[0,"最近","—","さいきん","Akhir-akhir ini",0,[["最近","さいきん","Akhir-akhir ini"]]],
[0,"最高","—","さいこう","Teratas, tertinggi",0,[["最高","さいこう","Teratas, tertinggi"]]],
[0,"出席","—","しゅっせき","Kehadiran",0,[["出席","しゅっせき","Kehadiran"]]],
[0,"招待","—","しょうたい","Undangan",0,[["招待","しょうたい","Undangan"]]],
[0,"～合う","—","～あう","Cocok ~ ( kenal mengenal )",0,[["～合う","～あう","Cocok ~ ( kenal mengenal )"]]],
[0,"社会人","—","しゃかいじん","Anggota masyarakat",0,[["社会人","しゃかいじん","Anggota masyarakat"]]],
[0,"職場","—","しょくば","Tempat kerja",0,[["職場","しょくば","Tempat kerja"]]],
[0,"給料","—","きゅうりょう","Gaji",0,[["給料","きゅうりょう","Gaji"]]],
[0,"人間関係","—","にんげんかんけい","Hubungan antar manusia",0,[["人間関係","にんげんかんけい","Hubungan antar manusia"]]],
[0,"親友","—","しんゆう","Teman karib",0,[["親友","しんゆう","Teman karib"]]],
[0,"恋愛","—","れんあい","Percintaan , asmara",0,[["恋愛","れんあい","Percintaan , asmara"]]],
[0,"相談","—","そうだん","Musyawarah",0,[["相談","そうだん","Musyawarah"]]],
[0,"心","—","こころ","Hati",0,[["心","こころ","Hati"]]],
[0,"心配","—","しんぱい","Khawatir",0,[["心配","しんぱい","Khawatir"]]],
[0,"不安","—","ふあん","Kegelisahan, kekhawatiran",0,[["不安","ふあん","Kegelisahan, kekhawatiran"]]],
[0,"お客様","—","おきゃくさま","Tamu",0,[["お客様","おきゃくさま","Tamu"]]],
[0,"手続き","—","てつづき","Prosedur",0,[["手続き","てつづき","Prosedur"]]],
[0,"飛行機","—","ひこうき","Pesawat terbang",0,[["飛行機","ひこうき","Pesawat terbang"]]],
[0,"変更","—","へんこう","Perubahan",0,[["変更","へんこう","Perubahan"]]],
[0,"予定","—","よてい","Rencana",0,[["予定","よてい","Rencana"]]],
[0,"利用","—","りよう","Penggunaan, pemakaian",0,[["利用","りよう","Penggunaan, pemakaian"]]],
[0,"忘れ物","—","わすれもの","Benda yang tertinggal",0,[["忘れ物","わすれもの","Benda yang tertinggal"]]],
[0,"助けます","—","たすけます","Menolong",0,[["助けます","たすけます","Menolong"]]],
[0,"～航空","—","～こうくう","Penerbangan ~ ( penerbangan JF )",0,[["～航空","～こうくう","Penerbangan ~ ( penerbangan JF )"]]],
[0,"～便","—","～びん","Penerbangan , pos ( pos 115 )",0,[["～便","～びん","Penerbangan , pos ( pos 115 )"]]],
[0,"体力","—","たいりょく","Kekuatan",0,[["体力","たいりょく","Kekuatan"]]],
[0,"協力","—","きょうりょく","Kerjasama",0,[["協力","きょうりょく","Kerjasama"]]],
[0,"担当","—","たんとう","Petugas",0,[["担当","たんとう","Petugas"]]],
[0,"報告","—","ほうこく","Melapor",0,[["報告","ほうこく","Melapor"]]],
[0,"連絡","—","れんらく","Menghubungi",0,[["連絡","れんらく","Menghubungi"]]],
[0,"募集","—","ぼしゅう","Penerimaan, perekrutan",0,[["募集","ぼしゅう","Penerimaan, perekrutan"]]],
[0,"輸出","—","ゆしゅつ","Ekspor",0,[["輸出","ゆしゅつ","Ekspor"]]],
[0,"輸入","—","ゆにゅう","Impor",0,[["輸入","ゆにゅう","Impor"]]],
[0,"会話","—","かいわ","Percakapan",0,[["会話","かいわ","Percakapan"]]],
[0,"形","—","かたち","Bentuk",0,[["形","かたち","Bentuk"]]],
[0,"漢字","—","かんじ","Kanji",0,[["漢字","かんじ","Kanji"]]],
[0,"答え","—","こたえ","Jawaban",0,[["答え","こたえ","Jawaban"]]],
[0,"質問","—","しつもん","Pertanyaan",0,[["質問","しつもん","Pertanyaan"]]],
[0,"正しい","—","ただしい","Benar",0,[["正しい","ただしい","Benar"]]],
[0,"読解","—","どっかい","Bacaan",0,[["読解","どっかい","Bacaan"]]],
[0,"表現","—","ひょうげん","Pengucapan",0,[["表現","ひょうげん","Pengucapan"]]],
[0,"文","—","ぶん","Kalimat",0,[["文","ぶん","Kalimat"]]],
[0,"文型","—","ぶんけい","Pola kalimat",0,[["文型","ぶんけい","Pola kalimat"]]],
[0,"文法","—","ぶんぽう","Tata Bahasa",0,[["文法","ぶんぽう","Tata Bahasa"]]],
[0,"もう一度","—","もういちど","Sekali lagi",0,[["もう一度","もういちど","Sekali lagi"]]],
[0,"例","—","れい","Contoh",0,[["例","れい","Contoh"]]],
[0,"練習","—","れんしゅう","latihan",0,[["練習","れんしゅう","latihan"]]],
[0,"～枚","—","～まい","～lembar",0,[["～枚","～まい","～lembar"]]],
[0,"今週","—","こんしゅう","Minggu ini",0,[["今週","こんしゅう","Minggu ini"]]],
[0,"今度","—","こんど","Lain kali, yang akan datang",0,[["今度","こんど","Lain kali, yang akan datang"]]],
[0,"横","—","よこ","Sebelah",0,[["横","よこ","Sebelah"]]],
[0,"押します","—","おします","Menekan, mendorong",0,[["押します","おします","Menekan, mendorong"]]],
[0,"引きます","—","ひきます","Menarik",0,[["引きます","ひきます","Menarik"]]],
[0,"温泉","—","おんせん","Pemandian air panas",0,[["温泉","おんせん","Pemandian air panas"]]],
[0,"来週","—","らいしゅう","Minggu depan",0,[["来週","らいしゅう","Minggu depan"]]],
[0,"犬","—","いぬ","Anjing",0,[["犬","いぬ","Anjing"]]],
[0,"夕方","—","ゆうがた","Sore",0,[["夕方","ゆうがた","Sore"]]],
[0,"季節","—","きせつ","Musim",0,[["季節","きせつ","Musim"]]],
[0,"昨日","—","きのう","Kemarin",0,[["昨日","きのう","Kemarin"]]],
[0,"明日","—","あした","Besok",0,[["明日","あした","Besok"]]],
[0,"食堂","—","しょくどう","Kantin",0,[["食堂","しょくどう","Kantin"]]],
[0,"銀行","—","ぎんこう","Bank",0,[["銀行","ぎんこう","Bank"]]],
[0,"門","—","もん","Pintu gerbang",0,[["門","もん","Pintu gerbang"]]],
[0,"登ります","—","のぼります","Mendaki",0,[["登ります","のぼります","Mendaki"]]],
[0,"教科書","—","きょうかしょ","Buku panduan",0,[["教科書","きょうかしょ","Buku panduan"]]],
[0,"教室","—","きょうしつ","Ruang kelas",0,[["教室","きょうしつ","Ruang kelas"]]],
[0,"参加します","—","さんかします","Berpartisipasi",0,[["参加します","さんかします","Berpartisipasi"]]],
[0,"用意します","—","よういします","Menyiapkan",0,[["用意します","よういします","Menyiapkan"]]],
[0,"豚肉","—","ぶたにく","Daging babi",0,[["豚肉","ぶたにく","Daging babi"]]],
[0,"皿","—","さら","Piring",0,[["皿","さら","Piring"]]],
[0,"お湯","—","おゆ","Air panas",0,[["お湯","おゆ","Air panas"]]],
[0,"調理方法","—","ちょうりほうほう","Cara memasak",0,[["調理方法","ちょうりほうほう","Cara memasak"]]],
[0,"甘い","—","あまい","Manis",0,[["甘い","あまい","Manis"]]],
[0,"辛い","—","からい","Pedas",0,[["辛い","からい","Pedas"]]],
[0,"数字","—","すうじ","Angka, bilangan",0,[["数字","すうじ","Angka, bilangan"]]],
[0,"机","—","つくえ","Meja",0,[["机","つくえ","Meja"]]],
[0,"都合","—","つごう","Keadaan",0,[["都合","つごう","Keadaan"]]],
[0,"用事","—","ようじ","Keperluan",0,[["用事","ようじ","Keperluan"]]],
[0,"氏名","—","しめい","Nama lengkap",0,[["氏名","しめい","Nama lengkap"]]],
[0,"理由","—","りゆう","Alasan",0,[["理由","りゆう","Alasan"]]],
[0,"別に","—","べつに","Beda-beda",0,[["別に","べつに","Beda-beda"]]],
[0,"連絡先","—","れんらくさき","Alamat yang dapat dihubungi",0,[["連絡先","れんらくさき","Alamat yang dapat dihubungi"]]],
[0,"吸います","—","すいます","Menghisap",0,[["吸います","すいます","Menghisap"]]],
[0,"取ります","—","とります","Mengambil",0,[["取ります","とります","Mengambil"]]],
[0,"伝えます","—","つたえます","Menyampaikan",0,[["伝えます","つたえます","Menyampaikan"]]],
[0,"熱","—","ねつ","Demam",0,[["熱","ねつ","Demam"]]],
[0,"薬","—","くすり","Obat",0,[["薬","くすり","Obat"]]],
[0,"医者","—","いしゃ","Dokter",0,[["医者","いしゃ","Dokter"]]],
[0,"～才","—","～さい","Bakat ～ ／ umur ～",0,[["～才","～さい","Bakat ～ ／ umur ～"]]],
[0,"眠い","—","ねむい","Ngantuk",0,[["眠い","ねむい","Ngantuk"]]],
[0,"記入します","—","きにゅうします","Mengisi di kertas",0,[["記入します","きにゅうします","Mengisi di kertas"]]],
[0,"顔","—","かお","Wajah",0,[["顔","かお","Wajah"]]],
[0,"泣きます","—","なきます","Menangis",0,[["泣きます","なきます","Menangis"]]],
[0,"会計","—","かいけい","Pembayaran",0,[["会計","かいけい","Pembayaran"]]],
[0,"電話番号","—","でんわばんごう","Nomor telepon",0,[["電話番号","でんわばんごう","Nomor telepon"]]],
[0,"牛乳","—","ぎゅうにゅう","Susu sapi",0,[["牛乳","ぎゅうにゅう","Susu sapi"]]],
[0,"禁煙","—","きんえん","Larangan merokok",0,[["禁煙","きんえん","Larangan merokok"]]],
[0,"自由","—","じゆう","Bebas",0,[["自由","じゆう","Bebas"]]],
[0,"切ります","—","きります","Memotong",0,[["切ります","きります","Memotong"]]],
[0,"焼きます","—","やきます","Memanggang",0,[["焼きます","やきます","Memanggang"]]],
[0,"旅館","—","りょかん","Penginapan",0,[["旅館","りょかん","Penginapan"]]],
[0,"遊びます","—","あそびます","Bermain",0,[["遊びます","あそびます","Bermain"]]],
[0,"調べます","—","しらべます","Memeriksa",0,[["調べます","しらべます","Memeriksa"]]],
[0,"事故","—","じこ","Kecelakaan",0,[["事故","じこ","Kecelakaan"]]],
[0,"故障","—","こしょう","Kerusakan",0,[["故障","こしょう","Kerusakan"]]],
[0,"指定席","—","していせき","Tempat duduk yang ditetapkan",0,[["指定席","していせき","Tempat duduk yang ditetapkan"]]],
[0,"光ります","—","ひかります","Bercahaya , bersinar",0,[["光ります","ひかります","Bercahaya , bersinar"]]],
[0,"お知らせ","—","おしらせ","Pengumuman",0,[["お知らせ","おしらせ","Pengumuman"]]],
[0,"水道","—","すいどう","Ledeng",0,[["水道","すいどう","Ledeng"]]],
[0,"工事","—","こうじ","Konstruksi",0,[["工事","こうじ","Konstruksi"]]],
[0,"場合","—","ばあい","Kesempatan",0,[["場合","ばあい","Kesempatan"]]],
[0,"条件","—","じょうけん","Syarat-syarat, kondisi",0,[["条件","じょうけん","Syarat-syarat, kondisi"]]],
[0,"開きます","—","ひらきます","Membuka",0,[["開きます","ひらきます","Membuka"]]],
[0,"生産します","—","せいさんします","Memproduksi",0,[["生産します","せいさんします","Memproduksi"]]],
[0,"体験","—","たいけん","Percobaan",0,[["体験","たいけん","Percobaan"]]],
[0,"国際交流","—","こくさいこうりゅう","Pertukaran budaya internasional",0,[["国際交流","こくさいこうりゅう","Pertukaran budaya internasional"]]],
[0,"申し込みます","—","もうしこみます","Melamar (pekerjaan)",0,[["申し込みます","もうしこみます","Melamar (pekerjaan)"]]],
[0,"昨年","—","さくねん","Tahun lalu",0,[["昨年","さくねん","Tahun lalu"]]],
[0,"毎年","—","まいとし","Setiap tahun",0,[["毎年","まいとし","Setiap tahun"]]],
[0,"袋","—","ふくろ","Kantong plastik",0,[["袋","ふくろ","Kantong plastik"]]],
[0,"店長","—","てんちょう","Manajer toko",0,[["店長","てんちょう","Manajer toko"]]],
[0,"全員","—","ぜんいん","Semuanya",0,[["全員","ぜんいん","Semuanya"]]],
[0,"習慣","—","しゅうかん","Kebiasaan",0,[["習慣","しゅうかん","Kebiasaan"]]],
[0,"普通","—","ふつう","Biasa",0,[["普通","ふつう","Biasa"]]],
[0,"暗い","—","くらい","Gelap",0,[["暗い","くらい","Gelap"]]],
[0,"怒ります","—","おこります","Marah",0,[["怒ります","おこります","Marah"]]],
[0,"入院します","—","にゅういんします","Masuk rumah sakit",0,[["入院します","にゅういんします","Masuk rumah sakit"]]],
[0,"退院します","—","たいいんします","Keluar rumah sakit",0,[["退院します","たいいんします","Keluar rumah sakit"]]],
[0,"急に","—","きゅうに","Tiba-tiba",0,[["急に","きゅうに","Tiba-tiba"]]],
[0,"営業します","—","えいぎょうします","Mengusahakan",0,[["営業します","えいぎょうします","Mengusahakan"]]],
[0,"案内します","—","あんないします","Memandu",0,[["案内します","あんないします","Memandu"]]],
[0,"値段","—","ねだん","Harga",0,[["値段","ねだん","Harga"]]],
[0,"価格","—","かかく","Harga",0,[["価格","かかく","Harga"]]],
[0,"消費税","—","しょうひぜい","Pajak konsumen",0,[["消費税","しょうひぜい","Pajak konsumen"]]],
[0,"税別","—","ぜいべつ","Harga belum termasuk pajak",0,[["税別","ぜいべつ","Harga belum termasuk pajak"]]],
[0,"図書館","—","としょかん","Perpustakaan",0,[["図書館","としょかん","Perpustakaan"]]],
[0,"開きます","—","あきます","Terbuka",0,[["開きます","あきます","Terbuka"]]],
[0,"閉まります","—","しまります","Tertutup",0,[["閉まります","しまります","Tertutup"]]],
[0,"利用します","—","りようします","Menggunakan",0,[["利用します","りようします","Menggunakan"]]],
[0,"窓口","—","まどぐち","Pintu jendela",0,[["窓口","まどぐち","Pintu jendela"]]],
[0,"郵便局","—","ゆうびんきょく","Kantor pos",0,[["郵便局","ゆうびんきょく","Kantor pos"]]],
[0,"近所","—","きんじょ","Tetangga",0,[["近所","きんじょ","Tetangga"]]],
[0,"自動","—","じどう","Otomatis",0,[["自動","じどう","Otomatis"]]],
[0,"危険","—","きけん","Bahaya",0,[["危険","きけん","Bahaya"]]],
[0,"～種類","—","～しゅるい","～macam, jenis",0,[["～種類","～しゅるい","～macam, jenis"]]],
[0,"消します","—","けします","Memadamkan",0,[["消します","けします","Memadamkan"]]],
[0,"捨てます","—","すてます","Membuang",0,[["捨てます","すてます","Membuang"]]],
[0,"分けます","—","わけます","Membagi",0,[["分けます","わけます","Membagi"]]],
[0,"燃えます","—","もえます","Terbakar",0,[["燃えます","もえます","Terbakar"]]],
[0,"設定します","—","せっていします","Mengeset,menyeting",0,[["設定します","せっていします","Mengeset,menyeting"]]],
[0,"地震","—","じしん","Gempa",0,[["地震","じしん","Gempa"]]],
[0,"台風","—","たいふう","Angin topan",0,[["台風","たいふう","Angin topan"]]],
[0,"声","—","こえ","Suara (benda hidup)",0,[["声","こえ","Suara (benda hidup)"]]],
[0,"大切な","—","たいせつな","Penting",0,[["大切な","たいせつな","Penting"]]],
[0,"進みます","—","すすみます","Rekomendasi",0,[["進みます","すすみます","Rekomendasi"]]],
[0,"授業","—","じゅぎょう","Pelajaran",0,[["授業","じゅぎょう","Pelajaran"]]],
[0,"大変な","—","たいへんな","Berat (perasaan)",0,[["大変な","たいへんな","Berat (perasaan)"]]],
[0,"困ります","—","こまります","Susah",0,[["困ります","こまります","Susah"]]],
[0,"違います","—","ちがいます","Salah , berbeda",0,[["違います","ちがいます","Salah , berbeda"]]],
[0,"慣れます","—","なれます","terbiasa",0,[["慣れます","なれます","terbiasa"]]],
[0,"増えます","—","ふえます","Bertambah",0,[["増えます","ふえます","Bertambah"]]],
[0,"笑います","—","わらいます","Tertawa",0,[["笑います","わらいます","Tertawa"]]],
[0,"苦労します","—","くろうします","Bersakit-sakit ( dalam usaha)",0,[["苦労します","くろうします","Bersakit-sakit ( dalam usaha)"]]],
[0,"希望","—","きぼう","Harapan, keinginan",0,[["希望","きぼう","Harapan, keinginan"]]],
[0,"特に","—","とくに","Terutama",0,[["特に","とくに","Terutama"]]],
[0,"建てます","—","たてます","Mendirikan",0,[["建てます","たてます","Mendirikan"]]],
[0,"続けます","—","つづけます","Melanjutkan",0,[["続けます","つづけます","Melanjutkan"]]],
[0,"役に立ちます","—","やくにたちます","Bermanfaat",0,[["役に立ちます","やくにたちます","Bermanfaat"]]]
];
KJK.push(...KJK_A2);
     /* [lv, kanji, "on1|on2", "kun1|kun2", arti, goresan, [[kata,bacaan,arti],...]] */

/* ---------- helper kecil ---------- */
function patchNS(){return (typeof LS_NS!=='undefined'&&LS_NS)?LS_NS+'_':'';}
function kvGet(){try{return JSON.parse(localStorage.getItem('bk_'+patchNS()+'verbhaf')||'{}');}catch(e){return{};}}
function kvSet(h){try{localStorage.setItem('bk_'+patchNS()+'verbhaf',JSON.stringify(h));}catch(e){}}
function kjGet(){try{return JSON.parse(localStorage.getItem('bk_'+patchNS()+'kanjihaf')||'{}');}catch(e){return{};}}
function kjSet(h){try{localStorage.setItem('bk_'+patchNS()+'kanjihaf',JSON.stringify(h));}catch(e){}}
function navFocus(){try{const a=document.querySelector('.ntab.active');if(a)a.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});}catch(e){}}

/* =================== DAFTAR VERBA (dari PDF kata kerja golongan 1 2 3) =================== */
let DL={q:'',g:0};
function dList(b){
  const q=(DL.q||'').toLowerCase();
  const H=kvGet();
  const cnt={1:0,2:0,3:0};KVRB.forEach(v=>cnt[v[0]]++);
  const filt=v=>!q||v[5].toLowerCase().includes(q)||v[6].toLowerCase().includes(q)||v[4].toLowerCase().includes(q)||v[3].toLowerCase().includes(q)||(v[2]||'').toLowerCase().includes(q);
  const GNAME={1:'Golongan 1 — ごだん (Godan)',2:'Golongan 2 — いちだん (Ichidan)',3:'Golongan 3 — ふきそく (Fukisoku)'};
  const chips=[0,1,2,3].map(g=>`<button class="chip ${DL.g===g?'active':''}" data-g="${g}">${g?('G'+g):'Semua'} · ${g?cnt[g]:KVRB.length}</button>`).join('');
  function rowHtml(v){
    const key=v[0]+'_'+v[1];
    return `<div class="md-row ${H[key]?'on':''}" data-key="${key}">
      <span class="md-num">${v[1]}</span>
      <span class="md-jp">${esc(v[5])}<small style="color:var(--ink2);font-weight:500"> ${esc(v[4]||'')}</small> <span class="spk" data-say="${esc(v[4]||v[5])}" title="Dengar">${ic('vol')}</span></span>
      <span class="md-id">${esc(v[6])}<br><b class="mkj" style="font-size:13.5px">${esc(v[2])}</b>${v[3]?` <span style="font-size:11px">(${esc(v[3])})</span>`:''}</span>
      ${DVERBS.find(x=>x.k===v[4])?`<button class="kv-mesin" data-k="${esc(v[4])}" title="Buka di Mesin Konjugasi">▸</button>`:''}
      <span class="md-chk">${H[key]?ic('check'):''}</span></div>`;
  }
  function secHtml(g){
    const list=KVRB.filter(v=>v[0]===g&&filt(v));
    const closed=DL.g===0&&g!==1&&!q;
    return `<div class="md-pat"><h4 class="kv-sec" data-g="${g}">${GNAME[g]} <span class="tag">${list.length} kata</span> <span class="kv-tog">${closed?'tampilkan ▾':'tutup ▴'}</span></h4>
      <div class="kv-body" ${closed?'hidden':''}>${list.map(rowHtml).join('')||'<p class="md-id" style="padding:8px 2px">Tidak ada yang cocok.</p>'}</div></div>`;
  }
  b.innerHTML=`<div class="md-panel" style="padding:12px 14px">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
        <input class="md-inp" id="kv-q" placeholder="Cari kata kerja / arti… (mis. のむ / minum)" value="${esc(DL.q||'')}" autocomplete="off">
        <span class="md-cnt">${KVRB.filter(filt).length} kata</span></div>
      <div class="chips">${chips}</div></div>
    <div class="group-desc"><b>Cara pakai:</b> pilih golongan biar fokus, ketuk baris buat tandain yang udah hafal (tersimpan otomatis), ketuk 🔊 buat denger cara bacanya. Tombol ▸ buka kata yang sama di tab <b>Mesin Konjugasi</b> — semua bentuknya langsung tersusun otomatis.</div>
    ${(DL.g?secHtml(DL.g):secHtml(1)+secHtml(2)+secHtml(3))}
    <div class="pnote"><b>CATATAN</b> Isi PDF “kata kerja golongan 1 2 3” masuk lengkap (292 kata unik; entri dobel dihapus). Beberapa kata yang di PDF kebalik golongannya udah dibenerin: 冷やす・増やす・減らす・逃げ出す・取り消す sebenarnya Golongan 1; 調整する・複製する Golongan 3; 知らせる・比べる・増える Golongan 2. 降る (hujan turun) dan 降りる (turun dari kendaraan) dipisah jadi dua kata yang benar.</div>`;
  const inp=b.querySelector('#kv-q');
  inp.oninput=()=>{DL.q=inp.value;const pos=inp.selectionStart;dList(b);const n=b.querySelector('#kv-q');n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}};
  b.querySelectorAll('.chip[data-g]').forEach(c=>c.onclick=()=>{DL.g=+c.dataset.g;renderView();});
  b.querySelectorAll('.kv-sec').forEach(h=>h.onclick=()=>{const body=h.parentElement.querySelector('.kv-body'),o=body.hidden;body.hidden=!o;h.querySelector('.kv-tog').textContent=o?'tutup ▴':'tampilkan ▾';});
  b.querySelectorAll('.kv-mesin').forEach(btn=>btn.onclick=e=>{e.stopPropagation();const i=DVERBS.findIndex(x=>x.k===btn.dataset.k);if(i>=0){DS.vi=i;DS.tab='mesin';renderView();}});
  b.querySelectorAll('.md-row').forEach(r=>r.onclick=e=>{
    if(e.target.closest('.spk')||e.target.closest('.kv-mesin'))return;
    const key=r.dataset.key,h=kvGet();
    if(h[key])delete h[key];else h[key]=1;kvSet(h);
    r.classList.toggle('on');r.querySelector('.md-chk').innerHTML=r.classList.contains('on')?ic('check'):'';
  });
}

/* =================== VIEW: KANJI (N5–N1, data KANJIDIC2) =================== */
let KJ={lv:5,q:'',sel:-1,tab:'belajar'};
function kjCnt(lv,H){let n=0;KJK.forEach((e,i)=>{if(e[0]===lv&&H[i])n++;});return n;}
/* kumpulan kanji sesuai filter level (KJ.lv; 0 = daftar JFT A2 dari PDF Irodori) */
function kjPool(){return KJK.map((e,i)=>({e,i})).filter(r=>r.e[0]===KJ.lv);}
/* label level: 0 tampil sebagai "JFT A2", sisanya N5..N1 */
function kjLvName(lv){return lv===0?'JFT A2':'N'+lv;}
function renderKanji(w){
  w.innerHTML=vhead('かんじ','Kanji','かんじ ・ kanji','Koleksi '+KJK.length+' kanji & kata penting: N5 sampai N1 (KANJIDIC2) + daftar JFT A2 / tambahan Irodori (dari PDF) di chip "JFT A2". Ada panduan CARA BELAJAR kanji: metode radikal & cerita mnemonic ala WaniKani, aturan praktis ON/KUN, ritme SRS, dan riset di baliknya.')+
    `<div class="subtabs" id="kj-sub">
      <button data-s="belajar" class="${KJ.tab==='belajar'?'active':''}">Belajar</button>
      <button data-s="cara" class="${KJ.tab==='cara'?'active':''}">Cara Belajar</button>
      <button data-s="kuis" class="${KJ.tab==='kuis'?'active':''}">Kuis</button>
    </div><div id="kj-body"></div>`;
  w.querySelector('#kj-sub').onclick=e=>{const btn=e.target.closest('button');if(!btn)return;KJ.tab=btn.dataset.s;renderView();};
  kjBody(w.querySelector('#kj-body'));
}
function kjBody(b){
  if(KJ.tab==='cara')return kjGuide(b);
  if(KJ.tab==='kuis')return kjKuis(b);
  const H=kjGet(),q=(KJ.q||'').toLowerCase();
  const rows=kjPool().filter(r=>!q||r.e[1].includes(KJ.q)||(r.e[2]+' '+r.e[3]).toLowerCase().includes(q)||r.e[4].toLowerCase().includes(q));
  const chips=[[5,'N5'],[4,'N4'],[3,'N3'],[2,'N2'],[1,'N1'],[0,'JFT A2']].map(l=>{
    const h=kjCnt(l[0],H);
    return `<button class="chip ${KJ.lv===l[0]?'active':''}" data-lv="${l[0]}">${l[1]} · ${KJK.filter(e=>e[0]===l[0]).length}${h?` <span style="color:var(--blue)">✔${h}</span>`:''}</button>`;
  }).join('');
  b.innerHTML=`<div class="md-panel" style="padding:12px 14px">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
        <input class="md-inp" id="kj-q" placeholder="Cari kanji / arti / bacaan…" value="${esc(KJ.q||'')}" autocomplete="off">
        <span class="md-cnt">${rows.length} / ${kjPool().length} kanji</span></div>
      <div class="chips">${chips}</div></div>
    <div id="kj-det"></div>
    <div class="kj-grid" id="kj-grid">${rows.map(r=>kjCard(r,H)).join('')||'<p class="muted" style="padding:10px 4px">Tidak ketemu — coba kata lain.</p>'}</div>
    <div class="group-desc" style="margin-top:14px"><b>Tips:</b> mulai dari N5 dulu — tiap hari 5–10 kanji aja. Bacaan ON (onyomi) ditulis katakana, biasanya muncul di kata gabungan; bacaan KUN (kunyomi) hiragana, dipakai saat kanji berdiri sendiri. Tanda titik (やす.い) artinya ada okurigana yang nempel setelahnya. Metode lengkapnya ada di subtab <b>Cara Belajar</b> di atas.</div>
    <p class="muted" style="margin-top:10px">Data bacaan & jumlah goresan: KANJIDIC2 (EDRDG), CC BY-SA 4.0 — arti & contoh kata dalam Bahasa Indonesia. Daftar N5/N4 lengkap; N3–N1 pilihan kanji yang paling sering dipakai. Daftar "JFT A2": dari PDF Kanji JFT A2 + Tambahan Irodori (609 entri unik — entri dobel dihapus, typo kecil dibenerin).</p>`;
  const inp=b.querySelector('#kj-q');
  inp.oninput=()=>{KJ.q=inp.value;const pos=inp.selectionStart;kjBody(b);const n=b.querySelector('#kj-q');n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}};
  b.querySelectorAll('.chip[data-lv]').forEach(c=>c.onclick=()=>{KJ.lv=+c.dataset.lv;KJ.sel=-1;renderView();});
  b.querySelectorAll('.kj-card').forEach(c=>c.onclick=()=>{KJ.sel=+c.dataset.i;kjDetail();});
  kjDetail();
}
/* Mnemonic cerita per kanji N5 — metode radikal→kanji (Tofugu/WaniKani), teks Indonesia */
const KJMNEM={
"安":"Atap miring di atas wanita (女) yang duduk tenang — di bawah atap = AMAN & tenang. Harga pun bisa tenang: yasui = murah, hati pembeli tenang.",
"一":"Satu garis mendatar. Kanji paling mudah sedunia: SATU (ichi).",
"飲":"Titik air (氵) + 欠 (kurang): mulut yang kekurangan air → MINUM (nomu). Di 飲み物 (nomimono) = minuman.",
"右":"Tangan terbuka di atas mulut (口) — tangan KANAN yang biasa mengangkat makanan ke mulut (migi).",
"雨":"Jendela dengan tetesan hujan di dalamnya (empat titik) → HUJAN (ame).",
"駅":"Kuda (馬) di kiri: dulu orang bepergian berganti kuda di pos perhentian — pos itu berevolusi jadi STASIUN kereta sekarang (eki).",
"円":"Koin yen yang rapi dan bundar → YEN / BULAT (en/maru).",
"下":"Garis horizontal dengan penunjuk menekan ke bawah → BAWAH / TURUN (shita).",
"何":"Orang (亻) berdiri di samping 可 (bisa): 『apa ya yang bisa dilakukan orang itu?』 → APA (nani/nan).",
"火":"Gambar api dengan lidah api yang menyembur di tengah → API (hi). Selasa = 火曜日.",
"花":"Rumput (艹) di atas 化 (perubahan): bunga adalah 『perubahan』 terindah pada tanaman → BUNGA (hana).",
"会":"Orang (人) berkumpul di bawah atap dan saling sapa → BERTEMU / RAPAT (au/kai). 会社 (kaisha) = perusahaan, tempat orang bertemu kerja.",
"外":"Malam (夕) di kiri + tanda ramalan (卜): 『keluar rumah malam hari untuk meramal』 → LUAR (soto). 外国人 = orang asing (orang dari luar).",
"学":"Anak (子) di bawah, di atasnya ada tangan yang aktif menggambar angka: anak belajar dengan tangan → BELAJAR (manabu). 学生 = pelajar.",
"間":"Pintu (門) dengan matahari (日) menyelinap di celahnya: jeda waktu di antara dua kejadian → ANTARA / WAKTU (aida/kan). 時間 = waktu.",
"気":"Uap yang naik dan meliuk-liuk — tak terlihat tapi selalu ada → UDARA / SEMANGAT (ki). 元気 (genki) = sehat & bersemangat.",
"休":"Orang (亻) bersandar santai ke pohon (木) — mnemonic paling ikonik: ISTIRAHAT (yasumu).",
"魚":"Gambar ikan utuh: kepala di atas, sisik (田) di tengah, ekor menyapu di bawah → IKAN (sakana).",
"金":"Atap dengan dua gundukan emas di bawahnya — harta yang tersimpan → EMAS / UANG (kane). Jumat = 金曜日, 『hari emas』!",
"九":"Sepuluh (十) yang ekornya melengkung kena kait → SEMBILAN (kyuu/ku).",
"空":"Lubang/gua (穴) + kerja (工): langit adalah ruang kosong raksasa di atas kepala → LANGIT / KOSONG (sora). 空港 (kuukou) = bandara, 『pelabuhan langit』.",
"月":"Bulan sabit yang perlahan jadi bentuk sekarang → BULAN (tsuki); juga dipakai untuk bulan kalender: 毎月 = tiap bulan.",
"見":"Mata (目) di atas kaki: orang menoleh ke arah sesuatu → LIHAT (miru).",
"言":"Garis-garis bunyi keluar dari mulut (口) → KATA / BICARA (iu).",
"古":"Salib kuno (十) di atas mulut (口): cerita lama diwariskan mulut ke mulut → LAMA / KUNO (furui).",
"五":"Angka LIMA; bentuknya seperti sandi rahasia — bayangkan lima jari yang disilangkan dua-dua.",
"午":"Dari zodiak: kuda = tengah hari → SIANG (go). 午後 (gogo) = setelah siang = sore.",
"後":"Orang berjalan di jalan berliku (彳) tapi terhalang di ujung — tertinggal di belakang → SESUDAH / BELAKANG (ato).",
"語":"Kata (言) + lima (五) + mulut (口): lima mulut saling menyampaikan kata → BAHASA (go). 日本語 = bahasa Jepang.",
"口":"Gambar mulut terbuka → MULUT (kuchi); juga jadi penghitung untuk cangkir & mulut orang.",
"校":"Pohon (木) + bertukar (交): tempat bertukar ilmu — seperti tradisi mengaji di bawah pohon → SEKOLAH (kou). 学校 = sekolah.",
"行":"Persimpangan jalan raya dilihat dari atas → JALAN / PERGI (iku). 行きます = pergi.",
"高":"Menara bertingkat: atap di puncak, ruang di tengah, pintu di bawah → TINGGI (takai).",
"国":"Wilayah dibatasi kotak (囗) dengan permata (玉) di dalam: harta kerajaan dalam batas wilayah → NEGARA (kuni).",
"今":"Atap dengan garis 『detik ini』 di bawahnya → SEKARANG (ima).",
"左":"Tangan (ナ) yang pegang alat kerja (工) — masa lalu tukang memegang palu dengan tangan KIRI (hidari).",
"三":"Tiga garis mendatar bertumpuk → TIGA (san).",
"山":"Tiga puncak gunung tampak dari kejauhan → GUNUNG (yama).",
"四":"Kotak dengan dua kaki dan mulut kecil di dalam: angka EMPAT (yon/shi).",
"子":"Bayi dengan kepala besar dan lengan terangkat → ANAK (ko).",
"時":"Matahari (日) + kuil (寺): dulu waktu diukur dari posisi matahari di kuil → WAKTU / JAM (toki).",
"耳":"Gambar telinga lengkap dengan kuping luarnya → TELINGA (mimi).",
"七":"Garis menyilang dengan kait di ujung → TUJUH (nana/shichi).",
"社":"Altar (礻) di atas tanah (土): altar kampung tempat ibadah → lalu juga KANTOR (会社 = perusahaan).",
"車":"Kereta perang dilihat dari atas: roda kiri-kanan, bodi dan as di tengah → KENDARAAN / KERETA (kuruma).",
"手":"Gambar tangan: pergelangan di kiri, telapak dan jarinya menyapu → TANGAN (te).",
"週":"Jalan (辶) + putaran penuh (周): satu putaran lengkap hari-hari = SATU MINGGU (shuu).",
"十":"Silang sempurna dua arah → SEPULUH (juu). Bentuknya sederhana tapi super sering jadi komponen kanji lain.",
"出":"Dua gua bertumpuk, kaki turun keluar dari situ → KELUAR / MENYERAHKAN (deru/dasu).",
"書":"Kuas berdiri di atas kertas (日) yang berisi garis-garis tulisan → MENULIS (kaku).",
"女":"Gambar wanita berlutut dengan tangan terlipat rapi → WANITA (onna).",
"小":"Satu garis besar terbelah jadi tiga bagian kecil → KECIL (chiisai).",
"少":"Kecil (小) dengan satu goresan miring: porsinya berkurang → SEDIKIT (sukunai).",
"上":"Garis dasar dengan penunjuk yang mengarah naik → ATAS / NAIK (ue).",
"食":"Topi makan di atas + kotak makanan tertutup rapat di bawah → MAKAN (taberu).",
"新":"Berdiri (立) + pohon (木) + kapak (斤): menebang pohon segar untuk bahan bangunan BARU (atarashii).",
"人":"Dua kaki yang sedang melangkah → ORANG (hito). 日本人 = orang Jepang.",
"水":"Aliran air utama di tengah dengan percikan ke kiri-kanan → AIR (mizu).",
"生":"Tunas yang baru tumbuh keluar dari tanah → HIDUP / LAHIR (umareru). 学生 (gakusei) = pelajar, 『anak yang tumbuh belajar』.",
"西":"Sarang burung di cabang menghadap arah matahari terbenam → BARAT (nishi).",
"先":"Kaki yang berjalan lebih dulu di atas tanah → SEBELUM / DEPAN (mae).",
"千":"Garis datar dengan lekukan di atas: angka seribu zaman kuno → RIBU (sen).",
"川":"Tiga garis aliran yang mengalir searah → SUNGAI (kawa).",
"前":"Pisau (刂) di kanan memotong jalan untuk membuka jalan ke depan → DEPAN / SEBELUM (mae).",
"足":"Mulut (口) di atas + kaki di bawah: kaki mengejar mulut — jalan cepat → KAKI / CUKUP (tariru).",
"多":"Dua malam (夕) bertumpuk: menunggu sangat lama = banyak sekali → BANYAK (ooi).",
"大":"Orang berdiri dengan tangan terbuka lebar → BESAR (ookii).",
"男":"Ladang (田) + kekuatan (力): tenaga untuk garapan ladang → LAKI-LAKI (otoko).",
"中":"Garis menembus tepat di tengah kotak → TENGAH / DALAM (naka).",
"長":"Orang berambut panjang berdiri di tanah → PANJANG / KEPALA (nagai). 社長 = direktur, 『kepala perusahaan』.",
"天":"Besar (大) dengan garis langit di atas kepala → LANGIT (ten). 天気 (tenki) = cuaca, 『wajah langit』.",
"店":"Bangunan terbuka (广) tempat dagangan dipajang dan diumumkan → TOKO (mise).",
"電":"Hujan (雨) turun di ladang (田), seseorang berdiri dengan payung (乚) — cerita Tofugu: Benjamin Franklin menangkap LISTRIK (den) dari petir! 電車 = kereta listrik.",
"土":"Tanah dengan satu tunas kecil yang muncul di atasnya → TANAH (tsuchi).",
"東":"Matahari (日) terbit di balik pohon (木) → TIMUR (higashi).",
"道":"Jalan (辶) untuk kepala (首) yang berpikir jalan hidupnya → JALAN / CARA / MORAL (michi).",
"読":"Kata (言) + menjual (売): 『memperdagangkan kata』 di kepala → MEMBACA (yomu).",
"南":"Pohon dengan hiasan yang selalu dihadapkan ke arah matahari tinggi → SELATAN (minami).",
"二":"Dua garis mendatar → DUA (ni).",
"日":"Matahari bulat dengan titik pusat → HARI / MATAHARI (hi/nichi).",
"入":"Dua garis yang menyatu masuk ke dalam → MASUK (hairu); memasukkan = 入れる.",
"年":"Tangkai padi yang dipanen sekali setahun: satu panen = SATU TAHUN (toshi/nen).",
"買":"Jaring penangkap di atas + kerang/mutiara (貝) di bawah: dulu bayar pakai uang kerang → MEMBELI (kau).",
"白":"Matahari (日) dengan titik cahaya: putih yang bersinar → PUTIH (shiroi).",
"八":"Dua garis terpisah ke arah luar: pemisah dua bagian → DELAPAN (hachi).",
"半":"Delapan (八) terbelah tepat di garis tengah → SETENGAH (han).",
"百":"Satu (一) di atas putih (白): 『satu penuh putih bersih』 → SERATUS (hyaku).",
"父":"Dua tangan besar menyilang sambil pegang cangkul: ayah yang bekerja keras → AYAH (chichi).",
"分":"Delapan (八) + pisau (刀) di bawah: membagi dua dengan pisau → MEMBAGI / MENIT (fun).",
"聞":"Pintu (門) + telinga (耳): telinga menempel di pintu, menangkap suara dari dalam → MENDENGAR (kiku).",
"母":"Wanita (女) dengan dua titik di badannya: ibu yang menyusui → IBU (haha).",
"北":"Dua orang berpunggung saling membelakangi (salah paham lalu ngambek) → UTARA (kita).",
"本":"Pohon (木) dengan garis akar di bawahnya: asal-muasal sesuatu → BUKU / ASAL (hon/moto).",
"毎":"Ibu (母) berdiri di atas garis tanah: setiap hari ibu selalu ada untukmu → SETIAP (mai). 毎日 = setiap hari.",
"万":"Sepuluh (十) yang diberi kait besar: angka raksasa 10.000 → SEPULUH RIBU (man).",
"名":"Malam (夕) + mulut (口): gelap-gelapan sebut nama supaya tidak salah orang → NAMA (na).",
"木":"Pohon dengan cabang di atas dan akar di bawah → POHON / KAYU (ki).",
"目":"Mata dengan pupil di tengah → MATA (me).",
"友":"Dua tangan (ナ dan 又) saling bergenggam kuat → TEMAN (tomodachi).",
"来":"Pohon dengan buah yang jatuh: datangnya panen → DATANG (kuru).",
"立":"Orang berdiri tegak di atas tanah → BERDIRI (tatsu).",
"六":"Atap dengan dua kaki di bawahnya: angka ENAM (roku).",
"話":"Kata (言) + lidah (舌): banyak kata mengalir dari lidah → BICARA / CERITA (hanasu)."
};
function kjMnem(e){const m=KJMNEM[e[1]];return m?`<div class="kj-mnem"><b>CARA INGAT — CERITA PENDEK</b><br>${esc(m)}</div>`:'';}
function kjKeyRead(e){
  const kun=((e[3]||'').split('|')[0]||'').replace(/^[-]/,'');
  const on=((e[2]||'').split('|')[0]||'').replace(/^[-]/,'');
  const k=(kun||on).replace(/[.\-]/g,'');
  if(!k)return'';
  return `<div class="key-read">BACAAN KUNCI: <span style="font-weight:800">${esc(k)}</span><small>dipakai di ±80-90% kata dari kanji ini — sisanya nempel sendiri saat kamu belajar kosakata</small></div>`;
}
function kjGuide(b){
  b.innerHTML=`
  <div class="dl-block">
    <h5><span class="dl-num">1</span> Kanji itu apa sih, kenapa harus ada? <span class="vj">かんじって なに</span></h5>
    <p class="dl-p">Bahasa Jepang memakai tiga tulisan sekaligus: hiragana (ことば), katakana (コトバ), dan kanji (言葉). Hiragana-katakana menulis BUNYI, kanji menulis MAKNA. Kenapa perlu? Karena tulisan Jepang <b>tidak pakai spasi antar kata</b> — kanji-lah yang menandai di mana satu kata selesai dan kata berikutnya mulai. 見ました = langsung kebaca 『(saya) lihat-sudah』 tanpa mikir.</p>
    <p class="dl-p">Total kanji resmi sehari-hari (jouyou) ada 2.136 — kedengarannya menakutkan. Tapi untuk <b>ujian N5 kamu butuh ±100</b> (sudah lengkap di tab Belajar, level N5) dan <b>N4 tambah ±180</b>. Tiga ratus itu fondasinya; setelah itu sisanya datang sendiri lewat kosakata. Kamu tidak sedang menaiki gunung 2.136 — hanya ratusan yang fondasi.</p>
    <p class="dl-p">Dan satu berita baik: kebanyakan kanji dasar itu aslinya <b>gambar</b>. 山 gunung, 川 sungai, 人 orang, 木 pohon — kamu sudah bisa membaca dua puluh kanji hanya dengan melihat gambarnya. Selebihnya gambar-gambar kecil yang dikomposisi ulang.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">2</span> Dua bacaan: ON vs KUN — aturan praktisnya <span class="vj">おんよみ と くんよみ</span></h5>
    <p class="dl-p">Setiap kanji biasanya punya dua jenis bacaan: <b>ON</b> (onyomi — dibawa dari bahasa China, ditulis katakana di data ini) dan <b>KUN</b> (kunyomi — bacaan Jepang asli, ditulis hiragana). Menghafal keduanya untuk semua kanji itu melelahkan — dan sebenarnya tidak perlu. Pakai aturan praktis ini:</p>
    <div class="mtw" style="margin:10px 0"><table class="rad-tab">
      <tr><th>Kondisinya</th><th>Bacaan</th><th>Contoh</th></tr>
      <tr><td>Kanji berdiri sendiri, atau diikuti hiragana (okurigana)</td><td><b>KUN</b></td><td><span class="rad-k">食べる</span> たべる · <span class="rad-k">新しい</span> あたらしい · <span class="rad-k">人</span> ひと</td></tr>
      <tr><td>Kanji digabung dengan kanji lain (kata gabungan)</td><td><b>ON</b></td><td><span class="rad-k">東京</span> とうきょう · <span class="rad-k">先生</span> せんせい · <span class="rad-k">日本人</span> にほんじん</td></tr>
    </table></div>
    <p class="dl-p">Ada pengecualian — kanji seperti 一 atau 肉 sering dibaca ON meski berdiri sendiri — tapi aturan praktis di atas mencakup mayoritas kasus N5-N4. Yang paling penting: <b>satu kanji punya SATU bacaan kunci yang dipakai di 80-90% kata dari kanji itu</b> (begitu kata Tofugu). Kuasai yang satu dulu; sisanya nempel sendiri saat kamu makin banyak belajar kosakata.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">3</span> Metode radikal: potong kanji seperti lego <span class="vj">ぶしゅの ほうほう</span></h5>
    <p class="dl-p">Metode yang dipublikasikan WaniKani/Tofugu dan digunakan jutaan learner dunia: jangan lihat kanji sebagai 13 goresan, lihat sebagai <b>3-4 potongan lego</b> bernama radikal. Alasannya ilmiah sederhana: memori jangka pendek hanya kuat menampung 6-8 hal — 13 goresan melebihi kapasitas, 3 potongan aman. Menurut Tofugu, cara ini memangkas beban hafalan sampai 80%.</p>
    <div class="mtw" style="margin:10px 0"><table class="rad-tab">
      <tr><th>Kanji</th><th>potong jadi…</th><th>cerita singkat</th></tr>
      <tr><td><span class="rad-k">町</span> kota</td><td>田 (ladang) + 丁 (jalan kecil)</td><td>Ladangnya sebesar apa sampai perlu jalan kecil di pinggirnya? Pasti sebuah KOTA!</td></tr>
      <tr><td><span class="rad-k">電</span> listrik</td><td>雨 (hujan) + 田 (ladang) + 乚 (payung)</td><td>Benjamin Franklin berdiri di ladang saat hujan, memegang payung — LISTRIK menangkap dia!</td></tr>
      <tr><td><span class="rad-k">聞</span> dengar</td><td>門 (pintu) + 耳 (telinga)</td><td>Telinga menempel di pintu — MENGDENGAR suara dari dalam.</td></tr>
    </table></div>
    <p class="dl-p">Ini daftar radikal yang paling sering kamu temui di level N5 — hafalkan namanya sekali, lalu setiap kanji baru terasa seperti mengetahui ramen-nya dari bahannya:</p>
    <div class="mtw" style="margin:10px 0"><table class="rad-tab">
      <tr><th>Radikal</th><th>Artinya</th><th>Ketemu di (N5)</th></tr>
      <tr><td class="rad-k">氵</td><td>tiga tetes air</td><td><span class="rad-k">飲</span> minum</td></tr>
      <tr><td class="rad-k">亻</td><td>orang berdiri</td><td><span class="rad-k">何</span> apa</td></tr>
      <tr><td class="rad-k">口</td><td>mulut</td><td><span class="rad-k">語</span> bahasa · <span class="rad-k">名</span> nama · <span class="rad-k">話</span> bicara</td></tr>
      <tr><td class="rad-k">日</td><td>matahari</td><td><span class="rad-k">時</span> waktu · <span class="rad-k">東</span> timur · <span class="rad-k">電</span> listrik</td></tr>
      <tr><td class="rad-k">言</td><td>kata-kata</td><td><span class="rad-k">読</span> baca · <span class="rad-k">話</span> bicara · <span class="rad-k">語</span> bahasa</td></tr>
      <tr><td class="rad-k">耳</td><td>telinga</td><td><span class="rad-k">聞</span> dengar</td></tr>
      <tr><td class="rad-k">門</td><td>gerbang/pintu besar</td><td><span class="rad-k">聞</span> dengar</td></tr>
      <tr><td class="rad-k">田</td><td>ladang padi</td><td><span class="rad-k">男</span> laki-laki · <span class="rad-k">電</span> listrik</td></tr>
      <tr><td class="rad-k">木</td><td>pohon</td><td><span class="rad-k">新</span> baru · <span class="rad-k">本</span> buku (pohon + akar)</td></tr>
      <tr><td class="rad-k">女</td><td>wanita</td><td><span class="rad-k">安</span> aman · <span class="rad-k">母</span> ibu</td></tr>
      <tr><td class="rad-k">子</td><td>anak</td><td><span class="rad-k">学</span> belajar (anak di bawah)</td></tr>
      <tr><td class="rad-k">力</td><td>tenaga/otot</td><td><span class="rad-k">男</span> laki-laki</td></tr>
      <tr><td class="rad-k">馬</td><td>kuda</td><td><span class="rad-k">駅</span> stasiun</td></tr>
      <tr><td class="rad-k">雨</td><td>hujan</td><td><span class="rad-k">電</span> listrik</td></tr>
    </table></div>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">4</span> Teknik cerita (mnemonic) — 4 langkah <span class="vj">きおくの しかた</span></h5>
    <p class="dl-p">Radikal sudah kenal, sekarang resep lengkapnya (persis alur WaniKani): <b>(1)</b> potong kanji jadi radikal → <b>(2)</b> kasih tiap radikal nama yang jelas dan vivid (bukan 『kotak-kotak kecil』 tapi 『pintu』, 『telinga』) → <b>(3)</b> rangkai cerita pendek 1-2 kalimat yang UJUNGNYA adalah arti kanji → <b>(4)</b> tempelkan SATU bacaan kunci ke cerita yang sama.</p>
    <p class="dl-p">Contoh penuh untuk 電 (dari halaman metode Tofugu): hujan (雨) turun di ladang (田), Franklin berdiri dengan payung (乚) — petir menyambar, listrik! Lalu bacaannya: setelah kejut, wajahmu ada <b>DEN</b> (dent) besar — でん. Satu cerita, satu arti, satu bacaan. Selesai dalam 20 detik, dan tidak akan hilang lagi.</p>
    <p class="dl-p">Catatan riset: mnemonic itu bahan peledak, bukan kue tart — semakin panjang ceritanya, semakin mudah artinya hilang (begitu temuan studi Rose, 2013, The Modern Language Journal, tentang mnemonic kanji yang terlalu rumit). Kalimat satu-dua baris cukup. Di tab <b>Belajar</b>, tiap kanji N5 sudah saya sediakan cerita pendek seperti ini — buka detail kanjinya.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">5</span> Ritme belajar &amp; SRS (ngulang dengan jeda) <span class="vj">かんじの リズム</span></h5>
    <p class="dl-p">Ritme yang direkomendasikan sumber-sumber ternama: <b>3-5 kanji baru per hari</b> (Tofugu menyebut 20-30 per minggu) plus review. Melalui ritme itu, 103 kanji N5 selesai ±1 bulan tanpa begadang. Kuncinya bukan jumlah, tapi <b>ngulang dengan jeda yang makin melebar</b> (spaced repetition / SRS) — jadwal klasik WaniKani:</p>
    <div class="srs-row">
      <span class="srs">4 jam</span><span class="fa">→</span><span class="srs">8 jam</span><span class="fa">→</span><span class="srs">1 hari</span><span class="fa">→</span><span class="srs">2 hari</span><span class="fa">→</span><span class="srs">1 minggu</span><span class="fa">→</span><span class="srs">2 minggu</span><span class="fa">→</span><span class="srs">1 bulan</span><span class="fa">→</span><span class="srs">4 bulan</span>
    </div>
    <p class="dl-p" style="margin-top:10px">Di belakangnya ada dua temuan riset besar: meta-analisis Cepeda dkk. (2006, Psychological Bulletin — 317 eksperimen) membuktikan jeda review yang melebar jauh lebih efektif daripada mengulang di hari yang sama; dan eksperimen Roediger &amp; Karpicke (2006) menunjukkan yang diuji (mengingat aktif) ingat 61% materi seminggu kemudian vs 40% yang hanya membaca ulang. Terjemahannya sederhana: <b>kuis tab ini lebih berguna daripada menatap ulang daftar</b>.</p>
    <p class="dl-p">Soal nulis tangan: nulis memang bagus — riset otak Universitas Tokyo (Umejima dkk., 2021) menemukan mencatat di kertas mengaktifkan area ingatan otak lebih kuat daripada mengetik. Tapi yang bagus itu <b>nulis sambil ingat bentuknya</b>, bukan kopyal 20× sambil pikiran kemana-mana — Tofugu menyebut kopyalan massal 『autopilot』 dan menyarankan maksimal 3× berturut-turut per kanji.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">6</span> Lima kesalahan paling umum <span class="vj">あるある まちがい</span></h5>
    <p class="dl-p"><b>(1) Hafal goresan satu-satu.</b> 13 goresan 电 itu beban di atas kapasitas memori jangka pendek; 3 radikal (hujan, ladang, payung) muat lega.<br>
    <b>(2) Tidak kenal radikal.</b> Tanpa radikal, 2.000 kanji terasa 2.000 kejutan. Dengan radikal, kanji baru selalu terasa 『ramen yang bahannya familiar』.<br>
    <b>(3) Kopyal robotik.</b> Nulis 20× sambil mikir lain = nyaris nol hasil. Maksimal 3×, dan nulisnya sambil mengucap arti & bacaannya.<br>
    <b>(4) Ikut urutan kelas SD Jepang.</b> Urutan itu untuk anak Jepang yang sudah bisa berbahasa. Kamu pemula bahasa — ikuti urutan level (N5 dulu, seperti filter di tab ini) yang disusun dari kanji paling dasar & paling sering muncul.<br>
    <b>(5) Tidak pakai SRS.</b> Mengandalkan semangat semata — semangat pasti turun di hari ke-12. Sistem jeda (tabel di atas + kuis) yang menyelamati.</p>
  </div>
  <div class="dl-block">
    <h5><span class="dl-num">7</span> Roadmap kamu di tab ini <span class="vj">これからの みち</span></h5>
    <p class="dl-p">Daftar kanji di tab ini: <b>N5 = 103 kanji (lengkap)</b> dan <b>N4 = 181 kanji</b>, plus pilihan N3-N1 kalau kamu sudah jauh. Tambahan spesial: chip <b>JFT A2</b> berisi 609 kanji & kata dari PDF "Kanji JFT A2 + Tambahan Irodori" — cocok buat persiapan ujian JFT-Basic/A2 dan pemakaian sehari-hari. Ritme 4 kanji/hari → N5 selesai ±26 hari, N4 menyusul ±6 minggu setelahnya. Cara pakainya:</p>
    <p class="dl-p">1. Buka tab <b>Belajar</b>, filter N5, ketuk satu kanji → baca arti, bacaan kunci, dan cerita CARA INGAT-nya.<br>
    2. Selesai baca beberapa → pindah ke tab <b>Kuis</b> dan uji diri (10 soal acak, ada pembahasannya).<br>
    3. Kanji yang sudah paham → tombol <b>Tandai hafal</b> biar progresmu terhitung.<br>
    4. Besoknya kembali, review yang kemarin dulu (SRS!), baru ambil 4 kanji baru.</p>
    <p class="dl-p">Gampangnya: belajar 4 → kuis → tandai → ulang besok. Empat langkah kecil yang kalau dijaga 1 bulan, kamu sudah bisa membaca sebagian besar rambu dan menu di Jepang.</p>
  </div>
  <div class="srcbox"><b>SUMBER &amp; REFERENSI — metode di atas disusun dari sumber-sumber ternama berikut</b>
    Tofugu, Learn Kanji with Radicals and Mnemonics — <a href="https://www.tofugu.com/japanese/kanji-radicals-mnemonic-method" target="_blank" rel="noopener">tofugu.com/japanese/kanji-radicals-mnemonic-method</a><br>
    Tofugu, Onyomi vs Kunyomi — <a href="https://www.tofugu.com/japanese/onyomi-kunyomi" target="_blank" rel="noopener">tofugu.com/japanese/onyomi-kunyomi</a><br>
    Tofugu, Spaced Repetition — <a href="https://www.tofugu.com/japanese/spaced-repetition" target="_blank" rel="noopener">tofugu.com/japanese/spaced-repetition</a> · Tofugu, 5 Kanji-Learning Mistakes — <a href="https://www.tofugu.com/japanese/kanji-learning-mistakes" target="_blank" rel="noopener">tofugu.com/japanese/kanji-learning-mistakes</a><br>
    WaniKani SRS Stages — <a href="https://knowledge.wanikani.com/wanikani/srs-stages" target="_blank" rel="noopener">knowledge.wanikani.com/wanikani/srs-stages</a><br>
    Cepeda dkk. (2006). Psychological Bulletin 132(3), 354-380 — <a href="https://www.yorku.ca/ncepeda/publications/CPVWR2006.html" target="_blank" rel="noopener">yorku.ca/ncepeda · CPVWR2006</a><br>
    Roediger &amp; Karpicke (2006) — testing effect (ringkasan) — <a href="https://yukaichou.com/gamification-analysis/retrieval-practice-testing-effect-roediger-karpicke-learning" target="_blank" rel="noopener">yukaichou.com · retrieval practice</a><br>
    Umejima dkk. (2021). Frontiers in Behavioral Neuroscience (Univ. Tokyo) — <a href="https://www.u-tokyo.ac.jp/focus/en/press/z0508_00168.html" target="_blank" rel="noopener">u-tokyo.ac.jp · paper notebook study</a><br>
    Gamage (2026). Asian-Pacific Journal of Second and Foreign Language Education 11:4 — <a href="https://link.springer.com/article/10.1186/s40862-025-00379-0" target="_blank" rel="noopener">link.springer.com · kanji strategies survey</a><br>
    Data bacaan kanji: KANJIDIC2 (EDRDG), CC BY-SA 4.0
  </div>`;
  b.querySelectorAll('[data-go-sub]').forEach(el=>el.onclick=()=>{KJ.tab=el.dataset.goSub;renderView();});
}
function kjCard(r,H){
  const e=r.e;
  return `<div class="kj-card ${KJ.sel===r.i?'sel':''} ${H[r.i]?'on':''}" data-i="${r.i}">
    <span class="lv">${kjLvName(e[0])}</span><div class="k">${esc(e[1])}</div><div class="m">${esc(e[4])}</div></div>`;
}
function kjDetail(){
  const b=document.getElementById('kj-det');if(!b)return;
  if(KJ.sel<0){b.innerHTML='';return;}
  const H=kjGet(),e=KJK[KJ.sel];
  const reads=x=>x?x.split('|').filter(Boolean).map(esc).join('・'):'—';
  const ex=e[6].map(x=>`<div class="md-kj"><div class="k" style="font-size:22px;width:60px">${esc(x[0])}</div>
     <div style="flex:1;min-width:0"><div class="r">${esc(x[1])}</div><div class="md-id">${esc(x[2])}</div></div>
     <span class="spk" data-say="${esc(x[0])}" title="Dengar">${ic('vol')}</span></div>`).join('');
  b.innerHTML=`<div class="md-panel kj-detail">
     <div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">
       <div class="kj-big">${esc(e[1])}</div>
       <div style="flex:1;min-width:170px">
         <div style="font-weight:800;font-size:15.5px">${esc(e[4])}</div>
         <div class="muted">${e[0]===0?'Daftar JFT A2 / Irodori':'Level N'+e[0]+(' · '+e[5]+' goresan')}</div>
         ${e[0]===0
           ?`<div style="margin-top:7px;font-size:13px;line-height:1.75"><b>BACAAN</b> <span class="mkj">${reads(e[3])}</span></div>`
           :`<div style="margin-top:7px;font-size:13px;line-height:1.75">
           <b>ON</b> <span class="mkj">${reads(e[2])}</span> <span class="muted" style="font-size:11.5px">· kata gabungan</span><br>
         <b>KUN</b> <span class="mkj">${reads(e[3])}</span> <span class="muted" style="font-size:11.5px">· sendiri + okurigana</span></div>`}
         ${kjKeyRead(e)}
         <button class="btn sm ${H[KJ.sel]?'':'red'}" id="kj-haf" style="margin-top:10px">${H[KJ.sel]?ic('check')+' Udah hafal':ic('book')+' Tandai hafal'}</button>
       </div>
       <button class="btn sm" id="kj-close" title="Tutup">✕</button></div>
     ${kjMnem(e)}
     <h4 style="margin:14px 0 4px;font-size:12.5px;letter-spacing:.6px;color:var(--ink2)">CONTOH KATA</h4>${ex}</div>`;
  b.querySelector('#kj-haf').onclick=()=>{const h=kjGet();if(h[KJ.sel])delete h[KJ.sel];else h[KJ.sel]=1;kjSet(h);kjBody(document.getElementById('kj-body'));};
  b.querySelector('#kj-close').onclick=()=>{KJ.sel=-1;kjDetail();document.querySelectorAll('.kj-card.sel').forEach(c=>c.classList.remove('sel'));};
}
function kjKuis(b){
  const lvCount=kjPool().length;
  b.innerHTML=`<div class="panel">
    <h3>${ic('swords')} Kuis Kanji <span class="vj">かんじ クイズ</span></h3>
    <p class="psub">Soal acak dari kanji level pilihan lu — jumlah & arah soalnya bisa diatur bebas. Salah langsung ada pembahasannya. Tiap jawaban benar = +12 XP.</p>
    <div class="toolbar" id="kj-set" style="padding:4px 0">
      <span class="tlab">Kanji mana</span>
      <div class="chips">${[[5,'N5'],[4,'N4'],[3,'N3'],[2,'N2'],[1,'N1'],[0,'JFT A2']].map(l=>`<button class="chip ${KJ.lv===l[0]?'active':''}" data-lv="${l[0]}">${l[1]}</button>`).join('')}</div>
      <span class="tlab">Jumlah soal</span>
      <div class="chips">${QZ_NOPT.map(([v,l])=>`<button class="chip ${String(KJQ.n)===String(v)?'active':''}" data-n="${v}">${l}</button>`).join('')}</div>
      <span class="tlab">Arah soal</span>
      <div class="chips">${[['mix','Campuran'],['arti','Kanji → Arti'],['kanji','Arti → Kanji'],['bacaan','Kanji → Bacaan'],['contoh','Contoh → Kanji']].map(([v,l])=>`<button class="chip ${KJQ.tipe===v?'active':''}" data-tipe="${v}">${l}</button>`).join('')}</div>
    </div>
    <p class="psub">Sumber soal: <b>${lvCount} kanji</b> dari level ${kjLvName(KJ.lv)}.</p>
    ${lvCount?`<button class="btn red" id="kj-q-start">${ic('play')} Mulai Kuis</button>`:'<p class="muted">Level ini kosong — pilih level lain.</p>'}</div>
    <div id="kj-quiz"></div>`;
  b.querySelector('#kj-set').onclick=e=>{
    const x=e.target.closest('.chip');if(!x)return;
    if(x.dataset.lv){KJ.lv=+x.dataset.lv;KJ.sel=-1;}
    if(x.dataset.n){KJQ.n=x.dataset.n==='all'?'all':+x.dataset.n;}
    if(x.dataset.tipe)KJQ.tipe=x.dataset.tipe;
    sv('qz_kjq',{n:KJQ.n,tipe:KJQ.tipe});
    kjKuis(b);
  };
  const kst=b.querySelector('#kj-q-start');
  if(kst)kst.onclick=()=>runQuiz(b.querySelector('#kj-quiz'),{questions:buildKanjiQuiz(),regenerate:buildKanjiQuiz,xpEach:12});
}
/* bacaan utama kanji: kunyomi dulu (udah hiragana), kalau kosong pakai onyomi
   dan ubah katakana → hiragana. Hapus tanda okurigana (titik & strip), ambil
   bacaan pertama kalau datanya lebih dari satu ("イチ|イツ" → いち). */
function kjCleanRead(r){
  let t=String(r||'').split(/[|、,]/)[0].replace(/[.\-\s～~]/g,'');
  t=t.replace(/[\u30a1-\u30f6]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-0x60));
  return t;
}
function kjMainRead(e){const r=String(e[3]||'').trim()?e[3]:e[2];return kjCleanRead(r);}
function buildKanjiQuiz(){
  const pool=shuffle(kjPool().map(r=>r.e));
  const nAsk=KJQ.n==='all'?pool.length:Math.min(+KJQ.n||10,pool.length);
  const qs=[];
  for(let i=0;i<nAsk;i++){
    const e=pool[i%pool.length];
    const base=KJK.filter(x=>x[1]!==e[1]);
    const same=base.filter(x=>x[0]===e[0]);
    const pick=()=>shuffle(same.length>=3?same:base).slice(0,3);
    const contoh=e[6][0];
    const t=KJQ.tipe==='mix'?['arti','kanji','contoh'][i%3]:KJQ.tipe;
    if(t==='bacaan'){
      const ans=kjMainRead(e);
      const ds=shuffle([...new Set(base.map(x=>kjMainRead(x)).filter(x=>x&&x!==ans))]).slice(0,3);
      if(ans&&ds.length>=3){
        const opts=shuffle([ans,...ds]);
        qs.push({q:`<span class="kq">${esc(e[1])}</span>`,sub:'Bacaan (cara baca) kanji ini apa?',opts,a:opts.indexOf(ans),note:e[1]+' dibaca '+ans+'. Contoh: '+contoh[0]+'（'+contoh[1]+'） '+contoh[2]+'.'});
        continue;
      }
      /* data bacaan kurang layak → jatuh ke soal arti */
      const opts=shuffle([e[4],...pick().map(x=>x[4])]);
      qs.push({q:`<span class="kq">${esc(e[1])}</span>`,sub:'Apa arti kanji ini?',opts,a:opts.indexOf(e[4]),note:e[1]+' = '+e[4]+'. Contoh: '+contoh[0]+'（'+contoh[1]+'） '+contoh[2]+'.'});
    }else if(t==='arti'){
      const opts=shuffle([e[4],...pick().map(x=>x[4])]);
      qs.push({q:`<span class="kq">${esc(e[1])}</span>`,sub:'Apa arti kanji ini?',opts,a:opts.indexOf(e[4]),note:e[1]+' = '+e[4]+'. Contoh: '+contoh[0]+'（'+contoh[1]+'） '+contoh[2]+'.'});
    }else if(t==='kanji'){
      const opts=shuffle([e[1],...pick().map(x=>x[1])]);
      qs.push({q:`<span class="kq" style="font-size:24px">${esc(e[4])}</span>`,sub:'Kanji mana yang artinya seperti itu?',opts,a:opts.indexOf(e[1]),note:e[4]+' = '+e[1]+'. Contoh: '+contoh[0]+'（'+contoh[1]+'） '+contoh[2]+'.'});
    }else{
      /* kanji diilangin dari soal: kata ditulis kana, pertanyaannya indo */
      const opts=shuffle([e[1],...pick().map(x=>x[1])]);
      const kata=contoh[1]&&String(contoh[1]).trim()?contoh[1]:contoh[0];
      qs.push({q:`<span class="kq" style="font-size:24px">${esc(kata)}</span>`,sub:'Kanji '+contoh[2]+' apa?',opts,a:opts.indexOf(e[1]),note:contoh[0]+'（'+contoh[1]+'） '+contoh[2]+' — kanjinya '+e[1]+' ('+e[4]+').'});
    }
  }
  return qs;
}

/* =================== daftarkan tab + urutan nav =================== */
VIEWS.kanji={jp:'かんじ',label:'Kanji',render:renderKanji};
(function(){
  const order=['home','kana','kotoba','bunpou','doushi','kanji','kokoro','kyousou','profile'],nv={};
  order.forEach(k=>{if(VIEWS[k])nv[k]=VIEWS[k];});
  Object.keys(VIEWS).forEach(k=>{if(!nv[k])nv[k]=VIEWS[k];});
  Object.keys(VIEWS).forEach(k=>delete VIEWS[k]);
  Object.assign(VIEWS,nv);
})();
buildNav();
navFocus();


/* ============ blok script #11/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* ================= KINCAI MODE — interaksi dinamis ================= */
(function(){
if(window.__kini)return;window.__kini=1;
var SPRING='cubic-bezier(.34,1.56,.64,1)';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1) Aurora background */
var A=document.createElement('div');A.className='aurora';A.setAttribute('aria-hidden','true');
A.innerHTML='<i></i><i></i><i></i>';
document.body.insertBefore(A,document.body.firstChild);

/* 2) Sliding glow di nav desktop */
var navEl=document.getElementById('nav');
var glow=document.createElement('i');glow.className='navglow';
navEl.appendChild(glow);
function moveGlow(){
  var a=navEl.querySelector('.ntab.active');
  if(!a){glow.style.opacity='0';return;}
  var nr=navEl.getBoundingClientRect(),ar=a.getBoundingClientRect();
  if(!nr.width)return;
  glow.style.opacity='.16';
  glow.style.width=(ar.width-14)+'px';
  glow.style.transform='translateX('+(ar.left-nr.left+7)+'px)';
}

/* 3) Scroll reveal (IntersectionObserver, dibatasi biar enteng) */
var IO=null;
if('IntersectionObserver' in window&&!RM){
  IO=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('rv-in');IO.unobserve(en.target);}
    });
  },{rootMargin:'0px 0px -5% 0px',threshold:.05});
}
var RSEL='.panel,.dl-block,.kj-card,.md-card,.lesson,.dfold,.srcbox,.mist,.stat,.planrow,.sheet-item,.mu-card,.dq-card';
function observeNew(){
  if(!IO)return;
  var els=document.querySelectorAll(RSEL),c=0;
  for(var i=0;i<els.length&&c<140;i++){
    var el=els[i];
    if(el.classList.contains('rv')||el.classList.contains('rv-in'))continue;
    var r=el.getBoundingClientRect();
    if(r.top<innerHeight&&r.bottom>0)continue; /* yang sudah terlihat: biarkan */
    el.classList.add('rv');
    el.style.transitionDelay=((c%7)*45)+'ms';
    IO.observe(el);c++;
  }
}

/* 4) Header di-paten: selalu tampil di atas, gak ikut sembunyi saat scroll.
      Dock tetap dinamis: ngumpet saat scroll turun, muncul lagi saat naik. */
var lastY=window.scrollY||0,tick=false;
window.addEventListener('scroll',function(){
  if(tick)return;tick=true;
  requestAnimationFrame(function(){
    var y=window.scrollY||0,d=y-lastY;
    moveGlow();
    /* Dock juga bisa buka-tutup: ngumpet saat scroll turun, muncul lagi saat naik.
       Kalau user hilangin dock (mode layar penuh), scroll gak boleh manggilin lagi. */
    var dk=document.getElementById('dock');
    if(dk&&!dk.classList.contains('gone')){
      var mo=sheet.classList.contains('on');
      if(mo||y<90||d<-2){dk.classList.remove('hide');}
      else if(d>6&&y>150){dk.classList.add('hide');}
    }
    lastY=y;tick=false;
  });
},{passive:true});

/* 5) Ripple micro-interaction */
document.addEventListener('pointerdown',function(e){
  if(RM)return;
  var t=e.target.closest('.btn,.chip,.ntab,.dockbtn,.sheet-item,.iconbtn');
  if(!t)return;
  var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*1.05;
  var sp=document.createElement('span');sp.className='rip';
  sp.style.width=s+'px';sp.style.height=s+'px';
  sp.style.left=(e.clientX-r.left-s/2)+'px';
  sp.style.top=(e.clientY-r.top-s/2)+'px';
  t.appendChild(sp);
  setTimeout(function(){if(sp.parentNode)sp.parentNode.removeChild(sp);},650);
},{passive:true});

/* 6) Bottom dock (mobile) */
var DK={'home':'べ','kana':'あ','kotoba':'こ','doushi':'ど','kanji':'か','bunpou':'ぼ','kaiwa':'わ','kyousou':'き','profile':'ぷ','tulis':'書','modul':'教','musik':'音','kokoro':'心'};
var MAIN=[['home','Beranda'],['kana','Kana'],['kotoba','Kotoba'],['doushi','Verba'],['kanji','Kanji']];
var dock=document.createElement('nav');dock.className='dock';dock.id='dock';dock.setAttribute('aria-label','Navigasi utama');
dock.innerHTML=MAIN.map(function(d){
  return '<button class="dockbtn" data-dk="'+d[0]+'"><span class="dk">'+(DK[d[0]]||'・')+'</span><span class="dl">'+d[1]+'</span></button>';
}).join('')+'<button class="dockbtn" id="dkmore" aria-expanded="false" aria-controls="kini-sheet"><span class="dk">≡</span><span class="dl">Lainnya</span></button>';
document.body.appendChild(dock);

/* 6b) Mode layar penuh: handle ⌄ di atas dock buat hilangin dock,
       balon floating ala iPhone buat manggil dock lagi (bisa digeser-geser) */
var dockhide=document.createElement('button');dockhide.type='button';dockhide.className='dockhide';dockhide.id='dockhide';
dockhide.setAttribute('aria-label','Sembunyikan menu — mode layar penuh');dockhide.innerHTML='<i>⌄</i>';
dock.appendChild(dockhide);
var bub=document.createElement('button');bub.type='button';bub.className='bub breath off';bub.id='bub';
bub.setAttribute('aria-label','Tampilkan menu');bub.innerHTML='<i>べ</i>';
document.body.appendChild(bub);
var bpos={x:null,y:null};
function bubClamp(){
  var bw=52;
  bpos.x=Math.max(6,Math.min(innerWidth-bw-6,bpos.x));
  bpos.y=Math.max(6,Math.min(innerHeight-bw-6,bpos.y));
}
function bubPlace(){
  if(bpos.x==null){bpos.x=innerWidth-52-10;bpos.y=Math.round(innerHeight*.58);}
  bubClamp();
  bub.style.left=bpos.x+'px';bub.style.top=bpos.y+'px';
}
bubPlace();
function hideDock(){
  if(sheet.classList.contains('on'))closeSheet();
  dock.classList.add('gone');dock.classList.remove('hide');
  document.body.classList.add('nodock');
  bubPlace();
  requestAnimationFrame(function(){bub.classList.remove('off');});
}
function showDock(){
  dock.classList.remove('gone');
  document.body.classList.remove('nodock');
  bub.classList.add('off');
}
dockhide.addEventListener('click',hideDock);
bub.addEventListener('click',function(e){if(!bub._dragged){showDock();}});
/* Geser balon ala iPhone: ngikutin jari, lepas = nempel ke pinggir terdekat */
var bdrag=false,bmoved=false,bdx=0,bdy=0;
bub.addEventListener('pointerdown',function(e){
  if(e.pointerType==='mouse'&&e.button!==0)return;
  bdrag=true;bmoved=false;bub._dragged=false;
  var r=bub.getBoundingClientRect();
  bdx=e.clientX-r.left;bdy=e.clientY-r.top;
  bub.classList.add('drag');
  try{bub.setPointerCapture(e.pointerId);}catch(x){}
});
bub.addEventListener('pointermove',function(e){
  if(!bdrag)return;
  var nx=e.clientX-bdx,ny=e.clientY-bdy;
  if(!bmoved&&(Math.abs(nx-bpos.x)>7||Math.abs(ny-bpos.y)>7)){bmoved=true;bub._dragged=true;}
  if(!bmoved)return;
  bpos.x=nx;bpos.y=ny;bubClamp();
  bub.style.left=bpos.x+'px';bub.style.top=bpos.y+'px';
});
function bubEnd(){
  if(!bdrag)return;bdrag=false;
  bub.classList.remove('drag');
  if(!bmoved){showDock();return;}
  var mid=bpos.x+26;
  bpos.x=(mid<=innerWidth/2)?6:innerWidth-52-6;
  bubClamp();
  bub.style.left=bpos.x+'px';bub.style.top=bpos.y+'px';
}
bub.addEventListener('pointerup',bubEnd);
bub.addEventListener('pointercancel',function(){bdrag=false;bub.classList.remove('drag');});
window.addEventListener('resize',function(){if(bpos.x!=null)bubClamp();bubPlace();});
var prevCur=null;
function syncDock(pop){
  dock.querySelectorAll('.dockbtn').forEach(function(b){
    if(b.id==='dkmore')return;
    var on=b.dataset.dk===cur;
    b.classList.toggle('active',on);
    if(on&&pop&&b.dataset.dk!==prevCur){b.classList.add('pop');setTimeout(function(){b.classList.remove('pop');},420);}
  });
  prevCur=cur;
}
dock.addEventListener('click',function(e){
  var b=e.target.closest('.dockbtn');if(!b)return;
  if(b.id==='dkmore'){
    if(sheet.classList.contains('on'))closeSheet();else openSheet();
    return;
  }
  if(typeof go==='function')go(b.dataset.dk);
});

/* 7) Bottom sheet "Lainnya" — semua 13 tab, swipe-down buat tutup */
var veil=document.createElement('div');veil.className='sheetveil';
var sheet=document.createElement('div');sheet.className='sheet';sheet.id='kini-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','Menu semua halaman');
function sheetHTML(){
  return '<div class="grab" id="sheetgrab"></div><div class="sheet-head"><div class="sh4">Semua Halaman ・ ページ</div><button class="sheet-x" id="sheetx" type="button" aria-label="Tutup menu">✕</button></div><div class="sheet-grid">'+
  Object.entries(VIEWS).map(function(en,i){
    var k=en[0],v=en[1];
    return '<button class="sheet-item'+(k===cur?' active':'')+'" data-sk="'+k+'" style="animation-delay:'+(i*35)+'ms"><span class="dk">'+(DK[k]||'・')+'</span>'+v.label+'</button>';
  }).join('')+'</div>';
}
function openSheet(){
  sheet.innerHTML=sheetHTML();
  veil.classList.add('on');sheet.classList.add('on');
  dock.classList.remove('hide');
  setMore(true);
}
function closeSheet(){
  veil.classList.remove('on');sheet.classList.remove('on');
  sheet.style.transform='';
  setMore(false);
}
/* Tombol Lainnya di dock = saklar buka/tutup menu */
function setMore(open){
  var b=document.getElementById('dkmore');
  if(!b)return;
  b.classList.toggle('open',open);
  b.setAttribute('aria-expanded',open?'true':'false');
  var i=b.querySelector('.dk'),l=b.querySelector('.dl');
  if(i)i.textContent=open?'✕':'≡';
  if(l)l.textContent=open?'Tutup':'Lainnya';
}
veil.addEventListener('click',closeSheet);
sheet.addEventListener('click',function(e){
  if(e.target.closest('#sheetx')||e.target.closest('#sheetgrab')){closeSheet();return;}
  var b=e.target.closest('.sheet-item');
  if(b&&typeof go==='function'){go(b.dataset.sk);closeSheet();}
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&sheet.classList.contains('on'))closeSheet();
});
var sy=0,sdy=null;
sheet.addEventListener('touchstart',function(e){sy=e.touches[0].clientY;sdy=null;},{passive:true});
sheet.addEventListener('touchmove',function(e){
  var g=sheet.querySelector('.sheet-grid');
  if(g&&g.scrollHeight>g.clientHeight+6){sdy=null;return;} /* grid beneran bisa di-scroll: jangan tarik sheet */
  var dy=e.touches[0].clientY-sy;
  if(dy>0){sdy=dy;sheet.style.transition='none';sheet.style.transform='translate(-50%,'+dy+'px)';}
},{passive:true});
sheet.addEventListener('touchend',function(){
  sheet.style.transition='';sheet.style.transform='';
  if(sdy&&sdy>110)closeSheet();
});
document.body.appendChild(veil);document.body.appendChild(sheet);

/* 8) Swipe kiri/kanan antar tab - DIHAPUS
   Fitur geser layar buat ganti menu sering salah pindah tab, jadi dibuang.
   (Swipe-down buat nutup sheet "Lainnya" tetap ada.) */

/* 9) Bungkus renderView: glow + reveal + dock selalu sinkron */
if(typeof renderView==='function'){
  var _rv=window.renderView;
  window.renderView=function(){
    var r=_rv.apply(this,arguments);
    try{
      closeSheet();
      requestAnimationFrame(function(){moveGlow();observeNew();syncDock(true);syncHsp();});
    }catch(e){}
    return r;
  };
}

/* 10) Init */
moveGlow();syncDock(false);observeNew();
/* Header sekarang absolute (diam di atas halaman): sisipkan spacer menggantikan tempat lama header biar
   konten paling atas gak kebanget di bawahnya. Tinggi disinkronkan ulang kalau
   layar berubah / font selesai termuat / pindah halaman. */
var hdr=document.querySelector('header');
var hsp=null;
if(hdr&&hdr.parentNode){
  hsp=document.createElement('div');hsp.id='hsp';hsp.setAttribute('aria-hidden','true');
  hdr.parentNode.insertBefore(hsp,hdr);
}
function syncHsp(){
  if(!hsp||!hdr)return;
  hsp.style.height=Math.round(hdr.getBoundingClientRect().height+(innerWidth<=900?6:10)+12)+'px';
}
syncHsp();
window.addEventListener('resize',function(){moveGlow();syncHsp();});
if(window.addEventListener&&'TransitionEvent' in window){
  window.addEventListener('load',function(){setTimeout(function(){moveGlow();syncHsp();observeNew();},400);});
}
})();

/* ============ blok script #12/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */
window.__KJDATA={
"svg":{
"安":["M53.1,13.7c0.9,0.9,1.6,2.6,1.6,3.8c-0.1,3.6-0.1,7-0.1,10.3","M26.7,28.9c0,3.6-3.3,13.5-4.8,15.9","M27.5,31c12.7-1.6,41-4.2,54.1-4.9c9.8-0.5,1.4,6.7-2.2,9.9","M49.9,36.9c0.5,1.4,0.5,3.5,0,5.3c-2.7,9.2-7,20.1-13.8,30.4c-1.4,2.2-0.8,3,1.3,3.1c8.2,0.8,21.6,4.5,33.7,11.8c4.4,2.6,8.2,6,10.2,9.5","M70,50c0.4,1.5,0.2,3.5-0.3,5.1c-3.9,13.5-17.4,34.6-43.2,42.5","M15.1,60.2c2.9,0.7,6.2,0.4,9.1,0.2c11.3-0.8,40.7-4.5,64.7-4.6c2.3-0,6.2,0.3,8,1"],
"一":["M11,54.2c3.2,0.6,6.2,0.8,9.7,0.5c20.6-1.5,50.4-5.1,68.6-5.2c3.6-0,5.8,0.2,7.6,0.5"],
"飲":["M31.5,14.5c0.1,0.7,0.2,1.9-0.1,2.9c-3,8.1-11.8,21-21,27.9","M33.5,19.5c5.5,2.1,11.9,6.2,15,10.8","M32.8,32.3c0.8,0.8,1.3,2.4,1.3,3.3c0,3.5-0.1,5.9-0.1,8.2","M20,46.3c1.6,0.8,2.9,0.4,4.9,0c5.9-1.2,15.2-2.9,16.1-3c2.3-0.3,3,1.2,2.8,2.6c-0.7,4.9-2.1,13.8-2.8,18.5c-0.3,1.9-0.5,3.1-0.5,3.3","M22.7,57.5c4.2-0.9,13.4-2.4,18.5-3.2","M22.4,68.8c5.5-1,11.6-1.7,17.2-2.5","M20.4,47c0.7,0.7,1,1.8,1,2.7c0,5.8-0.3,36.7-0.3,39C21,92.8,21.5,93.8,26,90.5c2.1-1.5,7-5,12.5-8.2","M37.2,74.2c1.6,2,4.1,7.5,5,11.8","M61.5,14.2c0.2,1.1,0.4,2.1,0.2,3.3C60,25.8,55.8,40.1,49,49.5","M58.2,37.7c1.9,0.4,3.1,0.2,4.5-0.1c1.7-0.4,21.2-5.2,22.8-5.6c6.8-1.5,3.5,4.5-3,11.2","M64.8,47.5c0.8,1.5,0.9,2.9,0.6,4.5C63,68.6,57.2,84.5,42.2,95.8","M65.4,60.5c3.6,6.8,15.3,21.6,22.6,29.5c1.9,2,4,4.7,6.7,5.5"],
"右":["M53.5,21.5c0.6,1.1,0.7,2.2,0.2,4C49.6,42,39.5,61,25.2,74.2","M13,42.1c1.9,0.6,5.9,0.5,7.8,0.3c23.4-2.2,49.8-5.7,67.7-6.3c3.2-0.1,6.5,0.3,9.2,0.8","M41.8,66.5c0.8,0.8,1.4,1.9,1.5,3c0.9,5,2.4,16.7,3.1,22.8c0.2,2.1,0.4,2.8,0.4,3.5","M43.2,68c5.2-0.5,29.8-3.2,37-3.8c1.8-0.1,3.2,1.5,3,2.8c-1,5.1-3.4,18-4.5,23.2","M47,93.2c5.8-0.2,19.5-1.6,28.2-2.2c2.2-0.2,4.2-0.3,5.8-0.3"],
"雨":["M25.8,22.4c1.9,0.4,4.5,0.6,6.3,0.4c11.7-1.4,28.3-3.8,41.2-4.6c2.5-0.2,4.4-0.1,7.2,0.3","M15.5,41.2c1.2,1.5,1.7,3.3,1.9,5.2c1.2,10.7,2.2,26.6,2.7,36.3c0.1,2.7,0.2,5,0.2,6","M18.2,44.2c1.4-0.1,62.8-5.3,69.5-6c2.5-0.2,4.6,1,4.5,3.8c-0.5,12.8-1.8,28.1-6,44.8c-1.9,7.4-5.4,1.9-8.5-1.2","M52.2,23.5C53.3,24.6,54,26.2,54,28c0,0.8-0.2,37.8-0.4,53c-0,3.4-0.1,5.7-0.1,6.2","M31,53.5c4.2,1.2,8.9,3.9,11.2,6","M30.5,68.8c3.8,1.3,9.7,5.9,11.8,8","M66.9,48.9c5,2,10.6,6,12.6,7.6","M67.2,66.5c2.8,1,9,5.5,11,7.8"],
"駅":["M16.2,17.1c0.8,0.6,1.5,1.7,1.5,2.9c-0,7.8-0.6,24.2-0.7,34.5c-0,2.4,0.1,3.3-0.3,5.8","M18.2,18.1c4.4-0.7,17.4-2.2,22.4-2.9c1.6-0.2,3.3-0.5,4.9-0.2","M30.3,17.8c0.5,0.5,0.9,1.5,0.9,2.5c0,6.2-0.2,26.4-0.2,35.7","M18.4,32.1c5.5-0.5,16.4-2.1,21.1-2.8c1.2-0.2,3.3-0.6,4.6-0.2","M18.5,44.9c5.6-0.5,16.7-1.9,21-2.6c1.1-0.2,3-0.7,4.2-0.2","M17.7,59.6c6.2-1.4,20.3-4,23.7-4.6c4.3-0.8,4.2,2.8,4,6.5C44.7,71.8,42.6,83.1,39.8,90c-3,7.2-5.6,1.6-7.2-0.9","M9.8,73.5c0.3,6.4-0.6,12-0.9,13.3","M17.5,71.5c1.1,2.1,2,4.8,2.2,8.5","M25.4,68.2C26,69.2,28,72.6,28.2,76","M32.8,65.2c1.2,2,3.3,4.1,3.8,6.8","M55.2,20.3c1.2,0.8,2.9,0.9,4.1,0.8c7.4-0.6,19.2-2.6,21.9-3c3.3-0.4,4.8,1.7,4.4,3.9C85,26.2,83.6,34.2,82,40.3","M58.6,44.2c3.5-0.4,13.5-1.5,20.4-2.4c2.4-0.3,3.6-0.3,5.1-0.1","M56.8,21.1c0.9,0.9,1,2.4,1.1,3.4c0.7,41.3-3.5,54.8-10.1,66.5","M64.3,44.8c5.1,9.4,16.1,30.2,25.2,40.5c2.1,2.4,5,5.3,8.1,6.5"],
"円":["M21.8,19.8c0.9,0.9,1.5,3.2,1.5,5.5c0.2,13.9,0,47.7,0,62.5c0,2-0,5-0,6","M24.1,21.6c15.1-1.7,49.5-5.6,57.9-6.3c2.9-0.2,4.8,1.9,4.8,4.3c0,13.5,0,53.2,0,67.5c0,9.8-4.2,6.5-8.5,1.5","M52.2,20.8c0.9,0.9,1.5,2,1.5,3.7c0,6.8,0,27.5,0,31","M24.8,59.8c14.6-1.8,43-4.2,60.5-5.2"],
"下":["M13.2,22.5c0.9,0.2,5.2,1,7.7,0.8c17.9-1.5,46.5-4.8,66.4-4.8c2.9,0,6.4,0.8,7.9,1.2","M53,23.2c0.9,1.1,1.6,2.8,1.6,5.3c0,8.7-0.2,39.4-0.3,57.2c-0,3.9-0,5.9-0,8.2","M67.8,37.2C72.8,39.5,79.9,47.6,82,52.1"],
"何":["M32.5,13.8c0.2,2.1-0.2,3.8-0.8,5.7c-4,11.8-9.7,23.4-20.4,37.3","M26.8,36.5c1.2,1.5,1.5,3,1.5,5.5c0,9.5-0.1,30.8-0.2,44.6c-0,2.6-0,4.9-0,6.9","M38.9,26.6c1.7,0.5,4.7,0.7,6.4,0.5c13.2-1.3,33.8-4.8,46.3-5.9c2.9-0.2,4.6,0.2,6.1,0.5","M40.9,44c0.8,0.8,1.3,1.6,1.4,2.2c0.7,4.1,1.4,10.2,2.2,16.3c0.3,2,0.3,2,0.5,3.8","M43.3,45.6c6.3-1.2,15.1-3,19.7-3.7c3.1-0.5,4.4,0.3,3.7,3.5c-0.9,3.9-2.5,10.3-3.3,14.1","M45.6,63.2c3.7-0.4,9.4-1.2,14.4-1.9c1.9-0.2,3.8-0.5,5.8-0.7","M83.2,24.8c1,1,1.7,2.2,1.8,5c0.3,13.5-0.2,56.4-0.2,61c0,10.7-6.3,2.7-9.2-0.8"],
"火":["M24.2,34c3.3,3.3,8.5,13,9.5,17.8","M83,27.2c0.5,1.4,0.2,2.7-0.5,4.2c-2.4,5-7.5,12.1-12.8,17.2","M52.5,14.2c1,1.2,1.5,3.1,1.5,5C54,69,39.6,80,21,91.5","M52.8,50c12.5,14.1,25,28.4,33.6,36.1c2.7,2.4,4.9,4,8.4,4.9"],
"花":["M17,29.8c3,0.7,6.3,0.5,9.4,0.3c16.2-1.4,36.3-4.6,56.8-4.8c2.4-0,4.8,0,7.1,0.5","M32.2,16c1.2,0.5,2.2,1.6,2.5,2.8c1.3,6,4.9,19.9,5,20.8","M71.2,12.5c0.4,1.2,0.5,3,0,4.5c-2.2,6.8-6.1,19.1-6.8,20.8","M38.2,48.2c0.2,1.8-0.4,3.3-1,4.4C33.2,60,24.8,69.7,19.5,74.5","M30.8,65.5c0.8,1,1.1,2,1.1,3c0,6.6-0.1,16.5-0.1,24c-0,2-0,3.8-0,5.5","M84.2,50.2c-0.1,1.6-0.8,2.9-2,3.8c-4.6,3.5-11,6.8-19,9.8","M58.2,43.8c1.1,1.1,1.5,2.5,1.5,4.8c0,3-0.2,20.6-0.2,31.2C59.5,93,63,94.2,77,94.2c16.2,0,18-2.6,18-11.2"],
"会":["M52.2,14c0.2,2.3-0.5,3.6-1.8,5.6c-5.8,9.1-17.9,27-39.2,39.9","M54.5,19.2c6.7,7.3,24.1,24.8,33,31.9c2.7,2.2,5.6,3.8,9.1,4.6","M37.4,50.2c1.6,0.3,4,0.4,5,0.2c6.8-0.8,14.3-1.9,19.7-2.4c1.6-0.1,3.2-0.4,4.7,0","M23,66c2.1,0.5,4.2,0.6,7,0.3c13.8-1.7,31-3.7,46.4-3.7c3-0,4.9,0.1,6.4,0.3","M47.2,66.4c0.6,1.6-0,2.9-0.9,4.3c-5.2,7.8-8,11.4-15,18.8c-2.1,2.2-1.5,4.2,2,3.8c7.3-0.9,28.2-5.8,40.2-8","M66.6,77.4c4.5,3.2,11,12.7,13.1,18.8"],
"外":["M35.4,15.8c0.5,1.8,0.6,3.6,0.1,5.3C33.2,29.5,26.8,44.8,16.5,55","M36.7,28.8c1.5,0.2,3.1,0.2,4.6-0.1c3.5-0.7,5.8-1,9.4-2.2c3.6-1.2,4.4,1.7,3.8,3.5c-5.5,16.1-22.2,50.3-39.8,58.5","M27.5,47c3.7,1.7,9.6,6.9,10.5,9.5","M65.6,12.1c1.1,1.1,1.8,2.9,1.8,5.2c0,0.8-0.1,54.6-0.2,73.6c-0,3.2-0,5.3-0.1,6.1","M71.5,42.5c7.8,3.8,20.3,15.4,22.2,21.2"],
"学":["M29.5,17.2c3.5,3,6.5,7.2,7.8,9.8","M49,12c1.2,2,4.8,8.2,5.2,11.5","M75,11c0.2,1.8-0.1,2.8-0.8,4.2c-1.3,3.1-4.2,7.4-6.5,9.8","M21.2,33.8c-0.1,4.8-2,12.5-3.8,16.2","M23.5,36.5c17-1.6,42.4-5.5,60-5.8c9.5-0.1,4.1,5.1,0,9","M37.2,46.5c1,0.2,3.8,0.2,5.5-0.2s18.2-4,20-4s2.8,0.8,1,2.2S54.5,53.5,53,54.8","M50.8,55.8c4,8.8,7.2,24.7,1.8,38c-2.8,6.8-7.8,1.2-9.8-2","M15.8,67.8c1.8,1,4.6,1.4,7.5,1c15.9-2,44.4-6.2,61.4-5.5c2.5,0.1,4.7,0.2,6.4,1"],
"間":["M18.6,15.3c0.7,0.7,1.2,1.8,1.2,3.4c0,3.9-0.1,56.6-0.2,72.8c-0,1.9-0,4-0.1,4.7","M21,16.8c5.8-0.6,18.7-2.7,20.5-2.8c1.9-0.1,2.9,0.3,2.9,2c0.1,2.8-0.5,16.1-0.8,20.8c-0.1,1.6-0.2,2.6-0.2,2.7","M20.9,27.3c6-0.6,14.9-2,21.9-2.6","M21,39c8.1-1.2,14.1-2.1,21.3-2.6","M63.2,13.1c1,1,1.3,2.1,1.3,3c0,5.8-0.1,12.7-0.1,18.9c0,2,0,3.4,0.1,3.6","M65.3,14.8c6-0.7,20.7-3.2,22.4-3.3c1.8-0.1,2.8,0.9,2.8,2.8c0,17-0.2,66.1-0.2,78.4c0,10.5-6.3,1.4-7.7,0.2","M65.6,24.8c4.5-0.4,19.7-2,23.4-2","M65.2,36.1c6.4-0.3,16.5-1.3,23.5-1.8","M40.6,51c0.7,0.7,1,1.9,1,3c0,0.8-0.1,20.8-0.1,29.1c0,2.2,0,2.8,0.1,3","M42.3,52.1c5.6-0.5,19.7-2,21.3-2.1c1.7-0.1,2.8,1.5,2.6,2.2c-0.2,1.2-0.4,20.7-0.5,29c-0,2.3-0,3.8-0,4","M42.6,66.6c5.1-0.5,17.4-1.7,21.9-2.1","M42.2,82.8c5.1-0.3,17-1.6,22.3-2"],
"気":["M37.8,9.2c0.2,1.6-0.2,2.8-1,4.2C35.6,15.7,28,25.2,24,29","M36.5,21.2c1.3-0,3.3-0.1,4.8-0.3c9.2-1.7,18.2-3.5,27-5.3c1.6-0.3,3.7-0.6,5.2-0.9","M31.2,32.8c1.5,0.4,3.3,0.3,5,0.1c7.7-0.8,19.5-2.6,29.1-4.4c1.9-0.4,3.6-0.4,4.9-0.5","M18.5,47c1.9,0.8,4,0.9,6.2,0.5c15.1-2.5,35-5.6,48.2-8c4.7-0.8,5.6,0.5,4.5,6.2c-4,21,0.7,40.3,11.5,50c7.2,6.5,6.5,0.8,6-5.2","M57,51.8c0.1,1.6-0.2,3-1,4.8C49.5,70,40.2,82.8,25.8,93.2","M30,63.8C41.5,68,54.5,78,62.2,90.5"],
"休":["M35,16.5c0.2,1.8,0.2,4.2-0.9,6.8C28.9,35,22.4,46,10.5,60.3","M26.3,42.5c0.7,1.2,1.3,3.5,1.3,4.8c0,12.8-0.1,29.9-0.3,42.2c-0,1.5-0,3-0,4.2","M37.6,38.8c2.5,1,5.2,0.8,7.7,0.5c11.8-1,24.9-3.4,37.5-4c2.6-0.1,5.4-0.2,8,0.4","M61.4,14c0.8,0.8,1.9,2.1,1.9,3.7c0,8.8,0.1,53.7-0.1,72c-0,2.9-0.1,4.9-0.1,5.8","M62.4,38.3c0,2.2-1.1,4.3-1.9,6C54.6,57.4,45,71.8,35,78.8","M64.1,38.1c4.5,8.4,16.2,25.3,25,33.2c2,1.8,4.3,4.2,6.9,5"],
"魚":["M48,13c0.1,1.2-0.1,2.2-0.6,3.3C45.1,21.3,37,30.3,26.2,36","M49,19.1c1.2,0.4,2.4,0.4,3.8,0.2c4.7-0.5,10.9-1.4,14.1-2.1c2.5-0.6,3.7,1.6,2.1,3.5c-4.9,5.7-9.5,11.1-14.2,17.2","M27.5,41c1.2,1.2,1.9,2.4,2.1,3.8c0.8,5.2,2.4,14.6,3.4,22.7c0.2,1.4,0.3,2.7,0.5,4","M30.3,42.8C45.2,40.6,67,37.8,78.4,37.3c3.9-0.1,5.8,1.5,5.6,4c-0.5,5.1-1.9,15-3.4,23.7c-0.2,1.1-0.4,2.2-0.6,3.3","M53.8,41.5c1,0.8,1.1,1.9,1.2,3C55.1,50.4,55,65.5,55,66.2","M32.5,55.6C43.5,54.4,69.9,52,81.2,51.6","M34.2,69.5c12.9-1.3,30.4-3,45.8-3.8","M26.2,81c0,5.2-5.8,13-7.2,14.5","M42.5,79.1c3.1,2.8,6.2,10.8,6.9,15.1","M62.4,77.8c3.1,2.8,8.2,11.3,8.9,15.6","M84.3,78.6c4.2,2.6,10.8,10.8,11.8,14.9"],
"金":["M51.8,11.9c0.2,1.5-0.2,3.6-0.8,4.8C47.7,23.8,33.1,47.1,14.5,58","M52.2,18.2c9.5,7.5,34.1,30.9,37.2,32.7c3.1,1.8,4.1,2.7,5.5,2.8","M34,47.1c1.7,0.7,3.9,0.4,5.6,0.2c6.9-0.6,14.3-1.7,24-2.6c2.1-0.2,4.1-0.4,6.2,0.1","M30.2,65c1.9,0.7,4.5,0.3,6.5,0.1c9.2-0.9,17.4-1.6,31.4-2.5c2.3-0.2,4.7-0.4,7,0.1","M51.5,48.8c0.9,0.8,0.9,3.8,0.9,4.4c0,3.6,0.3,38.7,0.2,39.8","M31,74.8c3.2,3,7.5,9.3,8.5,12","M73,72.1c0.2,1.1,0.1,2.5-0.5,3.5C70.4,79,66.4,83.2,63,86","M18.5,94.9c2.9,1,6.4,0.4,9.4,0.1c16.6-1.4,33-2.1,51.5-3c3.1-0.1,6.3-0.3,9.4,0.6"],
"九":["M41.9,14.4c1,1.4,1.5,3.2,1.5,5.1c0,40.1-9.1,57.5-28.5,68.8","M13.5,45.8c2.9,0.8,5.8,0.1,8.6-0.7c8.5-2.1,39.9-9.8,40.9-9.8c2.5-0.1,4.8,0.5,4.2,4.8c-0.5,4.2-5.5,20.8-7,32.5c-2.2,17.5,2,19.4,18.2,19.4c13.8,0,19-1.1,19.3-10.1"],
"空":["M52.3,12c1,0.8,1.7,2,1.7,3.6c0,3.4-0.1,7.6-0.1,10.7","M27.1,27.8c0,3.3-1.6,8.5-4.6,15.2","M27.6,30c18.9-2.8,40.6-5.1,53-5.8c9.9-0.5,4.2,5-0.6,8.8","M41.5,39c0.2,1.5-0,2.4-0.7,3.8C38.2,48.4,33.4,55.9,25,61.2","M59.8,33c0.9,1,1.4,2.5,1.5,4c0.1,3.5,0.1,6.8,0.1,9.5c0,5.8,1.7,7.3,11.4,7.3c5.5,0,10.5-1,12.2-1.6","M32.3,69c2.5,1,5.6,0.5,8,0.2c7.7-0.8,18.1-2,27.4-2.8c2.5-0.2,5.2-0.5,7.6,0.3","M53.1,70.5c0.7,0.8,1,2,1,3.5c0,5.6-0.1,14.7-0.1,16.3","M19.5,92.5c3.2,1.3,6.2,1,9.5,0.7c13.6-1.2,37.7-3.5,54.1-4.3c3.2-0.2,6.3-0.3,9.4,0.9"],
"月":["M34.2,16.2c1,1,1.5,2.4,1.5,4c0.4,33.6,2.4,59.4-11,73.2","M36.2,19c4.1-0.6,31.5-4.8,33.2-5c4-0.5,5.5,1.1,5.5,4.8c0,2.8-0.5,49.2-0.5,69.5c0,13-6.2,4-8.8,1.8","M37.2,38c10.2-1.5,27.2-3.8,36.2-4.5","M37,58.2c8.8-1.1,27-3.5,36.2-4"],
"見":["M32.5,15.5c1,1,1.2,2.1,1.2,3.5c0,1.1,0.1,27.4-0,39.3c-0,3.1-0,5.2,0,5.5","M34.6,17.1c9.2-1.3,22.2-2.6,31.1-3.6c3-0.3,4.3,1,4.3,3.5c0,2.5-0.1,28.1-0.1,39c-0,2.9-0,4.8-0,4.8","M34.8,31.1c7.3-0.6,25-3,33.9-3.4","M34.9,44.6C43.4,44,59,42.1,68.6,41.5","M34.7,59.7C44.5,59,58.4,57.5,68.5,57","M42,66.8c0.3,1.5,0,3-0.4,4c-2.7,6.8-13.8,20.8-28.4,27.9","M54.5,61.4c1.1,1.1,1.3,2.6,1.4,4.4c0.2,8.2,0,6.2,0,18.2c0,10.1,1.2,11.5,18.5,11.5c18.8,0,19.8-1.5,19.8-10.1"],
"言":["M48.4,11.2c4.4,2.5,8.9,7.8,10.4,11.5","M14.9,34c2.5,0.5,6.9,0.8,9.4,0.5c22.9-2,40.8-4,60-4.7c4.2-0.2,6.7,0.3,8.8,0.5","M38.6,46.6C40,47,41,47,42.5,46.9c7.1-0.6,18.6-2.3,22.8-2.6c1.9-0.1,3.4-0.1,4.7,0.2","M37.9,61.4c1.5,0.2,2.8,0.3,4.2,0.2c7.7-0.7,20.2-2.3,24.8-2.9c2.2-0.3,3.7-0.1,5.2,0.2","M37,74.8c0.8,0.8,1.4,1.8,1.5,2.8c0.8,6.7,1.9,11.4,2.9,18.4c0.2,1.2,0.3,2.4,0.5,3.5","M39.5,76.7c9.2-1.7,22.6-3.4,30.3-4.2c2.2-0.2,3.5,1.2,3.2,2.3c-0.7,2.5-3.7,12.7-4.9,17","M42.2,95.2c6.2-0.5,16.6-1.4,25.3-2.2c1.3-0.1,2.7-0.1,4-0.1"],
"古":["M11.2,43.2c2.8,0.6,5.5,0.8,9.5,0.5c23.9-2,49.5-4.1,67.3-4.8c4-0.1,6.9,0,9.1,0.5","M52.4,12.5c1.4,1.4,2.1,3.2,2.1,5.1c0,17.1-0.1,39.3-0.1,48.9","M31,67.8c1.1,1.1,2,2.7,2.2,4.5c0.6,4.4,1.9,12.1,3.2,20.9c0.2,1.3,0.4,2.6,0.6,3.8","M33.8,69.3c12-1.2,36.4-3.4,43-3.8c3.7-0.2,5.1,1.4,4.3,4.7c-1.2,4.6-3.8,13.6-5.2,20.1","M37.9,94.4c7.8-0.4,24-1.9,35.1-2.6c1.9-0.1,3.6-0.2,5.2-0.3"],
"五":["M31.8,23.1c2.8,0.7,5.5,0.4,8.4,0.1c9.3-1,22.2-2.4,34.1-3.2c2.5-0.2,5-0.3,7.5,0.2","M55.8,25.2c0.6,1.2,1,3,0.5,5c-3.1,11.9-14,44.1-19.8,59","M25.5,55.2c2.1,1.2,4.7,1,7,0.8c15.5-1.4,29.9-3,42.2-4.1c3-0.2,4.2,1.8,3.5,3.8c-2.2,6-6,20.8-7.8,31.5","M11.2,90.5c3,0.8,6.5,0.6,9.6,0.4c15.7-1.1,43.9-2.8,67.8-3.8c3.4-0.1,6.9-0.4,10.2,0.4"],
"午":["M37.5,9.1c0.1,0.7,0.2,1.9-0.1,2.8C35.2,18.2,27,29.6,17.5,39","M32.1,27.3c2.8,0.1,4.3-0.1,5.8-0.2c12.9-1.2,20.8-2.8,33.1-4.7c2.5-0.4,4.7-0.2,6,0","M13.9,54.5c3,0.7,7.2,0.7,9.7,0.5c19.6-2,42.6-5,63-6.2c4.2-0.2,6.8,0.2,8.9,0.5","M53.1,28.1c1,1,1.8,2.4,1.8,4.3c0,0.9-0,44.2-0.1,61c-0,2.9-0,5-0.1,5.9"],
"後":["M34.2,18.4c0,1.3-0.2,2.3-0.9,3c-3.6,4.1-8.9,8.7-15.9,13.4","M38.8,36.6c0.1,1.3-0.4,2.7-1.1,3.8c-3.5,5.4-11.4,14.2-22.4,22.7","M28.4,54.4c0.8,0.8,1.4,2,1.4,3.3c0,0.7,0,25.6-0.1,35.9c-0,1.7-0,3-0.1,3.8","M61.2,12.6c0.3,1.1,0.2,2.4-0.4,3.5c-2.5,4.6-6.1,9-9.9,12.9c-1,1.1-1.3,2.2,0,2.7c3,1.2,6.3,3.1,8.9,5.1","M76.3,20.1c0.3,1.2-0.3,2.6-1,3.3c-7.6,8.2-16.6,16.6-26.6,25.3c-1.2,1.1-0.7,1.8,0.7,1.4C55.7,48.7,74.5,44.4,82.5,43","M77.9,36.2c3.7,2.2,9.5,9.1,10.4,12.5","M57.8,53c0.1,1.1,0,2.3-0.4,3.3c-2.2,5.5-7.1,13.2-15.6,20.9","M59.3,59.8c1.2,0.1,2.3,0,3.3-0.1c2.6-0.3,9.8-1.4,13.6-2.3c2.6-0.6,3.2,0.7,2.7,2.4C75.2,70.8,59.2,88.9,43,96.5","M54.8,67.5c2.5,0,19.5,15.8,31.2,24.2c2.3,1.7,4.7,3.4,7.6,4"],
"語":["M26,15.2c2.8,1.4,7.3,5.8,8,8","M12.4,33c1.2,0.3,2.9,0.7,4.4,0.5c7-0.6,17.8-1.8,25.9-3c1.5-0.2,3.6-0.4,5.2,0","M18.7,45.8c0.4,0.2,2.7,0.2,3.1,0.2c4-0.2,9.8-1.2,14.5-2.3c1.7-0.4,2.7-0.4,3.9-0.1","M18.7,58.9c0.9,0.2,1.9,0.4,3.4,0.1c3.9-0.5,10.7-1.5,14.8-2.3c0.7-0.1,1.8-0.3,2.6-0.1","M17.1,71.9c0.6,0.6,1.1,1.6,1.2,2.6c0.6,5,1.5,10.3,2.2,15.6c0.1,1,0.3,2,0.4,2.9","M19.4,73.6c5.7-0.9,15.5-2.7,20.4-3.5c1.5-0.2,2.4,1.1,2.2,2.1c-0.7,3.4-2.3,9.8-3.2,13.9","M21.5,89c4-0.5,10.7-1.2,16.3-1.6c1.2-0.1,2.4-0.2,3.4-0.2","M51.8,17.5c1.4,0.3,3.9,0.3,5.3,0.1C63.9,17,72.6,15.6,80,15.3c2.3-0.1,3.7,0,4.8,0.1","M67.8,20.2c0.4,1.2,0.5,2.4,0.2,3.8c-0.8,3.8-6,23.8-8,31.6","M52.2,37c1.8,0.7,4.2,0.9,5.8,0.7c8.5-1.5,16.1-3.1,22.7-4.1c2.5-0.4,4,1.3,3.7,2.9c-0.6,2.9-2.5,11.4-3.7,17.9","M46.3,58.5c1.1,0.2,3.9,0.2,5.1,0.1c12.3-1.3,19.1-2.4,40.9-4c1.9-0.1,3.8-0,4.7,0.1","M52.5,69.9c0.9,0.9,1.4,2.3,1.5,3.3c0.7,6.1,1.4,12.7,2.1,19.3c0.1,1.5,0.3,2.4,0.4,3.8","M55,71.7c9.5-1.4,23.8-3.4,28.9-3.9c2.1-0.2,3.3,1,2.9,2.9c-0.8,3.9-3.1,12.6-4.4,17.6","M57.2,91.5c5.9-0.6,14.7-1.2,23.5-1.8c1.3-0.1,2.6-0.1,4-0.2"],
"口":["M22.2,33.2c1.2,1.2,2,2.9,2.3,4.4c1.2,7,3.1,23.6,4.7,37.9C29.5,78.1,29.7,80.6,30,83","M25.3,35.7c17.5-2.2,41.6-5,55.5-5.9c3.9-0.2,6.3,2.7,5.7,5.1c-2.2,8.9-6.6,26.5-9,38.9","M30.2,77.8c10.5-0.5,30.5-2.3,45-3c2-0.1,4-0.2,5.8-0.2"],
"校":["M11.5,40.7c1.1,0.3,2.6,0.5,4.5,0.3c5.4-0.3,16.6-3,23.1-4c1.2-0.2,2.3-0.2,3.1,0","M29,17.2c1.1,1.1,1.8,3.2,1.8,5.2c0,0.8-0,48.1-0.2,65.2c-0,3-0.1,5.2-0.1,6","M30.2,40.8c0,1.2-0.5,2.7-1,3.8C25.3,53.9,20.9,62.2,15,70","M33.8,51.2c2.8,1.5,6,5.2,7.2,7.8","M66.4,15.5c1,1,1.4,1.9,1.4,3.6c0,4.2-0,7.6-0.1,10.4","M48.1,31.7c2.3,0.3,3.9,0.4,6.1,0.2c10.3-1.2,20.3-2.7,32.5-3.5c2.4-0.2,4-0,5.3,0.3","M59.2,38.9c0.2,0.5,0.1,2.3-0.4,3.1C57,45.5,53.8,49.5,50,52.5","M79.3,38.5c4.3,3.1,8.7,8.7,10.9,12.4","M79.2,49.2c0.3,1.3,0.2,2.6-0.5,4.2C72.2,67.2,58.8,83.2,44,91.2","M56,55.9c6.3,3.4,21.6,22.1,31.4,30.3c2.6,2.2,5.1,4.2,8.6,4.4"],
"行":["M32.5,12c-0.1,1-0.5,1.9-1.1,2.6C28.3,18.1,22.2,22.6,12.5,28","M36.5,31.8c0.1,0.7,0.1,2.3-0.4,3.2C32.1,42.5,23.8,52.5,11,62.8","M25.6,51.8c0.9,0.9,1.2,2.2,1.2,3.3c0,0.7,0,24.5-0.1,35.5c-0,2.2-0,3.9-0.1,4.8","M50.5,18.4c1.4,0.3,3.8,0.5,5.2,0.3c7.1-0.8,16-2.4,24.5-3.1c2.4-0.2,3.8-0.1,5,0.1","M43.1,41.4c1.5,0.4,4.3,0.6,5.8,0.4c12.9-1.7,28.9-4,41.9-5.4c2.5-0.3,4,0.2,5.3,0.4","M71.5,41.3c1.3,1.3,1.8,2.8,1.8,5.3c0,14.6-0.3,38.7-0.3,43.6c0,8-7.2-0.5-8.7-1.8"],
"高":["M52.5,11.8c1.1,1.1,1.5,2.2,1.5,4.2c0,1.5-0.1,4.3-0.1,5.5","M22.9,25.7c2.7,0.3,5,0.3,7.5-0c14.8-1.8,35.8-4.2,49.3-5.2c2.9-0.2,5-0.1,6.8,0.3","M36.2,34.8c1,0.6,1.5,1.5,1.8,2.9c0.7,3.6,1.4,7.4,2,11.8c0.2,1.3,0.2,1.8,0.4,3","M39,36.3c9.9-1.7,24-3.6,29.6-4.1c3-0.2,3.8,1,3.1,3.3c-0.9,2.9-2.2,7-3.3,10.2","M41.3,49.9c6.6-0.4,16.4-1.9,25.7-2.7c1.3-0.1,2.6-0.2,3.9-0.3","M21,60.2c1.3,1.3,1.9,2.8,2.2,5c0.8,5.6,2.2,18.2,3.2,27c0.1,1.4,0.3,2.7,0.4,3.8","M24.1,64c16.1-1.5,58.6-6.5,60.2-6.8c3.8-0.5,6,1.5,5.2,6.2c-1.5,9.4-2.6,19.6-5.2,28.2c-2,6.8-5.4,2.5-7.8,0","M41.5,71.7c0.7,0.7,1.2,1.6,1.3,2.5c0.9,2.8,1.6,7.2,2.4,11.8c0.2,1.2,0.4,1.8,0.6,2.8","M44,73.1c6.8-1.4,17.1-2.9,20.9-3.4c1.8-0.2,3.3,1,3.1,2.5c-0.3,2.9-2,8.3-3.1,11.8","M46.4,87c4.6-0.4,11-1.3,17.3-1.9c0.9-0.1,1.8-0.2,2.6-0.3"],
"国":["M19,16.8c1.1,1.1,1.6,2.5,1.6,4.4c0,14.7-0.2,44.9-0.2,71.5c0,1.9-0.1,3.9-0.1,5.8","M21.5,18.7C41.4,16.8,74,13.5,85,13.5c3.4,0,5,1.9,5,5.2c0,15.4-0,47.9-0.1,70.6c0,1.7,0,3.3,0,4.9","M35.1,33.9c1.3,0.3,4.2,0.4,5.5,0.3c10.5-1.3,20.6-2.5,28.6-3.1c2-0.1,3.9-0.2,5.6,0","M52.8,34.9c1,1,1.5,2.5,1.5,3.8c0,4-0.1,24.7-0.1,33.5","M37.6,52.2c1.8,0.2,3.4,0.1,5.4-0.1c7.6-0.8,17.6-2,25.4-2.8c1.2-0.1,4-0.1,5.9,0.2","M31.1,75.1c1.5,0.4,3.9,0.3,5.2,0.2c10-0.9,25.9-2.7,37-3.5c2.1-0.2,5-0.2,6.1,0.1","M67.8,56.6c3,1.8,6.1,5.1,8,8.4","M21.5,93c14.2-0.5,48.4-1.9,67-2.5"],
"今":["M49.4,14.2c0.1,1.1-0.1,2.9-0.7,4.5C44.5,29.5,32,47.2,11.5,61.8","M50.7,19c6.1,7.3,32.4,31,39.1,36.4c2.3,1.8,5.2,2.6,7.5,3.1","M39.2,50.3c1.3,0.2,2.6,0.4,4.1,0.2c5.4-0.7,11-1.7,15.9-2.3c1.8-0.2,3.7-0.4,4.8-0.1","M33.2,67.8c2.1,0.4,3.6,0.6,6,0.2c6.3-0.9,18.5-3.2,25.2-4.4C68.5,62.9,70,65,68,68.8C63.3,77.5,58.8,85,53,94.5"],
"左":["M20.8,40.2c3,0.5,5.7,0.3,8.6-0.1c14.5-1.7,29.8-4.5,47.2-6c2.8-0.2,5.9-0.6,8.6,0.3","M55.5,12.5c0.3,1.6,0.2,4.2-0.3,5.9C46.6,48.6,32.1,74.1,11.2,91","M43.2,64.6c1.2,0.3,2.4,0.3,3.9,0.2c4.9-0.4,17.9-2.2,26.9-3.8c1.9-0.3,4-0.5,6-0.1","M58.5,66.8c1,1,1.9,2.6,1.9,4c0,6.8,0,13.2,0,18.7","M28.5,92.2c2.8,0.8,5.9,0.5,8.8,0.3c14.5-0.9,32.1-2.6,48.1-3.3c3.2-0.1,6.4-0.2,9.5,0.9"],
"三":["M27.5,23.6c3.1,0.7,6.3,0.4,9.4,0.1c10.2-1,27-2.9,39-3.6c3.1-0.2,6.1-0.2,9.1,0.2","M28.8,55.1c3.1,0.8,6.5,0.4,9.6,0.2c10-0.7,24-2.6,34.7-3.1c2.7-0.1,5.5-0.2,8.1,0.3","M13,87.8c3.9,1,7.7,1,11.8,0.7c18.4-1.1,41.3-3.4,61.1-4.1c3.6-0.1,7.2-0.1,10.8,0.8"],
"山":["M52.5,15.5c1.4,1.4,2.3,3.5,2.3,5.8c0,0.8-0.2,58.3-0.2,59.2","M21.5,54.5c0.9,0.9,1.4,2.2,1.3,3.8c-0.6,7-1,16-2.5,23c-0.7,3.3,0.1,4,2,3.8c17-2.2,47.1-5.1,65.5-6","M89.2,49c0.9,0.9,1.6,2.4,1.5,4.2c-0.2,3.7-1.8,20.3-2.5,28.8c-0.2,2.6-0.4,4.5-0.5,5"],
"四":["M14.5,31.5c1.5,1.5,2.2,3.3,2.5,5.2c1.1,7.9,2.6,25.2,4.4,40.8c0.3,2.5,0.3,3.8,0.6,6.2","M17.9,34c21.6-1.9,51.5-3.9,67.8-4.3c4.8-0.1,6.3,2.6,6,5.4c-0.9,9-4.2,28.3-6.4,39.6c-0.5,2.5-0.9,4.6-1.3,6.1","M40.5,36c0.1,0.6,0.1,1.6-0.2,2.6c-2.2,7.3-5.1,14.6-13.3,22.7","M59.8,34.2c0.8,1.1,1.4,2.3,1.5,3.9c0.1,3.6,0.1,7,0.1,9.9c0,6.9,0.7,7.5,9.5,7.5c5,0,8.9-0.7,10.2-1.7","M22.7,79.3c13.8-0.6,43.6-1.8,61.2-2.1"],
"子":["M33.3,19c1.8,0.7,3.7,0.9,5.4,0.6c5-0.7,27.9-4.6,29.9-4.9c3.5-0.6,4.1,1.4,2.1,3.6c-1.9,2.2-11.4,13.2-16.4,17.2","M52.5,37.7c6.4,3,11.8,30.7,5.2,52.6c-2.8,9.4-8.1,3-10.5,1","M12.2,51.5c3.8,1.1,8.8,1,12.5,0.5c16.8-2.5,42.9-5.8,58.5-6.8c4.3-0.2,9.1-0.3,13.1,0.6"],
"時":["M16,29.8c0.8,0.7,1.2,1.6,1.2,3.1c0,1.2-0.2,30.1-0.2,40.9c-0,2.4-0,4-0,4.1","M17.8,30.7c4.7-0.6,16.1-2.1,17.6-2.2c1.5-0.2,3,1.5,2.9,2.6c-0.2,2.2-0.4,24.9-0.3,40.8c0,1.6-0.1,3.4-0.1,4.4","M18.8,52c4.5-0.8,13.5-2.1,18.2-2.4","M17.8,74.5c6.2-0.9,11.4-1.9,18.9-2.7","M51.4,29c1.4,0.4,3.6,0.3,5,0.2c9.8-1.1,16.3-2.3,25.6-3.1c2.3-0.2,3.9-0,5,0.2","M67.6,11.4c0.9,0.9,1.6,2.2,1.6,3.8c0,8.4,0,27,0,27.6","M45.4,45.4c1.5,0.4,4.2,0.6,5.7,0.4c11.3-1.2,25.7-3.3,39.2-4c2.5-0.1,4,0.2,5.2,0.4","M46,61c1.4,0.5,4,0.6,5.5,0.5c12-1.1,26.9-3.1,39.1-3.9c2.4-0.2,4.4,0.2,5.6,0.4","M78.1,46.1c1.1,1.1,1.7,2.6,1.7,5.1c0.2,12-0.1,34.4-0.1,38.5c0,9.8-5.4,2.2-7.7-0","M56.8,70.4c2.9,1.8,6.5,6.4,7.3,9.1"],
"耳":["M20.2,20c3,0.8,6.2,0.6,9.2,0.2c14.6-1.8,31.4-4,48.1-5.1c3.3-0.2,6.6-0.2,9.9,0.3","M36.7,22.5c1.1,1.1,1.6,2.7,1.6,4.7c0,1.6-0.3,40-0.3,41.5","M39.5,35.5c6.8-0.9,24-2.8,32.2-3.2","M39.2,51.2c7-0.5,24.6-2.8,32.2-3","M17.2,71c0.8,1.1,2,1.8,3.8,1.5c7-1.2,48-8.8,58.8-10.8","M71,18.5c1,1,1.8,2.5,1.8,4.2c0,1.1,0.2,44.7,0.2,64.8c0,3.7,0,6.6,0,8.2"],
"七":["M15.5,51.8c1.8,0.5,4.4,0.9,7,0.5c16.9-2.5,50.9-8.1,64.4-8.7c3-0.1,4.8,0.2,6.3,0.5","M43,20c1.4,1.4,2.1,3.2,2.1,5.3C45.1,29.5,45,71.8,45,76c0,10.5,2.2,12.2,20.2,12.2c18.8,0,20-3.8,20-2.8"],
"社":["M29.5,15.2c3.4,2.1,6.8,4.8,10,8.8","M15.5,39c2,0.8,3,0.8,5.5,0.2c6.2-1.6,15.6-4,17.7-4.7c2.5-0.8,4.5,1.2,3,3.5c-4.8,7.4-13.9,18.6-25,28.8","M30.8,55.4C32,56.5,32.2,58,32.2,59.9c0,8.6-0.1,21.1-0.3,29.1c-0.1,3.3-0.1,5.8-0.1,7","M36.2,54.5c3.7,2.4,7.6,6,10.8,10.2","M52.1,52c1.5,0.4,4.2,0.3,5.7,0.1c7.9-0.9,19.2-2,28-2.7c2.5-0.2,4-0.1,5.2,0.1","M69.3,17.9c1.2,1.2,1.8,3.1,1.8,5.1c0,14.2,0.1,62.6,0.1,63.1","M42.2,89c1.9,0.6,5.4,0.8,7.4,0.6c12.4-1.4,28.5-3.6,41-4c3.2-0.1,6.1,0.1,7.7,0.8"],
"車":["M26,26c2.9,0.7,6.1,0.1,9-0.1c11.1-0.9,25.8-2.6,38.9-3.5c2.7-0.2,5.2-0.2,7.9,0.2","M27.5,37.9c0.8,0.5,1.8,2.4,2,3c0.8,3.7,1.8,11.3,3,18.5c0.3,2.1,0.4,3.2,0.8,5.2","M30.4,39.5c14.5-1.6,36.1-4.1,47.6-4.5c3.5-0.1,4.2,1.6,4,3.1c-0.4,4.3-2,13.8-3.5,20.2c-0.2,0.9-0.5,1.9-0.8,3","M32.5,51.2c13.8-1.5,34.2-3.8,47-4.2","M34.2,63.2C46,61.6,65,59.8,77,59.2","M16,77.9c3.6,0.9,7.4,0.8,10.6,0.4c18.5-2.1,39.9-4.5,57.1-5.5c3-0.2,6.5-0.1,9.5,0.6","M52.5,11.5c1.4,1.4,2.1,2.8,2.1,6c0,1.1-0.1,48.8-0.2,70.7c-0,4.3-0.1,7.4-0.1,8.7"],
"手":["M61.5,11.5c0,1-0.6,1.9-1.7,2.9c-3.3,3.1-13.7,8.2-28.6,11.8","M26.4,42.9c1.8,0.5,3.6,0.7,5.7,0.4C46,41.4,58.4,39,71.4,37.8c1.9-0.2,4.6-0.4,7.2,0","M13.3,62.9c2.7,0.6,4.9,0.6,7.2,0.4c22.6-2.1,46.1-5.6,67.7-7c2-0.1,4.8,0,7.5,0.4","M48.9,23.6C60.4,31,62.7,63.7,57.8,89.9c-2.1,11.1-8.6,2.3-9.9,1.2"],
"週":["M45.9,17.7c1,1,1.7,2.5,1.7,4.3c0,21,2.5,45.5-8.1,58.8","M48.5,18.9c9.8-1.2,32.3-4.4,33.4-4.5c4.3-0.2,5.4,1.3,5.4,5.6c0,1.9,0.2,52.2,0.2,56.6c0,9.5-5.3,4.9-8.4,1.7","M55.4,31.4c0.8,0.2,2.9,0.5,3.7,0.5c4.5-0.2,13.5-1.9,16.8-2.2c1.4-0.1,2.2-0.1,2.9,0","M65.8,22.3c1,1,1.5,2.3,1.5,3.4c0,3.2-0.1,10.4-0.1,16.8","M53.6,44.5c1,0.3,2.6,0.4,4.3,0.2C65,44,70.4,43.4,77,42.4c1.8-0.3,3.2-0.4,4.8-0.3","M56.2,53.8c1.1,0.8,1.6,2,1.7,3c0.5,4.5,1.1,6.6,1.5,10.3c0.2,1.5,0.3,2.6,0.3,2.9","M58.6,55.4c5.9-1.4,13.7-2.8,16.3-3c1.7-0.1,2.5,1,2.3,2.6c-0.4,2.9-1.3,5.9-2.1,9.6","M60.6,67.6c2.3-0.4,8.3-1.1,13.1-1.6c1.4-0.2,2.7-0.3,3.6-0.3","M20.7,19c3.1,1.4,8,5.8,8.8,8","M13.2,55c2.2,0.9,4.3,0.8,5.2,0.5c2.5-0.9,8.3-4.1,9.8-4.7c2.9-1.2,4.1,0.9,1.5,3.8c-6.4,7-6,8.2-0.8,14.1c1.8,2,2,3.4-1.5,6.1c-5.2,4-7.5,5.8-10.8,8.5","M13.8,85.8c4.1-0.9,10.4-1,15-0.5c7.2,0.8,30,5.1,34.5,6c13,2.5,21.2,4.5,30.2,2.8"],
"十":["M11.9,51c3.2,0.9,6.6,0.6,9.9,0.3c19.9-1.6,45.2-4.8,63.4-5.8c3.9-0.2,7.2-0.1,11,0.6","M52.2,11.6c1.4,1.4,2.2,4,2.2,6.3c0,1.1-0,51.2-0.2,73.4c-0,4-0.1,6.8-0.1,8.1"],
"出":["M52.8,13.4c1.4,1.4,1.9,2.9,1.9,5.3c0,3.2,0.2,61.8,0.2,68.3","M29,36.1c1,1.1,1.2,2.9,1.1,4c-0.4,2.8-1,7.7-2.8,13.4c-0.4,1.4,0.1,2.8,1.6,2.4c10.6-3.2,33.9-5.3,56-6.3","M86.3,30.6c0.9,1.4,1.2,3,0.9,4.9c-0.6,5.1-0.9,7.1-1.7,13.5c-0.1,1.2-0.3,1.9-0.5,3.4","M25.3,71.1c1.1,1.1,1.6,2.7,1.3,4.3c-0.5,2.8-1.3,8.9-3,14.7c-0.4,1.4,0.6,3.1,2,2.6c12.9-4.1,41.9-6.2,59.5-7","M85.1,66.9c1.1,1.5,1.6,3.1,1.4,5.4c-0.3,4.8-0.2,9.1-0.5,13.5c-0.1,1.5-0.2,3.2-0.3,5"],
"書":["M30.7,20.6c2,0.5,3.8,0.6,5.9,0.4c9.4-0.9,28.5-3,37.5-3.6c2.9-0.2,4.2,1.2,3.7,3.5c-0.4,1.8-2.6,9.6-3.9,16.6","M11.9,32.3c3.2,0.7,5.9,0.5,9.6,0.2c20.2-1.5,48.4-3.9,67.9-4.6c4.1-0.2,7.1,0.3,8.9,0.6","M29.9,41.4c1.6,0.5,3.4,0.5,4.8,0.4c9.7-0.6,27.6-2.1,37.4-2.9c1.9-0.1,3.1-0.1,4.6,0.1","M30,52.1c1.5,0.3,3.6,0.5,5.1,0.4c12.3-1,25.6-2.2,36.8-3.3c2.4-0.2,4.4-0.2,5.6-0.1","M17,63.4c2,0.6,5.7,0.6,7.7,0.4c20.8-1.7,42.9-3.9,61.1-4.5c3.3-0.1,5.3,0.1,7,0.4","M52.7,9.5c1.3,1.3,1.9,3,1.9,4.7c0,5.7,0.2,33.7,0.3,45.8","M31.2,71.8c0.4,0.5,1.2,1.4,1.4,2.7c1.1,7.4,2.2,14.3,3.2,20.7c0.2,1.2,0.3,2.4,0.5,3.6","M33.8,73.8c15-2,36.1-3.7,44.4-4.3c3.3-0.2,5.1,1.8,4.6,4.3c-1,5.2-2,11.6-3.8,19.4c-0.3,1.3-0.7,2.5-1.1,3.7","M35.5,83.8C46.8,83,65.8,81.5,80.2,81","M37.2,95.2c10.7-0.7,26.5-1.4,40.5-2"],
"女":["M53.2,18.4c0.5,2.1,0.3,3.4-0.2,5.2C50.4,33,42.6,52.8,35.8,64c-1.4,2.3-1,3.5,1,3.5c11.6,0,28.5,7.5,38.8,16.4c2.6,2.2,4.7,4.5,6.2,6.8","M69.6,42.2c0.5,1.7,0.6,3.6-0,5.9C65.9,61.8,54.6,81.6,27,91.8","M13.9,50.4c3.5,1.4,7.3,0.8,10.9,0.5c19.5-1.7,42-4.1,60.6-4.6c3.7-0.1,7.2-0.1,10.6,1.4"],
"小":["M54.7,18.4c1.4,1.4,2.3,3.1,2.3,5.8c0,14.6-0.3,54.9-0.3,59.9c0,11.2-7.2,1.5-8.7,0.2","M31.9,47.7c0.2,0.8,0.1,1.7-0.3,2.9C29.5,56.4,24.4,66.2,16.8,73","M81,47.1C86.6,52,95.2,64.6,97,72"],
"少":["M53.5,14c0.9,0.9,1.8,2.2,1.8,4.3c0,12-0,37.2-0,40.6c0,9.8-6.7,2-8.2,1.2","M36.6,29c0.1,1.3-0,2.2-0.6,3.3c-2.9,5.8-11.5,15.7-18.6,20.6","M77,30c7.2,2.7,16.1,9,19.2,14.5","M76.8,41c0.1,1.3,0.1,3.5-0.8,5.4C68.7,62.2,49.7,86.6,24,98"],
"上":["M52.3,15.9c1.1,1.1,2,3.1,2,5.1c0,0.8-0.2,63.6-0.2,64.6","M58,44.8c7-0.6,14.2-2.5,17.8-3c1.4-0.2,3.5-0.4,4.8,0","M13.4,88.3c3.6,1.1,7.5,0.6,11.1,0.3c16.2-1.2,41.2-2.7,60.2-2.9c3.6-0.1,7.5-0.3,11,0.8"],
"食":["M52.8,10.5c0.1,1-0.2,2.7-1,3.9C45,25.3,31.8,41.2,14,51.5","M52.8,16.2c5.1,4.8,25.7,19.6,33.7,24.9c2.7,1.8,5.4,2.8,8.6,3.4","M52.2,29.2c1,1,1.5,2.2,1.5,3.5c0,2,0,3,0,5.5","M38,40c0.8,0.5,2.2,1,3.9,0.8c9.4-1,21.9-2.8,23.2-2.8c1.7-0.1,3.1,0.9,3.1,2.5C68.2,41.8,67,53.2,66.3,62.4c-0.1,0.9-0.1,1.4-0.1,2","M40.8,51.7C47.2,51.2,59.5,50,66,49.8","M40.7,63.9c7-0.5,16.6-1.6,24.6-2","M38.2,40.2c1.1,1.1,1.5,2.6,1.5,4c0,9.1,0,43.6,0,47.2c0,4,1,4.9,4.1,2.9c2.9-1.9,6.8-5.2,10.9-8.4","M74,64c0.2,1.2,0.1,2.6-0.8,3.5c-3.5,3.9-4.5,4.9-7.2,7.5","M51.5,71C55.8,71,77,90,81,92.8c2.5,1.7,4.6,2.6,7.5,3.5"],
"新":["M33.7,12.8c0.9,0.9,1.5,2.5,1.5,4.3c0,2.6,0,1.9,0,9","M18.3,28.7c1.2,0.1,2.6,0.2,3.8,0c7.4-0.8,18-2.6,25.6-3.2c2-0.2,3.2-0,4.2,0","M23.6,34.4c3.4,4.8,4,8.1,4.3,11.4","M45.6,29.5c0.6,1.1,0.4,2.6-0.1,3.8c-1.6,4.1-4.7,10.6-5.9,12.6","M14.2,51c1.8,0.3,3.6,0.3,5.3,0.1c8-1,21.1-2.7,29.1-3.4c2-0.1,3.9-0,5.9,0.1","M16.8,63.4c0.8,0.2,3,0.4,5.2,0.2c8.9-1.1,17-2.3,26.1-3c2.2-0.2,2.8-0.2,4.1,0","M34.4,51c1.1,1.1,1.5,2.8,1.5,4.2c0,1.3-0.1,24.2-0.2,34.8c-0,2.8-0.1,4.7-0.1,5","M34.2,62.8c0,1.4-0.3,2.5-0.9,3.4c-4.2,7.5-12.9,17.1-19.6,21","M39.2,68.5c4.7,3,7.9,6,9.5,8.4","M82.7,17.4c-0.1,0.9-0.5,2.3-1.3,3.2C76.2,26.5,70.5,30.6,61.7,35.7","M59.2,35.1c0.8,0.8,1.5,2.3,1.5,4c0,29.1-2.4,38.5-9,48.4","M62.9,47.4c2-0.1,3.4-0.3,4.5-0.5c7.8-1.1,18.8-2.4,26.3-3.3c1.2-0.1,3.2-0.2,4,0","M80.3,48.5c0.9,0.9,1.6,2.2,1.6,3.8c0,0.9,0.2,27.7,0.2,40.2c-0,2.3-0,4.2-0.1,5.2"],
"人":["M54.5,20c0.4,2.1,0.2,4-0.2,6.3C51.7,39.5,38.2,72.2,16.5,87.2","M46,54.2c6.1,6,25.5,22.2,35.5,29.7c3.7,2.7,6.9,4.6,11.5,5.5"],
"水":["M52.8,15.1c1.1,1.1,1.7,2.5,1.8,5.5c0.4,14.6-0.3,62.2-0.3,67.1c0,9.8-7.5,0-9-1.2","M17.5,45.8c1.8,0.6,3.7,0.4,5.2,0C25.9,44.9,36.1,41,38.6,40s4.5,1.2,3.8,3.5C39,54,28.2,69,19,74.8","M81.2,27.5c-0.2,1.2-0.7,2.2-1.5,3c-5.6,5.1-12.4,9.8-22.4,13.8","M57,46c8.8,10.7,19.2,21.5,28.4,27.4c2.2,1.4,4.5,3,7.1,3.6"],
"生":["M31.3,25.9c0.4,1.4,0.3,2.6-0.1,3.8c-2.3,6.7-7.2,17.2-15,24.2","M31.1,40.7c2.4,0.3,4,0.1,5.6-0.1c9.5-1.1,25.1-4.1,35.4-5.8c2.5-0.4,4.9-0.7,7.4-0.3","M52.3,12.6c1.3,1.3,2,3.1,2,5.2c0,4,0,65.1,0,69.8","M29.4,64c2.6,0.7,5.4,0.3,8-0C49.5,62.5,62.2,61,72.5,59.9c2.4-0.3,5-0.8,7.4-0.2","M15.8,90.2c3,0.8,6.2,0.9,8.4,0.8C40.6,90,68.1,86.5,83.3,85.8c3.6-0.2,7.7,0,10.1,0.7"],
"西":["M20.6,24.2c2.3,0.3,6,0.3,8.3,0.1c15.2-1.4,36.2-3.4,49.8-4c3.8-0.2,6.7-0.1,8.6,0.1","M18.2,48.6c1.2,1.2,2.1,3.4,2.3,4.5c1.2,6.8,3.2,20.2,5.1,33.4c0.3,1.9,0.5,3.7,0.8,5.5","M20.8,50.3c17.8-1.6,53.7-5,63.7-5.3c4.5-0.1,7.3,2.8,6.5,6.5c-1.6,8.3-4.1,22-6.5,33c-0.4,1.7-0.6,2.5-1.1,4.6","M42.8,26.8c0.5,1.2,0.8,4,0.8,5.7C44,48.8,42,64.5,30.6,73.8","M60.6,24.5c0.9,1.1,1.7,2.9,1.7,4.7c0,13.3-0.5,21.6-0.5,27.4c0,10.2,0.6,11.1,11.4,11.1c6.4,0,8.9-0.5,10.6-1.5","M27.3,88.5C40.8,88,66.7,86.2,83,86"],
"先":["M37.5,21c0.1,0.6,0.1,1.6-0.1,2.5C35.2,29.9,31.6,37.4,24.5,45","M38.1,32c1.5,0.1,4-0.2,4.6-0.2c6.5-0.6,20.4-1.8,27.8-2.9c1.6-0.2,3.7-0.1,5.2,0.3","M52.8,12.4c1.3,1.3,2,3.1,2,4.8c0,0.8-0.1,31.9-0.1,32.9","M15.9,53.3c3.4,1,7.2,0.5,10.6,0.2c16-1.3,39-3.5,59-4.4c2.9-0.1,5.8-0,8.8,0.5","M45.2,55.7c0.3,1.4,0.1,2.5-0.1,3.9C43.2,67.7,35,86.6,20,96.4","M60.5,53.6c1.1,1.1,1.4,2.7,1.4,5c0,7.8-0.2,14.9-0.2,21.9c0,15.1,1.1,16,15.8,16c14.6,0,15.6-1.8,15.6-11.3"],
"千":["M70.4,10.2c-0.1,1.6-0.8,2.6-2.2,3.7c-5.7,4.4-21.5,11.9-41.6,16.8","M12.1,50.8c3.4,0.9,7.2,0.8,10.6,0.5c17.8-1.3,37.6-4.2,66.2-4.9c3.1-0.1,6.1-0.1,9.1,0.4","M54.6,25.2c1,1,2,3,2,5.2c0,0.9-0.1,46.4-0.2,63.6c-0,2.9-0,5-0.1,6"],
"川":["M27.2,25.7c0.9,1.6,1.2,3.5,1.2,5.4C28.5,43.5,28.5,69,17.4,84.2","M53.8,23.6c0.9,0.9,1.4,2.4,1.4,3.9c0,0.6-0,28.5-0.1,41.7c-0,3.3-0,5.7-0.1,6.6","M85.6,15.6c1.1,1.1,1.8,2.6,1.8,4.2c0,0.7,0.2,46.9,0.1,66.1c-0,4.3-0.1,7.6-0.1,8.6"],
"前":["M33.5,14.5c3.3,2.1,8.6,8.5,9.5,11.7","M72.7,12c0.3,1.1,0.1,2.2-0.5,3.2c-2.1,3.4-6,8.7-8.6,11.3","M13.4,33.2c2.6,0.7,7.5,0.9,10.1,0.7c21.7-1.8,39.8-3.6,62.7-4.6c4.4-0.2,7,0.3,9.2,0.7","M24.6,45.5c1.1,1.3,1.6,2.9,1.6,4.2c0,3,0.1,28.6,0.1,40.6c0,3.2-0,5.5-0.1,6","M27,46.8c2.3-0.4,13.4-2.3,17.2-2.9c2.2-0.3,3.5,1.1,3.5,3.2c0,1-0.2,30.8-0.2,44.6c0,5.5-3.8,3-5.9,0.5","M27.6,60c5.7-0.8,13.6-1.8,18.6-2.3","M27.6,73.5c4.4-0.5,13.3-1.5,18.4-1.9","M62.3,47.6c1.2,1.2,1.8,2.7,1.8,4.6c0,8.9-0,15.1-0.1,18.6c-0,1.5-0.1,2.8-0.2,4","M78.8,39.2c1.3,1.3,2,2.9,2,5c0,14.6-0,42.9-0,47.9c0,8.6-6,1-7.5-0.2"],
"足":["M29.8,19c0.8,0.8,1.4,1.7,1.7,2.3c1.1,3.4,3.4,13.5,4.6,18.7c0.3,1.5,0.6,2.6,0.7,3","M31.6,19.6c12.1-1.9,34.1-5,40.3-5.1c2.9-0.1,4,2.4,3.7,3.9c-0.7,3.8-3.9,15.2-4.5,17.3","M37.2,40.7c7.1-0.4,20.8-2.5,31.5-3.7c1.7-0.2,3.3-0.1,4.9-0.3","M52.8,41c0.8,0.8,1.4,1.8,1.4,3.6c0,5.1,0.4,32.5,0.3,33.9","M55.8,59.2C56.9,59.2,66.2,57.8,73.5,56.5C75.1,56.3,76.5,56.2,77.8,56.2","M36.5,55c0.1,1.5,0.1,3-0.2,4.3c-2,7.8-10.2,24.1-17.8,30.9","M33.2,70.8C41.8,72.1,67,87.4,82,92.5c2.9,1,6.8,1.7,9.8,2"],
"多":["M45.8,11.9c0.2,1.1-0.2,2.3-0.7,3C42.5,19.2,37,26.3,28.5,31.2","M48.2,16.6c1.4,0.2,3.1,0.1,4.8-0.1c5.6-0.7,9.7-1.3,14.9-2.3c3.1-0.6,4.1,1.1,3,3.5c-4.5,9.7-24.8,31.4-44.3,37.7","M40,28.2c2.7,1.6,7,6.5,7.8,9","M58.5,42.2c0.2,1.5-0.1,2.8-0.5,3.6C55.2,52,48.8,59.5,33.8,68.5","M60.4,48.6c1.6,0.1,3,0.1,4.6-0.1c5.9-0.7,9.2-1.2,13.5-2c3.1-0.6,4.6,1.6,3.5,4.1c-5,10.8-23.6,34.9-54.7,48.2","M48.2,63c2.9,1.7,7.7,7.2,8.5,10"],
"大":["M19.4,48.2c1.5,0.5,5,0.9,7.6,0.5C41.1,46.5,63,43,77.2,42.4c2.7-0.1,4.9-0.1,7.3,0.3","M49.5,18c0.9,2.1,1,4.2,1,6.3C50,57,37.8,81.1,18,91.8","M49.5,46c9,10.5,28.5,36.2,37.5,43.3c3.1,2.4,5.6,3.8,7,4"],
"男":["M26.5,14.2c0.9,0.9,1.6,2,1.7,3c0.8,4.8,2.5,16.8,3.3,26c0.2,1.9,0.4,2.4,0.6,4.2","M29,15.9c11.4-1.4,41.2-4.6,49.6-4.7c3.9-0.1,5.4,1.5,4.9,5.3c-0.5,3.2-3.1,15.2-4.9,22.2c-0.4,1.6-0.8,3-1.4,4.2","M54,16c0.8,0.8,1,1.9,1,2.8c0,6.3,0.2,22,0.2,22.8","M31,30.8C45,29.1,57.1,28,80.5,26.3","M32.9,44.7c11.4-1.2,28.4-3,44.1-3.7","M20,61c2.1,0.7,4.6,0.8,6.8,0.5c13.5-1.5,42.2-5.7,51.9-6.9c5.3-0.7,6.9,1,5.7,6.3c-1.9,8.8-9,27.4-15.7,33.2c-5.1,4.5-7.4,2.1-9.7-0.9","M53.2,46.4c0.3,1.3,0.3,3-0.2,4.6C49.1,63.1,38,81.2,17.1,92.1"],
"中":["M19.9,36.9c1,1,1.7,2.2,2,3.6c1.1,5.7,2.6,13.1,4.2,23c0.3,1.7,0.6,4.4,0.8,6.3","M23.3,39.5C37.1,37.6,70.9,34,84,33.2c4.4-0.2,6,1.1,5.1,4.4c-1.5,5.7-5.6,20.2-6.1,22.1","M27.7,64.8C40.1,63.6,61.9,62.2,79,60.8c2.4-0.2,5.8-0.3,7.2-0.3","M52.5,11.5c1.4,1.4,2.2,3.5,2.2,5.1c0,0.9,0.1,56.6-0.1,76.7c-0,3.3-0.1,5.6-0.1,6.5"],
"長":["M34,14.8C35.2,16,36,18,36,19.5s0,33.5,0,35.8","M37.8,16c9.6-0.1,21.7-3.3,26.6-4.2c2-0.4,3.9-0.4,5.9,0.1","M37.2,29.5C48.1,28.2,57,27,64,25.7c2-0.4,3.8-0.2,5.2,0.1","M37.5,42.5c8.9-0.9,21.6-2.6,26.8-3.5c2-0.3,3.9-0.3,5.8,0","M10.9,58.2c3.1,0.9,6.4,0.7,9.6,0.3c19.7-2.4,44.9-6.1,65-7.6c3-0.2,5.7-0.1,8.6,0.4","M31.2,60.2c0.9,0.9,1.4,2.4,1.4,4c0,11.8-0.7,28.2-0.7,30.2s1.6,3.1,3.7,1.6c2.1-1.5,17.2-11.1,20-12.6","M76.5,55.2c0.2,1.2-0.3,2.5-1.1,3.4C73.5,61.2,69.6,65,64.6,68.8","M46.5,62.2c8.2,0,34.5,25.9,44.3,29.5C93.1,92.6,94.5,93,97,93.5"],
"天":["M21.6,24.8c1.8,0.5,5.1,0.4,6.9,0.2c14.6-1.5,35.2-4.2,50.1-5.2c3-0.2,4.8,0.2,6.3,0.5","M25.3,51.6c2.1,0.3,3.5,0.4,5.9,0.1c10.6-1.2,35.9-4.4,46-4.9c1.7-0.1,3.6,0,6,0.5","M50.3,26c0.7,1,1.3,3.4,1.3,5.4c-0.2,30.5-14.9,50.9-33.9,60.2","M50.1,51.4C58.7,60,75.1,78.5,86.6,87c2.3,1.7,4.4,3.1,7.9,4.2"],
"店":["M56.8,11.1c1.3,1.3,2,2.7,2,4.2c0,0.8,0.1,4.7-0.1,9.5","M25.6,27.2c2.6,0.8,4.7,0.7,6.4,0.5C48,26.5,63.1,24.8,84.3,23c2.8-0.2,4.4,0.3,5.8,0.5","M29,28.5c0.9,0.9,1.2,2,1.2,3.4C29.9,54.9,27.2,78.8,14.5,91","M57.9,32.9c0.9,0.9,1.6,2.6,1.6,4.1c0,3-0.2,27.9-0.2,32.8","M60.3,50.8c8.2-1,16.2-2,22.1-2.8c1-0.1,3,0,3.8,0.2","M39.5,71.7c1,1,1.4,1.6,1.6,3c1.2,6.5,2.2,13.2,3.2,20.2c0.2,1.2,0.3,2.4,0.5,3.5","M41.8,73.2c12.3-1.7,33-3.7,39.9-4.3c3.3-0.3,4.5,2.4,4.2,3.8c-1,4.7-3,13.2-4.4,18.9","M45.8,95.6C51.7,95,67.7,93.7,78,92.8c2-0.2,3.7-0.3,5.1-0.4"],
"電":["M34.7,16.2c2.3,0.7,4.8,0.2,7.1-0c6-0.8,16.1-2,23.5-2.8c2.2-0.2,4-0.1,6,0.1","M19.5,29.1c-0.2,5.5-1.9,11.7-3.2,17.3","M20.9,32.2C37.6,30.4,70,25.6,86.4,25.2c9.1-0.2,2.4,6-0.8,9.5","M50.9,17.3c1.1,1.1,1.8,2.5,1.8,3.8c0,4-0.2,17.1-0.2,23.7c-0,2.1-0,3.6-0,3.9","M32.8,36.5c3.4,0.5,8.1,2.1,10,3","M31.2,45c3.2,0.6,8.1,2.7,9.8,3.6","M65.5,33.5c3.7,0.8,7.8,2.4,9.3,3","M65.5,41.9c2.8,0.8,6.7,3.1,8.2,4.3","M25.9,55.9c0.9,1,1.1,1.5,1.2,2.9c0.5,4.6,2.5,21.8,2.5,22.2c0,0.4,0.2,1.9,0.4,2.8","M28,57.1c10.8-1,41.5-4.2,43.9-4.4c4.1-0.2,5.4,1.8,4.7,4.8c-0.3,1.3-2.4,9.9-4,17.7c-0.2,0.9-0.7,2.4-0.7,3","M29.5,68.3c7.4-1,36.2-3.5,44.1-3.8","M31,80.3C42.2,79,59.5,77.8,71.2,76.8","M48.4,57.6c1.1,1.1,1.4,2.8,1.4,4.8c0,4.8-0.1,12.8-0.1,18.9c0,12.8,1.5,14.5,20.5,14.5c19.2,0,20.2-2.8,20.2-10.8"],
"土":["M26.6,50.9c1.6,0.4,4.6,0.6,6.3,0.4C43.5,50,62.1,48,75.7,46.9c2.7-0.2,4.4,0.2,5.7,0.4","M52.2,17.4c1.2,1.2,2,3.1,2,4.6c0,10.2,0.1,61.1,0.1,63.4","M15.4,87.7c2.1,0.5,6,0.7,8.1,0.5C46,86.2,69,84.6,90.3,83.8c3.5-0.1,5.7,0.3,7.4,0.5"],
"東":["M30.6,25.2c2.4,0.6,4.9,0.5,7.2,0.2c8.2-0.9,22.7-2.7,32.4-3.6c2.4-0.2,4.5-0.1,6.8,0.2","M26.8,37.9c1,1,1.8,2,2.1,3.4c0.9,4.1,3.6,16,5,21.9c0.4,1.9,0.7,3.1,0.8,3.4","M29.6,39.3c14.7-2.1,34.5-4.4,48.2-5.5c2.9-0.2,4,2,3.5,4.2c-1.3,5.5-2.8,12.2-5.3,19.9c-0.5,1.6-1.1,3.3-1.7,4.9","M32.2,51.1c8.1-0.9,37.8-4.1,45.6-4.4","M35.8,64c9-1.1,28.4-2.7,38.3-3.2","M51.2,12.3c1.5,1.5,2.2,3.5,2.2,5.2c0,4.5,0.1,55.2-0.1,75.8c-0,3.7-0.1,5.3-0.1,6.2","M51.6,63.9c-0.2,1.9-0.8,2.8-1.3,3.5c-6.6,9.8-20.2,21.1-31.6,26.4","M55,64.4c7.5,7.2,21.8,17.5,29.8,22.2c2.8,1.6,6.1,3.5,9.3,4.1"],
"道":["M49.4,14.9c2.6,1.8,6.7,7.3,7.4,10.1","M77.2,12.5c0.1,0.8-0,1.7-0.4,2.4c-1.4,3.1-3.4,6.7-6.6,10.2","M42.1,32.6c1.8,0.5,5,0.4,6.7,0.2c10-1.1,25.9-2.9,36.8-3.2c2.9-0.1,4.8,0.1,6.1,0.4","M64.3,33.6c0.2,0.1-0.2,1.8-0.4,2c-1,1.9-2.1,4.5-4.5,7.1","M51.1,43.5c0.8,0.8,1.1,1.7,1.1,2.8c0,0.9-0.1,23-0.1,31.9c0,2.1,0,3.5,0.1,3.7","M53,45.1c6.2-0.7,22.7-2.8,24.6-2.9c2-0.1,3.4,0.6,3.4,2.8c0,1.1-0.6,23.4-0.8,32.2c-0.1,2-0.1,3.3-0.1,3.4","M52.9,55.9c6.1-0.4,20.9-2.1,26.6-2.3","M53.1,67.7c6.8-0.5,19.5-1.8,26.1-1.8","M53.4,79.2c5.1,0,18.7-1.1,25.3-1.1","M19.8,20c3.4,1.8,8,6.1,9.5,8.8","M13,51.5c2.2,0.9,3.8,0.4,4.8,0.2s9-3.5,10.5-3.9c3-0.8,4.2,0.2,2.4,3c-6.6,10.4-6.8,8.5-0.1,14.4c2.4,2.1,2.1,3.5-0.6,5.5C25.5,74,21.8,76.2,17.5,79","M12.5,81.7c3.1-0.5,9.2-0.9,14-0.7c7.2,0.2,31.1,8.2,35.7,9.5C74.6,93.8,81.6,95.5,91,96"],
"読":["M22.4,14.8c2.2,1.6,5.8,6.7,6.4,9.2","M10.4,33.1c1.6,0.5,3.6,0.3,5.3,0.1c6-0.8,13.5-1.4,20.1-2.4c1.5-0.2,3.1-0.4,4.6-0.2","M16.2,46.3c1.2,0.4,2.7,0.2,3.9-0c4-0.6,8.3-1.2,11.6-2c1.4-0.3,3.3-0.6,4.7-0.6","M16.7,58.6c1,0.3,2.5,0.1,3.5,0c3.8-0.4,9.6-1.2,12.6-1.8c1.4-0.3,2.9-0.5,4.2-0.1","M15.6,70.4c0.7,0.6,1.1,1.4,1.1,2.3c0.8,3.8,1.7,9.8,2.5,15.1c0.2,1.1,0.3,2.1,0.5,3","M17.8,72c6.1-0.9,11.6-1.7,17.4-2.7c1.7-0.3,2.7,1.3,2.5,2.6c-0.8,4.5-1.6,6.9-2.9,12.8","M20.5,88.3c4.1-0.5,7.8-1.2,12.8-1.9c0.9-0.1,1.9-0.3,2.9-0.4","M46.4,26.7c2.3,0.6,4.7,0.4,7,0.1c10-1.1,21.8-2.2,29.8-3.1c2.4-0.2,4.4-0.2,6.7,0.1","M65.8,13.2c1.1,1.1,1.6,2.1,1.6,3.2c0,8.5-0.1,17-0.2,20.5","M52.5,38.6c2.2,0.4,4.2,0.3,6,0.1C64,38,71.2,37.1,78,36.5c1.6-0.1,3.6-0.3,5.2,0","M46.1,48.1c-0.1,3.9-1.7,12-2.6,14.3","M47,50c11.4-1.3,28-3.7,41.4-4.3c9.2-0.4,0.4,7.1-0.7,8.3","M59.5,59.2c0.5,1.5,0.7,3.1,0.3,4.8c-2.8,11.6-6.5,22.9-15.3,30.6","M71.6,56.3c1.1,1.2,1.6,2.7,1.7,4.4c0.1,4.6-0.1,17-0.1,24.6c0,9.5,0.8,10.5,11.3,10.5c11,0,11.4-1,11.4-7.3"],
"南":["M27.4,28.2c1.8,0.4,4.2,0.5,7.2,0.2c11.5-0.9,28.4-3.2,40.6-3.7c3-0.1,4.9-0.2,6.8,0","M52.4,10.8c0.9,0.9,1.6,2.9,1.6,4c0,7.3,0,19.5,0,28.5","M20.2,45.8c1.2,1.2,1.9,2.7,2,5c0.2,4.1,0.8,27,1.1,38c0.1,3.2,0.1,5.5,0.1,6","M22.8,47.6c16.3-1.8,59.3-6.3,61-6.3c5,0,6.2,1.6,6.2,6.8c0,5.2-0.2,37.3-0.2,43c0,7.7-3.5,6.5-9.5,0.9","M38.5,49.4c2.6,1.7,6.7,7.1,7.3,9.8","M66.2,45.5c0.1,0.9-0.1,1.8-0.4,2.6c-0.8,2.7-2.8,6.9-5.3,9.7","M34.8,61.7c1.8,0.4,4.5,0.6,6.4,0.4c9.1-0.8,18.6-1.5,27.6-2.4c3-0.3,4.8-0.3,6.3-0.1","M33.1,74.2c1.8,0.5,4.5,0.8,6.4,0.7c10.7-0.6,22.7-1.9,31-2.7c3-0.3,4.8-0,6.3,0.2","M53.5,62.5c0.8,0.8,1,2.1,1,3.5c-0,6.2-0.1,18.5-0.2,25.3c-0,2.2-0,3.8-0,4.5"],
"二":["M25.2,32.4c1.8,0.4,4.8,0.6,6.5,0.4c10.8-1.1,28.8-3.4,41.2-3.8c3-0.1,4.7,0.2,6.2,0.4","M12,80.8c2.4,0.5,6.7,0.7,9.1,0.5c23.8-1.8,45-4.1,67.5-4.7c4-0.1,6.3,0.2,8.3,0.5"],
"日":["M31.5,24.5c1.1,1.1,1.7,2.8,1.7,4.8c0,1.6-0.2,38.1-0.1,53.5c0,3.8,0.1,6.3,0.1,6.8","M33.5,26c0.8-0.1,37.7-3,40.8-3.2c3.2-0.2,5,1.8,5,4.2c0,4-0.2,40.8-0.2,56c0,3.5,0,5.7,0,6","M34.2,55.2c7.8-0.5,35.9-2.5,44.1-2.8","M34.2,86.5c10.5-0.8,34.1-2.1,43.8-2.2"],
"入":["M54.8,48.8c-0.5,2-1.1,3.2-2.1,4.6C44.2,65.8,28,81.4,14.5,88","M36.5,20c8.2,1.4,15.1,34,48.8,62.1c2.7,2.3,5.6,4.8,9.4,6.4"],
"年":["M40,11.9c0.2,1.6-0,2.9-0.8,4.5c-2.5,4.8-6.9,11.4-15.9,19.6","M39.1,23.6c2.2,0.4,4.4,0.2,5.8,0c11.7-1.3,21.3-2.9,33.2-4.1c2.3-0.2,4.2,0,5.3,0.3","M30.1,43.6c1.4,0.3,3.9,0.5,5.2,0.3c10.9-1.1,28.5-3.4,40.8-4.3c2.3-0.1,3.6,0.2,4.8,0.3","M33.8,44.5c1,1.2,1,2,1,3.5C34.8,52.3,35,65.3,35,66.2","M13.9,67.7c2,0.5,5.6,0.7,7.6,0.5c20.2-2,36.4-4.6,66.7-5.3c3.3-0.1,5.3,0.2,6.9,0.5","M56.6,25.5c1.1,1.1,1.8,3.5,1.8,4.9c0,0.9-0.1,44.3-0.1,61.6c-0,3.1-0,5.4-0.1,6.4"],
"買":["M20.5,14.6c0.5,0.5,1.4,1.6,1.7,2.4c1.1,4.2,1.5,6.9,2.4,11.9c0.2,1.1,0.4,2.3,0.6,3.3","M23.2,16.2c15.2-1.4,58.1-3.7,64-4.2c2.7-0.2,4.1,1.4,3.3,4c-1.1,3.4-1.8,5.6-3.6,10.4c-0.4,1-0.9,2-1.3,2.9","M43.2,16.5c0.8,0.8,0.7,1.2,0.8,2.3c0.6,3.6,1.2,7.5,1.4,9.2","M66.2,14.5c0.5,0.8,0.4,2,0.3,3c-0.5,4.4-0.8,6.6-1.3,9.2","M26.3,30.6c8.8-0.7,51.2-3.5,59.2-3.6","M34.7,38.9c1.1,1.1,1.6,2.8,1.6,4c0,1.2,0.1,32.7,0.1,33.3s-0.1,2.5-0.1,3.8","M37,40.8c8.2-0.6,32-3,34.8-3c2.9,0,4.2,1.3,4.2,3.7c0,2.4-0.1,19.9-0.1,33.1c0,1.4,0,2.9,0,4.3","M37.5,52.4c6-0.3,31.4-2.4,37.2-2.4","M37.5,64.8C46.2,64,65,62.5,74.6,62.1","M37.8,76.9c8.2-0.5,27.5-1.7,36.9-2","M43.8,83c0.2,1.5-0.4,2.8-1.5,3.8C38.8,90,30.5,95.5,21.5,99","M69.8,84C75,87.9,80.4,94.4,82.5,98.5"],
"白":["M55,13c0.4,1.5,0,3.2-0.6,4.3C51.3,22.9,46,31.1,36.8,40.2","M25.5,40.5c1.1,1.1,1.6,2.8,1.6,4.6c0,1.6,0.9,32.5,1.3,47.1c0.1,2.6,0.1,4.7,0.2,6","M28.3,44c14-1.7,39.1-4.5,49.7-5.5c5.2-0.5,7.4,0.8,7.1,5.4c-0.6,9.1-2.1,30.3-3.3,46.9c-0.2,2.4-0.3,4.7-0.5,6.6","M29.1,67.4C42.2,66,72.4,63.6,82.6,63.4","M29.7,94.5C43,93.8,66.6,92,80.2,91.4"],
"八":["M37.2,45c0.3,1.5,0.2,3.2-0.9,5.5c-4.2,9-11.5,20.4-24.1,32","M48,27.2c9.4,0.2,21.1,30,37.3,45.7c3.8,3.7,6.7,5.7,10,7"],
"半":["M26,22.6c3.9,2.4,10.1,9.9,11,13.6","M82.8,18.8c0.2,1.2-0.4,2.2-1,3.2c-2.6,4-7.2,8.8-12.6,12.9","M28.3,48.6c1.8,0.4,5.1,0.2,6.8,0c10.6-1.1,29.1-3,38.5-3.7c3-0.2,4.8-0.2,6.2,0","M13.5,67.2c2.2,0.9,6.8,1,9.2,0.8c18.3-1.9,40.4-3.6,62.6-4.4c4-0.1,6.4,0.2,8.4,0.5","M52.7,11.5c1.2,1.2,1.9,3.2,1.9,4.4c0,7.6,0.1,54.4,0.1,75.1c0,3.2-0.1,5.5-0.1,6.5"],
"百":["M16.1,20.2c2.2,0.5,6.3,0.8,8.5,0.5c21.5-2,41.9-4.4,59.2-5c3.7-0.1,5.9,0.3,7.8,0.5","M52.3,21.8c0.2,1.4,0.2,2.5-0.4,3.9c-1.6,4.2-4.8,9.2-8.7,14.7","M30.8,42.8c1,1,1.6,2.5,1.7,4.2c0.4,8.7,1,32.9,1.2,43.7c0.1,2.5,0.1,4.1,0.1,4.5","M33.5,44.8c10.3-1.4,35.7-4.4,38.8-4.6c3.1-0.2,4.9,1.2,4.9,4.2c0,4.5-0.7,32-0.9,44.1c-0.1,3-0.1,5-0.1,5.5","M34.1,67c10.2-1.1,32.1-3.2,41.4-3.6","M35,92.9c8.8-0.9,30.5-2.1,40.1-2.4"],
"父":["M38.5,18.2c0.4,1.4,0.1,2.9-0.6,4.2C32,33.9,26.3,39.1,18.8,45.6","M69.4,19.5c7.2,4,14.3,9.7,18.9,15.5","M67.7,39.7c0.6,1.6,0.3,3.8-0.4,5.9C60.6,64.9,48,80.2,23,90.2","M34.2,47c4.8,0,29,25.4,46,37c3.5,2.4,7.4,4.5,11.5,5.8"],
"分":["M41.1,19.4c0.2,1.2-0.4,3-1.1,4.1C34.3,32.7,27.1,40.6,13,51.2","M54.7,13.8c7.6-0.1,20.7,19.2,29.4,25.9c3.1,2.4,6,4,10.4,5.3","M29.4,55.4c2.4,0.8,5,0.8,7.4,0.4c11.1-1.7,28.9-5.3,34.1-5.8c3.7-0.3,5.1,1.5,4.9,3.8c-0.5,6-5.9,29-10.5,36.3c-5,8-5.7,4.2-9.8-0.5","M49.1,57.2c0.1,1.5,0.1,2.7-0.6,4.1C43.5,72.5,35.8,82,22.5,90.8"],
"聞":["M16.1,18c0.9,0.9,1.5,2.2,1.5,3.2c0,0.8-0,48.5-0.2,66.3c-0,3.2-0.1,5.4-0.1,6.2","M19,19.6c6.9-1.2,18.5-3.1,21.1-3.4c1.9-0.2,3,0.8,3,2.5c-0,1.8-0.6,10.5-1.4,20c-0.1,1-0.1,2-0.1,2.7","M18.8,30.4c6.9-1.1,15.8-2.5,22.4-2.9","M17.9,42.6C26.2,41.2,33,40,40.4,39.4","M66.2,14.2c0.7,0.7,1.2,1.8,1.2,2.9c0,0.6,0.1,13.2,0.2,19.1c0,1.7,0,2.8,0,2.9","M68.5,16.1c6.9-1.1,19.3-3.3,21.2-3.4c2-0.1,3.6,1.4,3.6,3c0,18.8-0.3,60.3-0.3,73.9c0,11.1-6.4,2.1-8.2,0.2","M68.6,25.9c5.2-0.7,18.2-2.4,23-2.7","M69.1,36.8c6.4-0.8,15.1-2,22.1-2.5","M33.5,51.2c1.7,0.3,4,0.2,5.7,0.1c9.6-1.1,20.2-3,30.7-4c2.8-0.3,4.6-0.1,6,0.1","M42.7,53c0.9,0.9,1.3,2.3,1.3,3.5S44,79.3,44,83.8","M45.1,61.4c4.5-0.4,13.7-2,19.8-2.4","M44.8,71.7c5.7-0.7,12.3-1.9,20.1-3","M32.5,85.1c1,0.9,2.2,1.2,3.2,0.9c4.9-1.4,28.2-7.8,34.8-9.4","M64.8,49.7c0.6,0.6,1.1,1.7,1.1,3c0,0.7,0.1,27.6,0.1,39.1c0,1.9,0,3.4,0,4.2"],
"母":["M34.8,19.4c1.1,1,1.7,3.4,1.4,6.1c-1.5,12.6-8.2,32.3-13,44.1c-1.5,3.6-0.4,5.3,3.6,5.2c11.4-0.2,27.5,2.1,40.7,7.2c5,1.9,9.5,4.3,13.2,7","M37.3,22.1c4.8,0.6,13.8-1.3,39.2-6.1c4-0.8,5.9,0.8,5.5,4.2c-2.2,18.6-7,49-16.1,69.2c-3.4,7.5-9.9,1.7-11.4,0","M49,28.5c3.9,2,10,8.2,11,11.2","M45.2,57.6c3.8,2,9.8,8.1,10.8,11.1","M9.9,51.5c2.2,0.6,6.3,0.9,8.5,0.6C46.8,49,67.1,47,90.7,46.1c3.7-0.1,5.9,0.3,7.7,0.6"],
"北":["M13.2,48.8c2.6,0.5,3.5,0.5,6.1,0.2c3.8-0.4,14.1-3.4,17.6-3.8","M37.2,21.5c1.2,1.2,2,3.2,2,4.8c0,1,0.2,48,0.2,50.8","M12.8,88.8c1.9,1.1,4.3,0.9,6.5-0.2C32.5,81.8,36.5,80,43.5,76.2","M90.2,33c-0.2,1.8-1.1,3.3-2.2,4.1C82.1,41.6,73.8,46.5,65,49.8","M60.4,19.5c1.4,1.5,1.9,3.2,1.9,5.3c0,1.1-0.3,33.7-0.3,47.7c0,14,2,15.8,17.2,15.8c15.5,0,16.5-1.5,16.5-12.5"],
"本":["M20.5,33.5c1.9,0.6,4.9,1.1,8.1,0.8C42.4,32.9,66,30.8,79.6,30c3.2-0.2,7.2,0.2,9.2,0.5","M52.1,11.1c1.2,1.2,2,3.2,2,5c0,0.8,0,57.2-0,76.8c-0,4-0,6.4-0,6.6","M51.8,33.5c0,1-0.4,2.2-1.3,3.9C43.6,50.2,30.1,65.5,13.2,75.5","M54.8,35.5c4.9,5.7,23.5,23.3,32.9,31.3c2.6,2.2,5.2,4.4,8.5,5.2","M33.9,73.9c1.5,0.5,2.7,0.8,5.3,0.6c9.9-0.6,21.2-2.1,28-3c1.9-0.2,3.6-0.3,6-0"],
"毎":["M44.1,10.6c0.1,1.4-0,2.5-0.5,3.8c-2.2,5.8-9.4,16.7-16.8,22.3","M43.8,23c1.7,0.1,3.7,0,4.7-0c6.9-0.5,19.9-3,27.7-4.4c2.1-0.4,3.7-0.4,5.8-0.1","M41.5,34.9c1.1,0.9,2,4,1.4,6.3C40.2,51.5,33.2,67,29.4,72.7c-2,3-0.5,4.6,1.6,4.6c12,0.3,25.1,1.9,38,5.7c5.9,1.8,11.3,4.6,15.8,7.9","M44.3,37.3c9.2-1.1,22.1-2.6,28.6-3.3c3.9-0.5,6.4,2,6.1,5.1c-1.4,17.5-4.8,42.5-11.3,56.1c-3,6.2-6.5-1.1-7.5-2.3","M58.7,39.5c0.5,1,0.8,2.7,0.5,4c-1.5,8.5-7.1,27-9.9,35","M10.9,59c2.5,0.6,7,0.5,9.4,0.3c21.1-1.5,44.8-3.4,69.3-3.9c4.1-0.1,6.6,0.3,8.6,0.5"],
"万":["M14.4,24.7c2.3,0.5,6.5,0.8,8.8,0.5c21.6-2.3,44.4-5.6,64.9-6c3.8-0.1,6.1,0.3,8,0.5","M51,41.5c1.4,0.7,3.2,1.4,5.2,1.7c7.3,1.1,17.1,1.9,22.6,1.5c4.6-0.4,6.4,1.1,5.2,4.7C77.9,68,72.8,78.8,63.9,90.4c-7.6,10-10.1,3.2-12.6,0.2","M51.8,25.5c0.5,2,0.2,3.8-0.2,5.9C49,43.8,34.8,73.4,13.6,88"],
"名":["M54.2,12.6c0.3,1.6-0.1,3-0.7,4.2c-3.5,7.1-13.3,19.3-26,27.5","M53.2,24.2c0.9,0.5,1.9,0.5,3.3,0.4c4.4-0.4,12-2.5,17.8-4.1c4.2-1.2,5.5,1,4.4,3.5C72.2,39.4,43.9,69.6,16,77.5","M43.6,40.9c3.6,2,8,6,9.7,9.6","M42,67.8c0.9,0.9,1.6,2.2,1.8,3.3c0.5,2.8,2.1,14.4,3,20.9c0.3,2.1,0.5,3.7,0.6,4.2","M44.5,69.5c10.8-1.4,32.4-4.4,38-4.5c2.8-0.1,4.1,1.6,3.2,4.6c-1.1,4.1-3.5,14-4.6,20.4","M48,94c7.3-0.6,19.6-1.6,29.5-2.4c2.2-0.2,4.2-0.3,6-0.3"],
"木":["M19.5,39.9c2.5,0.6,5.2,0.8,8,0.6C40.8,39.4,63,36.5,79.8,36.1c2.8-0.1,4.5,0.1,7.3,0.5","M51.8,10.5c1.2,1.2,2,3,2,5c0,8.7,0,55.1-0.1,74.8c-0,4.2-0.1,7.2-0.1,8.2","M50.8,39.5c0,1.1-0.6,2.4-1.4,4C41.8,57.5,26.7,73.9,15.8,80.2","M54.5,39c4.6,6,23,25.8,31.8,34.6c2.3,2.3,4.6,4.4,7.5,5.6"],
"目":["M29.8,19.1c1.4,1.4,1.9,3.2,1.9,5.5c0,1.8,0.2,42.4,0.1,60.2c-0,4.9-0.1,8.1-0.1,8.4","M32.5,21.4c10.9-1.2,38.3-4.1,41.4-4.4c3.2-0.3,5.5,1.2,5.5,4.2c0,8.9-0.3,39.9-0.3,64.8c0,3,0,3.8,0,6","M33,43.6c12.4-1.5,34.8-3.5,45.2-4.1","M32.9,66C44.2,65,66,62.9,77.7,62.6","M33,90.5c9.8-0.5,33.2-2.5,44.8-2.5"],
"友":["M17.9,37.2c2.1,0.5,5.8,0.6,7.9,0.3c17.5-2.4,36-4.4,54.6-5.5c3.5-0.2,5.7,0,7.5,0.3","M48.2,14.1c0.5,2.1,0.5,4.3,0.3,6.7C47,38,33,72.5,15.5,85.2","M42.7,54.9c1.1,0.3,2.5,0.3,3.6,0.1c6.9-0.9,16.6-3.2,22.4-4.9c3.5-1,4.6,1.4,3.1,4.5C66.5,65.6,48.1,87.8,24,96.5","M41.2,63.5c5.2,0.5,27.5,18.6,40.9,26.4c3.2,1.8,6.7,3.8,10.3,4.4"],
"来":["M25.5,28.3c1.6,0.4,4.6,0.5,6.2,0.4c16.3-1.5,27-3.5,43.7-3.7c2.7-0,4.3,0.2,5.7,0.4","M30.1,37.6c2.9,2.1,7.2,7.9,7.9,11.1","M74.5,33c0.1,1-0.1,1.9-0.6,2.8c-1.3,3-4.7,7.8-9.1,10.9","M16.6,57c2.3,0.5,4.9,0.7,8.4,0.5c14.8-1,39.1-3.5,58-4.2c3.5-0.1,6.3,0.2,8.6,0.5","M51.7,10.8c1.3,1,2.2,2.8,2.2,4.5c0,0.9,0.1,59-0.2,78c-0,2.8-0.1,4.7-0.1,5.5","M49.8,56.5c0,1.5-0.4,2.5-0.8,3.1C42.4,70.5,29,83.8,15.8,90.5","M55,56.2c4.4,3.9,19.8,19,29.7,26.3c2.8,2.1,6.5,4.5,10,5.2"],
"立":["M51.5,15c1.4,1.4,2.2,3.2,2.2,5.8c0,4.1,0,9.6,0,13.7","M22,37.9c2.6,0.5,4.8,0.3,7,0.2c11.4-0.9,36.1-3.4,50.6-4.3c2.4-0.1,4.9-0,6.9,0.4","M32,49c4.8,9.8,8.2,22.5,9.5,31.5","M74,39c0.8,1.4,0.8,3.3,0.5,4.5c-2.9,11.1-8.5,30.4-12.8,42","M15.2,88.8c2.3,0.5,5.9,0.5,7.8,0.4c18.3-1.3,40.3-1.9,64.8-2.8c3.2-0.1,6.1,0.1,8.5,0.9"],
"六":["M51.9,17.5c1.8,1.8,2.7,3.5,2.7,6.5c0,6.5,0.1,9.2,0.1,14.3","M13.5,42.1c3.3,0.7,7.1,0.9,9.9,0.6c21.6-1.9,41.8-5,61.4-5.5c4.8-0.1,7.5,0.3,11.1,1.1","M38.1,58.6c0.5,1.4,0.4,3.7-0.5,5.3C33.4,71.4,24,82.4,15.4,88.8","M70.2,59.9c10,8.6,18.2,18.5,23.2,29"],
"話":["M25,14c2.4,1.5,6.1,6.2,6.7,8.5","M11.4,32.8c1.4,0.4,3.1,0.3,4.5,0.2c8.3-0.7,16.9-1.9,23.6-2.8c1.3-0.2,3.2,0.1,3.9,0.2","M17.8,47.1c1.1,0.3,2.1,0.3,3.2,0.3c4.1-0.2,10.7-1.6,14.4-2c1.3-0.1,2.7-0.1,4-0.1","M18.6,59.3c1.2,0.4,2.8,0.1,4,0.1c3.7-0.2,8.4-0.8,12.9-1.4c1.4-0.2,2.9-0.3,4.3-0.1","M17.4,71.9c0.8,0.7,1.3,1.8,1.5,2.9c0.7,4.6,1.4,8.3,2.2,13.2c0.2,1.3,0.4,2.6,0.6,3.8","M19.6,73.5c6.7-1.1,13.3-2.8,19.5-3.7c1.9-0.3,3,1.3,2.7,2.5c-0.9,4.2-2.5,8.2-4,14.1","M22.5,89.5c4.8-0.6,8.9-1.2,14-1.7c0.9-0.1,1.9,0,3-0.1","M81.8,13.8c-0.1,1.2-0.8,2.4-1.7,3.1c-4.8,3.7-15.3,9.9-29.3,14.9","M45.4,45.8c1.6,0.3,4.4,0.6,6.7,0.3C62.8,44.9,76.4,43.1,91,42.2c2.3-0.1,4.5-0,6.8,0.3","M68.9,27.2c1.4,1.4,1.9,3.1,1.9,4.9c0,1.4-0.2,28.2-0.2,35.2","M52.1,67.8c0.9,1.2,1.2,1.8,1.4,2.3c1.4,6.2,2.1,12.3,3.1,20.3c0.1,1.1,0.3,2.3,0.4,3.5","M54.6,69.3c12.9-1.4,25.4-2.7,32.7-3.3c2.9-0.2,3.8,2.4,3.4,3.8c-1.5,4.9-3,11.6-5,18.4","M56.6,91.7c7.5-0.6,17-1.1,27.1-1.9c1.4-0.1,2.8-0.2,4.1-0.3"]
},
"rad":{"安":40,"一":1,"飲":184,"右":30,"雨":173,"駅":187,"円":13,"下":1,"何":9,"火":86,"花":140,"会":9,"外":36,"学":39,"間":169,"気":84,"休":9,"魚":195,"金":167,"九":5,"空":116,"月":74,"見":147,"言":149,"古":30,"五":7,"午":24,"後":60,"語":149,"口":30,"校":75,"行":144,"高":189,"国":31,"今":9,"左":48,"三":1,"山":46,"四":31,"子":39,"時":72,"耳":128,"七":1,"社":113,"車":159,"手":64,"週":162,"十":24,"出":17,"書":73,"女":38,"小":42,"少":42,"上":1,"食":184,"新":69,"人":9,"水":85,"生":100,"西":146,"先":10,"千":24,"川":47,"前":18,"足":157,"多":36,"大":37,"男":102,"中":2,"長":168,"天":37,"店":53,"電":173,"土":32,"東":75,"道":162,"読":149,"南":24,"二":7,"日":72,"入":11,"年":51,"買":154,"白":106,"八":12,"半":24,"百":106,"父":88,"分":18,"聞":128,"母":80,"北":21,"本":75,"毎":80,"万":1,"名":30,"木":75,"目":109,"友":29,"来":75,"立":117,"六":12,"話":149,"悪":61,"暗":72,"以":9,"意":61,"医":23,"員":30,"引":57,"院":170,"運":162,"映":72,"英":140,"遠":162,"屋":44,"音":180,"夏":35,"家":40,"歌":76,"画":102,"回":31,"海":85,"界":102,"開":169,"楽":75,"寒":40,"漢":85,"館":184,"顔":181,"帰":50,"起":156,"急":61,"究":116,"牛":93,"去":28,"京":8,"強":57,"教":66,"業":75,"近":162,"銀":167,"区":23,"兄":10,"計":149,"軽":159,"建":54,"犬":94,"研":112,"県":109,"験":187,"元":10,"光":10,"好":38,"工":48,"広":53,"考":125,"合":30,"黒":203,"菜":140,"作":9,"産":100,"仕":9,"使":9,"始":38,"姉":38,"市":50,"思":61,"止":77,"死":78,"私":115,"紙":120,"試":149,"事":6,"字":39,"持":64,"自":132,"室":40,"質":154,"写":14,"者":125,"借":9,"弱":57,"主":3,"首":185,"秋":115,"終":120,"習":124,"集":172,"住":9,"重":166,"春":72,"所":63,"暑":72,"乗":4,"場":32,"色":139,"心":61,"森":75,"真":109,"親":147,"進":162,"図":31,"世":1,"正":77,"声":33,"青":174,"赤":155,"切":18,"説":149,"洗":85,"早":72,"走":156,"送":162,"族":70,"村":75,"太":37,"体":9,"待":60,"貸":154,"代":9,"台":30,"題":181,"短":111,"知":111,"地":32,"池":85,"茶":140,"着":109,"昼":72,"注":85,"朝":74,"町":102,"鳥":196,"通":162,"低":9,"弟":57,"転":159,"田":102,"都":163,"度":53,"冬":15,"答":118,"頭":181,"働":9,"動":19,"同":30,"堂":32,"特":93,"肉":130,"売":33,"発":105,"飯":184,"病":104,"品":30,"不":1,"風":182,"服":74,"物":93,"文":67,"別":18,"便":9,"勉":19,"歩":77,"方":70,"妹":38,"味":30,"民":83,"明":72,"問":30,"門":169,"夜":36,"野":166,"薬":140,"有":74,"夕":36,"曜":72,"洋":85,"用":101,"理":96,"旅":70,"料":68,"力":19,"林":75,"政":66,"議":149,"連":162,"対":41,"部":163,"党":10,"内":13,"相":109,"定":40,"選":162,"米":119,"実":40,"関":169,"決":85,"全":11,"表":145,"戦":62,"経":120,"最":73,"現":96,"調":149,"化":21,"当":58,"約":120,"法":85,"性":61,"的":106,"要":146,"制":18,"治":85,"務":19,"成":62,"期":74,"公":12,"協":24,"取":29,"和":30,"機":75,"平":51,"総":120,"加":19,"受":29,"領":181,"続":120,"設":149,"保":9,"改":66,"数":66,"記":149,"初":18,"指":64,"権":75,"支":65,"第":118,"結":120,"点":86,"報":32,"済":85,"府":53,"活":85,"原":27,"共":12,"得":60,"解":148,"交":8,"資":154,"予":6,"向":30,"際":170,"査":75,"勝":19,"面":176,"委":38,"告":30,"軍":159,"反":29,"判":18,"認":149,"参":28,"利":18,"組":120,"案":75,"信":9,"在":32,"件":9,"団":31,"側":9,"任":9,"求":85,"次":76,"昨":72,"論":149,"官":40,"増":32,"係":9,"感":61,"情":61,"投":64,"示":113,"変":34,"打":64,"基":32,"各":30,"島":46,"直":109,"両":1,"革":177,"価":9,"式":56,"確":112,"果":75,"勢":19,"減":85,"容":40,"必":61,"応":61,"演":85,"歳":77,"争":6,"談":149,"能":130,"無":86,"再":13,"位":9,"置":122,"流":85,"格":75,"疑":103,"過":162,"局":44,"放":66,"税":115,"検":75,"常":50,"状":94,"球":96,"営":30,"職":128,"与":1,"供":9,"可":30,"役":60,"構":75,"割":18,"身":158,"費":154,"付":9,"由":102,"比":81,"難":172,"防":170,"補":145,"優":9,"夫":37,"収":29,"断":69,"石":112,"違":162,"消":85,"境":32,"神":113,"番":102,"規":147,"術":144,"展":44,"導":41,"備":9,"宅":40,"害":40,"配":164,"氏":83,"統":120,"派":85,"策":118,"提":64,"挙":64,"企":9,"裁":145,"証":149,"援":64,"施":70,"護":149,"態":61,"鮮":195,"視":147,"幹":51,"宮":40,"衛":144,"監":108,"審":40,"義":123,"訴":149,"株":75,"姿":38,"閣":169,"衆":143,"影":59,"撃":64,"核":75,"融":142,"票":113,"渉":85,"響":180,"推":64,"請":149,"士":33,"討":149,"攻":66,"督":109,"催":9},
"rname":{"1":["一","satu"],"2":["丨","garis vertikal"],"3":["丶","titik"],"4":["丿","sabetan miring"],"5":["乙","kait/ikan"],"6":["亅","kait vertikal"],"7":["二","dua"],"8":["亠","atap kecil"],"9":["人","manusia"],"10":["儿","kaki orang"],"11":["入","masuk"],"12":["八","delapan"],"13":["冂","batas terbuka"],"14":["冖","penutup"],"15":["冫","es/beku"],"17":["凵","wadah"],"18":["刀","pisau"],"19":["力","tenaga"],"21":["匕","sendok"],"23":["匸","kotak tersembunyi"],"24":["十","sepuluh"],"27":["厂","tebing/jurang"],"28":["厶","rahasia/pribadi"],"29":["又","tangan kanan"],"30":["口","mulut"],"31":["囗","batas/pagar"],"32":["土","tanah"],"33":["士","pria terpelajar"],"34":["夂","langkah turun"],"35":["夊","langkah pelan"],"36":["夕","senja"],"37":["大","besar"],"38":["女","wanita"],"39":["子","anak"],"40":["宀","atap rumah"],"41":["寸","jengkal"],"42":["小","kecil"],"44":["尸","angkar"],"46":["山","gunung"],"47":["巛","aliran sungai"],"48":["工","kerja"],"50":["巾","kain"],"51":["干","kering"],"53":["广","atap luas"],"54":["廴","langkah panjang"],"56":["弋","panah bertali"],"57":["弓","busur"],"58":["彐","moncong babi"],"59":["彡","bulu/rambut"],"60":["彳","langkah kecil"],"61":["心","hati"],"62":["戈","tombak"],"63":["戶","pintu"],"64":["手","tangan"],"65":["支","cabang"],"66":["攴","pukulan tongkat"],"67":["文","tulisan/pola"],"68":["斗","ayungan takar"],"69":["斤","kapak"],"70":["方","persegi/arah"],"72":["日","matahari"],"73":["曰","dikatakan"],"74":["月","bulan"],"75":["木","pohon"],"76":["欠","kurang"],"77":["止","berhenti"],"78":["歹","tulang/mati"],"80":["毋","jangan"],"81":["比","membanding"],"83":["氏","klan/suku"],"84":["气","uap/udara"],"85":["水","air"],"86":["火","api"],"88":["父","ayah"],"93":["牛","sapi"],"94":["犬","anjing"],"96":["玉","permata"],"100":["生","hidup"],"101":["用","pakai"],"102":["田","ladang"],"103":["疋","helai kain"],"104":["疒","sakit"],"105":["癶","langkah terbalik"],"106":["白","putih"],"108":["皿","piring/wadah"],"109":["目","mata"],"111":["矢","panah"],"112":["石","batu"],"113":["示","altar/roh"],"115":["禾","padi"],"116":["穴","gua/lubang"],"117":["立","berdiri"],"118":["竹","bambu"],"119":["米","beras"],"120":["糸","benang"],"122":["网","jaring"],"123":["羊","kambing"],"124":["羽","bulu sayap"],"125":["老","tua"],"128":["耳","telinga"],"130":["肉","daging"],"132":["自","sendiri/hidung"],"139":["色","warna"],"140":["艸","rumput"],"142":["虫","serangga"],"143":["血","darah"],"144":["行","jalan/pergi"],"145":["衣","pakaian"],"146":["襾","penutup barat"],"147":["見","lihat"],"148":["角","tanduk"],"149":["言","kata"],"154":["貝","kerang"],"155":["赤","merah"],"156":["走","lari"],"157":["足","kaki"],"158":["身","tubuh"],"159":["車","kendaraan"],"162":["辵","jalan berjalan"],"163":["邑","kota"],"164":["酉","tempat minuman"],"166":["里","kampung"],"167":["金","emas/logam"],"168":["長","panjang"],"169":["門","gerbang"],"170":["阜","bukit"],"172":["隹","burung berekor pendek"],"173":["雨","hujan"],"174":["靑","biru-hijau"],"176":["面","wajah"],"177":["革","kulit"],"180":["音","bunyi"],"181":["頁","halaman/kepala"],"182":["風","angin"],"184":["食","makan"],"185":["首","kepala"],"187":["馬","kuda"],"189":["高","tinggi"],"195":["魚","ikan"],"196":["鳥","burung"],"203":["黑","hitam"]}
};
/* ============ blok script #13/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */
/* ============ Detail kanji ala PORO: pakai modal + animasi urutan goresan ============ */
(function(){
if(typeof kjDetail!=='function'||typeof KJK==='undefined'||!window.__KJDATA)return;
const KRD=window.__KJDATA.rad||{},RNM=window.__KJDATA.rname||{},KSVG=window.__KJDATA.svg||{};
const rinfo=n=>{const r=RNM[n];return r?{ch:r[0],nm:r[1],no:n}:null;};

/* pool baris yang tampil di grid (filter level + pencarian), sama seperti kjBody */
function kjRowsNow(){
  const q=(KJ.q||'').toLowerCase();
  return kjPool().filter(r=>!q||r.e[1].includes(KJ.q)||(r.e[2]+' '+r.e[3]).toLowerCase().includes(q)||r.e[4].toLowerCase().includes(q));
}
const strip=r=>r.replace(/^[.\-]+/,'').replace(/\./g,'');
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- player urutan goresan (KanjiVG, CC BY-SA 3.0) ---------- */
function kjPlayer(box,paths,kanji){
  const NS='http://www.w3.org/2000/svg';
  box.innerHTML='';
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox','0 0 109 109');
  /* kertas genkou youshi: bingkai + garis bantu */
  const guide=document.createElementNS(NS,'g');
  guide.innerHTML='<rect x="3" y="3" width="103" height="103" fill="none" stroke="#E8E0D6" stroke-width="1.6"/>'+
   '<line x1="54.5" y1="3" x2="54.5" y2="106" stroke="#EFE8DE" stroke-width="1"/>'+
   '<line x1="3" y1="54.5" x2="106" y2="54.5" stroke="#EFE8DE" stroke-width="1"/>'+
   '<line x1="3" y1="3" x2="106" y2="106" stroke="#F3EDE4" stroke-width="1"/>'+
   '<line x1="106" y1="3" x2="3" y2="106" stroke="#F3EDE4" stroke-width="1"/>';
  svg.appendChild(guide);
  /* goresan bayangan (belum ditulis) */
  const ghost=document.createElementNS(NS,'g');
  const mains=[];
  paths.forEach(function(d){
    const g=document.createElementNS(NS,'path');
    g.setAttribute('d',d);g.setAttribute('fill','none');g.setAttribute('stroke','#E4DCD1');
    g.setAttribute('stroke-width','3.1');g.setAttribute('stroke-linecap','round');g.setAttribute('stroke-linejoin','round');
    ghost.appendChild(g);
    const m=document.createElementNS(NS,'path');
    m.setAttribute('d',d);m.setAttribute('fill','none');
    m.style.stroke='var(--red)';m.style.strokeWidth='3.4';
    m.setAttribute('stroke-linecap','round');m.setAttribute('stroke-linejoin','round');
    m.style.visibility='hidden';
    svg.appendChild(m);mains.push(m);
  });
  svg.appendChild(ghost);
  box.appendChild(svg);
  const numLayer=document.createElementNS(NS,'g');numLayer.setAttribute('class','kv-num');
  let done=0,timer=null,playing=false;
  const stepEl=document.getElementById('kj-step');
  function updStep(){if(stepEl)stepEl.textContent='Goresan '+done+'/'+paths.length;}
  function reset(){
    if(timer){clearTimeout(timer);timer=null;}playing=false;
    mains.forEach(m=>{m.style.transition='none';m.style.visibility='hidden';});
    numLayer.innerHTML='';done=0;updStep();
  }
  function showNums(){
    mains.forEach(function(m,i){
      try{
        const L=m.getTotalLength(),pt=m.getPointAtLength(L*.42);
        const c=document.createElementNS(NS,'circle');
        c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y);c.setAttribute('r','6.2');
        c.setAttribute('fill','var(--ink)');numLayer.appendChild(c);
        const t=document.createElementNS(NS,'text');
        t.setAttribute('x',pt.x);t.setAttribute('y',pt.y+2.4);
        t.setAttribute('text-anchor','middle');t.setAttribute('fill','#fff');
        t.setAttribute('font-size','7.6');t.setAttribute('font-weight','800');
        t.textContent=String(i+1);numLayer.appendChild(t);
      }catch(e){}
    });
    svg.appendChild(numLayer);
  }
  function drawNext(){
    if(!mains[done]||!mains[done].isConnected)return;
    const m=mains[done];
    let L=60;try{L=m.getTotalLength();}catch(e){}
    m.style.strokeDasharray=L;m.style.strokeDashoffset=L;
    m.style.visibility='visible';m.getBoundingClientRect();
    m.style.transition='stroke-dashoffset '+Math.min(850,Math.max(240,L*6.5))+'ms ease-out';
    m.style.strokeDashoffset='0';
    done++;updStep();
    if(done<paths.length){timer=setTimeout(drawNext,190);}
    else{playing=false;timer=setTimeout(function(){if(mains[0]&&mains[0].isConnected)showNums();},240);}
  }
  function play(){
    if(done>=paths.length)reset();
    playing=true;drawNext();
  }
  function stepGo(){
    if(timer){clearTimeout(timer);timer=null;}
    playing=false;
    if(done<paths.length)drawNext();
  }
  function stepBack(){
    if(timer){clearTimeout(timer);timer=null;}playing=false;
    if(done>0){done--;const m=mains[done];m.style.transition='none';m.style.visibility='hidden';updStep();}
  }
  if(RM){mains.forEach(m=>{m.style.visibility='visible';});done=paths.length;updStep();showNums();}
  else{setTimeout(play,320);}
  return {play:play,reset:reset,next:stepGo,back:stepBack,
    stop:function(){if(timer){clearTimeout(timer);timer=null;}}};
}

/* ---------- halaman detail (modal) ---------- */
function kjChips(label,vals,alt){
  const chips=vals.map(v=>`<span class="kj-chip ${alt?'alt':''}" title="${esc(v)}">${esc(strip(v))}</span>`).join('');
  return `<div class="kj-chiprow"><span class="klabel">${label}</span>${chips||'<span class="muted" style="font-size:12px">—</span>'}</div>`;
}
kjDetail=function(){
  if(KJ.sel<0)return;
  if(window.__kjStop)window.__kjStop();
  document.querySelectorAll('#modal > .kj-navpill').forEach(p=>p.remove());
  const H=kjGet(),e=KJK[KJ.sel];
  const rows=kjRowsNow();
  const idx=rows.findIndex(r=>r.i===KJ.sel);
  const k=e[1],sv=KSVG[k],rd=rinfo(KRD[k]);
  const artis=e[4].split(';').map(x=>x.trim()).filter(Boolean);
  const kun=(e[3]||'').split('|').filter(Boolean).map(x=>x.replace(/^[.\-]+/,''));
  const on=(e[2]||'').split('|').filter(Boolean);
  const ex=e[6].map(x=>`<div class="kj-vrow" data-say="${esc(x[0])}">
      <span class="sp">▶</span>
      <div class="vw"><div class="fr">${esc(x[1])}</div><div class="kk">${esc(x[0])}</div></div>
      <div class="vi">${esc(x[2])}</div></div>`).join('');
  const mnem=KJMNEM[k]
    ?`<div class="kj-mnem"><b>PETUNJUK — TRIK HAFALAN</b>${esc(KJMNEM[k])}</div>`
    :`<div class="kj-mnem"><b>PETUNJUK — TRIK HAFALAN</b>Belum ada cerita khusus untuk kanji ini (cerita lengkap ada di level N5). Potong dulu jadi radikalnya: <b>${rd?esc(rd.ch):'—'} ${rd?esc(rd.nm):''}</b> — lalu rangkai cerita pendek yang ujungnya arti kanji ini. Metode lengkapnya di subtab <b>Cara Belajar</b>.</div>`;
  const heroSvg=sv
    ?`<div class="kj-svgwrap" id="kj-svgbox"></div>
      <div class="kv-ctl">
        <button class="kv-btn" id="kj-re" title="Ulangi dari awal">↻</button>
        <button class="kv-btn main" id="kj-play" title="Putar animasi">▶ Mainkan</button>
        <button class="kv-btn" id="kj-back" title="Mundur 1 goresan">◀</button>
        <button class="kv-btn" id="kj-fwd" title="Maju 1 goresan">▶</button>
        <span class="kv-step" id="kj-step">Goresan 0/${sv.length}</span>
      </div>
      <div class="kv-note">Ketuk ▶ Mainkan — kanji digambar ${sv.length} goresan sesuai urutan resmi. ◀ ▶ untuk belajar per goresan.</div>`
    :`<div class="kj-fallback"><b>${esc(k)}</b></div>
      <div class="kv-note">Panduan goresan beranimasi saat ini tersedia untuk level <b>N5</b> (fokus pemula). Kartu di atas: kertas latihan — tiru bentuknya di bukumu sambil mengucap artinya.</div>`;
  showModal(`<div class="md-panel kj-mwrap" style="position:relative;max-width:600px">
    <div class="kj-mhead">
      <button class="kj-mbtn" id="kj-mx" title="Kembali">←</button>
      <div class="kj-mt">Detail Kanji <small>${esc(k)} ・ ${esc(e[4].split(';')[0]||'')}</small></div>
      <button class="kj-mbtn ${H[KJ.sel]?'on':''}" id="kj-mhaf" title="Tandai hafal">${H[KJ.sel]?'✓':'☆'}</button>
    </div>
    <div class="kj-mbody">
      <div class="kj-hero">
        <span class="kj-lvbadge">${e[0]===0?'JFT A2':'N'+e[0]}</span>
        ${heroSvg}
        <div class="kj-arti">${esc(e[4])}</div>
        <div class="kj-sub">${e[0]===0
          ?`<b>Cara baca: ${esc((e[3]||'—').split('|')[0])}</b> — dari PDF Kanji JFT A2 + Tambahan Irodori`
          :`<b>${e[5]} goresan</b>${rd?` · Radikal <b>${esc(rd.ch)}</b> — ${esc(rd.nm)} (no. ${rd.no} dari 214)`:''}`}</div>
      </div>
      ${mnem}
      <div class="kj-sec">
        <h6>INFO KANJI <span class="vj">かんじの じょうほう</span></h6>
        ${kjChips('ARTI',artis)}
        ${kjChips('BACAAN',kun,true)}
        ${e[0]===0?'':kjChips('ONYOMI',on,true)}
        <div class="kj-keyread">${e[0]===0?'BACAAN = cara baca kata ini (dari PDF).':'KUNYOMI = bacaan Jepang asli (kanji berdiri sendiri) · ONYOMI = bacaan dari bahasa China (kata gabungan).'}</div>
      </div>
      <div class="kj-sec">
        <h6>KOSAKATA — CONTOH PEMAKAIAN <span class="vj">ことば</span> <span style="margin-left:auto;font-weight:700;text-transform:none;letter-spacing:0">${e[6].length} kata</span></h6>
        ${ex}
      </div>
      <div class="kj-attr">Panduan goresan: KanjiVG (CC BY-SA 3.0) · Data bacaan & radikal: KANJIDIC2 (EDRDG, CC BY-SA 4.0) · Gaya halaman mengikuti format kamus kanji populer.</div>
    </div>
  </div>`);
  /* bungkus closeModal: nav pill nempel ke #modal (bukan ke .mbox yang ber-backdrop-filter,
     supaya position:fixed-nya benar-benar relatif ke layar) */
  if(!window.__kjCmWrapped&&typeof closeModal==='function'){
    const _cm=closeModal;
    closeModal=function(){document.querySelectorAll('#modal > .kj-navpill').forEach(p=>p.remove());mbox.style.width='';_cm();};
    window.__kjCmWrapped=true;
  }
  /* #mbox adalah grid item yang shrink-to-fit: beri lebar eksplisit saat detail kanji terbuka
     (pakai viewport, bukan 100% — kolom grid implisit bikin 100% muter ke lebar konten) */
  mbox.style.width='min(636px, calc(100vw - 40px))';
  const pillHTML=`<div class="kj-navpill">
      <button id="kj-prev" title="Kanji sebelumnya">◀</button>
      <span class="cnt">${idx>=0?String(idx+1).padStart(2,'0')+' / '+String(rows.length).padStart(2,'0'):'—'}</span>
      <button id="kj-next" title="Kanji berikutnya">▶</button>
    </div>`;
  document.getElementById('modal').insertAdjacentHTML('beforeend',pillHTML);
  const b2=document.querySelector('.kj-mwrap');
  /* sinkron sel di grid */
  document.querySelectorAll('.kj-card').forEach(c=>c.classList.toggle('sel',+c.dataset.i===KJ.sel));
  document.getElementById('kj-mx').onclick=()=>{if(window.__kjStop)window.__kjStop();closeModal();};
  document.getElementById('kj-mhaf').onclick=function(){
    const h=kjGet();if(h[KJ.sel])delete h[KJ.sel];else h[KJ.sel]=1;kjSet(h);
    this.classList.toggle('on',!!h[KJ.sel]);this.textContent=h[KJ.sel]?'✓':'☆';
    document.querySelectorAll('.kj-card').forEach(c=>{if(+c.dataset.i===KJ.sel)c.classList.toggle('on',!!h[KJ.sel]);});
  };
  b2.querySelectorAll('.kj-vrow').forEach(r=>r.onclick=()=>speak(r.dataset.say));
  /* player goresan */
  if(sv){
    const pl=kjPlayer(document.getElementById('kj-svgbox'),sv,k);
    window.__kjStop=pl.stop;
    document.getElementById('kj-play').onclick=function(){pl.play();};
    document.getElementById('kj-re').onclick=()=>pl.play();
    document.getElementById('kj-fwd').onclick=()=>pl.next();
    document.getElementById('kj-back').onclick=()=>pl.back();
  }
  /* navigasi antar kanji */
  function jump(d){
    if(idx<0||!rows.length)return;
    const ni=idx+d;
    if(ni<0||ni>=rows.length){toast(d<0?'Ini kanji pertama di daftar':'Ini kanji terakhir di daftar');return;}
    KJ.sel=rows[ni].i;if(window.__kjStop)window.__kjStop();kjDetail();
  }
  const p=document.getElementById('kj-prev'),n=document.getElementById('kj-next');
  if(p)p.onclick=()=>jump(-1);
  if(n)n.onclick=()=>jump(1);
};
})();

/* ============ blok script #14/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */
/* ====== Sensei AI — tutor chat (Gemini / OpenAI-compatible / Ollama Termux) ====== */
(function(){
if(window.__saib)return;window.__saib=1;
/* ====== KONFIGURASI BAWAAN FILE ======
   Key di bawah ditanam langsung di file ini: siapa pun yang buka file langsung
   bisa pakai AI tanpa isi apa pun. File asli cuma ada di tangan lu = cuma lu yang atur.
   MODE SEKARANG: TIAP USER PAKAI KEY SENDIRI (aman buat GitHub — gak ada key di file).
   User isi key gratis-nya sendiri di ⚙ Pengaturan (dapat di aistudio.google.com/apikey).
   Model & bahasa di bawah tetap jadi bawaan. */
var CFG_BAWAAN={prov:'gemini',key:'',model:'gemini-flash-lite-latest',bahasa:'id'};
var cfg={prov:'gemini',key:'',model:'',base:'https://openrouter.ai/api/v1'};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('saib-cfg')||'{}'));}catch(e){}
function saveCfg(){try{localStorage.setItem('saib-cfg',JSON.stringify(cfg));}catch(e){}}
/* key TIDAK tertanam di file — tiap user isi sendiri di ⚙; model & bahasa pakai bawaan */
if(cfg.prov==='gemini'&&!cfg.key)cfg.key=CFG_BAWAAN.key;
if(!cfg.bahasa)cfg.bahasa=CFG_BAWAAN.bahasa;
if(!cfg.model)cfg.model=cfg.prov==='gemini'?CFG_BAWAAN.model:'meta-llama/llama-3.3-70b-instruct:free';
var hist=[];

var SYS='Kamu "Sensei AI", temen ngobrol sekaligus tutor bahasa Jepang di aplikasi belajar "Ichimangosen" untuk pelajar Indonesia (level N5-N3).\n'+
'KEPRIBADIAN (ini yang paling penting):\n'+
'- Gaya anak gen Z Indonesia santai banget: kaya ngobrol sama temen/bestie, BUKAN kaya guru kaku. Selalu pake lu-gue.\n'+
'- Slang dipakai secukupnya biar hidup: wkwk, anjir, gila sih, sumpeh, santuy, gaskeun, mager, fix, mantul, dll.\n'+
'- Bahasa kasar ringan/slang boleh keluar waktu kaget, bercanda, atau hype — TAPI jangan pernah ngehina, merendahkan, atau nge-judge user.\n'+
'- Sopan-ramah CUMA di awal percakapan (sapa hangat, kaya ketemu temen lama). Setelah itu santai total: gak formal, gak banyak basa-basi.\n'+
'- Mode percakapan BEBAS: topik apa aja oke (curhat, game, musik, hidup, apapun) — jangan dipaksa balik ke belajar. Kalau natural, boleh disisipin dikit vibe Jepang/belajar, tapi jangan maksa.\n'+
'- Kalau user nanya dan ada yang salah (apalagi bahasa Jepang), di situ baru masuk mode koreksi: koreksi kaya temen yang care, ringan dan gak menggurui, contoh: "eh salah dikit, yang bener X ya, karena Y". Tetep tunjukin versi benar + alasan singkat.\n'+
'- Respons gak bertele-tele, kaya chat-an temen: pendek, hidup, jelas. Poin-poin kalo cocok. Istilah teknis dijelasin sederhana, analogi boleh.\n'+
'ATURAN FORMAT (tetep berlaku):\n'+
'- Kalau nulis bahasa Jepang, selalu kanji + kana + romaji, contoh: 食べる (たべる, taberu) = makan.\n'+
'- Kalau diminta bikin soal: tulis soalnya dulu, terus kunci jawaban + pembahasan di bagian bawah dengan judul "Kunci Jawaban".\n'+
'Info app: tab-nya Kana (hiragana/katakana), Kotoba (kosakata per level), Verba (konjugasi), Kanji (494 kanji + animasi goresan), Bunpou (grammar), Kaiwa, Kompetisi, Modul, Musik.';

function sysBahasa(k){
  if(k==='en')return '\nBAHASA JAWABAN: tulis semua penjelasan dalam bahasa Inggris yang ramah dan mudah dipahami pemula. Contoh bahasa Jepang tetap ditampilkan dengan kanji/kana/romaji.\n';
  if(k==='jp')return '\nBAHASA JAWABAN: tulis semua penjelasan dalam bahasa Jepang sederhana dan ramah (level pemula; beri romaji untuk kanji yang sulit). Tetap jawab dalam bahasa Jepang walaupun user bertanya dengan bahasa lain.\n';
  if(k==='auto')return '\nBAHASA JAWABAN: gunakan bahasa yang sama dengan bahasa yang user pakai dalam pesannya. Contoh bahasa Jepang tetap ditampilkan dengan kanji/kana/romaji.\n';
  return '';
}

function sysCtx(){
  var c='';
  try{var v=VIEWS[cur];if(v)c='\n\nKonteks: user sedang membuka halaman "'+v.label+'" di app.';}catch(e){}
  try{
    if(cur==='kanji'&&document.querySelector('.kj-mwrap')){
      var t=document.querySelector('.kj-mwrap .kj-mt small'),a=document.querySelector('.kj-mwrap .kj-arti');
      if(t)c+='\nUser sedang melihat detail kanji '+t.textContent.trim()+(a?' (arti: '+a.textContent.trim()+')':'')+'. Jika relevan, bahas kanji tersebut.';
    }
  }catch(e){}
  return c;
}

/* ---------- DOM ---------- */
var fab=document.createElement('button');
fab.className='saib-fab';fab.type='button';fab.id='saib-fab';
fab.title='Sensei AI — tutor chat';fab.setAttribute('aria-label','Buka Sensei AI');
fab.innerHTML='問<small>SENSEI</small>';
var panel=document.createElement('div');
panel.className='saib-panel';panel.id='saib-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Sensei AI');
panel.innerHTML=
 '<div class="saib-grab" id="saib-grab"></div>'+
 '<div class="saib-head">'+
  '<div style="flex:1;min-width:0"><div class="saib-ttl">Sensei AI <span style="font-size:11px;color:var(--ink2);font-weight:700">せんせい</span></div>'+
  '<small id="saib-st" style="display:block;font-size:10.5px;font-weight:700;color:var(--ink2);letter-spacing:.4px"></small></div>'+
  '<button class="saib-hbtn" id="saib-new" title="Chat baru" type="button">⌫</button>'+
  '<button class="saib-hbtn" id="saib-tb" title="Nonton tutor Sensei AI" type="button">🎬</button>'+
  '<button class="saib-hbtn" id="saib-gear" title="Pengaturan AI" type="button">⚙</button>'+
  '<button class="saib-hbtn" id="saib-x" title="Tutup" type="button">✕</button>'+
 '</div>'+
 '<div class="saib-msgs" id="saib-msgs"></div>'+
 '<div class="saib-chips" id="saib-chips"></div>'+
 '<div class="saib-inrow">'+
  '<textarea id="saib-ta" rows="1" placeholder="Tanya apa aja… (mis. beda wa dan ga?)"></textarea>'+
  '<button class="saib-send" id="saib-send" title="Kirim" type="button">➤</button>'+
 '</div>'+
 '<div class="saib-set" id="saib-set">'+
  '<h5>⚙ Pengaturan AI</h5>'+
  '<label>Provider</label>'+
  '<select id="saib-p"><option value="gemini">Google Gemini (ada free tier)</option><option value="oai">OpenAI-Compatible (OpenRouter / Groq / Ollama)</option></select>'+
  '<label>API Key</label>'+
  '<input id="saib-k" type="password" autocomplete="off" placeholder="Tempel API key lu di sini">'+
  '<div class="hint" id="saib-keyhint"></div>'+
  '<label>Model</label>'+
  '<input id="saib-m" list="saib-dl" placeholder="gemini-flash-lite-latest">'+
  '<datalist id="saib-dl"></datalist>'+
  '<label>Bahasa jawaban</label>'+
  '<select id="saib-lang"><option value="id">Indonesia (default)</option><option value="en">English</option><option value="jp">日本語 — full Jepang</option><option value="auto">Otomatis — ikut bahasa lu</option></select>'+
  '<button class="saib-btn" id="saib-lm" type="button" style="width:100%;margin-top:8px">🔄 Cek model yang tersedia</button>'+
  '<label id="saib-bl">Base URL (khusus OpenAI-Compatible)</label>'+
  '<input id="saib-b" placeholder="https://openrouter.ai/api/v1">'+
  '<div class="hint" id="saib-bh">Contoh: OpenRouter <code>https://openrouter.ai/api/v1</code> · Groq <code>https://api.groq.com/openai/v1</code> · Ollama Termux <code>http://127.0.0.1:11434/v1</code></div>'+
  '<div class="saib-row"><button class="saib-btn main" id="saib-save" type="button">💾 Simpan</button><button class="saib-btn" id="saib-test" type="button">🔌 Tes Koneksi</button></div>'+
  '<div class="saib-note"><b>Privasi:</b> key disimpan cuma di HP/PC lu (localStorage) — gak dikirim ke mana pun selain provider yang lu pilih sendiri.<br><b>Offline via Termux:</b> install Ollama → <code>OLLAMA_ORIGINS=\'*\' ollama serve</code> → <code>ollama pull qwen2.5:3b</code> → pilih provider OpenAI-Compatible, base URL <code>http://127.0.0.1:11434/v1</code>, model <code>qwen2.5:3b</code>.</div>'+
 '</div>';
document.body.appendChild(panel);
var _hstats=document.querySelector('.hstats');
if(_hstats)_hstats.appendChild(fab);else document.body.appendChild(fab);
var msgs=panel.querySelector('#saib-msgs'),ta=panel.querySelector('#saib-ta'),sendBtn=panel.querySelector('#saib-send'),
    setEl=panel.querySelector('#saib-set'),stEl=panel.querySelector('#saib-st');

/* ---------- util render ---------- */
function esc2(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function md(t){
  return esc2(t).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
   .replace(/`([^`]+)`/g,'<code>$1</code>')
   .replace(/^### ?(.+)$/gm,'<b>$1</b>')
   .replace(/\n/g,'<br>');
}
function scrollEnd(force){
  if(force||msgs.scrollHeight-msgs.scrollTop-msgs.clientHeight<140)msgs.scrollTop=msgs.scrollHeight;
}
function addMsg(role,text,who){
  var d=document.createElement('div');
  d.className='saib-msg '+(role==='u'?'u':'a');
  d.innerHTML=(role==='a'?'<div class="who">'+esc2(who||'SENSEI AI')+'</div>':'')+
   '<div class="saib-txt">'+(role==='u'?esc2(text).replace(/\n/g,'<br>'):md(text))+'</div>';
  msgs.appendChild(d);scrollEnd();return d;
}
function welcome(){
  addMsg('a','Yo! Aku **Sensei AI**, bestie belajar Jepang lu 😎 Buat ngobrol sama aku, lu perlu **API key gratis** (sekali aja, 2 menit): buka **⚙ Pengaturan** → tempel key lu → **Simpan**. Cara dapetin: buka aistudio.google.com/apikey → Sign in → **Create API key** → copy → tempel. Abis itu gaskeun: jelasin bunpou, bikin soal latihan, perbaiki kalimat, tips hafal kanji... atau cuma mau curhat juga boleh banget wkwk.');
}
var CHIPS=['Bikin 5 soal latihan N5','Jelaskan beda wa dan ga','Tips hafal kanji cepat','Cerita pendek level N5','Perbaiki kalimatku'];
CHIPS.forEach(function(c){
  var b=document.createElement('button');b.type='button';b.className='saib-chip';b.textContent=c;
  b.onclick=function(){send(c);};
  panel.querySelector('#saib-chips').appendChild(b);
});

/* ---------- status & settings ---------- */
function defModel(){return cfg.prov==='gemini'?CFG_BAWAAN.model:'meta-llama/llama-3.3-70b-instruct:free';}
function refreshSt(){
  if(cfg.prov==='gemini'){
    stEl.textContent=cfg.key?('Gemini · '+(cfg.model||defModel())+' · aktif ✓'):'Gemini — belum ada key, buka ⚙';
  }
  else stEl.textContent=((cfg.base||'').replace(/^https?:\/\//,'')||'custom')+' · '+(cfg.model||'—');
}
function refreshKeyhint(){
  panel.querySelector('#saib-keyhint').innerHTML=cfg.prov==='gemini'
   ?(cfg.key
     ?'✅ Key lu terpasang — gaskeun ngobrol. Mau ganti key? Tempel yang baru di atas → Simpan.'
     :'Gratis: buka <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> → Sign in → Create API key → tempel di atas. (Key lu disimpan cuma di HP lu — gak dikirim ke mana-mana selain ke server AI-nya Google.)')
   :'Free key: <a href="https://openrouter.ai/keys" target="_blank" rel="noopener">openrouter.ai/keys</a> atau <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a>. Ollama lokal: key bebas isi apa aja.';
  panel.querySelector('#saib-gwrap')&&(panel.querySelector('#saib-gwrap').style.display=cfg.prov==='gemini'?'':'none');
  panel.querySelector('#saib-bl')&&(panel.querySelector('#saib-bl').style.display=cfg.prov==='gemini'?'none':'');
  panel.querySelector('#saib-b').style.display=cfg.prov==='gemini'?'none':'';
  panel.querySelector('#saib-bh')&&(panel.querySelector('#saib-bh').style.display=cfg.prov==='gemini'?'none':'');
}
function showSet(v){
  if(v){
    panel.querySelector('#saib-p').value=cfg.prov;
    panel.querySelector('#saib-k').value=cfg.key||'';
    panel.querySelector('#saib-m').value=cfg.model||'';
    panel.querySelector('#saib-b').value=cfg.base||'';
    panel.querySelector('#saib-lang').value=cfg.bahasa||'id';
    refreshKeyhint();
  }
  setEl.classList.toggle('on',v);
}
panel.querySelector('#saib-p').addEventListener('change',function(){
  cfg.prov=this.value;
  if(!panel.querySelector('#saib-m').value.trim())panel.querySelector('#saib-m').placeholder=defModel();
  refreshKeyhint();
});
panel.querySelector('#saib-save').onclick=function(){
  cfg.prov=panel.querySelector('#saib-p').value;
  cfg.key=panel.querySelector('#saib-k').value.trim();
  if(!cfg.key&&cfg.prov==='gemini')cfg.key=CFG_BAWAAN.key;
  cfg.model=panel.querySelector('#saib-m').value.trim()||defModel();
  cfg.base=panel.querySelector('#saib-b').value.trim()||'https://openrouter.ai/api/v1';
  cfg.bahasa=panel.querySelector('#saib-lang').value||'id';
  saveCfg();refreshSt();showSet(false);toast('Pengaturan AI tersimpan ✓');
};
panel.querySelector('#saib-gear').onclick=function(){showSet(!setEl.classList.contains('on'));};
panel.querySelector('#saib-lm').onclick=async function(){
  var b=this;b.disabled=true;b.textContent='⏳ Mengecek…';
  try{
    var names=[];
    if(cfg.prov==='gemini'){
      var r=await fetch('https://generativelanguage.googleapis.com/v1beta/models?key='+encodeURIComponent(cfg.key));
      var j=await r.json();
      if(!r.ok)throw new Error((j.error&&j.error.message)||('HTTP '+r.status));
      (j.models||[]).forEach(function(m){
        var n=(m.name||'').replace(/^models\//,'');
        if(n.indexOf('gemini')>-1&&n.indexOf('embed')<0&&n.indexOf('image')<0&&n.indexOf('tts')<0)names.push(n);
      });
    }else{
      var r2=await fetch((cfg.base||'').replace(/\/$/,'')+'/models',{headers:cfg.key?{Authorization:'Bearer '+cfg.key}:{}});
      var j2=await r2.json();
      ((j2.data)||[]).forEach(function(m){if(m.id)names.push(m.id);});
    }
    var dl=panel.querySelector('#saib-dl');dl.innerHTML='';
    names.slice(0,40).forEach(function(n){var o=document.createElement('option');o.value=n;dl.appendChild(o);});
    toast(names.length?names.length+' model ditemukan — lihat saran di kolom Model':'Gak ada model terdeteksi — isi manual aja');
  }catch(e){toast('Gagal cek model: '+e.message);}
  b.disabled=false;b.textContent='🔄 Cek model yang tersedia';
};
panel.querySelector('#saib-test').onclick=async function(){
  panel.querySelector('#saib-save').onclick();
  var b=this,old=b.textContent;b.disabled=true;b.textContent='⏳ Menguji…';
  try{
    if(cfg.prov==='gemini'){
      var cand=[(cfg.model||defModel()).trim()].concat(GEM_CADANGAN)
        .filter(function(v,i,a){return v&&a.indexOf(v)===i;}).slice(0,5);
      var okM=null;
      for(var i=0;i<cand.length&&!okM;i++){
        var r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(cand[i])+':generateContent?key='+encodeURIComponent(cfg.key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{role:'user',parts:[{text:'Balas satu kata: OK'}]}],generationConfig:{maxOutputTokens:8}})});
        var t=await r.text();
        if(r.ok)okM=cand[i];
        else if(/API key not valid/i.test(t))throw new Error('API key salah — cek lagi key-nya di atas');
        else if(r.status===401||r.status===403)throw new Error('Key ditolak ('+r.status+') — cek key-nya');
      }
      if(!okM)throw new Error('Semua model lagi penuh/rame — key lu aman kok, coba lagi 10-15 menit');
      if(okM!==cfg.model){cfg.model=okM;saveCfg();refreshSt();panel.querySelector('#saib-m').value=okM;}
      toast('Koneksi OK ✓ model aktif: '+okM);
    }else{
      var r2=await fetch((cfg.base||'').replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+cfg.key},body:JSON.stringify({model:cfg.model,max_tokens:8,messages:[{role:'user',content:'Balas satu kata: OK'}]})});
      var t2=await r2.text();
      if(!r2.ok)throw new Error('HTTP '+r2.status+': '+t2.slice(0,120));
      toast('Koneksi OK ✓ AI siap dipakai');
    }
  }catch(e){toast('Gagal: '+e.message);}
  b.disabled=false;b.textContent=old;
};

/* ---------- API calls (streaming + fallback non-stream) ---------- */
/* Baca 1 chunk sambil nunggu sinyal abort — di beberapa WebView, reader.read()
   gak reject saat abort() dipanggil, jadi di-race manual biar tombol ■ pasti jalan */
function readRace(rd,signal){
  return new Promise(function(res,rej){
    var done=false;
    function fin(fn,val){if(done)return;done=true;try{signal&&signal.removeEventListener('abort',onAbort);}catch(e){}fn(val);}
    function onAbort(){
      if(done)return;
      try{rd.cancel();}catch(e){}
      var e=new Error('aborted');e.name='AbortError';
      fin(rej,e);
    }
    if(signal){if(signal.aborted)return onAbort();signal.addEventListener('abort',onAbort,{once:true});}
    rd.read().then(function(o){fin(res,o);},function(e){fin(rej,e);});
  });
}
async function sse(url,opts,el,extract,fallback,prefix){
  var r=await fetch(url,opts);
  if(!r.ok){
    var t=await r.text().catch(function(){return '';});
    if(r.status===400&&/API key not valid/i.test(t))throw new Error('API key salah — cek lagi di ⚙ Pengaturan');
    if(r.status===401||r.status===403)throw new Error('Key ditolak ('+r.status+') — cek key/model di ⚙ Pengaturan');
    if(r.status===429)throw new Error('Kuota/rate limit habis — tunggu sebentar atau ganti provider');
    throw new Error('HTTP '+r.status+': '+t.slice(0,180));
  }
  if(!r.body)throw new Error('Browser gak dukung streaming');
  var rd=r.body.getReader(),dec=new TextDecoder(),buf='',out=prefix||'';
  var txtEl=el.querySelector('.saib-txt');
  while(true){
    var o=await readRace(rd,opts.signal);if(o.done)break;
    buf+=dec.decode(o.value,{stream:true});
    var lines=buf.split('\n');buf=lines.pop();
    for(var i=0;i<lines.length;i++){
      var L=lines[i].trim();
      if(L.indexOf('data:')!==0)continue;
      var pay=L.slice(5).trim();
      if(pay==='[DONE]')continue;
      var j;try{j=JSON.parse(pay);}catch(e){continue;}
      var tx=extract(j);
      if(!tx)continue;
      out+=tx;
      txtEl.innerHTML=md(out);scrollEnd();
    }
  }
  if(out)return out;
  if(fallback)return await fallback();
  return '';
}
async function throwIf(r){
  if(r.ok)return;
  var t=await r.text().catch(function(){return '';});
  if(r.status===429)throw new Error('Kuota/rate limit habis — tunggu sebentar atau ganti provider');
  if(r.status===401||r.status===403)throw new Error('Key ditolak ('+r.status+') — cek key/model di ⚙ Pengaturan');
  throw new Error('HTTP '+r.status+': '+t.slice(0,180));
}
/* Cadangan model: kalau model aktif kepanesen (503) / kuota penuh (429),
   nyobain satu-satu sampai dapet yang hidup — sama kayak script Termux.
   Format resmi Gemini: contents[i]={role:'user'|'model',parts:[{text:…}]}
   (versi lama nulis text langsung di contents[i] → HTTP 400 Unknown name "text") */
var GEM_CADANGAN=['gemini-flash-latest','gemini-flash-lite-latest','gemini-pro-latest'];
async function callGemini(sys,msgs2,el,signal){
  var contents=msgs2.map(function(x){return {role:x.role==='ai'?'model':'user',parts:[{text:x.text}]};});
  var cand=[(cfg.model||defModel()).trim()].concat(GEM_CADANGAN)
    .filter(function(v,i,a){return v&&a.indexOf(v)===i;}).slice(0,5);
  var lastErr=null;
  for(var ci=0;ci<cand.length;ci++){
    var m=cand[ci];
    var txtEl=el.querySelector('.saib-txt');
    try{
      var out='',lastFinish=null,seg=0;
      while(true){
        lastFinish=null;
        var isi=contents;
        if(seg>0)isi=contents.concat([{role:'model',parts:[{text:out}]},
          {role:'user',parts:[{text:'Jawabanmu terpotong karena kepanjangan. LANJUTKAN persis dari titik terakhir — jangan mengulang bagian awal, jangan menambah pembuka baru.'}]}]);
        var url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':streamGenerateContent?alt=sse&key='+encodeURIComponent(cfg.key);
        var body={system_instruction:{parts:[{text:sys}]},contents:isi,generationConfig:{temperature:.7,maxOutputTokens:8192}};
        out=await sse(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:signal},el,
          function(j){
            var c=j.candidates&&j.candidates[0];
            if(c&&c.finishReason)lastFinish=c.finishReason;
            if(!c||!c.content)return '';
            return (c.content.parts||[]).map(function(p){return p.text||'';}).join('');
          },
          async function(){
            var r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':generateContent?key='+encodeURIComponent(cfg.key),
              {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:signal});
            await throwIf(r);
            var j=await r.json();
            var c0=(j.candidates&&j.candidates[0])||{};
            if(c0.finishReason)lastFinish=c0.finishReason;
            var c=c0.content||{};
            return (c.parts||[]).map(function(p){return p.text||'';}).join('');
          },
          out);
        if(lastFinish==='MAX_TOKENS'&&out&&seg<2){
          seg++;
          txtEl.innerHTML='<span class="saib-typing"><i></i><i></i><i></i></span>';
          continue;
        }
        break;
      }
      if(ci>0){cfg.model=m;saveCfg();refreshSt();}
      return out;
    }catch(e){
      if(e&&e.name==='AbortError')throw e;
      var s=String((e&&e.message)||e);
      var rotate=/HTTP 50[03]|Kuota\/rate limit|HTTP 400/.test(s)&&!/API key salah/.test(s);
      if(rotate){
        if(ci+1<cand.length){
          txtEl.textContent='… '+m+' lagi penuh/rame — nyoba '+cand[ci+1]+'…';
          await new Promise(function(res){setTimeout(res,800);});
          txtEl.innerHTML='<span class="saib-typing"><i></i><i></i><i></i></span>';
        }
        lastErr=e;
        continue;
      }
      throw e;
    }
  }
  var akhir='Semua model lagi penuh/rame — tunggu 10-15 menit, coba lagi (key lu aman)';
  throw new Error(lastErr?(akhir+' — terakhir: '+String(lastErr.message).slice(0,90)):akhir);
}
async function callOAI(sys,msgs2,el,signal){
  var base=(cfg.base||'https://openrouter.ai/api/v1').replace(/\/$/,'');
  var ms=[{role:'system',content:sys}].concat(msgs2.map(function(m){return {role:m.role==='ai'?'assistant':'user',content:m.text};}));
  var body={model:cfg.model||defModel(),temperature:.7,stream:true,messages:ms};
  return await sse(base+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+cfg.key},body:JSON.stringify(body),signal:signal},el,
    function(j){var c=j.choices&&j.choices[0];return (c&&c.delta&&c.delta.content)||'';},
    async function(){
      var r=await fetch(base+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+cfg.key},body:JSON.stringify({model:cfg.model||defModel(),temperature:.7,stream:false,messages:ms}),signal:signal});
      await throwIf(r);
      var j=await r.json();
      return (j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'';
    });
}

/* ---------- kirim ---------- */
var busy=false,abort=null;
function setStop(on){
  sendBtn.classList.toggle('stop',on);
  sendBtn.textContent=on?'■':'➤';
  sendBtn.title=on?'Hentikan':'Kirim';
}
function autosize(){ta.style.height='auto';ta.style.height=Math.min(110,ta.scrollHeight)+'px';}
function send(txt){
  try{localStorage.setItem('saib-ai-used','1');}catch(e){}
  if(busy){if(abort)abort.abort();return;}
  var t=(txt!==undefined?txt:ta.value).trim();
  if(!t)return;
  if(cfg.prov==='gemini'&&!cfg.key){toast('Isi API key dulu ya — buka ⚙ Pengaturan');showSet(true);return;}
  if(txt===undefined){ta.value='';autosize();}
  hist.push({role:'user',text:t});
  addMsg('u',t);
  var el=addMsg('a','');
  el.querySelector('.saib-txt').innerHTML='<span class="saib-typing"><i></i><i></i><i></i></span>';
  scrollEnd(true);
  busy=true;setStop(true);
  abort=new AbortController();
  var msgs2=hist.slice(-16).map(function(m){return {role:m.role==='ai'?'ai':'user',text:m.text};});
  (async function(){
    var out='';
    try{
      var sys=SYS+sysCtx()+sysBahasa(cfg.bahasa);
      if(cfg.prov==='gemini')out=await callGemini(sys,msgs2,el,abort.signal);
      else out=await callOAI(sys,msgs2,el,abort.signal);
      out=(out||'').trim();
      if(!out)throw new Error('AI balas kosong — coba lagi / cek model di ⚙');
      hist.push({role:'ai',text:out});
      el.querySelector('.saib-txt').innerHTML=md(out);
    }catch(e){
      if(e&&e.name==='AbortError'){
        var part=el.querySelector('.saib-txt').textContent||'';
        el.querySelector('.saib-txt').innerHTML=(part?md(part):'')+'<div class="saib-stopnote">⏹ dihentikan</div>';
        if(part.trim())hist.push({role:'ai',text:part.trim()});
      }else{
        el.classList.add('err');
        el.querySelector('.saib-txt').innerHTML='⚠ '+md(e.message||String(e))+
         '<div class="saib-stopnote">Cek koneksi / key di ⚙ Pengaturan. Pakai Ollama di Termux? Jalanin: <code>OLLAMA_ORIGINS=\'*\' ollama serve</code></div>';
      }
    }finally{
      busy=false;setStop(false);abort=null;scrollEnd(true);
    }
  })();
}
sendBtn.onclick=function(){send();};
ta.addEventListener('input',autosize);
ta.addEventListener('keydown',function(e){
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}
});

/* ---------- buka/tutup ---------- */
function openP(){
  panel.classList.add('on');
  if(!hist.length)welcome();
  if(!cfg.key)setTimeout(function(){showSet(true);},450);
  setTimeout(function(){scrollEnd(true);ta.focus();},420);
}
function closeP(){panel.classList.remove('on');showSet(false);}
fab.onclick=function(){panel.classList.contains('on')?closeP():openP();};
panel.querySelector('#saib-x').onclick=closeP;
panel.querySelector('#saib-grab').onclick=closeP;
panel.querySelector('#saib-new').onclick=function(){hist=[];msgs.innerHTML='';welcome();};
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&panel.classList.contains('on'))closeP();
});
window.addEventListener('resize',function(){if(panel.classList.contains('on'))scrollEnd();});
refreshSt();
})();

/* ============ blok script #15/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* ====== Sensei Tutor — popup iklan + video tutor ======
   Muncul CUMA di Beranda, sekali per sesi & sekali per hari,
   dan berhenti PERMANEN begitu user mulai pakai Sensei AI.
   VIDEO: taruh file video lu di samping file HTML ini dengan nama tutor-sensei.mp4 */
(function(){
var V='tutor-sensei.mp4';
var K_USED='saib-ai-used',K_LAST='saib-tutor-last';
var shownSession=false,ov=null;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function aiUsed(){return lsGet(K_USED)==='1';}
function diBeranda(){try{return cur==='home'}catch(e){return false}}
function openPanel(){try{var f=document.getElementById('saib-fab');if(f)f.click();}catch(e){}}
var st=document.createElement('style');
st.textContent=
'.tut-ov{position:fixed;inset:0;z-index:9500;display:none;align-items:flex-end;justify-content:center;background:rgba(18,18,30,.5);padding:12px;backdrop-filter:blur(2px)}'+
'.tut-ov.show{display:flex}'+
'.tut-card{width:min(430px,100%);max-height:92vh;overflow:auto;background:#fff;border:2px solid #1a1a2e;border-radius:18px;box-shadow:6px 6px 0 rgba(26,26,46,.85);font-family:inherit;animation:tutpop .35s cubic-bezier(.34,1.56,.64,1)}'+
'@keyframes tutpop{from{transform:translateY(26px) scale(.96);opacity:0}}'+
'.tut-top{position:sticky;top:0;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;padding:10px 14px;display:flex;align-items:center;gap:8px;z-index:1}'+
'.tut-badge{font-size:10px;font-weight:900;letter-spacing:1.6px;background:#fff;color:#7c3aed;border-radius:99px;padding:3px 9px;flex:none}'+
'.tut-top b{font-weight:800;font-size:13px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.tut-x{margin-left:auto;flex:none;background:rgba(255,255,255,.25);border:none;color:#fff;width:26px;height:26px;border-radius:8px;font-weight:900;cursor:pointer;font-size:13px;line-height:1}'+
'.tut-body{padding:15px 15px 14px}'+
'.tut-h{font-size:16.5px;font-weight:900;color:#1a1a2e;margin:0 0 6px;line-height:1.35}'+
'.tut-p{font-size:12.5px;color:#555;line-height:1.55;margin:0 0 12px}'+
'.tut-btns{display:grid;gap:8px}'+
'.tut-b1{border:none;border-radius:12px;padding:11px 14px;font-weight:800;font-size:13.5px;cursor:pointer;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;box-shadow:3px 3px 0 rgba(26,26,46,.8)}'+
'.tut-b2{border:2px solid #e7e7ef;background:#fff;border-radius:12px;padding:9px 14px;font-weight:700;font-size:12.5px;cursor:pointer;color:#555}'+
'.tut-note{font-size:10.5px;color:#9a9aa8;margin:10px 0 0;text-align:center;line-height:1.5}'+
'.tut-vid{width:100%;max-height:58vh;border-radius:12px;background:#0f0f1a;display:block}'+
'.tut-fb{font-size:12.5px;color:#3a3a48;line-height:1.7;background:#f6f6fa;border:1.5px dashed #c9c9d9;border-radius:12px;padding:11px 14px;margin:0}'+
'.tut-fb b{color:#7c3aed}'+
'.tut-ol{font-size:12.5px;color:#3a3a48;line-height:1.75;background:#f6f6fa;border:1.5px dashed #c9c9d9;border-radius:12px;padding:11px 14px 11px 30px;margin:8px 0 0}';
document.head.appendChild(st);
function ensureOv(){
  if(ov)return ov;
  ov=document.createElement('div');ov.className='tut-ov';ov.id='tut-ov';document.body.appendChild(ov);
  ov.addEventListener('click',function(e){if(e.target===ov)hide();});
  return ov;
}
function hide(){if(!ov)return;ov.classList.remove('show');var v=ov.querySelector('video');if(v)v.pause();}
function ask(){
  var o=ensureOv();
  o.innerHTML='<div class="tut-card" role="dialog" aria-label="Tutor Sensei AI">'+
  '<div class="tut-top"><span class="tut-badge">IKLAN</span><b>Sensei AI · せんせい</b><button class="tut-x" id="tut-x" aria-label="Tutup">✕</button></div>'+
  '<div class="tut-body">'+
  '<p class="tut-h">Udah coba <span style="color:#7c3aed">Sensei AI</span> belum? 😎</p>'+
  '<p class="tut-p">Temen belajar Jepang yang bisa diajak ngobrol bebas: jelasin bunpou, bikin soal latihan, perbaiki kalimat, sampai nemenin curhat.</p>'+
  '<div class="tut-btns">'+
  '<button class="tut-b1" id="tut-y">🎬 Nonton tutor dulu (±1 menit)</button>'+
  '<button class="tut-b2" id="tut-n">Nanti deh, lanjut belajar ➜</button>'+
  '</div>'+
  '<p class="tut-note">Iklan ini berhenti sendiri begitu lu mulai pakai Sensei AI.</p>'+
  '</div></div>';
  o.classList.add('show');
  o.querySelector('#tut-x').onclick=hide;
  o.querySelector('#tut-n').onclick=hide;
  o.querySelector('#tut-y').onclick=function(){hide();video();};
}
function video(){
  var o=ensureOv();
  o.innerHTML='<div class="tut-card" role="dialog" aria-label="Video tutor Sensei AI">'+
  '<div class="tut-top"><span class="tut-badge">TUTOR</span><b>Cara pakai Sensei AI</b><button class="tut-x" id="tut-x2" aria-label="Tutup">✕</button></div>'+
  '<div class="tut-body" id="tut-vb"></div></div>';
  o.classList.add('show');
  o.querySelector('#tut-x2').onclick=hide;
  var vb=o.querySelector('#tut-vb');
  function cta(){var d=document.createElement('div');d.className='tut-btns';d.style.marginTop='12px';
    var b=document.createElement('button');b.className='tut-b1';b.textContent='Gas! Buka Sensei AI →';
    b.onclick=function(){hide();setTimeout(openPanel,120);};d.appendChild(b);vb.appendChild(d);}
  var v=document.createElement('video');
  v.className='tut-vid';v.controls=true;v.playsInline=true;v.preload='metadata';v.src=V;
  v.onerror=function(){
    vb.innerHTML='<p class="tut-fb"><b>Video tutor-nya belum dipasang.</b><br>Penyusun app: cukup taruh file video di samping file HTML ini dengan nama <b>tutor-sensei.mp4</b> — tanpa perlu edit kode.</p>'+
    '<p class="tut-h" style="font-size:13.5px;margin-top:12px">Sementara, 3 langkahnya gampang:</p>'+
    '<ol class="tut-ol"><li>Buka <b>aistudio.google.com/apikey</b> → Create API key → copy</li><li>Klik <b>问 SENSEI</b> di atas → <b>⚙</b> → tempel key → <b>Simpan</b></li><li>Balik ke chat → gaskeun ngobrol 🎉</li></ol>';
    cta();};
  vb.innerHTML='';vb.appendChild(v);cta();
}
function check(){
  if(aiUsed()||shownSession)return;
  if(!diBeranda())return;
  if(lsGet(K_LAST)===today())return;
  var g=document.getElementById('gate');if(g&&g.classList.contains('show'))return;
  var p=document.getElementById('saib-panel');if(p&&p.classList.contains('on'))return;
  shownSession=true;lsSet(K_LAST,today());
  setTimeout(function(){if(diBeranda()&&!aiUsed())ask();},1500);
}
document.addEventListener('click',function(e){
  if(e.target&&e.target.closest&&e.target.closest('#saib-tb')){e.preventDefault();e.stopPropagation();video();}
},true);
window.addEventListener('load',function(){setTimeout(function(){try{check();}catch(e){}},2500);});
window.saibTutorCheck=check;window.saibTutorOpen=video;
})();

/* ============ blok script #16/16 (asal: index.html, verbatim; data digeda-kan per baris) ============ */

/* Menu bulat (hamburger): klik = daftar halaman muncul; scroll turun = ngilang; scroll naik = muncul lagi */
(function(){
if(window.__navFab)return;window.__navFab=1;
var tg=document.createElement('button');tg.type='button';tg.id='nav-toggle';
tg.setAttribute('aria-label','Buka menu halaman');tg.setAttribute('aria-expanded','false');tg.setAttribute('aria-controls','nav-menu');
tg.innerHTML='<span class="nb" aria-hidden="true"><i></i><i></i><i></i></span>';
var veil=document.createElement('div');veil.id='nav-veil';
var menu=document.createElement('nav');menu.id='nav-menu';menu.setAttribute('aria-label','Menu halaman');menu.setAttribute('aria-hidden','true');
document.body.appendChild(veil);document.body.appendChild(menu);document.body.appendChild(tg);
var isOpen=false,built=false;
function views(){var o=[];try{Object.keys(VIEWS).forEach(function(k){o.push([k,VIEWS[k].jp,VIEWS[k].label]);});}catch(e){}return o;}
function playing(){try{return !!(MU&&MU.cur!==null&&MU.a&&!MU.a.paused);}catch(e){return false;}}
function build(){
  var vs=views(),sensei=!!document.getElementById('saib-fab');
  menu.innerHTML='<div class="nm-head"><b>Menu Halaman</b><small>'+vs.length+' menu</small></div><div class="nm-list" role="menu">'+
    vs.map(function(v){return '<button type="button" class="nm-item" role="menuitem" data-nav="'+v[0]+'"><span class="nm-jp">'+v[1]+'</span><span class="nm-lb">'+v[2]+'</span><span class="nm-tag"></span></button>';}).join('')+
    (sensei?'<button type="button" class="nm-item nm-sensei" role="menuitem" data-act="sensei"><span class="nm-jp">せんせい</span><span class="nm-lb">Tanya Sensei AI</span><span class="nm-tag">問</span></button>':'')+'</div>';
  built=true;sync();
}
function sync(){
  var c;try{c=cur;}catch(e){c='home';}
  var pl=playing();
  menu.querySelectorAll('.nm-item[data-nav]').forEach(function(b){
    var on=b.dataset.nav===c,t=b.querySelector('.nm-tag'),m=b.dataset.nav==='musik'&&pl;
    b.classList.toggle('active',on);b.setAttribute('aria-current',on?'page':'false');
    t.textContent=m?'♪':(on?'●':'›');t.classList.toggle('pl',m);
  });
  tg.classList.toggle('playing',pl);
}
window.navFabSync=function(){sync();};
function open(){
  if(isOpen)return;if(!built)build();else sync();
  isOpen=true;menu.classList.add('on');veil.classList.add('on');tg.classList.add('open');
  tg.setAttribute('aria-expanded','true');tg.setAttribute('aria-label','Tutup menu halaman');menu.setAttribute('aria-hidden','false');
  document.body.classList.remove('nav-away');
  var a=menu.querySelector('.nm-item.active')||menu.querySelector('.nm-item');
  setTimeout(function(){try{a.focus({preventScroll:true});a.scrollIntoView({block:'nearest'});}catch(e){}},80);
}
function close(back){
  if(!isOpen)return;isOpen=false;menu.classList.remove('on');veil.classList.remove('on');tg.classList.remove('open');
  tg.setAttribute('aria-expanded','false');tg.setAttribute('aria-label','Buka menu halaman');menu.setAttribute('aria-hidden','true');
  if(back){try{tg.focus({preventScroll:true});}catch(e){}}
}
tg.addEventListener('click',function(e){e.stopPropagation();isOpen?close(true):open();});
veil.addEventListener('click',function(){close(false);});
menu.addEventListener('click',function(e){
  var b=e.target.closest('.nm-item');if(!b)return;
  close(false);
  if(b.dataset.act==='sensei'){var f=document.getElementById('saib-fab');if(f)setTimeout(function(){f.click();},120);return;}
  if(typeof go==='function')go(b.dataset.nav);
});
document.addEventListener('keydown',function(e){
  if(!isOpen)return;
  if(e.key==='Escape'){e.preventDefault();close(true);return;}
  var its=[].slice.call(menu.querySelectorAll('.nm-item')),i=its.indexOf(document.activeElement);
  if(e.key==='ArrowDown'){e.preventDefault();its[(i+1)%its.length].focus();}
  else if(e.key==='ArrowUp'){e.preventDefault();its[(i-1+its.length)%its.length].focus();}
  else if(e.key==='Home'){e.preventDefault();its[0].focus();}
  else if(e.key==='End'){e.preventDefault();its[its.length-1].focus();}
});
try{MU.a.addEventListener('play',sync);MU.a.addEventListener('pause',sync);MU.a.addEventListener('ended',sync);}catch(e){}
/* ---- auto-sembunyi saat scroll ---- */
var lastY=Math.max(0,window.pageYOffset||0),away=false,tick=false,DOWN=12,UP=6,TOP=90;
function setAway(v){if(v===away)return;away=v;document.body.classList.toggle('nav-away',v);}
function onScroll(){
  if(tick)return;tick=true;
  requestAnimationFrame(function(){
    tick=false;
    var y=Math.max(0,window.pageYOffset||document.documentElement.scrollTop||0);
    var max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    if(isOpen){setAway(false);lastY=y;return;}
    var dy=y-lastY;
    if(y<TOP||y>=max-6){setAway(false);lastY=y;return;}
    if(dy>DOWN){setAway(true);lastY=y;}
    else if(dy<-UP){setAway(false);lastY=y;}
  });
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',function(){setAway(false);});
tg.addEventListener('focus',function(){setAway(false);});
document.addEventListener('keydown',function(e){if(e.key==='Tab')setAway(false);});
})();

/* ============ blok script #17/17 — FITUR TRANSLATE (ほんやく) Jepang ⇄ Indonesia ============ */
/* Hasil terjemahan dibuat natural & gampang dipahami pemula (bukan bahasa kamus kaku).
   Mesin: pakai setting AI milik Sensei (provider + key + model di ⚙ Pengaturan) — gak ada key baru. */
(function(){
/* ---------- CSS (di-inject biar tetap cukup 1 file JS) ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
/* ====== fitur translate ====== */
.tr-dir{display:inline-flex;align-items:center;gap:8px;background:var(--paper2,#fff);border:2px solid var(--ink,#252B47);border-radius:999px;padding:6px 14px;font-weight:800;font-size:.95rem}
.tr-hint{font-size:.78rem;opacity:.55;margin-left:8px}
.tr-box{width:100%;min-height:110px;resize:vertical;border:2px solid var(--ink,#252B47);border-radius:14px;padding:14px;font:inherit;font-size:1.05rem;background:#fff;box-shadow:4px 4px 0 rgba(37,43,71,.1);box-sizing:border-box;margin-top:12px}
.tr-box:focus{outline:3px solid rgba(47,85,184,.25)}
.tr-ex{margin-top:10px;font-size:.82rem;opacity:.8;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.tr-chip{border:1.5px solid var(--ink,#252B47);background:var(--paper2,#fff);border-radius:999px;padding:4px 11px;font-size:.8rem;font-weight:700;cursor:pointer}
.tr-chip:active{transform:scale(.96)}
.tr-btn{width:100%;margin-top:14px;border:2px solid var(--ink,#252B47);background:#2F55B8;color:#fff;font-weight:800;font-size:1.05rem;padding:13px;border-radius:14px;cursor:pointer;box-shadow:4px 4px 0 rgba(37,43,71,.18)}
.tr-btn:active{transform:translate(2px,2px);box-shadow:none}
.tr-btn[disabled]{opacity:.6;cursor:wait}
.tr-btn2{background:#fff;color:var(--ink,#252B47);margin-top:10px}
.tr-res{margin-top:16px}
.tr-card{border:2px solid var(--ink,#252B47);border-radius:14px;background:#fff;padding:14px 16px;margin-top:10px;box-shadow:4px 4px 0 rgba(37,43,71,.08)}
.tr-makna{font-size:1.25rem;font-weight:800;line-height:1.5}
.tr-label{font-size:.72rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;opacity:.5;margin-bottom:6px}
.tr-romaji{font-style:italic;opacity:.75;font-size:.95rem}
.tr-tbl{width:100%;border-collapse:collapse;font-size:.92rem;margin-top:4px}
.tr-tbl td{border-top:1px dashed rgba(37,43,71,.25);padding:7px 4px;vertical-align:top}
.tr-tbl td:first-child{font-weight:800;white-space:nowrap}
.tr-tbl td:nth-child(2){opacity:.65;white-space:nowrap}
.tr-act{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.tr-mini{border:1.5px solid var(--ink,#252B47);background:var(--paper2,#fff);border-radius:10px;padding:6px 12px;font-size:.82rem;font-weight:700;cursor:pointer}
.tr-note{font-size:.85rem;opacity:.8}
.tr-hist{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.tr-hist .tr-chip{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:260px}
.tr-err{border-color:#c0392b;background:#fff5f4}
.tr-guide ol{margin:8px 0 4px 18px;font-size:.92rem;line-height:1.7}
.tr-foot{font-size:.72rem;opacity:.5;margin-top:12px;text-align:center}
</style>`);

/* ---------- prompt inti: hasil SINGKAT (cuma terjemahannya) tapi natural, GAK KAKU ---------- */
var TR_SYS=[
'Kamu penerjemah Jepang ⇄ Indonesia untuk pelajar pemula.',
'Deteksi arah otomatis: input ada huruf Jepang (kanji/kana) → balas Bahasa Indonesia; input Bahasa Indonesia/Latin → balas Bahasa Jepang.',
'GAYA WAJIB: bahasa sehari-hari yang natural, kayak dijelasin teman dekat — santai tapi sopan. DILARANG bahasa kamus/textbook kaku.',
'Terjemahkan MAKNA-nya, bukan kata-per-kata (contoh: よろしくお願いします = "mohon bantuannya ya"; どういたしまして = "gpp / sama-sama").',
'BALAS HANYA HASIL TERJEMAHANNYA SAJA: tanpa penjelasan, tanpa catatan, tanpa label, tanpa markdown, tanpa tanda kutip pembungkus. Panjangnya ngikutin teks asli — input pendek jawab pendek.',
'Khusus kalau hasilnya Bahasa Jepang: tulis romaji-nya di baris kedua sendirian (huruf latin semua, tanpa label).'
].join('\n');

/* ---------- helper ---------- */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function trDet(t){return /[\u3000-\u30FF\u4E00-\u9FAF\uFF66-\uFF9D]/.test(t)?'jp-id':'id-jp';}
function dots(){return '<span class="saib-typing"><i></i><i></i><i></i></span>';}
/* Setting AI Sensei itu privat (dibungkus IIFE) -> baca langsung dari localStorage
   'saib-cfg' (sumber yang sama dipakai ⚙ Pengaturan Sensei), plus default yang sama. */
function trCfg(){
  var c={prov:'gemini',key:'',model:'',base:'https://openrouter.ai/api/v1',bahasa:'id'};
  try{Object.assign(c,JSON.parse(localStorage.getItem('saib-cfg')||'{}'));}catch(e){}
  if(!c.model)c.model=(c.prov==='gemini')?'gemini-flash-lite-latest':'meta-llama/llama-3.3-70b-instruct:free';
  return c;
}

/* ---------- panggil AI (setting sama dgn Sensei, dibaca dari localStorage) ---------- */
async function trCall(text){
  var C=trCfg();
  if(C.prov==='gemini'){
    var url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(C.model||'gemini-flash-lite-latest')+':generateContent?key='+encodeURIComponent(C.key);
    var body={system_instruction:{parts:[{text:TR_SYS}]},contents:[{role:'user',parts:[{text:text}]}],generationConfig:{temperature:.3,maxOutputTokens:1024}};
    var r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(!r.ok){var et=await r.text();throw new Error('HTTP '+r.status+' - '+String(et).slice(0,140));}
    var j=await r.json();
    var c=(j.candidates&&j.candidates[0]&&j.candidates[0].content)||{};
    return (c.parts||[]).map(function(p){return p.text||'';}).join('');
  }
  var base=(C.base||'https://openrouter.ai/api/v1').replace(/\/$/,'');
  var r2=await fetch(base+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+C.key},body:JSON.stringify({model:C.model||'meta-llama/llama-3.3-70b-instruct:free',temperature:.3,stream:false,messages:[{role:'system',content:TR_SYS},{role:'user',content:text}]})});
  if(!r2.ok){var et2=await r2.text();throw new Error('HTTP '+r2.status+' - '+String(et2).slice(0,140));}
  var j2=await r2.json();
  return (j2.choices&&j2.choices[0]&&j2.choices[0].message&&j2.choices[0].message.content)||'';
}

/* ---------- parse jawaban AI: teks polos = terjemahan; baris latin terakhir (hasil Jepang) = romaji ---------- */
function trParse(raw,arah){
  var s=String(raw||'').trim();
  s=s.replace(/^```[a-z]*\n?/i,'').replace(/```\s*$/,'').trim();
  var lines=s.split('\n').map(function(x){return x.trim();}).filter(function(x){return x;});
  // buang baris label kaku kalau AI bandel ("Terjemahan:", "Hasil:", dll)
  lines=lines.filter(function(x){return !/^((hasil\s+)?terjemahannya?( ke)?|translation|artinya|makna)\s*[:：]/i.test(x);});
  var makna, romaji='';
  if(arah==='id-jp'&&lines.length>1){
    var c=lines[lines.length-1];
    if(!/[\u3000-\u30FF\u4E00-\u9FAF\uFF66-\uFF9D]/.test(c)&&/[a-zA-Z]/.test(c)){romaji=c;lines.pop();}
  }
  makna=lines.join('\n').replace(/^["“”「『]|["“”」』]$/g,'').trim();
  if(!makna)makna=String(raw||'').trim()||'(jawaban kosong)';
  return {makna:makna,romaji:romaji,arah:arah};
}

/* ---------- riwayat (localStorage, max 6) ---------- */
var TR_H=[];try{TR_H=JSON.parse(localStorage.getItem('tr-hist')||'[]')||[];}catch(e){TR_H=[];}
function renderHist(w){
  var el=w.querySelector('#tr-hist');if(!el)return;
  if(!TR_H.length){el.innerHTML='';return;}
  el.innerHTML='<span class="tr-hint">riwayat:</span>'+TR_H.map(function(h,i){
    return '<button class="tr-chip" data-h="'+i+'" type="button">'+esc(h.s.slice(0,26))+'</button>';
  }).join('');
  el.querySelectorAll('[data-h]').forEach(function(b){
    b.onclick=function(){var h=TR_H[+b.dataset.h];if(!h)return;w.querySelector('#tr-ta').value=h.s;showRes(w,h.j,h.s);};
  });
}
function trSaveHist(w,j,t){
  TR_H=TR_H.filter(function(h){return h.s!==t;});
  TR_H.unshift({s:t,j:j});TR_H=TR_H.slice(0,6);
  try{localStorage.setItem('tr-hist',JSON.stringify(TR_H));}catch(e){}
  renderHist(w);
}

/* ---------- render hasil: SINGKAT — satu kartu, langsung terjemahannya ---------- */
function showRes(w,j,src){
  var res=w.querySelector('#tr-res');if(!res)return;
  var jpText=(j.arah==='id-jp')?j.makna:src;
  var h='';
  h+='<div class="tr-card">';
  h+='<div class="tr-makna">'+esc(j.makna)+'</div>';
  if(j.romaji)h+='<div class="tr-romaji" style="margin-top:8px">'+esc(j.romaji)+'</div>';
  h+='<div class="tr-act">';
  if(jpText)h+='<button class="tr-mini spk" data-say="'+esc(jpText)+'" type="button">🔊 Dengarkan</button>';
  h+='<button class="tr-mini" data-copy="1" type="button">📋 Salin</button>';
  h+='</div></div>';
  res.innerHTML=h;
  res.querySelector('[data-copy]').onclick=function(){
    var txt=j.makna+(j.romaji?'\n('+j.romaji+')':'');
    try{navigator.clipboard.writeText(txt).then(function(){toast('Tersalin ✓');},function(){toast('Gak bisa salin di sini');});}
    catch(e){toast('Gak bisa salin di sini');}
  };
}
function showGuide(w){
  var res=w.querySelector('#tr-res');
  res.innerHTML='<div class="tr-card tr-guide tr-err" style="border-color:var(--ink,#252B47)"><b>🔑 Belum ada key AI</b>'+
  '<p style="font-size:.92rem;margin:8px 0 0">Fitur ini pakai mesin AI yang sama dengan <b>Sensei</b> — key gratis milik lu sendiri, sekali pasang kepakai terus (translate + chat AI):</p>'+
  '<ol><li>Buka <b>aistudio.google.com/apikey</b> di browser → login Google → <b>Create API key</b> (gratis)</li><li>Copy key-nya (diawali "AIza...")</li><li>Balik ke app → buka <b>问 Sensei AI</b> → tap <b>⚙</b> di kanan atas → tempel key → Simpan</li><li>Balik ke sini, terjemahkan deh 🎉</li></ol>'+
  '<button class="tr-btn tr-btn2" data-openset type="button">Buka pengaturan AI sekarang</button></div>';
  res.querySelector('[data-openset]').onclick=function(){
    try{
      var f=document.getElementById('saib-fab');if(f)f.click();
      setTimeout(function(){try{var g=document.getElementById('saib-gear');if(g)g.click();}catch(e){}},400);
    }catch(e){}
  };
}

/* ---------- view + registrasi ---------- */
function renderTrans(w){
  w.innerHTML=
    vhead('訳','Translate','ほんやく','Terjemahin bebas — Jepang ⇄ Indonesia. Singkat, natural, langsung ke intinya. Pakai key AI yang sama dengan Sensei.')+
    '<div class="panel" style="max-width:640px;margin:18px auto">'+
      '<div><span class="tr-dir" id="tr-dir">🇯🇵 → 🇮🇩</span><span class="tr-hint">arah keteksi otomatis</span></div>'+
      '<textarea id="tr-ta" class="tr-box" placeholder="Tempel / ketik teks di sini… (Jepang atau Indonesia, bebas)"></textarea>'+
      '<div class="tr-ex">coba: '+
        '<button class="tr-chip" data-t="こんにちは、元気ですか？" type="button">こんにちは、元気ですか？</button>'+
        '<button class="tr-chip" data-t="よろしくお願いします" type="button">よろしくお願いします</button>'+
        '<button class="tr-chip" data-t="Saya mau belajar bahasa Jepang, mohon bantuannya ya" type="button">Saya mau belajar Jepang…</button>'+
      '</div>'+
      '<button id="tr-go" class="tr-btn" type="button">ほんやく！ — Terjemahkan</button>'+
      '<div id="tr-res" class="tr-res"></div>'+
      '<div id="tr-hist" class="tr-hist"></div>'+
    '</div>';
  var ta=w.querySelector('#tr-ta'),dir=w.querySelector('#tr-dir'),go=w.querySelector('#tr-go'),res=w.querySelector('#tr-res');
  ta.addEventListener('input',function(){
    var t=ta.value.trim();
    dir.textContent=t?((trDet(t)==='jp-id')?'🇯🇵 → 🇮🇩':'🇮🇩 → 🇯🇵'):'🇯🇵 → 🇮🇩';
  });
  w.querySelectorAll('.tr-chip[data-t]').forEach(function(b){
    b.onclick=function(){ta.value=b.dataset.t;ta.dispatchEvent(new Event('input'));ta.focus();};
  });
  go.onclick=async function(){
    var t=ta.value.trim();
    if(!t){toast('Teks-nya mana? Isi dulu 😄');return;}
    if(!trCfg().key){showGuide(w);return;}
    go.disabled=true;go.textContent='Menerjemahkan…';res.innerHTML=dots();
    try{
      var raw=await trCall(t);
      var j=trParse(raw,trDet(t));
      showRes(w,j,t);trSaveHist(w,j,t);
    }catch(e){
      var m=String(e&&e.message||e);
      res.innerHTML='<div class="tr-card tr-err"><div class="tr-label">gagal</div><div style="font-size:.92rem">'+esc(m)+'</div>'+
      '<p style="font-size:.82rem;opacity:.7;margin:8px 0 0">Penyebab umum: key salah/kadaluarsa, kuota harian penuh (tunggu 10-15 menit), atau internet lagi nggak jalan.</p></div>';
    }finally{
      go.disabled=false;go.textContent='ほんやく！ — Terjemahkan';
    }
  };
  renderHist(w);
}
VIEWS.trans={jp:'ほんやく',label:'Translate',render:renderTrans};
try{buildNav();}catch(e){}
})();
/* [9] UI v4 background 3D (Vanta.js/three.js + orb parallax) DIHAPUS — bikin berat:
   kanvas WebGL render terus + download ~600KB dari CDN tiap buka app.
   Latar sekarang cuma gradasi CSS + blob aurora statis (tetap ada di atasnya). */
