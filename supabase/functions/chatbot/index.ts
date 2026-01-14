Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Max-Age': '86400',
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { question, language = 'en' } = await req.json();

        if (!question) {
            throw new Error('Question is required');
        }

        // FAQ database
        const faqs = {
            en: [
                {
                    keywords: ['eligible', 'eligibility', 'qualify'],
                    answer: 'To check your eligibility, please complete your profile with accurate information including age, income, caste category, and occupation. Our system will match you with relevant schemes based on your profile.'
                },
                {
                    keywords: ['documents', 'required', 'papers'],
                    answer: 'Common documents required include: Aadhaar Card, Income Certificate, Caste Certificate (if applicable), Bank Account details, and Educational Certificates. Specific requirements vary by scheme.'
                },
                {
                    keywords: ['apply', 'application', 'how to'],
                    answer: 'Each scheme has its own application process. After viewing your matched schemes, click on any scheme to see detailed application steps and portal links. Most schemes can be applied online through their respective portals.'
                },
                {
                    keywords: ['pmjay', 'ayushman', 'health'],
                    answer: 'PM-JAY provides ₹5 lakh per year health coverage. Eligibility is based on SECC 2011 data. Visit your nearest Ayushman Mitra or apply online at pmjay.gov.in.'
                },
                {
                    keywords: ['pmkisan', 'farmer', 'agriculture'],
                    answer: 'PM-KISAN provides ₹6,000 per year to eligible farmers in three installments. You need Aadhaar, land records, and bank account details. Register at pmkisan.gov.in.'
                },
                {
                    keywords: ['scholarship', 'student', 'education'],
                    answer: 'National Scholarship Portal (NSP) offers various scholarships for students. Eligibility depends on your category, income, and academic performance. Visit scholarships.gov.in to apply.'
                },
                {
                    keywords: ['help', 'support', 'assistance'],
                    answer: 'You can get help by: 1) Using this chatbot for quick answers, 2) Visiting scheme-specific helplines (check scheme details), 3) Contacting your nearest Common Service Center (CSC).'
                },
                {
                    keywords: ['low income', 'poor', 'low income families', 'poverty'],
                    answer: 'For low income families, key support schemes include Ayushman Bharat (health coverage), PMAY (housing subsidy), PM-Ujjwala (free LPG connection), and PM-JDY (basic bank account). Check your matched schemes list for detailed eligibility and application steps.'
                }
            ],
            hi: [
                {
                    keywords: ['पात्र', 'पात्रता', 'योग्य'],
                    answer: 'अपनी पात्रता जांचने के लिए, कृपया अपनी प्रोफ़ाइल में सटीक जानकारी भरें जिसमें उम्र, आय, जाति श्रेणी और व्यवसाय शामिल है। हमारी प्रणाली आपकी प्रोफ़ाइल के आधार पर आपके लिए प्रासंगिक योजनाओं का मिलान करेगी।'
                },
                {
                    keywords: ['दस्तावेज़', 'आवश्यक', 'कागजात'],
                    answer: 'आम तौर पर आवश्यक दस्तावेज़ों में शामिल हैं: आधार कार्ड, आय प्रमाण पत्र, जाति प्रमाण पत्र (यदि लागू हो), बैंक खाता विवरण, और शैक्षिक प्रमाण पत्र। विशिष्ट आवश्यकताएँ योजना के अनुसार भिन्न होती हैं।'
                },
                {
                    keywords: ['आवेदन', 'कैसे करें', 'प्रक्रिया'],
                    answer: 'प्रत्येक योजना की अपनी आवेदन प्रक्रिया है। अपनी मिलान की गई योजनाओं को देखने के बाद, विस्तृत आवेदन चरण और पोर्टल लिंक देखने के लिए किसी भी योजना पर क्लिक करें। अधिकांश योजनाओं के लिए उनके संबंधित पोर्टल के माध्यम से ऑनलाइन आवेदन किया जा सकता है।'
                },
                {
                    keywords: ['आयुष्मान', 'स्वास्थ्य', 'pmjay'],
                    answer: 'PM-JAY प्रति वर्ष ₹5 लाख का स्वास्थ्य कवरेज प्रदान करता है। पात्रता SECC 2011 डेटा के आधार पर है। अपने निकटतम आयुष्मान मित्र पर जाएं या pmjay.gov.in पर ऑनलाइन आवेदन करें।'
                },
                {
                    keywords: ['किसान', 'कृषि', 'pmkisan'],
                    answer: 'PM-KISAN पात्र किसानों को तीन किस्तों में प्रति वर्ष ₹6,000 प्रदान करता है। आपको आधार, भूमि अभिलेख और बैंक खाता विवरण की आवश्यकता है। pmkisan.gov.in पर पंजीकरण करें।'
                },
                {
                    keywords: ['छात्रवृत्ति', 'छात्र', 'शिक्षा'],
                    answer: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) छात्रों के लिए विभिन्न छात्रवृत्तियाँ प्रदान करता है। पात्रता आपकी श्रेणी, आय और शैक्षणिक प्रदर्शन पर निर्भर करती है। आवेदन करने के लिए scholarships.gov.in पर जाएं।'
                },
                {
                    keywords: ['सहायता', 'मदद', 'सपोर्ट'],
                    answer: 'आप निम्न तरीकों से सहायता प्राप्त कर सकते हैं: 1) त्वरित उत्तरों के लिए इस चैटबॉट का उपयोग करें, 2) योजना-विशिष्ट हेल्पलाइन पर संपर्क करें (योजना विवरण देखें), 3) अपने निकटतम कॉमन सर्विस सेंटर (CSC) से संपर्क करें।'
                },
                {
                    keywords: ['कम आय', 'गरीब', 'कम आय वर्ग', 'गरीब परिवार'],
                    answer: 'कम आय वाले परिवारों के लिए प्रमुख योजनाओं में आयुष्मान भारत (स्वास्थ्य बीमा), प्रधानमंत्री आवास योजना, उज्ज्वला योजना (मुफ़्त एलपीजी कनेक्शन) और जनधन योजना शामिल हैं। अपनी प्रोफ़ाइल से मिलान की गई योजनाओं की सूची में इन योजनाओं के विवरण और आवेदन प्रक्रिया देखें।'
                }
            ]
        };

        // Find matching FAQ
        const questionLower = question.toLowerCase();
        const relevantFaqs = faqs[language].filter(faq => 
            faq.keywords.some(keyword => questionLower.includes(keyword.toLowerCase()))
        );

        let response = '';
        if (relevantFaqs.length > 0) {
            response = relevantFaqs[0].answer;
        } else {
            response = language === 'hi' 
                ? 'क्षमा करें, मुझे इस प्रश्न का उत्तर नहीं मिला। कृपया अपना प्रश्न अलग तरीके से पूछें या सीधे योजना विवरण पेज पर जाएं।'
                : 'Sorry, I could not find an answer to this question. Please try rephrasing your question or visit the scheme details page directly.';
        }

        return new Response(JSON.stringify({
            data: {
                answer: response,
                language: language,
                timestamp: new Date().toISOString()
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Chatbot error:', error);
        return new Response(JSON.stringify({
            error: {
                code: 'CHATBOT_ERROR',
                message: error.message
            }
        }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});
