import { CategoryInfo, DistrictInfo, Language } from '../types/news';

export const DISTRICTS: DistrictInfo[] = [
  {
    slug: 'anand',
    name: { gu: 'આણંદ', en: 'Anand', hi: 'आनंद' },
    talukas: [
      { slug: 'vallabh-vidyanagar', name: { gu: 'વલ્લભ વિદ્યાનગર', en: 'Vallabh Vidyanagar', hi: 'वल्लभ विद्यानगर' } },
      { slug: 'karamsad', name: { gu: 'કરમસદ', en: 'Karamsad', hi: 'करमसद' } },
      { slug: 'borsad', name: { gu: 'બોરસદ', en: 'Borsad', hi: 'बोरसद' } },
      { slug: 'petlad', name: { gu: 'પેટલાદ', en: 'Petlad', hi: 'पेटलाद' } },
      { slug: 'khambhat', name: { gu: 'ખંભાત', en: 'Khambhat', hi: 'खंभात' } },
      { slug: 'umreth', name: { gu: 'ઉમરેઠ', en: 'Umreth', hi: 'उमरेठ' } },
      { slug: 'sojitra', name: { gu: 'સોજિત્રા', en: 'Sojitra', hi: 'सोजित्रा' } },
      { slug: 'anklav', name: { gu: 'આંકલાવ', en: 'Anklav', hi: 'आंकलाव' } },
    ],
  },
  {
    slug: 'kheda',
    name: { gu: 'ખેડા', en: 'Kheda', hi: 'खेड़ा' },
    talukas: [
      { slug: 'nadiad', name: { gu: 'નડીઆદ', en: 'Nadiad', hi: 'नडियाद' } },
      { slug: 'kapadvanj', name: { gu: 'કપડવંજ', en: 'Kapadvanj', hi: 'कपड़वंज' } },
      { slug: 'dakor', name: { gu: 'ડાકોર', en: 'Dakor', hi: 'डाकोर' } },
      { slug: 'mahemdavad', name: { gu: 'મહેમદવાદ', en: 'Mahemdavad', hi: 'महेमदाबाद' } },
      { slug: 'matar', name: { gu: 'માતર', en: 'Matar', hi: 'मातर' } },
    ],
  },
  {
    slug: 'ahmedabad',
    name: { gu: 'અમદાવાદ', en: 'Ahmedabad', hi: 'अहमदाबाद' },
    talukas: [],
  },
  {
    slug: 'vadodara',
    name: { gu: 'વડોદરા', en: 'Vadodara', hi: 'वडोदरा' },
    talukas: [],
  },
  {
    slug: 'surat',
    name: { gu: 'સુરત', en: 'Surat', hi: 'सूरत' },
    talukas: [],
  },
  {
    slug: 'rajkot',
    name: { gu: 'રાજકોટ', en: 'Rajkot', hi: 'राजकोट' },
    talukas: [],
  },
];

export const CATEGORIES: CategoryInfo[] = [
  { slug: 'politics', name: { gu: 'રાજકારણ', en: 'Politics', hi: 'राजनीति' } },
  { slug: 'business', name: { gu: 'વ્યાપાર', en: 'Business', hi: 'व्यापार' } },
  { slug: 'sports', name: { gu: 'રમતગમત', en: 'Sports', hi: 'खेल' } },
  { slug: 'education', name: { gu: 'શિક્ષણ', en: 'Education', hi: 'शिक्षा' } },
  { slug: 'technology', name: { gu: 'ટેકનોલોજી', en: 'Technology', hi: 'टेक्नोलॉजी' } },
  { slug: 'entertainment', name: { gu: 'મનોરંજન', en: 'Entertainment', hi: 'मनोरंजन' } },
  { slug: 'local', name: { gu: 'સ્થાનિક સમાચાર', en: 'Local News', hi: 'स्थानीय समाचार' } },
];

