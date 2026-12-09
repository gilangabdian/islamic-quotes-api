import type { Quote } from '../../modules/quotes/quote.schema';

export const HADITH_QUOTES: readonly Quote[] = [
  {
    id: 'h-001',
    type: 'hadith',
    moods: ['unmotivated', 'repentant'],
    arabic:
      'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوْ إِلَى امْرَأَةٍ يَنْكِحُهَا، فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',
    transliteration: "Innamal a'maalu bin-niyyaat, wa innamaa likullimri'in maa nawaa.",
    translation: {
      id: 'Sesungguhnya setiap amal tergantung pada niatnya, dan sesungguhnya setiap orang akan mendapatkan balasan sesuai dengan apa yang ia niatkan.',
      en: 'The reward of deeds depends upon the intentions, and every person will get the reward according to what he has intended.',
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
    media: {
      audio_url: null,
      image_bg: null,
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
    media: {
      audio_url: null,
      image_bg: null,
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
      id: 'Beramallah dengan lurus, bersungguh-sungguhlah mendekati kesempurnaan, dan ketahuilah bahwa amalan yang paling dicintai Allah adalah yang paling konsisten meskipun sedikit.',
      en: 'Do good deeds properly, sincerely, and moderately, and know that the most beloved deed to Allah is the most regular and constant, even if it is small.',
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
    media: {
      audio_url: null,
      image_bg: null,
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
      id: 'Demi Allah, sesungguhnya aku memohon ampun kepada Allah dan bertaubat kepada-Nya dalam sehari lebih dari tujuh puluh kali.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-005',
    type: 'hadith',
    moods: ['anxious', 'grateful', 'repentant'],
    arabic: 'مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ. فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ، وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ',
    transliteration:
      "Man qaala subhaanallaahi wa bihamdihi fii yawmin mi'ata marratin huththat khathaayaahu wa in kaanat mitsla zabadil bahr.",
    translation: {
      id: 'Barangsiapa mengucapkan "Subhanallahi wa bihamdihi" (Maha Suci Allah dan segala puji bagi-Nya) seratus kali dalam sehari, niscaya dihapuskan dosa-dosanya walaupun sebanyak buih di lautan.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-006',
    type: 'hadith',
    moods: ['anxious', 'heartbroken', 'repentant'],
    arabic:
      'يَقُولُ اللَّهُ تَعَالَى أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي، فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلأٍ ذَكَرْتُهُ فِي مَلأٍ خَيْرٍ مِنْهُمْ، وَإِنْ تَقَرَّبَ إِلَىَّ بِشِبْرٍ تَقَرَّبْتُ إِلَيْهِ ذِرَاعًا، وَإِنْ تَقَرَّبَ إِلَىَّ ذِرَاعًا تَقَرَّبْتُ إِلَيْهِ بَاعًا، وَإِنْ أَتَانِي يَمْشِي أَتَيْتُهُ هَرْوَلَةً',
    transliteration:
      'Yaquulullaahu ta’aalaa: Anaa ‘inda zhanni ‘abdii bii, wa anaa ma’ahu idzaa dzakaranii...',
    translation: {
      id: 'Allah Ta’ala berfirman: Aku sesuai dengan prasangka hamba-Ku terhadap-Ku, dan Aku bersamanya apabila ia mengingat-Ku. Jika ia mendekat kepada-Ku sejengkal, Aku mendekat kepadanya sehasta; dan jika ia datang kepada-Ku dengan berjalan, Aku datang kepadanya dengan berlari kecil.',
      en: 'Allah says: I am just as My slave thinks I am, and I am with him when he remembers Me. If he comes one span nearer to Me, I go one cubit nearer to him; and if he comes to Me walking, I go to him running.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-007',
    type: 'hadith',
    moods: ['grateful'],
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-008',
    type: 'hadith',
    moods: ['anxious', 'tired'],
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-009',
    type: 'hadith',
    moods: ['grateful', 'heartbroken', 'anxious'],
    arabic:
      'عَجَبًا لأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ وَلَيْسَ ذَاكَ لأَحَدٍ إِلاَّ لِلْمُؤْمِنِ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ',
    transliteration:
      '‘Ajaban li-amril mu’mini inna amrahu kullahu khair, in ashaabathu sarraa’u syakara fakaana khairan lahu, wa in ashaabathu dharraa’u shabara fakaana khairan lahu.',
    translation: {
      id: 'Sungguh menakjubkan urusan seorang mukmin, seluruh urusannya adalah kebaikan. Jika ia mendapat kelapangan, ia bersyukur maka itu baik baginya; dan jika ia tertimpa kesulitan, ia bersabar maka itu pun baik baginya.',
      en: 'Wondrous is the affair of a believer, for there is good in every affair of his. If delight comes to him, he is grateful and that is good for him; and if hardship afflicts him, he endures it patiently and that is good for him.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-010',
    type: 'hadith',
    moods: ['unmotivated', 'heartbroken'],
    arabic:
      'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلاَ تَعْجِزْ وَإِنْ أَصَابَكَ شَىْءٌ فَلاَ تَقُلْ لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا . وَلَكِنْ قُلْ قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ',
    transliteration:
      'Al-mu’minul qawiyyu khairun wa ahabbu ilallaahi minal mu’minidh dha’iif... Ihrish ‘alaa maa yanfa’uka wasta’in billaahi wa laa ta’jiz.',
    translation: {
      id: 'Mukmin yang kuat lebih baik dan lebih dicintai Allah daripada mukmin yang lemah, dan pada keduanya ada kebaikan. Bersemangatlah pada hal yang bermanfaat bagimu, mintalah pertolongan Allah, dan jangan merasa lemah. Jika sesuatu menimpamu, katakanlah: "Qadarullah wa maa syaa’a fa’ala" (Ini takdir Allah dan apa yang Dia kehendaki pasti terjadi).',
      en: 'A strong believer is better and more beloved to Allah than a weak believer, though there is good in both. Strive for what benefits you, seek help from Allah, and do not give up. If something befalls you, say: Allah has decreed and what He wills, He does.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-011',
    type: 'hadith',
    moods: ['repentant'],
    arabic:
      'لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ مِنْ أَحَدِكُمْ كَانَ عَلَى رَاحِلَتِهِ بِأَرْضِ فَلاَةٍ فَانْفَلَتَتْ مِنْهُ وَعَلَيْهَا طَعَامُهُ وَشَرَابُهُ فَأَيِسَ مِنْهَا فَأَتَى شَجَرَةً فَاضْطَجَعَ فِي ظِلِّهَا قَدْ أَيِسَ مِنْ رَاحِلَتِهِ فَبَيْنَا هُوَ كَذَلِكَ إِذَا هُوَ بِهَا قَائِمَةً عِنْدَهُ فَأَخَذَ بِخِطَامِهَا ثُمَّ قَالَ مِنْ شِدَّةِ الْفَرَحِ اللَّهُمَّ أَنْتَ عَبْدِي وَأَنَا رَبُّكَ . أَخْطَأَ مِنْ شِدَّةِ الْفَرَحِ',
    transliteration: 'Lallaahu asyaddu farahan bitawbati ‘abdihi hiina yatuubu ilaihi...',
    translation: {
      id: 'Sungguh Allah lebih bergembira dengan taubat hamba-Nya ketika ia bertaubat kepada-Nya melebihi kegembiraan seseorang yang kehilangan untanya beserta bekalnya di padang pasir tandus, lalu tiba-tiba unta itu kembali berdiri di hadapannya.',
      en: 'Allah is more pleased with the repentance of His servant when he turns to Him than a traveler in a barren desert who loses his camel carrying all his food and water, despairs of life, and suddenly finds it standing right before him.',
    },
    reflection: {
      id: 'Jangan pernah mengira Allah menolak kepulanganmu—setiap kali kamu bertaubat tulus, Allah menyambutmu dengan rahmat dan kegembiraan yang tak terbayangkan.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-012',
    type: 'hadith',
    moods: ['grateful', 'tired'],
    arabic:
      'الطُّهُورُ شَطْرُ الإِيمَانِ وَالْحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ . وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلآنِ - أَوْ تَمْلأُ - مَا بَيْنَ السَّمَوَاتِ وَالأَرْضِ وَالصَّلاَةُ نُورٌ وَالصَّدَقَةُ بُرْهَانٌ وَالصَّبْرُ ضِيَاءٌ وَالْقُرْآنُ حُجَّةٌ لَكَ أَوْ عَلَيْكَ كُلُّ النَّاسِ يَغْدُو فَبَائِعٌ نَفْسَهُ فَمُعْتِقُهَا أَوْ مُوبِقُهَا',
    transliteration:
      'Ath-thuhuuru syathrul iimaan, wal hamdulillaahi tamla’ul miizaan, wash-shalaatu nuurun wash-shadaqatu burhaanun wash-shabru dhiyaa’.',
    translation: {
      id: 'Kesucian adalah sebagian dari iman, ucapan Alhamdulillah memenuhi timbangan amal, Subhanallah dan Alhamdulillah memenuhi ruang antara langit dan bumi, shalat adalah cahaya, sedekah adalah bukti, dan kesabaran adalah sinar.',
      en: 'Purity is half of faith, Alhamdulillah fills the scales, SubhanAllah and Alhamdulillah fill what is between the heavens and the earth, prayer is light, charity is proof, and patience is illumination.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-013',
    type: 'hadith',
    moods: ['heartbroken', 'unmotivated'],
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
    media: {
      audio_url: null,
      image_bg: null,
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
      id: 'Sesungguhnya terkadang hatiku diliputi kabut (kelalaian), dan sesungguhnya aku beristighfar memohon ampun kepada Allah seratus kali dalam sehari.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-015',
    type: 'hadith',
    moods: ['unmotivated', 'tired'],
    arabic:
      'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالآخِرَةِ وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ فِي الدُّنْيَا وَالآخِرَةِ وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ وَمَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ يَتْلُونَ كِتَابَ اللَّهِ وَيَتَدَارَسُونَهُ بَيْنَهُمْ إِلاَّ نَزَلَتْ عَلَيْهِمُ السَّكِينَةُ وَغَشِيَتْهُمُ الرَّحْمَةُ وَحَفَّتْهُمُ الْمَلاَئِكَةُ وَذَكَرَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ وَمَنْ بَطَّأَ بِهِ عَمَلُهُ لَمْ يُسْرِعْ بِهِ نَسَبُهُ',
    transliteration:
      "Man naffasa ‘an mu'minin kurbatan min kurabid-dunyaa naffasallaahu ‘anhu kurbatan min kurabi yawmil qiyaamah, wallaahu fii ‘awnil ‘abdi maa kaanal ‘abdu fii ‘awni akhiih.",
    translation: {
      id: 'Barangsiapa melapangkan satu kesusahan seorang mukmin di dunia, niscaya Allah melapangkan baginya satu kesusahan pada hari kiamat. Dan Allah senantiasa menolong hamba-Nya selama hamba itu menolong saudaranya.',
      en: 'Whoever relieves a believer’s distress of the distresses of this world, Allah will relieve his distress on the Day of Resurrection. And Allah remains in the aid of His servant so long as the servant aids his brother.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-016',
    type: 'hadith',
    moods: ['anxious', 'heartbroken'],
    arabic:
      'يَا غُلاَمُ إِنِّي أُعَلِّمُكَ كَلِمَاتٍ احْفَظِ اللَّهَ يَحْفَظْكَ احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ وَاعْلَمْ أَنَّ الأُمَّةَ لَوِ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوكَ بِشَيْءٍ لَمْ يَنْفَعُوكَ إِلاَّ بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَكَ وَلَوِ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوكَ بِشَيْءٍ لَمْ يَضُرُّوكَ إِلاَّ بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ عَلَيْكَ رُفِعَتِ الأَقْلاَمُ وَجَفَّتِ الصُّحُفُ',
    transliteration:
      "Ihfazhillaaha yahfazhka, ihfazhillaaha tajidhu tujaahaka, idzaa sa'alta fas'alillaah, wa idzasta’anta fasta’in billaah.",
    translation: {
      id: 'Jagalah (batasan) Allah, niscaya Dia menjagamu. Jagalah Allah, niscaya engkau mendapati-Nya di hadapanmu. Jika engkau meminta, mintalah kepada Allah; dan jika engkau memohon pertolongan, mohonlah pertolongan kepada Allah. Ketahuilah bahwa seandainya seluruh umat berkumpul untuk memberi manfaat atau mudarat kepadamu, mereka tidak akan mampu kecuali sesuai apa yang telah Allah tetapkan.',
      en: 'Be mindful of Allah and He will protect you. Be mindful of Allah and you will find Him before you. When you ask, ask Allah; and when you seek help, seek help from Allah. Know that if all creation gathered to benefit or harm you, they could never do so except with what Allah has already written for you.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-017',
    type: 'hadith',
    moods: ['repentant', 'heartbroken'],
    arabic:
      'قَالَ اللَّهُ يَا ابْنَ آدَمَ إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ فِيكَ وَلاَ أُبَالِي يَا ابْنَ آدَمَ لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ وَلاَ أُبَالِي يَا ابْنَ آدَمَ إِنَّكَ لَوْ أَتَيْتَنِي بِقُرَابِ الأَرْضِ خَطَايَا ثُمَّ لَقِيتَنِي لاَ تُشْرِكُ بِي شَيْئًا لأَتَيْتُكَ بِقُرَابِهَا مَغْفِرَةً',
    transliteration:
      "Yaa bna Aadama innaka maa da'awtanii wa rajawtanii ghafartu laka ‘alaa maa kaana fiika wa laa ubaalii...",
    translation: {
      id: 'Allah berfirman: Wahai anak Adam, selama engkau berdoa dan berharap kepada-Ku, Aku ampuni dosa apa pun yang ada padamu dan Aku tidak peduli (seberapa besarnya). Wahai anak Adam, seandainya dosa-dosamu mencapai awan di langit lalu engkau memohon ampun kepada-Ku, niscaya Aku ampuni.',
      en: 'Allah said: O son of Adam, as long as you call upon Me and hope in Me, I will forgive you for whatever you have done and I do not mind. O son of Adam, were your sins to reach the clouds of the sky and then you sought forgiveness from Me, I would forgive you.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
  {
    id: 'h-018',
    type: 'hadith',
    moods: ['grateful'],
    arabic: 'مَنْ لاَ يَشْكُرِ النَّاسَ لاَ يَشْكُرِ اللَّهَ',
    transliteration: 'Man laa yasykurin naasa laa yasykurillaah.',
    translation: {
      id: 'Barangsiapa tidak bersyukur (berterima kasih) kepada manusia, maka ia tidak bersyukur kepada Allah.',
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
    media: {
      audio_url: null,
      image_bg: null,
    },
  },
] as const;
