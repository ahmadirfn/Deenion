export type Tier='COMMON'|'RARE'|'SUPER_RARE'|'ONE_IN_A_MILLION';
export type AcceptedAnswer={answer:string;aliases:string[];rarity:Tier;insight?:string};
export type Question={id:string;category:string;prompt:string;answers:AcceptedAnswer[]};
const a=(answer:string,rarity:Tier,...aliases:string[]):AcceptedAnswer=>({answer,rarity,aliases});
const entries=(rarity:Tier,items:[string,...string[]][])=>items.map(([answer,...aliases])=>a(answer,rarity,...aliases));

export const questions:Question[]=[
 {id:'q1',category:'Quran',prompt:'Name a surah (chapter) of the Quran.',answers:[
  ...entries('COMMON',[
   ['Al-Fatiha','Fatiha','Fatihah','Al Fatihah','The Opening'],['Al-Baqarah','Baqarah','Baqarah','Baqara','Al Baqara','The Cow'],['Aal Imran','Ali Imran','Al Imran','Family of Imran'],['An-Nisa','Nisa','An Nisaa','The Women'],['Al-Maidah','Al Maida','Maida','The Table Spread'],['Al-Anam','Al Anaam','Anam','The Cattle'],['Al-Araf','Al Araaf','Araf','The Heights'],['Al-Anfal','Anfal','The Spoils of War'],['At-Tawbah','At Taubah','Tawbah','Taubah','The Repentance'],['Yunus','Younus','Jonah'],['Hud','Hood'],['Yusuf','Yousuf','Joseph'],['Ar-Rad','Ar Raad','Rad','The Thunder'],['Ibrahim','Ebrahim','Abraham'],['Al-Hijr','Hijr','Al Hijr'],['An-Nahl','Nahl','The Bee'],['Al-Isra','Al Israa','Bani Israel','The Night Journey'],['Al-Kahf','Kahf','The Cave'],['Maryam','Mary','Mariam'],['Ta-Ha','Taha','Ta Ha'],['Al-Anbiya','Anbiya','The Prophets'],['Al-Hajj','Hajj','The Pilgrimage'],['Al-Muminun','Al Moominoon','Muminun','The Believers'],['An-Nur','An Nur','Nur','The Light'],['Al-Furqan','Furqan','The Criterion'],['Ash-Shuara','Shuara','The Poets'],['An-Naml','Naml','The Ant'],['Al-Qasas','Qasas','The Stories'],['Al-Ankabut','Ankabut','The Spider'],['Ar-Rum','Rum','The Romans'],['Luqman','Lukman'],['As-Sajdah','Sajdah','As Sajda','The Prostration'],['Al-Ahzab','Ahzab','The Confederates'],['Saba','Sheba'],['Fatir','Faatir','The Originator'],['Ya-Sin','Yasin','Yaseen','Ya Sin','Ya-Sin','Surah Yasin','Surah Yaseen'],['As-Saffat','Saffat','Those Ranged in Rows'],['Sad','Saad'],['Az-Zumar','Zumar','The Groups'],['Ghafir','Al Mumin','Al-Mumin','The Forgiver'],['Fussilat','Fussilat','Ha Mim Sajdah'],['Ash-Shura','Shura','The Consultation'],['Az-Zukhruf','Zukhruf','The Ornaments of Gold'],['Ad-Dukhan','Dukhan','The Smoke'],['Al-Jathiyah','Jathiyah','The Kneeling'],['Al-Ahqaf','Ahqaf','The Wind-Curved Sandhills'],['Muhammad','Surah Muhammad'],['Al-Fath','Fath','The Victory'],['Al-Hujurat','Hujurat','The Rooms'],['Qaf','Qaaf'],['Adh-Dhariyat','Az Zariyat','Dhariyat','The Winnowing Winds']
  ]),
  ...entries('RARE',[
   ['At-Tur','Tur','The Mount'],['An-Najm','Najm','The Star'],['Al-Qamar','Qamar','The Moon'],['Ar-Rahman','Rahman','Ar Rahmaan','The Most Merciful'],['Al-Waqiah','Al Waqia','Waqiah','The Inevitable'],['Al-Hadid','Hadid','The Iron'],['Al-Mujadilah','Mujadilah','The Pleading Woman'],['Al-Hashr','Hashr','The Exile'],['Al-Mumtahanah','Mumtahanah','The Examined One'],['As-Saff','Saff','The Ranks'],['Al-Jumuah','Jumuah','The Congregation'],['Al-Munafiqun','Munafiqun','The Hypocrites'],['At-Taghabun','Taghabun','The Mutual Loss and Gain'],['At-Talaq','Talaq','The Divorce'],['At-Tahrim','Tahrim','The Prohibition'],['Al-Mulk','Mulk','The Sovereignty'],['Al-Qalam','Qalam','The Pen'],['Al-Haqqah','Haqqah','The Reality'],['Al-Maarij','Maarij','The Ascending Stairways'],['Nuh','Nooh','Noah'],['Al-Jinn','Jinn','The Jinn'],['Al-Muzzammil','Muzzammil','The Enshrouded One'],['Al-Muddaththir','Muddaththir','The Cloaked One'],['Al-Qiyamah','Qiyamah','The Resurrection'],['Al-Insan','Insan','Ad-Dahr','The Human'],['Al-Mursalat','Mursalat','Those Sent Forth'],['An-Naba','Naba','The Great News'],['An-Naziat','Naziat','Those Who Drag Forth'],['Abasa','Abasa','He Frowned'],['At-Takwir','Takwir','The Overthrowing'],['Al-Infitar','Infitar','The Cleaving'],['Al-Mutaffifin','Mutaffifin','The Defrauding'],['Al-Inshiqaq','Inshiqaq','The Splitting Open'],['Al-Buruj','Buruj','The Mansions of the Stars'],['At-Tariq','Tariq','The Nightcomer'],['Al-Ala','Ala','The Most High'],['Al-Ghashiyah','Ghashiyah','The Overwhelming'],['Al-Fajr','Fajr','The Dawn'],['Al-Balad','Balad','The City'],['Ash-Shams','Shams','The Sun'],['Al-Layl','Layl','The Night'],['Ad-Duha','Duha','The Morning Brightness'],['Ash-Sharh','Al-Inshirah','Inshirah','The Relief'],['At-Tin','Tin','The Fig'],['Al-Alaq','Alaq','The Clinging Clot'],['Al-Qadr','Qadr','The Decree'],['Al-Bayyinah','Bayyinah','The Clear Proof'],['Az-Zalzalah','Zalzalah','The Earthquake'],['Al-Adiyat','Adiyat','The Charging Horses'],['Al-Qariah','Qariah','The Calamity'],['At-Takathur','Takathur','Rivalry in Worldly Increase'],['Al-Asr','Asr','The Time'],['Al-Humazah','Humazah','The Slanderer'],['Al-Fil','Fil','The Elephant'],['Quraysh','Quraish','Quraisy'],['Al-Maun','Al Maun','Maaun','The Small Kindnesses'],['Al-Kawthar','Al Kauthar','Kawthar','Kausar','The Abundance'],['Al-Kafirun','Kafirun','The Disbelievers'],['An-Nasr','Nasr','The Divine Support'],['Al-Masad','Al-Lahab','Lahab','The Palm Fibre'],['Al-Ikhlas','Ikhlas','The Sincerity'],['Al-Falaq','Falaq','The Daybreak'],['An-Nas','Nas','Mankind']
  ])
 ]},
 {id:'q2',category:'Islamic History',prompt:'Name a prophet mentioned in the Quran.',answers:[
  ...entries('COMMON',[
   ['Adam','Aadam'],['Nuh','Nooh','Noah'],['Ibrahim','Ebrahim','Abraham'],['Musa','Mousa','Moses'],['Isa','Eesa','Jesus'],['Yusuf','Yousuf','Joseph'],['Muhammad','Mohammed','Mohammad','Muhammed'],['Ismail','Ismaeel','Ishmael'],['Ishaq','Ishaaq','Isaac'],['Yaqub','Yaqoob','Jacob']
  ]),
  ...entries('RARE',[
   ['Harun','Haroon','Aaron'],['Yunus','Younus','Jonah'],['Dawud','Dawood','David'],['Sulayman','Sulaiman','Solomon'],['Zakariya','Zakaria','Zachariah','Zechariah'],['Yahya','Yahia','John'],['Hud','Hood'],['Salih','Saleh','Saalih'],['Lut','Loot','Lot'],['Ayyub','Ayub','Job']
  ]),
  ...entries('SUPER_RARE',[
   ['Idris','Idrees'],['Shuayb','Shuaib','Shoayb'],['Ilyas','Ilias','Elijah','Elias'],['Al-Yasa','Alyasa','Al Yasa','Elisha'],['Dhul-Kifl','Dhul Kifl','Zul Kifl','Zulkifl']
  ])
 ]},
 {id:'q3',category:'Ramadan',prompt:'Name something Muslims do during Ramadan.',answers:[
  ...entries('COMMON',[
   ['Fast','Fasting','Sawm','Saum','Siyam','Puasa'],['Have iftar','Iftar','Break the fast','Buka puasa','Berbuka puasa'],['Eat suhoor','Suhoor','Sahur','Suhur','Makan sahur'],['Pray','Salah','Salat','Solat'],['Make dua','Dua','Doa'],['Give charity','Sadaqah','Sadaqa','Sedekah','Donate'],['Read the Quran','Recite Quran','Quran recitation','Baca Quran'],['Pray taraweeh','Taraweeh','Tarawih','Terawih','Terawih prayer','Solat terawih','Solat tarawih']
  ]),
  ...entries('RARE',[
   ['Give zakat','Zakat','Zakah','Pay zakat'],['Feed people breaking their fast','Feed fasting people','Provide iftar','Sponsor iftar'],['Pray tahajjud','Tahajjud','Qiyam al-layl','Qiyamulail','Night prayer'],['Seek Laylat al-Qadr','Look for Laylatul Qadr','Search for the Night of Decree'],['Make extra dhikr','Dhikr','Zikir','Remember Allah'],['Repent and seek forgiveness','Tawbah','Istighfar','Ask Allah for forgiveness'],['Spend more time in prayer','Extra prayers','Increase worship'],['Share meals with family','Have iftar with family'],['Be generous','Generosity'],['Practice patience','Sabr','Be patient']
  ]),
  ...entries('SUPER_RARE',[
   ['Observe itikaf','Itikaf','Iktikaf','Seclude oneself for worship'],['Complete a Quran recitation','Khatam Quran','Finish the Quran','Khatam al Quran'],['Pray in congregation','Congregational prayer','Solat berjemaah'],['Attend a Quran study circle','Quran class','Learn Quran'],['Give food to neighbours','Share food with neighbours'],['Prepare suhoor for others','Make sahur for family'],['Break someone elses fast','Give iftar to someone','Serve iftar'],['Read Quran translation','Study Quran meaning','Read tafsir']
  ]),
  ...entries('ONE_IN_A_MILLION',[
   ['Pray during the last ten nights','Worship in the last ten nights'],['Give charity privately','Secret charity'],['Reconnect with relatives','Maintain family ties','Silaturahim'],['Avoid backbiting','Guard ones speech'],['Make a Ramadan intention','Renew intention','Niyyah for Ramadan'],['Help prepare a community iftar','Volunteer at iftar'],['Memorize Quran verses','Memorise Quran'],['Share a beneficial reminder','Teach someone about Islam']
  ])
 ]},
 {id:'q4',category:'Akhlak',prompt:'Name a quality of excellent character (akhlak).',answers:[
  ...entries('COMMON',[
   ['Honesty','Truthfulness','Being honest','Sidq','Siddiq'],['Kindness','Compassion','Being kind'],['Patience','Sabr','Sabr'],['Gratitude','Thankfulness','Shukr'],['Generosity','Being generous','Karam'],['Respect','Show respect'],['Forgiveness','Forgiving','Afw'],['Gentleness','Being gentle','Rifq'],['Trustworthiness','Amanah','Being trustworthy'],['Humility','Tawadu','Tawadhu','Being humble']
  ]),
  ...entries('RARE',[
   ['Justice','Fairness','Adl'],['Mercy','Compassionate mercy','Rahmah'],['Sincerity','Ikhlas','Being sincere'],['Modesty','Haya','Hayaa'],['Keeping promises','Promise keeping','Wafa'],['Self-control','Control anger','Restraint'],['Courage','Bravery','Shajaah'],['Empathy','Understanding others feelings'],['Perseverance','Steadfastness','Istiqamah'],['Contentment','Qanaah','Qanaah'],['Loyalty','Faithfulness'],['Cooperation','Working together'],['Politeness','Good manners','Adab']
  ]),
  ...entries('SUPER_RARE',[
   ['Forbearance','Hilm','Calmness'],['Keeping trusts','Fulfilling trusts'],['Speaking kindly','Good speech','Kind words'],['Being fair to everyone','Treating people fairly'],['Welcoming guests','Hospitality','Ikram al-dayf'],['Being considerate','Thoughtfulness'],['Admitting mistakes','Taking responsibility'],['Avoiding arrogance','No arrogance','Tawadhu'],['Being charitable','Giving freely'],['Being reliable','Dependability']
  ]),
  ...entries('ONE_IN_A_MILLION',[
   ['Reconciling between people','Making peace between people','Islah'],['Responding to harm with patience','Restraint when angry'],['Giving sincere advice kindly','Nasihah'],['Honouring parents','Birr al-walidayn'],['Maintaining family ties','Silat ar-rahim','Silaturahim'],['Being merciful to animals','Kindness to animals'],['Forgiving when able to retaliate','Pardoning others']
  ])
 ]},
 {id:'q5',category:'Muslim Lifestyle',prompt:'Name something Muslims may do before salah (prayer).',answers:[
  ...entries('COMMON',[
   ['Perform wudu','Wudu','Wudhu','Ablution','Take ablution'],['Check the prayer time','Check salah time','Look at prayer timetable'],['Face the qibla','Face qiblah','Turn towards qibla','Face Mecca'],['Find a clean place','Choose a clean place to pray'],['Wear clean clothes','Put on clean clothing'],['Cover appropriately','Cover awrah','Dress modestly'],['Make the intention','Niyyah','Intend to pray'],['Use a prayer mat','Prayer rug','Lay out a prayer mat']
  ]),
  ...entries('RARE',[
   ['Answer the adhan','Respond to the call to prayer','Reply to azan'],['Make dua after the adhan','Dua between adhan and iqamah'],['Go to the mosque','Walk to the masjid','Head to the mosque'],['Silence the phone','Turn off phone','Put phone on silent'],['Remove impurities','Clean najasah','Ensure clothes are pure'],['Perform ghusl if needed','Take ghusl','Ritual bath if required'],['Use a miswak','Use siwak','Clean teeth'],['Wait for the iqamah','Wait for jamaah','Wait for congregation'],['Join the prayer row','Stand in the saff','Straighten the rows']
  ]),
  ...entries('SUPER_RARE',[
   ['Pray the sunnah before Fajr','Pray two sunnah rakahs before Fajr'],['Pray the sunnah before Dhuhr','Pray sunnah before Zuhr'],['Arrive early for congregation','Come early to the masjid'],['Review the prayer steps','Remember what to recite'],['Prepare suitable clothing','Wear prayer clothes'],['Remove shoes before entering prayer area','Take off shoes'],['Finish using the restroom','Use the bathroom before prayer'],['Ensure water is available for wudu','Prepare water for ablution']
  ])
 ]},
 {id:'q6',category:'Islamic History',prompt:'Name a companion of Prophet Muhammad (peace be upon him).',answers:[
  ...entries('COMMON',[
   ['Abu Bakr','Abu Bakr as-Siddiq','Abu Bakr Siddiq'],['Umar ibn al-Khattab','Umar','Omar','Umar ibn Khattab'],['Uthman ibn Affan','Uthman','Usman','Othman','Osman'],['Ali ibn Abi Talib','Ali','Alee'],['Khadijah bint Khuwaylid','Khadijah','Khadija'],['Aisha bint Abi Bakr','Aisha','Aishah','Ayesha'],['Bilal ibn Rabah','Bilal','Bilal Habashi'],['Hamza ibn Abdul-Muttalib','Hamza','Hamzah']
  ]),
  ...entries('RARE',[
   ['Abdur Rahman ibn Awf','Abd al-Rahman ibn Awf','Abdul Rahman bin Auf'],['Talha ibn Ubaydullah','Talha','Talhah'],['Zubayr ibn al-Awwam','Zubayr','Zubair'],['Saad ibn Abi Waqqas','Saad ibn Abi Waqqas','Sad ibn Abi Waqqas'],['Said ibn Zayd','Sa\'id ibn Zayd','Saeed ibn Zaid'],['Abu Ubaydah ibn al-Jarrah','Abu Ubaidah','Abu Ubayda'],['Salman al-Farisi','Salman','Salman the Persian'],['Abu Hurairah','Abu Huraira','Abu Hurayrah'],['Anas ibn Malik','Anas bin Malik'],['Abdullah ibn Masud','Abdullah ibn Mas\'ud','Ibn Masud'],['Abdullah ibn Abbas','Ibn Abbas','Abdullah bin Abbas'],['Zayd ibn Harithah','Zaid ibn Harithah','Zayd bin Harithah'],['Jaafar ibn Abi Talib','Jafar','Ja\'far ibn Abi Talib'],['Khalid ibn al-Walid','Khalid','Khalid bin Walid'],['Amr ibn al-As','Amr ibn al-Aas','Amr bin al-As']
  ]),
  ...entries('SUPER_RARE',[
   ['Musab ibn Umayr','Musab','Mus\'ab ibn Umair'],['Ammar ibn Yasir','Ammar','Ammar bin Yasir'],['Sumayyah bint Khayyat','Sumayyah','Sumaya'],['Asma bint Abu Bakr','Asma','Asma bint Abi Bakr'],['Hafsa bint Umar','Hafsa','Hafsah'],['Umm Salama','Ummu Salamah','Hind bint Abi Umayya'],['Fatimah bint Muhammad','Fatima','Fatimah'],['Nusaybah bint Kab','Nusaybah','Nusaiba','Nasibah'],['Umm Ayman','Barakah','Baraka'],['Muadh ibn Jabal','Muadh','Mu\'adh bin Jabal'],['Abu Dharr al-Ghifari','Abu Dharr','Abu Zar'],['Saad ibn Muadh','Saad bin Muadh','Sa\'d ibn Muadh'],['Ubayy ibn Kab','Ubayy bin Kab','Ubay ibn Kaab'],['Hudhayfah ibn al-Yaman','Hudhaifa','Huzaifah'],['Khabbab ibn al-Aratt','Khabbab','Khabab'],['Abbas ibn Abdul-Muttalib','Al-Abbas','Abbas']
  ]),
  ...entries('ONE_IN_A_MILLION',[
   ['Zaynab bint Jahsh','Zainab bint Jahsh'],['Umm Habibah','Ramlah bint Abi Sufyan'],['Juwayriyah bint al-Harith','Juwairiyah','Juwayriyah'],['Safiyyah bint Huyayy','Safiyyah','Safiya'],['Zayd ibn Thabit','Zaid ibn Thabit'],['Thabit ibn Qays','Thabit bin Qais'],['Abu Dujanah','Abu Dujana'],['Saad ibn Ubadah','Saad bin Ubadah'],['Usama ibn Zayd','Usamah','Osama ibn Zaid'],['Abu Ayyub al-Ansari','Abu Ayyub','Khalid ibn Zayd']
  ])
 ]},
 {id:'q7',category:'Quran',prompt:'Name an angel (or recognized kind of angel) in Islamic belief.',answers:[
  ...entries('COMMON',[
   ['Jibril','Jibreel','Jibril al-Amin','Gabriel'],['Mikael','Mikail','Mikaeel','Mika\'il','Michael'],['Israfil','Israfeel','Angel of the Trumpet'],['Malak al-Mawt','Angel of Death','Angel of death','Azrael','Izrail','Izra\'il']
  ]),
  ...entries('RARE',[
   ['Malik','Maalik','Keeper of Hell','Guardian of Hell'],['Harut','Haroot'],['Marut','Maroot'],['Munkar','Munkar the angel'],['Nakir','Nakeer']
  ]),
  ...entries('SUPER_RARE',[
   ['Kiraman Katibin','Kiram al-Katibin','Recording angels','Noble recording angels','Raqib and Atid'],['Hafaza','Guardian angels','Protecting angels','Hafazah'],['Hamalat al-Arsh','Bearers of the Throne','Throne-bearing angels'],['Zabaniyah','Zabaniyya','Angels of punishment'],['Muqarrabun','Al-Muqarrabun','Angels brought near'],['Angels of mercy','Malaikat rahmah'],['Angels who question in the grave','Questioning angels','Munkar and Nakir']
  ])
 ]},
 {id:'q8',category:'Ramadan',prompt:'Name an Islamic month or a special night or celebration connected with Ramadan.',answers:[
  ...entries('COMMON',[
   ['Muharram','Muharam','Muharram month'],['Ramadan','Ramadhan','Ramazan','Bulan Ramadan'],['Shawwal','Syawal','Shawal'],['Dhul Hijjah','Dhulhijjah','Dhu al-Hijjah','Zulhijjah','Zulhijah'],['Laylat al-Qadr','Laylatul Qadr','Laylatul Qadar','Lailatul Qadr','Night of Decree','Night of Power','Night of Destiny','The night Quran was revealed'],['Eid al-Fitr','Eid ul Fitr','Eid-ul-Fitr','Hari Raya Aidilfitri','Hari Raya Puasa']
  ]),
  ...entries('RARE',[
   ['Safar','Sofar'],['Rabi al-Awwal','Rabiulawal','Rabi ul Awwal','Rabiul Awal','Maulud month'],['Rajab','Rejab'],['Shaban','Shaaban','Syaaban','Shabaan'],['The last ten nights of Ramadan','Last ten nights','Final ten nights','Akhir 10 Ramadan'],['The odd nights of the last ten','Odd nights','Odd-numbered nights in Ramadan'],['The 27th night of Ramadan','27th night','Night of the 27th','27 Ramadan'],['Chand Raat','Chaand Raat','Night before Eid','Eid night']
  ]),
  ...entries('SUPER_RARE',[
   ['Rabi al-Thani','Rabi al-Akhir','Rabiulakhir','Rabiul Thani','Rabi ath-Thani'],['Jumada al-Ula','Jumada al-Awwal','Jumadal Ula','Jumada I'],['Dhul Qadah','Dhul Qa\'dah','Dhu al-Qadah','Zulqadah','Zulqaedah','Zulkaedah']
  ]),
  ...entries('ONE_IN_A_MILLION',[
   ['Jumada al-Akhirah','Jumada al-Thani','Jumadal Akhirah','Jumada II']
  ])
 ]},
 {id:'q9',category:'Akhlak',prompt:'Name a way to show kindness to a neighbour.',answers:[
  ...entries('COMMON',[
   ['Share food','Bring food','Give them food'],['Help them','Offer help','Lend a hand'],['Greet them warmly','Greet them','Say salam','Give salam'],['Check on them','Visit them','Ask how they are'],['Speak kindly','Use kind words','Talk kindly'],['Share a gift','Give them a present'],['Smile at them','Give a friendly smile'],['Respect their privacy','Do not intrude','Avoid spying']
  ]),
  ...entries('RARE',[
   ['Visit when they are sick','Visit them when ill'],['Help carry their groceries','Carry their shopping'],['Bring a meal when they need help','Take them food'],['Keep noise down','Avoid disturbing them','Be quiet'],['Welcome them to the community','Make them feel welcome'],['Offer practical help','Help with chores'],['Celebrate good news with them','Congratulate them'],['Comfort them in difficulty','Support them when sad'],['Forgive a small mistake','Be forgiving'],['Share useful knowledge','Offer helpful advice']
  ]),
  ...entries('SUPER_RARE',[
   ['Protect their home and belongings','Look after their property'],['Lend something they need','Loan them an item'],['Include them in a meal','Invite them for dinner'],['Care for an elderly neighbour','Help an older neighbour'],['Help with childcare when asked','Offer to babysit'],['Apologize if you disturb them','Say sorry for inconvenience'],['Pray for their wellbeing','Make dua for them'],['Respect their boundaries','Be considerate of their needs']
  ]),
  ...entries('ONE_IN_A_MILLION',[
   ['Check on a neighbour who lives alone','Visit a lonely neighbour'],['Help in an emergency','Support them in urgent need'],['Share during a difficult time','Help a neighbour facing hardship'],['Resolve a disagreement peacefully','Make peace with a neighbour'],['Give without expecting anything back','Help them selflessly']
  ])
 ]},
 {id:'q10',category:'Muslim Lifestyle',prompt:'Name one of the five pillars of Islam.',answers:[
  a('Shahada','COMMON','Shahadah','Shahadat','Declaration of faith','Testimony of faith','Kalima','Kalimah','Bearing witness that there is no god but Allah and Muhammad is His messenger'),
  a('Salah','COMMON','Salat','Solat','Prayer','Daily prayer','Five daily prayers'),
  a('Zakat','RARE','Zakah','Zakaat','Almsgiving','Giving zakat','Obligatory charity'),
  a('Sawm','RARE','Saum','Siyam','Fasting','Puasa','Fasting in Ramadan'),
  a('Hajj','SUPER_RARE','Pilgrimage','Pilgrimage to Mecca','Pilgrimage to Makkah','Hajj pilgrimage')
 ]}
];

