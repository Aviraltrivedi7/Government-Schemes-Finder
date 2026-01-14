import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Welcome Screen
      "welcome.title": "Government Schemes Finder",
      "welcome.subtitle": "Discover government schemes tailored for you",
      "welcome.schemes": "Curated Schemes",
      "welcome.coverage": "Central & State",
      "welcome.free": "Free & Confidential",
      "welcome.start": "Start",
      
      // Language
      "language": "Language",
      "english": "English",
      "hindi": "हिन्दी",
      
      // Profile Form
      "profile.title": "Complete Your Profile",
      "profile.step": "Step {{current}} of {{total}}: {{name}}",
      "profile.basicInfo": "Basic Info",
      "profile.categoryInfo": "Category Info",
      "profile.specialStatus": "Special Status",
      "profile.age": "Age",
      "profile.ageHelper": "Enter your age in years",
      "profile.state": "State",
      "profile.stateHelper": "Select your state of residence",
      "profile.caste": "Caste Category",
      "profile.income": "Annual Income (₹)",
      "profile.incomeHelper": "Enter your annual income in INR",
      "profile.occupation": "Occupation",
      "profile.gender": "Gender",
      "profile.student": "Are you a student?",
      "profile.farmer": "Are you a farmer?",
      "profile.disabled": "Do you have a disability?",
      "profile.disabilityPercent": "Disability Percentage",
      "profile.next": "Next",
      "profile.back": "Back",
      "profile.submit": "Find My Schemes",
      "profile.loadedSaved": "We pre-filled your last saved details. You can update anything.",
      
      // Caste Categories
      "caste.general": "General",
      "caste.obc": "OBC",
      "caste.sc": "SC",
      "caste.st": "ST",
      "caste.ews": "EWS",
      "caste.other": "Other",
      
      // Occupations
      "occupation.farmer": "Farmer",
      "occupation.student": "Student",
      "occupation.unemployed": "Unemployed",
      "occupation.employee": "Employee",
      "occupation.business": "Business Owner",
      "occupation.housewife": "Housewife",
      "occupation.retired": "Retired",
      "occupation.selfEmployed": "Self-Employed",
      "occupation.government": "Government Employee",
      "occupation.other": "Other",
      
      // Gender
      "gender.male": "Male",
      "gender.female": "Female",
      "gender.other": "Other",
      
      // Results
      "results.title": "{{count}} Schemes Match Your Profile",
      "results.topMatches": "Top Matches for You",
      "results.additionalSchemes": "Additional Schemes",
      "results.noResults": "No matching schemes found. Try updating your profile.",
      "results.viewDetails": "View Details",
      "results.score": "Match Score",
      "results.needHelp": "Need Help?",
      "results.filtersTitle": "Refine Your Results",
      "results.filterLevel": "Scheme Level",
      "results.filterLevelAll": "All schemes",
      "results.filterLevelCentral": "Central schemes",
      "results.filterLevelState": "State schemes",
      "results.filterMinScore": "Minimum match score",
      "results.sortBy": "Sort by",
      "results.sortByScore": "Score (high to low)",
      "results.sortByName": "Name (A-Z)",
      "results.sortByCategory": "Category",
      "results.whyThisMatches": "Why this scheme is a good match for you",
      "results.editProfile": "Edit profile",
      "results.resetFilters": "Reset",
      "results.topTierBadge": "Top match",
      
      // Scheme Details
      "details.benefits": "Benefits",
      "details.eligibility": "Eligibility Criteria",
      "details.documents": "Required Documents",
      "details.howToApply": "How to Apply",
      "details.applyNow": "Apply Online",
      "details.backToResults": "Back to Results",
      "details.downloadPDF": "Download PDF",
      "details.shareWhatsapp": "Share on WhatsApp",
      "details.whyThisMatches": "Why this scheme matches you",
      "details.matchSummary": "You are a good fit for this scheme (score {{score}}/100) because:",
      "details.matchParagraph": "You are eligible for this scheme because {{reasons}}. Your match score is {{score}}/100.",
      "details.viewHighlights": "Highlights",
      "details.viewParagraph": "Detailed explanation",
      "details.tierLabel": "Eligibility tier",
      
      // Match factor labels
      "match.age_match": "your age falls within the scheme's age range",
      "match.income_match": "your income is within the allowed limit",
      "match.caste_match": "your caste category is eligible",
      "match.occupation_match": "your occupation matches the target group",
      "match.state_match": "the scheme is available in your state",
      "match.student_status": "you are a student, which this scheme supports",
      "match.farmer_status": "you are a farmer, which this scheme supports",
      "match.disability_status": "you are a person with a disability, which this scheme supports",
      
      // Chatbot
      "chat.title": "Need Help?",
      "chat.placeholder": "Ask your question...",
      "chat.send": "Send",
      "chat.quickActions": "Quick Actions",
      "chat.eligibility": "Am I eligible?",
      "chat.documents": "Required documents?",
      "chat.howToApply": "How to apply?",
      
      // Categories
      "category.healthcare": "Healthcare",
      "category.agriculture": "Agriculture",
      "category.education": "Education",
      "category.employment": "Employment",
      "category.housing": "Housing",
      "category.financial": "Financial Inclusion",
      "category.skill": "Skill Development",
      "category.insurance": "Insurance",
      "category.energy": "Energy",
      
      // States
      "state.up": "Uttar Pradesh",
      "state.maharashtra": "Maharashtra",
      "state.karnataka": "Karnataka",
      "state.tamilnadu": "Tamil Nadu",
      "state.westbengal": "West Bengal",
      "state.rajasthan": "Rajasthan",
      "state.gujarat": "Gujarat",
      "state.bihar": "Bihar",
      "state.mp": "Madhya Pradesh",
      "state.delhi": "Delhi",
      
      // Validation
      "validation.required": "This field is required",
      "validation.ageRange": "Age must be between 0 and 120",
      "validation.incomeMin": "Income must be a positive number",
      
      // Common
      "loading": "Loading...",
      "error": "An error occurred",
      "tryAgain": "Try Again"
    }
  },
  hi: {
    translation: {
      // Welcome Screen
      "welcome.title": "सरकारी योजना खोजक",
      "welcome.subtitle": "अपने लिए बनाई गई सरकारी योजनाओं की खोज करें",
      "welcome.schemes": "चुनी हुई योजनाएँ",
      "welcome.coverage": "केंद्र और राज्य",
      "welcome.free": "मुफ्त और गोपनीय",
      "welcome.start": "शुरू करें",
      
      // Language
      "language": "भाषा",
      "english": "English",
      "hindi": "हिन्दी",
      
      // Profile Form
      "profile.title": "अपनी जानकारी भरें",
      "profile.step": "चरण {{current}} में से {{total}}: {{name}}",
      "profile.basicInfo": "मूल जानकारी",
      "profile.categoryInfo": "श्रेणी जानकारी",
      "profile.specialStatus": "विशेष स्थिति",
      "profile.age": "आयु",
      "profile.ageHelper": "अपनी आयु वर्षों में दर्ज करें",
      "profile.state": "राज्य",
      "profile.stateHelper": "अपने निवास का राज्य चुनें",
      "profile.caste": "जाति श्रेणी",
      "profile.income": "वार्षिक आय (₹)",
      "profile.incomeHelper": "अपनी वार्षिक आय INR में दर्ज करें",
      "profile.occupation": "व्यवसाय",
      "profile.gender": "लिंग",
      "profile.student": "क्या आप छात्र हैं?",
      "profile.farmer": "क्या आप किसान हैं?",
      "profile.disabled": "क्या आपको कोई विकलांगता है?",
      "profile.disabilityPercent": "विकलांगता प्रतिशत",
      "profile.next": "अगला",
      "profile.back": "पिछला",
      "profile.submit": "मेरी योजनाएँ खोजें",
      "profile.loadedSaved": "हमने आपकी पिछली सहेजी गई जानकारी भर दी है। आप इसे बदल सकते हैं।",
      
      // Caste Categories
      "caste.general": "सामान्य",
      "caste.obc": "OBC",
      "caste.sc": "SC",
      "caste.st": "ST",
      "caste.ews": "EWS",
      "caste.other": "अन्य",
      
      // Occupations
      "occupation.farmer": "किसान",
      "occupation.student": "छात्र",
      "occupation.unemployed": "बेरोजगार",
      "occupation.employee": "कर्मचारी",
      "occupation.business": "व्यवसाय स्वामी",
      "occupation.housewife": "गृहिणी",
      "occupation.retired": "सेवानिवृत्त",
      "occupation.selfEmployed": "स्व-रोजगार",
      "occupation.government": "सरकारी कर्मचारी",
      "occupation.other": "अन्य",
      
      // Gender
      "gender.male": "पुरुष",
      "gender.female": "महिला",
      "gender.other": "अन्य",
      
      // Results
      "results.title": "{{count}} योजनाएँ आपके लिए उपयुक्त हैं",
      "results.topMatches": "आपके लिए सर्वश्रेष्ठ योजनाएँ",
      "results.additionalSchemes": "अतिरिक्त योजनाएँ",
      "results.noResults": "कोई मिलान योजना नहीं मिली। अपनी प्रोफ़ाइल अपडेट करने का प्रयास करें।",
      "results.viewDetails": "विवरण देखें",
      "results.score": "मिलान स्कोर",
      "results.needHelp": "सहायता चाहिए?",
      "results.filtersTitle": "अपने परिणाम सुधारें",
      "results.filterLevel": "योजना स्तर",
      "results.filterLevelAll": "सभी योजनाएँ",
      "results.filterLevelCentral": "केंद्रीय योजनाएँ",
      "results.filterLevelState": "राज्य योजनाएँ",
      "results.filterMinScore": "न्यूनतम मिलान स्कोर",
      "results.sortBy": "क्रमबद्ध करें",
      "results.sortByScore": "स्कोर (उच्च से निम्न)",
      "results.sortByName": "नाम (A-Z)",
      "results.sortByCategory": "श्रेणी",
      "results.whyThisMatches": "यह योजना आपके लिए क्यों सही बैठती है",
      "results.editProfile": "प्रोफ़ाइल बदलें",
      "results.resetFilters": "रीसेट",
      "results.topTierBadge": "शीर्ष मिलान",
      
      // Scheme Details
      "details.benefits": "लाभ",
      "details.eligibility": "पात्रता मानदंड",
      "details.documents": "आवश्यक दस्तावेज़",
      "details.howToApply": "आवेदन कैसे करें",
      "details.applyNow": "ऑनलाइन आवेदन करें",
      "details.backToResults": "परिणामों पर वापस जाएं",
      "details.downloadPDF": "PDF डाउनलोड करें",
      "details.shareWhatsapp": "WhatsApp पर साझा करें",
      "details.whyThisMatches": "यह योजना आपके लिए क्यों उपयुक्त है",
      "details.matchSummary": "यह योजना आपके लिए अच्छी है (स्कोर {{score}}/100) क्योंकि:",
      "details.matchParagraph": "आप इस योजना के लिए इसलिए पात्र हैं क्योंकि {{reasons}}। आपका मिलान स्कोर {{score}}/100 है।",
      "details.viewHighlights": "मुख्य बिंदु",
      "details.viewParagraph": "विस्तृत कारण",
      "details.tierLabel": "योग्यता स्तर",
      
      // Match factor labels
      "match.age_match": "आपकी आयु इस योजना की आयु सीमा के भीतर है",
      "match.income_match": "आपकी आय अनुमत सीमा के भीतर रखी गई है",
      "match.caste_match": "आपकी जाति श्रेणी इस योजना में पात्र मानी गई है",
      "match.occupation_match": "आपका व्यवसाय इस योजना के लक्ष्य समूह में आता है",
      "match.state_match": "यह योजना आपके राज्य में उपलब्ध है",
      "match.student_status": "आप छात्र हैं और योजना छात्रों के लिए बनी है",
      "match.farmer_status": "आप किसान हैं और योजना किसानों के लिए बनी है",
      "match.disability_status": "आपको विकलांगता है और योजना ऐसे लाभ प्रदान करती है",
      
      // Chatbot
      "chat.title": "सहायता चाहिए?",
      "chat.placeholder": "अपना प्रश्न पूछें...",
      "chat.send": "भेजें",
      "chat.quickActions": "त्वरित क्रियाएँ",
      "chat.eligibility": "क्या मैं पात्र हूँ?",
      "chat.documents": "आवश्यक दस्तावेज़?",
      "chat.howToApply": "आवेदन कैसे करें?",
      
      // Categories
      "category.healthcare": "स्वास्थ्य",
      "category.agriculture": "कृषि",
      "category.education": "शिक्षा",
      "category.employment": "रोजगार",
      "category.housing": "आवास",
      "category.financial": "वित्तीय समावेशन",
      "category.skill": "कौशल विकास",
      "category.insurance": "बीमा",
      "category.energy": "ऊर्जा",
      
      // States
      "state.up": "उत्तर प्रदेश",
      "state.maharashtra": "महाराष्ट्र",
      "state.karnataka": "कर्नाटक",
      "state.tamilnadu": "तमिलनाडु",
      "state.westbengal": "पश्चिम बंगाल",
      "state.rajasthan": "राजस्थान",
      "state.gujarat": "गुजरात",
      "state.bihar": "बिहार",
      "state.mp": "मध्य प्रदेश",
      "state.delhi": "दिल्ली",
      
      // Validation
      "validation.required": "यह फ़ील्ड आवश्यक है",
      "validation.ageRange": "आयु 0 और 120 के बीच होनी चाहिए",
      "validation.incomeMin": "आय एक सकारात्मक संख्या होनी चाहिए",
      
      // Common
      "loading": "लोड हो रहा है...",
      "error": "एक त्रुटि हुई",
      "tryAgain": "पुन: प्रयास करें"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
