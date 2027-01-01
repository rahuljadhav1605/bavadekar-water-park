export type Language = 'en' | 'mr';

export type PageKey = 'about' | 'rides' | 'tickets' | 'timings' | 'food' | 'facilities' | 'water' | 'directions' | 'faq';

export interface ParkCard {
  title: string;
  description: string;
  detail?: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
  duration?: string;
  categoryCount?: string;
  maxCapacity?: string;
  descriptionLong?: string;
  address?: string;
  contact?: string;
  about?: string;
  prices?: { label: string; amount: string; note?: string }[];
  included?: string[];
  timings?: string[];
  features?: string[];
  important?: string[];
}

export interface ParkPage {
  title: string;
  sectionTitle?: string;
  eyebrow: string;
  intro: string;
  cards: ParkCard[];
}

export interface SlideText {
  alt: string;
  title: string;
  highlight: string;
  description: string;
}

export interface SiteTranslation {
  pageTitle: string;
  metaDescription: string;
  skip: string;
  homeAria: string;
  logoAlt: string;
  hours: string;
  menu: string;
  closeMenu: string;
  parkPages: string;
  heroLabel: string;
  carouselRole: string;
  explorePark: string;
  carouselControls: string;
  previousSlide: string;
  nextSlide: string;
  showSlide: string;
  scrollToExplore: string;
  welcomeEyebrow: string;
  welcomeTitle: string;
  welcomeHighlight: string;
  welcomeIntro: string;
  natureEyebrow: string;
  natureTitle: string;
  natureDescription: string;
  addressLabel: string;
  address: string;
  features: { title: string; description: string }[];
  ctaEyebrow: string;
  ctaTitle: string;
  ticketsButton: string;
  backHome: string;
  footerTagline: string;
  footerCopyright: string;
  languageLabel: string;
  pageBannerAlt: string;
  menuItems: Record<PageKey, string>;
  slides: SlideText[];
  pages: Record<PageKey, ParkPage>;
}

