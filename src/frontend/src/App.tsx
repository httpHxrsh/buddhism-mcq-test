import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Question {
  id: number;
  text: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

interface Section {
  title: string;
  questions: Question[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SECTIONS: Section[] = [
  {
    title: "Section 1: The Life & Journey of Siddhartha Gautama",
    questions: [
      {
        id: 1,
        text: "By what name was the founder of Buddhism known during his childhood before his renunciation?",
        options: ["Siddhartha", "Devadatta", "Ananda", "Rahul"],
        correctIndex: 0,
        explanation:
          "He was born as Prince Siddhartha in the royal Shakya family of Kapilvastu.",
      },
      {
        id: 2,
        text: "Gautama Buddha was born into which specific Kshatriya clan that ruled over Kapilvastu?",
        options: ["Shakya Clan", "Licchavi Clan", "Maurya Clan", "Malla Clan"],
        correctIndex: 0,
        explanation:
          'The Shakyas were a noble Kshatriya clan; Buddha is often called Shakyamuni meaning "sage of the Shakyas".',
      },
      {
        id: 3,
        text: "According to the Rummindei Pillar inscription of Ashoka, in which sacred grove in Nepal was Buddha born?",
        options: ["Lumbini", "Kapilvastu", "Bodh Gaya", "Sarnath"],
        correctIndex: 0,
        explanation:
          "The Rummindei Pillar (now in Nepal) bears Ashoka's inscription confirming Lumbini as the birthplace.",
      },
      {
        id: 4,
        text: "Who was the father of Siddhartha Gautama and the elected chief of the Shakya Ganarajya?",
        options: ["Shuddodhana", "Bimbisara", "Ajatashatru", "Prasenajit"],
        correctIndex: 0,
        explanation:
          "Shuddodhana was the elected chief (raja) of the Shakya republic centered at Kapilvastu.",
      },
      {
        id: 5,
        text: "Which Kosalan princess was the biological mother of Gautama Buddha, passing away seven days after his birth?",
        options: [
          "Queen Maya",
          "Mahapajapati Gotami",
          "Yashodhara",
          "Amrapali",
        ],
        correctIndex: 0,
        explanation:
          "Queen Maya, also known as Mahamaya, died seven days after giving birth to Siddhartha. Her sister Mahapajapati then raised him.",
      },
      {
        id: 6,
        text: "Who was the first woman to be ordained in the Sangha and the stepmother who raised Siddhartha?",
        options: ["Mahapajapati Gotami", "Queen Maya", "Yashodhara", "Sujata"],
        correctIndex: 0,
        explanation:
          "Mahapajapati Gotami was both the stepmother who raised Siddhartha and later the very first woman ordained as a Buddhist nun.",
      },
      {
        id: 7,
        text: "Name the princess who was married to Siddhartha at the age of sixteen and later became a follower of his teachings.",
        options: ["Yashodhara", "Amrapali", "Mahapajapati", "Sujata"],
        correctIndex: 0,
        explanation:
          "Yashodhara married Siddhartha at 16 and later joined the Sangha as a nun after his enlightenment.",
      },
      {
        id: 8,
        text: 'What was the name of the only son of Siddhartha, whose name literally translates to "a shackle" or "bond"?',
        options: ["Rahul", "Devadatta", "Ananda", "Angulimala"],
        correctIndex: 0,
        explanation:
          '"Rahul" (or Rahula) means a shackle or fetter — Siddhartha reportedly named his son this, seeing him as a bond keeping him from renunciation.',
      },
      {
        id: 9,
        text: "The event of Siddhartha leaving his palace in search of truth at age 29 is known by which technical term?",
        options: [
          "Mahabhinishkramana",
          "Dharmachakra Pravartana",
          "Mahaparinirvana",
          "Sambodhi",
        ],
        correctIndex: 0,
        explanation:
          'Mahabhinishkramana literally means "The Great Departure" — the night Siddhartha left the palace forever.',
      },
      {
        id: 10,
        text: "Identify the horse and the charioteer who accompanied Siddhartha during his departure from the palace at night.",
        options: [
          "Kanthaka and Channa",
          "Devadatta and Ananda",
          "Sariputta and Moggallana",
          "Udaka and Alara",
        ],
        correctIndex: 0,
        explanation:
          "Kanthaka was Siddhartha's horse and Channa was his charioteer who accompanied him on the Great Departure.",
      },
      {
        id: 11,
        text: "Who was the first teacher of Siddhartha at Rajgriha who taught him meditation and Sankhya philosophy?",
        options: [
          "Alara Kalama",
          "Uddaka Ramaputta",
          "Mahakassapa",
          "Nagasena",
        ],
        correctIndex: 0,
        explanation:
          "Alara Kalama was Siddhartha's first spiritual teacher at Rajgriha, teaching him Sankhya philosophy and deep meditation states.",
      },
      {
        id: 12,
        text: "Who was the second teacher Siddhartha studied under, specializing in higher levels of meditative absorption?",
        options: [
          "Uddaka Ramaputta",
          "Alara Kalama",
          "Mahakassapa",
          "Moggaliputta Tissa",
        ],
        correctIndex: 0,
        explanation:
          "Uddaka Ramaputta was Siddhartha's second teacher, under whom he mastered the highest meditative absorption — but he found it insufficient for liberation.",
      },
      {
        id: 13,
        text: "At which place did Siddhartha attain Sambodhi (Enlightenment) at age 35 after 49 days of meditation?",
        options: ["Bodh Gaya", "Sarnath", "Vaishali", "Lumbini"],
        correctIndex: 0,
        explanation:
          "Bodh Gaya was anciently called Uruvela. It is where Siddhartha attained full enlightenment under the Pipal tree beside the Niranjana River.",
      },
      {
        id: 14,
        text: "On the banks of which specific river did Siddhartha attain Enlightenment under a Pipal tree?",
        options: [
          "Niranjana River",
          "Ganges River",
          "Yamuna River",
          "Saraswati River",
        ],
        correctIndex: 0,
        explanation:
          "The Niranjana River is also known as the Falgu River. The Bodhi tree under which Buddha meditated stood on its banks at Uruvela (modern Bodh Gaya).",
      },
      {
        id: 15,
        text: "The first sermon delivered by Buddha to five monks at Sarnath is referred to in Buddhist scriptures as what?",
        options: [
          "Dharmachakra Pravartana",
          "Mahabhinishkramana",
          "Mahaparinirvana",
          "Sambodhi",
        ],
        correctIndex: 0,
        explanation:
          'Dharmachakra Pravartana means "Turning the Wheel of Law" — the first sermon Buddha delivered to five monks at the Deer Park in Sarnath.',
      },
      {
        id: 16,
        text: "At which location did Gautama Buddha deliver the maximum number of his sermons and spend 24 rainy seasons?",
        options: ["Shravasti", "Sarnath", "Vaishali", "Rajgriha"],
        correctIndex: 0,
        explanation:
          "Shravasti was the capital of Kosala Kingdom. Buddha spent 24 varsas (rainy seasons) there, more than anywhere else.",
      },
      {
        id: 17,
        text: "Which famous courtesan of Vaishali became a disciple of Buddha and donated a mango grove to the Sangha?",
        options: ["Amrapali", "Yashodhara", "Mahapajapati", "Sujata"],
        correctIndex: 0,
        explanation:
          "Amrapali was the celebrated courtesan of Vaishali who became a devoted follower and donated her famous mango grove (Ambapali's grove) to the Sangha.",
      },
      {
        id: 18,
        text: "The event of Buddha's death and final liberation at age 80 is technically referred to as what?",
        options: [
          "Mahaparinirvana",
          "Mahabhinishkramana",
          "Sambodhi",
          "Dharmachakra Pravartana",
        ],
        correctIndex: 0,
        explanation:
          'Mahaparinirvana means the "Great Final Nirvana" — Buddha\'s death at Kushinagar at the age of 80, entering the state of complete liberation.',
      },
      {
        id: 19,
        text: "In which Mahajanapada's capital city, Kushinagar, did Gautama Buddha attain Mahaparinirvana?",
        options: [
          "Malla Mahajanapada",
          "Kosala Mahajanapada",
          "Magadha Mahajanapada",
          "Vajji Mahajanapada",
        ],
        correctIndex: 0,
        explanation:
          "Kushinagar (modern Kushinara) was the capital of the Malla republic — one of the 16 Mahajanapadas. Buddha died there around 483 BCE.",
      },
      {
        id: 20,
        text: "Who was the royal physician of King Bimbisara who was a contemporary and personal doctor to Gautama Buddha?",
        options: ["Jivaka", "Charaka", "Sushruta", "Dhanvantari"],
        correctIndex: 0,
        explanation:
          "Jivaka was the celebrated royal physician of King Bimbisara and is credited in Buddhist texts with treating Buddha and the Sangha.",
      },
    ],
  },
  {
    title: "Section 2: Core Philosophy & Doctrines",
    questions: [
      {
        id: 21,
        text: "In Buddhism, what is the collective term for the four fundamental truths regarding suffering and its end?",
        options: [
          "The Four Noble Truths",
          "The Eightfold Path",
          "The Three Jewels",
          "The Five Precepts",
        ],
        correctIndex: 0,
        explanation:
          "The Four Noble Truths are called Arya Satyas in Sanskrit. They form the foundation of Buddhist teaching: Dukkha, Samudaya, Nirodha, and Magga.",
      },
      {
        id: 22,
        text: "The Fourth Noble Truth (Magga) suggests the practice of which specific path to attain Nirvana?",
        options: [
          "The Eightfold Path",
          "The Middle Path",
          "The Ten Precepts",
          "The Three Jewels",
        ],
        correctIndex: 0,
        explanation:
          "The Eightfold Path is also called Ashtangika Marga — eight right practices: Right View, Right Intention, Right Speech, Right Action, Right Livelihood, Right Effort, Right Mindfulness, Right Concentration.",
      },
      {
        id: 23,
        text: "Which Buddhist concept emphasizes a life of moderation, avoiding the extremes of luxury and self-mortification?",
        options: ["The Middle Path", "The Eightfold Path", "Anatta", "Anicca"],
        correctIndex: 0,
        explanation:
          "The Middle Path (Madhyama Pratipada) was Buddha's revolutionary insight — rejecting both extreme asceticism (self-torture) and extreme indulgence.",
      },
      {
        id: 24,
        text: "Identify the three pillars of Buddhism, collectively known as the Three Jewels or Triratna.",
        options: [
          "Buddha, Dhamma, and Sangha",
          "Buddha, Karma, and Nirvana",
          "Dharma, Karma, and Moksha",
          "Buddha, Vedas, and Sangha",
        ],
        correctIndex: 0,
        explanation:
          "The Triratna (Three Jewels) are the Buddha, the Dhamma (teachings), and the Sangha (monastic community). Buddhists take refuge in all three.",
      },
      {
        id: 25,
        text: "What does the Buddhist doctrine of Pratityasamutpada explain regarding the nature of existence?",
        options: [
          "The Theory of Dependent Origination",
          "The Doctrine of No-Soul",
          "The Concept of Impermanence",
          "The Idea of Eternal Soul",
        ],
        correctIndex: 0,
        explanation:
          "Pratityasamutpada (Dependent Origination) states that all phenomena arise in dependence upon conditions — nothing exists independently or permanently.",
      },
      {
        id: 26,
        text: "Which Buddhist term describes the characteristic of Impermanence — the idea that all conditioned things are transient?",
        options: ["Anicca", "Anatta", "Dukkha", "Nirvana"],
        correctIndex: 0,
        explanation:
          "Anicca (also Anitya in Sanskrit) is the Buddhist concept of impermanence — the observation that all conditioned phenomena are in constant flux and nothing lasts forever.",
      },
      {
        id: 27,
        text: "What is the Buddhist concept of Anatta, which distinguishes its philosophy from Hinduism's belief in Atman?",
        options: [
          "The Doctrine of No-Soul or Non-Self",
          "The Theory of Eternal Soul",
          "The Concept of Karma",
          "The Idea of Liberation",
        ],
        correctIndex: 0,
        explanation:
          "Anatta (No-Self) is Buddhism's direct rejection of the Hindu concept of Atman (eternal soul). Buddha taught there is no permanent, unchanging self.",
      },
      {
        id: 28,
        text: "In Buddhist philosophy, what is the term used for Suffering or Unsatisfactoriness, which is the first Noble Truth?",
        options: ["Dukkha", "Anicca", "Anatta", "Nirvana"],
        correctIndex: 0,
        explanation:
          "Dukkha is the first of the Four Noble Truths — that life inherently involves suffering, dissatisfaction, and imperfection.",
      },
      {
        id: 29,
        text: "Which language did Buddha use to communicate his teachings to the common people, rejecting the use of Sanskrit?",
        options: ["Pali", "Sanskrit", "Prakrit", "Ardhamagadhi"],
        correctIndex: 0,
        explanation:
          "Buddha chose Pali (or Magadhi Prakrit) — the language of common people — deliberately rejecting Sanskrit, which was the language of the elite Brahmin class.",
      },
      {
        id: 30,
        text: "Did Gautama Buddha recognize the authority of the Vedas or the efficacy of Vedic sacrifices and rituals?",
        options: [
          "No",
          "Yes, partially",
          "Yes, fully",
          "He remained neutral on the subject",
        ],
        correctIndex: 0,
        explanation:
          "Buddha explicitly rejected the authority of the Vedas and condemned Vedic animal sacrifices. This made Buddhism a heterodox (nastika) tradition.",
      },
    ],
  },
  {
    title: "Section 3: Five Major Events & Their Symbols",
    questions: [
      {
        id: 31,
        text: "Which animal and flower are used as symbols to represent the birth of Siddhartha Gautama?",
        options: [
          "Lotus and Bull",
          "Elephant and Lotus",
          "Horse and Wheel",
          "Deer and Pipal Tree",
        ],
        correctIndex: 0,
        explanation:
          "The Lotus symbolizes purity of birth and the Bull represents strength and vitality in Buddhist iconography for Siddhartha's birth.",
      },
      {
        id: 32,
        text: "Which animal symbol is traditionally associated with the event of Buddha's Great Renunciation?",
        options: ["Horse", "Elephant", "Bull", "Deer"],
        correctIndex: 0,
        explanation:
          "The Horse symbolizes the Great Renunciation (Mahabhinishkramana) — representing Kanthaka, the white horse that carried Siddhartha out of the palace.",
      },
      {
        id: 33,
        text: "What is the primary symbol used in Buddhist art to represent the Enlightenment of Buddha at Bodh Gaya?",
        options: ["Bodhi Tree", "Dharma Wheel", "Stupa", "Lotus"],
        correctIndex: 0,
        explanation:
          "The Bodhi Tree (Pipal tree or Ficus religiosa) is the primary symbol of Buddha's Enlightenment, under which he meditated for 49 days at Bodh Gaya.",
      },
      {
        id: 34,
        text: "Which symbol represents the First Sermon of Buddha, signifying the start of the propagation of the Dhamma?",
        options: ["Wheel", "Stupa", "Lotus", "Footprint"],
        correctIndex: 0,
        explanation:
          'The Dharma Chakra (Wheel of Law) represents the First Sermon at Sarnath — "turning the wheel of Dhamma" — and is the most recognized symbol of Buddhism.',
      },
      {
        id: 35,
        text: "Which architectural structure is used as a symbol to represent the Mahaparinirvana of the Buddha?",
        options: ["Stupa", "Chaitya", "Vihara", "Torana"],
        correctIndex: 0,
        explanation:
          "The Stupa (hemispherical mound) symbolizes Mahaparinirvana — Buddha's death and entry into final Nirvana. The first stupas were built to house his relics.",
      },
    ],
  },
  {
    title: "Section 4: The Four Buddhist Councils",
    questions: [
      {
        id: 36,
        text: "Under whose royal patronage was the First Buddhist Council organized at the Sattapani Cave in Rajgriha?",
        options: [
          "King Ajatashatru",
          "King Kalasoka",
          "King Ashoka",
          "King Kanishka",
        ],
        correctIndex: 0,
        explanation:
          "King Ajatashatru of the Haryanka Dynasty patronized the First Buddhist Council, held immediately after Buddha's death around 483 BCE at the Sattapani Cave.",
      },
      {
        id: 37,
        text: "Who was the prominent monk who presided over the First Buddhist Council immediately after Buddha's death?",
        options: ["Mahakassapa", "Ananda", "Upali", "Vasumitra"],
        correctIndex: 0,
        explanation:
          "Mahakassapa (Mahakashyapa) presided over the First Council. He was one of Buddha's chief disciples, known for his ascetic practices.",
      },
      {
        id: 38,
        text: "Which two major Buddhist texts were compiled and finalized during the First Buddhist Council?",
        options: [
          "Sutta Pitaka and Vinaya Pitaka",
          "Vinaya Pitaka and Abhidhamma Pitaka",
          "Tripitaka and Milinda Panha",
          "Jataka Tales and Dhammapada",
        ],
        correctIndex: 0,
        explanation:
          "At the First Council, Ananda recited the Sutta Pitaka and Upali recited the Vinaya Pitaka. The Abhidhamma was compiled at the Third Council.",
      },
      {
        id: 39,
        text: "In which city was the Second Buddhist Council held approximately 100 years after the death of Buddha?",
        options: ["Vaishali", "Rajgriha", "Pataliputra", "Kashmir"],
        correctIndex: 0,
        explanation:
          "The Second Buddhist Council was held at Vaishali around 383 BCE, about 100 years after Buddha's death. It addressed disputes about monastic rules.",
      },
      {
        id: 40,
        text: "Who was the Shishunaga dynasty king who patronized the Second Buddhist Council?",
        options: [
          "King Kalasoka",
          "King Ajatashatru",
          "King Ashoka",
          "King Bimbisara",
        ],
        correctIndex: 0,
        explanation:
          "King Kalasoka (also called Kakavarnin) of the Shishunaga Dynasty patronized the Second Council at Vaishali.",
      },
      {
        id: 41,
        text: "Who presided over the Second Buddhist Council, where the first internal split in the Sangha occurred?",
        options: [
          "Sabbakami",
          "Mahakassapa",
          "Moggaliputta Tissa",
          "Vasumitra",
        ],
        correctIndex: 0,
        explanation:
          "Sabbakami (or Revata) presided over the Second Council. The Council ended with the first major schism — division into Sthaviravadins (strict rules) and Mahasanghikas (liberal).",
      },
      {
        id: 42,
        text: "During which Buddhist Council did the monks split into the Sthaviravadins and Mahasanghikas?",
        options: [
          "Second Buddhist Council",
          "First Buddhist Council",
          "Third Buddhist Council",
          "Fourth Buddhist Council",
        ],
        correctIndex: 0,
        explanation:
          "The Second Council at Vaishali (c. 383 BCE) saw the first great schism: the orthodox Sthaviravadins vs. the more liberal Mahasanghikas — the root of the Hinayana-Mahayana split.",
      },
      {
        id: 43,
        text: "Who was the Mauryan Emperor who convened the Third Buddhist Council at Pataliputra to purify the Sangha?",
        options: [
          "Ashoka the Great",
          "Chandragupta Maurya",
          "Bindusara",
          "Harshavardhana",
        ],
        correctIndex: 0,
        explanation:
          "Ashoka the Great convened the Third Council at Pataliputra around 250 BCE to remove corrupt monks and purify the Sangha. He was the greatest royal patron of Buddhism.",
      },
      {
        id: 44,
        text: "Which scholar-monk presided over the Third Buddhist Council and authored the Kathavatthu?",
        options: [
          "Moggaliputta Tissa",
          "Mahakassapa",
          "Vasumitra",
          "Ashvaghosha",
        ],
        correctIndex: 0,
        explanation:
          "Moggaliputta Tissa presided over the Third Council and authored the Kathavatthu, a key text refuting 252 heretical views about Buddhist doctrine.",
      },
      {
        id: 45,
        text: "The Abhidhamma Pitaka, dealing with Buddhist philosophy, was compiled during which specific council?",
        options: [
          "Third Buddhist Council",
          "First Buddhist Council",
          "Second Buddhist Council",
          "Fourth Buddhist Council",
        ],
        correctIndex: 0,
        explanation:
          "The Abhidhamma Pitaka (systematic philosophical analysis of the Buddha's teachings) was compiled and added to the Tripitaka canon at the Third Council under Ashoka's patronage.",
      },
      {
        id: 46,
        text: "Under which Kushan ruler was the Fourth Buddhist Council held at Kundalvana in Kashmir?",
        options: [
          "King Kanishka",
          "King Ashoka",
          "King Bimbisara",
          "King Harshavardhana",
        ],
        correctIndex: 0,
        explanation:
          "King Kanishka I of the Kushan Empire patronized the Fourth Buddhist Council at Kundalvana (Srinagar) around 100 CE. Under him, Mahayana Buddhism flourished.",
      },
      {
        id: 47,
        text: "Who was the President and who was the Deputy of the Fourth Buddhist Council?",
        options: [
          "Vasumitra and Ashvaghosha",
          "Mahakassapa and Ananda",
          "Sabbakami and Upali",
          "Moggaliputta Tissa and Nagasena",
        ],
        correctIndex: 0,
        explanation:
          "Vasumitra was the President and Ashvaghosha (the celebrated poet-philosopher) was the Vice-President of the Fourth Buddhist Council under Kanishka.",
      },
      {
        id: 48,
        text: "In which council was Buddhism formally divided into the Hinayana and Mahayana sects?",
        options: [
          "Fourth Buddhist Council",
          "Second Buddhist Council",
          "Third Buddhist Council",
          "First Buddhist Council",
        ],
        correctIndex: 0,
        explanation:
          "The Fourth Buddhist Council under Kanishka resulted in the formal split of Buddhism into Hinayana (Lesser Vehicle) and Mahayana (Greater Vehicle) — the two major schools still existing today.",
      },
    ],
  },
  {
    title: "Section 5: Sects & Bodhisattvas",
    questions: [
      {
        id: 49,
        text: "Which sect of Buddhism, known as the Theravada, strictly follows the original Pali teachings and does not worship idols?",
        options: ["Hinayana", "Mahayana", "Vajrayana", "Zen Buddhism"],
        correctIndex: 0,
        explanation:
          "Hinayana (Theravada) is the older, more conservative sect that sticks to original Pali texts and monastic rules, emphasizing personal liberation without idol worship.",
      },
      {
        id: 50,
        text: "Which sect of Buddhism treats Buddha as a deity, uses Sanskrit, and practices idol worship?",
        options: ["Mahayana", "Hinayana", "Theravada", "Vajrayana"],
        correctIndex: 0,
        explanation:
          "Mahayana (Greater Vehicle) elevated Buddha to divine status, adopted Sanskrit texts, and introduced idol worship — making Buddhism more accessible to the masses.",
      },
      {
        id: 51,
        text: "What is the name of the Future Buddha who is prophesied to appear when the Dhamma is forgotten?",
        options: ["Maitreya", "Avalokiteshvara", "Vajrapani", "Manjushri"],
        correctIndex: 0,
        explanation:
          "Maitreya is the Bodhisattva who will become the next Buddha in the future when the current Dhamma is forgotten from the world.",
      },
      {
        id: 52,
        text: "Which Bodhisattva is known as the Lotus Bearer and represents the infinite compassion of all Buddhas?",
        options: ["Avalokiteshvara", "Vajrapani", "Manjushri", "Maitreya"],
        correctIndex: 0,
        explanation:
          'Avalokiteshvara (also called Padmapani meaning "Lotus Bearer") is the Bodhisattva of Compassion — one of the most widely venerated figures in Mahayana Buddhism.',
      },
      {
        id: 53,
        text: "Which Bodhisattva is depicted holding a thunderbolt and represents the power of all Buddhas?",
        options: ["Vajrapani", "Avalokiteshvara", "Manjushri", "Maitreya"],
        correctIndex: 0,
        explanation:
          'Vajrapani (meaning "holder of the thunderbolt/vajra") represents the power and strength of all Buddhas. He is one of the earliest Bodhisattvas in Buddhist art.',
      },
      {
        id: 54,
        text: "Which tantric form of Buddhism, known as the Vehicle of the Thunderbolt, became dominant in Bengal and Bihar under the Palas?",
        options: ["Vajrayana", "Mahayana", "Hinayana", "Zen Buddhism"],
        correctIndex: 0,
        explanation:
          "Vajrayana (Diamond/Thunderbolt Vehicle) was the tantric form of Buddhism that flourished under Pala rulers in Bengal and Bihar. It incorporated mantras, mandalas, and mudras.",
      },
      {
        id: 55,
        text: "Who is the figure known as Padmasambhava, often called the Second Buddha, who spread Buddhism to Tibet?",
        options: ["Guru Rinpoche", "Nagarjuna", "Ashvaghosha", "Vasubandhu"],
        correctIndex: 0,
        explanation:
          "Padmasambhava, revered as Guru Rinpoche, was the 8th-century Indian master who brought Vajrayana Buddhism to Tibet and founded the Nyingma school.",
      },
    ],
  },
  {
    title: "Section 6: Buddhist Literature",
    questions: [
      {
        id: 56,
        text: "What is the collective name for the three primary Pali texts that form the canon of Buddhist scripture?",
        options: ["Tripitaka", "Vedas", "Upanishads", "Jataka Tales"],
        correctIndex: 0,
        explanation:
          "The Tripitaka (Three Baskets) is the complete Pali canon of Theravada Buddhism — comprising the Vinaya Pitaka, Sutta Pitaka, and Abhidhamma Pitaka.",
      },
      {
        id: 57,
        text: "Which specific Pitaka contains the code of conduct and disciplinary rules for monks and nuns of the Sangha?",
        options: [
          "Vinaya Pitaka",
          "Sutta Pitaka",
          "Abhidhamma Pitaka",
          "Khuddaka Nikaya",
        ],
        correctIndex: 0,
        explanation:
          "The Vinaya Pitaka is the basket of discipline — it contains the monastic rules (Patimokkha) governing every aspect of a monk's or nun's daily life.",
      },
      {
        id: 58,
        text: "Which is the largest Pitaka, containing the actual sermons and teachings delivered by the Buddha himself?",
        options: [
          "Sutta Pitaka",
          "Vinaya Pitaka",
          "Abhidhamma Pitaka",
          "Milinda Panha",
        ],
        correctIndex: 0,
        explanation:
          "The Sutta Pitaka is the largest of the three baskets — it contains the direct discourses of the Buddha organized into five Nikayas (collections).",
      },
      {
        id: 59,
        text: "Which Pitaka provides a systematic philosophical and psychological analysis of the Buddha's teachings?",
        options: [
          "Abhidhamma Pitaka",
          "Vinaya Pitaka",
          "Sutta Pitaka",
          "Kathavatthu",
        ],
        correctIndex: 0,
        explanation:
          "The Abhidhamma Pitaka is the most philosophical basket — it provides a rigorous analysis of mind, matter, and the path to liberation in systematic form.",
      },
      {
        id: 60,
        text: "The Jataka Tales, describing the 547 previous lives of the Buddha, are part of which specific Nikaya?",
        options: [
          "Khuddaka Nikaya",
          "Digha Nikaya",
          "Majjhima Nikaya",
          "Samyutta Nikaya",
        ],
        correctIndex: 0,
        explanation:
          "The Jataka Tales are part of the Khuddaka Nikaya (Minor Collection) within the Sutta Pitaka. They describe the 547 previous lives of the Bodhisattva (future Buddha).",
      },
      {
        id: 61,
        text: "Which text contains a historical dialogue between the Indo-Greek King Menander and the Buddhist monk Nagasena?",
        options: ["Milinda Panha", "Buddhacharita", "Dhammapada", "Mahavamsa"],
        correctIndex: 0,
        explanation:
          "Milinda Panha (Questions of Milinda/Menander) records the philosophical dialogues between the Greek King Milinda (Menander) and the monk Nagasena — a key text in Buddhist philosophy.",
      },
      {
        id: 62,
        text: "Which Sanskrit epic, authored by Ashvaghosha, is considered the first full-length biography of Gautama Buddha?",
        options: ["Buddhacharita", "Milinda Panha", "Dhammapada", "Mahavamsa"],
        correctIndex: 0,
        explanation:
          "Buddhacharita (Acts of the Buddha) was authored by Ashvaghosha in the 1st–2nd century CE — it is the first complete biography of Buddha written in classical Sanskrit.",
      },
      {
        id: 63,
        text: "Which Buddhist text is widely regarded as the Ethics of Buddhism or the Gita of Buddhism?",
        options: ["Dhammapada", "Tripitaka", "Buddhacharita", "Milinda Panha"],
        correctIndex: 0,
        explanation:
          'The Dhammapada (Path of Dharma) is a collection of 423 verses spoken by the Buddha — it is considered the most beloved and widely read Buddhist scripture, often called the "Gita of Buddhism."',
      },
      {
        id: 64,
        text: "The historical chronicles Dipavamsa and Mahavamsa, which track the history of Buddhism, belong to which island nation?",
        options: ["Sri Lanka", "India", "Myanmar", "Thailand"],
        correctIndex: 0,
        explanation:
          "Both Dipavamsa (Island Chronicle) and Mahavamsa (Great Chronicle) are Pali historical texts from Sri Lanka — they record the history of Buddhism from its founding through its spread to the island.",
      },
      {
        id: 65,
        text: "Which disciple is credited with reciting the Sutta Pitaka from memory at the First Buddhist Council?",
        options: ["Ananda", "Upali", "Mahakassapa", "Sariputta"],
        correctIndex: 0,
        explanation:
          "Ananda, Buddha's devoted personal attendant, had memorized all of Buddha's discourses. He recited the entire Sutta Pitaka at the First Council, beginning each recitation with \"Thus I have heard.\"",
      },
      {
        id: 66,
        text: "Which disciple is credited with reciting the Vinaya Pitaka at the First Buddhist Council?",
        options: ["Upali", "Ananda", "Mahakassapa", "Moggallana"],
        correctIndex: 0,
        explanation:
          "Upali was the foremost expert in monastic discipline. He recited the entire Vinaya Pitaka (rules for monks) from memory at the First Council at Rajgriha.",
      },
    ],
  },
  {
    title: "Section 7: Architecture & Sacred Sites",
    questions: [
      {
        id: 67,
        text: "In Buddhist architecture, what term is used for a hall of worship or shrine containing a small stupa?",
        options: ["Chaitya", "Vihara", "Stupa", "Torana"],
        correctIndex: 0,
        explanation:
          "A Chaitya is a Buddhist hall of worship containing an apse at one end housing a small stupa. The famous Ajanta and Ellora caves contain magnificent chaitya halls.",
      },
      {
        id: 68,
        text: "What term is used for the residential quarters or monasteries built for the monks to live and study?",
        options: ["Vihara", "Chaitya", "Stupa", "Harmika"],
        correctIndex: 0,
        explanation:
          "A Vihara is a Buddhist monastery — the residential complex where monks live, study, and meditate. The word Vihara gave its name to the state of Bihar.",
      },
      {
        id: 69,
        text: "A Stupa is a hemispherical structure designed to house what specific items?",
        options: [
          "Sacred relics of the Buddha or his disciples",
          "Buddhist scriptures and manuscripts",
          "Idols of the Buddha",
          "Meditation halls for monks",
        ],
        correctIndex: 0,
        explanation:
          "A Stupa is a mound-like structure built to enshrine the sacred relics (bone fragments, ash) of the Buddha or prominent Buddhist monks. The first eight stupas were built after Buddha's death.",
      },
      {
        id: 70,
        text: "What is the name of the square railing on top of a Stupa that symbolizes the abode of the gods?",
        options: ["Harmika", "Torana", "Chhatravali", "Medhi"],
        correctIndex: 0,
        explanation:
          "The Harmika is the small square platform atop the dome of a stupa. It symbolizes the abode of the gods (Heaven) and supports the Chhatravali (ceremonial umbrella spire).",
      },
      {
        id: 71,
        text: "Which Gupta ruler founded the famous Nalanda Mahavihara, which became a world-renowned center of Buddhist learning?",
        options: [
          "Kumaragupta I",
          "Chandragupta II",
          "Samudragupta",
          "Skandagupta",
        ],
        correctIndex: 0,
        explanation:
          "Nalanda Mahavihara was founded by Kumaragupta I in the 5th century CE. It became the world's greatest university, attracting students like Hiuen Tsang from China.",
      },
      {
        id: 72,
        text: "Which Pala ruler founded the Vikramshila University to promote the study of Vajrayana Buddhism?",
        options: ["Dharmapala", "Gopala", "Devapala", "Mahipala"],
        correctIndex: 0,
        explanation:
          "Dharmapala, the second ruler of the Pala Dynasty (c. 770–810 CE), founded Vikramshila University in Bihar as a major center for Vajrayana Buddhist studies.",
      },
      {
        id: 73,
        text: "Where is the Great Stupa located, which was originally commissioned by Ashoka and is a UNESCO World Heritage site?",
        options: ["Sanchi", "Sarnath", "Bodh Gaya", "Amaravati"],
        correctIndex: 0,
        explanation:
          "The Great Stupa at Sanchi in Madhya Pradesh was originally commissioned by Emperor Ashoka in the 3rd century BCE. It is one of the oldest stone structures in India and a UNESCO World Heritage Site.",
      },
      {
        id: 74,
        text: "The Dhamek Stupa, marking the spot where Buddha gave his first sermon, is located in which city?",
        options: ["Sarnath", "Bodh Gaya", "Kushinagar", "Vaishali"],
        correctIndex: 0,
        explanation:
          "The Dhamek Stupa at Sarnath (near Varanasi) marks the exact spot in the Deer Park (Isipatana/Rishipattana) where Buddha delivered his first sermon to the five monks.",
      },
      {
        id: 75,
        text: "Which Buddhist site in Andhra Pradesh is famous for its white marble-carved stupa and unique school of art?",
        options: ["Amaravati", "Nagarjunakonda", "Sanchi", "Bharhut"],
        correctIndex: 0,
        explanation:
          "Amaravati (on the banks of the Krishna River) had one of the greatest Buddhist stupas of ancient India, known for its distinctive white marble carvings — the Amaravati School of Art.",
      },
      {
        id: 76,
        text: "Identify the largest Buddhist monastery in India, located in Arunachal Pradesh.",
        options: [
          "Tawang Monastery",
          "Rumtek Monastery",
          "Hemis Monastery",
          "Tabo Monastery",
        ],
        correctIndex: 0,
        explanation:
          "Tawang Monastery in Arunachal Pradesh is the largest Buddhist monastery in India and the second largest in the world (after Drepung in Tibet). It belongs to the Gelug school of Tibetan Buddhism.",
      },
      {
        id: 77,
        text: "The Lion Capital of Sarnath, which is the national emblem of India, was built by which emperor?",
        options: [
          "Ashoka",
          "Chandragupta Maurya",
          "Harshavardhana",
          "Kanishka",
        ],
        correctIndex: 0,
        explanation:
          'The Lion Capital of Ashoka at Sarnath (c. 250 BCE) shows four lions on an Abacus with a Dharma Chakra. Adopted as India\'s National Emblem in 1950, with "Satyameva Jayate" below it.',
      },
    ],
  },
  {
    title: "Section 8: Women & Important Disciples",
    questions: [
      {
        id: 78,
        text: "Who was the first woman to be admitted into the Buddhist Sangha after persistent requests?",
        options: ["Mahapajapati Gotami", "Yashodhara", "Amrapali", "Sujata"],
        correctIndex: 0,
        explanation:
          "Mahapajapati Gotami (Buddha's stepmother/aunt) became the first Buddhist nun after persistently requesting admission three times. Buddha initially refused but allowed it after Ananda's persuasion.",
      },
      {
        id: 79,
        text: "Which favourite disciple of Buddha was instrumental in persuading him to allow women to join the monastic order?",
        options: ["Ananda", "Sariputta", "Mahakassapa", "Moggallana"],
        correctIndex: 0,
        explanation:
          "Ananda was Buddha's devoted personal attendant and his most beloved disciple. He argued passionately for women's right to join the Sangha, and Buddha eventually agreed.",
      },
      {
        id: 80,
        text: "At which specific location did Buddha officially allow the entry of women into the Buddhist Sangha?",
        options: ["Vaishali", "Sarnath", "Bodh Gaya", "Shravasti"],
        correctIndex: 0,
        explanation:
          "Buddha formally admitted women into the Sangha at Vaishali, the capital of the Vajji confederacy — an important decision that changed the course of Buddhist monasticism.",
      },
      {
        id: 81,
        text: "Who were the two chief male disciples of Buddha, known for their wisdom and psychic powers?",
        options: [
          "Sariputta and Moggallana",
          "Ananda and Upali",
          "Mahakassapa and Ananda",
          "Devadatta and Rahul",
        ],
        correctIndex: 0,
        explanation:
          'Sariputta was foremost in wisdom and Moggallana was foremost in psychic powers — they were Buddha\'s two chief disciples, often called his "right and left hand."',
      },
      {
        id: 82,
        text: "Which famous disciple was a dreaded dacoit who transformed into a monk after meeting the Buddha?",
        options: ["Angulimala", "Devadatta", "Alavaka", "Nanda"],
        correctIndex: 0,
        explanation:
          "Angulimala was a notorious serial killer who wore a garland of fingers (anguli = finger, mala = garland). After meeting Buddha, he underwent a complete transformation and became a monk.",
      },
      {
        id: 83,
        text: "Who was the first-ever female lay disciple of the Buddha?",
        options: ["Sujata", "Mahapajapati", "Yashodhara", "Amrapali"],
        correctIndex: 0,
        explanation:
          "Sujata was the young woman who offered milk-rice (kheer) to the fasting Siddhartha before his enlightenment, becoming the first female lay disciple. Her offering gave him the strength for his final meditation.",
      },
    ],
  },
  {
    title: "Section 9: Royal Patrons & Dynasties",
    questions: [
      {
        id: 84,
        text: "Which king of Magadha was a contemporary of Buddha and donated the Veluvana bamboo grove to the Sangha?",
        options: ["Bimbisara", "Ajatashatru", "Ashoka", "Prasenajit"],
        correctIndex: 0,
        explanation:
          "King Bimbisara of the Haryanka Dynasty was one of Buddha's earliest and most devoted royal patrons. He donated the Veluvana (Bamboo Grove) near Rajgriha — the first monastery gifted to the Sangha.",
      },
      {
        id: 85,
        text: "Which king of the Kosala Mahajanapada was a prominent contemporary and follower of the Buddha?",
        options: ["Prasenajit", "Bimbisara", "Ajatashatru", "Ashoka"],
        correctIndex: 0,
        explanation:
          "King Prasenajit (Pasenadi) of Kosala was a devoted contemporary of Buddha. He married into the Shakya clan and was a regular discussant with Buddha in many important suttas.",
      },
      {
        id: 86,
        text: "Which Mauryan Emperor is credited with spreading Buddhism beyond India's borders to Sri Lanka and Central Asia?",
        options: [
          "Ashoka",
          "Chandragupta Maurya",
          "Bindusara",
          "Harshavardhana",
        ],
        correctIndex: 0,
        explanation:
          "Emperor Ashoka, after the Kalinga War (261 BCE), embraced Buddhism and became its greatest missionary patron — sending emissaries including his son Mahendra and daughter Sanghamitra to Sri Lanka and Central Asia.",
      },
      {
        id: 87,
        text: "Which ruler of the Vardhana dynasty organized the Kanauj Assembly and Prayag Quinquennial assembly for Buddhism?",
        options: [
          "Harshavardhana",
          "Chandragupta II",
          "Samudragupta",
          "Ashoka",
        ],
        correctIndex: 0,
        explanation:
          "Harshavardhana organized the Kanauj Assembly (643 CE) and the famous Prayag Assembly held every five years — both were major Buddhist events attended by Chinese pilgrim Hiuen Tsang.",
      },
      {
        id: 88,
        text: "Which dynasty's rulers were the last major patrons of Buddhism in ancient India before its decline?",
        options: [
          "The Pala Dynasty",
          "The Gupta Dynasty",
          "The Maurya Dynasty",
          "The Kushan Dynasty",
        ],
        correctIndex: 0,
        explanation:
          "The Pala Dynasty of Bengal and Bihar (8th–12th century CE) were the last great Buddhist royal patrons in India, founding Vikramshila and Odantapuri universities before Buddhist decline under the Ghurids.",
      },
    ],
  },
  {
    title: "Section 10: Miscellaneous & Rare SSC Targets",
    questions: [
      {
        id: 89,
        text: "What is the botanical name of the Pipal tree under which Buddha attained enlightenment?",
        options: [
          "Ficus religiosa",
          "Ficus benghalensis",
          "Ficus carica",
          "Azadirachta indica",
        ],
        correctIndex: 0,
        explanation:
          "The Pipal (or Peepal) tree under which Buddha attained enlightenment is scientifically named Ficus religiosa — the same species as the original Bodhi Tree at Bodh Gaya.",
      },
      {
        id: 90,
        text: "Who authored the famous book The Light of Asia, based on the life of Gautama Buddha?",
        options: [
          "Edwin Arnold",
          "Rhys Davids",
          "Hermann Oldenberg",
          "Max Muller",
        ],
        correctIndex: 0,
        explanation:
          'Sir Edwin Arnold wrote "The Light of Asia" (1879) — an epic poem narrating the life and teachings of Gautama Buddha. It played a major role in introducing Buddhism to the Western world.',
      },
      {
        id: 91,
        text: "The term Bodh Gaya is a modern name; what was the ancient name of this location where Buddha meditated?",
        options: ["Uruvela", "Isipatana", "Rishipattana", "Kushinagar"],
        correctIndex: 0,
        explanation:
          "Uruvela was the ancient name of the forest near the Niranjana River where Siddhartha spent 6 years in ascetic practice and finally attained enlightenment. The modern town is called Bodh Gaya.",
      },
      {
        id: 92,
        text: "The city of Sarnath was known by which ancient name during the time of the Buddha?",
        options: ["Isipatana", "Uruvela", "Kapilvastu", "Kushinagar"],
        correctIndex: 0,
        explanation:
          'Sarnath was called Isipatana (also Rishipattana — "the place where the sages landed") during Buddha\'s time. It is where Buddha delivered the first sermon in the Deer Park (Migadaya).',
      },
      {
        id: 93,
        text: "Which Buddhist site is believed to be the place where Buddha descended from the Tushita Heaven after teaching his mother?",
        options: ["Sankissa", "Shravasti", "Vaishali", "Sarnath"],
        correctIndex: 0,
        explanation:
          "Sankissa (modern Sankisa in UP) is where tradition holds that Buddha descended from Tushita Heaven on a jewelled staircase after spending time teaching his deceased mother the Abhidhamma.",
      },
      {
        id: 94,
        text: "Which Mauryan inscription is the earliest evidence for the use of the word Buddha as a title?",
        options: [
          "The Bhabru Edict",
          "The Rummindei Pillar",
          "The Sarnath Pillar",
          "The Allahabad Pillar",
        ],
        correctIndex: 0,
        explanation:
          'The Bhabru Edict (also called the Bairat Edict) of Ashoka is the earliest inscription using "Buddha" as a formal title and shows Ashoka\'s personal reverence for the Three Jewels.',
      },
      {
        id: 95,
        text: "In Buddhist art, what does the Bhumisparsha Mudra of the Buddha symbolize?",
        options: [
          "Buddha calling the Earth to witness his victory over Mara",
          "Buddha meditating in deep concentration",
          "Buddha giving his first sermon",
          "Buddha bestowing blessings on his followers",
        ],
        correctIndex: 0,
        explanation:
          "The Bhumisparsha Mudra (Earth-touching gesture — right hand touching the ground) symbolizes the moment of Buddha's enlightenment when he called the Earth Goddess to witness his victory over Mara, the demon of temptation.",
      },
      {
        id: 96,
        text: "Which Chinese pilgrim visited India during the reign of Chandragupta II to collect Buddhist scriptures?",
        options: ["Fa-Hien", "Hiuen Tsang", "I-Tsing", "Wang Xuance"],
        correctIndex: 0,
        explanation:
          'Fa-Hien (Faxian) visited India during 399–414 CE, during the reign of Chandragupta II (Vikramaditya). He traveled to collect Buddhist manuscripts and wrote about his journey in "Record of Buddhist Kingdoms."',
      },
      {
        id: 97,
        text: "Which Chinese pilgrim visited India during the reign of Harshavardhana and stayed at Nalanda University?",
        options: ["Hiuen Tsang", "Fa-Hien", "I-Tsing", "Marco Polo"],
        correctIndex: 0,
        explanation:
          'Hiuen Tsang (Xuanzang) visited India during 629–645 CE under Harshavardhana\'s reign. He spent years at Nalanda University and his account "Si-Yu-Ki" is a crucial historical source.',
      },
      {
        id: 98,
        text: 'What was the name of the "Diamond Triangle" of Buddhist sites in Odisha?',
        options: [
          "Ratnagiri, Udayagiri, and Lalitgiri",
          "Ajanta, Ellora, and Sanchi",
          "Bodh Gaya, Sarnath, and Kushinagar",
          "Amaravati, Nagarjunakonda, and Bharhut",
        ],
        correctIndex: 0,
        explanation:
          'The three Buddhist sites of Ratnagiri, Udayagiri, and Lalitgiri in Odisha are collectively known as the "Diamond Triangle" — centers of Buddhist learning and sculpture from the 6th to 12th century CE.',
      },
      {
        id: 99,
        text: "Which Buddhist temple in Bihar is a UNESCO World Heritage site and marks the location of Buddha's enlightenment?",
        options: [
          "Mahabodhi Temple",
          "Dhamek Stupa",
          "Nalanda Mahavihara",
          "Vikramshila Temple",
        ],
        correctIndex: 0,
        explanation:
          "The Mahabodhi Temple at Bodh Gaya, Bihar was designated a UNESCO World Heritage Site in 2002. It marks the exact spot where Siddhartha attained enlightenment and contains the sacred Bodhi Tree.",
      },
      {
        id: 100,
        text: "Which term refers to the eight major holy places associated with the life of the Buddha?",
        options: [
          "Astamahasthana",
          "Chaturdhama",
          "Panchatirtha",
          "Sapta Puri",
        ],
        correctIndex: 0,
        explanation:
          "Astamahasthana (Eight Great Places) refers to the eight most sacred Buddhist pilgrimage sites: Lumbini (birth), Bodh Gaya (enlightenment), Sarnath (first sermon), Kushinagar (death), plus Shravasti, Rajgriha, Sankissa, and Vaishali.",
      },
      {
        id: 101,
        text: "Which specific event is celebrated as Buddha Purnima?",
        options: [
          "The Birth, Enlightenment, and Death of Buddha all occurring on the same full moon day",
          "Only the birth of Buddha",
          "Only the enlightenment of Buddha",
          "Only the death of Buddha",
        ],
        correctIndex: 0,
        explanation:
          "Buddha Purnima (Vesak) falls on the full moon of the Vaisakha month. Remarkably, the Birth, Enlightenment (Sambodhi), and Mahaparinirvana of Buddha all occurred on the same day — the full moon of Vaisakha.",
      },
      {
        id: 102,
        text: "What do the terms Upasaka and Upasika signify in Buddhism?",
        options: [
          "Lay followers who are not monks or nuns",
          "Ordained monks of the Sangha",
          "Abbots of Buddhist monasteries",
          "Buddhist pilgrims visiting holy sites",
        ],
        correctIndex: 0,
        explanation:
          "Upasaka (male) and Upasika (female) are Buddhist lay devotees — those who have taken refuge in the Three Jewels and follow the Five Precepts but have not taken monastic vows.",
      },
      {
        id: 103,
        text: "Which king was a great patron of the Mahayana sect and held the Fourth Buddhist Council?",
        options: ["Kanishka", "Ashoka", "Bimbisara", "Harshavardhana"],
        correctIndex: 0,
        explanation:
          "Kanishka I of the Kushan Empire (c. 127–150 CE) was the great Mahayana patron — he held the Fourth Council, patronized scholars like Ashvaghosha and Nagarjuna, and spread Buddhism to Central Asia and China.",
      },
      {
        id: 104,
        text: "In which century did Gautama Buddha live and preach?",
        options: [
          "6th Century BCE",
          "5th Century BCE",
          "4th Century BCE",
          "7th Century BCE",
        ],
        correctIndex: 0,
        explanation:
          "Gautama Buddha lived approximately 563–483 BCE (traditional dates) — placing his entire life and ministry in the 6th century BCE. He is a contemporary of Mahavira (founder of Jainism).",
      },
      {
        id: 105,
        text: "What was the immediate cause of Buddha's death according to tradition?",
        options: [
          "A meal offered by Cunda the blacksmith",
          "Old age and natural causes",
          "Illness from a long journey",
          "Poisoning by an enemy",
        ],
        correctIndex: 0,
        explanation:
          "According to tradition, Buddha's final meal was offered by Cunda the blacksmith (goldsmith in some accounts) — it contained either poisonous mushrooms or pork. Buddha ate it, fell gravely ill, and attained Mahaparinirvana at Kushinagar at age 80.",
      },
      {
        id: 106,
        text: "Which university was founded by King Gopala of the Pala Dynasty?",
        options: [
          "Odantapuri University",
          "Vikramshila University",
          "Nalanda University",
          "Taxila University",
        ],
        correctIndex: 0,
        explanation:
          "Odantapuri (Uddandapura) University in Bihar was founded by King Gopala — the first Pala ruler — in the 8th century CE. It was one of the five great Buddhist universities of ancient India.",
      },
      {
        id: 107,
        text: "What is the name of the scripture that contains the Ten Precepts for monks?",
        options: ["Dasa Sila", "Patimokkha", "Dhammapada", "Vinaya Pitaka"],
        correctIndex: 0,
        explanation:
          "Dasa Sila (Ten Precepts) is the code followed by novice monks (samaneras) and nuns in Theravada Buddhism — an extension of the Five Precepts with additional rules for monastic life.",
      },
      {
        id: 108,
        text: "Which Mauryan prince was responsible for taking a branch of the original Bodhi Tree to Sri Lanka?",
        options: [
          "Prince Mahendra",
          "Prince Tivara",
          "Prince Kunala",
          "Princess Sanghamitra",
        ],
        correctIndex: 0,
        explanation:
          "Prince Mahendra (Mahinda), son of Ashoka, is credited with taking Buddhism to Sri Lanka. His sister Princess Sanghamitra brought the sacred Bodhi Tree sapling (a branch of the original) to Sri Lanka.",
      },
      {
        id: 109,
        text: "Which Buddhist site in Himachal Pradesh is known as the Ajanta of the Himalayas?",
        options: [
          "Tabo Monastery",
          "Key Monastery",
          "Dhankar Monastery",
          "Spiti Monastery",
        ],
        correctIndex: 0,
        explanation:
          'Tabo Monastery in Spiti Valley, Himachal Pradesh, founded in 996 CE, is called the "Ajanta of the Himalayas" for its magnificent Buddhist murals and clay sculptures — among the finest surviving Buddhist art.',
      },
      {
        id: 110,
        text: "What is the name of the ceremonial gate of the Sanchi Stupa which is famous for its intricate carvings?",
        options: ["Torana", "Harmika", "Chhatravali", "Vedika"],
        correctIndex: 0,
        explanation:
          "The Toranas (ceremonial gateways) at the Sanchi Stupa are four intricately carved gates facing the four cardinal directions. They depict scenes from the Jataka Tales and Buddha's life in exquisite detail.",
      },
      {
        id: 111,
        text: "Which sect of Buddhism emphasizes the use of Mantra, Mudras, and Mandala for spiritual practice?",
        options: ["Vajrayana", "Mahayana", "Hinayana", "Zen Buddhism"],
        correctIndex: 0,
        explanation:
          "Vajrayana Buddhism is the tantric vehicle that uses mantras (sacred sounds), mudras (ritual gestures), and mandalas (sacred geometric diagrams) as tools for accelerated spiritual practice.",
      },
      {
        id: 112,
        text: "Who is the Bodhisattva of Wisdom, often depicted with a sword to cut through ignorance?",
        options: ["Manjushri", "Avalokiteshvara", "Vajrapani", "Maitreya"],
        correctIndex: 0,
        explanation:
          "Manjushri is the Bodhisattva of Wisdom — depicted holding a flaming sword in his right hand (to cut through ignorance/delusion) and the Prajnaparamita sutra in his left. He is especially venerated in Tibetan and Chinese Buddhism.",
      },
      {
        id: 113,
        text: "What does the Dharmachakra with its 24 spokes represent in the context of the National Flag of India?",
        options: [
          "The Wheel of Law and Progress",
          "The 24 hours of the day",
          "The Eightfold Path of Buddha",
          "The 24 Tirthankaras of Jainism",
        ],
        correctIndex: 0,
        explanation:
          "The Dharmachakra (Ashoka Chakra) in India's National Flag was adopted from Ashoka's Lion Capital at Sarnath. Its 24 spokes represent the 24 hours of the day (the nation is always in motion) and the Wheel of Dharma/Law.",
      },
      {
        id: 114,
        text: "Which Buddhist site is located in the Raisen district of Madhya Pradesh?",
        options: ["Sanchi", "Bharhut", "Ujjain", "Vidisha"],
        correctIndex: 0,
        explanation:
          "The Great Stupa complex at Sanchi is located in the Raisen district of Madhya Pradesh. It was built by Ashoka and expanded over centuries. The nearby Vidisha was Ashoka's provincial capital.",
      },
      {
        id: 115,
        text: "The Barabar Caves in Bihar, though used by various sects, were primarily donated to which group by Ashoka?",
        options: [
          "Ajivika sect",
          "Buddhist monks",
          "Jain monks",
          "Hindu ascetics",
        ],
        correctIndex: 0,
        explanation:
          'This is an SSC trap question. Ashoka donated the Barabar Caves to the Ajivika sect — a now-extinct Indian philosophical school — NOT to Buddhists. SSC often lists "Buddhist monks" as a tempting but wrong option.',
      },
      {
        id: 116,
        text: "Who was the ruler of Magadha during the Third Buddhist Council?",
        options: ["Ashoka", "Ajatashatru", "Kalasoka", "Chandragupta Maurya"],
        correctIndex: 0,
        explanation:
          "The Third Buddhist Council was held at Pataliputra around 250 BCE under the patronage of Emperor Ashoka — who was the ruler of Magadha (Mauryan Empire) at the time.",
      },
      {
        id: 117,
        text: "Which site is known for its world-famous rock-cut Buddhist caves and murals in Maharashtra?",
        options: [
          "Ajanta Caves",
          "Ellora Caves",
          "Elephanta Caves",
          "Karla Caves",
        ],
        correctIndex: 0,
        explanation:
          "The Ajanta Caves in Maharashtra (30 rock-cut caves, c. 2nd century BCE to 6th century CE) contain the finest surviving examples of ancient Indian Buddhist painting and sculpture. UNESCO World Heritage Site.",
      },
      {
        id: 118,
        text: "The Ellora Caves contain monuments related to which three religions?",
        options: [
          "Buddhism, Hinduism, and Jainism",
          "Buddhism, Islam, and Hinduism",
          "Hinduism, Jainism, and Sikhism",
          "Buddhism, Jainism, and Zoroastrianism",
        ],
        correctIndex: 0,
        explanation:
          "The Ellora Caves (Maharashtra) contain 100 caves spanning three religions: Buddhist caves (1–12), Hindu caves (13–29), and Jain caves (30–34) — a unique example of religious plurality in Indian art.",
      },
    ],
  },
];

const OPTION_LABELS = ["A", "B", "C", "D"] as const;
const TOTAL_QUESTIONS = 118;

// ─── QuestionCard Component ───────────────────────────────────────────────────

interface QuestionCardProps {
  question: Question;
  sectionIndex: number;
  onAnswer: (isCorrect: boolean) => void;
}

function QuestionCard({ question, sectionIndex, onAnswer }: QuestionCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const answered = selectedIndex !== null;

  function handleSelect(idx: number) {
    if (answered) return;
    setSelectedIndex(idx);
    onAnswer(idx === question.correctIndex);
  }

  const ocidBase = `q${question.id}`;

  return (
    <div
      className="question-card"
      data-ocid={`${ocidBase}.card`}
      style={{ counterReset: "none" }}
    >
      {/* Question header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <span className="question-number" data-ocid={`${ocidBase}.number`}>
          Q. {question.id}
        </span>
        <span className="text-xs font-body font-medium tracking-wider uppercase text-muted-foreground/60 hidden sm:block">
          {SECTIONS[sectionIndex].title.split(":")[0]}
        </span>
      </div>

      <div className="w-full h-px bg-border mb-4" />

      {/* Question text */}
      <p className="question-text mb-6" data-ocid={`${ocidBase}.question`}>
        {question.text}
      </p>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {question.options.map((opt, idx) => {
          const isCorrect = idx === question.correctIndex;
          const isSelected = selectedIndex === idx;
          const isWrong = isSelected && !isCorrect;
          const revealCorrect = answered && isCorrect;

          return (
            <button
              type="button"
              key={`${question.id}-opt-${idx}`}
              onClick={() => handleSelect(idx)}
              disabled={answered}
              data-ocid={`${ocidBase}.option.${idx + 1}`}
              className={cn(
                "option-button",
                revealCorrect && "correct",
                isWrong && "incorrect",
                !answered && "cursor-pointer",
                answered &&
                  !isCorrect &&
                  !isSelected &&
                  "opacity-50 cursor-not-allowed",
              )}
              aria-label={`Option ${OPTION_LABELS[idx]}: ${opt}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={cn(
                    "flex-shrink-0 w-7 h-7 flex items-center justify-center border text-xs font-body font-bold tracking-wider transition-smooth",
                    revealCorrect
                      ? "bg-green-600 border-green-600 text-white"
                      : isWrong
                        ? "bg-red-600 border-red-600 text-white"
                        : "border-border text-muted-foreground",
                  )}
                >
                  {OPTION_LABELS[idx]}
                </span>
                <span className="font-body text-sm sm:text-base leading-snug min-w-0 break-words text-left">
                  {opt}
                </span>
                {revealCorrect && (
                  <span className="ml-auto flex-shrink-0 text-green-600 font-bold text-lg">
                    ✓
                  </span>
                )}
                {isWrong && (
                  <span className="ml-auto flex-shrink-0 text-red-600 font-bold text-lg">
                    ✗
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation — shown only after correct answer */}
      {answered && selectedIndex === question.correctIndex && (
        <div
          className="mt-4 p-4 border-l-4 border-accent bg-accent/5"
          data-ocid={`${ocidBase}.explanation`}
        >
          <p className="text-sm font-body text-foreground leading-relaxed">
            <span className="font-semibold text-accent">Note: </span>
            {question.explanation}
          </p>
        </div>
      )}

      {/* Wrong answer — show what was correct */}
      {answered &&
        selectedIndex !== null &&
        selectedIndex !== question.correctIndex && (
          <div
            className="mt-4 p-4 border-l-4 border-destructive bg-destructive/5"
            data-ocid={`${ocidBase}.wrong_feedback`}
          >
            <p className="text-sm font-body text-foreground leading-relaxed">
              <span className="font-semibold text-destructive">
                Correct Answer:{" "}
              </span>
              {question.options[question.correctIndex]}
              {" — "}
              {question.explanation}
            </p>
          </div>
        )}
    </div>
  );
}

// ─── Section Divider ──────────────────────────────────────────────────────────

function SectionDivider({
  title,
  sectionNumber,
}: { title: string; sectionNumber: number }) {
  return (
    <div
      className="section-divider"
      data-ocid={`section_${sectionNumber}.divider`}
    >
      <div className="flex-1 h-px bg-border" />
      <div className="flex items-center gap-2 px-4 py-2 border border-border bg-muted/40">
        <span className="section-title">{title}</span>
      </div>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

// ─── Final Score Banner ───────────────────────────────────────────────────────

function FinalScoreBanner({ score }: { score: number }) {
  const pct = Math.round((score / TOTAL_QUESTIONS) * 100);
  let grade = "";
  let gradeColor = "";
  if (pct >= 90) {
    grade = "Excellent";
    gradeColor = "text-green-600";
  } else if (pct >= 75) {
    grade = "Good";
    gradeColor = "text-accent";
  } else if (pct >= 50) {
    grade = "Average";
    gradeColor = "text-yellow-600";
  } else {
    grade = "Needs Improvement";
    gradeColor = "text-destructive";
  }

  return (
    <div
      className="mt-12 mb-8 p-8 border-2 border-primary bg-primary/5 text-center"
      data-ocid="final_score.banner"
    >
      <p className="text-xs font-body font-semibold tracking-widest uppercase text-muted-foreground mb-3">
        Test Completed
      </p>
      <h2 className="font-display text-5xl font-bold text-foreground mb-2">
        {score}{" "}
        <span className="text-muted-foreground text-3xl">
          / {TOTAL_QUESTIONS}
        </span>
      </h2>
      <p className="text-2xl font-body font-semibold mb-1">{pct}%</p>
      <p className={cn("text-lg font-display font-bold mt-2", gradeColor)}>
        {grade}
      </p>
      <p className="text-sm font-body text-muted-foreground mt-4 max-w-sm mx-auto">
        {pct >= 75
          ? "Well done! Your command over Buddhist history is impressive."
          : "Review the sections where you made mistakes and attempt again."}
      </p>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  function handleAnswer(isCorrect: boolean) {
    if (isCorrect) setScore((s) => s + 1);
    setAnswered((a) => a + 1);
  }

  const allDone = answered === TOTAL_QUESTIONS;

  // Build a flat list with section boundary info for rendering
  type Row =
    | { type: "section"; title: string; sectionNumber: number }
    | { type: "question"; question: Question; sectionIndex: number };

  const rows: Row[] = [];
  for (const [sIdx, section] of SECTIONS.entries()) {
    rows.push({
      type: "section",
      title: section.title,
      sectionNumber: sIdx + 1,
    });
    for (const q of section.questions) {
      rows.push({ type: "question", question: q, sectionIndex: sIdx });
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Sticky Header ── */}
      <header
        ref={headerRef}
        className="score-tracker"
        data-ocid="header.score_tracker"
      >
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-display text-base sm:text-lg font-bold text-foreground leading-tight truncate">
              Buddhism MCQ Test
            </h1>
            <p className="text-xs font-body text-muted-foreground hidden sm:block">
              UPSC / SSC Style · 118 Questions · 10 Sections
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Progress */}
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                Progress
              </span>
              <span className="font-display text-sm font-semibold text-foreground">
                {answered} / {TOTAL_QUESTIONS}
              </span>
            </div>

            <div className="w-px h-8 bg-border hidden sm:block" />

            {/* Score */}
            <div className="flex flex-col items-end">
              <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                Score
              </span>
              <span
                className="font-display text-xl font-bold text-foreground"
                data-ocid="header.score_display"
              >
                {score}
                <span className="text-muted-foreground text-sm font-normal">
                  {" "}
                  / {TOTAL_QUESTIONS}
                </span>
              </span>
            </div>

            {/* Mini progress bar */}
            <div className="w-24 h-2 bg-muted border border-border overflow-hidden hidden sm:block">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${(answered / TOTAL_QUESTIONS) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="flex-1">
        <div className="exam-container">
          {/* Sub-header */}
          <div className="mb-8 pb-6 border-b border-border">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Buddhist History
            </h2>
            <p className="font-body text-muted-foreground text-sm sm:text-base">
              Complete all 118 questions across 10 sections. Select the best
              answer for each question. Your score updates in real-time.
            </p>
          </div>

          {/* Questions & Sections */}
          {rows.map((row) => {
            if (row.type === "section") {
              return (
                <SectionDivider
                  key={`section-${row.sectionNumber}`}
                  title={row.title}
                  sectionNumber={row.sectionNumber}
                />
              );
            }
            return (
              <QuestionCard
                key={`q-${row.question.id}`}
                question={row.question}
                sectionIndex={row.sectionIndex}
                onAnswer={handleAnswer}
              />
            );
          })}

          {/* Final score banner */}
          {allDone && <FinalScoreBanner score={score} />}

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-border text-center">
            <p className="text-xs font-body text-muted-foreground">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                className="underline underline-offset-2 hover:text-foreground transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                caffeine.ai
              </a>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
