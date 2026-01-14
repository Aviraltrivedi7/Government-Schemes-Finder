import React, { useState, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import { UserProfile } from '../App'

interface ChatbotProps {
  onClose: () => void
  language: string
  userProfile?: UserProfile | null
}

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

type ChatLanguage = 'en' | 'hi'

const getLocalAnswer = (question: string, language: ChatLanguage): string => {
  const faqs = {
    en: [
      {
        keywords: ['eligible', 'eligibility', 'qualify'],
        answer:
          'To check your eligibility, please complete your profile with accurate information including age, income, caste category, and occupation. Our system will match you with relevant schemes based on your profile.'
      },
      {
        keywords: ['documents', 'required', 'papers'],
        answer:
          'Common documents required include: Aadhaar Card, Income Certificate, Caste Certificate (if applicable), Bank Account details, and Educational Certificates. Specific requirements vary by scheme.'
      },
      {
        keywords: ['apply', 'application', 'how to'],
        answer:
          'Each scheme has its own application process. After viewing your matched schemes, click on any scheme to see detailed application steps and portal links. Most schemes can be applied online through their respective portals.'
      },
      {
        keywords: ['pmjay', 'ayushman', 'health'],
        answer:
          'PM-JAY provides ₹5 lakh per year health coverage. Eligibility is based on SECC 2011 data. Visit your nearest Ayushman Mitra or apply online at pmjay.gov.in.'
      },
      {
        keywords: ['pmkisan', 'farmer', 'agriculture'],
        answer:
          'PM-KISAN provides ₹6,000 per year to eligible farmers in three installments. You need Aadhaar, land records, and bank account details. Register at pmkisan.gov.in.'
      },
      {
        keywords: ['scholarship', 'student', 'education'],
        answer:
          'National Scholarship Portal (NSP) offers various scholarships for students. Eligibility depends on your category, income, and academic performance. Visit scholarships.gov.in to apply.'
      },
      {
        keywords: ['help', 'support', 'assistance'],
        answer:
          'You can get help by: 1) Using this chatbot for quick answers, 2) Visiting scheme-specific helplines (check scheme details), 3) Contacting your nearest Common Service Center (CSC).'
      },
      {
        keywords: ['low income', 'poor', 'low income families', 'poverty'],
        answer:
          'For low income families, key support schemes include Ayushman Bharat (health coverage), PMAY (housing subsidy), PM-Ujjwala (free LPG connection), and PM-JDY (basic bank account). Check your matched schemes list for detailed eligibility and application steps.'
      }
    ],
    hi: [
      {
        keywords: ['पात्र', 'पात्रता', 'योग्य'],
        answer:
          'अपनी पात्रता जांचने के लिए, कृपया अपनी प्रोफ़ाइल में उम्र, आय, जाति श्रेणी और व्यवसाय जैसी सटीक जानकारी भरें। प्रणाली आपकी प्रोफ़ाइल के आधार पर आपके लिए उपयुक्त योजनाओं का मिलान करेगी।'
      },
      {
        keywords: ['दस्तावेज़', 'आवश्यक', 'कागजात'],
        answer:
          'आम तौर पर आवश्यक दस्तावेज़ों में शामिल हैं: आधार कार्ड, आय प्रमाण पत्र, जाति प्रमाण पत्र (यदि लागू हो), बैंक खाता विवरण और शैक्षिक प्रमाण पत्र। अलग-अलग योजनाओं के लिए आवश्यकताएँ अलग हो सकती हैं।'
      },
      {
        keywords: ['आवेदन', 'कैसे करें', 'प्रक्रिया'],
        answer:
          'हर योजना की अपनी आवेदन प्रक्रिया होती है। अपनी मिलान की गई योजनाएँ देखने के बाद किसी भी योजना पर क्लिक करके विस्तृत आवेदन चरण और पोर्टल लिंक देख सकते हैं। अधिकांश योजनाओं के लिए ऑनलाइन आवेदन संभव है।'
      },
      {
        keywords: ['आयुष्मान', 'स्वास्थ्य', 'pmjay'],
        answer:
          'PM-JAY प्रति वर्ष ₹5 लाख तक का स्वास्थ्य कवरेज देता है। पात्रता SECC 2011 डेटा के आधार पर तय होती है। अपने निकटतम आयुष्मान मित्र से संपर्क करें या pmjay.gov.in पर ऑनलाइन आवेदन करें।'
      },
      {
        keywords: ['किसान', 'कृषि', 'pmkisan'],
        answer:
          'PM-KISAN पात्र किसानों को प्रति वर्ष ₹6,000 की सहायता तीन किस्तों में देता है। इसके लिए आधार, भूमि अभिलेख और बैंक खाता विवरण की आवश्यकता होती है। pmkisan.gov.in पर पंजीकरण करें।'
      },
      {
        keywords: ['छात्रवृत्ति', 'छात्र', 'शिक्षा'],
        answer:
          'नेशनल स्कॉलरशिप पोर्टल (NSP) छात्रों के लिए कई छात्रवृत्तियाँ प्रदान करता है। पात्रता आपकी श्रेणी, आय और शैक्षणिक प्रदर्शन पर निर्भर करती है। आवेदन के लिए scholarships.gov.in पर जाएँ।'
      },
      {
        keywords: ['सहायता', 'मदद', 'सपोर्ट'],
        answer:
          'आप इन तरीकों से सहायता पा सकते हैं: 1) त्वरित उत्तरों के लिए इस चैटबॉट का उपयोग करें, 2) योजना-विशिष्ट हेल्पलाइन पर कॉल करें (योजना विवरण पेज पर देखें), 3) नज़दीकी कॉमन सर्विस सेंटर (CSC) पर जाएँ।'
      },
      {
        keywords: ['कम आय', 'गरीब', 'कम आय वर्ग', 'गरीब परिवार'],
        answer:
          'कम आय वाले परिवारों के लिए प्रमुख योजनाओं में आयुष्मान भारत (स्वास्थ्य बीमा), प्रधानमंत्री आवास योजना, उज्ज्वला योजना (मुफ़्त एलपीजी कनेक्शन) और जनधन खाता शामिल हैं। अपनी प्रोफ़ाइल से मिलान की गई योजनाओं की सूची में इन योजनाओं के विवरण और आवेदन प्रक्रिया देखें।'
      }
    ]
  }

  const langKey: ChatLanguage = language === 'hi' ? 'hi' : 'en'
  const questionLower = question.toLowerCase()
  const relevantFaqs = faqs[langKey].filter((faq) =>
    faq.keywords.some((keyword) => questionLower.includes(keyword.toLowerCase()))
  )

  if (relevantFaqs.length > 0) {
    return relevantFaqs[0].answer
  }

  return langKey === 'hi'
    ? 'क्षमा करें, मुझे इस प्रश्न का सीधा उत्तर नहीं मिला। कृपया अपना प्रश्न थोड़ा अलग तरीके से पूछें या किसी योजना के विवरण पेज पर जाएँ।'
    : 'Sorry, I could not find a direct answer to this question. Please try rephrasing your question or open a scheme details page for more information.'
}

const Chatbot: React.FC<ChatbotProps> = ({ onClose, language, userProfile }) => {
  const [chatLanguage, setChatLanguage] = useState<ChatLanguage>(language === 'hi' ? 'hi' : 'en')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: chatLanguage === 'hi' 
        ? 'नमस्ते! मैं आपकी सहायता के लिए यहाँ हूँ। आप मुझसे योजनाओं के बारे में कुछ भी पूछ सकते हैं।'
        : 'Hello! I am here to help you. You can ask me anything about the schemes.',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const quickActions = useMemo(() => {
    const baseHi = [
      'क्या मैं पात्र हूँ?',
      'आवश्यक दस्तावेज़?',
      'आवेदन कैसे करें?'
    ]
    const baseEn = [
      'Am I eligible?',
      'Required documents?',
      'How to apply?'
    ]
    const actions = chatLanguage === 'hi' ? [...baseHi] : [...baseEn]

      if (userProfile) {
      if (userProfile.is_farmer) {
        actions.unshift(
          chatLanguage === 'hi'
            ? 'किसानों के लिए मुख्य योजनाएँ बताएं'
            : 'Show important schemes for farmers'
        )
      }
      if (userProfile.is_student) {
        actions.unshift(
          chatLanguage === 'hi'
            ? 'छात्रों के लिए छात्रवृत्ति और शिक्षा योजनाएँ बताएं'
            : 'Scholarships and education schemes for students'
        )
      }
      if (userProfile.is_disabled) {
        actions.unshift(
          chatLanguage === 'hi'
            ? 'विकलांग व्यक्तियों के लिए उपलब्ध योजनाएँ बताएं'
            : 'Schemes for persons with disabilities'
        )
      }
      if (userProfile.annual_income && userProfile.annual_income < 300000) {
        actions.unshift(
          chatLanguage === 'hi'
            ? 'कम आय वर्ग के लिए सहायता योजनाएँ बताएं'
            : 'Support schemes for low income families'
        )
      }
    }

    return actions.slice(0, 6)
  }, [chatLanguage, userProfile])

  const handleSend = async (text: string) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      let answerText: string | undefined

      try {
        const { data, error } = await supabase.functions.invoke('chatbot', {
          body: { question: text, language: chatLanguage }
        })

        if (!error) {
          answerText = data?.data?.answer
        }
      } catch (invokeError) {
        console.error('Supabase chatbot invoke error:', invokeError)
      }

      if (!answerText) {
        answerText = getLocalAnswer(text, chatLanguage)
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: answerText,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-overlay z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="bg-surface w-full md:w-[400px] md:h-[600px] h-full md:rounded-xl shadow-xl flex flex-col dark:bg-neutral-900 dark:text-neutral-50 dark:border dark:border-neutral-800">
        <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-primary-500 text-white md:rounded-t-xl dark:border-neutral-800">
          <h3 className="font-semibold">
            {chatLanguage === 'hi' ? 'सहायता चाहिए?' : 'Need Help?'}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-primary-600 rounded">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="px-4 pt-2 pb-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
          <div className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-800 p-1 text-xs">
            <button
              type="button"
              onClick={() => setChatLanguage('en')}
              className={`px-3 py-1 rounded-full ${
                chatLanguage === 'en'
                  ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-900 dark:text-neutral-50'
                  : 'text-neutral-600 dark:text-neutral-300'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setChatLanguage('hi')}
              className={`px-3 py-1 rounded-full ${
                chatLanguage === 'hi'
                  ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-900 dark:text-neutral-50'
                  : 'text-neutral-600 dark:text-neutral-300'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-50 dark:bg-neutral-900">
          <div className="mb-3 text-xs text-neutral-700 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 rounded-lg p-3 border border-neutral-200 dark:border-neutral-700">
            <div className="font-semibold mb-1">English</div>
            <p>
              You can ask your question in English. For example: "Am I eligible for this scheme?" or "What documents are required?"
            </p>
            <div className="font-semibold mt-2 mb-1">हिन्दी</div>
            <p>
              आप अपना प्रश्न हिन्दी में भी पूछ सकते हैं। जैसे: "क्या मैं इस योजना के लिए पात्र हूँ?" या "कौन से दस्तावेज़ ज़रूरी हैं?"
            </p>
          </div>

          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-lg ${
                msg.sender === 'user' 
                  ? 'bg-primary-100 text-neutral-900 rounded-br-sm dark:bg-primary-600 dark:text-white' 
                  : 'bg-neutral-100 text-neutral-900 rounded-bl-sm dark:bg-neutral-800 dark:text-neutral-50'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-neutral-100 p-3 rounded-lg dark:bg-neutral-800">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-neutral-600 rounded-full animate-bounce dark:bg-neutral-300"></div>
                  <div className="w-2 h-2 bg-neutral-600 rounded-full animate-bounce dark:bg-neutral-300" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-neutral-600 rounded-full animate-bounce dark:bg-neutral-300" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="flex flex-wrap gap-2 mb-3">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(action)}
                className="px-3 py-1 text-sm bg-neutral-100 hover:bg-neutral-200 rounded-full border border-neutral-200 transition-colors dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-50 dark:hover:bg-neutral-700"
              >
                {action}
              </button>
            ))}
          </div>
          
          <form onSubmit={(e) => { e.preventDefault(); handleSend(input); }} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={chatLanguage === 'hi' ? 'अपना प्रश्न पूछें...' : 'Ask your question...'}
              className="flex-1 px-4 py-2 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-50"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 transition-colors"
            >
              {chatLanguage === 'hi' ? 'भेजें' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Chatbot
