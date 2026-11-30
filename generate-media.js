const fs = require('fs');
const path = require('path');

const stationsData = {
  "Abuja FCT": [
    "Best Afro FM (87.7)", "NYSC Radio (88.3)", "Independent Radio (89.7)",
    "University of Abuja FM (89.9)", "Central FM (90.3)", "Max FM (90.9)",
    "Radio Maria Abuja (91.3)", "Clean Beat (91.5)", "Vision FM (92.1)",
    "Trust FM (92.7)", "Kapital FM (92.9)", "Aso Radio (93.5)",
    "Citizen FM (93.7)", "Jordan FM (93.9)", "Classic FM (94.3)",
    "Rhythm FM (94.7)", "Nigeria Info (95.1)", "Municipal Radio Abuja (95.3)",
    "Boss FM (95.5)", "Voice of the People FM (96.1)", "Soundcity Radio (96.3)",
    "Cool FM (96.9)", "EFCC Radio (97.3)", "Beat FM (97.9)",
    "Hot FM (98.3)", "Bright FM (98.7)", "Nigeria Police Radio (99.1)",
    "Real FM (99.3)", "Wazobia FM (99.5)", "Montage FM (99.7)",
    "Kiss FM (99.9)", "Raypower FM (100.5)", "Human Rights Radio (101.1)",
    "Kids FM (101.7)", "Eagles FM (102.3)", "Liberty Radio (103.3)",
    "Rahma Radio (104.1)", "Family Love (104.5)", "Democracy Radio (104.9)",
    "People's FM (105.5)", "WE FM (106.3)", "NCBN (106.7)",
    "National Traffic Radio (107.1)", "Armed Forces Radio (107.7)"
  ],
  "Abia State": [
    "BCA Radio (88.1)", "Buzz FM (89.7)", "Gregory FM (90.9)",
    "Sun FM Igbere (91.3)", "Sun FM Aba (91.9)", "Rhema FM (93.3)",
    "Enyimba FM (94.3)", "Flo FM (94.9)", "Spin FM (95.3)",
    "Rapid FM (96.5)", "Bourdex FM (97.9)", "Legend FM (98.3)",
    "Real FM (99.1)", "Love FM (99.9)", "Rose FM (101.9)",
    "Magic FM (102.9)", "Pace Setter FM (103.5)", "Vision Africa (104.1)",
    "Green FM (107.1)"
  ],
  "Adamawa State": [
    "Gotel Radio AM (917)", "ABC AM (1440)", "Pakka FM (88.7)",
    "NAS FM Yola (89.9)", "FM Gotel Yola (91.1)", "Pulaaku FM (92.3)",
    "Usaku FM (95.4)", "ABC FM Yola (95.7)", "HD Press FM (96.7)",
    "Amana FM (99.6)", "Fombina FM (101.5)", "NAS FM Mubi (105.5)",
    "ABC Hong (106.3)", "Federal Poly FM (108.0)"
  ],
  "Akwa Ibom State": [
    "The Mixx FM (88.7)", "Premium FM (89.9)", "AKBC (90.5)",
    "Memories FM (90.9)", "Passion FM (94.5)", "Comfort FM (95.1)",
    "Memories FM (96.5)", "UNIUYO FM (100.7)", "Planet FM (101.1)",
    "Redemption FM (101.5)", "TangSio FM (102.7)", "Atlantic FM (104.5)",
    "Heritage FM (104.9)", "Paradise FM (105.5)", "Inspiration FM (105.9)",
    "XL FM (106.9)", "Gospel Revolution FM (107.5)"
  ],
  "Anambra State": [
    "Anambra Broadcasting Service Awka (88.5)", "Brila FM Onitsha (88.9)",
    "Minaj FM Obosi (89.4)", "City Radio Onitsha (89.7)", "Lumen FM Uga (90.1)",
    "Anambra Broadcasting Service Onitsha (90.7)", "Blaze FM Oraifite (91.5)",
    "Authority FM Nnewi (91.9)", "Madonna Radio (93.3)", "Wazobia FM Onitsha (93.7)",
    "Unizik FM Awka (94.1)", "Radio Sapientia (95.3)", "Choice FM (97.1)",
    "Moment FM (97.8)", "Ogene FM (98.3)", "Odenigbo FM (99.1)",
    "Omega FM (101.7)", "Kpakpando FM (101.9)", "Purity FM Awka (102.5)",
    "Gist FM Ogidi (103.5)", "Udala Radio Onitsha (104.7)", "Uniojukwu FM (106.1)",
    "Alpha FM (106.5)", "Tansian Radio (107.1)"
  ],
  "Bauchi State": [
    "BRC1 AM (990)", "BRC2 FM (94.6)", "Raypower FM (95.7)",
    "Albarka Radio (97.5)", "Globe FM (98.5)", "ATAP FM (99.5)"
  ],
  "Bayelsa State": [
    "People FM (93.1)", "Rhythm FM (94.7)", "Royal FM (95.5)",
    "Glory FM (97.1)", "Ndu Radio (98.1)", "Raypower FM (102.5)",
    "Creek FM (106.5)"
  ],
  "Benue State": [
    "BSU FM (89.9)", "Brothers FM (90.5)", "Sounds Smith FM (90.9)",
    "Radio Maria Gboko (91.5)", "Choice FM (93.3)", "Radio Maria Makurdi (93.5)",
    "Radio Benue (95.0)", "Star FM (95.5)", "Joy FM (96.5)",
    "Ashiwaves FM (99.9)", "Sun Rays FM (103.1)", "Harvest FM (103.5)"
  ],
  "Borno State": [
    "Ndarason FM (88.5)", "Game FM (90.7)", "BRTV Borno Radio (94.5)",
    "BRTV Metropolitan FM (95.3)", "Al Ansar Radio (96.1)", "Kanem FM (97.7)",
    "Harmony Radio (98.5)", "Dandal Kura Radio (98.9)", "Freedom Radio (99.5)",
    "Peace FM (102.5)", "Lafiya Dole (108.0)"
  ],
  "Cross River State": [
    "CRBC Ikom (89.7)", "Sparkling FM (92.3)", "Cross River Radio (92.6)",
    "FAD FM (93.1)", "Hit FM (95.9)", "Correct FM (97.3)",
    "Canaan City FM (99.5)", "CRBC Paradise FM (105.5)"
  ],
  "Delta State": [
    "Demodels Nigeria FM (83.3)", "Melody FM (88.6)", "Mega FM (89.1)",
    "Crown FM Effurun (89.9)", "Current FM (90.7)", "Quest FM (93.1)",
    "Crown FM Asaba (94.7)", "JFM (95.1)", "Raypower FM (96.1)",
    "Hot FM (96.5)", "Voice of Delta Radio (97.9)", "Bridge Radio (98.7)",
    "Kpoko FM (100.5)", "Trend FM (100.9)", "Delsu FM (103.7)",
    "Rize FM (106.7)"
  ],
  "Ebonyi State": [
    "Glorious FM (88.3)", "EBSU FM (93.3)", "Legacy FM (95.1)",
    "Salt FM (98.1)", "Unity FM (101.5)", "AE FUNAI FM (104.7)"
  ],
  "Edo State": [
    "Super FM (88.1)", "Okada Wonderland FM (90.5)", "Independent Radio (92.3)",
    "K-U FM (92.7)", "Rhythm FM (93.7)", "Hillside FM (94.1)",
    "Izibili FM (94.3)", "Edo Broadcasting Service (95.7)", "Speed FM (96.9)",
    "Vibes FM (97.3)", "B-Side FM (98.1)", "Uniben FM (100.1)",
    "Bronze FM (101.5)", "RayPower FM (105.5)"
  ],
  "Ekiti State": [
    "Afe Babalola University FM (88.1)", "Arena FM (89.3)", "Voice FM (89.9)",
    "Midas FM (90.5)", "Ekiti FM (91.5)", "New Cruse FM (92.7)",
    "Ayoba FM (95.1)", "BOUESTI FM (96.3)", "Sunsplash FM (99.7)",
    "Progress FM (100.5)", "Ebi Nla FM (102.3)", "Our People's FM (104.1)",
    "Fresh FM (106.9)", "Adamimogo FM (107.7)"
  ],
  "Enugu State": [
    "Radio Nigeria AM (828)", "Soundcity Radio (91.1)", "Lion FM (91.1)",
    "Dream FM (92.5)", "Coal City FM (92.9)", "Urban Radio (94.5)",
    "Sunrise FM (96.1)", "Voice FM (96.7)", "Caritas University Radio (98.7)",
    "Afia Radio (99.3)", "Owelle FM (99.5)", "Family Love FM (99.9)",
    "Udoka FM (100.3)", "Solid FM (100.9)", "Divine FM (101.3)",
    "Correct FM (102.9)", "Volt FM (104.3)", "Prime Sports FM (104.9)",
    "Energy FM (105.5)", "Stallion FM (106.5)", "ESUT Radio (106.5)",
    "Gouni FM (106.9)", "IMT Radio (107.2)"
  ],
  "Gombe State": [
    "Gombe AM (1404)", "FUK Campus FM (89.1)", "Gombe FM (91.9)",
    "Vision FM (92.7)", "Raypower FM (93.1)", "Progress Radio (97.3)",
    "Amana Radio (98.1)", "Jewel FM (103.5)"
  ],
  "Imo State": [
    "Gold FM (89.3)", "Radio Oguta (90.1)", "IMSU Star FM (90.9)",
    "One Radio (92.7)", "Rock FM (93.9)", "Ojemba FM (94.1)",
    "Orient FM (94.5)", "Osiza Radio (96.1)", "Megaband FM (97.3)",
    "Groove FM (98.1)", "Fed Poly Owerri FM (98.7)", "Hot FM (99.5)",
    "Heartland FM (100.5)", "Echo FM (100.7)", "My Radio FM (101.1)",
    "The Reach FM (104.9)", "Zanders FM (105.7)", "Ozioma FM (106.1)",
    "Radio Maria (106.7)", "Darling FM (107.3)"
  ],
  "Jigawa State": [
    "Radio Jigawa AM (1026)", "FM Andaza (93.5)", "Dutse New World FM (95.5)",
    "Radio FM Hadejia (95.5)", "Community FM (95.5)", "Kazaure Community FM (95.5)",
    "Radio FM Ringim (95.5)", "FM Radio Kaugama (97.5)", "Freedom Radio (99.5)",
    "Horizon FM (100.5)", "Sawaba FM (104.9)"
  ],
  "Kaduna State": [
    "Kada 1 AM (639)", "Nagarta Radio AM (747)", "FRCN Hausa (594)",
    "FRCN English (1107)", "Brila FM (88.9)", "Hyai FM (89.5)",
    "Kada 2 FM (89.9)", "Rockside FM (89.9)", "Capital Sounds FM (90.9)",
    "Liberty Radio (91.7)", "Karama FM (92.1)", "Vision FM (92.5)",
    "Freedom Radio (92.9)", "Nuba FM (93.1)", "FCE Zaria FM (93.7)",
    "Queen FM (94.1)", "Correct FM (94.3)", "Supreme FM (96.1)",
    "Alheri Radio (97.7)", "Kasu FM (98.5)", "Invicta FM (98.9)",
    "Human Right Radio (99.9)", "ABU Samaru FM (101.1)", "Teachers Radio (102.5)",
    "Spider FM (102.7)", "Liberty Radio Hausa (103.1)", "Raypower FM (106.5)"
  ],
  "Kano State": [
    "Manoma Radio AM (549)", "Radio Kano I (729)", "Dala FM (88.5)",
    "Radio Kano II (89.3)", "Express Radio (90.3)", "Ammasco FM (90.7)",
    "Himma Radio (91.1)", "Tech FM (91.1)", "SoundCity FM (91.3)",
    "Muhasa FM (92.3)", "Vision FM (92.5)", "Arewa Radio (93.1)",
    "Hikima Radio (93.7)", "Liberal Radio (94.5)", "Guarantee Radio (94.7)",
    "Gidauniya FM (94.9)", "Wazobia FM (95.1)", "WUA Community Radio (96.5)",
    "Cool FM (96.9)", "Rahma Radio (97.3)", "Jalla Radio (98.1)",
    "Nasara Radio (98.5)", "B.U.K. FM (98.9)", "Freedom Radio (99.5)",
    "Correct FM (100.7)", "ARTV FM (101.1)", "GCMX Gezawa (101.9)",
    "Premier Radio (102.7)", "Liberty Radio (103.3)", "Pyramid FM (103.5)",
    "Aminci Radio (103.9)", "S-Radio FM (104.1)", "Salam Africa Radio (104.7)",
    "Kanawa FM (105.5)", "Raypower FM (106.5)"
  ],
  "Katsina State": [
    "Katsina State Radio AM (972)", "Martaba FM (88.9)", "Alfijir Radio (91.5)",
    "Vision FM (92.1)", "Hamada FM (92.9)", "Gram FM (97.5)",
    "Legend FM (98.7)", "Companion FM (104.5)", "Raypower FM (106.5)"
  ],
  "Kebbi State": [
    "Kebbi State Radio AM (945)", "Haske FM (89.1)", "Vision FM (92.9)",
    "Brinkle FM (93.9)", "Rayhaan Radio (99.9)", "Equity FM (103.5)"
  ],
  "Kogi State": [
    "Kogi FM Ochaja (90.5)", "Fusion FM (91.7)", "Radio Kogi (93.5)",
    "Confluence FM (94.0)", "Grace FM (95.5)", "Kogi FM (97.1)",
    "Prime FM (101.5)", "Tao FM (101.9)", "Jatto FM (102.7)",
    "Otite FM (102.7)"
  ],
  "Kwara State": [
    "Radio Kwara AM (612.8)", "Diamond FM (88.7)", "Unilorin FM (89.3)",
    "Albarka FM (89.9)", "Igbomina FM (90.9)", "O FM (92.5)",
    "Flow FM (92.7)", "Royal FM (95.1)", "SBS FM (96.3)",
    "Midland FM (99.1)", "Sobi FM (101.9)", "Tiwa ni Tiwa FM (102.5)",
    "Harmony FM (103.5)", "Kwasu FM (103.9)", "Okin FM (105.7)",
    "Raypower FM (106.5)", "Radio Al-Hikmah (106.7)"
  ],
  "Lagos State": [
    "Lounge FM (87.7)", "Best Afro FM (87.9)", "U FM (88.5)",
    "Brila FM (88.9)", "Yabatech Radio (89.3)", "Eko FM (89.7)",
    "Yanga FM (89.9)", "Lasgidi FM (90.1)", "Voice of the People (90.3)",
    "Champions FM (90.7)", "Top Radio (90.9)", "Lagos Talks (91.3)",
    "Access 24 (91.5)", "W FM (91.7)", "Inspiration FM (92.3)",
    "Super FM (92.7)", "Bond FM (92.9)", "Adamimogo FM (93.1)",
    "Hot FM (93.3)", "Rhythm FM (93.7)", "Kwenu FM (93.9)",
    "Vybz FM (94.5)", "Wazobia FM (95.1)", "Radio Now (95.3)",
    "Lite Radio (95.5)", "LASU Radio (95.7)", "Traffic Radio (96.1)",
    "Urban 96 (96.5)", "Cool FM (96.9)", "Classic FM (97.3)",
    "Metro FM (97.7)", "Smooth FM (98.1)", "Mainland FM (98.3)",
    "Soundcity Radio (98.5)", "Smailz Radio (98.7)", "Kiss FM (98.9)",
    "Galaxy FM (99.1)", "Nigeria Info (99.3)", "Jubilee FM (99.7)",
    "Beat FM (99.9)", "Raypower FM (100.5)", "Star FM (101.5)",
    "Hi-Impact FM (102.1)", "Max FM (102.3)", "Naija FM (102.7)",
    "Unilag FM (103.1)", "Choice FM (103.5)", "LAW FM (103.9)",
    "Correct FM (104.3)", "Fame FM (104.5)", "SMAFM (104.7)",
    "City FM (105.1)", "Fresh FM (105.3)", "Jordan FM (105.5)",
    "NOUN FM (105.9)", "Faaji FM (106.5)", "R2 Radio (107.1)",
    "Radio Lagos (107.5)", "Rewind FM (107.9)"
  ],
  "Nasarawa State": [
    "Platinum Radio (91.1)", "Option FM (92.3)", "NBS (92.5)",
    "Maloney FM (95.9)", "Nasarawa Broadcasting Service (97.1)", "Breeze FM (99.9)",
    "NSUK Mass Comm FM (101.1)", "Precious FM (102.5)", "Kizito FM (108.0)"
  ],
  "Niger State": [
    "Zuma FM (88.5)", "Click FM (89.1)", "Standard FM (89.3)",
    "Badeggi Radio (90.1)", "Victory FM (90.5)", "Crystal Radio Minna (91.2)",
    "Crystal Radio Bida (91.3)", "Prestige FM (91.7)", "Search FM (92.3)",
    "Power FM (100.5)", "Ultimate FM (103.9)"
  ],
  "Ogun State": [
    "OGBC 1 AM (603)", "Arystocratz Radio (87.5)", "Best Afro FM (87.9)",
    "Smash FM (88.1)", "Remo Radio (88.3)", "Family FM (88.5)",
    "Hope FM (89.1)", "FUNAAB Radio (89.5)", "OGBC FM (90.5)",
    "Women FM (91.7)", "OOU FM (92.1)", "Miliki FM (93.1)",
    "Rainbow FM (94.1)", "Paramount FM (94.5)", "Dux FM (94.7)",
    "Hebron FM (95.9)", "Super FM (96.3)", "Roots FM (97.1)",
    "Cowry FM (97.5)", "Rockcity FM (101.9)", "Eagle FM (102.5)",
    "Kennis FM (104.1)", "SMAFM (104.7)", "RCCG Radio (106.1)",
    "Splash FM (106.7)", "Sweet FM (107.1)", "Fresh FM (107.9)"
  ],
  "Ondo State": [
    "Adaba FM (88.9)", "CTBeats FM (90.1)", "AAUA FM (90.3)",
    "Excel FM (91.1)", "Royal FM (91.7)", "Breeze FM (91.9)",
    "FUTA FM (93.1)", "Ejule-Nen FM (93.7)", "Awawa FM (94.1)",
    "Orange FM (94.5)", "Raypower FM (96.1)", "OSRC FM (96.5)",
    "Melody FM (96.7)", "STJ Ore FM (97.4)", "Viral FM (98.5)",
    "Glow FM (99.1)", "Kakaki FM (100.1)", "Eki FM (100.9)",
    "Suncity FM (101.9)", "Ebo FM (102.1)", "Positive FM (102.5)",
    "Hi-power FM (102.7)", "Fresh FM (102.9)", "RUGIPO FM (103.3)",
    "Empire FM (104.5)", "Crest FM (106.1)", "Music and Culture FM (106.5)"
  ],
  "Osun State": [
    "Ayekooto FM (88.3)", "Diamond FM (88.5)", "Orisun FM (89.5)",
    "Tungba FM (90.3)", "Ijinle FM (90.5)", "Oodua FM (90.9)",
    "Rave FM (91.7)", "Timsed FM (94.1)", "Great FM (94.5)",
    "Raypower FM (95.1)", "Gold FM (95.5)", "Odidere FM (96.3)",
    "InfoGiant FM (97.1)", "Akorede Radio (98.9)", "Bass FM (99.3)",
    "Crown FM (101.5)", "Bowen Radio (101.9)", "Unique FM (103.1)",
    "Redeemer's FM (103.5)", "Living Spring FM (104.5)", "Fresh FM (104.9)",
    "Idera FM (105.3)"
  ],
  "Oyo State": [
    "Radio OYO AM (756)", "Omoluabi FM (87.7)", "Gravity FM (88.1)",
    "Agidigbo FM (88.7)", "Lead City FM (89.1)", "Ogo-Ilu FM (89.3)",
    "Wellsradio (89.3)", "Prince FM (89.7)", "Dynasty FM (89.9)",
    "Space FM (90.1)", "Brave FM (90.3)", "Crest FM (91.1)",
    "Star FM (91.5)", "Ilaji FM (91.9)", "Ajilete FM (92.1)",
    "Impact Business Radio (92.5)", "Royal Root FM (92.9)", "Premier FM (93.5)",
    "Vintage FM (93.7)", "Solutions FM (93.9)", "Almond FM (94.3)",
    "32FM (94.9)", "Raypower FM (95.1)", "J.FM (95.5)",
    "Soul FM (95.7)", "Oke-Ogun FM (96.3)", "Lagelu FM (96.7)",
    "AIM FM (97.3)", "Beat FM (97.9)", "Blast FM (98.3)",
    "Oluyole FM (98.5)", "Amuludun FM (99.1)", "Correct FM (99.5)",
    "Jamz FM (100.1)", "Inspiration FM (100.5)", "Melody FM (100.7)",
    "Parrot FM (101.1)", "Diamond FM (101.1)", "JDN Radio (101.5)",
    "Yes Radio (101.7)", "Petals FM (102.3)", "Naija FM (102.7)",
    "I-flier FM (103.3)", "Honor FM (103.5)", "King FM (103.9)",
    "Adamimogo FM (105.1)", "Success FM (105.3)", "Splash FM (105.5)",
    "Fresh FM (105.9)", "Lead Radio (106.3)", "Tiwantiwa Radio (106.5)",
    "Pensioners FM (106.7)", "Noble FM (107.1)", "Life Radio (107.5)"
  ],
  "Plateau State": [
    "Radio Plateau 1 AM (1224)", "Dr Fish FM (90.1)", "Peace FM (90.5)",
    "Unity FM (93.3)", "Rhythm FM (93.7)", "ICEFMUJ (96.1)",
    "Rock FM (98.9)", "Raypower FM (100.5)", "Highland FM (101.5)",
    "Jay FM (101.9)", "KT FM (103.9)", "Tin City FM (104.3)"
  ],
  "Rivers State": [
    "Uniport Unique FM (88.5)", "Garden City FM (89.9)", "Classic FM (91.1)",
    "Wave FM (91.7)", "Nigeria Info (92.3)", "Naija FM (92.7)",
    "Super FM (93.3)", "Rhythm FM (93.7)", "Wazobia FM (94.1)",
    "Today FM (95.1)", "Cool FM (95.9)", "Family Love FM (97.7)",
    "Treasure FM (98.5)", "Radio Rivers (99.1)", "Wish FM (99.5)",
    "Beat FM (99.9)", "Radio UST FM (103.7)", "RayPower FM (106.5)"
  ],
  "Sokoto State": [
    "Caliphate Radio (91.9)", "Vision FM (92.5)", "Garkuwa FM (95.5)",
    "Rima FM (97.1)", "Freedom FM (99.5)"
  ],
  "Taraba State": [
    "Taraba Radio Mararaba (88.6)", "Taraba Radio Jalingo (90.6)", "Rock FM (92.4)",
    "Bliss FM (92.5)", "Shinmo FM (92.9)", "Taraba Radio Serti (97.6)",
    "Gift FM (104.5)"
  ],
  "Yobe State": [
    "YBC Damaturu (89.5)", "Wetland FM (90.5)", "Sunshine FM (94.5)"
  ],
  "Zamfara State": [
    "Shamuwa FM (88.7)", "Gamji FM (91.5)", "Vision FM (92.7)",
    "Pride FM (103.5)", "Gold City FM (105.5)", "Lead FM",
    "Zamfara Radio (AM)"
  ]
};

