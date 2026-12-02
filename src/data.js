const UNITS=[
{id:'1-1',lv:1,t:'Salam & Perkenalan',zh:'打招呼',py:'dǎ zhāohu',ic:'你',dt:'Hari pertama di kantor',w:`
你|nǐ|kamu
您|nín|Anda (hormat)|您贵姓？~Nín guìxìng?~Siapa nama keluarga Anda?
我|wǒ|saya; aku
他|tā|dia (laki-laki)
她|tā|dia (perempuan)
们|men|penanda jamak untuk orang|我们是同事。~Wǒmen shì tóngshì.~Kami rekan kerja.
好|hǎo|baik; bagus
你好|nǐ hǎo|halo
谢谢|xièxie|terima kasih
不客气|bú kèqi|sama-sama
再见|zàijiàn|sampai jumpa
对不起|duìbuqǐ|maaf
没关系|méi guānxi|tidak apa-apa
请|qǐng|silakan; tolong|请坐。~Qǐng zuò.~Silakan duduk.
叫|jiào|bernama; memanggil|我叫安迪。~Wǒ jiào Āndí.~Nama saya Andi.
名字|míngzi|nama|你叫什么名字？~Nǐ jiào shénme míngzi?~Siapa namamu?
是|shì|adalah
不|bù|tidak
人|rén|orang
中国|Zhōngguó|Tiongkok
印尼|Yìnní|Indonesia (singkatan)
认识|rènshi|kenal|认识你很高兴。~Rènshi nǐ hěn gāoxìng.~Senang berkenalan denganmu.
高兴|gāoxìng|senang
很|hěn|sangat
老师|lǎoshī|guru
学生|xuésheng|pelajar; murid
同学|tóngxué|teman sekelas
朋友|péngyou|teman
先生|xiānsheng|tuan; bapak
小姐|xiǎojiě|nona
什么|shénme|apa
谁|shéi|siapa
哪|nǎ|yang mana|你是哪国人？~Nǐ shì nǎ guó rén?~Kamu orang negara mana?
吗|ma|partikel tanya (ya/tidak)
呢|ne|partikel tanya balik (bagaimana dengan…?)
的|de|penanda kepemilikan ("-nya")|这是我的朋友。~Zhè shì wǒ de péngyou.~Ini teman saya.
也|yě|juga
都|dōu|semua; sama-sama|我们都是印尼人。~Wǒmen dōu shì Yìnní rén.~Kami semua orang Indonesia.`,
g:[
{t:'Pola A 是 B',d:'是 shì menghubungkan dua kata benda, seperti "adalah". Negasinya 不是 bú shì. Jangan pakai 是 sebelum kata sifat.',ex:["我 是 学生。|Wǒ shì xuésheng.|Saya pelajar.","他 不 是 老师。|Tā bú shì lǎoshī.|Dia bukan guru."]},
{t:'Pertanyaan dengan 吗',d:'Tambahkan 吗 ma di akhir kalimat berita untuk membuat pertanyaan ya/tidak. Urutan kata tidak berubah.',ex:["你 是 中国人 吗？|Nǐ shì Zhōngguó rén ma?|Apakah kamu orang Tiongkok?","你 认识 他 吗？|Nǐ rènshi tā ma?|Kamu kenal dia?"]},
{t:'很 + kata sifat',d:'Kata sifat bisa langsung menjadi predikat tanpa 是. 很 hěn hampir selalu dipakai sebagai "jembatan", artinya tidak selalu "sangat".',ex:["我 很 高兴。|Wǒ hěn gāoxìng.|Saya senang.","我 很 好， 你 呢？|Wǒ hěn hǎo, nǐ ne?|Saya baik, kamu bagaimana?"]},
{t:'Perubahan nada (变调 biàndiào)',d:'Dua nada 3 berurutan: yang pertama dibaca nada 2 (nǐ hǎo → ní hǎo). 不 bù menjadi bú sebelum nada 4 (bú shì). Penulisan pinyin umumnya tetap memakai nada asli, kecuali 不 dan 一.',ex:["你 好！|Nǐ hǎo!|Halo!","不 客气。|Bú kèqi.|Sama-sama."]}
],d:[
"A|你好！ 我 叫 王明。|Nǐ hǎo! Wǒ jiào Wáng Míng.|Halo! Nama saya Wang Ming.",
"B|你好！ 我 是 安迪， 我 是 印尼人。|Nǐ hǎo! Wǒ shì Āndí, wǒ shì Yìnní rén.|Halo! Saya Andi, saya orang Indonesia.",
"A|认识 你 很 高兴。|Rènshi nǐ hěn gāoxìng.|Senang berkenalan denganmu.",
"B|我 也 很 高兴。|Wǒ yě hěn gāoxìng.|Saya juga senang."]},

{id:'1-2',lv:1,t:'Angka & Waktu',zh:'数字和时间',py:'shùzì hé shíjiān',ic:'点',dt:'Mengatur jadwal',w:`
一|yī|satu
二|èr|dua
三|sān|tiga
四|sì|empat
五|wǔ|lima
六|liù|enam
七|qī|tujuh
八|bā|delapan
九|jiǔ|sembilan
十|shí|sepuluh
零|líng|nol
几|jǐ|berapa (jumlah kecil)|现在几点？~Xiànzài jǐ diǎn?~Sekarang jam berapa?
多少|duōshao|berapa (jumlah besar)|你们公司有多少人？~Nǐmen gōngsī yǒu duōshao rén?~Perusahaanmu punya berapa orang?
岁|suì|tahun (umur)|我二十六岁。~Wǒ èrshíliù suì.~Saya 26 tahun.
年|nián|tahun
月|yuè|bulan
号|hào|tanggal; nomor|今天几号？~Jīntiān jǐ hào?~Hari ini tanggal berapa?
星期|xīngqī|minggu; hari dalam minggu|今天星期一。~Jīntiān xīngqīyī.~Hari ini Senin.
今天|jīntiān|hari ini
明天|míngtiān|besok
昨天|zuótiān|kemarin
现在|xiànzài|sekarang
点|diǎn|pukul; jam|我九点上班。~Wǒ jiǔ diǎn shàngbān.~Saya masuk kerja jam 9.
分钟|fēnzhōng|menit
时候|shíhou|waktu; saat|你什么时候来？~Nǐ shénme shíhou lái?~Kapan kamu datang?
上午|shàngwǔ|pagi (sebelum jam 12)
中午|zhōngwǔ|tengah hari
下午|xiàwǔ|siang–sore (setelah jam 12)
个|gè|kata bantu bilangan umum
本|běn|kata bantu untuk buku
些|xiē|beberapa`,
g:[
{t:'Angka + kata bantu + benda',d:'Bahasa Mandarin wajib memakai kata bantu bilangan (量词 liàngcí) di antara angka dan benda. 个 gè paling umum; 本 běn untuk buku.',ex:["三 个 人|Sān gè rén|Tiga orang","我 有 两 本 书。|Wǒ yǒu liǎng běn shū.|Saya punya dua buku."]},
{t:'Urutan tanggal: besar ke kecil',d:'Tahun → bulan → tanggal → hari → jam. Kebalikan dari bahasa Indonesia.',ex:["今天 是 十二月 一 号。|Jīntiān shì shí'èr yuè yī hào.|Hari ini tanggal 1 Desember.","明天 下午 三 点|Míngtiān xiàwǔ sān diǎn|Besok jam 3 sore"]},
{t:'几 vs 多少',d:'几 jǐ untuk jumlah yang diduga kecil (di bawah 10) dan wajib diikuti kata bantu. 多少 duōshao untuk jumlah besar atau tak tentu, kata bantu boleh dihilangkan.',ex:["你 有 几 个 中国 朋友？|Nǐ yǒu jǐ gè Zhōngguó péngyou?|Kamu punya berapa teman orang Tiongkok?","这个 多少 钱？|Zhège duōshao qián?|Ini harganya berapa?"]}
],d:[
"A|现在 几 点？|Xiànzài jǐ diǎn?|Sekarang jam berapa?",
"B|现在 九 点 十 分。|Xiànzài jiǔ diǎn shí fēn.|Sekarang jam 9 lewat 10.",
"A|我们 什么 时候 去？|Wǒmen shénme shíhou qù?|Kita kapan pergi?",
"B|明天 下午 三 点。|Míngtiān xiàwǔ sān diǎn.|Besok jam 3 sore."]},

{id:'1-3',lv:1,t:'Aktivitas & Tempat',zh:'日常活动',py:'rìcháng huódòng',ic:'去',dt:'Ngobrol di pantry',w:`
工作|gōngzuò|bekerja; pekerjaan|你在哪儿工作？~Nǐ zài nǎr gōngzuò?~Kamu bekerja di mana?
去|qù|pergi
来|lái|datang
回|huí|kembali; pulang|我六点回家。~Wǒ liù diǎn huí jiā.~Saya pulang jam 6.
在|zài|di; sedang
做|zuò|melakukan; membuat|你做什么工作？~Nǐ zuò shénme gōngzuò?~Pekerjaanmu apa?
看|kàn|melihat; membaca; menonton
听|tīng|mendengar
说|shuō|berbicara; berkata
读|dú|membaca (bersuara)
写|xiě|menulis
学习|xuéxí|belajar
打电话|dǎ diànhuà|menelepon|我给你打电话。~Wǒ gěi nǐ dǎ diànhuà.~Saya akan meneleponmu.
电脑|diànnǎo|komputer
喜欢|xǐhuan|suka
想|xiǎng|ingin; berpikir; rindu
会|huì|bisa (keterampilan); akan|你会说汉语吗？~Nǐ huì shuō Hànyǔ ma?~Kamu bisa bahasa Mandarin?
能|néng|dapat; mampu|明天你能来吗？~Míngtiān nǐ néng lái ma?~Besok kamu bisa datang?
住|zhù|tinggal
睡觉|shuìjiào|tidur
开|kāi|membuka; menyetir
坐|zuò|duduk; naik (kendaraan)
出租车|chūzūchē|taksi
飞机|fēijī|pesawat
家|jiā|rumah; keluarga
学校|xuéxiào|sekolah
医院|yīyuàn|rumah sakit
商店|shāngdiàn|toko
饭店|fàndiàn|restoran; hotel
火车站|huǒchēzhàn|stasiun kereta
北京|Běijīng|Beijing
哪儿|nǎr|di mana
这|zhè|ini
那|nà|itu
怎么|zěnme|bagaimana (caranya)|你怎么去公司？~Nǐ zěnme qù gōngsī?~Kamu ke kantor naik apa?
怎么样|zěnmeyàng|bagaimana (keadaannya)`,
g:[
{t:'Subjek + Waktu + Tempat + Kerja',d:'Keterangan waktu dan tempat diletakkan SEBELUM kata kerja, bukan di akhir kalimat seperti bahasa Indonesia.',ex:["我 明天 在 家 工作。|Wǒ míngtiān zài jiā gōngzuò.|Besok saya bekerja di rumah.","他 下午 去 医院。|Tā xiàwǔ qù yīyuàn.|Sore ini dia ke rumah sakit."]},
{t:'会, 能, 想',d:'会 huì = bisa karena belajar (keterampilan). 能 néng = mampu atau diizinkan dalam situasi tertentu. 想 xiǎng = ingin.',ex:["我 会 开 车。|Wǒ huì kāi chē.|Saya bisa menyetir.","我 想 去 北京。|Wǒ xiǎng qù Běijīng.|Saya ingin ke Beijing."]},
{t:'坐 + kendaraan + 去',d:'Menyebut moda transportasi: 坐 zuò + kendaraan + 去/来 + tujuan.',ex:["我 坐 出租车 去 火车站。|Wǒ zuò chūzūchē qù huǒchēzhàn.|Saya naik taksi ke stasiun."]}
],d:[
"A|你 怎么 来 公司？|Nǐ zěnme lái gōngsī?|Kamu ke kantor naik apa?",
"B|我 坐 出租车 来。|Wǒ zuò chūzūchē lái.|Saya naik taksi.",
"A|你 喜欢 你 的 工作 吗？|Nǐ xǐhuan nǐ de gōngzuò ma?|Kamu suka pekerjaanmu?",
"B|很 喜欢！ 我 想 在 这儿 学习 汉语。|Hěn xǐhuan! Wǒ xiǎng zài zhèr xuéxí Hànyǔ.|Suka sekali! Saya ingin belajar Mandarin di sini."]},

{id:'1-4',lv:1,t:'Makan, Belanja & Keluarga',zh:'吃饭与购物',py:'chīfàn yǔ gòuwù',ic:'吃',dt:'Makan siang dengan rekan',w:`
吃|chī|makan
喝|hē|minum
水|shuǐ|air
茶|chá|teh
米饭|mǐfàn|nasi
菜|cài|sayur; masakan|这个菜很好吃。~Zhège cài hěn hǎochī.~Masakan ini enak.
水果|shuǐguǒ|buah
苹果|píngguǒ|apel
杯子|bēizi|gelas; cangkir
钱|qián|uang
块|kuài|yuan (satuan uang, lisan)|一杯茶十块钱。~Yì bēi chá shí kuài qián.~Segelas teh 10 yuan.
买|mǎi|membeli
东西|dōngxi|barang
衣服|yīfu|baju
多|duō|banyak
少|shǎo|sedikit
大|dà|besar
小|xiǎo|kecil
太|tài|terlalu|太好了！~Tài hǎo le!~Bagus sekali!
冷|lěng|dingin
热|rè|panas
漂亮|piàoliang|cantik; indah
有|yǒu|punya; ada
没有|méiyǒu|tidak punya; tidak ada|我没有时间。~Wǒ méiyǒu shíjiān.~Saya tidak punya waktu.
和|hé|dan
爸爸|bàba|ayah
妈妈|māma|ibu
儿子|érzi|anak laki-laki
女儿|nǚ'ér|anak perempuan
天气|tiānqì|cuaca
下雨|xià yǔ|hujan
了|le|penanda selesai / perubahan
汉语|Hànyǔ|bahasa Mandarin
书|shū|buku
电影|diànyǐng|film`,
g:[
{t:'有 dan 没有',d:'Negasi 有 yǒu selalu 没有 méiyǒu, BUKAN 不有.',ex:["我 有 一 个 女儿。|Wǒ yǒu yí gè nǚ'ér.|Saya punya seorang anak perempuan.","今天 没有 下雨。|Jīntiān méiyǒu xià yǔ.|Hari ini tidak hujan."]},
{t:'了 untuk tindakan selesai',d:'了 le setelah kata kerja menunjukkan tindakan sudah terjadi. Negasinya 没 méi + kata kerja (tanpa 了).',ex:["我 买 了 三 个 苹果。|Wǒ mǎi le sān gè píngguǒ.|Saya sudah membeli tiga apel.","他 没 喝 茶。|Tā méi hē chá.|Dia tidak minum teh."]},
{t:'太 … 了',d:'太 tài + kata sifat + 了 le = "terlalu…" atau "…sekali", untuk keluhan maupun kekaguman.',ex:["今天 太 热 了！|Jīntiān tài rè le!|Hari ini panas sekali!","这 件 衣服 太 漂亮 了。|Zhè jiàn yīfu tài piàoliang le.|Baju ini cantik sekali."]}
],d:[
"A|你 想 吃 什么？|Nǐ xiǎng chī shénme?|Kamu mau makan apa?",
"B|我 想 吃 米饭 和 菜。|Wǒ xiǎng chī mǐfàn hé cài.|Saya mau nasi dan sayur.",
"A|你 喝 茶 吗？|Nǐ hē chá ma?|Kamu minum teh?",
"B|好！ 这个 多少 钱？|Hǎo! Zhège duōshao qián?|Boleh! Ini berapa?",
"A|二十 块。|Èrshí kuài.|20 yuan."]},

{id:'2-1',lv:2,t:'Kantor & Jadwal',zh:'办公室',py:'bàngōngshì',ic:'忙',dt:'Minta bantuan rekan',w:`
公司|gōngsī|perusahaan; kantor|我在一家中国公司工作。~Wǒ zài yì jiā Zhōngguó gōngsī gōngzuò.~Saya bekerja di sebuah perusahaan Tiongkok.
上班|shàngbān|masuk kerja|你几点上班？~Nǐ jǐ diǎn shàngbān?~Kamu masuk kerja jam berapa?
下班|xiàbān|pulang kerja
忙|máng|sibuk
累|lèi|lelah
时间|shíjiān|waktu|你明天有时间吗？~Nǐ míngtiān yǒu shíjiān ma?~Besok kamu ada waktu?
小时|xiǎoshí|jam (durasi)|我每天工作八个小时。~Wǒ měi tiān gōngzuò bā gè xiǎoshí.~Saya bekerja 8 jam sehari.
开始|kāishǐ|mulai
完|wán|selesai (setelah kata kerja)
已经|yǐjīng|sudah|我已经吃饭了。~Wǒ yǐjīng chī fàn le.~Saya sudah makan.
正在|zhèngzài|sedang
准备|zhǔnbèi|menyiapkan; bersiap
事情|shìqing|urusan; hal
问题|wèntí|masalah; pertanyaan|没问题！~Méi wèntí!~Tidak masalah!
问|wèn|bertanya
回答|huídá|menjawab
告诉|gàosu|memberi tahu|请告诉我你的手机号。~Qǐng gàosu wǒ nǐ de shǒujī hào.~Tolong beri tahu nomor HP-mu.
知道|zhīdào|tahu
懂|dǒng|mengerti|你懂我的意思吗？~Nǐ dǒng wǒ de yìsi ma?~Kamu mengerti maksud saya?
意思|yìsi|arti; maksud
帮助|bāngzhù|membantu; bantuan
介绍|jièshào|memperkenalkan
欢迎|huānyíng|selamat datang; menyambut
大家|dàjiā|semua orang|大家好！~Dàjiā hǎo!~Halo semuanya!
手机|shǒujī|ponsel
等|děng|menunggu
找|zhǎo|mencari
给|gěi|memberi; untuk/kepada
一下|yíxià|sebentar (melunakkan permintaan)
早上|zǎoshang|pagi hari
晚上|wǎnshang|malam
起床|qǐchuáng|bangun tidur
休息|xiūxi|istirahat
每|měi|setiap
吧|ba|partikel ajakan/saran|我们走吧。~Wǒmen zǒu ba.~Ayo kita pergi.`,
g:[
{t:'正在 … (呢) — sedang',d:'正在 zhèngzài + kata kerja menunjukkan tindakan sedang berlangsung. 呢 ne di akhir boleh ditambah.',ex:["经理 正在 打 电话。|Jīnglǐ zhèngzài dǎ diànhuà.|Manajer sedang menelepon.","我们 正在 吃 饭 呢。|Wǒmen zhèngzài chī fàn ne.|Kami sedang makan."]},
{t:'已经 … 了 — sudah',d:'已经 yǐjīng sebelum kata kerja dan 了 le di akhir kalimat untuk menyatakan sesuatu sudah terjadi.',ex:["他 已经 下班 了。|Tā yǐjīng xiàbān le.|Dia sudah pulang kerja.","我 已经 准备 好 了。|Wǒ yǐjīng zhǔnbèi hǎo le.|Saya sudah siap."]},
{t:'给 + orang + kata kerja',d:'给 gěi sebelum kata kerja berarti "untuk/kepada" seseorang.',ex:["我 给 你 打 电话。|Wǒ gěi nǐ dǎ diànhuà.|Saya telepon kamu.","请 给 我 介绍 一下。|Qǐng gěi wǒ jièshào yíxià.|Tolong perkenalkan kepada saya."]}
],d:[
"A|你 现在 忙 吗？|Nǐ xiànzài máng ma?|Kamu lagi sibuk?",
"B|有 一点儿 忙， 什么 事情？|Yǒu yìdiǎnr máng, shénme shìqing?|Agak sibuk, ada urusan apa?",
"A|你 能 帮助 我 吗？ 我 不 懂 这个 问题。|Nǐ néng bāngzhù wǒ ma? Wǒ bù dǒng zhège wèntí.|Bisa bantu saya? Saya tidak paham masalah ini.",
"B|没 问题， 等 我 十 分钟 吧。|Méi wèntí, děng wǒ shí fēnzhōng ba.|Tidak masalah, tunggu saya 10 menit ya."]},

{id:'2-2',lv:2,t:'Perjalanan & Arah',zh:'出行',py:'chūxíng',ic:'路',dt:'Tanya arah ke hotel',w:`
机场|jīchǎng|bandara
公共汽车|gōnggòng qìchē|bus umum
票|piào|tiket|我买了两张票。~Wǒ mǎi le liǎng zhāng piào.~Saya sudah membeli dua tiket.
旅游|lǚyóu|berwisata
宾馆|bīnguǎn|hotel
房间|fángjiān|kamar
路|lù|jalan
远|yuǎn|jauh
近|jìn|dekat
离|lí|berjarak dari|公司离我家很近。~Gōngsī lí wǒ jiā hěn jìn.~Kantor dekat dari rumah saya.
从|cóng|dari
到|dào|sampai; tiba; ke
往|wǎng|menuju; ke arah|往前走。~Wǎng qián zǒu.~Jalan lurus ke depan.
走|zǒu|berjalan; pergi
进|jìn|masuk|请进！~Qǐng jìn!~Silakan masuk!
出|chū|keluar
左边|zuǒbian|sebelah kiri
右边|yòubian|sebelah kanan
旁边|pángbiān|di samping
外|wài|luar
快|kuài|cepat
慢|màn|lambat
次|cì|kali|我去过两次北京。~Wǒ qù guo liǎng cì Běijīng.~Saya sudah dua kali ke Beijing.
第一|dì-yī|pertama
一起|yìqǐ|bersama
过|guo|pernah (setelah kata kerja)
晴|qíng|cerah
阴|yīn|mendung
雪|xuě|salju`,
g:[
{t:'A 离 B 远/近',d:'Untuk jarak: tempat A + 离 lí + tempat B + 远/近.',ex:["机场 离 这儿 很 远。|Jīchǎng lí zhèr hěn yuǎn.|Bandara jauh dari sini.","我 家 离 公司 不 远。|Wǒ jiā lí gōngsī bù yuǎn.|Rumah saya tidak jauh dari kantor."]},
{t:'从 … 到 …',d:'"Dari … sampai …", untuk tempat maupun waktu.',ex:["从 公司 到 机场 要 一 个 小时。|Cóng gōngsī dào jīchǎng yào yí gè xiǎoshí.|Dari kantor ke bandara butuh satu jam.","我 从 九 点 到 五 点 上班。|Wǒ cóng jiǔ diǎn dào wǔ diǎn shàngbān.|Saya kerja dari jam 9 sampai jam 5."]},
{t:'Kata kerja + 过 — pengalaman',d:'过 guo setelah kata kerja = pernah. Negasinya 没 + kata kerja + 过.',ex:["我 去 过 中国。|Wǒ qù guo Zhōngguó.|Saya pernah ke Tiongkok.","他 没 坐 过 飞机。|Tā méi zuò guo fēijī.|Dia belum pernah naik pesawat."]}
],d:[
"A|请问， 宾馆 离 这儿 远 吗？|Qǐngwèn, bīnguǎn lí zhèr yuǎn ma?|Permisi, hotelnya jauh dari sini?",
"B|不 远， 往 前 走， 在 银行 右边。|Bù yuǎn, wǎng qián zǒu, zài yínháng yòubian.|Tidak jauh, jalan lurus, di sebelah kanan bank.",
"A|走 路 要 多 长 时间？|Zǒu lù yào duō cháng shíjiān?|Jalan kaki butuh berapa lama?",
"B|十 分钟 就 到 了。|Shí fēnzhōng jiù dào le.|10 menit sudah sampai."]},

{id:'2-3',lv:2,t:'Pesan & Belanja',zh:'点菜与购物',py:'diǎn cài yǔ gòuwù',ic:'买',dt:'Pesan kopi untuk tamu',w:`
好吃|hǎochī|enak
咖啡|kāfēi|kopi
牛奶|niúnǎi|susu
鸡蛋|jīdàn|telur
面条|miàntiáo|mi
鱼|yú|ikan
羊肉|yángròu|daging kambing
西瓜|xīguā|semangka
服务员|fúwùyuán|pelayan|服务员，我要一杯咖啡。~Fúwùyuán, wǒ yào yì bēi kāfēi.~Mas, saya mau secangkir kopi.
贵|guì|mahal
便宜|piányi|murah|能便宜一点儿吗？~Néng piányi yìdiǎnr ma?~Bisa lebih murah sedikit?
卖|mài|menjual
件|jiàn|kata bantu untuk baju/urusan
颜色|yánsè|warna
红|hóng|merah
白|bái|putih
黑|hēi|hitam
新|xīn|baru
百|bǎi|ratus
千|qiān|ribu
两|liǎng|dua (sebelum kata bantu)
要|yào|mau; perlu; akan
可以|kěyǐ|boleh; bisa|我可以试试吗？~Wǒ kěyǐ shìshi ma?~Boleh saya coba?
还|hái|masih; lagi; juga|还要别的吗？~Hái yào bié de ma?~Mau yang lain lagi?
最|zuì|paling
比|bǐ|dibanding|这件比那件便宜。~Zhè jiàn bǐ nà jiàn piányi.~Yang ini lebih murah dari yang itu.
送|sòng|mengantar; memberi hadiah
穿|chuān|memakai (pakaian)`,
g:[
{t:'Perbandingan dengan 比',d:'A + 比 bǐ + B + kata sifat. JANGAN tambahkan 很 sebelum kata sifat. Selisihnya diletakkan di belakang.',ex:["这 件 比 那 件 便宜。|Zhè jiàn bǐ nà jiàn piányi.|Yang ini lebih murah dari yang itu.","咖啡 比 茶 贵 五 块。|Kāfēi bǐ chá guì wǔ kuài.|Kopi 5 yuan lebih mahal dari teh."]},
{t:'两 vs 二',d:'Sebelum kata bantu bilangan pakai 两 liǎng (两个人). Saat berhitung, menyebut nomor, atau angka seperti 十二 pakai 二 èr.',ex:["我 要 两 杯 咖啡。|Wǒ yào liǎng bēi kāfēi.|Saya mau dua cangkir kopi."]},
{t:'Kata sifat + 一点儿',d:'Untuk meminta "lebih … sedikit", taruh 一点儿 yìdiǎnr SETELAH kata sifat.',ex:["能 便宜 一点儿 吗？|Néng piányi yìdiǎnr ma?|Bisa lebih murah sedikit?","请 说 慢 一点儿。|Qǐng shuō màn yìdiǎnr.|Tolong bicara lebih pelan."]}
],d:[
"A|服务员， 我们 要 两 杯 咖啡。|Fúwùyuán, wǒmen yào liǎng bēi kāfēi.|Mas, kami mau dua cangkir kopi.",
"B|好 的， 还 要 别的 吗？|Hǎo de, hái yào biéde ma?|Baik, ada tambahan lain?",
"A|再 要 一 杯 牛奶。 一共 多少 钱？|Zài yào yì bēi niúnǎi. Yígòng duōshao qián?|Tambah segelas susu. Totalnya berapa?",
"B|一共 六十八 块。|Yígòng liùshíbā kuài.|Totalnya 68 yuan."]},

{id:'2-4',lv:2,t:'Kesehatan & Alasan',zh:'生活与爱好',py:'shēnghuó yǔ àihào',ic:'乐',dt:'Izin sakit',w:`
身体|shēntǐ|badan; kesehatan|你身体怎么样？~Nǐ shēntǐ zěnmeyàng?~Bagaimana kesehatanmu?
生病|shēngbìng|jatuh sakit
药|yào|obat
眼睛|yǎnjing|mata
运动|yùndòng|olahraga
跑步|pǎobù|lari
游泳|yóuyǒng|berenang
唱歌|chànggē|bernyanyi
跳舞|tiàowǔ|menari
玩|wán|bermain
笑|xiào|tertawa; tersenyum
快乐|kuàilè|gembira|生日快乐！~Shēngrì kuàilè!~Selamat ulang tahun!
生日|shēngrì|ulang tahun
觉得|juéde|merasa; berpendapat|我觉得这个计划很好。~Wǒ juéde zhège jìhuà hěn hǎo.~Menurut saya rencana ini bagus.
希望|xīwàng|berharap; harapan
可能|kěnéng|mungkin
真|zhēn|sungguh; benar-benar
非常|fēicháng|sangat; luar biasa
因为|yīnwèi|karena
所以|suǒyǐ|jadi; oleh karena itu
虽然|suīrán|meskipun
但是|dànshì|tetapi
为什么|wèishénme|mengapa
别|bié|jangan|别担心。~Bié dānxīn.~Jangan khawatir.
让|ràng|membuat; menyuruh; membiarkan
得|de|penanda pelengkap derajat|他汉语说得很好。~Tā Hànyǔ shuō de hěn hǎo.~Bahasa Mandarinnya bagus.
丈夫|zhàngfu|suami
妻子|qīzi|istri
孩子|háizi|anak
哥哥|gēge|kakak laki-laki
姐姐|jiějie|kakak perempuan`,
g:[
{t:'因为 … 所以 …',d:'Sebab-akibat. Bisa memakai keduanya sekaligus atau salah satu saja.',ex:["因为 下雨， 所以 我 没 去 跑步。|Yīnwèi xià yǔ, suǒyǐ wǒ méi qù pǎobù.|Karena hujan, saya tidak jadi lari."]},
{t:'虽然 … 但是 …',d:'"Meskipun … tetapi …". Berbeda dengan bahasa Indonesia, kedua kata ini lazim dipakai bersamaan.',ex:["虽然 工作 很 累， 但是 我 很 快乐。|Suīrán gōngzuò hěn lèi, dànshì wǒ hěn kuàilè.|Meskipun kerja melelahkan, saya senang."]},
{t:'Kata kerja + 得 + penilaian',d:'Menilai cara atau tingkat suatu tindakan: kata kerja + 得 de + kata sifat. Bila ada objek, ulangi kata kerjanya atau taruh objek di depan.',ex:["他 跑 得 很 快。|Tā pǎo de hěn kuài.|Larinya cepat.","你 唱 歌 唱 得 真 好！|Nǐ chàng gē chàng de zhēn hǎo!|Nyanyianmu bagus sekali!"]}
],d:[
"A|你 怎么 了？|Nǐ zěnme le?|Kamu kenapa?",
"B|我 觉得 身体 不 太 好， 可能 生病 了。|Wǒ juéde shēntǐ bú tài hǎo, kěnéng shēngbìng le.|Badan saya kurang enak, mungkin sakit.",
"A|那 你 别 上班 了， 回 家 休息 吧。|Nà nǐ bié shàngbān le, huí jiā xiūxi ba.|Kalau begitu jangan kerja dulu, pulang dan istirahat.",
"B|谢谢 经理， 我 吃 了 药 就 好 了。|Xièxie jīnglǐ, wǒ chī le yào jiù hǎo le.|Terima kasih Pak, minum obat pasti baikan."]},

{id:'3-1',lv:3,t:'Rapat & Keputusan',zh:'开会',py:'kāihuì',ic:'会',dt:'Persiapan rapat',w:`
会议|huìyì|rapat|明天的会议很重要。~Míngtiān de huìyì hěn zhòngyào.~Rapat besok sangat penting.
经理|jīnglǐ|manajer
同事|tóngshì|rekan kerja
办公室|bàngōngshì|kantor (ruangan)
安排|ānpái|mengatur; jadwal|我来安排时间。~Wǒ lái ānpái shíjiān.~Biar saya yang mengatur waktunya.
计划|jìhuà|rencana; merencanakan
决定|juédìng|memutuskan; keputusan|经理决定下个月开始。~Jīnglǐ juédìng xià ge yuè kāishǐ.~Manajer memutuskan mulai bulan depan.
解决|jiějué|menyelesaikan (masalah)|这个问题必须马上解决。~Zhège wèntí bìxū mǎshàng jiějué.~Masalah ini harus segera diselesaikan.
发现|fāxiàn|menemukan; menyadari
关于|guānyú|tentang; mengenai
检查|jiǎnchá|memeriksa|请再检查一下。~Qǐng zài jiǎnchá yíxià.~Tolong periksa sekali lagi.
完成|wánchéng|menyelesaikan (tugas)
同意|tóngyì|setuju
选择|xuǎnzé|memilih; pilihan
认为|rènwéi|berpendapat
要求|yāoqiú|permintaan; menuntut
重要|zhòngyào|penting
提高|tígāo|meningkatkan|我想提高我的汉语水平。~Wǒ xiǎng tígāo wǒ de Hànyǔ shuǐpíng.~Saya ingin meningkatkan level Mandarin saya.
水平|shuǐpíng|level; taraf
努力|nǔlì|berusaha keras
简单|jiǎndān|sederhana
清楚|qīngchu|jelas|你说得很清楚。~Nǐ shuō de hěn qīngchu.~Penjelasanmu sangat jelas.
机会|jīhuì|kesempatan
应该|yīnggāi|seharusnya
必须|bìxū|harus
了解|liǎojiě|memahami; mengetahui
记得|jìde|ingat
忘记|wàngjì|lupa|别忘记带电脑。~Bié wàngjì dài diànnǎo.~Jangan lupa bawa laptop.
把|bǎ|penanda objek (kalimat 把)`,
g:[
{t:'Kalimat 把',d:'Subjek + 把 bǎ + objek + kata kerja + hasil/arah. Dipakai untuk menekankan apa yang terjadi pada objek. Kata kerjanya tidak boleh berdiri sendiri.',ex:["请 把 计划 发 给 我。|Qǐng bǎ jìhuà fā gěi wǒ.|Tolong kirimkan rencananya ke saya.","我 把 问题 解决 了。|Wǒ bǎ wèntí jiějué le.|Saya sudah menyelesaikan masalahnya."]},
{t:'应该 vs 必须',d:'应该 yīnggāi = seharusnya (saran). 必须 bìxū = harus (wajib). Negasi 必须 adalah 不用 búyòng (tidak perlu).',ex:["你 应该 早 一点儿 来。|Nǐ yīnggāi zǎo yìdiǎnr lái.|Kamu seharusnya datang lebih awal.","我们 必须 今天 完成。|Wǒmen bìxū jīntiān wánchéng.|Kita harus selesai hari ini."]},
{t:'关于 … — tentang',d:'关于 guānyú + topik, biasanya di awal kalimat atau sebelum kata benda dengan 的.',ex:["关于 这个 问题， 我们 明天 再 说。|Guānyú zhège wèntí, wǒmen míngtiān zài shuō.|Soal masalah ini, kita bahas besok."]}
],d:[
"A|经理， 明天 的 会议 几 点 开始？|Jīnglǐ, míngtiān de huìyì jǐ diǎn kāishǐ?|Pak, rapat besok mulai jam berapa?",
"B|上午 十 点。 你 把 计划 准备 好 了 吗？|Shàngwǔ shí diǎn. Nǐ bǎ jìhuà zhǔnbèi hǎo le ma?|Jam 10 pagi. Rencananya sudah kamu siapkan?",
"A|准备 好 了。 我 发现 一 个 问题 需要 解决。|Zhǔnbèi hǎo le. Wǒ fāxiàn yí gè wèntí xūyào jiějué.|Sudah. Saya menemukan satu masalah yang perlu diselesaikan.",
"B|好， 开会 的 时候 告诉 大家。|Hǎo, kāihuì de shíhou gàosu dàjiā.|Baik, sampaikan ke semua saat rapat."]},

{id:'3-2',lv:3,t:'Rutinitas & Email',zh:'时间与邮件',py:'shíjiān yǔ yóujiàn',ic:'邮',dt:'Terlambat lagi',w:`
以前|yǐqián|sebelum; dulu
以后|yǐhòu|setelah; nanti|下班以后给我打电话。~Xiàbān yǐhòu gěi wǒ dǎ diànhuà.~Telepon saya setelah pulang kerja.
最近|zuìjìn|akhir-akhir ini|你最近忙吗？~Nǐ zuìjìn máng ma?~Akhir-akhir ini sibuk?
刚才|gāngcái|barusan
马上|mǎshàng|segera|我马上到。~Wǒ mǎshàng dào.~Saya segera sampai.
一直|yìzhí|terus-menerus; selalu
终于|zhōngyú|akhirnya|我们终于完成了！~Wǒmen zhōngyú wánchéng le!~Akhirnya kita selesai!
突然|tūrán|tiba-tiba
经常|jīngcháng|sering
总是|zǒngshì|selalu
又|yòu|lagi (sudah terjadi)
迟到|chídào|terlambat|对不起，我迟到了。~Duìbuqǐ, wǒ chídào le.~Maaf, saya terlambat.
周末|zhōumò|akhir pekan
结束|jiéshù|berakhir
发|fā|mengirim (pesan/email)
电子邮件|diànzǐ yóujiàn|email|我给你发了电子邮件。~Wǒ gěi nǐ fā le diànzǐ yóujiàn.~Saya sudah mengirim email kepadamu.
需要|xūyào|membutuhkan
担心|dānxīn|khawatir
着急|zháojí|cemas; terburu-buru
方便|fāngbiàn|praktis; senggang|你什么时候方便？~Nǐ shénme shíhou fāngbiàn?~Kapan kamu senggang?
附近|fùjìn|sekitar
地铁|dìtiě|kereta bawah tanah; MRT
换|huàn|mengganti; menukar
坏|huài|rusak; buruk
习惯|xíguàn|kebiasaan; terbiasa
才|cái|baru (lebih lambat dari dugaan)
就|jiù|langsung; sudah (lebih cepat)
只|zhǐ|hanya
先|xiān|dulu; terlebih dahulu
然后|ránhòu|kemudian`,
g:[
{t:'先 … 然后 …',d:'Urutan langkah: "pertama … lalu …". Cocok untuk menjelaskan prosedur kerja.',ex:["我 先 检查 邮件， 然后 开会。|Wǒ xiān jiǎnchá yóujiàn, ránhòu kāihuì.|Saya cek email dulu, lalu rapat."]},
{t:'一 … 就 …',d:'"Begitu … langsung …" untuk dua tindakan yang berurutan cepat.',ex:["我 一 下班 就 回 家。|Wǒ yí xiàbān jiù huí jiā.|Begitu selesai kerja, saya langsung pulang."]},
{t:'才 vs 就',d:'就 jiù = lebih cepat/awal dari dugaan (biasanya diakhiri 了). 才 cái = lebih lambat dari dugaan (tanpa 了).',ex:["他 八 点 就 到 了。|Tā bā diǎn jiù dào le.|Dia sudah tiba jam 8.","他 十 点 才 到。|Tā shí diǎn cái dào.|Dia baru tiba jam 10."]}
],d:[
"A|你 怎么 又 迟到 了？|Nǐ zěnme yòu chídào le?|Kenapa kamu terlambat lagi?",
"B|对不起， 地铁 突然 坏 了。|Duìbuqǐ, dìtiě tūrán huài le.|Maaf, MRT-nya tiba-tiba rusak.",
"A|没 关系， 以后 早 一点儿 出 门。|Méi guānxi, yǐhòu zǎo yìdiǎnr chū mén.|Tidak apa-apa, lain kali berangkat lebih awal.",
"B|好 的， 我 马上 把 邮件 发 给 您。|Hǎo de, wǒ mǎshàng bǎ yóujiàn fā gěi nín.|Baik, saya segera kirim emailnya ke Bapak."]},

{id:'3-3',lv:3,t:'Layanan & Urusan',zh:'服务与办事',py:'fúwù yǔ bànshì',ic:'办',dt:'Komplain di hotel',w:`
银行|yínháng|bank
信用卡|xìnyòngkǎ|kartu kredit|可以用信用卡吗？~Kěyǐ yòng xìnyòngkǎ ma?~Bisa bayar pakai kartu kredit?
用|yòng|memakai
借|jiè|meminjam; meminjamkan
还|huán|mengembalikan|我明天还你钱。~Wǒ míngtiān huán nǐ qián.~Besok saya kembalikan uangmu.
被|bèi|oleh (kalimat pasif)
护照|hùzhào|paspor
行李箱|xínglixiāng|koper
地图|dìtú|peta
菜单|càidān|menu
饮料|yǐnliào|minuman
楼|lóu|gedung; lantai|我们的办公室在五楼。~Wǒmen de bàngōngshì zài wǔ lóu.~Kantor kami di lantai 5.
层|céng|lantai; tingkat
电梯|diàntī|lift
空调|kōngtiáo|AC
打扫|dǎsǎo|membersihkan
客人|kèrén|tamu; pelanggan
满意|mǎnyì|puas|客人对我们的服务很满意。~Kèrén duì wǒmen de fúwù hěn mǎnyì.~Tamu puas dengan layanan kami.
热情|rèqíng|ramah; antusias
放心|fàngxīn|tenang; jangan khawatir|你放心，我会办好的。~Nǐ fàngxīn, wǒ huì bàn hǎo de.~Tenang saja, akan saya urus dengan baik.
当然|dāngrán|tentu saja
或者|huòzhě|atau (pernyataan)
还是|háishi|atau (pertanyaan)|你喝茶还是咖啡？~Nǐ hē chá háishi kāfēi?~Kamu minum teh atau kopi?
如果|rúguǒ|jika
比较|bǐjiào|relatif; cukup
更|gèng|lebih
礼物|lǐwù|hadiah`,
g:[
{t:'Kalimat pasif 被',d:'Penerima + 被 bèi + pelaku + kata kerja + hasil. Sering untuk kejadian yang kurang menyenangkan.',ex:["我 的 护照 被 人 拿 走 了。|Wǒ de hùzhào bèi rén ná zǒu le.|Paspor saya diambil orang.","空调 被 同事 打开 了。|Kōngtiáo bèi tóngshì dǎkāi le.|AC dinyalakan oleh rekan."]},
{t:'还是 vs 或者',d:'Keduanya berarti "atau". 还是 háishi untuk pertanyaan pilihan; 或者 huòzhě untuk pernyataan.',ex:["你 今天 去 还是 明天 去？|Nǐ jīntiān qù háishi míngtiān qù?|Kamu pergi hari ini atau besok?","今天 或者 明天 都 可以。|Jīntiān huòzhě míngtiān dōu kěyǐ.|Hari ini atau besok sama-sama bisa."]},
{t:'如果 … 就 …',d:'Kalimat syarat: "Jika … maka …".',ex:["如果 你 不 满意， 我们 就 给 你 换。|Rúguǒ nǐ bù mǎnyì, wǒmen jiù gěi nǐ huàn.|Jika tidak puas, kami akan menggantinya."]},
{t:'Angka 1 dibaca yāo',d:'Dalam nomor kamar, telepon, dan nomor penerbangan, angka 1 dibaca yāo agar tidak tertukar dengan 七 qī.',ex:["一二零八 房间|Yāo èr líng bā fángjiān|Kamar 1208"]}
],d:[
"A|你好， 我 房间 的 空调 坏 了。|Nǐ hǎo, wǒ fángjiān de kōngtiáo huài le.|Halo, AC di kamar saya rusak.",
"B|对不起！ 您 住 几 楼？|Duìbuqǐ! Nín zhù jǐ lóu?|Maaf! Bapak di lantai berapa?",
"A|十二 楼， 一二零八 房间。|Shí'èr lóu, yāo èr líng bā fángjiān.|Lantai 12, kamar 1208.",
"B|您 放心， 我们 马上 找 人 来 检查。|Nín fàngxīn, wǒmen mǎshàng zhǎo rén lái jiǎnchá.|Tenang Pak, kami segera kirim orang untuk memeriksa."]},

{id:'3-4',lv:3,t:'Perasaan & Opini',zh:'感受与看法',py:'gǎnshòu yǔ kànfǎ',ic:'心',dt:'Ngobrol santai',w:`
舒服|shūfu|nyaman; enak badan
害怕|hàipà|takut
生气|shēngqì|marah|别生气了。~Bié shēngqì le.~Jangan marah lagi.
难过|nánguò|sedih
关心|guānxīn|peduli; memperhatikan
相信|xiāngxìn|percaya|我相信你能做好。~Wǒ xiāngxìn nǐ néng zuò hǎo.~Saya percaya kamu bisa melakukannya dengan baik.
愿意|yuànyì|bersedia
敢|gǎn|berani
其实|qíshí|sebenarnya|其实我不太同意。~Qíshí wǒ bú tài tóngyì.~Sebenarnya saya kurang setuju.
而且|érqiě|lagi pula; dan juga
特别|tèbié|khususnya; sangat
感兴趣|gǎn xìngqù|tertarik|我对中国文化很感兴趣。~Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.~Saya sangat tertarik pada budaya Tiongkok.
爱好|àihào|hobi
健康|jiànkāng|sehat; kesehatan
锻炼|duànliàn|berolahraga; melatih
环境|huánjìng|lingkungan
变化|biànhuà|perubahan; berubah
文化|wénhuà|budaya
城市|chéngshì|kota
世界|shìjiè|dunia
容易|róngyì|mudah
难|nán|sulit|汉字难不难？~Hànzì nán bu nán?~Hanzi sulit tidak?
奇怪|qíguài|aneh
有名|yǒumíng|terkenal
年轻|niánqīng|muda
聪明|cōngming|pintar
认真|rènzhēn|serius; teliti|她工作很认真。~Tā gōngzuò hěn rènzhēn.~Dia bekerja dengan teliti.
越来越|yuè lái yuè|semakin
除了|chúle|selain; kecuali`,
g:[
{t:'越来越 + kata sifat',d:'"Semakin lama semakin …", menyatakan perubahan bertahap.',ex:["你 的 汉语 越来越 好 了。|Nǐ de Hànyǔ yuè lái yuè hǎo le.|Bahasa Mandarinmu semakin bagus."]},
{t:'对 … 感兴趣',d:'Pola tetap: 对 duì + hal + 感兴趣. Jangan diterjemahkan kata per kata.',ex:["我 对 这个 工作 很 感 兴趣。|Wǒ duì zhège gōngzuò hěn gǎn xìngqù.|Saya sangat tertarik dengan pekerjaan ini."]},
{t:'除了 … 以外， 还/都 …',d:'除了 + 还 = "selain …, juga …" (menambah). 除了 + 都 = "kecuali …, semua …" (mengecualikan).',ex:["除了 汉语 以外， 我 还 会 说 英语。|Chúle Hànyǔ yǐwài, wǒ hái huì shuō Yīngyǔ.|Selain Mandarin, saya juga bisa bahasa Inggris.","除了 他 以外， 大家 都 来 了。|Chúle tā yǐwài, dàjiā dōu lái le.|Kecuali dia, semua sudah datang."]}
],d:[
"A|你 最近 怎么样？|Nǐ zuìjìn zěnmeyàng?|Akhir-akhir ini bagaimana?",
"B|工作 越来越 忙， 而且 有 一点儿 累。|Gōngzuò yuè lái yuè máng, érqiě yǒu yìdiǎnr lèi.|Kerja makin sibuk, dan agak capek.",
"A|你 应该 多 锻炼， 身体 健康 最 重要。|Nǐ yīnggāi duō duànliàn, shēntǐ jiànkāng zuì zhòngyào.|Kamu harus lebih banyak olahraga, kesehatan paling penting.",
"B|你 说 得 对， 周末 一起 去 游泳 吧！|Nǐ shuō de duì, zhōumò yìqǐ qù yóuyǒng ba!|Kamu benar, akhir pekan ayo berenang bareng!"]},

{id:'4-1',lv:4,t:'Karier & Wawancara',zh:'求职',py:'qiúzhí',ic:'职',dt:'Wawancara kerja',w:`
应聘|yìngpìn|melamar kerja|我想应聘这个职位。~Wǒ xiǎng yìngpìn zhège zhíwèi.~Saya ingin melamar posisi ini.
招聘|zhāopìn|merekrut; lowongan|公司正在招聘新员工。~Gōngsī zhèngzài zhāopìn xīn yuángōng.~Perusahaan sedang merekrut karyawan baru.
工资|gōngzī|gaji|这份工作工资不错。~Zhè fèn gōngzuò gōngzī búcuò.~Gaji pekerjaan ini lumayan.
奖金|jiǎngjīn|bonus
经验|jīngyàn|pengalaman|我有三年的管理经验。~Wǒ yǒu sān nián de guǎnlǐ jīngyàn.~Saya punya pengalaman manajemen tiga tahun.
能力|nénglì|kemampuan
职业|zhíyè|profesi
专业|zhuānyè|jurusan; profesional|你大学学的什么专业？~Nǐ dàxué xué de shénme zhuānyè?~Kamu kuliah jurusan apa?
优秀|yōuxiù|unggul; luar biasa
责任|zérèn|tanggung jawab|这是我的责任。~Zhè shì wǒ de zérèn.~Ini tanggung jawab saya.
符合|fúhé|sesuai; memenuhi|你的条件完全符合要求。~Nǐ de tiáojiàn wánquán fúhé yāoqiú.~Kualifikasimu sepenuhnya memenuhi syarat.
条件|tiáojiàn|syarat; kondisi
收入|shōurù|pendapatan
毕业|bìyè|lulus|我二零二二年大学毕业。~Wǒ èr líng èr èr nián dàxué bìyè.~Saya lulus kuliah tahun 2022.
获得|huòdé|memperoleh
积极|jījí|aktif; positif
态度|tàidu|sikap|他的工作态度很积极。~Tā de gōngzuò tàidu hěn jījí.~Sikap kerjanya sangat positif.
竞争|jìngzhēng|persaingan; bersaing
成功|chénggōng|sukses
失败|shībài|gagal; kegagalan
坚持|jiānchí|bertahan; konsisten|坚持就是胜利。~Jiānchí jiù shì shènglì.~Konsisten adalah kemenangan.
放弃|fàngqì|menyerah; melepaskan
鼓励|gǔlì|mendorong; menyemangati
表扬|biǎoyáng|memuji
批评|pīpíng|mengkritik`,
g:[
{t:'对 … 来说',d:'"Bagi …" untuk menyampaikan sudut pandang seseorang.',ex:["对 我 来说， 经验 比 工资 更 重要。|Duì wǒ lái shuō, jīngyàn bǐ gōngzī gèng zhòngyào.|Bagi saya, pengalaman lebih penting daripada gaji."]},
{t:'不仅 … 而且 …',d:'"Tidak hanya … tetapi juga …", cocok untuk menonjolkan kelebihan diri saat wawancara.',ex:["他 不仅 能力 强， 而且 态度 积极。|Tā bùjǐn nénglì qiáng, érqiě tàidu jījí.|Dia tidak hanya cakap, tetapi juga bersikap positif."]},
{t:'只要 … 就 …',d:'"Asalkan … pasti …" untuk syarat yang sudah cukup.',ex:["只要 你 坚持， 就 一定 能 成功。|Zhǐyào nǐ jiānchí, jiù yídìng néng chénggōng.|Asalkan konsisten, kamu pasti bisa sukses."]}
],d:[
"A|请 你 先 介绍 一下 自己。|Qǐng nǐ xiān jièshào yíxià zìjǐ.|Silakan perkenalkan diri Anda dulu.",
"B|我 叫 安迪， 是 物流 专业 毕业 的， 有 三 年 工作 经验。|Wǒ jiào Āndí, shì wùliú zhuānyè bìyè de, yǒu sān nián gōngzuò jīngyàn.|Saya Andi, lulusan logistik, berpengalaman kerja tiga tahun.",
"A|你 为什么 来 应聘 这个 职位？|Nǐ wèishénme lái yìngpìn zhège zhíwèi?|Mengapa Anda melamar posisi ini?",
"B|因为 我 的 能力 符合 你们 的 要求， 而且 我 对 这个 行业 很 感 兴趣。|Yīnwèi wǒ de nénglì fúhé nǐmen de yāoqiú, érqiě wǒ duì zhège hángyè hěn gǎn xìngqù.|Karena kemampuan saya sesuai kebutuhan Anda, dan saya sangat tertarik pada industri ini."]},

{id:'4-2',lv:4,t:'Proyek & Tim',zh:'项目与团队',py:'xiàngmù yǔ tuánduì',ic:'团',dt:'Update proyek',w:`
项目|xiàngmù|proyek
任务|rènwu|tugas|这个任务由你负责。~Zhège rènwu yóu nǐ fùzé.~Tugas ini menjadi tanggung jawabmu.
负责|fùzé|bertanggung jawab atas
提供|tígōng|menyediakan
证明|zhèngmíng|membuktikan; bukti
准时|zhǔnshí|tepat waktu|请大家准时参加会议。~Qǐng dàjiā zhǔnshí cānjiā huìyì.~Mohon semua hadir rapat tepat waktu.
按时|ànshí|sesuai jadwal
加班|jiābān|lembur|今天晚上又要加班。~Jīntiān wǎnshang yòu yào jiābān.~Malam ini harus lembur lagi.
讨论|tǎolùn|berdiskusi
商量|shāngliang|berunding|这件事我们商量一下。~Zhè jiàn shì wǒmen shāngliang yíxià.~Urusan ini kita rundingkan dulu.
交流|jiāoliú|bertukar pikiran; komunikasi
联系|liánxì|menghubungi; kontak|有问题随时联系我。~Yǒu wèntí suíshí liánxì wǒ.~Kalau ada masalah, hubungi saya kapan saja.
通知|tōngzhī|memberi tahu; pemberitahuan
推迟|tuīchí|menunda|会议推迟到下午三点。~Huìyì tuīchí dào xiàwǔ sān diǎn.~Rapat ditunda sampai jam 3 sore.
提前|tíqián|memajukan; lebih awal
进行|jìnxíng|melaksanakan; berlangsung
效果|xiàoguǒ|efek; hasil
结果|jiéguǒ|hasil; ternyata
原因|yuányīn|penyebab
目的|mùdì|tujuan
方法|fāngfǎ|metode; cara
材料|cáiliào|bahan; dokumen
数量|shùliàng|jumlah
质量|zhìliàng|kualitas
合作|hézuò|kerja sama|希望我们合作愉快！~Xīwàng wǒmen hézuò yúkuài!~Semoga kerja sama kita menyenangkan!
互相|hùxiāng|saling
优点|yōudiǎn|kelebihan
缺点|quēdiǎn|kekurangan
估计|gūjì|memperkirakan
顺利|shùnlì|lancar|祝你一切顺利！~Zhù nǐ yíqiè shùnlì!~Semoga semuanya lancar!`,
g:[
{t:'由 … 负责',d:'由 yóu + orang + 负责 = "ditangani oleh …". Sangat umum di lingkungan kerja.',ex:["这个 项目 由 王 经理 负责。|Zhège xiàngmù yóu Wáng jīnglǐ fùzé.|Proyek ini ditangani Manajer Wang."]},
{t:'推迟/提前 + 到 + waktu',d:'Menggeser jadwal ke titik tertentu: 推迟到 (mundur ke), 提前到 (maju ke).',ex:["会议 提前 到 九 点。|Huìyì tíqián dào jiǔ diǎn.|Rapat dimajukan ke jam 9.","交货 时间 推迟 到 下 周。|Jiāohuò shíjiān tuīchí dào xià zhōu.|Waktu pengiriman ditunda ke minggu depan."]},
{t:'Kata kerja + 一下',d:'Melunakkan permintaan: "coba …" atau "sebentar". Penting dalam bahasa kerja yang sopan.',ex:["我们 讨论 一下 吧。|Wǒmen tǎolùn yíxià ba.|Mari kita diskusikan sebentar."]}
],d:[
"A|项目 进行 得 怎么样？|Xiàngmù jìnxíng de zěnmeyàng?|Proyeknya berjalan bagaimana?",
"B|比较 顺利， 但是 材料 的 质量 有 一点儿 问题。|Bǐjiào shùnlì, dànshì cáiliào de zhìliàng yǒu yìdiǎnr wèntí.|Cukup lancar, tapi kualitas bahannya ada sedikit masalah.",
"A|原因 是 什么？ 你 联系 供应商 了 吗？|Yuányīn shì shénme? Nǐ liánxì gōngyìngshāng le ma?|Penyebabnya apa? Sudah hubungi pemasok?",
"B|联系 了， 估计 交货 要 推迟 两 天。|Liánxì le, gūjì jiāohuò yào tuīchí liǎng tiān.|Sudah, diperkirakan pengiriman mundur dua hari."]},

{id:'4-3',lv:4,t:'Bisnis & Dinas',zh:'商务与出差',py:'shāngwù yǔ chūchāi',ic:'商',dt:'Negosiasi harga',w:`
价格|jiàgé|harga|价格可以再商量。~Jiàgé kěyǐ zài shāngliang.~Harganya masih bisa dirundingkan.
打折|dǎzhé|diskon|现在打八折。~Xiànzài dǎ bā zhé.~Sekarang diskon 20%.
免费|miǎnfèi|gratis
付款|fùkuǎn|membayar
现金|xiànjīn|uang tunai
赚|zhuàn|menghasilkan uang
浪费|làngfèi|memboroskan
节约|jiéyuē|menghemat
增加|zēngjiā|menambah; meningkat
减少|jiǎnshǎo|mengurangi; menurun
降低|jiàngdī|menurunkan|我们必须降低成本。~Wǒmen bìxū jiàngdī chéngběn.~Kita harus menekan biaya.
超过|chāoguò|melebihi
国际|guójì|internasional
经济|jīngjì|ekonomi
发展|fāzhǎn|berkembang; perkembangan
管理|guǎnlǐ|mengelola; manajemen
规定|guīdìng|peraturan; menetapkan
签证|qiānzhèng|visa
出差|chūchāi|dinas luar kota|下周我去上海出差。~Xià zhōu wǒ qù Shànghǎi chūchāi.~Minggu depan saya dinas ke Shanghai.
航班|hángbān|penerbangan
座位|zuòwèi|kursi; tempat duduk
抱歉|bàoqiàn|mohon maaf|很抱歉，让您久等了。~Hěn bàoqiàn, ràng nín jiǔ děng le.~Mohon maaf membuat Anda menunggu lama.
麻烦|máfan|merepotkan; repot|麻烦你帮我看一下。~Máfan nǐ bāng wǒ kàn yíxià.~Maaf merepotkan, tolong lihat sebentar.
确实|quèshí|memang; benar-benar
详细|xiángxì|terperinci`,
g:[
{t:'打 … 折 — sistem diskon Tiongkok',d:'Angkanya menunjukkan persentase yang DIBAYAR, bukan potongannya. 打八折 = bayar 80% (diskon 20%). 打五折 = setengah harga.',ex:["这 件 衣服 打 七 折。|Zhè jiàn yīfu dǎ qī zhé.|Baju ini diskon 30%."]},
{t:'Kata kerja + 得/不 + hasil',d:'Pelengkap kemungkinan: 来得及 sempat / 来不及 tidak sempat; 听得懂 bisa paham / 听不懂 tidak paham.',ex:["航班 三 点 起飞， 我们 来 得 及 吗？|Hángbān sān diǎn qǐfēi, wǒmen lái de jí ma?|Pesawat berangkat jam 3, kita masih sempat?","他 说 得 太 快， 我 听 不 懂。|Tā shuō de tài kuài, wǒ tīng bu dǒng.|Dia bicara terlalu cepat, saya tidak paham."]},
{t:'Melaporkan angka & persen',d:'百分之 bǎi fēn zhī + angka = persen. 增加了 = naik, 减少了 = turun, 超过 = melebihi.',ex:["今年 的 收入 增加 了 百分之 二十。|Jīnnián de shōurù zēngjiā le bǎi fēn zhī èrshí.|Pendapatan tahun ini naik 20%."]}
],d:[
"A|这个 价格 确实 有 一点儿 高。|Zhège jiàgé quèshí yǒu yìdiǎnr gāo.|Harga ini memang agak tinggi.",
"B|如果 数量 超过 一千 个， 我们 可以 打 九 折。|Rúguǒ shùliàng chāoguò yìqiān gè, wǒmen kěyǐ dǎ jiǔ zhé.|Jika jumlahnya lebih dari seribu, kami bisa beri diskon 10%.",
"A|好。 付款 方式 呢？|Hǎo. Fùkuǎn fāngshì ne?|Baik. Cara pembayarannya?",
"B|先 付 百分之 三十， 交货 以后 再 付 剩下 的。|Xiān fù bǎi fēn zhī sānshí, jiāohuò yǐhòu zài fù shèngxià de.|Bayar 30% dulu, sisanya setelah barang dikirim."]},

{id:'4-4',lv:4,t:'Argumen & Presentasi',zh:'表达看法',py:'biǎodá kànfǎ',ic:'论',dt:'Presentasi usulan',w:`
不仅|bùjǐn|tidak hanya
因此|yīncǐ|oleh karena itu|因此，我们决定推迟。~Yīncǐ, wǒmen juédìng tuīchí.~Oleh karena itu, kami memutuskan menunda.
然而|rán'ér|namun
否则|fǒuzé|kalau tidak|快点儿，否则就迟到了。~Kuài diǎnr, fǒuzé jiù chídào le.~Cepat, kalau tidak kita terlambat.
即使|jíshǐ|sekalipun|即使很忙，我也每天学习汉语。~Jíshǐ hěn máng, wǒ yě měi tiān xuéxí Hànyǔ.~Sesibuk apa pun, saya tetap belajar Mandarin setiap hari.
尽管|jǐnguǎn|meskipun
无论|wúlùn|tidak peduli; apa pun|无论多难，我都不放弃。~Wúlùn duō nán, wǒ dōu bú fàngqì.~Sesulit apa pun, saya tidak menyerah.
只要|zhǐyào|asalkan
甚至|shènzhì|bahkan
并且|bìngqiě|serta; dan
由于|yóuyú|karena; disebabkan
于是|yúshì|maka; lalu
另外|lìngwài|selain itu
例如|lìrú|misalnya
总之|zǒngzhī|singkatnya; kesimpulannya
看法|kànfǎ|pandangan|你对这件事有什么看法？~Nǐ duì zhè jiàn shì yǒu shénme kànfǎ?~Apa pandanganmu soal ini?
理解|lǐjiě|memahami
支持|zhīchí|mendukung|我完全支持你的决定。~Wǒ wánquán zhīchí nǐ de juédìng.~Saya sepenuhnya mendukung keputusanmu.
反对|fǎnduì|menentang
怀疑|huáiyí|meragukan; curiga
肯定|kěndìng|pasti; menegaskan
适合|shìhé|cocok
重点|zhòngdiǎn|poin utama
标准|biāozhǔn|standar; baku
正确|zhèngquè|benar; tepat
误会|wùhuì|salah paham|别误会，我不是这个意思。~Bié wùhuì, wǒ bú shì zhège yìsi.~Jangan salah paham, bukan itu maksud saya.
原谅|yuánliàng|memaafkan
感谢|gǎnxiè|berterima kasih`,
g:[
{t:'即使 … 也 …',d:'"Sekalipun … tetap …", syarat hipotetis yang tidak mengubah hasil.',ex:["即使 明天 下雨， 会议 也 照常 进行。|Jíshǐ míngtiān xià yǔ, huìyì yě zhàocháng jìnxíng.|Sekalipun besok hujan, rapat tetap berjalan."]},
{t:'无论 … 都 …',d:'"Apa pun/bagaimanapun … tetap …". Setelah 无论 harus ada kata tanya atau pilihan.',ex:["无论 结果 怎么样， 我们 都 要 坚持。|Wúlùn jiéguǒ zěnmeyàng, wǒmen dōu yào jiānchí.|Apa pun hasilnya, kita harus bertahan."]},
{t:'Kerangka presentasi',d:'Alur argumen formal: 首先 shǒuxiān (pertama) → 另外 (selain itu) → 例如 (misalnya) → 因此 (karena itu) → 总之 (kesimpulannya).',ex:["首先， 我们 要 降低 价格。|Shǒuxiān, wǒmen yào jiàngdī jiàgé.|Pertama, kita harus menurunkan harga.","总之， 这个 计划 是 可行 的。|Zǒngzhī, zhège jìhuà shì kěxíng de.|Kesimpulannya, rencana ini layak dijalankan."]}
],d:[
"A|我 想 谈 一下 我 的 看法。|Wǒ xiǎng tán yíxià wǒ de kànfǎ.|Saya ingin menyampaikan pandangan saya.",
"B|请 说， 我们 都 在 听。|Qǐng shuō, wǒmen dōu zài tīng.|Silakan, kami mendengarkan.",
"A|由于 成本 增加 了， 因此 我 建议 提高 价格。|Yóuyú chéngběn zēngjiā le, yīncǐ wǒ jiànyì tígāo jiàgé.|Karena biaya naik, saya sarankan menaikkan harga.",
"B|我 理解， 但是 我 怀疑 客户 会 不 会 接受。|Wǒ lǐjiě, dànshì wǒ huáiyí kèhù huì bu huì jiēshòu.|Saya paham, tapi saya ragu apakah pelanggan akan menerima."]}
];
