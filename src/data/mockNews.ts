import { EPaperEdition, NewsArticle } from '../types/news';

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    slug: 'anand-kheda-infrastructure-projects-approved',
    title: {
      gu: 'આણંદ-ખેડામાં વિકાસના નવા પ્રોજેક્ટ્સને મંજૂરી: રોડ અને શિક્ષણ સુવિધાઓમાં થશે મોટો વધારો',
      en: 'New Infrastructure Projects Approved for Anand and Kheda: Major Boost to Roads and Education',
      hi: 'आनंद-खेड़ा में नई विकास परियोजनाओं को मंजूरी: सड़क और शिक्षा सुविधाओं में होगा बड़ा सुधार',
    },
    excerpt: {
      gu: 'આણંદ અને ખેડા જિલ્લાના ગ્રામ્ય તેમજ શહેરી વિસ્તારોને જોડતા મુખ્ય માર્ગોના નવીનીકરણ અને શૈક્ષણિક સંસ્થાઓના આધુનિકીકરણ માટે મહત્વપૂર્ણ નિર્ણય લેવાયો છે.',
      en: 'Key approvals have been granted for upgrading arterial roads connecting rural and urban centers across Anand and Kheda districts alongside educational campus modernization.',
      hi: 'आनंद और खेड़ा जिलों के ग्रामीण और शहरी क्षेत्रों को जोड़ने वाली मुख्य सड़कों के नवीनीकरण और शैक्षणिक परिसरों के आधुनिकीकरण को मंजूरी दी गई है।',
    },
    content: {
      gu: [
        'આણંદ અને ખેડા જિલ્લાના નાગરિકો માટે માળખાકીય સુવિધાઓમાં મોટો સુધારો લાવનારા નવા પ્રોજેક્ટ્સને મંજૂરી આપવામાં આવી છે.',
        'વલ્લભ વિદ્યાનગર, કરમસદ અને નડીઆદને જોડતા મુખ્ય માર્ગોનું પહોળીકરણ અને સ્માર્ટ ટ્રાફિક સિગ્નલ સિસ્ટમ સ્થાપિત કરવામાં આવશે.',
        'સ્થાનિક વહીવટીતંત્રના જણાવ્યા મુજબ, આ કામગીરીથી વિદ્યાર્થીઓ, ખેડૂતો અને દૈનિક મુસાફરોને મોટી રાહત મળશે.',
      ],
      en: [
        'New infrastructure projects aimed at transforming civic connectivity across Anand and Kheda districts have received formal approval.',
        'Key arterial corridors linking Vallabh Vidyanagar, Karamsad, and Nadiad will undergo widening along with smart traffic management upgrades.',
        'Local officials noted that the initiative will significantly ease daily commutes for students, farmers, and commuters.',
      ],
      hi: [
        'आनंद और खेड़ा जिलों में बुनियादी ढांचे को मजबूत करने वाली नई परियोजनाओं को औपचारिक मंजूरी मिल गई है।',
        'वल्लभ विद्यानगर, करमसद और नडियाद को जोड़ने वाले मुख्य मार्गों का चौड़ीकरण और स्मार्ट ट्रैफिक प्रबंधन किया जाएगा।',
        'स्थानीय प्रशासन के अनुसार, इस पहल से छात्रों, किसानों और दैनिक यात्रियों को बड़ी राहत मिलेगी।',
      ],
    },
    category: 'local',
    categoryLabel: { gu: 'સ્થાનિક સમાચાર', en: 'Local News', hi: 'स्थानीय समाचार' },
    district: 'anand',
    districtLabel: { gu: 'આણંદ', en: 'Anand', hi: 'आनंद' },
    taluka: 'vallabh-vidyanagar',
    imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'આણંદ-વિદ્યાનગર કોરિડોર પર વિકાસ કાર્યોનું પ્રતિકાત્મક દ્રશ્ય',
      en: 'Representative view of urban corridor development in Anand-Vidyanagar',
      hi: 'आनंद-विद्यानगर कॉरिडोर विकास का प्रतीकात्मक दृश्य',
    },
    author: 'Urban Gujarat Desk',
    publishedAt: '2026-12-17 09:30 IST',
    readingTimeMin: 3,
    isFeatured: true,
    isBreaking: true,
    isTrending: true,
    isDemo: true,
  },
  {
    id: '2',
    slug: 'nadiad-kheda-digital-library-hub-inauguration',
    title: {
      gu: 'નડીઆદમાં વિદ્યાર્થીઓ માટે આધુનિક ડિજિટલ લાઇબ્રેરી હબની શરૂઆત',
      en: 'Modern Digital Library Hub Inaugurated for Students in Nadiad, Kheda',
      hi: 'खेड़ा के नडियाद में छात्रों के लिए आधुनिक डिजिटल लाइब्रेरी हब का शुभारंभ',
    },
    excerpt: {
      gu: 'સ્પર્ધાત્મક પરીક્ષાઓની તૈયારી કરતા ખેડા જિલ્લાના યુવાનો માટે હાઇ-સ્પીડ ઇન્ટરનેટ અને ઈ-બુક્સની સુવિધા ઉપલબ્ધ.',
      en: 'High-speed internet, e-books, and quiet study zones are now available for competitive exam aspirants in Kheda district.',
      hi: 'खेड़ा जिले में प्रतियोगी परीक्षाओं की तैयारी करने वाले युवाओं के लिए हाई-स्पीड इंटरनेट और ई-बुक्स की सुविधा शुरू।',
    },
    content: {
      gu: [
        'ખેડા જિલ્લાના મુખ્ય મથક નડીઆદમાં વિદ્યાર્થીઓ માટે અદ્યતન ડિજિટલ લાઇબ્રેરી હબ ખુલ્લું મૂકવામાં આવ્યું છે.',
        'અહીં 200થી વધુ વિદ્યાર્થીઓ એકસાથે અભ્યાસ કરી શકે તેવી વ્યવસ્થા અને ઓનલાઇન જર્નલ્સની સુવિધા ઉપલબ્ધ છે.',
      ],
      en: [
        'A state-of-the-art digital library hub has been opened in Nadiad, the headquarters of Kheda district.',
        'The facility accommodates over 200 students simultaneously with access to online academic journals and quiet study zones.',
      ],
      hi: [
        'खेड़ा जिले के मुख्यालय नडियाद में छात्रों के लिए एक अत्याधुनिक डिजिटल लाइब्रेरी हब खोला गया है।',
        'इस केंद्र में 200 से अधिक छात्रों के एक साथ अध्ययन करने की व्यवस्था और ऑनलाइन जर्नल्स की सुविधा उपलब्ध है।',
      ],
    },
    category: 'education',
    categoryLabel: { gu: 'શિક્ષણ', en: 'Education', hi: 'शिक्षा' },
    district: 'kheda',
    districtLabel: { gu: 'ખેડા', en: 'Kheda', hi: 'खेड़ा' },
    taluka: 'nadiad',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'ડિજિટલ લાઇબ્રેરીમાં અભ્યાસ કરતા વિદ્યાર્થીઓ (પ્રતિકાત્મક)',
      en: 'Students studying in a modern digital library (Representative)',
      hi: 'आधुनिक डिजिटल लाइब्रेरी में अध्ययन करते छात्र (प्रतीकात्मक)',
    },
    author: 'Kheda Bureau',
    publishedAt: '2026-12-17 08:45 IST',
    readingTimeMin: 2,
    isBreaking: true,
    isTrending: true,
    isDemo: true,
  },
  {
    id: '3',
    slug: 'gujarat-renewable-energy-solar-expansion',
    title: {
      gu: 'ગુજરાતમાં સૌર ઊર્જા ઉત્પાદનમાં નવો રેકોર્ડ: ગ્રીન એનર્જી કોરિડોરને વેગ',
      en: 'Gujarat Sets New Solar Energy Milestone as Green Energy Corridor Accelerates',
      hi: 'गुजरात ने सौर ऊर्जा उत्पादन में बनाया नया रिकॉर्ड, ग्रीन एनर्जी कॉरिडोर को मिली गति',
    },
    excerpt: {
      gu: 'રાજ્યમાં ઔદ્યોગિક અને કૃષિ ક્ષેત્રે સ્વચ્છ ઊર્જાના ઉપયોગમાં નોંધપાત્ર વધારો નોંધાયો છે.',
      en: 'Clean energy adoption across industrial and agricultural sectors in Gujarat has recorded significant growth.',
      hi: 'गुजरात के औद्योगिक और कृषि क्षेत्रों में स्वच्छ ऊर्जा के उपयोग में उल्लेखनीय वृद्धि दर्ज की गई है।',
    },
    content: {
      gu: [
        'ગુજરાત રાજ્યે નવીનીકરણીય ઊર્જા ક્ષેત્રે વધુ એક મહત્વપૂર્ણ સિદ્ધિ હાંસલ કરી છે.',
        'સૌર ઊર્જાના નવા પ્લાન્ટ્સ અને ગ્રીડ ઇન્ફ્રાસ્ટ્રક્ચરના વિસ્તરણથી રાજ્યની વીજ ક્ષમતા વધુ મજબૂત બની છે.',
      ],
      en: [
        'Gujarat has achieved another major milestone in the renewable energy sector.',
        'New solar installations and grid infrastructure expansion have further strengthened the state’s clean power capacity.',
      ],
      hi: [
        'गुजरात राज्य ने नवीकरणीय ऊर्जा क्षेत्र में एक और महत्वपूर्ण उपलब्धि हासिल की है।',
        'नए सौर ऊर्जा संयंत्रों और ग्रिड बुनियादी ढांचे के विस्तार से राज्य की स्वच्छ बिजली क्षमता मजबूत हुई है।',
      ],
    },
    category: 'business',
    categoryLabel: { gu: 'વ્યાપાર', en: 'Business', hi: 'व्यापार' },
    district: 'ahmedabad',
    districtLabel: { gu: 'અમદાવાદ', en: 'Ahmedabad', hi: 'अहमदाबाद' },
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'ગુજરાત સોલાર પાર્ક (પ્રતિકાત્મક તસવીર)',
      en: 'Solar power installation in Gujarat (Representative)',
      hi: 'गुजरात सोलर पार्क (प्रतीकात्मक तस्वीर)',
    },
    author: 'State Desk',
    publishedAt: '2026-12-17 08:15 IST',
    readingTimeMin: 3,
    isTrending: true,
    isDemo: true,
  },
  {
    id: '4',
    slug: 'borsad-petlad-agri-mandi-digital-payments',
    title: {
      gu: 'બોરસદ અને પેટલાદ માર્કેટ યાર્ડમાં ડિજિટલ પેમેન્ટ સિસ્ટમથી ખેડૂતોને સરળતા',
      en: 'Digital Payment System at Borsad and Petlad Agri Mandis Simplifies Farmer Settlements',
      hi: 'बोरसद और पेटलाद कृषि मंडी में डिजिटल भुगतान प्रणाली से किसानों को मिली सुविधा',
    },
    excerpt: {
      gu: 'આણંદ જિલ્લાના મુખ્ય કૃષિ બજારોમાં પારદર્શિતા અને ઝડપી ચૂકવણી માટે નવી વ્યવસ્થા લાગુ.',
      en: 'New transparent settlement workflow brings faster payouts to farmers across Anand district mandis.',
      hi: 'आनंद जिले की प्रमुख कृषि मंडियों में पारदर्शिता और त्वरित भुगतान के लिए नई व्यवस्था लागू।',
    },
    content: {
      gu: [
        'આણંદ જિલ્લાના બોરસદ અને પેટલાદ માર્કેટ યાર્ડમાં ખેડૂતોને તેમના પાકના નાણાં સીધા બેંક ખાતામાં ઝડપથી મળે તે માટે ડિજિટલ સિસ્ટમ અમલમાં મુકાઈ છે.',
      ],
      en: [
        'Borsad and Petlad agricultural market yards in Anand district have rolled out streamlined digital settlement systems for direct farmer bank transfers.',
      ],
      hi: [
        'आनंद जिले की बोरसद और पेटलाद कृषि मंडियों में किसानों को उनकी उपज का सीधा बैंक भुगतान सुनिश्चित करने के लिए डिजिटल प्रणाली लागू की गई है।',
      ],
    },
    category: 'business',
    categoryLabel: { gu: 'વ્યાપાર', en: 'Business', hi: 'व्यापार' },
    district: 'anand',
    districtLabel: { gu: 'આણંદ', en: 'Anand', hi: 'आनंद' },
    taluka: 'borsad',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'કૃષિ બજાર અને ખેતી (પ્રતિકાત્મક)',
      en: 'Agricultural market and farming (Representative)',
      hi: 'कृषि बाजार और खेती (प्रतीकात्मक)',
    },
    author: 'Anand Reporter',
    publishedAt: '2026-12-17 07:40 IST',
    readingTimeMin: 2,
    isDemo: true,
  },
  {
    id: '5',
    slug: 'india-digital-public-infrastructure-global-summit',
    title: {
      gu: 'ભારતના ડિજિટલ પબ્લિક ઇન્ફ્રાસ્ટ્રક્ચરની વૈશ્વિક સ્તરે પ્રશંસા, નવા કરારો પર હસ્તાક્ષર',
      en: 'India’s Digital Public Infrastructure Earns Global Praise as New Partnerships Sign',
      hi: 'भारत के डिजिटल पब्लिक इंफ्रास्ट्रक्चर की वैश्विक सराहना, नए समझौतों पर हस्ताक्षर',
    },
    excerpt: {
      gu: 'UPI અને ડિજિટલ ઓળખ પ્રણાલીના મોડેલને અપનાવવા માટે વિવિધ દેશોએ રસ દાખવ્યો.',
      en: 'Multiple nations express interest in adopting India’s interoperable digital payment and identity frameworks.',
      hi: 'कई देशों ने भारत के डिजिटल भुगतान और पहचान ढांचे को अपनाने में रुचि दिखाई है।',
    },
    content: {
      gu: [
        'આંતરરાષ્ટ્રીય ટેકનોલોજી સંમેલનમાં ભારતના ડિજિટલ પબ્લિક ઇન્ફ્રાસ્ટ્રક્ચર મોડેલની વિશેષ નોંધ લેવામાં આવી છે.',
      ],
      en: [
        'India’s Digital Public Infrastructure (DPI) framework received wide recognition at the international technology summit.',
      ],
      hi: [
        'अंतर्राष्ट्रीय प्रौद्योगिकी शिखर सम्मेलन में भारत के डिजिटल पब्लिक इंफ्रास्ट्रक्चर मॉडल की विशेष सराहना की गई।',
      ],
    },
    category: 'technology',
    categoryLabel: { gu: 'ટેકનોલોજી', en: 'Technology', hi: 'टेक्नोलॉजी' },
    district: 'national',
    districtLabel: { gu: 'રાષ્ટ્રીય', en: 'National', hi: 'राष्ट्रीय' },
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'ડિજિટલ ટેકનોલોજી નેટવર્ક (પ્રતિકાત્મક)',
      en: 'Digital technology network (Representative)',
      hi: 'डिजिटल टेक्नोलॉजी नेटवर्क (प्रतीकात्मक)',
    },
    author: 'National Desk',
    publishedAt: '2026-12-17 07:00 IST',
    readingTimeMin: 3,
    isTrending: true,
    isDemo: true,
  },
  {
    id: '6',
    slug: 'gujarat-inter-university-cricket-championship',
    title: {
      gu: 'ગુજરાત ઇન્ટર-યુનિવર્સિટી ક્રિકેટ ટુર્નામેન્ટમાં વલ્લભ વિદ્યાનગરની ટીમનો શાનદાર વિજય',
      en: 'Vallabh Vidyanagar Team Clinches Victory in Gujarat Inter-University Cricket Championship',
      hi: 'गुजरात इंटर-यूनिवर्सिटी क्रिकेट चैंपियनशिप में वल्लभ विद्यानगर टीम की शानदार जीत',
    },
    excerpt: {
      gu: 'રોમાંચક ફાઇનલ મુકાબલામાં ઉત્કૃષ્ટ બોલિંગ અને બેટિંગના દમ પર ટ્રોફી જીતી.',
      en: 'A clinical all-round performance in the final secured the championship trophy.',
      hi: 'रोमांचक फाइनल मुकाबले में शानदार गेंदबाजी और बल्लेबाजी के दम पर ट्रॉफी जीती।',
    },
    content: {
      gu: [
        'રાજ્ય કક્ષાની ઇન્ટર-યુનિવર્સિટી ક્રિકેટ ટુર્નામેન્ટમાં વલ્લભ વિદ્યાનગરની ટીમે શાનદાર પ્રદર્શન કરીને ચેમ્પિયનશિપ જીતી લીધી છે.',
      ],
      en: [
        'The Vallabh Vidyanagar university cricket squad delivered a commanding performance to lift the state-level championship trophy.',
      ],
      hi: [
        'राज्य स्तरीय इंटर-यूनिवर्सिटी क्रिकेट टूर्नामेंट में वल्लभ विद्यानगर की टीम ने शानदार प्रदर्शन करते हुए खिताब जीत लिया है।',
      ],
    },
    category: 'sports',
    categoryLabel: { gu: 'રમતગમત', en: 'Sports', hi: 'खेल' },
    district: 'anand',
    districtLabel: { gu: 'આણંદ', en: 'Anand', hi: 'आनंद' },
    taluka: 'vallabh-vidyanagar',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'ક્રિકેટ મેદાન (પ્રતિકાત્મક)',
      en: 'Cricket match action (Representative)',
      hi: 'क्रिकेट मैदान (प्रतीकात्मक)',
    },
    author: 'Sports Desk',
    publishedAt: '2026-12-16 19:20 IST',
    readingTimeMin: 2,
    isDemo: true,
  },
  {
    id: '7',
    slug: 'global-climate-summit-clean-tech-pledge',
    title: {
      gu: 'આંતરરાષ્ટ્રીય ક્લાયમેટ સમિટમાં સ્વચ્છ ટેકનોલોજી અને ગ્રીન ફંડિંગ પર મહત્વનો નિર્ણય',
      en: 'Global Climate Summit Announces New Clean-Tech and Green Funding Commitments',
      hi: 'अंतर्राष्ट्रीय जलवायु शिखर सम्मेलन में स्वच्छ तकनीक और ग्रीन फंडिंग पर अहम फैसला',
    },
    excerpt: {
      gu: 'વિકાસશીલ દેશોમાં કાર્બન ઉત્સર્જન ઘટાડવા માટે નવા આંતરરાષ્ટ્રીય સહયોગની જાહેરાત.',
      en: 'New international cooperation frameworks announced to accelerate emissions reduction.',
      hi: 'विकासशील देशों में कार्बन उत्सर्जन कम करने के लिए नए अंतर्राष्ट्रीय सहयोग की घोषणा।',
    },
    content: {
      gu: [
        'વિશ્વના અગ્રણી દેશોના પ્રતિનિધિઓએ સ્વચ્છ ઊર્જા અને ટકાઉ વિકાસ માટે નવા ફંડિંગ પેકેજને મંજૂરી આપી છે.',
      ],
      en: [
        'Delegates from leading economies agreed on new clean-energy financing mechanisms to support sustainable infrastructure.',
      ],
      hi: [
        'प्रमुख देशों के प्रतिनिधियों ने स्वच्छ ऊर्जा और सतत विकास के लिए नए फंडिंग पैकेज को मंजूरी दी है।',
      ],
    },
    category: 'politics',
    categoryLabel: { gu: 'રાજકારણ', en: 'Politics', hi: 'राजनीति' },
    district: 'international',
    districtLabel: { gu: 'આંતરરાષ્ટ્રીય', en: 'International', hi: 'अंतर्राष्ट्रीय' },
    imageUrl: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'આંતરરાષ્ટ્રીય પરિષદ (પ્રતિકાત્મક)',
      en: 'International summit (Representative)',
      hi: 'अंतर्राष्ट्रीय शिखर सम्मेलन (प्रतीकात्मक)',
    },
    author: 'World Desk',
    publishedAt: '2026-12-16 17:10 IST',
    readingTimeMin: 3,
    isDemo: true,
  },
  {
    id: '8',
    slug: 'dakor-kheda-heritage-tourism-corridor',
    title: {
      gu: 'ડાકોર યાત્રાધામમાં પ્રવાસીઓની સુવિધા માટે નવા હેરિટેજ કોરિડોરનું આયોજન',
      en: 'New Heritage Corridor Planned to Enhance Pilgrim Facilities in Dakor, Kheda',
      hi: 'खेड़ा के डाकोर तीर्थधाम में श्रद्धालुओं की सुविधा के लिए नया हेरिटेज कॉरिडोर प्रस्तावित',
    },
    excerpt: {
      gu: 'યાત્રાળુઓ માટે પાર્કિંગ, સ્વચ્છતા અને માર્ગદર્શન કેન્દ્રોની આધુનિક વ્યવસ્થા વિકસાવાશે.',
      en: 'Upgraded parking, sanitation, and visitor guidance centers planned for pilgrims.',
      hi: 'श्रद्धालुओं के लिए पार्किंग, स्वच्छता और मार्गदर्शन केंद्रों की आधुनिक व्यवस्था विकसित की जाएगी।',
    },
    content: {
      gu: [
        'ખેડા જિલ્લાના સુપ્રસિદ્ધ યાત્રાધામ ડાકોર ખાતે આવતા હજારો શ્રદ્ધાળુઓની સુવિધા માટે વિશેષ વિકાસ આયોજન હાથ ધરાયું છે.',
      ],
      en: [
        'Special civic and heritage infrastructure upgrades are being planned for thousands of daily visitors at Dakor in Kheda district.',
      ],
      hi: [
        'खेड़ा जिले के प्रसिद्ध तीर्थधाम डाकोर में आने वाले हजारों श्रद्धालुओं की सुविधा के लिए विशेष विकास योजना तैयार की गई है।',
      ],
    },
    category: 'entertainment',
    categoryLabel: { gu: 'મનોરંજન', en: 'Entertainment', hi: 'मनोरंजन' },
    district: 'kheda',
    districtLabel: { gu: 'ખેડા', en: 'Kheda', hi: 'खेड़ा' },
    taluka: 'dakor',
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
    imageCaption: {
      gu: 'ભારતીય સ્થાપત્ય અને સંસ્કૃતિ (પ્રતિકાત્મક)',
      en: 'Indian heritage architecture (Representative)',
      hi: 'भारतीय विरासत वास्तुकला (प्रतीकात्मक)',
    },
    author: 'Kheda Bureau',
    publishedAt: '2026-12-16 15:00 IST',
    readingTimeMin: 2,
    isDemo: true,
  },
];

export const EPAPER_EDITIONS: EPaperEdition[] = [
  {
    id: 'anand-main',
    date: '2026-12-17',
    edition: { gu: 'આણંદ મુખ્ય આવૃત્તિ', en: 'Anand Main Edition', hi: 'आनंद मुख्य संस्करण' },
    pages: 12,
    coverUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'kheda-nadiad',
    date: '2026-12-17',
    edition: { gu: 'ખેડા - નડીઆદ આવૃત્તિ', en: 'Kheda - Nadiad Edition', hi: 'खेड़ा - नडियाद संस्करण' },
    pages: 10,
    coverUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gujarat-state',
    date: '2026-12-17',
    edition: { gu: 'મારું ગુજરાત આવૃત્તિ', en: 'Maru Gujarat Edition', hi: 'मारु गुजरात संस्करण' },
    pages: 16,
    coverUrl: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=800&q=80',
  },
];