const otherCategoriesMedia = [
  // Newspaper
  {
    id: 'np-01',
    category: 'newspaper',
    name: 'The Punch Newspaper',
    region: 'Nationwide',
    adFormat: 'Full Page (Color)',
    rate: '₦950,000',
    details: 'Highest daily circulation print daily in Nigeria. Prime national reach.',
    popular: true,
  },
  {
    id: 'np-02',
    category: 'newspaper',
    name: 'The Guardian Newspaper',
    region: 'Nationwide',
    adFormat: 'Full Page (Color)',
    rate: '₦920,000',
    details: 'Flagship corporate daily for business, executive, and official notices.',
    popular: true,
  },
  {
    id: 'np-03',
    category: 'newspaper',
    name: 'Vanguard Newspaper',
    region: 'Nationwide',
    adFormat: 'Half Page (Color)',
    rate: '₦540,000',
    details: 'Widely read across Southern, Western, and Niger Delta regions.',
  },
  {
    id: 'np-04',
    category: 'newspaper',
    name: 'ThisDay Newspaper',
    region: 'Nationwide',
    adFormat: 'Front Page Ear-piece',
    rate: 'Request pricing',
    details: 'Premium front-page branding badge adjacent to header logo.',
    popular: true,
  },
  {
    id: 'np-05',
    category: 'newspaper',
    name: 'Daily Trust Newspaper',
    region: 'Abuja FCT',
    adFormat: 'Full Page (Black & White)',
    rate: '₦480,000',
    details: 'Top circulating daily in Northern Nigeria & FCT Abuja governance hubs.',
  },
  {
    id: 'np-06',
    category: 'newspaper',
    name: 'The Nation Newspaper',
    region: 'Nationwide',
    adFormat: 'Classified / Change of Name',
    rate: '₦35,000',
    details: 'Standard public notice insertion with official archival record.',
  },
  {
    id: 'np-07',
    category: 'newspaper',
    name: 'BusinessDay Newspaper',
    region: 'Lagos State',
    adFormat: 'Full Page (Color)',
    rate: '₦880,000',
    details: 'Targeted directly at corporate executives, investors, and finance leads.',
  },
  {
    id: 'np-08',
    category: 'newspaper',
    name: 'Sun Newspaper',
    region: 'Nationwide',
    adFormat: 'Quarter Page (Color)',
    rate: '₦290,000',
    details: 'Mass appeal daily with high newsstand readership.',
  },
  // Television
  {
    id: 'tv-01',
    category: 'television',
    name: 'Channels Television',
    region: 'Nationwide',
    adFormat: '60-sec Spot (7 PM News Prime)',
    rate: '₦1,450,000',
    details: '16-time TV station of the year. Peak news viewership across West Africa.',
    popular: true,
  },
  {
    id: 'tv-02',
    category: 'television',
    name: 'TVC News / TVC Entertainment',
    region: 'Nationwide',
    adFormat: '60-sec Spot Commercial',
    rate: '₦850,000',
    details: 'High daytime and evening viewing rates across cable and terrestrial TV.',
    popular: true,
  },
  {
    id: 'tv-03',
    category: 'television',
    name: 'Africa Magic (DSTV Channel 151/153)',
    region: 'Nationwide',
    adFormat: '30-sec Spot Commercial',
    rate: '₦1,200,000',
    details: 'Top African movie & drama channel on DSTV multi-choice bouquet.',
    popular: true,
  },
  {
    id: 'tv-04',
    category: 'television',
    name: 'AIT (African Independent Television)',
    region: 'Nationwide',
    adFormat: 'News Mention / Crawl Text',
    rate: '₦350,000',
    details: 'Rolling ticker message displayed at bottom screen during news broadcasts.',
  },
  {
    id: 'tv-05',
    category: 'television',
    name: 'NTA Network News (9 PM)',
    region: 'Nationwide',
    adFormat: '60-sec Spot (Network Broadcast)',
    rate: '₦1,600,000',
    details: 'Federal government national television network reaching all 36 states.',
  },
  {
    id: 'tv-06',
    category: 'television',
    name: 'SuperSport (DSTV Channels)',
    region: 'Nationwide',
    adFormat: 'Match Sponsorship / Lower Third Banner',
    rate: 'Request pricing',
    details: 'Live football & sporting events advertising to premium subscriber base.',
  },
  {
    id: 'tv-07',
    category: 'television',
    name: 'Silverbird TV',
    region: 'Lagos State',
    adFormat: 'Live Interview / Guest Appearance (15 mins)',
    rate: '₦600,000',
    details: 'Studio guest interview segment for corporate launches and executives.',
  },
  // Digital
  {
    id: 'dg-01',
    category: 'digital',
    name: 'Punch Online & Mobile App',
    region: 'Nationwide',
    adFormat: 'Leaderboard Banner (728x90)',
    rate: '₦650,000 / week',
    details: '#1 news website in Nigeria with 20M+ monthly page views.',
    popular: true,
  },
  {
    id: 'dg-02',
    category: 'digital',
    name: 'Linda Ikeji Blog (LIB)',
    region: 'Nationwide',
    adFormat: 'Sponsored Post (Permanent)',
    rate: '₦250,000',
    details: 'High viral potential entertainment & lifestyle audience reach.',
    popular: true,
  },
  {
    id: 'dg-03',
    category: 'digital',
    name: 'Targeted Facebook & Instagram Ads',
    region: 'Nationwide',
    adFormat: 'Managed Meta Ad Campaign',
    rate: 'Request pricing',
    details: 'Precision demographic & location targeting managed by certified ad buyer.',
  },
  {
    id: 'dg-04',
    category: 'digital',
    name: 'Premium Times Nigeria',
    region: 'Abuja FCT',
    adFormat: 'Sidebar Square Banner (300x250)',
    rate: '₦400,000 / week',
    details: 'Read by policy makers, diplomats, business elites, and researchers.',
  },
  {
    id: 'dg-05',
    category: 'digital',
    name: 'Nairaland Forum',
    region: 'Nationwide',
    adFormat: 'Top Header Banner (Per Day)',
    rate: '₦180,000',
    details: 'Largest indigenous forum community in Africa with high organic engagement.',
  },
  {
    id: 'dg-06',
    category: 'digital',
    name: 'Google Display & Search Ads',
    region: 'Nationwide',
    adFormat: 'PPC Campaign Management',
    rate: 'Request pricing',
    details: 'Show up at top of Google search results for Nigerian keywords.',
  },
  // Bulk SMS
  {
    id: 'sms-01',
    category: 'sms',
    name: 'Location-Targeted GSM Blast (Lagos)',
    region: 'Lagos State',
    adFormat: '160-Character SMS (100,000 Units)',
    rate: '₦450,000',
    details: 'Target active phone subscribers in specific LGAs (Ikeja, Lekki, Victoria Island).',
    popular: true,
  },
  {
    id: 'sms-02',
    category: 'sms',
    name: 'Nationwide Executive GSM Database',
    region: 'Nationwide',
    adFormat: 'SMS to Verified Business Owners',
    rate: '₦5.50 / unit',
    details: 'Direct SMS delivery to verified C-suite executives and business owners.',
    popular: true,
  },
  {
    id: 'sms-03',
    category: 'sms',
    name: 'Interactive Voice SMS (IVR Blast)',
    region: 'Nationwide',
    adFormat: '30-sec Voice Recording Broadcast',
    rate: '₦12.00 / call',
    details: 'Automated voice call broadcast in English, Hausa, Yoruba, or Igbo.',
  },
  {
    id: 'sms-04',
    category: 'sms',
    name: 'Dedicated Sender ID Registration',
    region: 'Nationwide',
    adFormat: 'NCC Operator Sender ID Setup',
    rate: '₦75,000',
    details: 'Custom 11-character brand sender ID (e.g. ALLNET) approved on NCC networks.',
  },
  // Billboard
  {
    id: 'bb-01',
    category: 'billboard',
    name: 'Lekki Toll Gate Digital LED Screen',
    region: 'Lagos State',
    adFormat: '15-sec Slot (Rotational LED)',
    rate: '₦2,500,000 / month',
    details: 'Ultra-high visibility digital billboard with 150,000+ daily vehicle impressions.',
    popular: true,
  },
  {
    id: 'bb-02',
    category: 'billboard',
    name: 'Ikeja Along Flyover LED Gantry',
    region: 'Lagos State',
    adFormat: 'Digital Overhead Gantry',
    rate: '₦1,800,000 / month',
    details: 'Captures heavy traffic flow between Lagos Island, Ikeja, and airport road.',
    popular: true,
  },
  {
    id: 'bb-03',
    category: 'billboard',
    name: 'Abuja City Center (Maitama Junction)',
    region: 'Abuja FCT',
    adFormat: 'Unipole Billboard (40ft x 15ft)',
    rate: '₦1,900,000 / month',
    details: 'Prime static illuminated structure in high-income diplomatic district.',
  },
  {
    id: 'bb-04',
    category: 'billboard',
    name: 'Port Harcourt Aba Road Gantry',
    region: 'Rivers State',
    adFormat: 'Static Double-Sided Billboard',
    rate: '₦1,200,000 / month',
    details: 'Heavy commercial transit corridor connecting PH oil hubs and industrial centers.',
  },
  {
    id: 'bb-05',
    category: 'billboard',
    name: 'Ibadan Challenge Roundabout LED Screen',
    region: 'Oyo State',
    adFormat: 'Digital Outdoor Screen',
    rate: '₦850,000 / month',
    details: 'Dominant outdoor screen in Ibadan city transit center.',
  }
];

