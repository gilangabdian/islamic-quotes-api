import type { Quote } from '../../modules/quotes/quote.schema.js';

export const HADITH_QUOTES: readonly Quote[] = [
  {
    id: 'h-001',
    type: 'hadith',
    moods: ['unmotivated', 'repentant'],
    arabic:
      'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوْ إِلَى امْرَأَةٍ يَنْكِحُهَا، فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',
    transliteration:
      "Innamal a'maalu bin-niyyaat, wa innamaa likullimri'in maa nawaa, faman kaanat hijratuhu ilaa dunyaa yushiibuhaa aw ilaa imra'atin yankihuhaa, fahijratuhu ilaa maa haajara ilaih.",
    translation: {
      id: 'Sesungguhnya setiap amal tergantung pada niatnya, dan sesungguhnya setiap orang akan mendapatkan balasan sesuai dengan apa yang ia niatkan. Barang siapa hijrahnya demi dunia yang ingin ia raih atau demi wanita yang ingin ia nikahi, maka hijrahnya kepada apa yang menjadi tujuan hijrahnya.',
      en: 'The reward of deeds depends upon the intentions, and every person will get the reward according to what he has intended. So whoever emigrated for worldly benefits or for a woman to marry, his emigration was for what he emigrated for.',
    },
    reflection: {
      id: 'Saat semangat mulai goyah, periksa dan luruskan kembali niatmu—aktivitas sederhana pun bernilai ibadah ketika diniatkan karena Allah.',
      en: 'When your motivation wavers, pause and renew your intention—even ordinary daily work becomes worship when done sincerely for Allah.',
    },
    source: {
      reference: 'HR. Bukhari No. 1',
      book: 'Sahih al-Bukhari',
      chapter: 'Revelation',
      number: '1',
      narrator: 'Umar bin Al-Khattab',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:1',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-002',
    type: 'hadith',
    moods: ['tired', 'anxious', 'heartbroken'],
    arabic:
      'مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلاَ وَصَبٍ وَلاَ هَمٍّ وَلاَ حُزْنٍ وَلاَ أَذًى وَلاَ غَمٍّ حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلاَّ كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ',
    transliteration:
      'Maa yushiibul muslima min nashabin wa laa washabin wa laa hammin wa laa huznin wa laa adzan wa laa ghammin hattasy-syawkati yusyaakuhaa illaa kaffarallaahu bihaa min khathaayaahu.',
    translation: {
      id: 'Tidaklah seorang muslim tertimpa kelelahan, sakit, rasa khawatir, kesedihan, gangguan, maupun kegelisahan—bahkan sampai duri yang menusuknya—melainkan Allah akan menghapus sebagian kesalahan-kesalahannya karenanya.',
      en: 'No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick of a thorn, except that Allah expiates some of his sins because of it.',
    },
    reflection: {
      id: 'Rasa lelah dan gelisah yang sedang kamu tanggung tidak pernah sia-sia; di sisi Allah, setiap sabarmu sedang menggugurkan dosa.',
      en: 'The exhaustion and distress you are carrying are never wasted; with patience, every ache becomes a means of forgiveness from Allah.',
    },
    source: {
      reference: 'HR. Bukhari No. 5641',
      book: 'Sahih al-Bukhari',
      chapter: 'Patients',
      number: '5641',
      narrator: 'Abu Sa’id Al-Khudri & Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:5641',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-003',
    type: 'hadith',
    moods: ['unmotivated', 'tired'],
    arabic:
      'سَدِّدُوا وَقَارِبُوا، وَاعْلَمُوا أَنْ لَنْ يُدْخِلَ أَحَدَكُمْ عَمَلُهُ الْجَنَّةَ، وَأَنَّ أَحَبَّ الأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ',
    transliteration:
      "Saddiduu wa qaaribuu, wa'lamuu an lan yudkhila ahadakum 'amaluhul jannah, wa anna ahabbal a'maali adwamuhaa ilallaahi wa in qalla.",
    translation: {
      id: 'Beramallah dengan lurus, bersungguh-sungguhlah mendekati kesempurnaan, dan ketahuilah bahwa amal seseorang di antara kalian tidak akan memasukkannya ke dalam surga (semata-mata karena amalnya), serta sesungguhnya amalan yang paling dicintai Allah adalah yang paling konsisten meskipun sedikit.',
      en: 'Do good deeds properly, sincerely, and moderately, and know that your deeds alone will not make any of you enter Paradise, and that the most beloved deed to Allah is the most regular and constant, even if it is small.',
    },
    reflection: {
      id: 'Kamu tidak harus langsung melakukan hal raksasa hari ini; satu kebaikan kecil yang terus dijaga jauh lebih dicintai Allah.',
      en: 'You do not need a dramatic leap today; one small, sincere habit kept consistently is more beloved to Allah.',
    },
    source: {
      reference: 'HR. Bukhari No. 6464',
      book: 'Sahih al-Bukhari',
      chapter: 'To Make the Heart Tender (Ar-Riqaq)',
      number: '6464',
      narrator: 'Aisyah radhiyallahu ‘anha',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6464',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-004',
    type: 'hadith',
    moods: ['repentant'],
    arabic: 'وَاللَّهِ إِنِّي لأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً',
    transliteration:
      "Wallaahi innii la-astaghfirullaaha wa atuubu ilaihi fil yawmi aktsara min sab'iina marrah.",
    translation: {
      id: 'Demi Allah, sesungguhnya aku memohon ampun kepada Allah dan bertobat kepada-Nya dalam sehari lebih dari tujuh puluh kali.',
      en: 'By Allah! I ask for forgiveness from Allah and turn to Him in repentance more than seventy times a day.',
    },
    reflection: {
      id: 'Rasulullah yang telah diampuni dosanya saja beristighfar puluhan kali setiap hari—maka jangan pernah malu kembali mengetuk pintu ampunan Allah.',
      en: 'If the Prophet himself sought forgiveness over seventy times daily, never feel ashamed to return to Allah again and again.',
    },
    source: {
      reference: 'HR. Bukhari No. 6307',
      book: 'Sahih al-Bukhari',
      chapter: 'Invocations',
      number: '6307',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6307',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-005',
    type: 'hadith',
    moods: ['repentant', 'anxious', 'grateful'],
    arabic: 'مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ. فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ، وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ',
    transliteration:
      "Man qaala subhaanallaahi wa bihamdihi fii yawmin mi'ata marratin huththat khathaayaahu wa in kaanat mitsla zabadil bahr.",
    translation: {
      id: 'Barang siapa mengucapkan "Subhanallahi wa bihamdihi" (Maha Suci Allah dan segala puji bagi-Nya) seratus kali dalam sehari, niscaya dihapuskan dosa-dosanya walaupun sebanyak buih di lautan.',
      en: "Whoever says 'SubhanAllahi wa bihamdihi' one hundred times a day will have all his sins forgiven even if they are as much as the foam of the sea.",
    },
    reflection: {
      id: 'Kalimat dzikir yang ringan di lisan ini mampu menenangkan hati yang cemas sekaligus membuka keluasan ampunan Allah.',
      en: 'A light phrase on the tongue that calms an anxious heart while opening oceans of divine forgiveness.',
    },
    source: {
      reference: 'HR. Bukhari No. 6405',
      book: 'Sahih al-Bukhari',
      chapter: 'Invocations',
      number: '6405',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6405',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-006',
    type: 'hadith',
    moods: ['anxious', 'lonely', 'heartbroken', 'repentant'],
    arabic:
      'يَقُولُ اللَّهُ تَعَالَى أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي، فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلأٍ ذَكَرْتُهُ فِي مَلأٍ خَيْرٍ مِنْهُمْ، وَإِنْ تَقَرَّبَ إِلَىَّ بِشِبْرٍ تَقَرَّبْتُ إِلَيْهِ ذِرَاعًا، وَإِنْ تَقَرَّبَ إِلَىَّ ذِرَاعًا تَقَرَّبْتُ إِلَيْهِ بَاعًا، وَإِنْ أَتَانِي يَمْشِي أَتَيْتُهُ هَرْوَلَةً',
    transliteration:
      'Yaquulullaahu ta’aalaa: Anaa ‘inda zhanni ‘abdii bii, wa anaa ma’ahu idzaa dzakaranii, fa in dzakaranii fii nafsihi dzakartuhu fii nafsii, wa in dzakaranii fii mala’in dzakartuhu fii mala’in khairin minhum, wa in taqarraba ilayya bisyibrin taqarrabtu ilaihi dziraa’an, wa in taqarraba ilayya dziraa’an taqarrabtu ilaihi baa’an, wa in ataanii yamsyii ataituhu harwalah.',
    translation: {
      id: 'Allah Ta’ala berfirman: Aku sesuai dengan prasangka hamba-Ku terhadap-Ku, dan Aku bersamanya apabila ia mengingat-Ku. Jika ia mengingat-Ku dalam dirinya, Aku mengingatnya dalam diri-Ku; dan jika ia mengingat-Ku di dalam suatu majelis, Aku mengingatnya di dalam majelis yang lebih baik dari mereka. Jika ia mendekat kepada-Ku sejengkal, Aku mendekat kepadanya sehasta; jika ia mendekat kepada-Ku sehasta, Aku mendekat kepadanya sedepa; dan jika ia datang kepada-Ku dengan berjalan, Aku datang kepadanya dengan berlari kecil.',
      en: 'Allah the Almighty says: I am just as My servant thinks I am, and I am with him when he remembers Me. If he remembers Me in himself, I remember him in Myself; and if he remembers Me in a gathering, I remember him in a gathering better than theirs. If he comes one span nearer to Me, I go one cubit nearer to him; if he comes one cubit nearer to Me, I go a fathom (two outstretched arms) nearer to him; and if he comes to Me walking, I go to him running.',
    },
    reflection: {
      id: 'Berbaik sangkalah kepada Allah hari ini; satu langkah kecilmu mendekat kepada-Nya akan disambut dengan rahmat yang jauh lebih cepat.',
      en: 'Hold good expectations of Allah today; even a single hesitant step toward Him is met with mercy rushing to meet you.',
    },
    source: {
      reference: 'HR. Bukhari No. 7405',
      book: 'Sahih al-Bukhari',
      chapter: 'Oneness, Uniqueness of Allah (Tawheed)',
      number: '7405',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:7405',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-007',
    type: 'hadith',
    moods: ['grateful', 'distracted'],
    arabic: 'إِذَا نَظَرَ أَحَدُكُمْ إِلَى مَنْ فُضِّلَ عَلَيْهِ فِي الْمَالِ وَالْخَلْقِ، فَلْيَنْظُرْ إِلَى مَنْ هُوَ أَسْفَلَ مِنْهُ',
    transliteration:
      'Idzaa nazhara ahadukum ilaa man fudhdhila ‘alaihi fil maali wal khalqi falyanzhur ilaa man huwa asfala minhu.',
    translation: {
      id: 'Apabila salah seorang di antara kalian melihat orang yang dilebihkan dalam harta dan rupa, maka hendaklah ia juga melihat kepada orang yang berada di bawahnya.',
      en: 'If anyone of you looks at a person who was given more than him in wealth and appearance, then he should also look at the one who is below him.',
    },
    reflection: {
      id: 'Membandingkan hidup dengan yang di atas sering membuat hati sempit; melihat ke bawah membantu kita kembali menyadari betapa luasnya nikmat Allah.',
      en: 'Comparing upward often breeds restlessness; looking with humility at those who have less restores gratitude in the heart.',
    },
    source: {
      reference: 'HR. Bukhari No. 6490',
      book: 'Sahih al-Bukhari',
      chapter: 'To Make the Heart Tender (Ar-Riqaq)',
      number: '6490',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6490',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-008',
    type: 'hadith',
    moods: ['angry', 'anxious', 'tired'],
    arabic: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
    transliteration:
      'Laisasy-syadiidu bish-shura’ati, innamasy-syadiidul ladzii yamliku nafsahu ‘indal ghadhab.',
    translation: {
      id: 'Orang yang kuat bukanlah yang pandai bergulat, melainkan orang yang mampu menahan dirinya ketika sedang marah.',
      en: 'The strong is not the one who overcomes people by his strength, but the strong is the one who controls himself while in anger.',
    },
    reflection: {
      id: 'Saat lelah dan emosi memuncak, kekuatan terbesarmu bukan meluapkan amarah, melainkan menjaga ketenangan hati dan lisan.',
      en: 'When exhaustion pushes your temper to the edge, your greatest strength is pausing to guard your calm and speech.',
    },
    source: {
      reference: 'HR. Bukhari No. 6114',
      book: 'Sahih al-Bukhari',
      chapter: 'Good Manners and Form (Al-Adab)',
      number: '6114',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6114',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-009',
    type: 'hadith',
    moods: ['grateful', 'heartbroken', 'anxious'],
    arabic:
      'عَجَبًا لأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ وَلَيْسَ ذَاكَ لأَحَدٍ إِلاَّ لِلْمُؤْمِنِ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ',
    transliteration:
      '‘Ajaban li-amril mu’mini inna amrahu kullahu khair, wa laisa dzaaka li-ahadin illaa lil-mu’min, in ashaabathu sarraa’u syakara fakaana khairan lahu, wa in ashaabathu dharraa’u shabara fakaana khairan lahu.',
    translation: {
      id: 'Sungguh menakjubkan urusan seorang mukmin, sesungguhnya seluruh urusannya adalah kebaikan, dan hal itu tidak dimiliki oleh siapa pun kecuali seorang mukmin. Jika ia mendapat kelapangan, ia bersyukur maka itu baik baginya; dan jika ia tertimpa kesulitan, ia bersabar maka itu pun baik baginya.',
      en: 'Wondrous is the affair of a believer, for there is good in every affair of his, and that is not the case for anyone except the believer. If delight comes to him, he is grateful and that is good for him; and if hardship afflicts him, he endures it patiently and that is good for him.',
    },
    reflection: {
      id: 'Dalam suka ada syukur, dalam duka ada sabar—selama hatimu terhubung dengan Allah, tidak ada musim hidup yang benar-benar merugikanmu.',
      en: 'In joy there is gratitude, and in pain there is patience—when your heart stays anchored to Allah, no season is ever a loss.',
    },
    source: {
      reference: 'HR. Muslim No. 2999',
      book: 'Sahih Muslim',
      chapter: 'Zuhd and Softening of Hearts',
      number: '2999',
      narrator: 'Shuhaib bin Sinan',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2999',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-010',
    type: 'hadith',
    moods: ['unmotivated', 'heartbroken'],
    arabic:
      'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلاَ تَعْجِزْ وَإِنْ أَصَابَكَ شَىْءٌ فَلاَ تَقُلْ لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا . وَلَكِنْ قُلْ قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ',
    transliteration:
      'Al-mu’minul qawiyyu khairun wa ahabbu ilallaahi minal mu’minidh dha’iifi wa fii kullin khair. Ihrish ‘alaa maa yanfa’uka wasta’in billaahi wa laa ta’jiz, wa in ashaabaka syai’un falaa taqul law annii fa’altu kaana kadzaa wa kadzaa, wa laakin qul qadarullaahi wa maa syaa’a fa’ala, fa inna law taftahu ‘amalasy-syaithaan.',
    translation: {
      id: 'Mukmin yang kuat lebih baik dan lebih dicintai Allah daripada mukmin yang lemah, dan pada keduanya ada kebaikan. Bersemangatlah pada hal yang bermanfaat bagimu, mintalah pertolongan Allah, dan jangan merasa lemah. Jika sesuatu menimpamu, janganlah engkau berkata: "Seandainya aku berbuat begini, niscaya akan terjadi begini dan begitu." Akan tetapi katakanlah: "Qadarullah wa maa syaa’a fa’ala" (Ini ketetapan Allah dan apa yang Dia kehendaki pasti terjadi), karena kata "seandainya" membuka pintu perbuatan setan.',
      en: 'A strong believer is better and more beloved to Allah than a weak believer, though there is good in both. Strive for what benefits you, seek help from Allah, and do not lose heart. If anything befalls you, do not say, "If only I had done such and such, then such and such would have happened," but rather say, "Allah has decreed and what He wills, He does," for "if only" opens the door to the work of Satan.',
    },
    reflection: {
      id: 'Berhentilah menyiksa diri dengan kata "seandainya"; fokuslah pada langkah bermanfaat yang masih bisa kamu kerjakan hari ini bersama pertolongan Allah.',
      en: 'Stop wounding yourself with "if only"; focus on what benefits you today, ask Allah for strength, and keep going.',
    },
    source: {
      reference: 'HR. Muslim No. 2664',
      book: 'Sahih Muslim',
      chapter: 'Destiny (Al-Qadar)',
      number: '2664',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2664',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-011',
    type: 'hadith',
    moods: ['repentant'],
    arabic:
      'لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ مِنْ أَحَدِكُمْ كَانَ عَلَى رَاحِلَتِهِ بِأَرْضِ فَلاَةٍ فَانْفَلَتَتْ مِنْهُ وَعَلَيْهَا طَعَامُهُ وَشَرَابُهُ فَأَيِسَ مِنْهَا فَأَتَى شَجَرَةً فَاضْطَجَعَ فِي ظِلِّهَا قَدْ أَيِسَ مِنْ رَاحِلَتِهِ فَبَيْنَا هُوَ كَذَلِكَ إِذَا هُوَ بِهَا قَائِمَةً عِنْدَهُ فَأَخَذَ بِخِطَامِهَا ثُمَّ قَالَ مِنْ شِدَّةِ الْفَرَحِ اللَّهُمَّ أَنْتَ عَبْدِي وَأَنَا رَبُّكَ . أَخْطَأَ مِنْ شِدَّةِ الْفَرَحِ',
    transliteration:
      'Lallaahu asyaddu farahan bitawbati ‘abdihi hiina yatuubu ilaihi min ahadikum kaana ‘alaa raahilatihi bi-ardhi falaatin fanfalatat minhu wa ‘alaihaa tha’aamuhu wa syaraabuhu fa ayisa minhaa, fa ataa syajaratan fadhthaja’a fii zhillihaa qad ayisa min raahilatihi, fabainaa huwa kadzaalika idzaa huwa bihaa qaa’imatan ‘indahu fa akhadza bikhithaamihaa tsumma qaala min syiddatil farahi: Allaahumma anta ‘abdii wa anaa rabbuka, akhtha’a min syiddatil farah.',
    translation: {
      id: 'Sungguh Allah lebih bergembira dengan tobat hamba-Nya ketika ia bertobat kepada-Nya melebihi kegembiraan salah seorang di antara kalian yang sedang mengendarai untanya di padang pasir tandus, lalu unta itu terlepas darinya beserta makanan dan minumannya hingga ia berputus asa. Ia pun mendatangi sebatang pohon dan berbaring di bawah naungannya dalam keadaan putus asa atas untanya. Ketika dalam keadaan demikian, tiba-tiba unta itu sudah berdiri di dekatnya. Ia segera memegang tali kekangnya lalu berkata karena luapan kegembiraan yang luar biasa: "Ya Allah, Engkau adalah hambaku dan aku adalah Tuhan-Mu." Ia keliru mengucapkannya karena saking gembiranya.',
      en: 'Allah is more pleased with the repentance of His servant when he turns to Him than one of you who is on his camel in a barren desert, and it escapes from him carrying his food and drink, so he loses all hope of finding it. He goes to a tree and lies down in its shade, having despaired of his camel, and while he is in that state, suddenly it is standing right before him. He takes hold of its reins and says out of overwhelming joy, "O Allah, You are my servant and I am Your Lord," making this slip out of extreme joy.',
    },
    reflection: {
      id: 'Jangan pernah mengira Allah menolak kepulanganmu—setiap kali kamu bertobat tulus, Allah menyambutmu dengan rahmat dan kegembiraan yang tak terbayangkan.',
      en: 'Never think Allah rejects your return—every sincere turning back is welcomed with boundless divine mercy.',
    },
    source: {
      reference: 'HR. Muslim No. 2747',
      book: 'Sahih Muslim',
      chapter: 'Repentance (At-Tawbah)',
      number: '2747',
      narrator: 'Anas bin Malik',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2747',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-012',
    type: 'hadith',
    moods: ['grateful', 'tired'],
    arabic:
      'الطُّهُورُ شَطْرُ الإِيمَانِ وَالْحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ . وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلآنِ - أَوْ تَمْلأُ - مَا بَيْنَ السَّمَوَاتِ وَالأَرْضِ وَالصَّلاَةُ نُورٌ وَالصَّدَقَةُ بُرْهَانٌ وَالصَّبْرُ ضِيَاءٌ وَالْقُرْآنُ حُجَّةٌ لَكَ أَوْ عَلَيْكَ كُلُّ النَّاسِ يَغْدُو فَبَائِعٌ نَفْسَهُ فَمُعْتِقُهَا أَوْ مُوبِقُهَا',
    transliteration:
      'Ath-thuhuuru syathrul iimaan, wal hamdulillaahi tamla’ul miizaan, wa subhaanallaahi wal hamdulillaahi tamla’aani — aw tamla’u — maa bainas-samaawaati wal ardh, wash-shalaatu nuurun wash-shadaqatu burhaanun wash-shabru dhiyaa’un wal qur’aanu hujjatun laka aw ‘alaika, kullun-naasi yaghduu fabaa’i’un nafsahu famu’tiquhaa aw muubiquhaa.',
    translation: {
      id: 'Kesucian adalah sebagian dari iman, ucapan Alhamdulillah memenuhi timbangan amal, Subhanallah dan Alhamdulillah memenuhi ruang antara langit dan bumi, salat adalah cahaya, sedekah adalah bukti, kesabaran adalah sinar, dan Al-Qur’an adalah hujah yang membelamu atau memberatkanmu. Setiap manusia berangkat di pagi hari menjual dirinya, lalu ada yang membebaskannya dan ada pula yang membinasakannya.',
      en: 'Purity is half of faith, Alhamdulillah fills the scales, SubhanAllah and Alhamdulillah fill what is between the heavens and the earth, prayer is light, charity is proof, patience is illumination, and the Qur’an is a proof for you or against you. All people go out early in the morning selling themselves, either setting themselves free or destroying themselves.',
    },
    reflection: {
      id: 'Ucapkan Alhamdulillah dengan hati yang hadir hari ini; satu kalimat syukur yang tulus begitu berat nilainya di timbangan Allah.',
      en: 'Say Alhamdulillah with a present heart today; a single sincere expression of gratitude weighs heavily on the scales of Allah.',
    },
    source: {
      reference: 'HR. Muslim No. 223',
      book: 'Sahih Muslim',
      chapter: 'Purification (At-Taharah)',
      number: '223',
      narrator: 'Abu Malik Al-Asy’ari',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:223',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-013',
    type: 'hadith',
    moods: ['heartbroken', 'unmotivated', 'empty'],
    arabic: 'إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
    transliteration:
      'Innallaaha laa yanzhuru ilaa shuwarikum wa amwaalikum, wa laakin yanzhuru ilaa quluubikum wa a’maalikum.',
    translation: {
      id: 'Sesungguhnya Allah tidak melihat kepada rupa dan harta kalian, tetapi Dia melihat kepada hati dan amal perbuatan kalian.',
      en: 'Verily Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds.',
    },
    reflection: {
      id: 'Nilaimu tidak ditentukan oleh standar dunia atau penilaian manusia; jagalah kebersihan hatimu dan ketulusan amalmu di hadapan Allah.',
      en: 'Your true worth is never measured by worldly applause or appearances; tend to the sincerity of your heart and actions.',
    },
    source: {
      reference: 'HR. Muslim No. 2564c',
      book: 'Sahih Muslim',
      chapter: 'Virtue, Enjoining Good Manners, and Joining Ties',
      number: '2564c',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2564c',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-014',
    type: 'hadith',
    moods: ['repentant', 'anxious'],
    arabic: 'إِنَّهُ لَيُغَانُ عَلَى قَلْبِي وَإِنِّي لأَسْتَغْفِرُ اللَّهَ فِي الْيَوْمِ مِائَةَ مَرَّةٍ',
    transliteration:
      "Innahu layughaanu ‘alaa qalbii, wa innii la-astaghfirullaaha fil yawmi mi'ata marrah.",
    translation: {
      id: 'Sesungguhnya terkadang hatiku diliputi selubung tipis, dan sesungguhnya aku beristighfar memohon ampun kepada Allah seratus kali dalam sehari.',
      en: 'There is at times some sort of shade upon my heart, and I seek forgiveness from Allah a hundred times a day.',
    },
    reflection: {
      id: 'Saat hatimu terasa berat, buram, atau jauh dari ketenangan, basahi lisanmu dengan istighfar agar kabut di dada perlahan terangkat.',
      en: 'Whenever your heart feels clouded or heavy, turn to istighfar so the fog lifts and clarity returns.',
    },
    source: {
      reference: 'HR. Muslim No. 2702',
      book: 'Sahih Muslim',
      chapter: 'Remembrance, Supplication, Repentance and Seeking Forgiveness',
      number: '2702',
      narrator: 'Al-Agharr Al-Muzani',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2702',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-015',
    type: 'hadith',
    moods: ['unmotivated', 'tired'],
    arabic:
      'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالآخِرَةِ وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ فِي الدُّنْيَا وَالآخِرَةِ وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ وَمَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ يَتْلُونَ كِتَابَ اللَّهِ وَيَتَدَارَسُونَهُ بَيْنَهُمْ إِلاَّ نَزَلَتْ عَلَيْهِمُ السَّكِينَةُ وَغَشِيَتْهُمُ الرَّحْمَةُ وَحَفَّتْهُمُ الْمَلاَئِكَةُ وَذَكَرَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ وَمَنْ بَطَّأَ بِهِ عَمَلُهُ لَمْ يُسْرِعْ بِهِ نَسَبُهُ',
    transliteration:
      "Man naffasa ‘an mu'minin kurbatan min kurabid-dunyaa naffasallaahu ‘anhu kurbatan min kurabi yawmil qiyaamah, wa man yassara ‘alaa mu'sirin yassarallaahu ‘alaihi fid-dunyaa wal aakhirah, wa man satara musliman satarahullaahu fid-dunyaa wal aakhirah, wallaahu fii ‘awnil ‘abdi maa kaanal ‘abdu fii ‘awni akhiih, wa man salaka thariiqan yaltamisu fiihi ‘ilman sahhalallaahu lahu bihi thariiqan ilal jannah, wa majtama’a qawmun fii baitin min buyuutillaahi yatluuna kitaaballaahi wa yatadaarasuunahu bainahum illaa nazalat ‘alaihimus-sakiinatu wa ghasyiyathumur-rahmatu wa haffathumul malaa’ikatu wa dzakarahumullaahu fiiman ‘indah, wa man baththa’a bihi ‘amaluhu lam yusri’ bihi nasabuh.",
    translation: {
      id: 'Barang siapa melapangkan satu kesusahan seorang mukmin di dunia, niscaya Allah melapangkan baginya satu kesusahan pada hari kiamat. Barang siapa memudahkan orang yang kesulitan, niscaya Allah memudahkan urusannya di dunia dan di akhirat. Barang siapa menutupi aib seorang muslim, niscaya Allah menutupi aibnya di dunia dan di akhirat. Allah senantiasa menolong hamba-Nya selama hamba itu menolong saudaranya. Barang siapa menempuh jalan untuk mencari ilmu, niscaya Allah memudahkan baginya jalan menuju surga. Tidaklah suatu kaum berkumpul di salah satu rumah Allah (masjid) untuk membaca Kitab Allah dan saling mempelajarinya, melainkan ketenangan akan turun kepada mereka, rahmat meliputi mereka, malaikat menaungi mereka, dan Allah menyebut mereka di hadapan para malaikat di sisi-Nya. Dan barang siapa amalnya lambat, maka nasabnya tidak dapat mempercepatnya.',
      en: 'Whoever relieves a believer of a hardship from the hardships of this world, Allah will relieve him of a hardship from the hardships of the Day of Resurrection. Whoever makes things easy for one who is in difficulty, Allah will make things easy for him in this world and in the Hereafter. Whoever conceals the faults of a Muslim, Allah will conceal his faults in this world and in the Hereafter. Allah remains in the aid of His servant so long as the servant aids his brother. Whoever treads a path in search of knowledge, Allah will make easy for him a path to Paradise. No people gather in one of the houses of Allah, reciting the Book of Allah and studying it together, except that tranquility descends upon them, mercy covers them, the angels surround them, and Allah mentions them to those in His presence. And whoever is slowed down by his deeds will not be hastened forward by his lineage.',
    },
    reflection: {
      id: 'Salah satu cara terindah memulihkan energi saat buntu adalah meringankan beban orang lain—Allah sendiri yang akan turun tangan menolong urusanmu.',
      en: 'One of the surest ways to renew your spirit when stuck is easing someone else’s burden—Allah Himself steps in to help you.',
    },
    source: {
      reference: 'HR. Muslim No. 2699',
      book: 'Sahih Muslim',
      chapter: 'Remembrance, Supplication, Repentance and Seeking Forgiveness',
      number: '2699',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2699',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-016',
    type: 'hadith',
    moods: ['anxious', 'heartbroken'],
    arabic:
      'يَا غُلاَمُ إِنِّي أُعَلِّمُكَ كَلِمَاتٍ احْفَظِ اللَّهَ يَحْفَظْكَ احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ وَاعْلَمْ أَنَّ الأُمَّةَ لَوِ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوكَ بِشَيْءٍ لَمْ يَنْفَعُوكَ إِلاَّ بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَكَ وَلَوِ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوكَ بِشَيْءٍ لَمْ يَضُرُّوكَ إِلاَّ بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ عَلَيْكَ رُفِعَتِ الأَقْلاَمُ وَجَفَّتِ الصُّحُفُ',
    transliteration:
      "Yaa ghulaamu innii u'allimuka kalimaat: ihfazhillaaha yahfazhka, ihfazhillaaha tajidhu tujaahaka, idzaa sa'alta fas'alillaah, wa idzasta’anta fasta’in billaah, wa'lam annal ummata lawijtama’at ‘alaa an yanfa’uuka bisyai’in lam yanfa’uuka illaa bisyai’in qad katabahullaahu laka, wa lawijtama’uu ‘alaa an yadhurruuka bisyai’in lam yadhurruuka illaa bisyai’in qad katabahullaahu ‘alaika, rufi’atil aqlaamu wa jaffatish-shuhuf.",
    translation: {
      id: 'Wahai nak, sungguh aku akan mengajarimu beberapa kalimat: Jagalah (batasan) Allah, niscaya Dia menjagamu. Jagalah Allah, niscaya engkau mendapati-Nya di hadapanmu. Jika engkau meminta, mintalah kepada Allah; dan jika engkau memohon pertolongan, mohonlah pertolongan kepada Allah. Ketahuilah bahwa seandainya seluruh umat berkumpul untuk memberimu suatu manfaat, mereka tidak akan mampu memberimu manfaat kecuali dengan sesuatu yang telah Allah tetapkan bagimu; dan seandainya mereka berkumpul untuk menimpakan suatu mudarat kepadamu, mereka tidak akan mampu memudaratkanmu kecuali dengan sesuatu yang telah Allah tetapkan atasmu. Pena-pena telah diangkat dan lembaran-lembaran catatan telah kering.',
      en: 'O boy, I will teach you some words: Be mindful of Allah and He will protect you. Be mindful of Allah and you will find Him before you. When you ask, ask Allah; and when you seek help, seek help from Allah. Know that if the entire nation gathered together to benefit you with something, they could not benefit you except with something Allah has already written for you; and if they gathered together to harm you with something, they could not harm you except with something Allah has already written against you. The pens have been lifted and the pages have dried.',
    },
    reflection: {
      id: 'Tak ada satu pun rencana manusia yang bisa menembus penjagaan Allah; tenangkan hatimu dan gantungkan harapanmu sepenuhnya kepada-Nya.',
      en: 'No human plot can override Allah’s decree; steady your heart and place your trust directly in Him.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 2516',
      book: 'Jami` at-Tirmidhi',
      chapter: 'Description of the Day of Judgement, Ar-Riqaq, and Al-Wara',
      number: '2516',
      narrator: 'Abdullah bin Abbas',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:2516',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-017',
    type: 'hadith',
    moods: ['repentant', 'heartbroken'],
    arabic:
      'قَالَ اللَّهُ يَا ابْنَ آدَمَ إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ فِيكَ وَلاَ أُبَالِي يَا ابْنَ آدَمَ لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ وَلاَ أُبَالِي يَا ابْنَ آدَمَ إِنَّكَ لَوْ أَتَيْتَنِي بِقُرَابِ الأَرْضِ خَطَايَا ثُمَّ لَقِيتَنِي لاَ تُشْرِكُ بِي شَيْئًا لأَتَيْتُكَ بِقُرَابِهَا مَغْفِرَةً',
    transliteration:
      "Qaalallaahu: Yaa bna Aadama innaka maa da'awtanii wa rajawtanii ghafartu laka ‘alaa maa kaana fiika wa laa ubaalii. Yaa bna Aadama law balaghat dzunuubuka ‘anaanas-samaa’i tsummastaghfartanii ghafartu laka wa laa ubaalii. Yaa bna Aadama innaka law ataitanii biquraabil ardhi khathaayaa tsumma laqiitanii laa tusyriku bii syai’an la-ataituka biquraabihaa maghfirah.",
    translation: {
      id: 'Allah berfirman: Wahai anak Adam, selama engkau berdoa dan berharap kepada-Ku, Aku ampuni dosa apa pun yang ada padamu dan Aku tidak peduli (seberapa besarnya). Wahai anak Adam, seandainya dosa-dosamu mencapai awan di langit lalu engkau memohon ampun kepada-Ku, niscaya Aku ampuni dan Aku tidak peduli. Wahai anak Adam, seandainya engkau datang kepada-Ku dengan membawa kesalahan hampir sepenuh bumi lalu engkau menemui-Ku dalam keadaan tidak menyekutukan-Ku dengan sesuatu apa pun, niscaya Aku akan mendatangimu dengan ampunan hampir sepenuh bumi pula.',
      en: 'Allah said: O son of Adam, as long as you call upon Me and hope in Me, I will forgive you for whatever you have done and I do not mind. O son of Adam, were your sins to reach the clouds of the sky and then you sought forgiveness from Me, I would forgive you and I do not mind. O son of Adam, were you to come to Me with sins nearly as great as the earth and then meet Me not associating anything with Me, I would come to you with forgiveness nearly as great as it.',
    },
    reflection: {
      id: 'Sekalipun kesalahanmu terasa setinggi langit, harapan dan doa tulusmu kepada Allah selalu cukup untuk membuka lembaran ampunan-Nya.',
      en: 'Even when your regrets feel sky-high, calling upon Allah with sincere hope is enough to open His door of forgiveness.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 3540',
      book: 'Jami` at-Tirmidhi',
      chapter: 'Supplication',
      number: '3540',
      narrator: 'Anas bin Malik',
      authenticity: 'hasan',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:3540',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-018',
    type: 'hadith',
    moods: ['grateful'],
    arabic: 'مَنْ لاَ يَشْكُرِ النَّاسَ لاَ يَشْكُرِ اللَّهَ',
    transliteration: 'Man laa yasykurin naasa laa yasykurillaah.',
    translation: {
      id: 'Barang siapa tidak bersyukur (berterima kasih) kepada manusia, maka ia tidak bersyukur kepada Allah.',
      en: 'Whoever is not grateful to the people is not grateful to Allah.',
    },
    reflection: {
      id: 'Syukur kepada Allah juga tercermin dari kerendahan hati menghargai kebaikan orang-orang di sekitarmu—ucapkan terima kasih kepada seseorang hari ini.',
      en: 'Gratitude to Allah shines through appreciating the people He sends into your life—thank someone sincerely today.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 1954',
      book: 'Jami` at-Tirmidhi',
      chapter: 'Righteousness and Maintaining Good Relations',
      number: '1954',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:1954',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-019',
    type: 'hadith',
    moods: ['grateful', 'anxious'],
    arabic: 'لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ',
    transliteration: 'Laisal ghinaa ‘an katsratil ‘aradhi, wa laakinnal ghinaa ghinan-nafs.',
    translation: {
      id: 'Kekayaan bukanlah karena banyaknya harta benda, melainkan kekayaan yang hakiki adalah kekayaan jiwa (hati yang merasa cukup).',
      en: 'Wealth is not in having many possessions, but rather true wealth is feeling sufficiency in the soul.',
    },
    reflection: {
      id: 'Hati yang qana’ah membuat sedikit terasa lapang; latih dirimu merasa cukup dengan rezeki hari ini sambil tetap berikhtiar tenang.',
      en: 'A content heart makes little feel abundant; practice resting in sufficiency with today’s provision while striving calmly.',
    },
    source: {
      reference: 'HR. Bukhari No. 6446',
      book: 'Sahih al-Bukhari',
      chapter: 'To Make the Heart Tender (Ar-Riqaq)',
      number: '6446',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6446',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-020',
    type: 'hadith',
    moods: ['repentant', 'anxious'],
    arabic:
      'إِنَّ اللَّهَ عَزَّ وَجَلَّ يَبْسُطُ يَدَهُ بِاللَّيْلِ لِيَتُوبَ مُسِيءُ النَّهَارِ وَيَبْسُطُ يَدَهُ بِالنَّهَارِ لِيَتُوبَ مُسِيءُ اللَّيْلِ حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا',
    transliteration:
      'Innallaaha ‘azza wa jalla yabsuthu yadahu bil-laili liyatuuba musii’un-nahaar, wa yabsuthu yadahu bin-nahaari liyatuuba musii’ul-lail, hattaa tathlu’asy-syamsu min maghribihaa.',
    translation: {
      id: 'Sesungguhnya Allah Azza wa Jalla membentangkan tangan-Nya pada malam hari agar pelaku keburukan di siang hari bertobat, dan membentangkan tangan-Nya pada siang hari agar pelaku keburukan di malam hari bertobat, hingga matahari terbit dari arah barat.',
      en: 'Verily, Allah the Exalted and Glorious stretches out His Hand during the night so that those who did wrong during the day may repent, and He stretches out His Hand during the day so that those who did wrong during the night may repent, until the sun rises from the west.',
    },
    reflection: {
      id: 'Pintu tobat tidak pernah mengenal jam tutup; siang atau malam, kapan pun kamu ingin pulang kepada Allah, rahmat-Nya selalu terbentang menantimu.',
      en: 'Mercy has no closing hours; day or night, whenever you choose to return to Allah, His forgiveness is already stretched out for you.',
    },
    source: {
      reference: 'HR. Muslim No. 2759',
      book: 'Sahih Muslim',
      chapter: 'Repentance (At-Tawbah)',
      number: '2759',
      narrator: 'Abu Musa al-Asy’ari',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2759',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-021',
    type: 'hadith',
    moods: ['anxious', 'heartbroken', 'tired', 'distracted'],
    arabic: 'كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ، أَوْ عَابِرُ سَبِيلٍ',
    transliteration: 'Kun fid-dunyaa ka-annaka ghariibun, aw ‘aabiru sabiil.',
    translation: {
      id: 'Jadilah engkau di dunia ini seakan-akan orang asing atau seorang pengembara.',
      en: 'Be in this world as if you were a stranger or a traveler.',
    },
    reflection: {
      id: 'Dunia hanyalah tempat singgah sebentar—jangan terlalu larut menggenggam hal yang fana, agar hatimu lebih ringan melangkah pulang menuju Allah.',
      en: 'This world is only a brief stop along the journey—hold worldly worries lightly so your heart stays free on the path back to Allah.',
    },
    source: {
      reference: 'HR. Bukhari No. 6416',
      book: 'Sahih al-Bukhari',
      chapter: 'To Make the Heart Tender (Ar-Riqaq)',
      number: '6416',
      narrator: 'Abdullah bin Umar',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6416',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-022',
    type: 'hadith',
    moods: ['grateful', 'unmotivated', 'distracted'],
    arabic: 'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ، الصِّحَّةُ وَالْفَرَاغُ',
    transliteration:
      'Ni’mataani maghbuunun fiihimaa katsiirun minan-naas: ash-shihhatu wal faraagh.',
    translation: {
      id: 'Ada dua nikmat yang banyak manusia tertipu di dalamnya, yaitu kesehatan dan waktu luang.',
      en: 'There are two blessings that many people are deceived into losing: health and free time.',
    },
    reflection: {
      id: 'Selagi badan masih sehat dan waktu masih lapang hari ini, syukuri keduanya dengan melangkah melakukan satu kebaikan yang bermakna.',
      en: 'While you still hold health and open time today, honor both blessings by investing them in one meaningful good deed.',
    },
    source: {
      reference: 'HR. Bukhari No. 6412',
      book: 'Sahih al-Bukhari',
      chapter: 'To Make the Heart Tender (Ar-Riqaq)',
      number: '6412',
      narrator: 'Abdullah bin Abbas',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6412',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-023',
    type: 'hadith',
    moods: ['tired', 'anxious', 'unmotivated'],
    arabic: 'يَسِّرُوا وَلاَ تُعَسِّرُوا، وَبَشِّرُوا وَلاَ تُنَفِّرُوا',
    transliteration: 'Yassiruu wa laa tu’assiruu, wa basysyiruu wa laa tunaffiruu.',
    translation: {
      id: 'Permudahlah dan jangan mempersulit, berilah kabar gembira dan jangan membuat orang lari.',
      en: 'Make things easy and do not make them difficult, give glad tidings and do not make people run away.',
    },
    reflection: {
      id: 'Islam datang membawa kemudahan dan harapan—mulailah bersikap lembut kepada diri sendiri maupun orang di sekitarmu hari ini.',
      en: 'Islam arrives with ease and hope—practice gentleness with yourself and bring calm encouragement to those around you today.',
    },
    source: {
      reference: 'HR. Bukhari No. 69',
      book: 'Sahih al-Bukhari',
      chapter: 'Knowledge (Al-Ilm)',
      number: '69',
      narrator: 'Anas bin Malik',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:69',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-024',
    type: 'hadith',
    moods: ['repentant', 'heartbroken', 'anxious'],
    arabic:
      'لَمَّا خَلَقَ اللَّهُ الْخَلْقَ كَتَبَ فِي كِتَابِهِ ـ هُوَ يَكْتُبُ عَلَى نَفْسِهِ، وَهْوَ وَضْعٌ عِنْدَهُ عَلَى الْعَرْشِ ـ إِنَّ رَحْمَتِي تَغْلِبُ غَضَبِي',
    transliteration:
      'Lammaa khalaqallaahul khalqa kataba fii kitaabihi — huwa yaktubu ‘alaa nafsihi, wa huwa wadh’un ‘indahu ‘alal ‘arsy — inna rahmatii taghlibu ghadhabii.',
    translation: {
      id: 'Ketika Allah menciptakan makhluk, Dia menuliskan dalam Kitab-Nya—yang Dia tetapkan atas diri-Nya dan diletakkan di sisi-Nya di atas ‘Arsy—: "Sesungguhnya rahmat-Ku mengalahkan murka-Ku."',
      en: 'When Allah created the creation, He wrote in His Book—which He wrote upon Himself and which rests with Him above the Throne—: "Verily, My mercy overcomes My anger."',
    },
    reflection: {
      id: 'Sebesar apa pun ketakutan atau penyesalanmu hari ini, ingatlah bahwa kasih sayang Allah jauh melampaui segalanya.',
      en: 'No matter how heavy your fear or regret feels today, remember that Allah’s mercy always outweighs everything else.',
    },
    source: {
      reference: 'HR. Bukhari No. 7404',
      book: 'Sahih al-Bukhari',
      chapter: 'Oneness, Uniqueness of Allah (Tawheed)',
      number: '7404',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:7404',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-025',
    type: 'hadith',
    moods: ['angry'],
    arabic:
      'أَنَّ رَجُلاً قَالَ لِلنَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: أَوْصِنِي. قَالَ: «لَا تَغْضَبْ». فَرَدَّدَ مِرَارًا، قَالَ: «لَا تَغْضَبْ».',
    transliteration:
      'Anna rajulan qaala lin-nabiyyi shallallaahu ‘alaihi wa sallama: Awshinii. Qaala: Laa taghdhab. Faraddada miraaran, qaala: Laa taghdhab.',
    translation: {
      id: 'Seorang laki-laki berkata kepada Nabi ﷺ, "Berilah aku nasihat." Beliau bersabda, "Janganlah engkau marah." Orang itu mengulangi permintaannya berkali-kali, dan beliau tetap bersabda, "Janganlah engkau marah."',
      en: 'A man said to the Prophet ﷺ, "Advise me!" The Prophet ﷺ said, "Do not become angry." The man repeated his request several times, and each time he said, "Do not become angry."',
    },
    reflection: {
      id: 'Nasihat singkat yang diulang Nabi ﷺ ini menjadi pengingat bahwa menjaga diri dari ledakan amarah menyelamatkan kita dari banyak penyesalan.',
      en: 'Repeated again and again by the Prophet ﷺ, this brief counsel reminds us that guarding against anger spares us countless regrets.',
    },
    source: {
      reference: 'HR. Bukhari No. 6116',
      book: 'Sahih al-Bukhari',
      chapter: 'Good Manners and Form (Al-Adab)',
      number: '6116',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6116',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-026',
    type: 'hadith',
    moods: ['angry', 'tired'],
    arabic: 'إِذَا غَضِبَ أَحَدُكُمْ وَهُوَ قَائِمٌ فَلْيَجْلِسْ، فَإِنْ ذَهَبَ عَنْهُ الْغَضَبُ وَإِلَّا فَلْيَضْطَجِعْ',
    transliteration:
      'Idzaa ghadhiba ahadukum wa huwa qaa’imun falyajlis, fa in dzahaba ‘anhul ghadhabu wa illaa falyadhthaji’.',
    translation: {
      id: 'Apabila salah seorang di antara kalian marah dalam keadaan berdiri, hendaklah ia duduk. Jika amarahnya hilang (maka itu baik), dan jika belum, hendaklah ia berbaring.',
      en: 'When one of you becomes angry while standing, he should sit down. If the anger leaves him, well and good; otherwise he should lie down.',
    },
    reflection: {
      id: 'Mengubah posisi tubuh memberi jeda fisik bagi emosi yang mendidih—berhenti sejenak sebelum ucapan atau tindakan melukai.',
      en: 'Changing your physical posture creates a calming pause when temper boils—step back before words or actions leave a scar.',
    },
    source: {
      reference: 'HR. Abu Dawud No. 4782',
      book: 'Sunan Abi Dawud',
      chapter: 'General Behavior (Kitab Al-Adab)',
      number: '4782',
      narrator: 'Abu Dzarr al-Ghifari',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/abudawud:4782',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-027',
    type: 'hadith',
    moods: ['angry', 'anxious'],
    arabic: 'إِنِّي لَأَعْلَمُ كَلِمَةً لَوْ قَالَهَا لَذَهَبَ ذَا عَنْهُ: أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    transliteration:
      'Innii la’a’lamu kalimatan law qaalahaa ladzahaba dzaa ‘anhu: A’uudzu billaahi minasy-syaythaanir-rajiim.',
    translation: {
      id: 'Sungguh aku mengetahui satu kalimat yang seandainya ia mengucapkannya, niscaya hilanglah amarah yang ada padanya: "Aku berlindung kepada Allah dari godaan setan yang terkutuk."',
      en: 'I know of a wording; if he were to utter it, what he is feeling would leave him: "I seek refuge with Allah from Satan, the accursed."',
    },
    reflection: {
      id: 'Saat dada terasa panas oleh emosi, tarik napas pelan dan ucapkan ta’awudz—minta perlindungan Allah agar amarah tidak menguasai dirimu.',
      en: 'When your chest burns with frustration, breathe slowly and seek refuge in Allah before anger takes control.',
    },
    source: {
      reference: 'HR. Muslim No. 2610b',
      book: 'Sahih Muslim',
      chapter: 'The Book of Virtue, Enjoining Good Manners, and Joining of the Ties of Kinship',
      number: '2610b',
      narrator: 'Sulaiman bin Shurad',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2610b',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-028',
    type: 'hadith',
    moods: ['angry', 'repentant'],
    arabic:
      'مَنْ كَظَمَ غَيْظًا وَهُوَ يَسْتَطِيعُ أَنْ يُنَفِّذَهُ، دَعَاهُ اللَّهُ يَوْمَ الْقِيَامَةِ عَلَى رُءُوسِ الْخَلَائِقِ حَتَّى يُخَيِّرَهُ فِي أَيِّ الْحُورِ شَاءَ',
    transliteration:
      'Man kazhama ghayzhan wa huwa yastathii’u an yunaffidzahu, da’aahullaahu yawmal qiyaamati ‘alaa ru’uusil khalaa’iqi hattaa yukhayyirahu fii ayyil huuri syaa’a.',
    translation: {
      id: 'Barang siapa menahan amarahnya padahal ia mampu melampiaskannya, maka Allah akan memanggilnya di hadapan seluruh makhluk pada hari kiamat hingga memberinya pilihan bidadari mana saja yang ia kehendaki.',
      en: 'Whoever suppresses his rage while he is able to unleash it, Allah will call him before the heads of creation on the Day of Judgment so that He lets him choose whichever of the maidens of Paradise he wishes.',
    },
    reflection: {
      id: 'Menahan diri saat kamu sebenarnya berkuasa untuk membalas bukanlah kerugian—Allah menyiapkan kemuliaan besar atas kesabaranmu.',
      en: 'Holding back when you have every power to strike back is never a loss—Allah honors that restraint with immense reward.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 2021',
      book: "Jami' at-Tirmidhi",
      chapter: 'Chapters on Righteousness and Maintaining Good Relations with Relatives',
      number: '2021',
      narrator: 'Mu’adz bin Anas al-Juhani',
      authenticity: 'hasan',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:2021',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-029',
    type: 'hadith',
    moods: ['lonely', 'unmotivated'],
    arabic: 'بَدَأَ الإِسْلَامُ غَرِيبًا وَسَيَعُودُ كَمَا بَدَأَ غَرِيبًا، فَطُوبَى لِلْغُرَبَاءِ',
    transliteration:
      'Bada’al islaamu ghariiban wa saya’uudu kamaa bada’a ghariiban, fathuubaa lil-ghurabaa’.',
    translation: {
      id: 'Islam bermula dalam keadaan asing dan akan kembali asing sebagaimana awalnya, maka berbahagialah orang-orang yang terasing itu.',
      en: 'Islam began as something strange and will revert to being strange as it began, so glad tidings for the strangers.',
    },
    reflection: {
      id: 'Jika menjaga prinsip dan kebaikan membuatmu terasa terasing di keramaian, jangan berkecil hati—ada kabar gembira dari Nabi ﷺ untukmu.',
      en: 'If holding onto your values makes you feel out of place in a crowded world, take heart—the Prophet ﷺ gave glad tidings to the strangers.',
    },
    source: {
      reference: 'HR. Muslim No. 145',
      book: 'Sahih Muslim',
      chapter: 'The Book of Faith',
      number: '145',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:145',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-030',
    type: 'hadith',
    moods: ['lonely', 'anxious', 'repentant'],
    arabic: 'أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ',
    transliteration: 'Aqrabu maa yakuunul ‘abdu min rabbihi wa huwa saajidun, fa’aktsirud-du’aa’.',
    translation: {
      id: 'Keadaan paling dekat seorang hamba dengan Tuhannya adalah ketika ia sedang sujud, maka perbanyaklah doa (di dalamnya).',
      en: 'The nearest a servant comes to his Lord is when he is prostrating himself, so make supplication abundantly in this state.',
    },
    reflection: {
      id: 'Saat merasa sendirian dan tidak tahu harus bercerita ke mana, rebahkan keningmu dalam sujud—di sanalah jarakmu dengan Allah paling dekat.',
      en: 'When loneliness settles in and you have no one to talk to, place your forehead in prostration—there you are closest to your Lord.',
    },
    source: {
      reference: 'HR. Muslim No. 482',
      book: 'Sahih Muslim',
      chapter: 'The Book of Prayers',
      number: '482',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:482',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-031',
    type: 'hadith',
    moods: ['lonely', 'repentant', 'anxious'],
    arabic:
      'يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الآخِرُ يَقُولُ: مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ، مَنْ يَسْأَلُنِي فَأُعْطِيَهُ، مَنْ يَسْتَغْفِرُنِي فَأَغْفِرَ لَهُ',
    transliteration:
      'Yanzilu rabbunaa tabaaraka wa ta’aalaa kulla laylatin ilas-samaa’id-dunyaa hiina yabqaa tsulutsul-laylil aakhiru yaquulu: Man yad’uunii fa’astajiiba lahu, man yas’alunii fa’u’thiyahu, man yastaghfirunii fa’aghfira lahu.',
    translation: {
      id: 'Tuhan kita Yang Mahasuci lagi Mahatinggi turun setiap malam ke langit dunia ketika tersisa sepertiga malam terakhir seraya berfirman, "Siapa yang berdoa kepada-Ku, maka Aku akan mengabulkannya; siapa yang meminta kepada-Ku, maka Aku akan memberinya; siapa yang memohon ampun kepada-Ku, maka Aku akan mengampuninya."',
      en: 'Our Lord, the Blessed, the Superior, descends every night to the nearest heaven when the last third of the night remains, saying: "Is there anyone to invoke Me, so that I may respond to his invocation? Is there anyone to ask Me, so that I may grant him his request? Is there anyone seeking My forgiveness, so that I may forgive him?"',
    },
    reflection: {
      id: 'Di sunyi malam ketika semua orang terlelap, kamu tidak sendirian—Allah menyambut setiap doa, permintaan, dan istighfarmu.',
      en: 'In the quietest hours of the night when the world is asleep, you are not alone—Allah welcomes every prayer, need, and plea for forgiveness.',
    },
    source: {
      reference: 'HR. Bukhari No. 1145',
      book: 'Sahih al-Bukhari',
      chapter: 'Prayer at Night (Tahajjud)',
      number: '1145',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:1145',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-032',
    type: 'hadith',
    moods: ['confused', 'anxious'],
    arabic: 'دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ، فَإِنَّ الصِّدْقَ طُمَأْنِينَةٌ وَإِنَّ الْكَذِبَ رِيبَةٌ',
    transliteration:
      'Da’ maa yariibuka ilaa maa laa yariibuka, fa’innash-shidqa thuma’niinatun wa innal kadziba riibah.',
    translation: {
      id: 'Tinggalkanlah apa yang meragukanmu menuju apa yang tidak meragukanmu, karena sesungguhnya kejujuran itu membawa ketenangan sedangkan dusta membawa keraguan.',
      en: 'Leave what makes you in doubt for what does not make you in doubt. Truly, truth brings tranquility while falsehood sows doubt.',
    },
    reflection: {
      id: 'Saat dihadapkan pada pilihan yang samar dan memicu bimbang, pilih jalan yang paling jelas kejujurannya dan paling menenangkan hati.',
      en: 'When torn over a cloudy choice, step away from what breeds unease and choose the path rooted in honesty and peace of mind.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 2518',
      book: "Jami' at-Tirmidhi",
      chapter: 'Chapters on the Description of the Day of Judgement, Ar-Riqaq, and Al-Wara’',
      number: '2518',
      narrator: 'Al-Hasan bin Ali',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:2518',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-033',
    type: 'hadith',
    moods: ['confused', 'anxious'],
    arabic: 'قُلِ: اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي، وَاذْكُرْ بِالْهُدَى هِدَايَتَكَ الطَّرِيقَ، وَالسَّدَادِ سَدَادَ السَّهْمِ',
    transliteration:
      'Qul: Allaahummahdinii wa saddidnii, wadzkur bil-hudaa hidaayatakath-thariiq, was-sadaadi sadaadas-sahm.',
    translation: {
      id: 'Ucapkanlah: "Ya Allah, berilah aku petunjuk dan luruskanlah aku." Dan ingatlah dengan kata petunjuk itu akan petunjukmu menuju jalan yang benar, serta dengan kelurusan itu akan lurusnya anak panah.',
      en: 'Say: "O Allah, guide me and keep me straight." And when you mention guidance, keep in mind being guided along the right path, and when you mention straightness, keep in mind the straightness of an arrow.',
    },
    reflection: {
      id: 'Bila langkah terasa bimbang dan arah belum jelas, biasakan doa ringkas yang diajarkan Nabi ﷺ ini agar Allah meluruskan keputusanmu.',
      en: 'Whenever your next step feels unclear, repeat this short Prophetic prayer asking Allah for steady direction and right judgment.',
    },
    source: {
      reference: 'HR. Muslim No. 2725a',
      book: 'Sahih Muslim',
      chapter:
        'The Book Pertaining to the Remembrance of Allah, Supplication, Repentance and Seeking Forgiveness',
      number: '2725a',
      narrator: 'Ali bin Abi Thalib',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2725a',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-034',
    type: 'hadith',
    moods: ['confused', 'repentant'],
    arabic: 'الْبِرُّ حُسْنُ الْخُلُقِ، وَالإِثْمُ مَا حَاكَ فِي صَدْرِكَ وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ',
    transliteration:
      'Al-birru husnul khuluqi, wal-itsmu maa haaka fii shadrika wa karihta an yaththali’a ‘alaihin-naas.',
    translation: {
      id: 'Kebaikan adalah akhlak yang mulia, sedangkan dosa adalah apa yang menggelisahkan dadamu dan engkau tidak suka bila diketahui oleh manusia.',
      en: 'Righteousness is good character, and sin is that which wavers in your heart and which you dislike people finding out about.',
    },
    reflection: {
      id: 'Ketika ragu menimbang sebuah tindakan, dengarkan kejujuran nuranimu—kebaikan menenangkan dada, sementara keburukan membuatmu ingin menyembunyikannya.',
      en: 'When unsure whether an action is right, listen to your honest conscience—goodness brings calm, while wrong makes you want to hide it.',
    },
    source: {
      reference: 'HR. Muslim No. 2553a',
      book: 'Sahih Muslim',
      chapter: 'The Book of Virtue, Enjoining Good Manners, and Joining of the Ties of Kinship',
      number: '2553a',
      narrator: 'An-Nawwas bin Sam’an al-Anshari',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2553a',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-035',
    type: 'hadith',
    moods: ['distracted', 'grateful'],
    arabic:
      'إِنَّ أَوَّلَ مَا يُسْأَلُ عَنْهُ يَوْمَ الْقِيَامَةِ يَعْنِي الْعَبْدَ مِنَ النَّعِيمِ أَنْ يُقَالَ لَهُ: أَلَمْ نُصِحَّ لَكَ جِسْمَكَ وَنُرْوِيكَ مِنَ الْمَاءِ الْبَارِدِ',
    transliteration:
      'Inna awwala maa yus’alu ‘anhu yawmal qiyaamati ya’nil ‘abda minan-na’iimi an yuqaala lahu: Alam nushihha laka jismaka wa nurwiika minal maa’il baarid.',
    translation: {
      id: 'Sesungguhnya nikmat pertama yang akan ditanyakan kepada seorang hamba pada hari kiamat adalah ketika dikatakan kepadanya: "Bukankah Kami telah menyehatkan tubuhmu dan menyegarkanmu dengan air yang sejuk?"',
      en: 'Indeed, the first of the blessings about which a servant will be asked on the Day of Judgment is that it will be said to him: "Did We not make your body healthy and quench your thirst with cool water?"',
    },
    reflection: {
      id: 'Nikmat yang sering kita anggap sepele—tubuh yang sehat dan segelas air sejuk—justru menjadi pertanyaan pertama di akhirat; syukuri sebelum terlupa.',
      en: 'Blessings we treat as ordinary—a healthy body and a cool glass of water—are the very first gifts we will be asked about; cherish them consciously.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 3358',
      book: "Jami' at-Tirmidhi",
      chapter: 'Chapters on Tafsir',
      number: '3358',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:3358',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-036',
    type: 'hadith',
    moods: ['grateful', 'distracted'],
    arabic: 'مَنْ أَصْبَحَ مِنْكُمْ آمِنًا فِي سِرْبِهِ، مُعَافًى فِي جَسَدِهِ، عِنْدَهُ قُوتُ يَوْمِهِ، فَكَأَنَّمَا حِيزَتْ لَهُ الدُّنْيَا',
    transliteration:
      'Man ashbaha minkum aaminan fii sirbihi, mu’aafan fii jasadihi, ‘indahu quutu yawmihi, faka’annamaa hiizat lahud-dunyaa.',
    translation: {
      id: 'Barang siapa di antara kalian bangun di pagi hari dalam keadaan aman di tempat tinggalnya, sehat badannya, dan memiliki makanan untuk hari itu, maka seolah-olah dunia seluruhnya telah dikumpulkan untuknya.',
      en: 'Whoever among you wakes up in the morning secure in his dwelling, healthy in his body, and having his food for the day, it is as if the entire world has been gathered for him.',
    },
    reflection: {
      id: 'Sebelum mengejar lebih banyak lagi, sadari betapa kayanya dirimu hari ini jika masih memiliki rasa aman, kesehatan, dan rezeki untuk makan.',
      en: 'Before chasing more, pause and realize how rich you already are today with safety, health, and enough food for the day.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 2346',
      book: "Jami' at-Tirmidhi",
      chapter: 'Chapters on Zuhd',
      number: '2346',
      narrator: 'Ubaidullah bin Mihshan al-Khathmi',
      authenticity: 'hasan',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:2346',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-037',
    type: 'hadith',
    moods: ['distracted', 'repentant'],
    arabic: 'يَكْبَرُ ابْنُ آدَمَ وَيَكْبَرُ مَعَهُ اثْنَانِ: حُبُّ الْمَالِ، وَطُولُ الْعُمُرِ',
    transliteration: 'Yakburubnu Aadama wa yakburu ma’ahutsnaani: hubbul maali, wa thuulul ‘umr.',
    translation: {
      id: 'Anak Adam semakin menua, dan ikut membesar bersamanya dua hal: kecintaan terhadap harta dan keinginan berumur panjang.',
      en: 'The son of Adam grows old, and two desires grow old along with him: love of wealth and the wish for a long life.',
    },
    reflection: {
      id: 'Keinginan menumpuk dunia tidak akan pernah berhenti dengan sendirinya kecuali kita sendiri yang melatih hati untuk merasa cukup.',
      en: 'The appetite to accumulate never slows down on its own unless we intentionally train our hearts toward contentment.',
    },
    source: {
      reference: 'HR. Bukhari No. 6421',
      book: 'Sahih al-Bukhari',
      chapter: 'To Make the Heart Tender (Ar-Riqaq)',
      number: '6421',
      narrator: 'Anas bin Malik',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6421',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-038',
    type: 'hadith',
    moods: ['anxious', 'confused', 'heartbroken'],
    arabic: 'كَتَبَ اللَّهُ مَقَادِيرَ الْخَلَائِقِ قَبْلَ أَنْ يَخْلُقَ السَّمَاوَاتِ وَالأَرْضَ بِخَمْسِينَ أَلْفَ سَنَةٍ، وَعَرْشُهُ عَلَى الْمَاءِ',
    transliteration:
      'Kataballaahu maqaadiiral khalaa’iqi qabla an yakhluqas-samaawaati wal-ardha bikhamsiina alfa sanatin, wa ‘arsyuhu ‘alal maa’.',
    translation: {
      id: 'Allah telah menetapkan takdir seluruh makhluk lima puluh ribu tahun sebelum Dia menciptakan langit dan bumi, sementara ‘Arsy-Nya berada di atas air.',
      en: 'Allah ordained the measures of the creation fifty thousand years before He created the heavens and the earth, while His Throne was upon the water.',
    },
    reflection: {
      id: 'Kisah hidupmu sudah ditulis dengan penuh hikmah jauh sebelum kamu lahir—ikhtiar dengan tenang, lalu percaya penuh pada ketetapan-Nya.',
      en: 'Your story was written with perfect wisdom long before you arrived—do your part sincerely and trust His decree.',
    },
    source: {
      reference: 'HR. Muslim No. 2653b',
      book: 'Sahih Muslim',
      chapter: 'The Book of Destiny (Kitab al-Qadar)',
      number: '2653b',
      narrator: 'Abdullah bin Amr bin al-Ash',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2653b',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-039',
    type: 'hadith',
    moods: ['confused', 'anxious', 'repentant'],
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ، إِنَّ الْقُلُوبَ بَيْنَ أَصْبُعَيْنِ مِنْ أَصَابِعِ اللَّهِ يُقَلِّبُهَا كَيْفَ يَشَاءُ',
    transliteration:
      'Yaa muqallibal quluubi tsabbit qalbii ‘alaa diinik; innal quluuba bayna ashbu’ayni min ashaabi’illaahi yuqallibuhaa kayfa yasyaa’.',
    translation: {
      id: 'Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu. Sesungguhnya hati manusia berada di antara dua jari dari jari-jari Allah, Dia membolak-balikkannya sebagaimana yang Dia kehendaki.',
      en: 'O Turner of the hearts, make my heart firm upon Your religion. Indeed, the hearts are between two of Allah’s Fingers; He turns them however He wills.',
    },
    reflection: {
      id: 'Saat hati terasa goyah dan bimbang oleh keadaan, pegang doa yang paling sering Nabi ﷺ baca ini agar Allah meneguhkan langkahmu.',
      en: 'Whenever your heart feels unsettled by changing circumstances, hold fast to this prayer the Prophet ﷺ repeated most for steadiness.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 2140',
      book: "Jami' at-Tirmidhi",
      chapter: 'Chapters on Al-Qadar',
      number: '2140',
      narrator: 'Anas bin Malik',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:2140',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-040',
    type: 'hadith',
    moods: ['anxious', 'heartbroken', 'confused'],
    arabic: 'لَا يَرُدُّ الْقَضَاءَ إِلَّا الدُّعَاءُ، وَلَا يَزِيدُ فِي الْعُمُرِ إِلَّا الْبِرُّ',
    transliteration: 'Laa yaruddul qadhaa’a illad-du’aa’u, wa laa yaziidu fil ‘umri illal birr.',
    translation: {
      id: 'Tidak ada yang dapat menolak ketetapan takdir kecuali doa, dan tidak ada yang dapat menambah keberkahan umur kecuali kebaikan.',
      en: 'Nothing turns back the decree except supplication, and nothing increases lifespan except righteousness.',
    },
    reflection: {
      id: 'Jangan pernah meremehkan kekuatan doa yang tulus—ketika jalan terasa sempit, doa mampu mengubah arah keadaan atas izin Allah.',
      en: 'Never underestimate a sincere prayer—when circumstances feel locked in, du’a can reshape what lies ahead by Allah’s will.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 2139',
      book: "Jami' at-Tirmidhi",
      chapter: 'Chapters on Al-Qadar',
      number: '2139',
      narrator: 'Salman al-Farisi',
      authenticity: 'hasan',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:2139',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-041',
    type: 'hadith',
    moods: ['empty', 'heartbroken', 'lonely'],
    arabic: 'اللَّهُ أَرْحَمُ بِعِبَادِهِ مِنْ هَذِهِ بِوَلَدِهَا',
    transliteration: 'Allaahu arhamu bi-‘ibaadihi min haadzihi biwaladihaa.',
    translation: {
      id: 'Allah lebih penyayang kepada hamba-hamba-Nya daripada wanita (seorang ibu) ini kepada anaknya.',
      en: 'Allah is more merciful to His servants than this woman (a mother) is to her child.',
    },
    reflection: {
      id: 'Ketika hatimu terasa dingin dan seakan tidak layak dicintai, ingatlah bahwa kasih sayang Allah kepadamu jauh melampaui kasih seorang ibu kepada anaknya.',
      en: 'When your heart feels numb and unworthy of love, remember that Allah’s tenderness toward you surpasses even a mother’s love for her child.',
    },
    source: {
      reference: 'HR. Bukhari No. 5999',
      book: 'Sahih al-Bukhari',
      chapter: 'Good Manners and Form (Al-Adab)',
      number: '5999',
      narrator: 'Umar bin Al-Khattab',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:5999',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-042',
    type: 'hadith',
    moods: ['empty', 'tired', 'anxious'],
    arabic:
      'لَنْ يُنَجِّيَ أَحَدًا مِنْكُمْ عَمَلُهُ. قَالُوا: وَلَا أَنْتَ يَا رَسُولَ اللَّهِ؟ قَالَ: وَلَا أَنَا، إِلَّا أَنْ يَتَغَمَّدَنِي اللَّهُ بِرَحْمَةٍ، سَدِّدُوا وَقَارِبُوا، وَاغْدُوا وَرُوحُوا، وَشَيْءٌ مِنَ الدُّلْجَةِ، وَالْقَصْدَ الْقَصْدَ تَبْلُغُوا',
    transliteration:
      'Lan yunajjiya ahadan minkum ‘amaluh. Qaaluu: Wa laa anta yaa Rasuulallaah? Qaala: Wa laa ana illaa an yataghammadanillaahu birahmah, saddiduu wa qaaribuu, waghduu wa ruuhuu, wa syai’un minad-duljah, wal-qasdal-qasda tablughuu.',
    translation: {
      id: 'Amal seseorang di antara kalian tidak akan menyelamatkannya. Para sahabat bertanya, "Tidak pula engkau, wahai Rasulullah?" Beliau menjawab, "Tidak pula aku, kecuali bila Allah melimpahkan rahmat-Nya kepadaku. Maka luruskanlah dan dekatkanlah (lakukan kebaikan semampumu), beramallah di waktu pagi, sore, dan sebagian malam; bersikaplah tenang dan seimbang, niscaya kalian akan sampai."',
      en: 'The deeds of anyone of you will not save you. They asked, "Not even you, O Messenger of Allah?" He replied, "Not even me, unless Allah covers me with His mercy. So aim for what is right and come as close as you can, strive in the morning, the evening, and part of the night; keep a steady, moderate pace and you will reach your goal."',
    },
    reflection: {
      id: 'Kamu tidak harus sempurna untuk layak disayangi dan diselamatkan—Allah merangkulmu dengan rahmat-Nya, maka melangkahlah pelan dan seimbang semampumu.',
      en: 'You do not have to be perfect to be worthy of grace—Allah carries you with His mercy, so take gentle, sustainable steps at your own pace.',
    },
    source: {
      reference: 'HR. Bukhari No. 6463',
      book: 'Sahih al-Bukhari',
      chapter: 'To Make the Heart Tender (Ar-Riqaq)',
      number: '6463',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6463',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-043',
    type: 'hadith',
    moods: ['anxious', 'empty', 'tired'],
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ',
    transliteration:
      'Allaahumma innii a’uudzu bika minal-hammi wal-hazan, wal-‘ajzi wal-kasal, wal-jubni wal-bukhl, wa dhala’id-dayni wa ghalabatir-rijaal.',
    translation: {
      id: 'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari kegelisahan dan kesedihan, dari kelemahan dan kemalasan, dari sifat pengecut dan kikir, serta dari lilitan utang dan tekanan orang lain.',
      en: 'O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from cowardice and miserliness, and from the burden of debt and being overpowered by people.',
    },
    reflection: {
      id: 'Bila dada terasa berat oleh kesedihan dan rasa tak berdaya, bacalah doa Nabi ﷺ ini dengan perlahan—mengakui lemah di hadapan Allah adalah bentuk keberanian.',
      en: 'When your chest feels weighed down by grief and helplessness, whisper this prayer of the Prophet ﷺ slowly—bringing your vulnerability to Allah is real strength.',
    },
    source: {
      reference: 'HR. Bukhari No. 6369',
      book: 'Sahih al-Bukhari',
      chapter: 'Invocations (Ad-Da’awat)',
      number: '6369',
      narrator: 'Anas bin Malik',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/bukhari:6369',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-044',
    type: 'hadith',
    moods: ['empty', 'unmotivated', 'grateful'],
    arabic: 'قَالَ: يَا رَسُولَ اللَّهِ مَنْ خَيْرُ النَّاسِ؟ قَالَ: مَنْ طَالَ عُمُرُهُ وَحَسُنَ عَمَلُهُ',
    transliteration:
      'Qaala: Yaa Rasuulallaah, man khairun-naas? Qaala: Man thaala ‘umruhu wa hasuna ‘amaluh.',
    translation: {
      id: 'Seseorang bertanya, "Wahai Rasulullah, siapakah manusia yang paling baik?" Beliau menjawab, "Orang yang panjang umurnya dan baik amalnya."',
      en: 'A man asked, "O Messenger of Allah, who is the best of people?" He replied, "The one whose life is long and whose deeds are good."',
    },
    reflection: {
      id: 'Setiap hari yang masih Allah beri untukmu adalah kesempatan berharga—sekecil apa pun kebaikan yang kamu lakukan hari ini tetap sangat berarti.',
      en: 'Every extra day Allah grants you is a quiet gift—even the smallest kindness you offer today still matters deeply.',
    },
    source: {
      reference: 'HR. Tirmidzi No. 2329',
      book: "Jami' at-Tirmidhi",
      chapter: 'Chapters on Zuhd',
      number: '2329',
      narrator: 'Abdullah bin Busr',
      authenticity: 'hasan',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/tirmidhi:2329',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
  {
    id: 'h-045',
    type: 'hadith',
    moods: ['empty', 'heartbroken', 'lonely'],
    arabic: 'رُبَّ أَشْعَثَ مَدْفُوعٍ بِالْأَبْوَابِ لَوْ أَقْسَمَ عَلَى اللَّهِ لَأَبَرَّهُ',
    transliteration: 'Rubba asy’atsa madfuu’in bil-abwaabi law aqsama ‘alallaahi la-abarrah.',
    translation: {
      id: 'Betapa banyak orang yang rambutnya kusut dan ditolak dari pintu-pintu (diremehkan manusia), namun seandainya ia bersumpah atas nama Allah, pasti Allah mengabulkannya.',
      en: 'Many a person with disheveled hair, turned away from doors, were he to swear by Allah, Allah would surely fulfill it.',
    },
    reflection: {
      id: 'Diremehkan atau tidak dipandang oleh manusia sama sekali tidak mengurangi derajatmu—sering kali jiwa yang paling sederhana justru paling dekat dan mulia di sisi Allah.',
      en: 'Being overlooked or dismissed by people never lowers your worth—often the quietest souls are the closest and most honored in Allah’s sight.',
    },
    source: {
      reference: 'HR. Muslim No. 2622',
      book: 'Sahih Muslim',
      chapter: 'Virtue, Enjoining Good Manners, and Joining Ties',
      number: '2622',
      narrator: 'Abu Hurairah',
      authenticity: 'sahih',
    },
    verification: {
      status: 'verified',
      reference_url: 'https://sunnah.com/muslim:2622',
      translation_source: {
        id: 'Curated Indonesian Translation (Verified vs Sunnah.com)',
        en: 'Sunnah.com',
      },
    },
  },
] as const;