export const translations: Record<Language, SiteTranslation> = {
  en: {
    pageTitle: 'Bavadekar Water Park — Make a splash',
    metaDescription: 'A full day of slides and splash-worthy memories at Bavadekar Water Park.',
    skip: 'Skip to content',
    homeAria: 'Bavadekar Water Park home',
    logoAlt: 'Bavadekar Water Park',
    hours: 'Open daily · 9:00am–6:00pm',
    menu: 'Menu',
    closeMenu: 'Close menu',
    parkPages: 'Park pages',
    heroLabel: 'BAVADEKAR WATER PARK',
    carouselRole: 'carousel',
    explorePark: 'Book Your Ticket',
    carouselControls: 'Carousel controls',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    showSlide: 'Show slide',
    scrollToExplore: 'Scroll to explore',
    welcomeEyebrow: 'A FULL YEAR OF FUN',
    welcomeTitle: 'Make room for',
    welcomeHighlight: 'water park adventures.',
    welcomeIntro: 'From palm-lined lazy rivers to heart-racing slides, Bavadekar Water Park is your all-day escape for making the best kind of waves.',
    natureEyebrow: 'A GIFT FROM NATURE',
    natureTitle: 'A peaceful place for family moments',
    natureDescription: 'Enjoy natural beauty, clean surroundings, and a calm, refreshing atmosphere—an inviting spot for a family day out.',
    addressLabel: 'FIND US AT',
    address: 'Miraj–Bedag Road, Laxmi Nagar, Bedag',
    features: [
      { title: 'Find your ride', description: 'Big thrills, little splashes, and everything in between.' },
      { title: 'Make it a day', description: 'Pick your pass and get straight to the good stuff.' },
      { title: 'Plan your visit', description: 'Hours, helpful tips, and all the details before you dive in.' },
    ],
    ctaEyebrow: 'SEE YOU IN THE SUN',
    ctaTitle: 'Ready to make a splash?',
    ticketsButton: 'Tickets & offers',
    backHome: '← Back to the park',
    footerTagline: 'Make memories. Get a little wet.',
    footerCopyright: '© 2026 Bavadekar Water Park',
    languageLabel: 'Choose language',
    pageBannerAlt: 'Water slides and pools at a sunny water park',
    menuItems: {
      about: 'About Park', rides: 'Rides', tickets: 'Tickets and Offers', timings: 'Rides Timings',
      food: 'Foods & Beverages', facilities: 'Guest Facilities', water: 'Chlorinated Water', directions: 'How to reach', faq: 'FAQ',
    },
    slides: [
      { alt: 'Bright orange, teal, and purple water slides twisting into a clear pool', title: 'Go with', highlight: 'the Flow', description: 'Grab a tube and drift beneath the palms on a quiet bend of the lazy river.' },
      { alt: 'A colorful children’s splash park with water slides, fountains, and play features', title: 'Dive into', highlight: 'Your Day', description: 'Cool off, stretch out, and make every moment count.' },
      { alt: 'Aerial view of a water park with pools, slides, and colorful play areas', title: 'Chase the', highlight: 'Big Splash', description: 'Bring your crew for a day full of thrilling rides and happy waves.' },
    ],
    pages: {
      about: {
        title: 'About the Park', eyebrow: 'WELCOME TO YOUR HAPPY PLACE', intro: 'Bavadekar Water Park is a refreshing getaway surrounded by natural beauty, a peaceful atmosphere, and fun for the whole family.',
        cards: [
          { title: 'Natural beauty', description: 'Take in the surrounding greenery and refreshing waterfall scenery.' },
          { title: 'A family day out', description: 'Spend quality time together in a welcoming setting for a family outing.' },
          { title: 'Calm, clean surroundings', description: 'Enjoy a peaceful atmosphere and help us keep the park clean and beautiful.' },
        ],
      },
      rides: {
        title: 'Find your ride', eyebrow: 'THRILLS, FLOATS & SPLASHES', intro: 'Pick your pace: hold on for a wild ride, drift beneath the palms, or make a splash close to shore.',
        cards: [
          { title: 'The Big Whoosh', description: 'A twisting, high-speed ride for the brave-at-heart.', detail: 'Thrill level · Big splash', image: 'https://images.pexels.com/photos/31166929/pexels-photo-31166929.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Colorful twisting water slides' },
          { title: 'Lazy Lagoon', description: 'Grab a tube and drift beneath the palms on a quiet bend of the river.', detail: 'Thrill level · Take it easy', image: 'https://images.pexels.com/photos/1291448/pexels-photo-1291448.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Relaxing water park pool and lagoon' },
          { title: 'Little Tides', description: 'A colorful water-play zone with pint-sized slides and gentle sprays.', detail: 'Thrill level · Little splashes', image: 'https://images.pexels.com/photos/39897030/pexels-photo-39897030.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Children enjoying a colorful splash play area' },
          { title: 'Wave Pool', description: 'Make new friends in the shallows or bob along with the waves.', detail: 'Thrill level · Family favorite', image: 'https://images.pexels.com/photos/18320723/pexels-photo-18320723.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Guests enjoying a pool and water attraction' },
          { title: 'Sunset Slides', description: 'Race your crew side by side and see who gets to the bottom first.', detail: 'Thrill level · Fast & fun', image: 'https://images.pexels.com/photos/15756917/pexels-photo-15756917.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Bright water slides under a blue sky' },
          { title: 'Palm Cove', description: 'Take a breather in a calm pool surrounded by tropical greenery.', detail: 'Thrill level · Relax', image: 'https://images.pexels.com/photos/13760398/pexels-photo-13760398.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Serene swimming pool surrounded by greenery' },
        ],
      },
      tickets: {
        title: 'Tickets & offers', sectionTitle: 'Book Your Slot', eyebrow: 'YOUR BEST DAY STARTS HERE', intro: 'Choose a pass for your kind of day. Every ticket includes access to the park and its open attractions.',
        cards: [
          { title: 'GENERAL PACKAGE', description: 'Full Day', detail: 'Above 3.3 ft to 4.6 ft', badge: 'Multi-Price', duration: 'Full Days', categoryCount: '2 Price Categories', maxCapacity: 'No limit', image: 'https://images.pexels.com/photos/31166929/pexels-photo-31166929.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'General package water park view', descriptionLong: 'A complete full-day water park experience with breakfast, unlimited lunch, wave pool, kids activities, play station and family entertainment.', address: 'Bavadekar Water Park, Miraj', contact: '+91 9021553797 / 9284631092', about: 'Bavadekar Water Park is a premium waterpark destination for family outings and group celebrations.', prices: [{ label: 'Adults', amount: '₹1000', note: '9 AM to 6 PM' }, { label: 'Kids', amount: '₹600', note: 'Above 3.3 ft to 4.6 ft' }], included: ['Breakfast (Unlimited)', 'Lunch (Unlimited)', 'Wave Pool', 'Water Slides', 'Kids Water Activity', 'Play Station', 'Rain Dance', 'Swimming Pool'], features: ['Family-friendly activities', 'Clean & well-maintained premises'], important: ['Outside food and beverages are not allowed', 'Dress code is required'] },
          { title: 'SCHOOL TRIP PACKAGE', description: 'Full Day', detail: '', badge: 'Multi-Price', duration: 'Full Day', categoryCount: '6 Price Categories', maxCapacity: 'No limit', image: 'https://images.pexels.com/photos/39897030/pexels-photo-39897030.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'School trip splash zone', descriptionLong: 'Welcome to Bavadekar Water Park. We are delighted to invite your school for a full-day educational and recreational trip with unlimited breakfast, lunch and supervised water activities.', address: 'Bavadekar Water Park, Miraj', contact: '+91 9021553797 / 9284631092', about: 'Bavadekar Water Park offers school groups a complete waterpark, rain dance, play area and dining experience.', prices: [{ label: 'LKG–UKG', amount: '₹450', note: '9 AM to 6 PM' }, { label: '1st–4th', amount: '₹550', note: '9 AM to 6 PM' }, { label: '5th–10th', amount: '₹550', note: '9 AM to 6 PM' }, { label: '11th & Above', amount: '₹750', note: '9 AM to 6 PM' }, { label: 'Moms & Kids', amount: '₹1000', note: '9 AM to 6 PM' }, { label: 'Customized Package', amount: '₹0', note: 'Customized for you' }], included: ['Unlimited breakfast', 'Unlimited lunch', 'Magical Rain Dance', 'Wave Pool', 'Water Slides', 'Kids Play Area', 'Trampoline Park', 'Amusement Train'], features: ['Dress code required', 'Comfortable footwear recommended'], important: ['Proper swimwear is required', 'Outside food and beverages are not allowed', 'Arrival 15 minutes before the session'] },
          { title: 'HALF DAY PACKAGE', description: '3 Hours', detail: '₹500 per person (above 3.3 ft)', badge: 'Water Park', duration: '3 Hours', categoryCount: '2 Price Categories', maxCapacity: 'No limit', image: 'https://images.pexels.com/photos/1291448/pexels-photo-1291448.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Half day water park view', descriptionLong: 'Enjoy a fantastic half-day package with access to all water attractions, slides and pools.', address: 'Bavadekar Water Park, Miraj', contact: '+91 9021553797 / 9284631092', about: 'Bavadekar Water Park & Agro Tourism is the perfect waterpark destination for a shorter family visit.', prices: [{ label: 'Adults', amount: '₹500', note: 'Above 3.3 ft' }, { label: 'Kids', amount: '₹400', note: 'As per height policy' }], timings: ['11:00 AM to 2:00 PM', '3:00 PM to 6:00 PM'], included: ['HALF DAY DHAMAKA PACKAGE', 'Wave Pool', 'Water Slides', 'Rain Dance'], features: ['Vegetarian dining available', 'Lockers available'], important: ['Outside food and beverages are not allowed', 'Proper swimwear is required', 'Lockers are available for rent', 'Please arrive 15 minutes before your session'] },
        ],
      },
      timings: {
        title: 'Rides & timings', eyebrow: 'PLAN YOUR SPLASH', intro: 'The park is open daily from 9:00am to 6:00pm throughout the year. Ride availability may vary with weather and maintenance.',
        cards: [
          { title: 'Park hours', description: 'Open daily, 9:00am–6:00pm.', detail: 'Available year-round' },
          { title: 'Ride sessions', description: 'Most attractions open with the park. Check posted signs on arrival for current queue and session details.', detail: 'Some rides have height requirements' },
          { title: 'Beat the rush', description: 'Arrive near opening for a little more pool time and shorter waits on popular slides.', detail: 'Hours may change on special event days' },
        ],
      },
      food: {
        title: 'Food & beverages', eyebrow: 'REFUEL, THEN RE-FLOAT', intro: 'Take a break from the water with crowd-pleasing bites, cool drinks, and comfortable spots to sit together.',
        cards: [
          { title: 'The Wave Shack', description: 'Burgers, crispy fries, and easy favorites for the whole crew.', detail: 'Poolside · Lunch & snacks' },
          { title: 'Citrus Splash', description: 'Fresh lemonade, fruit coolers, and icy treats for hot afternoons.', detail: 'Drinks · Something sweet' },
          { title: 'Palm Picnic', description: 'Find a table in the shade and enjoy a relaxed break between rides.', detail: 'Seating · Family friendly' },
        ],
      },
      facilities: {
        title: 'Guest facilities', eyebrow: 'HERE FOR THE WHOLE DAY', intro: 'Everything you need to settle in, take a breather, and make your park day comfortable.',
        cards: [
          { title: 'Lockers', description: 'Keep your dry clothes and personal items tucked away while you splash.' },
          { title: 'Changing rooms', description: 'Freshen up before heading home, with family-friendly changing spaces.' },
          { title: 'Cabana corner', description: 'Make a shady home base for your group and take a break between swims.' },
          { title: 'First aid', description: 'Our park team can help you find first-aid support whenever you need it.' },
          { title: 'Accessibility', description: 'Ask a park host for current accessibility information and assistance planning your visit.' },
          { title: 'Lost & found', description: 'Found something or misplaced an item? Visit the guest services desk.' },
        ],
      },
      water: {
        title: 'Water & wellbeing', eyebrow: 'CLEAR, CARED-FOR WATER', intro: 'Our pools and attractions are treated and monitored as part of routine park operations. Please follow posted pool guidance.',
        cards: [
          { title: 'Regular checks', description: 'Water quality is checked throughout the day by trained park staff.' },
          { title: 'Take a quick rinse', description: 'Please use the rinse stations before entering pools and attractions.' },
          { title: 'Swim safe', description: 'Follow lifeguard instructions, posted depth signs, and ride-specific safety guidance.' },
        ],
      },
      directions: {
        title: 'How to reach us', eyebrow: 'COME EXPERIENCE NATURE', intro: 'Visit Bavadekar Water Park at Miraj–Bedag Road, Laxmi Nagar, Bedag. Enjoy the natural scenery and peaceful surroundings.',
        cards: [
          { title: 'Our address', description: 'Miraj–Bedag Road, Laxmi Nagar, Bedag.' },
          { title: 'A family outing', description: 'Bring the family for a refreshing day surrounded by nature.' },
          { title: 'Enjoy and care', description: 'Enjoy the peaceful surroundings and please help keep the area clean.' },
        ],
      },
      faq: {
        title: 'Frequently asked questions', eyebrow: 'GOOD TO KNOW BEFORE YOU GO', intro: 'A few quick answers to help you get set for a fun, easy day at the park.',
        cards: [
          { title: 'What should I bring?', description: 'Bring swimwear, a towel, sunscreen, and anything you need for a comfortable day outdoors. Check park rules before packing food or equipment.' },
          { title: 'Are there height requirements?', description: 'Some rides have height and safety requirements. Please check the posted signs at each attraction and ask a park host if you need help.' },
          { title: 'Can I leave and come back?', description: 'Re-entry policies can depend on the ticket and the day. Confirm the current policy with guest services before leaving the park.' },
          { title: 'What if the weather changes?', description: 'For current operating updates, speak with a park host or contact guest services before your visit.' },
        ],
      },
    },
  },
  mr: {
    pageTitle: 'बावडेकर वॉटर पार्क — धमाल करा!',
    metaDescription: 'बावडेकर वॉटर पार्कमध्ये रोमांचक वॉटर स्लाइड्स आणि अविस्मरणीय आठवणी अनुभवा.',
    skip: 'मुख्य मजकूराकडे जा',
    homeAria: 'बावडेकर वॉटर पार्क मुख्यपृष्ठ',
    logoAlt: 'बावडेकर वॉटर पार्क',
    hours: 'दररोज खुले · सकाळी ९ ते संध्याकाळी ६',
    menu: 'मेनू',
    closeMenu: 'मेनू बंद करा',
    parkPages: 'उद्यानाची पाने',
    heroLabel: 'बावडेकर वॉटर पार्क',
    carouselRole: 'स्लाइड शो',
    explorePark: 'तिकीट बुक करा',
    carouselControls: 'फोटो स्लाइड नियंत्रण',
    previousSlide: 'मागील स्लाइड',
    nextSlide: 'पुढील स्लाइड',
    showSlide: 'स्लाइड दाखवा',
    scrollToExplore: 'पाहण्यासाठी खाली जा',
    welcomeEyebrow: 'संपूर्ण वर्षाची मजा',
    welcomeTitle: 'कुटुंबासोबत',
    welcomeHighlight: 'धम्माल करा!',
    welcomeIntro: 'हिरव्यागार आळशी नदीपासून थरारक वॉटर स्लाइड्सपर्यंत—बावडेकर वॉटर पार्कमध्ये संपूर्ण दिवस मजा, पाणी आणि आठवणींचा!',
    natureEyebrow: 'निसर्गाची अद्भुत देणगी',
    natureTitle: 'निसर्गाच्या सान्निध्यात शांततेचा अनुभव',
    natureDescription: 'निसर्गसौंदर्य, स्वच्छ परिसर आणि प्रसन्न वातावरणाचा आनंद घ्या—कुटुंबासोबत सहलीसाठी उत्तम ठिकाण.',
    addressLabel: 'आमचा पत्ता',
    address: 'मिरज–बेडग रोड, लक्ष्मी नगर, बेडग',
    features: [
      { title: 'तुमची आवडती राइड शोधा', description: 'मोठा थरार, छोट्या उड्या आणि मधल्या सगळ्या मजा.' },
      { title: 'दिवसभराची मजा', description: 'तुमचे तिकीट निवडा आणि थेट धमाल सुरू करा.' },
      { title: 'भेटीचे नियोजन करा', description: 'वेळा, उपयोगी सूचना आणि येण्यापूर्वीची सर्व माहिती.' },
    ],
    ctaEyebrow: 'तुमच्या आजूबाजूची मजा येथे!',
    ctaTitle: 'पाण्यात धमाल करायला तयार?',
    ticketsButton: 'तिकिटे आणि ऑफर्स',
    backHome: '← उद्यानाच्या मुख्यपृष्ठावर',
    footerTagline: 'आठवणी जपा. पाण्यात भिजा!',
    footerCopyright: '© २०२६ बावडेकर वॉटर पार्क',
    languageLabel: 'भाषा निवडा',
    pageBannerAlt: 'उन्हात चमकणाऱ्या वॉटर पार्कमधील स्लाइड्स आणि पूल',
    menuItems: {
      about: 'उद्यानाबद्दल', rides: 'राइड्स', tickets: 'तिकीट आणि ऑफर्स', timings: 'राइड्सच्या वेळा',
      food: 'खाद्यपदार्थ आणि पेये', facilities: 'अतिथी सुविधा', water: 'क्लोरीनयुक्त पाणी', directions: 'कसे याल', faq: 'सामान्य प्रश्न',
    },
    slides: [
      { alt: 'निळ्या स्वच्छ तलावात उतरणाऱ्या रंगीबेरंगी वॉटर स्लाइड्स', title: 'लाटांसोबत', highlight: 'वाहत चला', description: 'ट्यूब घ्या आणि हिरव्यागार झाडांखालून जाणाऱ्या शांत नदीत निवांत तरंगत राहा.' },
      { alt: 'मुलांसाठी रंगीबेरंगी स्प्लॅश पार्क, स्लाइड्स आणि कारंजे', title: 'आजच', highlight: 'पाण्यात बुडी मारा', description: 'थंड पाण्यात मजा करा, निवांत व्हा आणि प्रत्येक क्षणाचा आनंद घ्या.' },
      { alt: 'पूल, स्लाइड्स आणि रंगीबेरंगी खेळाची ठिकाणे असलेले वॉटर पार्क—वरून घेतलेले दृश्य', title: 'मोठ्या', highlight: 'थरारासाठी या', description: 'मित्रमंडळींना सोबत आणा आणि रोमांचक राइड्स व पाण्याच्या मजेत पूर्ण दिवस घालवा.' },
    ],
    pages: {
      about: {
        title: 'उद्यानाबद्दल', eyebrow: 'तुमच्या आनंदाच्या ठिकाणी स्वागत आहे', intro: 'बावडेकर वॉटर पार्क म्हणजे निसर्गसौंदर्य, शांत वातावरण आणि संपूर्ण कुटुंबासाठी आनंददायी सहलीचे ठिकाण.',
        cards: [
          { title: 'निसर्गसौंदर्य', description: 'हिरवाई आणि धबधब्याच्या सुंदर परिसराचा आनंद घ्या.' },
          { title: 'कुटुंबासोबत सहल', description: 'आपल्या कुटुंबासोबत आनंदाचे क्षण घालवण्यासाठी स्वागतार्ह ठिकाण.' },
          { title: 'स्वच्छ आणि शांत परिसर', description: 'प्रसन्न वातावरणाचा आनंद घ्या आणि परिसर स्वच्छ व सुंदर ठेवण्यास मदत करा.' },
        ],
      },
      rides: {
        title: 'तुमची राइड निवडा', eyebrow: 'थरार, तरंग आणि स्प्लॅश', intro: 'तुमच्या आवडीनुसार निवडा: भन्नाट राइडचा थरार घ्या, झाडांखालून निवांत तरंगा किंवा पाण्यात मनसोक्त खेळा.',
        cards: [
          { title: 'द बिग हूश', description: 'धाडसी मनांसाठी वळणावळणाची, वेगवान राइड.', detail: 'थरार · मोठा स्प्लॅश', image: 'https://images.pexels.com/photos/31166929/pexels-photo-31166929.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'रंगीबेरंगी वळणावळणाच्या वॉटर स्लाइड्स' },
          { title: 'लेझी लगून', description: 'ट्यूब घ्या आणि नदीच्या शांत वळणावर झाडांखालून निवांत तरंगा.', detail: 'थरार · निवांत मजा', image: 'https://images.pexels.com/photos/1291448/pexels-photo-1291448.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'वॉटर पार्कतील शांत पूल आणि लगून' },
          { title: 'लिटल टाइड्स', description: 'लहान मुलांसाठी रंगीबेरंगी खेळाचे क्षेत्र, छोट्या स्लाइड्स आणि पाण्याचे फवारे.', detail: 'थरार · छोट्या उड्या', image: 'https://images.pexels.com/photos/39897030/pexels-photo-39897030.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'रंगीबेरंगी स्प्लॅश प्ले क्षेत्रात खेळणारी मुले' },
          { title: 'वेव्ह पूल', description: 'उथळ पाण्यात मित्र बनवा किंवा लाटांवर मजेत डुलत राहा.', detail: 'थरार · कुटुंबाची आवडती', image: 'https://images.pexels.com/photos/18320723/pexels-photo-18320723.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'पूल आणि पाण्यातील आकर्षणाचा आनंद घेतलेले पाहुणे' },
          { title: 'सनसेट स्लाइड्स', description: 'मित्रांसोबत शेजारी शेजारी शर्यत लावा—खाली आधी कोण पोहोचतं ते पाहा.', detail: 'थरार · वेगवान मजा', image: 'https://images.pexels.com/photos/15756917/pexels-photo-15756917.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'निळ्या आकाशाखाली रंगीत वॉटर स्लाइड्स' },
          { title: 'पाम कोव्ह', description: 'हिरव्यागार झाडांनी वेढलेल्या शांत तलावाजवळ थोडा विसावा घ्या.', detail: 'थरार · आराम', image: 'https://images.pexels.com/photos/13760398/pexels-photo-13760398.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'हिरवाईच्या सभोवती शांत पोहण्याचा तलाव' },
        ],
      },
      tickets: {
        title: 'तिकिटे आणि ऑफर्स', sectionTitle: 'तुमचा स्लॉट बुक करा', eyebrow: 'तुमचा सर्वोत्तम दिवस इथून सुरू होतो', intro: 'तुमच्या दिवसासाठी योग्य पास निवडा. प्रत्येक तिकिटात उद्यान आणि सुरू असलेल्या राइड्सचा प्रवेश समाविष्ट आहे.',
        cards: [
          { title: 'सामान्य पॅकेज', description: 'पूर्ण दिवस', detail: '३.३ फूट ते ४.६ फूट उंचीपर्यंत', badge: 'अनेक मूल्ये', duration: 'पूर्ण दिवस', categoryCount: '२ मूल्य वर्ग', maxCapacity: 'मर्यादा नाही', image: 'https://images.pexels.com/photos/31166929/pexels-photo-31166929.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'सामान्य पॅकेज वॉटर पार्क दृश्य', descriptionLong: 'नाश्ता, अमर्याद दुपारचे जेवण, वेव्ह पूल, मुलांसाठी जलखेळ, प्ले स्टेशन आणि कौटुंबिक मनोरंजनासह पूर्ण दिवसाचा वॉटर पार्क अनुभव.', address: 'बावडेकर वॉटर पार्क, मिरज', contact: '+91 9021553797 / 9284631092', about: 'कुटुंबीय सहली आणि गट जल्लोषासाठी बावडेकर वॉटर पार्क एक उत्कृष्ट वॉटर पार्क ठिकाण आहे.', prices: [{ label: 'प्रौढ', amount: '₹1000', note: 'सकाळी ९ ते संध्याकाळी ६' }, { label: 'मुले', amount: '₹600', note: '३.३ फूट ते ४.६ फूट' }], included: ['नाश्ता (अमर्याद)', 'दुपारचे जेवण (अमर्याद)', 'वेव्ह पूल', 'वॉटर स्लाइड्स', 'मुलांसाठी जलखेळ', 'प्ले स्टेशन', 'रेन डान्स', 'स्विमिंग पूल'], features: ['कुटुंबासाठी योग्य उपक्रम', 'स्वच्छ आणि व्यवस्थित परिसर'], important: ['बाहेरचे खाद्यपदार्थ आणि पेये परवानगी नाहीत', 'योग्य पोशाख आवश्यक'] },
          { title: 'स्कूल ट्रिप पॅकेज', description: 'पूर्ण दिवस', detail: '', badge: 'अनेक मूल्ये', duration: 'पूर्ण दिवस', categoryCount: '६ मूल्य वर्ग', maxCapacity: 'मर्यादा नाही', image: 'https://images.pexels.com/photos/39897030/pexels-photo-39897030.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'स्कूल ट्रिप स्प्लॅश क्षेत्र', descriptionLong: 'अमर्याद नाश्ता, दुपारचे जेवण आणि देखरेखीत जल उपक्रमांसह संपूर्ण दिवसाच्या शैक्षणिक व मनोरंजक सहलीसाठी शाळांचे स्वागत.', address: 'बावडेकर वॉटर पार्क, मिरज', contact: '+91 9021553797 / 9284631092', about: 'शालेय गटांसाठी बावडेकर वॉटर पार्कमध्ये वॉटर पार्क, रेन डान्स, खेळाचे क्षेत्र आणि खाद्य सुविधा उपलब्ध आहेत.', prices: [{ label: 'एलकेजी–यूकेजी', amount: '₹450', note: 'सकाळी ९ ते संध्याकाळी ६' }, { label: '१ली–४थी', amount: '₹550', note: 'सकाळी ९ ते संध्याकाळी ६' }, { label: '५वी–१०वी', amount: '₹550', note: 'सकाळी ९ ते संध्याकाळी ६' }, { label: '११वी आणि वर', amount: '₹750', note: 'सकाळी ९ ते संध्याकाळी ६' }, { label: 'आई–मुले', amount: '₹1000', note: 'सकाळी ९ ते संध्याकाळी ६' }, { label: 'सानुकूल पॅकेज', amount: '₹0', note: 'तुमच्यासाठी सानुकूल' }], included: ['अमर्याद नाश्ता', 'अमर्याद दुपारचे जेवण', 'मॅजिकल रेन डान्स', 'वेव्ह पूल', 'वॉटर स्लाइड्स', 'किड्स प्ले एरिया', 'ट्रॅम्पोलिन पार्क'], features: ['योग्य पोशाख आवश्यक', 'आरामदायक चप्पल सुचवली जाते'], important: ['योग्य स्विमवेअर आवश्यक', 'बाहेरचे खाद्यपदार्थ आणि पेये परवानगी नाहीत', 'सेशनच्या १५ मिनिटे आधी पोहोचा'] },
          { title: 'अर्ध-दिवस पॅकेज', description: '३ तास', detail: 'प्रति व्यक्ती ₹500 (३.३ फूट वर)', badge: 'वॉटर पार्क', duration: '३ तास', categoryCount: '२ मूल्य वर्ग', maxCapacity: 'मर्यादा नाही', image: 'https://images.pexels.com/photos/1291448/pexels-photo-1291448.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'अर्ध-दिवस वॉटर पार्क दृश्य', descriptionLong: 'सर्व जल आकर्षणे, स्लाइड्स आणि पूलमध्ये प्रवेशासह छान अर्ध-दिवस पॅकेजचा आनंद घ्या.', address: 'बावडेकर वॉटर पार्क, मिरज', contact: '+91 9021553797 / 9284631092', about: 'कमी वेळ असलेल्या कौटुंबिक भेटीसाठी बावडेकर वॉटर पार्क उत्तम ठिकाण आहे.', prices: [{ label: 'प्रौढ', amount: '₹500', note: '३.३ फूट वर' }, { label: 'मुले', amount: '₹400', note: 'उंचीनुसार पार्क नियम' }], timings: ['सकाळी ११:०० ते दुपारी २:००', 'दुपारी ३:०० ते संध्याकाळी ६:००'], included: ['अर्ध-दिवस धमाका पॅकेज', 'वेव्ह पूल', 'वॉटर स्लाइड्स', 'रेन डान्स'], features: ['शाकाहारी खाद्य सुविधा', 'लॉकर उपलब्ध'], important: ['बाहेरचे खाद्यपदार्थ आणि पेये परवानगी नाहीत', 'योग्य स्विमवेअर आवश्यक', 'लॉकर भाड्याने उपलब्ध', 'सेशनच्या १५ मिनिटे आधी पोहोचा'] },
        ],
      },
      timings: {
        title: 'राइड्सच्या वेळा', eyebrow: 'तुमच्या स्प्लॅशचे नियोजन करा', intro: 'उद्यान वर्षभर दररोज सकाळी ९ ते संध्याकाळी ६ खुले असते. हवामान किंवा देखभालीमुळे काही राइड्सच्या वेळा बदलू शकतात.',
        cards: [
          { title: 'उद्यानाची वेळ', description: 'दररोज खुले, सकाळी ९:०० ते संध्याकाळी ६:००.', detail: 'वर्षभर उपलब्ध' },
          { title: 'राइड्सची वेळ', description: 'बहुतेक राइड्स उद्यान सुरू होताच सुरू होतात. रांगेची आणि सत्रांची ताजी माहिती प्रवेशाजवळील फलकांवर पाहा.', detail: 'काही राइड्ससाठी उंचीची अट आहे' },
          { title: 'गर्दी टाळा', description: 'उद्यान उघडताच या—पूलमध्ये अधिक वेळ आणि लोकप्रिय स्लाइड्ससाठी कमी प्रतीक्षा.', detail: 'विशेष कार्यक्रमांच्या दिवशी वेळा बदलू शकतात' },
        ],
      },
      food: {
        title: 'खाद्यपदार्थ आणि पेये', eyebrow: 'ऊर्जा घ्या, पुन्हा तरंगायला जा', intro: 'पाण्यातील मजेतून थोडा विराम घ्या—चविष्ट खाऊ, थंड पेये आणि सगळ्यांसोबत आरामात बसण्यासाठी सोईच्या जागा तुमची वाट पाहत आहेत.',
        cards: [
          { title: 'द वेव्ह शॅक', description: 'बर्गर, कुरकुरीत फ्राइज आणि संपूर्ण कुटुंबासाठी आवडते पदार्थ.', detail: 'पूलजवळ · दुपारचे जेवण आणि स्नॅक्स' },
          { title: 'सिट्रस स्प्लॅश', description: 'ताजे लिंबूपाणी, फळांचे थंड पेय आणि गारेगार पदार्थ.', detail: 'पेये · गोड खाऊ' },
          { title: 'पाम पिकनिक', description: 'सावलीत टेबल शोधा आणि राइड्सच्या मध्ये निवांत विश्रांती घ्या.', detail: 'बसण्याची जागा · कुटुंबासाठी योग्य' },
        ],
      },
      facilities: {
        title: 'अतिथी सुविधा', eyebrow: 'संपूर्ण दिवसासाठी सोयी', intro: 'आरामात स्थिर व्हा, थोडा विसावा घ्या आणि उद्यानातील दिवस अधिक सुखकर बनवा.',
        cards: [
          { title: 'लॉकर', description: 'तुमचे कोरडे कपडे आणि वैयक्तिक वस्तू सुरक्षित ठेवा.' },
          { title: 'कपडे बदलण्याची खोली', description: 'घरी जाण्यापूर्वी ताजेतवाने व्हा—कुटुंबासाठी सोयीस्कर बदलण्याच्या जागा उपलब्ध आहेत.' },
          { title: 'कॅबाना कॉर्नर', description: 'तुमच्या समूहासाठी सावलीची जागा ठरवा आणि पोहण्याच्या मध्ये विश्रांती घ्या.' },
          { title: 'प्रथमोपचार', description: 'प्रथमोपचारासाठी मदत हवी असल्यास उद्यानातील कर्मचारी मार्गदर्शन करतील.' },
          { title: 'सर्वांसाठी सुविधा', description: 'प्रवेशयोग्यता आणि भेटीच्या नियोजनासाठी उद्यानातील कर्मचाऱ्यांशी बोला.' },
          { title: 'हरवले-सापडले', description: 'एखादी वस्तू सापडली किंवा हरवली? अतिथी सेवा कक्षाला भेट द्या.' },
        ],
      },
      water: {
        title: 'पाणी आणि सुरक्षितता', eyebrow: 'स्वच्छ, नियमित तपासलेले पाणी', intro: 'उद्यानाच्या नियमित व्यवस्थापनाचा भाग म्हणून पूल आणि राइड्समधील पाण्यावर प्रक्रिया व तपासणी केली जाते. कृपया फलकांवरील सूचनांचे पालन करा.',
        cards: [
          { title: 'नियमित तपासणी', description: 'प्रशिक्षित कर्मचारी दिवसभर पाण्याच्या गुणवत्तेची तपासणी करतात.' },
          { title: 'आधी स्वच्छ धुवा', description: 'पूल किंवा राइडमध्ये जाण्यापूर्वी कृपया शॉवरचा वापर करा.' },
          { title: 'सुरक्षित पोहणे', description: 'जीवरक्षकांच्या सूचना, खोलीचे फलक आणि प्रत्येक राइडचे सुरक्षा नियम पाळा.' },
        ],
      },
      directions: {
        title: 'इथे कसे याल', eyebrow: 'निसर्गाच्या सान्निध्यात या', intro: 'बावडेकर वॉटर पार्कला भेट द्या: मिरज–बेडग रोड, लक्ष्मी नगर, बेडग. निसर्गसौंदर्य आणि शांत परिसराचा आनंद घ्या.',
        cards: [
          { title: 'आमचा पत्ता', description: 'मिरज–बेडग रोड, लक्ष्मी नगर, बेडग.' },
          { title: 'कुटुंबासोबत सहल', description: 'निसर्गाच्या सान्निध्यात कुटुंबासोबत ताजेतवाने करणारा दिवस घालवा.' },
          { title: 'आनंद घ्या, काळजी घ्या', description: 'शांत परिसराचा आनंद घ्या आणि स्वच्छता राखण्यास मदत करा.' },
        ],
      },
      faq: {
        title: 'नेहमीचे प्रश्न', eyebrow: 'येण्यापूर्वी जाणून घ्या', intro: 'उद्यानातील मजेदार आणि सोपा दिवस सुरू करण्यासाठी काही झटपट उत्तरे.',
        cards: [
          { title: 'काय आणावे?', description: 'पोहण्याचे कपडे, टॉवेल, सनस्क्रीन आणि बाहेरचा दिवस आरामात घालवण्यासाठी आवश्यक वस्तू आणा. खाण्याचे पदार्थ किंवा उपकरणे आणण्यापूर्वी उद्यानाचे नियम तपासा.' },
          { title: 'राइड्ससाठी उंचीची अट आहे का?', description: 'काही राइड्ससाठी उंची आणि सुरक्षिततेच्या अटी आहेत. प्रत्येक राइडजवळील फलक तपासा किंवा कर्मचाऱ्यांची मदत घ्या.' },
          { title: 'बाहेर जाऊन परत येता येईल का?', description: 'पुन्हा प्रवेशाची परवानगी तिकीट आणि त्या दिवसाच्या नियमांवर अवलंबून असू शकते. बाहेर जाण्यापूर्वी अतिथी सेवा कक्षात खात्री करा.' },
          { title: 'हवामान बदलल्यास काय?', description: 'सध्याच्या वेळापत्रकासाठी भेटीपूर्वी उद्यानातील कर्मचाऱ्यांशी बोला किंवा अतिथी सेवेशी संपर्क साधा.' },
        ],
      },
    },
  },
};