export const points:Record<Tier,number>={COMMON:10,RARE:30,SUPER_RARE:60,ONE_IN_A_MILLION:100};

const answerInsights:Record<string,string>={
 'q1|Al-Fatiha':'Al-Fatiha means “The Opening.” Muslims recite it in every unit of their daily prayers, and it asks Allah for guidance.',
 'q1|Al-Baqarah':'Al-Baqarah is the Quran’s longest surah. It includes stories, guidance for daily life, and the famous Verse of the Throne.',
 'q1|Al-Hijr':'Al-Hijr is named after a rocky region and includes the story of Prophet Salih and his people. It also reminds readers that Allah protects the Quran.',
 'q1|Ar-Rahman':'Ar-Rahman means “The Most Merciful.” The surah repeats a question that invites people to notice Allah’s many blessings.',
 'q1|Ya-Sin':'Ya-Sin is a well-known surah that discusses signs of Allah’s power, resurrection, and the message of the prophets.',
 'q1|Al-Kawthar':'Al-Kawthar is the Quran’s shortest surah. It teaches gratitude and devotion to Allah.',
 'q1|Al-Asr':'Al-Asr is a very short surah with a big message: time matters, and faith, good deeds, truth, and patience help people succeed.',
 'q1|Al-Maun':'Al-Maun warns against showing off in worship while ignoring people in need. It connects faith with practical kindness.',
 'q1|At-Takathur':'At-Takathur reminds people not to let boasting about wealth or numbers distract them from remembering the hereafter.',
 'q2|Musa':'Musa (Moses) is the prophet mentioned most often by name in the Quran. His story teaches courage and trust in Allah.',
 'q2|Ibrahim':'Ibrahim (Abraham) is remembered for his strong trust in Allah. Muslims also recall him during the Hajj and Eid al-Adha.',
 'q2|Nuh':'Nuh (Noah) called his people to worship Allah and stayed patient for a very long time. His story appears in several Quranic surahs.',
 'q2|Yusuf':'The Quran calls the account of Yusuf (Joseph) “the best of stories.” It includes lessons about patience, forgiveness, and family.',
 'q2|Zakariya':'Zakariya was a prophet who prayed sincerely for a child in old age. The Quran tells how Allah answered his dua with Yahya.',
 'q2|Dhul-Kifl':'The Quran mentions Dhul-Kifl among the patient and righteous. His brief mention reminds us that steadfastness is valued even when details are limited.',
 'q2|Ilyas':'Ilyas (Elijah) is named among the prophets in the Quran. His message called people away from idol worship and back to Allah.',
 'q3|Fast':'Fasting from dawn to sunset is a central Ramadan practice. It helps Muslims practise self-control and remember people in need.',
 'q3|Eat suhoor':'Suhoor is the pre-dawn meal before a day of fasting. It helps a person prepare for the day ahead.',
 'q3|Give charity':'Charity helps people facing hardship. Ramadan is a time when many Muslims make extra effort to give and share.',
 'q3|Read the Quran':'Ramadan is closely connected with the Quran. Many Muslims set aside extra time to read or listen to it during the month.',
 'q3|Pray taraweeh':'Taraweeh is an extra night prayer commonly performed in Ramadan. Many communities pray it together after Isha.',
 'q3|Pray during the last ten nights':'The last ten nights of Ramadan are especially valued for worship. Muslims seek Laylat al-Qadr during this period.',
 'q3|Give charity privately':'Giving quietly can protect someone’s dignity and keep the focus on helping rather than receiving praise.',
 'q3|Reconnect with relatives':'Keeping family ties is encouraged in Islam. Ramadan can be a good time to reconnect and share care with relatives.',
 'q3|Avoid backbiting':'Guarding our words is part of good character. It helps make fasting about patience and kindness, not only staying hungry.',
 'q3|Make a Ramadan intention':'Niyyah means intention. It helps a person remember why they are fasting and worshipping.',
 'q3|Help prepare a community iftar':'Helping with iftar is a practical way to care for a community. Sharing a meal can make people feel welcome.',
 'q3|Memorize Quran verses':'Memorising verses can help a person remember and reflect on Quranic guidance throughout the day.',
 'q3|Share a beneficial reminder':'A kind, useful reminder can encourage others. Good advice is most helpful when shared with care and respect.',
 'q4|Honesty':'Honesty means telling the truth and being trustworthy. It helps people feel safe relying on one another.',
 'q4|Patience':'Sabr means patience and steadiness. It can help someone respond calmly when something is difficult.',
 'q4|Gratitude':'Shukr means gratitude. Noticing blessings can help people appreciate what they have and thank Allah.',
 'q4|Humility':'Humility means not acting as if you are better than others. It leaves room to learn and treat people with respect.',
 'q4|Forgiveness':'Forgiveness means letting go of a desire to get even. It can help repair relationships when it is safe and appropriate.',
 'q4|Keeping promises':'Keeping a promise shows people they can trust your words. It is a practical part of good character.',
 'q4|Gentleness':'Gentleness means using a kind and calm approach. Gentle words can make hard conversations easier.',
 'q4|Reconciling between people':'Helping people make peace can stop a disagreement from growing. It takes fairness, patience, and care.',
 'q4|Honouring parents':'Kindness and respect toward parents are strongly encouraged in the Quran. People can show it through helpful words and actions.',
 'q4|Maintaining family ties':'Keeping in touch with relatives strengthens family bonds. Small acts like checking in can make a difference.',
 'q4|Being merciful to animals':'Islamic teachings encourage mercy toward animals. Providing food and water is one simple way to show care.',
 'q4|Forgiving when able to retaliate':'Choosing forgiveness instead of revenge can take real strength. It can open a path to peace.',
 'q5|Perform wudu':'Wudu is the ritual washing Muslims perform before prayer. It is a way to prepare for salah with cleanliness.',
 'q5|Face the qibla':'The qibla is the direction of the Kaaba in Makkah. Muslims face it when performing salah.',
 'q5|Make the intention':'Niyyah means making an intention. It helps a person be mindful about the prayer they are about to perform.',
 'q5|Use a miswak':'A miswak is a natural teeth-cleaning stick used in many Muslim communities. It helps with oral cleanliness before prayer.',
 'q5|Cover appropriately':'Prayer clothing should meet the requirements of modesty. The details vary by a person’s circumstances and scholarly guidance.',
 'q5|Check the prayer time':'The daily prayers each have an appointed time. Checking the time helps a person pray within its proper window.',
 'q6|Abu Bakr':'Abu Bakr was a close companion of Prophet Muhammad and became the first caliph after the Prophet’s death.',
 'q6|Umar ibn al-Khattab':'Umar was a close companion and the second caliph. He is remembered for leadership and attention to justice.',
 'q6|Uthman ibn Affan':'Uthman was a companion and the third caliph. During his leadership, copies of the Quran were sent to major Muslim centres.',
 'q6|Ali ibn Abi Talib':'Ali was a close family member and companion of Prophet Muhammad. He later became the fourth caliph.',
 'q6|Khadijah bint Khuwaylid':'Khadijah was the first wife of Prophet Muhammad and the first person to believe in his message.',
 'q6|Aisha bint Abi Bakr':'Aisha was a wife of Prophet Muhammad and an important teacher who shared many reports about his life.',
 'q6|Bilal ibn Rabah':'Bilal was an early Muslim known for his steadfast faith. Muslim tradition remembers him as the first muezzin.',
 'q6|Hamza ibn Abdul-Muttalib':'Hamza was the Prophet’s uncle and a companion. He is remembered for courage and is known as the chief of martyrs in Islamic tradition.',
 'q6|Zaynab bint Jahsh':'Zaynab was one of the Mothers of the Believers. Reports also remember her for giving generously to people in need.',
 'q6|Umm Habibah':'Umm Habibah was a wife of Prophet Muhammad and the daughter of Abu Sufyan. Her story connects early Muslims with the migration to Abyssinia.',
 'q6|Juwayriyah bint al-Harith':'Juwayriyah was one of the Mothers of the Believers. Her marriage is remembered in reports connected with kindness to her people.',
 'q6|Safiyyah bint Huyayy':'Safiyyah was one of the Mothers of the Believers. Her life brought together different communities in early Muslim history.',
 'q6|Zayd ibn Thabit':'Zayd ibn Thabit was a companion known for recording Quranic revelation. He later helped gather the Quran into a collected manuscript.',
 'q6|Thabit ibn Qays':'Thabit ibn Qays was a companion known in historical reports for his eloquence. He used his speaking skills in service of the Muslim community.',
 'q6|Abu Dujanah':'Abu Dujanah was a companion remembered in accounts of the Battle of Uhud. His story is associated with courage and loyalty.',
 'q6|Saad ibn Ubadah':'Saad ibn Ubadah was a respected leader among the Ansar of Madinah. The Ansar welcomed and supported Muslims who migrated there.',
 'q6|Usama ibn Zayd':'Usama was a young companion trusted with leadership. His story is a reminder that age alone does not determine someone’s ability.',
 'q6|Abu Ayyub al-Ansari':'Abu Ayyub welcomed Prophet Muhammad to his home when he arrived in Madinah. His hospitality is still remembered.',
 'q7|Jibril':'Jibril is the angel who brought revelation to the prophets. Muslims learn about his role throughout the Quran.',
 'q7|Mikael':'Mikael is named in the Quran as an angel. Islamic tradition associates him with provision and rain.',
 'q7|Israfil':'Israfil is the name commonly given in Islamic tradition to the angel who will blow the trumpet at the Resurrection.',
 'q7|Malak al-Mawt':'The Quran refers to the Angel of Death, who is entrusted with taking souls. The Quran does not give this angel a personal name.',
 'q7|Malik':'Malik is named in the Quran as a guardian over Hell. The Quran mentions him in the conversation of its inhabitants.',
 'q7|Harut':'Harut is mentioned with Marut in the Quranic passage about Babylon. The passage warns readers about the trial described there.',
 'q7|Marut':'Marut is mentioned with Harut in the Quranic passage about Babylon. Their brief story is a reminder to approach knowledge responsibly.',
 'q7|Munkar':'Munkar is named in Islamic reports as one of the angels who question people in the grave. This belief is part of traditional teachings about the afterlife.',
 'q7|Nakir':'Nakir is named in Islamic reports as one of the angels who question people in the grave. This belief is part of traditional teachings about the afterlife.',
 'q7|Kiraman Katibin':'Kiraman Katibin means the noble recording angels. The Quran teaches that deeds are recorded.',
 'q7|Hafaza':'Hafaza refers to guardian angels in Islamic tradition. The word is connected with the idea of guarding or watching over.',
 'q7|Hamalat al-Arsh':'Hamalat al-Arsh means the bearers of the Throne. The Quran mentions angels who bear the Throne and glorify Allah.',
 'q7|Zabaniyah':'Zabaniyah is a Quranic term associated with the angels appointed over Hell. It appears in a warning about rejecting the truth.',
 'q8|Jumada al-Akhirah':'Jumada al-Akhirah is the sixth month of the Islamic lunar calendar. Learning the month names helps place dates in the Hijri year.',
 'q8|Laylat al-Qadr':'Laylat al-Qadr is described in the Quran as better than a thousand months. Muslims seek it during the last ten nights of Ramadan.',
 'q8|Eid al-Fitr':'Eid al-Fitr marks the end of Ramadan. Muslims gather for prayer and celebrate with family and community.',
 'q8|The last ten nights of Ramadan':'Many Muslims increase worship during the last ten nights. Laylat al-Qadr is sought during this special period.',
 'q8|The 27th night of Ramadan':'Some communities give special attention to the 27th night. The Quran does not specify which exact night is Laylat al-Qadr, so Muslims seek it across the last ten nights.',
 'q8|Chand Raat':'Chand Raat is a cultural name for the evening when the new moon is sighted before Eid. Families in some communities use it to prepare for the celebration.',
 'q9|Share food':'Sharing food is a simple way to care for neighbours. It can help someone feel welcome and remembered.',
 'q9|Help them':'Offering practical help shows care. Even a small task can make a neighbour’s day easier.',
 'q9|Greet them warmly':'A warm greeting helps build trust and friendship. Muslims often greet one another with salaam, a prayer for peace.',
 'q9|Check on them':'Checking in can help a neighbour feel supported, especially if they are ill or living alone.',
 'q9|Keep noise down':'Being mindful of noise respects a neighbour’s rest and privacy. Consideration is one way to avoid causing harm.',
 'q9|Share a gift':'A small gift can strengthen friendship. The kindness matters more than how much it costs.',
 'q9|Check on a neighbour who lives alone':'A friendly visit or message can reduce loneliness. It lets someone know their community cares.',
 'q9|Help in an emergency':'Quick help during an emergency can protect someone from harm. Getting a trusted adult or emergency services may be important too.',
 'q9|Share during a difficult time':'Supporting a neighbour through hardship puts compassion into action. Help can be practical, emotional, or simply being present.',
 'q9|Resolve a disagreement peacefully':'Listening calmly can help neighbours solve a disagreement without making it worse. If needed, a trusted adult can help.',
 'q9|Give without expecting anything back':'Helping without asking for a reward is a generous act. It keeps the focus on the other person’s needs.',
 'q10|Shahada':'The Shahada is the testimony of faith. It expresses the central belief in the oneness of Allah and Muhammad as His messenger.',
 'q10|Salah':'Salah is the pillar of daily prayer. Muslims pray five times each day at appointed times.',
 'q10|Zakat':'Zakat is obligatory giving for eligible Muslims who meet its conditions. It helps support people who are entitled to receive it.',
 'q10|Sawm':'Sawm is fasting, especially the Ramadan fast in this context. It is a pillar that teaches worship, patience, and self-control.',
 'q10|Hajj':'Hajj is the pilgrimage to Makkah required once in a lifetime for Muslims who are able to make the journey.'
};

const questionInsights:Record<string,string>={
 q1:'A surah is one of the Quran’s chapters. Muslims read and study surahs for guidance and reflection.',
 q2:'The Quran names this prophet among those who guided people. Their stories are remembered for lessons of faith and patience.',
 q3:'This is one way Muslims observe Ramadan, a month of fasting, worship, generosity, and care for others.',
 q4:'This quality helps people practise good character and treat others with care.',
 q5:'This is one way to prepare for salah, helping Muslims approach prayer with care and attention.',
 q6:'This companion was part of the early Muslim community. The companions helped pass on its history and teachings.',
 q7:'This answer is recognized in Islamic teachings about angels and their different roles.',
 q8:'This is part of the Islamic calendar or Ramadan observance. It helps people understand the rhythm of the Hijri year.',
 q9:'This action reflects the Islamic teaching to treat neighbours with care and consideration.',
 q10:'This is one of the Five Pillars, the central acts of worship in Islam.'
};
for(const question of questions)for(const answer of question.answers)answer.insight=answerInsights[`${question.id}|${answer.answer}`]||questionInsights[question.id];
