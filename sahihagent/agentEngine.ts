export interface Citation {
  book: string;
  number: string;
  narrator: string;
  grade: 'Sahih' | 'Muttafaqun Alayh';
}

export interface AgentScenario {
  id: string;
  prompt: string;
  thinkingSteps: string[];
  answer: string;
  arabicQuote: string;
  citations: Citation[];
}

export const AGENT_SCENARIOS: AgentScenario[] = [
  {
    id: 'intentions',
    prompt: 'What do authentic Hadith say about sincerity and intentions?',
    thinkingSteps: [
      'Parsing query intent: [niyyah, sincerity, deeds]...',
      'Scanning Sahih al-Bukhari & Sahih Muslim index...',
      'Verifying Isnad chain: Umar ibn al-Khattab → Alqamah → Muhammad ibn Ibrahim → Yahya ibn Said...',
      'Cross-checking consensus grade: Muttafaqun Alayh (Agreed Upon)...'
    ],
    answer:
      'In authentic Hadith literature, sincerity of intention (Niyyah) is the foundational criterion by which every action is weighed. Even outward acts of worship or migration carry reward strictly according to what a person genuinely intended for the sake of Allah.',
    arabicQuote: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    citations: [
      {
        book: 'Sahih al-Bukhari',
        number: 'Hadith 1',
        narrator: 'Umar ibn al-Khattab (may Allah be pleased with him)',
        grade: 'Muttafaqun Alayh'
      },
      {
        book: 'Sahih Muslim',
        number: 'Hadith 1907',
        narrator: 'Umar ibn al-Khattab (may Allah be pleased with him)',
        grade: 'Muttafaqun Alayh'
      }
    ]
  },
  {
    id: 'anger',
    prompt: 'How did the Prophet ﷺ advise managing anger?',
    thinkingSteps: [
      'Parsing query intent: [anger management, self-control, character]...',
      'Querying Kitab al-Adab (Book of Good Manners)...',
      'Verifying narrator chain via Abu Hurayrah...',
      'Grounding response in verbatim Prophetic counsel...'
    ],
    answer:
      'When a man repeatedly asked the Prophet ﷺ for concise life advice, he replied each time: "Do not become angry." In another narration, true strength is defined not by physical wrestling, but by controlling oneself at the moment of anger.',
    arabicQuote: 'لَا تَغْضَبْ — لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
    citations: [
      {
        book: 'Sahih al-Bukhari',
        number: 'Hadith 6116 & 6114',
        narrator: 'Abu Hurayrah (may Allah be pleased with him)',
        grade: 'Sahih'
      }
    ]
  },
  {
    id: 'knowledge',
    prompt: 'What is the virtue of seeking sacred knowledge?',
    thinkingSteps: [
      'Parsing query intent: [seeking knowledge, ilm, scholarship]...',
      'Scanning Sahih Muslim (Kitab al-Dhikr wa al-Dua)...',
      'Verifying chain: Abu Hurayrah → Abu Salih → Al-Amash...',
      'Confirming zero hallucinated attributions...'
    ],
    answer:
      'Authentic narrations highlight that traveling a path in pursuit of beneficial knowledge causes Allah to make easy a path to Paradise. Furthermore, beneficial knowledge continues as an ongoing charity (Sadaqah Jariyah) even after a person passes away.',
    arabicQuote: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
    citations: [
      {
        book: 'Sahih Muslim',
        number: 'Hadith 2699 & 1631',
        narrator: 'Abu Hurayrah (may Allah be pleased with him)',
        grade: 'Sahih'
      }
    ]
  }
];

export function matchScenario(userInput: string): AgentScenario {
  const q = userInput.toLowerCase();
  if (q.includes('anger') || q.includes('mad') || q.includes('temper')) {
    return AGENT_SCENARIOS[1];
  }
  if (q.includes('know') || q.includes('learn') || q.includes('study') || q.includes('ilm')) {
    return AGENT_SCENARIOS[2];
  }
  return AGENT_SCENARIOS[0];
}