// Generate Radio items
const radioItems = [];
let idCount = 1;
for (const [state, list] of Object.entries(stationsData)) {
  list.forEach((station) => {
    radioItems.push({
      id: `rd-gen-${idCount++}`,
      category: 'radio',
      name: station,
      region: state,
      adFormat: '60-sec Spot Ad',
      rate: '₦45,000',
      details: `Commercial jingle transmission slot on ${station} broadcasting to ${state}.`
    });
  });
}

const allMediaItems = [...otherCategoriesMedia, ...radioItems];

const nigerianStatesList = [
  'All Regions / Nationwide',
  'Nationwide',
  'Lagos State',
  'Abuja FCT',
  'Abia State',
  'Adamawa State',
  'Akwa Ibom State',
  'Anambra State',
  'Bauchi State',
  'Bayelsa State',
  'Benue State',
  'Borno State',
  'Cross River State',
  'Delta State',
  'Ebonyi State',
  'Edo State',
  'Ekiti State',
  'Enugu State',
  'Gombe State',
  'Imo State',
  'Jigawa State',
  'Kaduna State',
  'Kano State',
  'Katsina State',
  'Kebbi State',
  'Kogi State',
  'Kwara State',
  'Nasarawa State',
  'Niger State',
  'Ogun State',
  'Ondo State',
  'Osun State',
  'Oyo State',
  'Plateau State',
  'Rivers State',
  'Sokoto State',
  'Taraba State',
  'Yobe State',
  'Zamfara State'
];

