export interface AtlasEvent {
  year: string;
  location: string;
  coords: [number, number];
  title: string;
  source: string;
  narrator: string;
  arabicText: string;
  translation: string;
  context: string;
}

export interface AtlasEpoch {
  id: string;
  number: string;
  title: string;
  arabic: string;
  span: string;
  events: AtlasEvent[];
}

export const ATLAS_DATA: AtlasEpoch[] = [
  {
    id: 'epoch-1',
    number: '01',
    title: 'Prophetic Era (Revelation & Medina)',
    arabic: 'عصر النبوة',
    span: '13 BH — 11 AH (610 — 632 CE)',
    events: [
      {
        year: '610 CE (13 BH)',
        location: 'Cave Hira, Mecca',
        coords: [21.4575, 39.8592],
        title: 'The Beginning of Revelation (Bad’ al-Wahy)',
        source: 'Sahih al-Bukhari 3 • Sahih Muslim 160',
        narrator: 'Aisha bint Abi Bakr (may Allah be pleased with her)',
        arabicText: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
        translation:
          'The Angel Jibril came to him in Cave Hira and said: "Read!" He replied: "I am not a reader..."',
        context:
          'Recorded as the opening narration of Sahih al-Bukhari, establishing the geographic and spiritual origin of Wahy in Mecca.'
      },
      {
        year: '622 CE (1 AH)',
        location: 'Al-Masjid an-Nabawi, Medina',
        coords: [24.4672, 39.6111],
        title: 'Actions Are Judged by Intentions (Al-Niyyah)',
        source: 'Sahih al-Bukhari 1 • Sahih Muslim 1907',
        narrator: 'Umar ibn al-Khattab (may Allah be pleased with him)',
        arabicText: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
        translation:
          'Actions are but by intentions, and every person shall have only that which they intended.',
        context:
          'Delivered upon the Hijrah to Medina, linking physical migration with sincere spiritual devotion.'
      },
      {
        year: '632 CE (10 AH)',
        location: 'Mount Arafat, Mecca',
        coords: [21.3549, 39.9841],
        title: 'The Farewell Sermon (Khutbat al-Wada)',
        source: 'Sahih Muslim 1218',
        narrator: 'Jabir ibn Abdillah (may Allah be pleased with him)',
        arabicText: 'فَإِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ حَرَامٌ عَلَيْكُمْ كَحُرْمَةِ يَوْمِكُمْ هَذَا',
        translation:
          'Verily your blood and your property are sacred to one another like the sanctity of this day of yours, in this month of yours, in this city of yours.',
        context:
          'Witnessed by over 100,000 Companions at Arafat, forming a foundational pillar of Prophetic law.'
      }
    ]
  },
  {
    id: 'epoch-2',
    number: '02',
    title: 'Companions & Regional Centers',
    arabic: 'عصر الصحابة والأمصار',
    span: '11 AH — 110 AH (632 — 728 CE)',
    events: [
      {
        year: '638 CE (17 AH)',
        location: 'Kufa, Iraq',
        coords: [32.0303, 44.4],
        title: 'The School of Abdullah ibn Masud',
        source: 'Sahih al-Bukhari 3760 • Sahih Muslim 2462',
        narrator: 'Abdullah ibn Masud (may Allah be pleased with him)',
        arabicText: 'خُذُوا الْقُرْآنَ مِنْ أَرْبَعَةٍ: مِنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ...',
        translation:
          'Take the Quran from four: from Abdullah ibn Masud, Salim, Muadh, and Ubayy ibn Kab.',
        context:
          'Kufa became a major center of Hadith and Fiqh transmission through Ibn Masud and Ali ibn Abi Talib.'
      },
      {
        year: '653 CE (33 AH)',
        location: 'Damascus, Levant',
        coords: [33.5138, 36.2765],
        title: 'Abu al-Darda & The Seekers of Knowledge',
        source: 'Sahih Muslim 2699',
        narrator: 'Abu al-Darda (may Allah be pleased with him)',
        arabicText: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
        translation:
          'Whoever treads a path seeking knowledge, Allah will make easy for him a path to Paradise.',
        context:
          'Scholars traveled from Medina to Damascus specifically to verify single narrations directly from Companions.'
      },
      {
        year: '719 CE (101 AH)',
        location: 'Medina / Damascus',
        coords: [24.4709, 39.6122],
        title: 'First Official Hadith Compilation (Ibn Shihab al-Zuhri)',
        source: 'Sahih al-Bukhari (Kitab al-Ilm)',
        narrator: 'Umar ibn Abd al-Aziz & Imam al-Zuhri',
        arabicText: 'انْظُرُوا حَدِيثَ رَسُولِ اللَّهِ ﷺ فَاكْتُبُوهُ',
        translation:
          'Look for the Hadith of the Messenger of Allah ﷺ and write it down, for I fear the disappearance of knowledge.',
        context:
          'Caliph Umar ibn Abd al-Aziz commissioned Imam al-Zuhri to systematically record authentic narrations.'
      }
    ]
  },
  {
    id: 'epoch-3',
    number: '03',
    title: 'The Sahih Compilers (Al-Kutub al-Sittah)',
    arabic: 'عصر تدوين الصحيح',
    span: '194 AH — 275 AH (810 — 889 CE)',
    events: [
      {
        year: '846 CE (232 AH)',
        location: 'Bukhara, Transoxiana',
        coords: [39.7747, 64.4286],
        title: 'Imam al-Bukhari & Al-Jami al-Sahih',
        source: 'Sahih al-Bukhari (7,563 narrations with repetitions)',
        narrator: 'Muhammad ibn Ismail al-Bukhari (194–256 AH)',
        arabicText: 'مَا أَدْخَلْتُ فِي كِتَابِي الْجَامِعِ إِلَّا مَا صَحَّ',
        translation:
          'I did not include in my book Al-Jami except what was rigorously authenticated (Sahih).',
        context:
          'Compiled over 16 years across Bukhara, Mecca, Medina, Basra, Kufa, Baghdad, and Damascus under strict chain verification.'
      },
      {
        year: '865 CE (251 AH)',
        location: 'Nishapur, Khorasan',
        coords: [36.2141, 58.7961],
        title: 'Imam Muslim & Sahih Muslim',
        source: 'Sahih Muslim (3,033 unique narrations)',
        narrator: 'Muslim ibn al-Hajjaj al-Naysaburi (206–261 AH)',
        arabicText:
          'لَيْسَ كُلُّ شَيْءٍ عِنْدِي صَحِيحٌ وَضَعْتُهُ هَاهُنَا، إِنَّمَا وَضَعْتُ هَاهُنَا مَا أَجْمَعُوا عَلَيْهِ',
        translation:
          'Not every narration that is authentic to me did I place here; rather I only placed what scholars had consensus upon.',
        context:
          'Renowned for grouping all chains (turuq) of a single Hadith together in one place for precision.'
      },
      {
        year: '888 CE (275 AH)',
        location: 'Basra & Baghdad, Iraq',
        coords: [33.3152, 44.3661],
        title: 'The Sunan & Verification Network',
        source: 'Abu Dawud, Al-Tirmidhi, Al-Nasai, Ibn Majah',
        narrator: 'The Scholars of Ilal & Rijal',
        arabicText:
          'الإِسْنَادُ مِنَ الدِّينِ، وَلَوْلَا الإِسْنَادُ لَقَالَ مَنْ شَاءَ مَا شَاءَ',
        translation:
          'The chain of transmission (Isnad) is part of the religion; were it not for the Isnad, whoever wished would say whatever they wished.',
        context:
          'Baghdad and Basra served as the central hubs where Hadith critics cross-examined narrators across regions.'
      }
    ]
  }
];