export const UI_TEXT: Record<
  Language,
  {
    tagline: string;
    breaking: string;
    epaper: string;
    searchPlaceholder: string;
    search: string;
    home: string;
    districts: string;
    categories: string;
    national: string;
    international: string;
    about: string;
    contact: string;
    trending: string;
    latestNews: string;
    anandNews: string;
    khedaNews: string;
    maruGujarat: string;
    readMore: string;
    viewAll: string;
    minRead: string;
    shareArticle: string;
    relatedNews: string;
    backToHome: string;
    allTalukas: string;
    noResults: string;
    tryAnotherKeyword: string;
    epaperTitle: string;
    epaperSubtitle: string;
    readNewspaper: string;
    downloadPdf: string;
    selectDate: string;
    demoNotice: string;
    footerBio: string;
    quickLinks: string;
    followUs: string;
    rightsReserved: string;
    sendMessage: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    formSuccess: string;
  }
> = {
  gu: {
    tagline: 'હિમ્મત અમારી • ધબકાર તમારો',
    breaking: 'બ્રેકિંગ ન્યૂઝ',
    epaper: 'ઈ-પેપર',
    searchPlaceholder: 'સમાચાર, જિલ્લો અથવા વિષય શોધો...',
    search: 'શોધો',
    home: 'હોમ',
    districts: 'જિલ્લા',
    categories: 'વિભાગો',
    national: 'રાષ્ટ્રીય',
    international: 'આંતરરાષ્ટ્રીય',
    about: 'અમારા વિશે',
    contact: 'સંપર્ક',
    trending: 'ટ્રેન્ડિંગ ન્યૂઝ',
    latestNews: 'તાજા સમાચાર',
    anandNews: 'આણંદ સમાચાર',
    khedaNews: 'ખેડા સમાચાર',
    maruGujarat: 'મારું ગુજરાત',
    readMore: 'વધુ વાંચો',
    viewAll: 'બધું જુઓ',
    minRead: 'મિનિટ વાંચન',
    shareArticle: 'આ સમાચાર શેર કરો',
    relatedNews: 'સંબંધિત સમાચાર',
    backToHome: 'હોમ પર પાછા જાઓ',
    allTalukas: 'બધા તાલુકા',
    noResults: 'કોઈ સમાચાર મળ્યા નથી',
    tryAnotherKeyword: 'કૃપા કરીને અન્ય શબ્દ અથવા જિલ્લો પસંદ કરીને ફરી પ્રયાસ કરો.',
    epaperTitle: 'અર્બન ગુજરાત ઈ-પેપર',
    epaperSubtitle: 'આજનું ડિજિટલ અખબાર વાંચો અને ડાઉનલોડ કરો',
    readNewspaper: 'અખબાર વાંચો',
    downloadPdf: 'PDF ડાઉનલોડ',
    selectDate: 'તારીખ પસંદ કરો',
    demoNotice: 'નોંધ: આ રીડિઝાઇન પૂર્વાવલોકન માટે ડેમો સમાચાર સામગ્રી દર્શાવવામાં આવી છે.',
    footerBio: 'અર્બન ગુજરાત — આણંદ, ખેડા અને સમગ્ર ગુજરાતના વિશ્વસનીય, નિષ્પક્ષ અને ઝડપી ડિજિટલ સમાચાર.',
    quickLinks: 'ઝડપી લિંક્સ',
    followUs: 'અમને ફોલો કરો',
    rightsReserved: '© 2026 Urban Gujarat News. સર્વ હક સ્વાધીન.',
    sendMessage: 'સંદેશ મોકલો',
    nameLabel: 'તમારું નામ',
    emailLabel: 'ઈમેલ સરનામું',
    subjectLabel: 'વિષય',
    messageLabel: 'સંદેશ',
    formSuccess: 'આભાર! તમારો સંદેશ સફળતાપૂર્વક પ્રાપ્ત થયો છે.',
  },
  en: {
    tagline: 'Our Courage • Your Heartbeat',
    breaking: 'Breaking News',
    epaper: 'E-Paper',
    searchPlaceholder: 'Search news, district, or topic...',
    search: 'Search',
    home: 'Home',
    districts: 'Districts',
    categories: 'Categories',
    national: 'National',
    international: 'International',
    about: 'About Us',
    contact: 'Contact Us',
    trending: 'Trending News',
    latestNews: 'Latest News',
    anandNews: 'Anand News',
    khedaNews: 'Kheda News',
    maruGujarat: 'Maru Gujarat',
    readMore: 'Read More',
    viewAll: 'View All',
    minRead: 'min read',
    shareArticle: 'Share this article',
    relatedNews: 'Related News',
    backToHome: 'Back to Home',
    allTalukas: 'All Talukas',
    noResults: 'No articles found',
    tryAnotherKeyword: 'Try searching with another keyword or selecting a different filter.',
    epaperTitle: 'Urban Gujarat E-Paper',
    epaperSubtitle: 'Read and download today’s digital newspaper edition',
    readNewspaper: 'Read Newspaper',
    downloadPdf: 'Download PDF',
    selectDate: 'Select Date',
    demoNotice: 'Note: Demonstration news content is displayed for this redesign preview.',
    footerBio: 'Urban Gujarat — Trusted, independent, and fast digital journalism from Anand, Kheda, and across Gujarat.',
    quickLinks: 'Quick Links',
    followUs: 'Follow Us',
    rightsReserved: '© 2026 Urban Gujarat News. All rights reserved.',
    sendMessage: 'Send Message',
    nameLabel: 'Your Name',
    emailLabel: 'Email Address',
    subjectLabel: 'Subject',
    messageLabel: 'Message',
    formSuccess: 'Thank you! Your message has been received.',
  },
  hi: {
    tagline: 'हिम्मत हमारी • धड़कन आपकी',
    breaking: 'ब्रेकिंग न्यूज़',
    epaper: 'ई-पेपर',
    searchPlaceholder: 'समाचार, जिला या विषय खोजें...',
    search: 'खोजें',
    home: 'होम',
    districts: 'जिले',
    categories: 'श्रेणियाँ',
    national: 'राष्ट्रीय',
    international: 'अंतर्राष्ट्रीय',
    about: 'हमारे बारे में',
    contact: 'संपर्क करें',
    trending: 'ट्रेंडिंग न्यूज़',
    latestNews: 'ताज़ा समाचार',
    anandNews: 'आनंद समाचार',
    khedaNews: 'खेड़ा समाचार',
    maruGujarat: 'मारु गुजरात',
    readMore: 'और पढ़ें',
    viewAll: 'सभी देखें',
    minRead: 'मिनट पढ़ें',
    shareArticle: 'इस समाचार को साझा करें',
    relatedNews: 'संबंधित समाचार',
    backToHome: 'होम पर वापस जाएं',
    allTalukas: 'सभी तालुका',
    noResults: 'कोई समाचार नहीं मिला',
    tryAnotherKeyword: 'कृपया किसी अन्य शब्द या फ़िल्टर के साथ पुनः प्रयास करें।',
    epaperTitle: 'अर्बन गुजरात ई-पेपर',
    epaperSubtitle: 'आज का डिजिटल समाचार पत्र पढ़ें और डाउनलोड करें',
    readNewspaper: 'अखबार पढ़ें',
    downloadPdf: 'PDF डाउनलोड करें',
    selectDate: 'तारीख चुनें',
    demoNotice: 'नोट: इस रीडिज़ाइन पूर्वावलोकन के लिए डेमो समाचार सामग्री दिखाई गई है।',
    footerBio: 'अर्बन गुजरात — आनंद, खेड़ा और पूरे गुजरात की विश्वसनीय, निष्पक्ष और तेज़ डिजिटल पत्रकारिता।',
    quickLinks: 'त्वरित लिंक',
    followUs: 'हमें फॉलो करें',
    rightsReserved: '© 2026 Urban Gujarat News. सर्वाधिकार सुरक्षित।',
    sendMessage: 'संदेश भेजें',
    nameLabel: 'आपका नाम',
    emailLabel: 'ईमेल पता',
    subjectLabel: 'विषय',
    messageLabel: 'संदेश',
    formSuccess: 'धन्यवाद! आपका संदेश सफलतापूर्वक प्राप्त हो गया है।',
  },
};