const fileContent = `export interface MediaItem {
  id: string
  category: 'newspaper' | 'radio' | 'television' | 'digital' | 'sms' | 'billboard'
  name: string
  region: string
  adFormat: string
  rate: string
  details?: string
  popular?: boolean
}

export interface CategoryInfo {
  slug: string
  title: string
  shortTitle: string
  iconName: string
  tagline: string
  description: string
  count: number
  stats: string
}

export const CATEGORIES: Record<string, CategoryInfo> = {
  newspaper: {
    slug: 'newspaper',
    title: 'Newspaper & Print Advertising',
    shortTitle: 'Newspaper',
    iconName: 'Newspaper',
    tagline: 'Reach millions of decision-makers through premier Nigerian daily print & national weeklies.',
    description: 'Place your brand in top national dailies across Nigeria. We provide preferential rates for Front Page ear-pieces, Full Page Color, Half Page, Quarter Page, Political Notices, Press Releases, and Classified Adverts.',
    count: 140,
    stats: '25+ Daily Print Publications',
  },
  radio: {
    slug: 'radio',
    title: 'Radio Station Jingles & Airtime',
    shortTitle: 'Radio',
    iconName: 'Radio',
    tagline: 'Amplify your audio message across FM stations in all 36 Nigerian States and FCT Abuja.',
    description: 'Broadcast high-impact radio jingles, presenter hypes, programme sponsorships, and news mentions. Access top commercial stations in Lagos, Abuja, Port Harcourt, Ibadan, Kano, and beyond.',
    count: ${radioItems.length},
    stats: '${radioItems.length} Commercial FM Stations',
  },
  television: {
    slug: 'television',
    title: 'Television & Cable TV (DSTV / GoTV)',
    shortTitle: 'Television',
    iconName: 'Tv',
    tagline: 'High-visibility broadcast TV ads, DSTV/GoTV cable channels & prime news sponsorship.',
    description: 'Engage households nationwide with TV commercials, ticker scroll messages, live program appearances, news mentions, and DSTV/GoTV station advert spots on Channels TV, NTA, AIT, TVC, and Africa Magic.',
    count: 95,
    stats: '40+ TV Stations & DSTV/GoTV',
  },
  digital: {
    slug: 'digital',
    title: 'Digital, Social Media & Online News',
    shortTitle: 'Digital & Social',
    iconName: 'Globe',
    tagline: 'Targeted digital banners, influencer campaigns, and sponsored news articles.',
    description: 'Leverage hyper-targeted social media advertising (Facebook, Instagram, X/Twitter, TikTok, YouTube) alongside top Nigerian news portals (Punch Online, Premium Times, Linda Ikeji, BellaNaija).',
    count: 310,
    stats: '10M+ Daily Online Impressions',
  },
  sms: {
    slug: 'sms',
    title: 'Bulk SMS & Targeted Mobile Marketing',
    shortTitle: 'Bulk SMS',
    iconName: 'MessageSquare',
    tagline: 'Direct-to-phone SMS blasts, GSM demographic targeting & custom sender ID delivery.',
    description: 'Reach verified Nigerian mobile subscribers by state, LGA, or demographic. Instant delivery with high open rates for promotional campaigns, event invites, political outreach, and transactional alerts.',
    count: 50,
    stats: '100% Direct Delivery Rate',
  },
  billboard: {
    slug: 'billboard',
    title: 'Billboard & Outdoor OOH Advertising',
    shortTitle: 'Billboard',
    iconName: 'Layers',
    tagline: 'High-impact digital LED billboards and static highway gantries across major Nigerian hubs.',
    description: 'Dominate prime vehicular and pedestrian traffic locations in Ikeja, Victoria Island, Lekki Expressway, Abuja Central Area, Port Harcourt, and major interstate arterial roads.',
    count: 85,
    stats: '500+ Prime Outdoor Locations',
  },
}

export const NIGERIAN_STATES = ${JSON.stringify(nigerianStatesList, null, 2)};

export const MOCK_MEDIA_ITEMS: MediaItem[] = ${JSON.stringify(allMediaItems, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, './lib/media-data.ts'), fileContent, 'utf8');
console.log('Successfully generated media-data.ts with all Nigerian states and radio stations!');
