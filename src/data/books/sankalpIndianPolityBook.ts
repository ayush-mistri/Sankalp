import type {
  PolityDiagramNode,
  PolityComparisonTable,
  PolityChapterSection,
  PolityMainsAnalysis,
  PolityChapterContent,
  SankalpChapter,
  SankalpBookDefinition,
} from '@/types/books';

export type {
  PolityDiagramNode,
  PolityComparisonTable,
  PolityChapterSection,
  PolityMainsAnalysis,
  PolityChapterContent,
  SankalpChapter,
  SankalpBookDefinition,
};

export const POLITY_MAINS_BY_CHAPTER_ID: Record<string, PolityMainsAnalysis> = {
  "polity-ch-02": {
    "coreDebateEn": "Was the Constituent Assembly truly representative and sovereign, or was it an elite-dominated body? Evaluate its legacy for Indian democracy.",
    "coreDebateGu": "શું બંધારણ સભા ખરેખર પ્રતિનિધિત્વપૂર્ણ અને સાર્વભૌમ હતી? ભારતીય લોકશાહી માટે તેના વારસાનું મૂલ્યાંકન કરો.",
    "detailedAnalysisEn": [
      "A recurring Mains question examines the legitimacy of the Constituent Assembly (1946–49). Critics argue that because members were indirectly elected by provincial legislatures chosen under the limited franchise of the Government of India Act, 1935 (covering ~14% of British India’s population), the Assembly lacked a direct popular mandate. Others point out that it originated from the British Cabinet Mission Plan (1946) and was initially constrained by British parameters, while the dominance of the Indian National Congress (208 of 296 British Indian seats) and legal luminaries gave the Constitution a detailed, legalistic character that Sir Ivor Jennings called a \"lawyers’ paradise\".",
      "However, a deeper historical reading places these criticisms in context. First, holding direct universal adult franchise elections amid Partition riots, refugee crises, and the enormous task of integrating the princely states was practically difficult and would have delayed constitution-making. Second, the Assembly accommodated diverse ideological voices: Dr. B.R. Ambedkar was initially elected from the Bengal Legislative Assembly with the support of Jogendranath Mandal and the Muslim League (and subsequently re-elected from Bombay with Congress facilitation via M.R. Jayakar's seat after Bengal's partition), alongside eminent legal jurists like Alladi Krishnaswami Ayyar, N. Gopalaswami Ayyangar, and 15 women members including Hansa Mehta, Sarojini Naidu, and Rajkumari Amrit Kaur.",
      "Most importantly, after the Indian Independence Act of 1947, the Assembly became fully sovereign—free to abrogate or alter any British statute. Its greatest strength lay in its deliberative culture: holding 165 sitting days in total across 11 sessions—of which 114 days were spent considering the Draft Constitution spanning 2 years, 11 months, and 17 days—every clause was debated openly, with decisions reached through accommodation and consensus rather than brute majority. Granville Austin rightly observed that the Assembly’s \"principle of consensus\" and \"accommodation\" gave India a Constitution that has survived more than seven decades of democratic transitions."
    ],
    "detailedAnalysisGu": [
      "મેઈન્સ પરીક્ષામાં વારંવાર પૂછાય છે કે શું ૧૯૪૬–૪૯ ની બંધારણ સભા ખરેખર પ્રતિનિધિત્વપૂર્ણ અને સાર્વભૌમ હતી? ટીકાકારો દલીલ કરે છે કે ૧૯૩૫ ના કાયદા હેઠળ મર્યાદિત મતાધિકારથી ચૂંટાયેલી પ્રાંતીય ધારાસભાઓ દ્વારા સભ્યો પરોક્ષ રીતે ચૂંટાયા હતા, બંધારણ સભા બ્રિટિશ કેબિનેટ મિશન યોજના હેઠળ બની હતી, અને તેમાં કોંગ્રેસ તથા વકીલોનું પ્રભુત્વ હતું.",
      "પરંતુ ઐતિહાસિક પરિસ્થિતિને ધ્યાનમાં લેવી જરૂરી છે. ભાગલાના રમખાણો, શરણાર્થી સંકટ અને દેશી રજવાડાંના વિલીનીકરણની વિશાળ પ્રક્રિયા વચ્ચે સાર્વત્રિક પુખ્ત મતાધિકારથી સીધી ચૂંટણી યોજવી અત્યંત મુશ્કેલ અને સમયખાઉ હોત. ડૉ. બી.આર. આંબેડકર શરૂઆતમાં બંગાળમાંથી ચૂંટાયા (જોગેન્દ્રનાથ મંડળ અને મુસ્લિમ લીગના સમર્થનથી) અને ભાગલા બાદ બોમ્બેમાંથી ફરી ચૂંટાયા; સાથે અલ્લાદી કૃષ્ણસ્વામી અય્યર તથા ૧૫ મહિલા સભ્યો (હંસાબેન મહેતા, સરોજિની નાયડુ વગેરે) સહિત વ્યાપક પ્રતિનિધિત્વ રહ્યું. ૧૯૪૭ ના સ્વતંત્રતા અધિનિયમ પછી સભા સંપૂર્ણ સાર્વભૌમ બની અને કુલ ૧૬૫ બેઠક દિવસો (જેમાંથી ૧૧૪ દિવસ મુસદ્દા પર ચર્ચા) તથા ૨ વર્ષ, ૧૧ મહિના, ૧૭ દિવસની ખુલ્લી ચર્ચા દ્વારા ભારતને ટકાઉ લોકશાહી બંધારણ આપ્યું."
    ],
    "keyArgumentsEn": [
      "Inclusive Consensus: Included 15 women members (incl. Hansa Mehta), SCs, STs, minorities, and non-Congress experts.",
      "Deliberative Democracy: 165 total sitting days (of which 114 days were spent considering the Draft Constitution) based on consensus and accommodation.",
      "Sovereignty Post-1947: Indian Independence Act 1947 empowered the Assembly to repeal any British law."
    ],
    "keyArgumentsGu": [
      "સમાવેશી સર્વસંમતિ: ૧૫ મહિલાઓ (હંસાબેન મહેતા સહિત), SC/ST, લઘુમતીઓ અને વિરોધ પક્ષના નિષ્ણાતો સામેલ હતા.",
      "ચર્ચા આધારિત લોકશાહી: ૧૬૫ કુલ બેઠક દિવસો (જેમાંથી ૧૧૪ દિવસ મુસદ્દા પર ઊંડાણપૂર્વક ચર્ચા) અને સર્વસંમતિથી દરેક કલમ ઘડાઈ."
    ],
    "challengesEn": [
      "No Universal Adult Franchise in 1946; indirect election under 1935 Act.",
      "Heavy representation of lawyers led to technical legal complexity."
    ],
    "challengesGu": [
      "૧૯૪૬ માં સાર્વત્રિક પુખ્ત મતાધિકાર નહોતો.",
      "વકીલોનું પ્રભુત્વ હોવાથી બંધારણની ભાષા કાયદાકીય અને જટિલ બની."
    ],
    "wayForwardEn": [
      "Uphold the Assembly’s deliberative spirit in today’s Parliament through committee scrutiny and consensus-building."
    ],
    "wayForwardGu": [
      "આજની સંસદમાં પણ બંધારણ સભા જેવી ચર્ચા અને સમિતિ તપાસની પરંપરા જાળવવી જરૂરી છે."
    ],
    "answerFrameworkEn": {
      "question": "Critically examine the composition and working of the Constituent Assembly of India. (250 words)",
      "intro": "Constituted in November 1946 under the Cabinet Mission Plan, the Constituent Assembly framed India’s Constitution over 2 years, 11 months, and 17 days (165 total sitting days; 114 days on Draft Constitution).",
      "bodyPoints": [
        "Criticisms: Indirect election on limited franchise, initial British framework, and dominance of Congress and lawyers.",
        "Counter-arguments: Deliberate inclusion of diverse voices (Dr. B.R. Ambedkar, 15 women), open consensus debates, and full sovereignty post-1947."
      ],
      "conclusion": "Its consensus-driven model gave India one of the world’s most durable democratic Constitutions.",
      "modelAnswer": "Constituted in November 1946 under the Cabinet Mission Plan, the Constituent Assembly drafted India’s Constitution over 2 years, 11 months and 17 days. It held 165 sitting days, including 114 days devoted to the Draft Constitution.\n\nCritics note that members were indirectly elected by provincial assemblies chosen on the limited franchise under the Government of India Act, 1935. The Assembly initially emerged from a British proposal, was dominated by the Congress (208 of 296 British Indian seats) and included many lawyers. It was also not fully sovereign until independence in August 1947.\n\nThese limitations must be viewed in context. Direct nationwide elections amid Partition violence, the refugee crisis and the integration of princely states would have been exceptionally difficult. The Assembly nevertheless included diverse voices: Dr. B.R. Ambedkar, legal experts such as Alladi Krishnaswami Ayyar, and 15 women members including Hansa Mehta and Sarojini Naidu. After the Indian Independence Act, 1947, it became fully sovereign. Its open, clause-by-clause debates and emphasis on consensus helped build broad acceptance of the Constitution.\n\nThus, although the Assembly did not originate through universal adult franchise, its inclusive deliberations, constitutional sovereignty after independence and consensus-driven work gave its Constitution democratic legitimacy and enduring strength."
    },
    "answerFrameworkGu": {
      "question": "ભારતની બંધારણ સભાની રચના અને કાર્યપદ્ધતિનું વિવેચનાત્મક પરીક્ષણ કરો. (૨૫૦ શબ્દો)",
      "intro": "કેબિનેટ મિશન યોજના (૧૯૪૬) હેઠળ રચાયેલી બંધારણ સભાએ ૨ વર્ષ, ૧૧ મહિના અને ૧૭ દિવસમાં (કુલ ૧૬૫ બેઠક દિવસો; ૧૧૪ દિવસ મુસદ્દા પર ચર્ચા) ભારતનું બંધારણ ઘડ્યું.",
      "bodyPoints": [
        "ટીકા: પરોક્ષ ચૂંટણી, મર્યાદિત મતાધિકાર અને વકીલો/કોંગ્રેસનું પ્રભુત્વ.",
        "સફળતા: વિવિધ વિચારધારા અને સમાજના તમામ વર્ગોનો સમાવેશ તથા સર્વસંમતિથી નિર્ણયો."
      ],
      "conclusion": "મર્યાદાઓ છતાં બંધારણ સભાએ ભારતને વિશ્વનું સૌથી ટકાઉ લોકશાહી બંધારણ આપ્યું.",
      "modelAnswer": "નવેમ્બર ૧૯૪૬ માં કેબિનેટ મિશન યોજના હેઠળ રચાયેલી બંધારણ સભાએ ૨ વર્ષ, ૧૧ મહિના અને ૧૭ દિવસમાં (કુલ ૧૬૫ બેઠક દિવસો, ૧૧૪ દિવસ મુસદ્દા પર ચર્ચા) સ્વતંત્ર ભારતનું બંધારણ તૈયાર કર્યું.\n\nટીકાકારો મુખ્યત્વે ચાર મુદ્દા ઉઠાવે છે: (૧) સભ્યોની ચૂંટણી સાર્વત્રિક પુખ્ત મતાધિકારથી સીધી નહીં પણ ૧૯૩૫ ના કાયદાના મર્યાદિત મતાધિકારથી પરોક્ષ રીતે થઈ હતી; (૨) શરૂઆતમાં તે બ્રિટિશ યોજના હેઠળ હોવાથી સાર્વભૌમ નહોતી; (૩) તેમાં કોંગ્રેસ (૨૯૬ માંથી ૨૦૮ બેઠકો) અને વકીલોનું પ્રભુત્વ હતું; અને (૪) બંધારણ ઘડવામાં લગભગ ત્રણ વર્ષ લાગ્યા.\n\nપરંતુ ઐતિહાસિક પરિસ્થિતિ જોતાં, ભાગલાની હિંસા, શરણાર્થી સંકટ અને દેશી રજવાડાંના જોડાણ તથા વહીવટી વિલીનીકરણની જટિલ પ્રક્રિયા વચ્ચે સીધી ચૂંટણી અત્યંત મુશ્કેલ હોત. ડૉ. બી.આર. આંબેડકર (શરૂઆતમાં બંગાળમાંથી અને ભાગલા બાદ બોમ્બેમાંથી ચૂંટાયેલા) મુસદ્દા સમિતિના અધ્યક્ષ બન્યા, તેમજ અલ્લાદી કૃષ્ણસ્વામી અય્યર અને હંસાબેન મહેતા સહિત ૧૫ મહિલા સભ્યોએ સક્રિય ભાગ લીધો. ૧૯૪૭ ના સ્વતંત્રતા અધિનિયમ પછી સભા સંપૂર્ણ સાર્વભૌમ બની અને ૧૬૫ કુલ બેઠક દિવસોમાં (૧૧૪ દિવસ મુસદ્દા પર ચર્ચા કરી) સર્વસંમતિથી દરેક જોગવાઈ પસાર કરી.\n\nઆમ, શરૂઆતની મર્યાદાઓ છતાં બંધારણ સભાની ચર્ચા-આધારિત કાર્યપદ્ધતિએ ભારતને સાત દાયકાથી વધુ ટકેલું મજબૂત લોકશાહી બંધારણ આપ્યું છે."
    }
  },
  "polity-ch-03": {
    "coreDebateEn": "Relevance of \"Socialist\" and \"Secular\" ideals in contemporary India, and the Preamble as a guiding light for constitutional interpretation.",
    "coreDebateGu": "વર્તમાન ભારતમાં \"સમાજવાદી\" અને \"બિનસાંપ્રદાયિક\" આદર્શોની પ્રાસંગિકતા અને બંધારણીય અર્થઘટનમાં આમુખની ભૂમિકા.",
    "detailedAnalysisEn": [
      "Based on Jawaharlal Nehru’s Objectives Resolution (1946), the Preamble encapsulates the foundational philosophy of the Indian Constitution. While it is non-justiciable—meaning it neither grants substantive powers nor creates enforceable rights by itself—its constitutional significance grew dramatically after Kesavananda Bharati (1973), where a 13-judge Supreme Court bench overruled Berubari (1960) and declared the Preamble an integral part of the Constitution reflecting its Basic Structure.",
      "In Mains GS-II, two terms generate frequent analytical debate: \"Secular\" and \"Socialist\", both added by the 42nd Constitutional Amendment Act, 1976. Indian secularism differs fundamentally from Western \"wall of separation\" models: it embodies \"Sarva Dharma Sambhava\" (positive secularism), where the State has no official religion yet gives equal respect and protection to all faiths while retaining power to enact social reforms (e.g., temple entry, personal law reform).",
      "Similarly, \"Socialist\" in India signifies Democratic Socialism within a mixed economy—aimed at reducing poverty and inequality (echoed in DPSPs Art. 38–39)—rather than rigid Marxist state ownership. Even after the 1991 economic liberalization, India’s constitutional commitment to welfare (MGNREGA, NFSA, RTE) demonstrates that market efficiency and social justice remain complementary."
    ],
    "detailedAnalysisGu": [
      "જવાહરલાલ નેહરુના ઉદ્દેશ્ય પ્રસ્તાવ (૧૯૪૬) પર આધારિત આમુખ ભારતીય બંધારણના મૂળભૂત દર્શનને રજૂ કરે છે. જોકે આમુખ ન્યાયયોગ્ય (Justiciable) નથી, પરંતુ ૧૯૭૩ ના કેશવાનંદ ભારતી કેસમાં સુપ્રીમ કોર્ટે બેરુબારી (૧૯૬૦) નો ચુકાદો ઉલટાવી આમુખને બંધારણનો અવિભાજ્ય ભાગ અને મૂળભૂત માળખાનું પ્રતિબિંબ ગણાવ્યું.",
      "મેઈન્સમાં ૧૯૭૬ ના ૪૨મા સુધારાથી ઉમેરાયેલા \"બિનસાંપ્રદાયિક\" અને \"સમાજવાદી\" શબ્દો પર ખાસ ચર્ચા થાય છે. ભારતીય બિનસાંપ્રદાયિકતા પશ્ચિમી મોડેલ કરતાં અલગ છે—તે \"સર્વ ધર્મ સમભાવ\" (સકારાત્મક બિનસાંપ્રદાયિકતા) પર આધારિત છે. તેવી જ રીતે, ભારતીય સમાજવાદ \"લોકશાહી સમાજવાદ\" (મિશ્ર અર્થતંત્ર) દર્શાવે છે, જે ૧૯૯૧ ના ઉદારીકરણ પછી પણ કલ્યાણકારી યોજનાઓ દ્વારા સામાજિક ન્યાય જાળવે છે."
    ],
    "keyArgumentsEn": [
      "Positive Secularism (Sarva Dharma Sambhava): Equal respect and protection for all faiths alongside social reform.",
      "Democratic Socialism: Balances post-1991 market growth with welfare mandates (PDS, MGNREGA, RTE).",
      "Basic Structure Anchor: Guides judicial interpretation whenever Articles are ambiguous."
    ],
    "keyArgumentsGu": [
      "સકારાત્મક બિનસાંપ્રદાયિકતા: તમામ ધર્મોને સમાન આદર અને સામાજિક સુધારાની સત્તા.",
      "લોકશાહી સમાજવાદ: આર્થિક વિકાસ સાથે કલ્યાણકારી યોજનાઓનો સમન્વય."
    ],
    "challengesEn": [
      "Non-justiciable nature limits direct enforcement without backing Articles.",
      "Balancing economic liberalization with social-economic inequality."
    ],
    "challengesGu": [
      "ન્યાયયોગ્ય ન હોવાથી સીધો કોર્ટમાં અમલ થઈ શકતો નથી.",
      "આર્થિક અસમાનતા ઘટાડવાનો અને સામાજિક સુમેળ જાળવવાનો પડકાર."
    ],
    "wayForwardEn": [
      "Interpret Preamble objectives harmoniously with Fundamental Rights (Part III) and DPSPs (Part IV)."
    ],
    "wayForwardGu": [
      "આમુખના આદર્શોને મૂળભૂત અધિકારો અને DPSP સાથે જોડીને નીતિઓનું નિર્માણ કરવું."
    ],
    "answerFrameworkEn": {
      "question": "Discuss how the Preamble reflects the philosophy and Basic Structure of the Indian Constitution. (250 words)",
      "intro": "Based on Nehru’s Objectives Resolution, the Preamble serves as the \"Identity Card\" (N.A. Palkhivala) summarizing India’s constitutional vision.",
      "bodyPoints": [
        "Source & Nature: Popular sovereignty + Sovereign, Socialist, Secular, Democratic, Republic.",
        "Objectives & Judicial Evolution: Justice, Liberty, Equality, Fraternity; Kesavananda Bharati (1973) & S.R. Bommai (1994)."
      ],
      "conclusion": "Though non-justiciable, the Preamble remains the moral and legal compass guiding legislation and judicial review.",
      "modelAnswer": "Drafted from Jawaharlal Nehru’s Objectives Resolution, the Preamble—described by N.A. Palkhivala as the \"Identity Card of the Constitution\"—encapsulates the core philosophy and aspirations of the Indian Republic.\n\nFirst, it establishes popular sovereignty through the opening words \"We, the People of India\", confirming that constitutional authority flows from citizens rather than any external power. Second, it defines the Indian State as Sovereign, Socialist, Secular, Democratic, and Republic—balancing democratic socialism (mixed economy and welfare) with positive secularism (\"Sarva Dharma Sambhava\"). Third, it commits the nation to Justice (social, economic, political), Liberty, Equality, and Fraternity, integrating ideals from the Russian and French Revolutions.\n\nLegally, while Berubari (1960) initially held the Preamble was not part of the Constitution, the Supreme Court in Kesavananda Bharati (1973) overruled it, affirming that the Preamble is an integral part of the Constitution and embodies its Basic Structure (later reinforced in S.R. Bommai, 1994, and LIC of India, 1995). Although non-justiciable and neither a source of power nor a prohibition, courts routinely invoke the Preamble to resolve constitutional ambiguities and strike down laws violating secularism or democracy.\n\nThus, the Preamble acts as both the philosophical soul and interpretive compass of Indian constitutionalism."
    },
    "answerFrameworkGu": {
      "question": "ભારતીય બંધારણનું આમુખ કઈ રીતે બંધારણના દર્શન અને મૂળભૂત માળખાને પ્રતિબિંબિત કરે છે? (૨૫૦ શબ્દો)",
      "intro": "નેહરુના ઉદ્દેશ્ય પ્રસ્તાવ પર આધારિત આમુખ એ બંધારણનું \"ઓળખપત્ર\" છે.",
      "bodyPoints": [
        "સ્વરૂપ: સાર્વભૌમ, સમાજવાદી, બિનસાંપ્રદાયિક, લોકશાહી, પ્રજાસત્તાક.",
        "ચુકાદો: કેશવાનંદ ભારતી કેસ (૧૯૭૩) મુજબ તે બંધારણનો ભાગ અને મૂળભૂત માળખાનો આધાર છે."
      ],
      "conclusion": "આમુખ કાયદા ઘડતર અને ન્યાયિક સમીક્ષા માટે નૈતિક દિશાદર્શક બની રહ્યું છે.",
      "modelAnswer": "જવાહરલાલ નેહરુના ઉદ્દેશ્ય પ્રસ્તાવ પર આધારિત આમુખને એન.એ. પાલખીવાલાએ \"બંધારણનું ઓળખપત્ર\" કહ્યું છે, કારણ કે તે ભારતીય બંધારણના સમગ્ર દર્શનનો સાર રજૂ કરે છે.\n\nસૌપ્રથમ, \"અમે ભારતના લોકો\" શબ્દો દ્વારા તે લોકપ્રિય સાર્વભૌમત્વ સ્થાપિત કરે છે. બીજું, તે ભારતને સાર્વભૌમ, સમાજવાદી, બિનસાંપ્રદાયિક, લોકશાહી અને પ્રજાસત્તાક રાજ્ય તરીકે વ્યાખ્યાયિત કરે છે—જ્યાં સમાજવાદ લોકશાહી કલ્યાણવાદ દર્શાવે છે અને બિનસાંપ્રદાયિકતા \"સર્વ ધર્મ સમભાવ\" નો સંદેશ આપે છે. ત્રીજું, તે દરેક નાગરિકને સામાજિક-આર્થિક-રાજકીય ન્યાય, સ્વતંત્રતા, સમાનતા અને બંધુતાની ખાતરી આપે છે.\n\nકાનૂની દ્રષ્ટિએ, ૧૯૬૦ ના બેરુબારી કેસને ઉલટાવીને કેશવાનંદ ભારતી કેસ (૧૯૭૩) અને ત્યારબાદ એસ.આર. બોમ્માઈ (૧૯૯૪) માં સુપ્રીમ કોર્ટે સ્પષ્ટ કર્યું કે આમુખ બંધારણનો અવિભાજ્ય ભાગ છે અને તે બંધારણના \"મૂળભૂત માળખા\" ને દર્શાવે છે. ન્યાયયોગ્ય ન હોવા છતાં અદાલતો કાયદાના અર્થઘટનમાં આમુખનો સતત આધાર લે છે.\n\nઆમ, આમુખ ભારતીય બંધારણનો નૈતિક અને કાનૂની દિશાદર્શક બની રહ્યું છે."
    }
  },
  "polity-ch-07": {
    "coreDebateEn": "Balancing Fundamental Rights (Art. 19 Free Speech, Art. 21 Privacy/Liberty) with reasonable restrictions, national security, and proportionality.",
    "coreDebateGu": "મૂળભૂત અધિકારો (અનુ. ૧૯ વાણી સ્વતંત્રતા, અનુ. ૨૧ જીવન/ગોપનીયતા) અને વાજબી નિયંત્રણો વચ્ચેનું સંતુલન.",
    "detailedAnalysisEn": [
      "Part III (Articles 12–35) forms the bedrock of civil liberties in India, yet Fundamental Rights are not absolute—they are balanced by \"reasonable restrictions\" (e.g., Art. 19(2)–(6) on sovereignty, public order, and morality). Over seven decades, the Supreme Court’s greatest contribution has been transforming Article 21 from a narrow procedural safeguard into a vast charter of human dignity.",
      "In A.K. Gopalan (1950), the Court read \"procedure established by law\" literally, holding that any duly enacted law could restrict liberty. This changed decisively in Maneka Gandhi (1978), which forged the \"Golden Triangle\" linking Articles 14, 19, and 21—ruling that any law curtailing liberty must be fair, just, and reasonable (substantive due process).",
      "In K.S. Puttaswamy (2017), a 9-judge bench unanimously recognized the Right to Privacy as intrinsic to Article 21. The judgment identified a three-fold requirement for State action that limits privacy: (1) legality — existence of law; (2) legitimate State aim/need; and (3) proportionality between the object and the means adopted, together with safeguards against abuse. Later decisions such as Modern Dental College (2016) and Anuradha Bhasin (2020) apply a fuller four-part proportionality test: legitimate aim, suitability (rational connection), necessity (least restrictive equally effective measure) and balancing; Anuradha Bhasin applied it to internet shutdowns."
    ],
    "detailedAnalysisGu": [
      "ભાગ ૩ (અનુચ્છેદ ૧૨–૩૫) નાગરિક સ્વતંત્રતાનો પાયો છે, પરંતુ મૂળભૂત અધિકારો નિરપેક્ષ નથી—તેના પર સાર્વભૌમત્વ અને જાહેર વ્યવસ્થાના આધારે વાજબી નિયંત્રણો મૂકી શકાય છે. સુપ્રીમ કોર્ટે અનુચ્છેદ ૨૧ ને સામાન્ય પ્રક્રિયામાંથી માનવ ગૌરવના વિશાળ અધિકારમાં રૂપાંતરિત કર્યો છે.",
      "૧૯૫૦ ના એ.કે. ગોપાલન કેસમાં કોર્ટે સંકુચિત અર્થઘટન કર્યું હતું, પરંતુ ૧૯૭૮ ના મેનકા ગાંધી કેસમાં અનુચ્છેદ ૧૪, ૧૯ અને ૨૧ ને જોડીને (\"ગોલ્ડન ટ્રાયંગલ\") ઠરાવ્યું કે કાયદાની પ્રક્રિયા ન્યાયી અને વાજબી હોવી જોઈએ. ૨૦૧૭ ના કે.એસ. પુટ્ટાસ્વામી કેસમાં ૯ ન્યાયાધીશોની ખંડપીઠે ગોપનીયતાના અધિકારને અનુ. ૨૧ નો ભાગ ગણાવ્યો. ગોપનીયતામાં રાજ્યના હસ્તક્ષેપ માટે ત્રણ મુખ્ય શરતો દર્શાવી: (૧) કાયદેસર આધાર, (૨) યોગ્ય રાજ્ય હેતુ/જરૂરિયાત, અને (૩) હેતુ અને અપનાવેલા સાધન વચ્ચે પ્રમાણસરતા; દુરુપયોગ અટકાવવા પ્રક્રિયાત્મક સુરક્ષાઓ પણ જરૂરી છે. ત્યારબાદના ચુકાદાઓ — મોડર્ન ડેન્ટલ કોલેજ (૨૦૧૬) અને અનુરાધા ભસીન (૨૦૨૦) — માં ચાર-તબક્કાની પ્રમાણસરતા કસોટી લાગુ થઈ: યોગ્ય હેતુ, તર્કસંગત સંબંધ/યોગ્યતા, આવશ્યકતા (ઓછામાં ઓછું પ્રતિબંધક અસરકારક સાધન) અને હિતોનું સંતુલન; અનુરાધા ભસીન કેસમાં ઈન્ટરનેટ બંધ અંગે તેનો ઉપયોગ થયો."
    ],
    "keyArgumentsEn": [
      "Golden Triangle (Art. 14, 19, 21): Maneka Gandhi (1978) embedded substantive due process into Indian law.",
      "Proportionality Doctrine (Puttaswamy 2017): Restrictions must be backed by law, serve a legitimate aim, and be proportionate."
    ],
    "keyArgumentsGu": [
      "ગોલ્ડન ટ્રાયંગલ (૧૪, ૧૯, ૨૧): મેનકા ગાંધી કેસથી ન્યાયી પ્રક્રિયા અનિવાર્ય બની.",
      "પ્રમાણસરતાનો સિદ્ધાંત (પુટ્ટાસ્વામી ૨૦૧૭): કોઈપણ નિયંત્રણ કાયદાના આધારે, યોગ્ય હેતુ માટે અને પ્રમાણસર હોવું જોઈએ."
    ],
    "challengesEn": [
      "Frequent internet shutdowns, preventive detention misuse, and hate speech vs free expression online.",
      "Judicial pendency delaying timely relief under Articles 32 and 226."
    ],
    "challengesGu": [
      "ડિજિટલ યુગમાં હેટ સ્પીચ vs અભિવ્યક્તિ સ્વતંત્રતા અને નિવારક અટકાયતનો દુરુપયોગ.",
      "કોર્ટમાં કેસોના વિલંબથી અધિકારોના અમલમાં અવરોધ."
    ],
    "wayForwardEn": [
      "Enforce strict judicial scrutiny under the proportionality test, strengthen free legal aid (Art. 39A), and modernize data protection safeguards."
    ],
    "wayForwardGu": [
      "પ્રમાણસરતાના ધોરણોનું કડક પાલન અને મફત કાનૂની સહાય (અનુ. ૩૯A) ને વધુ અસરકારક બનાવવી."
    ],
    "answerFrameworkEn": {
      "question": "Examine how Supreme Court judgments have transformed Article 21 from \"procedure established by law\" to substantive \"due process\". (250 words)",
      "intro": "Article 21 guarantees that no person shall be deprived of life or personal liberty except according to procedure established by law.",
      "bodyPoints": [
        "A.K. Gopalan (1950) vs Maneka Gandhi (1978) Golden Triangle.",
        "Puttaswamy (2017) Right to Privacy & Proportionality Test."
      ],
      "conclusion": "Article 21 has evolved into the cornerstone of human rights and constitutional morality in India.",
      "modelAnswer": "Article 21 of the Indian Constitution guarantees that no person shall be deprived of life or personal liberty except according to \"procedure established by law.\" Over seven decades, judicial interpretation has transformed this brief text into an expansive shield of human dignity.\n\nInitially, in A.K. Gopalan v. State of Madras (1950), the Supreme Court adopted a narrow, positivist view, holding that Article 21 only protected against arbitrary executive action—not against an unjust law enacted by Parliament—and treated Articles 19 and 21 as watertight compartments.\n\nThis approach was overturned in Maneka Gandhi v. Union of India (1978). The Court held that Articles 14, 19, and 21 form a \"Golden Triangle\" and any law restricting personal liberty must satisfy all three—it cannot be arbitrary, unfair, or unreasonable. Thus, \"due process of law\" was substantively read into Article 21.\n\nBuilding on this foundation, the Court read unenumerated rights into \"life with dignity\": Right to Livelihood (Olga Tellis, 1985), Clean Environment (M.C. Mehta), Speedy Trial, and Right to Education (subsequently codified as Art. 21A). Most landmark was K.S. Puttaswamy (2017), where a 9-judge bench declared Privacy a Fundamental Right and identified legality, legitimate State aim/need and proportionality as the core requirements for State action restricting privacy, with procedural safeguards against abuse.\n\nConsequently, Article 21 now anchors constitutional morality, ensuring state power always remains accountable to human dignity."
    },
    "answerFrameworkGu": {
      "question": "સુપ્રીમ કોર્ટના ચુકાદાઓએ અનુચ્છેદ ૨૧ ના અર્થઘટનને કઈ રીતે વિસ્તૃત કર્યું છે? (૨૫૦ શબ્દો)",
      "intro": "અનુચ્છેદ ૨૧ દરેક વ્યક્તિને જીવન અને અંગત સ્વાતંત્ર્યનું રક્ષણ આપે છે.",
      "bodyPoints": [
        "એ.કે. ગોપાલન (૧૯૫૦) થી મેનકા ગાંધી (૧૯૭૮) સુધીનો બદલાવ.",
        "પુટ્ટાસ્વામી (૨૦૧૭) — ગોપનીયતાનો અધિકાર અને પ્રમાણસરતા."
      ],
      "conclusion": "આમ, અનુચ્છેદ ૨૧ ભારતીય બંધારણમાં માનવ અધિકારોનો મુખ્ય આધારસ્તંભ બન્યો છે.",
      "modelAnswer": "ભારતીય બંધારણનો અનુચ્છેદ ૨૧ ખાતરી આપે છે કે કાયદા દ્વારા સ્થાપિત પ્રક્રિયા સિવાય કોઈપણ વ્યક્તિને તેના જીવન કે અંગત સ્વાતંત્ર્યથી વંચિત રાખી શકાશે નહીં.\n\nશરૂઆતમાં એ.કે. ગોપાલન કેસ (૧૯૫૦) માં સુપ્રીમ કોર્ટે સંકુચિત અર્થઘટન કરીને માત્ર કારોબારીની મનમાની સામે રક્ષણ આપ્યું અને અનુચ્છેદ ૧૯ તથા ૨૧ ને અલગ ગણ્યા. પરંતુ ૧૯૭૮ ના મેનકા ગાંધી કેસમાં કોર્ટે ઐતિહાસિક પરિવર્તન લાવી અનુચ્છેદ ૧૪, ૧૯ અને ૨૧ ને \"ગોલ્ડન ટ્રાયંગલ\" તરીકે જોડ્યા અને ઠરાવ્યું કે કાયદાની પ્રક્રિયા ન્યાયી, વાજબી અને તર્કસંગત હોવી જ જોઈએ.\n\nત્યારબાદ સુપ્રીમ કોર્ટે ગૌરવપૂર્ણ જીવન હેઠળ આજીવિકાનો અધિકાર (ઓલ્ગા ટેલિસ, ૧૯૮૫), સ્વચ્છ પર્યાવરણ, ઝડપી ન્યાય અને શિક્ષણનો અધિકાર (બાદમાં અનુ. ૨૧A) ઉમેર્યા. ૨૦૧૭ ના કે.એસ. પુટ્ટાસ્વામી કેસમાં ૯ ન્યાયાધીશોની બેન્ચે ગોપનીયતાના અધિકારને મૂળભૂત અધિકાર જાહેર કર્યો અને રાજ્યના નિયંત્રણો માટે કાયદેસરતા, યોગ્ય હેતુ અને પ્રમાણસરતાની શરતો તથા દુરુપયોગ સામે પ્રક્રિયાત્મક સુરક્ષા નક્કી કરી.\n\nઆમ, અનુચ્છેદ ૨૧ આજે ભારતીય લોકશાહીમાં માનવ ગૌરવનું સૌથી મજબૂત રક્ષક કવચ છે."
    }
  },
  "polity-ch-11": {
    "coreDebateEn": "Does the Basic Structure Doctrine protect constitutional supremacy from transient majorities, or does it risk judicial overreach over elected legislatures?",
    "coreDebateGu": "શું \"મૂળભૂત માળખાનો સિદ્ધાંત\" બંધારણની સર્વોપરિતાનું રક્ષણ કરે છે કે ચૂંટાયેલી સંસદ પર ન્યાયિક અતિરેકનું જોખમ ઊભું કરે છે?",
    "detailedAnalysisEn": [
      "The Basic Structure Doctrine, propounded by a 13-judge Supreme Court bench (7:6) in Kesavananda Bharati (April 24, 1973), resolved a two-decade conflict between Parliament’s amending power (Art. 368) and Judicial Review (Art. 13). While Parliament can amend any part of the Constitution—including Fundamental Rights—it cannot alter or destroy its \"basic structure\" or core identity.",
      "Critics argue that the doctrine is unenumerated in the Constitution, lacks a fixed exhaustive list, and empowers unelected judges to invalidate constitutional amendments passed by elected supermajorities (as seen when the 99th Amendment / NJAC Act was struck down in 2015).",
      "Defenders counter that constituent power is not unlimited: a temporary parliamentary majority cannot convert India’s secular democratic republic into a dictatorship or abolish elections/judicial review. As Minerva Mills (1980) noted, Parliament cannot use a limited amending power to grant itself unlimited power. Later rulings like I.R. Coelho (2007) ensured even 9th Schedule laws enacted after April 24, 1973 remain accountable to Fundamental Rights and Basic Structure."
    ],
    "detailedAnalysisGu": [
      "૨૪ એપ્રિલ ૧૯૭૩ ના રોજ કેશવાનંદ ભારતી કેસમાં ૧૩ ન્યાયાધીશોની બેન્ચે (૭:૬) \"મૂળભૂત માળખાનો સિદ્ધાંત\" આપીને સંસદની સુધારા સત્તા (અનુ. ૩૬૮) અને ન્યાયિક સમીક્ષા વચ્ચેનો વિવાદ ઉકેલ્યો. સંસદ બંધારણના કોઈપણ ભાગમાં સુધારો કરી શકે છે, પરંતુ બંધારણની મૂળ ઓળખ નષ્ટ કરી શકતી નથી.",
      "ટીકાકારો કહે છે કે આ શબ્દ બંધારણમાં લખાયેલો નથી અને તેની યાદી નિશ્ચિત ન હોવાથી બિન-ચૂંટાયેલા ન્યાયાધીશો સંસદના સુધારા રદ કરી શકે છે (જેમ કે ૨૦૧૫ માં NJAC રદ થયો). પરંતુ સમર્થકો માને છે કે લોકશાહી, બિનસાંપ્રદાયિકતા, સંઘવાદ અને ન્યાયિક સમીક્ષાને બચાવવા માટે આ સિદ્ધાંત અત્યંત જરૂરી છે (મિનર્વા મિલ્સ ૧૯૮૦, આઈ.આર. કોએલ્હો ૨૦૦૭)."
    ],
    "keyArgumentsEn": [
      "Prevents authoritarian capture of the Constitution via Art. 368.",
      "Minerva Mills (1980) & I.R. Coelho (2007) preserved FR–DPSP balance and 9th Schedule accountability."
    ],
    "keyArgumentsGu": [
      "અનુ. ૩૬૮ ના દુરુપયોગ દ્વારા સરમુખત્યારશાહી રોકવામાં મદદરૂપ.",
      "મિનર્વા મિલ્સ અને આઈ.આર. કોએલ્હો ચુકાદાઓએ ૯મી અનુસૂચિ પર પણ નિયંત્રણ મૂક્યું."
    ],
    "challengesEn": [
      "Subjective, non-exhaustive list of Basic Structure features can create friction between Parliament and Judiciary (e.g., NJAC 2015)."
    ],
    "challengesGu": [
      "મૂળભૂત માળખાની નિશ્ચિત યાદી ન હોવાથી સંસદ અને ન્યાયતંત્ર વચ્ચે ક્યારેક ટકરાવ થાય છે."
    ],
    "wayForwardEn": [
      "Exercise judicial restraint so Basic Structure is invoked only for genuine threats to constitutional identity, not routine policy disagreements."
    ],
    "wayForwardGu": [
      "ન્યાયતંત્રે સંયમ રાખીને માત્ર બંધારણની મૂળ ઓળખ પર ગંભીર જોખમ હોય ત્યારે જ આ સિદ્ધાંતનો ઉપયોગ કરવો જોઈએ."
    ],
    "answerFrameworkEn": {
      "question": "Evaluate the significance and criticisms of the Basic Structure Doctrine in safeguarding Indian democracy. (250 words)",
      "intro": "Propounded in Kesavananda Bharati (1973), the Basic Structure Doctrine holds that Parliament’s amending power under Article 368 cannot destroy the Constitution’s core identity.",
      "bodyPoints": [
        "Evolution: Shankari Prasad (1951) -> Golaknath (1967) -> Kesavananda Bharati (1973) -> Minerva Mills (1980) -> I.R. Coelho (2007).",
        "Significance vs Criticism: Protects democracy, secularism & judicial review vs debates over unelected judicial supremacy (NJAC 2015)."
      ],
      "conclusion": "Despite lacking textual mention, the doctrine remains the ultimate guardian of constitutionalism in India.",
      "modelAnswer": "Propounded by a 13-judge bench in Kesavananda Bharati v. State of Kerala (April 24, 1973), the Basic Structure Doctrine is India’s most consequential judicial innovation. It resolved the long conflict between Parliamentary sovereignty under Article 368 and Fundamental Rights under Article 13.\n\nEarlier, Shankari Prasad (1951) allowed unlimited amendment of Fundamental Rights, whereas Golaknath (1967) barred Parliament from amending them altogether. Kesavananda Bharati struck a middle path: Parliament can amend any provision—including Fundamental Rights—provided it does not alter the Constitution’s \"Basic Structure\" (such as Supremacy of the Constitution, Democracy, Secularism, Federalism, Judicial Review, and Rule of Law).\n\nIts significance is undeniable. In Indira Nehru Gandhi (1975) and Minerva Mills (1980), the doctrine prevented executive and parliamentary authoritarianism; in Waman Rao (1981) and I.R. Coelho (2007), it brought post-1973 Ninth Schedule laws under judicial scrutiny.\n\nCritics argue the doctrine is not explicitly written in the Constitution, lacks an exhaustive definition, and risks judicial overreach—cited when the 99th Amendment (NJAC) was struck down in 2015.\n\nYet, by distinguishing between constituent power and ordinary legislative majorities, the Basic Structure Doctrine has kept India’s constitutional democracy intact for over fifty years."
    },
    "answerFrameworkGu": {
      "question": "ભારતીય લોકશાહીના રક્ષણમાં \"મૂળભૂત માળખાના સિદ્ધાંત\" નું મહત્વ અને ટીકાઓનું મૂલ્યાંકન કરો. (૨૫૦ શબ્દો)",
      "intro": "કેશવાનંદ ભારતી કેસ (૧૯૭૩) માં અપાયેલ મૂળભૂત માળખાનો સિદ્ધાંત અનુ. ૩૬૮ પર બંધારણીય મર્યાદા મૂકે છે.",
      "bodyPoints": [
        "વિકાસ: શંકરી પ્રસાદ -> ગોલકનાથ -> કેશવાનંદ ભારતી -> મિનર્વા મિલ્સ -> આઈ.આર. કોએલ્હો.",
        "મહત્વ vs ટીકા: લોકશાહી-બિનસાંપ્રદાયિકતાનું રક્ષણ vs ન્યાયિક અતિરેકની ચર્ચા (NJAC ૨૦૧૫)."
      ],
      "conclusion": "આ સિદ્ધાંત ભારતીય બંધારણવાદનું સર્વોચ્ચ રક્ષક કવચ બની રહ્યો છે.",
      "modelAnswer": "૨૪ એપ્રિલ ૧૯૭૩ ના રોજ કેશવાનંદ ભારતી કેસમાં ૧૩ ન્યાયાધીશોની બેન્ચે આપેલો \"મૂળભૂત માળખાનો સિદ્ધાંત\" ભારતીય ન્યાયતંત્રનું સૌથી મહત્વપૂર્ણ યોગદાન છે.\n\nશરૂઆતમાં શંકરી પ્રસાદ કેસ (૧૯૫૧) માં સંસદને અમર્યાદિત સુધારા સત્તા અપાઈ, જ્યારે ગોલકનાથ કેસ (૧૯૬૭) માં મૂળભૂત અધિકારોમાં સુધારા પર સંપૂર્ણ રોક લગાવાઈ. કેશવાનંદ ભારતી કેસે મધ્યમ માર્ગ અપનાવ્યો: સંસદ કોઈપણ ભાગમાં સુધારો કરી શકે છે, પરંતુ બંધારણનું \"મૂળભૂત માળખું\" (લોકશાહી, બિનસાંપ્રદાયિકતા, સંઘવાદ, ન્યાયિક સમીક્ષા, કાયદાનું શાસન) બદલી શકતી નથી.\n\nઈન્દિરા નેહરુ ગાંધી (૧૯૭૫) અને મિનર્વા મિલ્સ (૧૯૮૦) જેવા કેસોમાં આ સિદ્ધાંતે સરમુખત્યારશાહી અટકાવી અને આઈ.આર. કોએલ્હો (૨૦૦૭) દ્વારા ૯મી અનુસૂચિના કાયદાઓને પણ ન્યાયિક સમીક્ષા હેઠળ લાવ્યા.\n\nજોકે ટીકાકારો માને છે કે આ શબ્દ બંધારણમાં નથી અને તેની નિશ્ચિત યાદી ન હોવાથી ૨૦૧૫ માં NJAC જેવા સુધારા રદ થતાં ન્યાયિક અતિરેકની ચર્ચા થાય છે. તેમ છતાં, આ સિદ્ધાંતે ભારતીય બંધારણની આત્માને સુરક્ષિત રાખી છે."
    }
  }
};

export function getChapterMainsAnalysis(chapterOrId: PolityChapterContent | string): PolityMainsAnalysis {
  const chapterId = typeof chapterOrId === 'string' ? chapterOrId : chapterOrId.id;
  const specific = POLITY_MAINS_BY_CHAPTER_ID[chapterId];
  if (specific) return specific;

  let chapter: PolityChapterContent | undefined;
  if (typeof chapterOrId === 'object') {
    chapter = chapterOrId;
  } else if (typeof SANKALP_INDIAN_POLITY_BOOK !== 'undefined' && SANKALP_INDIAN_POLITY_BOOK.chapters) {
    chapter = SANKALP_INDIAN_POLITY_BOOK.chapters.find((c) => c.id === chapterOrId);
  }

  if (chapter?.mainsAnalysis) {
    return chapter.mainsAnalysis;
  }

  if (!chapter) {
    return {
      coreDebateEn: `Analytical framework for ${chapterId}`,
      coreDebateGu: `${chapterId} માટે વિશ્લેષણાત્મક માળખું`,
      detailedAnalysisEn: ['Comprehensive analytical framework for this constitutional topic.'],
      detailedAnalysisGu: ['આ બંધારણીય વિષય માટે વિગતવાર વિશ્લેષણાત્મક માળખું.'],
      keyArgumentsEn: ['Balanced constitutional evaluation.'],
      keyArgumentsGu: ['સંતુલિત બંધારણીય મૂલ્યાંકન.'],
      challengesEn: ['Institutional and administrative challenges.'],
      challengesGu: ['સંસ્થાકીય અને વહીવટી પડકારો.'],
      wayForwardEn: ['Institutional capacity building and adherence to constitutional ethos.'],
      wayForwardGu: ['સંસ્થાકીય ક્ષમતા નિર્માણ અને બંધારણીય મૂલ્યોનું પાલન.'],
      answerFrameworkEn: {
        question: `Critically analyze the constitutional significance of this topic. (150 words)`,
        intro: 'Introduction to the constitutional mandate.',
        bodyPoints: ['Key constitutional provisions', 'Implementation challenges'],
        conclusion: 'Forward-looking conclusion.',
        modelAnswer: 'A balanced assessment of the constitutional provisions and their governance impact.'
      },
      answerFrameworkGu: {
        question: `આ વિષયના બંધારણીય મહત્વનું વિશ્લેષણ કરો. (૧૫૦ શબ્દો)`,
        intro: 'બંધારણીય જોગવાઈઓનો પરિચય.',
        bodyPoints: ['મુખ્ય બંધારણીય જોગવાઈઓ', 'અમલીકરણના પડકારો'],
        conclusion: 'ભવિષ્યલક્ષી નિષ્કર્ષ.',
        modelAnswer: 'બંધારણીય જોગવાઈઓ અને તેના વહીવટી પ્રભાવનું સંતુલિત મૂલ્યાંકન.'
      }
    };
  }

  const cleanTitleEn = chapter.titleEn.replace(/^\d+\.\s*/, '');
  const cleanTitleGu = chapter.titleGu.replace(/^\d+\.\s*/, '');
  const firstSec = chapter.sections[0];
  const secExEn = firstSec?.simpleExplanationEn ?? chapter.examFocusEn;
  const secExGu = firstSec?.simpleExplanationGu ?? chapter.examFocusGu;
  const keyTermsText = firstSec?.keyTerms.join(', ') || cleanTitleEn;

  const modelAnswerEn = `${cleanTitleEn} (${chapter.partTitleEn}) occupies a central position in India’s constitutional architecture and GS Paper II governance.\n\nConstitutionally, this framework establishes clear institutional roles, checks and balances, and citizen-centric safeguards. ${secExEn}\n\nIn practice, its effectiveness depends on balancing constitutional intent with administrative capacity. Key strengths include clear legal grounding (${keyTermsText}) and judicial oversight. However, contemporary governance challenges—such as procedural delays, institutional capacity gaps, and Centre–State or executive–judicial friction—require continuous reform.\n\nFollowing recommendations of expert bodies like the 2nd ARC, Sarkaria/Punchhi Commissions, and NCRWC, strengthening transparency, digital accountability, and cooperative federalism will ensure ${cleanTitleEn} continues to serve democratic governance effectively.`;

  const modelAnswerGu = `${cleanTitleGu} (${chapter.partTitleGu}) એ ભારતીય બંધારણીય માળખા અને મેઈન્સ GS-2 શાસન વ્યવસ્થાનો એક અત્યંત મહત્વપૂર્ણ આધારસ્તંભ છે.\n\nબંધારણીય રીતે આ વ્યવસ્થા સ્પષ્ટ સત્તા-વિભાજન, નિયંત્રણ અને સંતુલન તથા નાગરિક-કેન્દ્રિત સુરક્ષા પૂરી પાડે છે. ${secExGu}\n\nવ્યવહારમાં તેની અસરકારકતા બંધારણીય ભાવના અને વહીવટી કાર્યક્ષમતાના સંતુલન પર આધારિત છે. મુખ્ય પડકારોમાં પ્રક્રિયાગત વિલંબ, સંસ્થાકીય ક્ષમતાનો અભાવ અને જવાબદારીના પ્રશ્નો સામેલ છે. ૨જા વહીવટી સુધારા પંચ (2nd ARC), સરકારિયા/પુંછી આયોગ અને NCRWC ની ભલામણો મુજબ પારદર્શિતા અને ડિજિટલ જવાબદારી વધારવાથી આ વ્યવસ્થા વધુ મજબૂત બનશે.`;

  return {
    coreDebateEn: `Constitutional & Governance Significance of ${cleanTitleEn}: ${chapter.examFocusEn}`,
    coreDebateGu: `${cleanTitleGu} નું બંધારણીય અને શાસકીય મહત્વ: ${chapter.examFocusGu}`,
    detailedAnalysisEn: [
      secExEn,
      `From a Mains GS-II analytical perspective, ${cleanTitleEn} must be evaluated across three dimensions: (1) Constitutional mandate and institutional design, (2) Practical implementation challenges and Supreme Court jurisprudence, and (3) Institutional reforms suggested by expert commissions such as the 2nd ARC, Sarkaria/Punchhi Commissions, and Law Commission.`,
    ],
    detailedAnalysisGu: [
      secExGu,
      `મેઈન્સ GS-2 ના વિશ્લેષણાત્મક દ્રષ્ટિકોણથી ${cleanTitleGu} ને ત્રણ પાસાંથી સમજવું જરૂરી છે: (૧) બંધારણીય જોગવાઈઓ અને માળખું, (૨) અમલીકરણના પડકારો અને સુપ્રીમ કોર્ટના ચુકાદા, અને (૩) સુધારા આયોગો (2nd ARC, સરકારિયા/પુંછી) ની ભલામણો.`,
    ],
    keyArgumentsEn: chapter.summaryPointsEn.length > 0 ? chapter.summaryPointsEn : [chapter.examFocusEn],
    keyArgumentsGu: chapter.summaryPointsGu.length > 0 ? chapter.summaryPointsGu : [chapter.examFocusGu],
    challengesEn: [
      `Balancing constitutional intent with practical administrative implementation across ${keyTermsText}.`,
      'Ensuring institutional independence, transparency, and accountability without executive overreach.',
    ],
    challengesGu: [
      'બંધારણીય ઉદ્દેશ્યો અને વાસ્તવિક વહીવટી અમલીકરણ વચ્ચે સંતુલન જાળવવું.',
      'સંસ્થાકીય સ્વાયત્તતા, પારદર્શિતા અને જવાબદારી સુનિશ્ચિત કરવી.',
    ],
    wayForwardEn: [
      'Strengthen institutional mechanisms through committee recommendations (2nd ARC, Sarkaria/Punchhi, NCRWC), digitization, and citizen-centric accountability.',
    ],
    wayForwardGu: [
      'સુધારા સમિતિઓ (2nd ARC, સરકારિયા/પુંછી) ની ભલામણો, ડિજિટલાઇઝેશન અને નાગરિક-કેન્દ્રિત પારદર્શિતા દ્વારા સંસ્થાઓને મજબૂત બનાવવી.',
    ],
    answerFrameworkEn: {
      question: `Examine the constitutional provisions and contemporary significance of ${cleanTitleEn} in India’s governance. (250 words)`,
      intro: `${cleanTitleEn} forms a vital pillar of India’s constitutional framework (${chapter.partTitleEn}).`,
      bodyPoints: [
        ...(chapter.summaryPointsEn.slice(0, 2)),
        'Significance & Issues: Balancing institutional effectiveness with democratic accountability and judicial safeguards.',
      ],
      conclusion: 'Reforms anchored in constitutional morality and transparency will further strengthen this institutional pillar.',
      modelAnswer: modelAnswerEn,
    },
    answerFrameworkGu: {
      question: `ભારતીય શાસન વ્યવસ્થામાં ${cleanTitleGu} ની બંધારણીય જોગવાઈઓ અને વર્તમાન મહત્વ સમજાવો. (૨૫૦ શબ્દો)`,
      intro: `${cleanTitleGu} ભારતીય બંધારણીય માળખાનો એક મહત્વપૂર્ણ સ્તંભ છે.`,
      bodyPoints: [
        ...(chapter.summaryPointsGu.slice(0, 2)),
        'મહત્વ અને પડકારો: લોકશાહી જવાબદારી અને સંસ્થાકીય કાર્યક્ષમતા વચ્ચે સંતુલન.',
      ],
      conclusion: 'બંધારણીય મૂલ્યો અને પારદર્શિતા પર આધારિત સુધારાઓ આ વ્યવસ્થાને વધુ મજબૂત બનાવશે.',
      modelAnswer: modelAnswerGu,
    },
  };
}

export const SANKALP_INDIAN_POLITY_BOOK: SankalpBookDefinition = {
  "id": "sankalp-indian-polity",
  "slug": "sankalp-indian-polity",
  "titleEn": "Sankalp Indian Polity (Complete UPSC + GPSC Edition)",
  "titleGu": "સંકલ્પ ભારતીય રાજવ્યવસ્થા (સંપૂર્ણ UPSC + GPSC આવૃત્તિ)",
  "subtitleEn": "Original bilingual textbook with simple explanations, diagrams, real-life examples & 2-minute summaries",
  "subtitleGu": "સરળ સમજૂતી, ડાયાગ્રામ, વાસ્તવિક ઉદાહરણો અને ૨-મિનિટના સારાંશ સાથેનું મૌલિક દ્વિભાષી પુસ્તક",
  "authorEn": "Sankalp Academic Team",
  "authorGu": "સંકલ્પ એકેડેમિક ટીમ",
  "subject": "polity",
  "examIds": [
    "gpsc",
    "upsc"
  ],
  "language": "bilingual",
  "descriptionEn": "A complete, original Indian Polity textbook built from the Constitution of India, Bare Acts, and NCERT foundations. Designed specifically for GPSC Class 1-2 and UPSC CSE aspirants in English and Gujarati.",
  "descriptionGu": "ભારતના બંધારણ, મૂળ કાયદાઓ (Bare Acts) અને NCERT ના આધારે તૈયાર કરાયેલ સંપૂર્ણ અને મૌલિક ભારતીય રાજવ્યવસ્થાનું પુસ્તક. GPSC વર્ગ ૧-૨ અને UPSC CSE ના વિદ્યાર્થીઓ માટે ખાસ અંગ્રેજી અને ગુજરાતીમાં.",
  "referenceSourcesEn": [
    "The Constitution of India (Official Text — legislative.gov.in)",
    "NCERT Class 11: Indian Constitution at Work",
    "GCERT Class 11–12 Political Science"
  ],
  "referenceSourcesGu": [
    "ભારતનું બંધારણ (સત્તાવાર પાઠ — legislative.gov.in)",
    "NCERT ધોરણ ૧૧: Indian Constitution at Work",
    "GCERT ધોરણ ૧૧–૧૨ રાજ્યશાસ્ત્ર"
  ],
  "parts": [
    {
      "partNumber": 1,
      "titleEn": "Part I: Constitutional Framework",
      "titleGu": "ભાગ ૧: બંધારણીય માળખું",
      "chapterIds": [
        "polity-ch-01",
        "polity-ch-02",
        "polity-ch-03",
        "polity-ch-04",
        "polity-ch-05",
        "polity-ch-06",
        "polity-ch-07",
        "polity-ch-08",
        "polity-ch-09",
        "polity-ch-10",
        "polity-ch-11"
      ]
    },
    {
      "partNumber": 2,
      "titleEn": "Part II: System of Government",
      "titleGu": "ભાગ ૨: શાસન પ્રણાલી",
      "chapterIds": [
        "polity-ch-12",
        "polity-ch-13",
        "polity-ch-14",
        "polity-ch-15",
        "polity-ch-16"
      ]
    },
    {
      "partNumber": 3,
      "titleEn": "Part III: Central Government",
      "titleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "chapterIds": [
        "polity-ch-17",
        "polity-ch-18",
        "polity-ch-19",
        "polity-ch-20",
        "polity-ch-21",
        "polity-ch-22",
        "polity-ch-23"
      ]
    },
    {
      "partNumber": 4,
      "titleEn": "Part IV: State Government",
      "titleGu": "ભાગ ૪: રાજ્ય સરકાર",
      "chapterIds": [
        "polity-ch-24",
        "polity-ch-25",
        "polity-ch-26",
        "polity-ch-27"
      ]
    },
    {
      "partNumber": 5,
      "titleEn": "Part V: Local Government & Special Areas",
      "titleGu": "ભાગ ૫: સ્થાનિક સ્વરાજ્ય અને વિશેષ વિસ્તારો",
      "chapterIds": [
        "polity-ch-28",
        "polity-ch-29",
        "polity-ch-30",
        "polity-ch-31"
      ]
    },
    {
      "partNumber": 6,
      "titleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "titleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "chapterIds": [
        "polity-ch-32",
        "polity-ch-33",
        "polity-ch-34",
        "polity-ch-35",
        "polity-ch-36",
        "polity-ch-37",
        "polity-ch-38"
      ]
    },
    {
      "partNumber": 7,
      "titleEn": "Part VII: Special Constitutional Provisions & Commissions",
      "titleGu": "ભાગ ૭: વિશેષ બંધારણીય જોગવાઈઓ અને આયોગો",
      "chapterIds": [
        "polity-ch-39",
        "polity-ch-40",
        "polity-ch-41",
        "polity-ch-42",
        "polity-ch-43"
      ]
    }
  ],
  "chapters": [
    {
      "id": "polity-ch-01",
      "chapterNumber": 1,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "1. Historical Background (1773–1947)",
      "titleGu": "૧. બંધારણની ઐતિહાસિક પૃષ્ઠભૂમિ (૧૭૭૩–૧૯૪૭)",
      "readingTimeMinutes": 14,
      "status": "published",
      "examFocusEn": "High-yield for Prelims (GPSC & UPSC): Questions frequently test which Act introduced Governor-General of Bengal vs. India, Dyarchy (1919 vs. 1935), separate electorates, and the three lists of 1935.",
      "examFocusGu": "પ્રિલિમ્સ (GPSC અને UPSC) માટે અત્યંત મહત્વપૂર્ણ: કયા અધિનિયમથી બંગાળના ગવર્નર-જનરલ vs ભારતના ગવર્નર-જનરલ બન્યા, દ્વિમુખી શાસન (૧૯૧૯ vs ૧૯૩૫), અલગ મતદાર મંડળ અને ૧૯૩૫ ની ત્રણ યાદીઓ વિશે વારંવાર પ્રશ્નો પૂછાય છે.",
      "sections": [
        {
          "id": "polity-ch-01-s1",
          "headingEn": "1.1 Why Study British Acts? Company Rule (1773–1858)",
          "headingGu": "૧.૧ બ્રિટિશ અધિનિયમો કેમ ભણવા? કંપની શાસન (૧૭૭૩–૧૮૫૮)",
          "simpleExplanationEn": "The British came to India as traders (East India Company, 1600), not as a government. After winning the Battle of Buxar (1764) and getting Diwani rights (tax collection) in Bengal, Bihar, and Orissa (1765), the Company gained huge territory and power—but corruption and financial losses followed. To control the Company, the British Parliament began passing laws. This period from 1773 to 1858 is called Company Rule. Slowly, power shifted from scattered Presidencies (Bengal, Bombay, Madras) to one central authority, laying the early roots of British administrative centralisation in India.",
          "simpleExplanationGu": "અંગ્રેજો ભારતમાં સરકાર તરીકે નહીં, પરંતુ વેપારી (ઈસ્ટ ઈન્ડિયા કંપની, ૧૬૦૦) તરીકે આવ્યા હતા. બક્સરના યુદ્ધ (૧૭૬૪) પછી બંગાળ, બિહાર અને ઓરિસ્સાના દિવાની હકો (૧૭૬૫) મળતાં કંપની પાસે વિશાળ સત્તા આવી, પરંતુ ભ્રષ્ટાચાર અને આર્થિક નુકસાન વધ્યું. કંપની પર નિયંત્રણ રાખવા બ્રિટિશ સંસદે કાયદા બનાવવાનું શરૂ કર્યું. ૧૭૭૩ થી ૧૮૫૮ ના આ સમયગાળાને \"કંપની શાસન\" કહેવાય છે. ધીમે ધીમે અલગ-અલગ પ્રેસિડેન્સી (બંગાળ, બોમ્બે, મદ્રાસ) ની સત્તા એક કેન્દ્રીય સત્તા હેઠળ આવી.",
          "importantPointsEn": [
            "Regulating Act of 1773: First step by British Parliament to regulate East India Company; Governor of Bengal became Governor-General of Bengal (Lord Warren Hastings, with a 4-member Executive Council); Supreme Court established at Calcutta in 1774 (Chief Justice Sir Elijah Impey + 3 judges).",
            "Act of Settlement of 1781: Amended the 1773 Act; exempted the Governor-General and Council from the jurisdiction of the Supreme Court for official acts and excluded revenue matters.",
            "Pitt’s India Act of 1784: Separated commercial and political functions; Court of Directors (commercial) and Board of Control (political) created a \"Double Government\"; Company territories first called \"British possessions in India\".",
            "Charter Act of 1793 & 1813: 1793 extended Company’s trade monopoly for 20 years and paid Board of Control salaries from Indian revenues. 1813 ended Company’s trade monopoly in India EXCEPT trade in tea and trade with China, allowed Christian missionaries, and allocated ₹1 lakh for Indian education.",
            "Charter Act of 1833: Final step towards centralization; Governor-General of Bengal became Governor-General of India (Lord William Bentinck); ended Company’s commercial activities—it became purely administrative.",
            "Charter Act of 1853: Separated legislative and executive functions of the Governor-General’s Council for the first time (6 new legislative councillors, creating the Indian/Central Legislative Council); introduced the principle of open competition for the civil services. Following the Macaulay Committee on the Indian Civil Service (1854), the first competitive examination was conducted in 1855."
          ],
          "importantPointsGu": [
            "રેગ્યુલેટિંગ એક્ટ ૧૭૭૩: કંપની પર બ્રિટિશ સંસદનું પ્રથમ નિયંત્રણ; બંગાળના ગવર્નરને \"બંગાળના ગવર્નર-જનરલ\" બનાવાયા (પ્રથમ: લોર્ડ વોરન હેસ્ટિંગ્સ, ૪ સભ્યોની કારોબારી પરિષદ); ૧૭૭૪ માં કલકત્તામાં સુપ્રીમ કોર્ટની સ્થાપના (મુખ્ય ન્યાયાધીશ સર એલિઝા ઈમ્પે + ૩ ન્યાયાધીશો).",
            "એક્ટ ઓફ સેટલમેન્ટ ૧૭૮૧: ૧૭૭૩ ના કાયદાની ખામીઓ સુધારી; ગવર્નર-જનરલ અને પરિષદના સત્તાવાર કાર્યો તથા મહેસૂલ બાબતોને સુપ્રીમ કોર્ટના અધિકારક્ષેત્રમાંથી મુક્તિ અપાઈ.",
            "પિટ્સ ઈન્ડિયા એક્ટ ૧૭૮૪: કંપનીના વેપારી અને રાજકીય કાર્યો અલગ કરાયા; કોર્ટ ઓફ ડિરેક્ટર્સ (વેપાર) અને બોર્ડ ઓફ કંટ્રોલ (રાજકારણ) દ્વારા \"દ્વિ-શાસન\" (Double Government) શરૂ થયું.",
            "ચાર્ટર એક્ટ ૧૭૯૩ અને ૧૮૧૩: ૧૭૯૩ થી વેપાર ઈજારો ૨૦ વર્ષ લંબાવાયો. ૧૮૧૩ થી ભારતમાં કંપનીનો વેપારી ઈજારો સમાપ્ત થયો — સિવાય કે \"ચા (Tea) નો વેપાર અને ચીન સાથેનો વેપાર\"; ભારતીય શિક્ષણ માટે ₹૧ લાખની જોગવાઈ થઈ.",
            "ચાર્ટર એક્ટ ૧૮૩૩: કેન્દ્રીકરણનું અંતિમ પગલું; બંગાળના ગવર્નર-જનરલ હવે \"ભારતના ગવર્નર-જનરલ\" બન્યા (પ્રથમ: લોર્ડ વિલિયમ બેન્ટિંક); કંપનીની વેપારી પ્રવૃત્તિઓ સંપૂર્ણ બંધ થઈ.",
            "ચાર્ટર એક્ટ ૧૮૫૩: પ્રથમ વખત ગવર્નર-જનરલની પરિષદના વિધાયી (કાયદાકીય) અને કારોબારી કાર્યો અલગ કરાયા (૬ નવા સભ્યો ઉમેરી કેન્દ્રીય વિધાન પરિષદ બની); સિવિલ સર્વિસ માટે ખુલ્લી સ્પર્ધાનો સિદ્ધાંત સ્વીકારાયો (૧૮૫૪ માં મેકોલે સમિતિનો અહેવાલ આવ્યો અને ૧૮૫૫ માં પ્રથમ સ્પર્ધાત્મક પરીક્ષા યોજાઈ)."
          ],
          "realLifeExampleEn": "Think of how UPSC conducts open competitive civil service exams today, tracing its roots to the 1853 Charter Act principle, the 1854 Macaulay Committee report, and the first examination held in 1855, or how the Supreme Court of Judicature at Fort William, Calcutta (1774, under Sir Elijah Impey) established the earliest British court of record in India (a colonial court, distinct from the present Supreme Court of India inaugurated on 28 January 1950 under our Constitution).",
          "realLifeExampleGu": "આજે જે રીતે UPSC દ્વારા ખુલ્લી સ્પર્ધાત્મક પરીક્ષા લેવાય છે (૧૮૫૩ ના સિદ્ધાંત, ૧૮૫૪ ની મેકોલે સમિતિ અને ૧૮૫૫ ની પ્રથમ પરીક્ષાથી શરૂ) અથવા ૧૭૭૪ માં ફોર્ટ વિલિયમ (કલકત્તા) ખાતે સ્થપાયેલી કોર્ટે બ્રિટિશ ન્યાય વ્યવસ્થાની શરૂઆત કરી (જે ૨૮ જાન્યુઆરી ૧૯૫૦ ના રોજ બંધારણ હેઠળ શરૂ થયેલી આજની સ્વતંત્ર ભારતીય સુપ્રીમ કોર્ટથી અલગ વસાહતી કોર્ટ હતી).",
          "keyTerms": [
            "Regulating Act 1773",
            "Charter Act 1813 (Tea & China)",
            "Double Government (1784)",
            "Lord William Bentinck",
            "Open Competition (1853 Act, 1854 Macaulay, 1855 Exam)"
          ]
        },
        {
          "id": "polity-ch-01-s2",
          "headingEn": "1.2 Crown Rule (1858–1947): Towards Responsible Government",
          "headingGu": "૧.૨ તાજનું શાસન (૧૮૫૮–૧૯૪૭): જવાબદાર શાસન તરફ પ્રયાણ",
          "simpleExplanationEn": "After the Revolt of 1857, Britain realized the East India Company could no longer govern India safely. So the British Crown took direct control in 1858—beginning \"Crown Rule\". Over the next 90 years, Indian national movements pushed Britain to gradually include Indians in law-making (1861, 1892, 1909), introduce elections and provincial power-sharing (1919), and design a detailed federal framework (1935). Finally, the Indian Independence Act of 1947 ended British rule on August 15, 1947.",
          "simpleExplanationGu": "૧૮૫૭ ના વિપ્લવ પછી બ્રિટનને સમજાયું કે કંપની ભારતનું શાસન સુરક્ષિત રીતે ચલાવી શકશે નહીં. તેથી ૧૮૫૮ માં બ્રિટિશ તાજે (Crown) સીધું શાસન હાથમાં લીધું. ત્યારબાદ ભારતીય રાષ્ટ્રીય આંદોલનોના દબાણ હેઠળ બ્રિટને ધીમે ધીમે ભારતીયોને કાયદા ઘડવામાં સામેલ કર્યા (૧૮૬૧, ૧૮૯૨, ૧૯૦૯), ચૂંટણી અને પ્રાંતીય સત્તા આપી (૧૯૧૯) અને ૧૯૩૫ નો વિગતવાર સંઘીય કાયદો બનાવ્યો. અંતે ૧૯૪૭ ના ભારતીય સ્વતંત્રતા અધિનિયમથી ૧૫ ઓગસ્ટ ૧૯૪૭ ના રોજ ભારત સ્વતંત્ર થયું.",
          "importantPointsEn": [
            "Government of India Act 1858: Abolished East India Company; Governor-General of India became Viceroy of India (Lord Canning); ended Double Government; created Secretary of State for India + 15-member Council of India.",
            "Indian Councils Act 1861: Restored legislative powers to Bombay and Madras (decentralization); Lord Canning nominated 3 Indians (1862: Raja of Benaras, Maharaja of Patiala, Sir Dinkar Rao); recognized Portfolio System; gave Viceroy ordinance-making power (6 months).",
            "Indian Councils Act 1892: Increased non-official members while keeping official majority; gave legislative councils the power to DISCUSS the budget and address questions to the executive; introduced limited indirect nomination/election.",
            "Indian Councils Act 1909 (Morley-Minto Reforms): Central Legislative Council grew from 16 to 60; introduced separate electorate for Muslims; Satyendra Prasad Sinha became the first Indian in Viceroy’s Executive Council (Law Member).",
            "Government of India Act 1919 (Montagu-Chelmsford Reforms): Introduced dyarchy in provinces (Transferred vs. Reserved subjects), bicameralism at the Centre (Council of State + Legislative Assembly), and direct elections to the central and provincial legislative councils; 3 of 6 members of the Viceroy’s Executive Council were to be Indians. It also led to the Central Public Service Commission (1926) and the Chamber of Princes (1921).",
            "Government of India Act 1935: Divided powers into Federal (59), Provincial (54), and Concurrent (36) lists; abolished provincial dyarchy and introduced provincial autonomy; introduced bicameralism in 6 of 11 provinces (Bengal, Bombay, Madras, Bihar, Assam, UP); abolished Council of India; provided for Federal Court (1937) and Federal/Provincial/Joint PSCs. (Note: Reserve Bank of India was established separately under the RBI Act, 1934 and commenced operations on April 1, 1935).",
            "Indian Independence Act 1947: Declared India an independent and sovereign state from August 15, 1947; abolished the office of Viceroy; empowered the Constituent Assembly to frame any Constitution. Key 1947 First Cabinet portfolios: Nehru (External Affairs), Sardar Patel (Home & States), Rajendra Prasad (Food & Agriculture), Dr. B.R. Ambedkar (Law), Baldev Singh (Defence), R.K. Shanmukham Chetty (Finance), Maulana Azad (Education)."
          ],
          "importantPointsGu": [
            "ભારત સરકાર અધિનિયમ ૧૮૫૮: કંપની શાસનનો અંત; ગવર્નર-જનરલ હવે \"ભારતના વાઈસરોય\" બન્યા (પ્રથમ: લોર્ડ કેનિંગ); બોર્ડ ઓફ કંટ્રોલ અને કોર્ટ ઓફ ડિરેક્ટર્સ નાબૂદ કરી \"સેક્રેટરી ઓફ સ્ટેટ ફોર ઈન્ડિયા\" નું પદ સર્જાયું.",
            "ભારતીય પરિષદ અધિનિયમ ૧૮૬૧: બોમ્બે અને મદ્રાસને વિધાયી સત્તા પરત આપી (વિકેન્દ્રીકરણ); લોર્ડ કેનિંગે ૩ ભારતીયોને નોમિનેટ કર્યા (૧૮૬૨); પોર્ટફોલિયો સિસ્ટમ (ખાતાકીય પદ્ધતિ) અને વાઈસરોયને વટહુકમ (Ordinance) બહાર પાડવાની સત્તા મળી.",
            "ભારતીય પરિષદ અધિનિયમ ૧૮૯૨: વિધાન પરિષદોને બજેટ પર ચર્ચા કરવાની અને કારોબારીને પ્રશ્નો પૂછવાની સત્તા મળી; પરોક્ષ ચૂંટણી પદ્ધતિની મર્યાદિત શરૂઆત.",
            "ભારતીય પરિષદ અધિનિયમ ૧૯૦૯ (મોર્લે-મિન્ટો સુધારા): કેન્દ્રીય વિધાન પરિષદની સભ્યસંખ્યા ૧૬ થી વધારી ૬૦ કરાઈ; મુસ્લિમો માટે \"અલગ મતદાર મંડળ\" શરૂ થયું; સત્યેન્દ્ર પ્રસાદ સિન્હા વાઈસરોયની કારોબારીમાં પ્રથમ ભારતીય સભ્ય (કાયદા સભ્ય) બન્યા.",
            "ભારત સરકાર અધિનિયમ ૧૯૧૯ (મોન્ટેગ્યુ-ચેમ્સફર્ડ સુધારા): પ્રાંતોમાં \"દ્વિમુખી શાસન\" (Dyarchy — હસ્તાંતરિત અને અનામત વિષયો), કેન્દ્રમાં દ્વિગૃહી વ્યવસ્થા (Council of State + Legislative Assembly) અને કેન્દ્ર તથા પ્રાંતીય વિધાન પરિષદો માટે પ્રત્યક્ષ ચૂંટણી શરૂ થઈ; ૧૯૨૬ માં કેન્દ્રીય જાહેર સેવા આયોગની રચના થઈ.",
            "ભારત સરકાર અધિનિયમ ૧૯૩૫: સત્તાઓને સંઘીય (૫૯), પ્રાંતીય (૫૪) અને સમવર્તી (૩૬) યાદીમાં વહેંચી; પ્રાંતોમાં દ્વિમુખી શાસન નાબૂદ કરી પ્રાંતીય સ્વાયત્તતા આપી; ૧૧ માંથી ૬ પ્રાંતોમાં દ્વિગૃહી વ્યવસ્થા; કાઉન્સિલ ઓફ ઈન્ડિયા નાબૂદ; ફેડરલ કોર્ટ (૧૯૩૭) અને ફેડરલ/પ્રાંતીય/સંયુક્ત PSC ની જોગવાઈ. (નોંધ: RBI ની સ્થાપના અલગથી RBI એક્ટ, ૧૯૩૪ હેઠળ થઈ હતી અને ૧ એપ્રિલ ૧૯૩૫ થી કામગીરી શરૂ થઈ).",
            "ભારતીય સ્વતંત્રતા અધિનિયમ ૧૯૪૭: ૧૫ ઓગસ્ટ ૧૯૪૭ થી ભારત સ્વતંત્ર બન્યું. સ્વતંત્ર ભારતની પ્રથમ કેબિનેટ (૧૯૪૭): નેહરુ (વિદેશ), સરદાર પટેલ (ગૃહ અને રજવાડાં), રાજેન્દ્ર પ્રસાદ (ખાદ્ય અને કૃષિ), ડૉ. બી.આર. આંબેડકર (કાયદો), બલદેવ સિંહ (સંરક્ષણ), શણમુખમ ચેટ્ટી (નાણાં), મૌલાના આઝાદ (શિક્ષણ)."
          ],
          "realLifeExampleEn": "Look at the Seventh Schedule of our Constitution today (Union List, State List, Concurrent List) and the President’s power to issue Ordinances (Article 123). Both ideas evolved directly from the 1935 Act’s three lists and the 1861 Act’s ordinance power—except today they operate under a democratic Constitution instead of a British Viceroy.",
          "realLifeExampleGu": "આજે આપણા બંધારણની ૭મી અનુસૂચિમાં રહેલી ત્રણ યાદીઓ (સંઘ, રાજ્ય અને સમવર્તી યાદી) અને રાષ્ટ્રપતિની વટહુકમ બહાર પાડવાની સત્તા (અનુચ્છેદ ૧૨૩) અનુક્રમે ૧૯૩૫ ના અધિનિયમ અને ૧૮૬૧ ના અધિનિયમમાંથી જ વિકસિત થઈ છે.",
          "keyTerms": [
            "Viceroy Lord Canning",
            "Portfolio System (1861)",
            "Separate Electorate (1909)",
            "Dyarchy (1919)",
            "Three Lists (1935)"
          ]
        }
      ],
      "diagramTitleEn": "Evolution Flow: From Trader Company to Sovereign Republic",
      "diagramTitleGu": "વિકાસ પ્રવાહ: વેપારી કંપનીથી સાર્વભૌમ પ્રજાસત્તાક સુધી",
      "diagramNodes": [
        {
          "id": "node-1773",
          "labelEn": "1773–1833: Centralization",
          "labelGu": "૧૭૭૩–૧૮૩૩: કેન્દ્રીકરણ",
          "detailEn": "Governor of Bengal -> Governor-General of Bengal (1773) -> Governor-General of India (1833)",
          "detailGu": "બંગાળના ગવર્નર -> બંગાળના ગવર્નર-જનરલ (૧૭૭૩) -> ભારતના ગવર્નર-જનરલ (૧૮૩૩)"
        },
        {
          "id": "node-1858",
          "labelEn": "1858–1909: Crown Control & Councils",
          "labelGu": "૧૮૫૮–૧૯૦૯: તાજનું શાસન અને પરિષદો",
          "detailEn": "Viceroy created (1858); Portfolio & Decentralization (1861); Separate Electorates (1909)",
          "detailGu": "વાઈસરોય પદ (૧૮૫૮); ખાતાકીય પદ્ધતિ (૧૮૬૧); અલગ મતદાર મંડળ (૧૯૦૯)"
        },
        {
          "id": "node-1919",
          "labelEn": "1919–1935: Dyarchy to Federal Blueprint",
          "labelGu": "૧૯૧૯–૧૯૩૫: દ્વિમુખી શાસનથી સંઘીય માળખું",
          "detailEn": "Provincial Dyarchy & Bicameralism (1919) -> Provincial Autonomy & 3 Lists (1935)",
          "detailGu": "પ્રાંતીય દ્વિમુખી શાસન અને દ્વિગૃહી (૧૯૧૯) -> પ્રાંતીય સ્વાયત્તતા અને ૩ યાદી (૧૯૩૫)"
        },
        {
          "id": "node-1947",
          "labelEn": "1947: Sovereignty",
          "labelGu": "૧૯૪૭: સાર્વભૌમત્વ",
          "detailEn": "Independence Act 1947 ends British Paramountcy; Constituent Assembly becomes sovereign.",
          "detailGu": "સ્વતંત્રતા અધિનિયમ ૧૯૪૭ થી બ્રિટિશ સર્વોપરિતાનો અંત; બંધારણ સભા સાર્વભૌમ બની."
        }
      ],
      "comparisonTable": {
        "titleEn": "Quick Exam Comparison: 1909 vs 1919 vs 1935 Acts",
        "titleGu": "પરીક્ષાલક્ષી તુલના: ૧૯૦૯ vs ૧૯૧૯ vs ૧૯૩૫ અધિનિયમો",
        "headersEn": [
          "Feature",
          "1909 Act (Morley-Minto)",
          "1919 Act (Montagu-Chelmsford)",
          "1935 Act"
        ],
        "headersGu": [
          "બાબત",
          "૧૯૦૯ (મોર્લે-મિન્ટો)",
          "૧૯૧૯ (મોન્ટેગ્યુ-ચેમ્સફર્ડ)",
          "૧૯૩૫ અધિનિયમ"
        ],
        "rowsEn": [
          [
            "Central Legislature",
            "Expanded (16 -> 60)",
            "Bicameral + Direct Elections",
            "Bicameral (Federal Assembly + Council of States)"
          ],
          [
            "Provincial System",
            "Non-official majority",
            "Dyarchy (Transferred & Reserved)",
            "Provincial Autonomy (Dyarchy abolished)"
          ],
          [
            "Electoral Representation & Special Electorates",
            "Separate electorate introduced for Muslims",
            "Separate electorates extended to Sikhs, Indian Christians, Anglo-Indians, Europeans",
            "Joint electorates with reserved seats for Depressed Classes (per Poona Pact 1932); special/separate representation for Women & Labour"
          ],
          [
            "Key Institutions",
            "1st Indian in Executive Council (S.P. Sinha)",
            "Central Public Service Commission (1926)",
            "Federal Court (1937) & Federal/Provincial/Joint PSCs"
          ]
        ],
        "rowsGu": [
          [
            "કેન્દ્રીય ધારાસભા",
            "વિસ્તરણ (૧૬ -> ૬૦)",
            "દ્વિગૃહી + પ્રત્યક્ષ ચૂંટણી",
            "દ્વિગૃહી વ્યવસ્થા"
          ],
          [
            "પ્રાંતીય વ્યવસ્થા",
            "બિન-સરકારી બહુમતી",
            "દ્વિમુખી શાસન (હસ્તાંતરિત અને અનામત)",
            "પ્રાંતીય સ્વાયત્તતા (દ્વિમુખી શાસન નાબૂદ)"
          ],
          [
            "ચૂંટણી પ્રતિનિધિત્વ અને વિશેષ મતદાર મંડળ",
            "મુસ્લિમો માટે અલગ મતદાર મંડળ શરૂ",
            "શીખ, ભારતીય ખ્રિસ્તી, એંગ્લો-ઈન્ડિયન, યુરોપિયન",
            "પૂના કરાર (૧૯૩૨) મુજબ દલિત વર્ગ માટે સંયુક્ત મતદાર મંડળમાં અનામત બેઠકો; મહિલાઓ અને કામદારો માટે વિશેષ પ્રતિનિધિત્વ"
          ],
          [
            "મુખ્ય સંસ્થાઓ",
            "કારોબારીમાં પ્રથમ ભારતીય (એસ.પી. સિન્હા)",
            "કેન્દ્રીય જાહેર સેવા આયોગ (૧૯૨૬)",
            "ફેડરલ કોર્ટ (૧૯૩૭) અને ફેડરલ/પ્રાંતીય/સંયુક્ત PSC"
          ]
        ]
      },
      "summaryPointsEn": [
        "1773: First parliamentary regulation; Governor-General of Bengal (Warren Hastings); Calcutta Supreme Court (1774).",
        "1833: Governor-General of India (William Bentinck); Company becomes purely administrative.",
        "1858: Crown Rule begins; Viceroy (Lord Canning); Secretary of State for India created.",
        "1909: Communal/separate electorate introduced; S.P. Sinha joins Executive Council.",
        "1919: Provincial Dyarchy, Central Bicameralism, Direct Elections.",
        "1935: Provincial Autonomy, 3 Legislative Lists (59/54/36), Federal Court (1937)."
      ],
      "summaryPointsGu": [
        "૧૭૭૩: બંગાળના ગવર્નર-જનરલ (વોરન હેસ્ટિંગ્સ); કલકત્તામાં સુપ્રીમ કોર્ટ (૧૭૭૪).",
        "૧૮૩૩: ભારતના ગવર્નર-જનરલ (વિલિયમ બેન્ટિંક); કંપની માત્ર વહીવટી સંસ્થા બની.",
        "૧૮૫૮: તાજનું શાસન શરૂ; વાઈસરોય (લોર્ડ કેનિંગ); સેક્રેટરી ઓફ સ્ટેટ પદ.",
        "૧૯૦૯: અલગ મતદાર મંડળ; એસ.પી. સિન્હા કારોબારી પરિષદમાં પ્રથમ ભારતીય.",
        "૧૯૧૯: પ્રાંતોમાં દ્વિમુખી શાસન, કેન્દ્રમાં દ્વિગૃહી ધારાસભા અને પ્રત્યક્ષ ચૂંટણી.",
        "૧૯૩૫: પ્રાંતીય સ્વાયત્તતા, ૩ યાદીઓ (૫૯/૫૪/૩૬), ફેડરલ કોર્ટ (૧૯૩૭)."
      ]
    },
    {
      "id": "polity-ch-02",
      "chapterNumber": 2,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "2. Making of the Constitution",
      "titleGu": "૨. બંધારણનું ઘડતર (Making of the Constitution)",
      "readingTimeMinutes": 12,
      "status": "published",
      "examFocusEn": "Frequently asked in GPSC & UPSC: Key dates (Dec 9, Dec 11, Dec 13, 1946; Jan 22, 1947; Nov 26, 1949; Jan 26, 1950), Drafting Committee members, and Major Committees & their Chairmen.",
      "examFocusGu": "GPSC અને UPSC માં વારંવાર પૂછાતા પ્રશ્નો: મહત્વપૂર્ણ તારીખો (૯, ૧૧, ૧૩ ડિસેમ્બર ૧૯૪૬; ૨૨ જાન્યુઆરી ૧૯૪૭; ૨૬ નવેમ્બર ૧૯૪૯; ૨૬ જાન્યુઆરી ૧૯૫૦), મુસદ્દા સમિતિના સભ્યો અને મુખ્ય સમિતિઓના અધ્યક્ષો.",
      "sections": [
        {
          "id": "polity-ch-02-s1",
          "headingEn": "2.1 Demand & Composition of the Constituent Assembly",
          "headingGu": "૨.૧ બંધારણ સભાની માંગ અને રચના",
          "simpleExplanationEn": "A Constitution is not written overnight by one person—it needs a representative body of the country’s people. In 1934, M.N. Roy first proposed a Constituent Assembly for India. In 1946, the Cabinet Mission Plan created a 389-member Assembly: 296 seats from British Indian provinces (indirectly elected by provincial assembly members) and 93 seats from Princely States (nominated by rulers). Because seats were roughly 1 per million people, the Assembly represented India’s regions, communities, and legal minds.",
          "simpleExplanationGu": "બંધારણ કોઈ એક વ્યક્તિ દ્વારા રાતોરાત લખાતું નથી; તેના માટે દેશના પ્રતિનિધિઓની સભા જરૂરી હોય છે. ૧૯૩૪ માં સૌપ્રથમ એમ.એન. રોયે બંધારણ સભાનો વિચાર આપ્યો. ૧૯૪૬ માં કેબિનેટ મિશન યોજના હેઠળ ૩૮૯ સભ્યોની બંધારણ સભા રચાઈ: બ્રિટિશ ભારતની ૨૯૬ બેઠકો (પ્રાંતીય ધારાસભાઓ દ્વારા પરોક્ષ ચૂંટણી) અને દેશી રજવાડાંની ૯૩ બેઠકો (શાસકો દ્વારા નિયુક્ત). દર ૧૦ લાખની વસ્તીએ આશરે ૧ બેઠક ફાળવાઈ હતી.",
          "importantPointsEn": [
            "1934: M.N. Roy first put forward the idea of a Constituent Assembly; 1935: INC officially demanded it; 1940: Accepted in principle in the August Offer.",
            "November 1946: Constituent Assembly constituted under Cabinet Mission Plan (total 389 seats: 292 Governors’ Provinces + 4 Chief Commissioners’ Provinces + 93 Princely States).",
            "July–August 1946 Elections (296 seats): INC won 208, Muslim League won 73, small groups/independents won 15.",
            "15 Women Members: Included Hansa Mehta (Gujarat/Bombay), Sarojini Naidu, Rajkumari Amrit Kaur, Sucheta Kripalani, Durgabai Deshmukh, Begum Aizaz Rasul, Vijaya Lakshmi Pandit, and Dakshayani Velayudhan.",
            "After Partition (1947): Total strength came down from 389 to 299 (229 from Indian Provinces + 70 from Princely States)."
          ],
          "importantPointsGu": [
            "૧૯૩૪: એમ.એન. રોયે સૌપ્રથમ બંધારણ સભાનો વિચાર રજૂ કર્યો; ૧૯૩૫: ભારતીય રાષ્ટ્રીય કોંગ્રેસે સત્તાવાર માંગ કરી; ૧૯૪૦: ઓગસ્ટ ઓફરમાં સૈદ્ધાંતિક સ્વીકાર.",
            "નવેમ્બર ૧૯૪૬: કેબિનેટ મિશન યોજના હેઠળ રચના (કુલ ૩૮૯ બેઠકો: ૨૯૨ ગવર્નરોના પ્રાંત + ૪ ચીફ કમિશનર પ્રાંત + ૯૩ દેશી રજવાડાં).",
            "જુલાઈ–ઓગસ્ટ ૧૯૪૬ ની ચૂંટણી (૨૯૬ બેઠકો): કોંગ્રેસ ૨૦૮, મુસ્લિમ લીગ ૭૩, અન્ય/અપક્ષ ૧૫.",
            "૧૫ મહિલા સભ્યો: જેમાં હંસાબેન મહેતા (ગુજરાત/બોમ્બે), સરોજિની નાયડુ, રાજકુમારી અમૃત કૌર, સુચેતા કૃપલાની, દુર્ગાબાઈ દેશમુખ, બેગમ એજાઝ રસૂલ, વિજયા લક્ષ્મી પંડિત વગેરે સામેલ હતા.",
            "ભાગલા (૧૯૪૭) પછી: કુલ સભ્યસંખ્યા ૩૮૯ થી ઘટીને ૨૯૯ થઈ (૨૨૯ ભારતીય પ્રાંતો + ૭૦ દેશી રજવાડાં)."
          ],
          "realLifeExampleEn": "Today, Rajya Sabha MPs are also elected indirectly by state MLAs using proportional representation—the exact same method (single transferable vote) used to elect the 296 provincial members of the Constituent Assembly in 1946 (while the 93 Princely State representatives were nominated by their rulers).",
          "realLifeExampleGu": "આજે જે રીતે રાજ્યસભાના સાંસદોની ચૂંટણી રાજ્યોના ધારાસભ્યો દ્વારા પ્રમાણસર પ્રતિનિધિત્વ (STV) પદ્ધતિથી થાય છે, બિલકુલ તે જ પદ્ધતિથી ૧૯૪૬ માં બંધારણ સભાના પ્રાંતીય ૨૯૬ સભ્યો ચૂંટાયા હતા (જ્યારે ૯૩ રજવાડાંના સભ્યો શાસકો દ્વારા નિયુક્ત હતા).",
          "keyTerms": [
            "M.N. Roy (1934)",
            "Cabinet Mission Plan (1946)",
            "389 -> 299 Members",
            "15 Women (Hansa Mehta)"
          ]
        },
        {
          "id": "polity-ch-02-s2",
          "headingEn": "2.2 Working, Key Committees, Facts & Mains Criticism",
          "headingGu": "૨.૨ કાર્યપદ્ધતિ, મુખ્ય સમિતિઓ, તથ્યો અને મેઈન્સ વિવેચન",
          "simpleExplanationEn": "To manage such a massive task smoothly, the Constituent Assembly worked through 8 major committees and several minor committees—on Union powers, Provincial constitutions, Fundamental Rights, and finally the 7-member Drafting Committee chaired by Dr. B.R. Ambedkar. The Assembly sat for 165 sitting days in total across 11 sessions, of which 114 days were spent considering the Draft Constitution over 2 years, 11 months, and 17 days. On November 26, 1949, the Constitution was adopted; 284 members signed it on January 24, 1950, and on January 26, 1950, India became a Republic.",
          "simpleExplanationGu": "આટલું મોટું કાર્ય વ્યવસ્થિત રીતે પૂર્ણ કરવા બંધારણ સભાએ ૮ મુખ્ય સમિતિઓ અને અન્ય નાની સમિતિઓ બનાવી—જેમ કે સંઘ શક્તિ સમિતિ, પ્રાંતીય બંધારણ સમિતિ, મૂળભૂત અધિકાર સમિતિ અને અંતે ડૉ. બી.આર. આંબેડકરની અધ્યક્ષતામાં ૭ સભ્યોની મુસદ્દા સમિતિ (Drafting Committee). કુલ ૧૬૫ બેઠક દિવસોમાંથી ૧૧૪ દિવસ મુસદ્દા બંધારણ પર વિચારણામાં વીત્યા (કુલ સમય: ૨ વર્ષ, ૧૧ મહિના અને ૧૭ દિવસ). ૨૬ નવેમ્બર ૧૯૪૯ ના રોજ બંધારણ સ્વીકારાયું, ૨૪ જાન્યુઆરી ૧૯૫૦ ના રોજ ૨૮૪ સભ્યોએ હસ્તાક્ષર કર્યા અને ૨૬ જાન્યુઆરી ૧૯૫૦ થી ભારત પ્રજાસત્તાક બન્યું.",
          "importantPointsEn": [
            "First Meeting (Dec 9, 1946): Temporary President Dr. Sachchidananda Sinha; Muslim League boycotted (official parliamentary records confirm 207 members attended and signed the register, including 9 women).",
            "Dec 11, 1946: Dr. Rajendra Prasad elected permanent President; H.C. Mukherjee (and later V.T. Krishnamachari) as Vice-Presidents; Sir B.N. Rau appointed Constitutional Advisor.",
            "Dec 13, 1946: Jawaharlal Nehru moved the Objectives Resolution (adopted unanimously on Jan 22, 1947).",
            "Drafting Committee (Aug 29, 1947): 7 members — Dr. B.R. Ambedkar (Chairman), N. Gopalaswami Ayyangar, Alladi Krishnaswami Ayyar, Dr. K.M. Munshi, Syed Mohammad Saadullah, N. Madhava Rau (replaced B.L. Mitter), T.T. Krishnamachari (replaced D.P. Khaitan).",
            "Important Assembly Facts: Symbol/Seal = Elephant; Secretary = H.V.R. Iyengar; Chief Draftsman = S.N. Mukherjee; English Calligrapher = Prem Behari Narain Raizada; Hindi Calligrapher = Vasant Krishan Vaidya; Illumination = Nandalal Bose & Beohar Rammanohar Sinha.",
            "Nov 26, 1949 (Constitution Day): Adopted with Preamble, 395 Articles, and 8 Schedules. Jan 24, 1950: 284 members signed the calligraphed Constitution. Jan 26, 1950 (Republic Day): Full Constitution commenced (total duration: 2 years, 11 months, 17 days; 11 sessions, 165 sitting days in total, of which 114 days were spent considering the Draft Constitution).",
            "Mains Criticism: Critics argued the Assembly was (1) not directly elected by universal adult franchise, (2) initially not sovereign until Independence Act 1947, (3) time-consuming, and (4) dominated by Congress and lawyers."
          ],
          "importantPointsGu": [
            "પ્રથમ બેઠક (૯ ડિસેમ્બર ૧૯૪૬): અસ્થાયી અધ્યક્ષ ડૉ. સચ્ચિદાનંદ સિંહા; મુસ્લિમ લીગે બહિષ્કાર કર્યો (સત્તાવાર સંસદીય રેકોર્ડ મુજબ ૨૦૭ સભ્યો હાજર રહ્યા હતા).",
            "૧૧ ડિસેમ્બર ૧૯૪૬: ડૉ. રાજેન્દ્ર પ્રસાદ સ્થાયી અધ્યક્ષ; એચ.સી. મુખર્જી (અને ત્યારબાદ વી.ટી. કૃષ્ણમાચારી) ઉપાધ્યક્ષ; સર બી.એન. રાવ બંધારણીય સલાહકાર.",
            "૧૩ ડિસેમ્બર ૧૯૪૬: જવાહરલાલ નેહરુએ \"ઉદ્દેશ્ય પ્રસ્તાવ\" (Objectives Resolution) રજૂ કર્યો, જે ૨૨ જાન્યુઆરી ૧૯૪૭ ના રોજ સર્વસંમતિથી પસાર થયો.",
            "મુસદ્દા સમિતિ (૨૯ ઓગસ્ટ ૧૯૪૭): ૭ સભ્યો — ડૉ. બી.આર. આંબેડકર (અધ્યક્ષ), એન. ગોપાલાસ્વામી આયંગર, અલ્લાદી કૃષ્ણસ્વામી અય્યર, ડૉ. કે.એમ. મુનશી, સૈયદ મોહમ્મદ સાદુલ્લાહ, એન. માધવ રાવ (બી.એલ. મિત્તરના સ્થાને), ટી.ટી. કૃષ્ણમાચારી (ડી.પી. ખૈતાનના સ્થાને).",
            "મહત્વના તથ્યો: સભાનું પ્રતીક = હાથી (Elephant); સચિવ = એચ.વી.આર. આયંગર; મુખ્ય ડ્રાફ્ટ્સમેન = એસ.એન. મુખર્જી; અંગ્રેજી સુલેખક (Calligrapher) = પ્રેમ બિહારી નારાયણ રાયઝાદા; હિન્દી સુલેખક = વસંત કૃષ્ણ વૈદ્ય; સુશોભન = નંદલાલ બોઝ અને બેઓહર રામમનોહર સિન્હા.",
            "૨૬ નવેમ્બર ૧૯૪૯ (બંધારણ દિવસ): આમુખ, ૩૯૫ અનુચ્છેદ અને ૮ અનુસૂચિઓ સાથે સ્વીકારાયું. ૨૪ જાન્યુઆરી ૧૯૫૦: ૨૮૪ સભ્યોએ હસ્તાક્ષર કર્યા. ૨૬ જાન્યુઆરી ૧૯૫૦: સંપૂર્ણ અમલ (સમયગાળો: ૨ વર્ષ, ૧૧ મહિના, ૧૭ દિવસ; ૧૧ સત્રો, ૧૬૫ બેઠક દિવસો જેમાં ૧૧૪ દિવસ મુસદ્દા પર).",
            "મેઈન્સ માટે વિવેચન: ટીકાકારો મુજબ સભા (૧) સાર્વત્રિક પુખ્ત મતાધિકારથી સીધી ચૂંટાયેલી નહોતી, (૨) ૧૯૪૭ પહેલાં સાર્વભૌમ નહોતી, (૩) ઘણો સમય લીધો, અને (૪) કોંગ્રેસ તથા વકીલોનું પ્રભુત્વ હતું."
          ],
          "realLifeExampleEn": "Since 2015, India officially celebrates November 26 every year as Constitution Day (Samvidhan Divas) in schools, courts, and government offices to honour the adoption of the Constitution on November 26, 1949.",
          "realLifeExampleGu": "૨૬ નવેમ્બર ૧૯૪૯ ના રોજ બંધારણ અપનાવાયું હોવાથી, ૨૦૧૫ થી ભારતમાં દર વર્ષે ૨૬ નવેમ્બરને \"બંધારણ દિવસ\" (સંવિધાન દિવસ) તરીકે ઉજવવામાં આવે છે.",
          "keyTerms": [
            "Objectives Resolution",
            "Drafting Committee (7 Members)",
            "Elephant Seal",
            "Prem Behari Narain Raizada"
          ]
        }
      ],
      "comparisonTable": {
        "titleEn": "All 8 Major Committees of the Constituent Assembly & Key Sub-Committees",
        "titleGu": "બંધારણ સભાની તમામ ૮ મુખ્ય સમિતિઓ અને પેટા-સમિતિઓ",
        "headersEn": [
          "Committee",
          "Chairman"
        ],
        "headersGu": [
          "સમિતિનું નામ",
          "અધ્યક્ષ"
        ],
        "rowsEn": [
          [
            "1. Union Powers Committee & 2. Union Constitution Committee",
            "Jawaharlal Nehru"
          ],
          [
            "3. States Committee (Negotiating with States)",
            "Jawaharlal Nehru"
          ],
          [
            "4. Provincial Constitution Committee",
            "Sardar Vallabhbhai Patel"
          ],
          [
            "5. Advisory Committee on Fundamental Rights, Minorities & Tribal Areas",
            "Sardar Vallabhbhai Patel (Sub-committees: FR — J.B. Kripalani; Minorities — H.C. Mukherjee)"
          ],
          [
            "6. Drafting Committee",
            "Dr. B.R. Ambedkar"
          ],
          [
            "7. Rules of Procedure Committee & 8. Steering Committee",
            "Dr. Rajendra Prasad"
          ]
        ],
        "rowsGu": [
          [
            "૧. સંઘ શક્તિ સમિતિ અને ૨. સંઘ બંધારણ સમિતિ",
            "જવાહરલાલ નેહરુ"
          ],
          [
            "૩. રાજ્યો સાથે વાટાઘાટ સમિતિ (States Committee)",
            "જવાહરલાલ નેહરુ"
          ],
          [
            "૪. પ્રાંતીય બંધારણ સમિતિ",
            "સરદાર વલ્લભભાઈ પટેલ"
          ],
          [
            "૫. મૂળભૂત અધિકારો, લઘુમતી અને આદિજાતિ સલાહકાર સમિતિ",
            "સરદાર પટેલ (પેટા-સમિતિ: મૂળભૂત અધિકાર — જે.બી. કૃપલાની; લઘુમતી — એચ.સી. મુખર્જી)"
          ],
          [
            "૬. મુસદ્દા સમિતિ (Drafting Committee)",
            "ડૉ. બી.આર. આંબેડકર"
          ],
          [
            "૭. કાર્યવાહી નિયમ સમિતિ અને ૮. સંચાલન સમિતિ",
            "ડૉ. રાજેન્દ્ર પ્રસાદ"
          ]
        ]
      },
      "summaryPointsEn": [
        "1934: M.N. Roy’s idea -> 1946: Cabinet Mission Plan (389 seats; 299 after Partition).",
        "Dec 9, 1946: First sitting (Sachchidananda Sinha); Dec 11: Rajendra Prasad President; Dec 13: Objectives Resolution.",
        "Aug 29, 1947: 7-member Drafting Committee chaired by Dr. B.R. Ambedkar.",
        "Nov 26, 1949: Adopted (Preamble, 395 Articles, 8 Schedules); Jan 26, 1950: Full commencement.",
        "National Flag adopted: July 22, 1947; National Anthem & Song: Jan 24, 1950."
      ],
      "summaryPointsGu": [
        "૧૯૩૪: એમ.એન. રોયનો વિચાર -> ૧૯૪૬: કેબિનેટ મિશન (૩૮૯ બેઠકો; ભાગલા પછી ૨૯૯).",
        "૯ ડિસે. ૧૯૪૬: પ્રથમ બેઠક (સચ્ચિદાનંદ સિંહા); ૧૧ ડિસે.: રાજેન્દ્ર પ્રસાદ અધ્યક્ષ; ૧૩ ડિસે.: ઉદ્દેશ્ય પ્રસ્તાવ.",
        "૨૯ ઓગસ્ટ ૧૯૪૭: ડૉ. બી.આર. આંબેડકરની અધ્યક્ષતામાં ૭ સભ્યોની મુસદ્દા સમિતિ.",
        "૨૬ નવે. ૧૯૪૯: સ્વીકાર (આમુખ, ૩૯૫ અનુચ્છેદ, ૮ અનુસૂચિ); ૨૬ જાન્યુ. ૧૯૫૦: સંપૂર્ણ અમલ.",
        "રાષ્ટ્રધ્વજ સ્વીકાર: ૨૨ જુલાઈ ૧૯૪૭; રાષ્ટ્રગીત અને રાષ્ટ્રગાન: ૨૪ જાન્યુઆરી ૧૯૫૦."
      ]
    },
    {
      "id": "polity-ch-03",
      "chapterNumber": 3,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "3. Preamble of the Constitution",
      "titleGu": "૩. બંધારણનું આમુખ (Preamble)",
      "readingTimeMinutes": 10,
      "status": "published",
      "examFocusEn": "Classic GPSC + UPSC Prelims & Mains topic: Exact sequence of words (Sovereign, Socialist, Secular, Democratic, Republic), 42nd Amendment (1976), and Berubari vs. Kesavananda Bharati cases.",
      "examFocusGu": "GPSC અને UPSC પ્રિલિમ્સ તથા મેઈન્સ માટે મહત્વનો મુદ્દો: શબ્દોનો ચોક્કસ ક્રમ (સાર્વભૌમ, સમાજવાદી, બિનસાંપ્રદાયિક, લોકશાહી, પ્રજાસત્તાક), ૪૨મો સુધારો (૧૯૭૬), અને બેરુબારી vs કેશવાનંદ ભારતી કેસ.",
      "sections": [
        {
          "id": "polity-ch-03-s1",
          "headingEn": "3.1 Meaning, Source & Key Ideals of the Preamble",
          "headingGu": "૩.૧ આમુખનો અર્થ, સ્ત્રોત અને મુખ્ય આદર્શો",
          "simpleExplanationEn": "The Preamble is like the introduction and identity card of the Indian Constitution. Before you read 400+ Articles, the Preamble tells you in one single sentence: Who made this Constitution (\"We, the People of India\"), what kind of country India is (Sovereign, Socialist, Secular, Democratic, Republic), and what goals it promises every citizen (Justice, Liberty, Equality, Fraternity). It is based on Jawaharlal Nehru’s Objectives Resolution.",
          "simpleExplanationGu": "આમુખ એ ભારતીય બંધારણની પ્રસ્તાવના અને ઓળખપત્ર (Identity Card) જેવું છે. ૪૦૦ થી વધુ અનુચ્છેદો વાંચતા પહેલા જ આમુખ એક વાક્યમાં જણાવે છે કે આ બંધારણ કોણે બનાવ્યું (\"અમે ભારતના લોકોએ\"), ભારત કેવો દેશ છે (સાર્વભૌમ, સમાજવાદી, બિનસાંપ્રદાયિક, લોકશાહી, પ્રજાસત્તાક) અને તે દરેક નાગરિકને કયા આદર્શોની ખાતરી આપે છે (ન્યાય, સ્વતંત્રતા, સમાનતા, બંધુતા). તે જવાહરલાલ નેહરુના ઉદ્દેશ્ય પ્રસ્તાવ પર આધારિત છે.",
          "importantPointsEn": [
            "Source of Authority: \"We, the People of India\" — ultimate sovereignty lies with the people of India.",
            "Sovereign & Republic: India is neither a dependency nor a dominion; Commonwealth/UN membership does not limit sovereignty. Republic means an elected Head of State (President) with no privileged class.",
            "Socialist & Secular (42nd Amendment, 1976): India follows Democratic Socialism (mixed economy where public & private sectors coexist, aiming to eliminate poverty and inequality), NOT State Socialism. For Secularism, the Indian Constitution embodies Positive Secularism: the State has no official religion, treats all religions equally (Sarva Dharma Sambhava), guarantees individual freedom of conscience and religion (Arts. 25–28), and maintains regulatory authority over secular aspects and social reform (S.R. Bommai case held secularism is part of the Basic Structure).",
            "Democratic: Representative Parliamentary Democracy covering Political, Social, and Economic Democracy (Dr. Ambedkar noted political democracy cannot endure without social democracy).",
            "Global Roots of Ideals: Justice (Social, Economic, Political) is taken from the Russian Revolution (1917); Liberty, Equality, and Fraternity are taken from the French Revolution (1789).",
            "42nd Amendment (1976): The ONLY time the Preamble was amended, adding three words — Socialist, Secular, and Integrity. Adoption date mentioned: November 26, 1949.",
            "Famous Quotes: N.A. Palkhivala (\"Identity card of the Constitution\"); K.M. Munshi (\"Horoscope of our sovereign democratic republic\"); Thakur Das Bhargava (\"Soul of the Constitution\"); Sir Ernest Barker (\"Key-note to the Constitution\")."
          ],
          "importantPointsGu": [
            "સત્તાનો સ્ત્રોત: \"અમે ભારતના લોકો\" — અંતિમ સાર્વભૌમત્વ ભારતની જનતામાં રહેલું છે.",
            "સાર્વભૌમ અને પ્રજાસત્તાક: ભારત કોઈ અન્ય દેશના નિયંત્રણમાં નથી (કોમનવેલ્થ કે UN નું સભ્યપદ સાર્વભૌમત્વ ઘટાડતું નથી). પ્રજાસત્તાક એટલે રાષ્ટ્રના વડા (રાષ્ટ્રપતિ) ચૂંટાયેલા હોય છે.",
            "સમાજવાદી અને બિનસાંપ્રદાયિક (૪૨મો સુધારો, ૧૯૭૬): ભારત \"લોકશાહી સમાજવાદ\" (મિશ્ર અર્થતંત્ર — ગરીબી અને અસમાનતા દૂર કરવાનો હેતુ) અપનાવે છે. બિનસાંપ્રદાયિકતા સંદર્ભે ભારત \"સકારાત્મક બિનસાંપ્રદાયિકતા\" ધરાવે છે: રાજ્યનો કોઈ સત્તાવાર ધર્મ નથી, તમામ ધર્મોને સમાન સન્માન અને રક્ષણ મળે છે (સર્વ ધર્મ સમભાવ — અનુચ્છેદ ૨૫–૨૮), અને રાજ્ય સામાજિક સુધારણા માટે નિયમન સત્તા ધરાવે છે (એસ.આર. બોમ્માઈ કેસ મુજબ બિનસાંપ્રદાયિકતા એ મૂળભૂત માળખાનો ભાગ છે).",
            "લોકશાહી: પ્રતિનિધિ સંસદીય લોકશાહી, જેમાં રાજકીય, સામાજિક અને આર્થિક લોકશાહીનો સમાવેશ થાય છે (ડૉ. આંબેડકર મુજબ સામાજિક લોકશાહી વિના રાજકીય લોકશાહી ટકી શકે નહીં).",
            "વૈશ્વિક પ્રેરણા: ન્યાય (સામાજિક, આર્થિક, રાજકીય) રશિયન ક્રાંતિ (૧૯૧૭) માંથી, જ્યારે સ્વતંત્રતા, સમાનતા અને બંધુતા ફ્રેન્ચ ક્રાંતિ (૧૭૮૯) માંથી લેવાયા છે.",
            "૪૨મો સુધારો (૧૯૭૬): આમુખમાં માત્ર એક જ વાર સુધારો થયો — સમાજવાદી, બિનસાંપ્રદાયિક અને અખંડિતતા શબ્દો ઉમેરાયા. આમુખમાં ઉલ્લેખિત તારીખ: ૨૬ નવેમ્બર, ૧૯૪૯.",
            "પ્રસિદ્ધ વિધાનો: એન.એ. પાલખીવાલા (\"બંધારણનું ઓળખપત્ર\"); કે.એમ. મુનશી (\"સાર્વભૌમ લોકશાહી પ્રજાસત્તાકની જન્મકુંડળી\"); ઠાકુર દાસ ભાર્ગવ (\"બંધારણનો આત્મા\"); અર્નેસ્ટ બાર્કર (\"બંધારણની ચાવીરૂપ નોંધ\")."
          ],
          "realLifeExampleEn": "Why is India called a \"Republic\" while the UK is a \"Democracy\" but not a Republic? Because in India, the Head of State (the President) is elected—not a hereditary King or Queen. Any Indian citizen who meets the eligibility criteria can become President.",
          "realLifeExampleGu": "બ્રિટન લોકશાહી હોવા છતાં \"પ્રજાસત્તાક\" નથી, જ્યારે ભારત \"પ્રજાસત્તાક\" (Republic) છે. કેમ? કારણ કે ભારતમાં રાષ્ટ્રના વડા (રાષ્ટ્રપતિ) વંશપરંપરાગત રાજા-રાણી નથી, પરંતુ ચૂંટાયેલા હોય છે—કોઈ પણ લાયક ભારતીય નાગરિક રાષ્ટ્રપતિ બની શકે છે.",
          "keyTerms": [
            "Sovereign Socialist Secular Democratic Republic",
            "42nd Amendment (1976)",
            "Justice, Liberty, Equality, Fraternity"
          ]
        },
        {
          "id": "polity-ch-03-s2",
          "headingEn": "3.2 Is the Preamble Part of the Constitution? (Supreme Court Cases)",
          "headingGu": "૩.૨ શું આમુખ બંધારણનો ભાગ છે? (સુપ્રીમ કોર્ટના ચુકાદા)",
          "simpleExplanationEn": "For many years, lawyers argued: \"Is the Preamble actually part of the Constitution, or just a decorative preface?\" In 1960 (Berubari case), the Supreme Court said it is NOT a part. But in 1973 (Kesavananda Bharati case), the Court corrected itself and declared that the Preamble IS an integral part of the Constitution and reflects its Basic Structure. However, you cannot go to court to enforce the Preamble directly by itself—it is non-justiciable.",
          "simpleExplanationGu": "ઘણા વર્ષો સુધી ચર્ચા ચાલી કે શું આમુખ બંધારણનો ભાગ છે કે માત્ર પ્રસ્તાવના? ૧૯૬૦ ના બેરુબારી કેસમાં સુપ્રીમ કોર્ટે કહ્યું કે તે બંધારણનો ભાગ નથી. પરંતુ ૧૯૭૩ ના ઐતિહાસિક કેશવાનંદ ભારતી કેસમાં કોર્ટે પોતાનો નિર્ણય બદલ્યો અને સ્પષ્ટ કર્યું કે આમુખ બંધારણનો અવિભાજ્ય ભાગ છે અને તે બંધારણના \"મૂળભૂત માળખા\" (Basic Structure) ને દર્શાવે છે. જોકે, આમુખ ન્યાયયોગ્ય (Justiciable) નથી એટલે કે તેના આધારે સીધો કોર્ટમાં દાવો કરી શકાતો નથી.",
          "importantPointsEn": [
            "Berubari Union Case (1960): Supreme Court held that the Preamble is NOT a part of the Constitution, though it acts as a key to open the minds of the makers.",
            "Kesavananda Bharati Case (1973): Supreme Court overruled Berubari and held that the Preamble IS a part of the Constitution and can be amended under Article 368, provided the \"Basic Structure\" is not destroyed.",
            "LIC of India Case (1995): Supreme Court reiterated that the Preamble is an integral part of the Constitution.",
            "Legal Status: Preamble is neither a source of power to legislature nor a prohibition upon legislature; it is non-justiciable."
          ],
          "importantPointsGu": [
            "બેરુબારી કેસ (૧૯૬૦): સુપ્રીમ કોર્ટે ચુકાદો આપ્યો કે આમુખ બંધારણનો ભાગ નથી, છતાં તે બંધારણ ઘડવૈયાઓના મનને સમજવાની ચાવી છે.",
            "કેશવાનંદ ભારતી કેસ (૧૯૭૩): સુપ્રીમ કોર્ટે ૧૯૬૦ નો ચુકાદો ઉલટાવી ઠરાવ્યું કે આમુખ બંધારણનો અવિભાજ્ય ભાગ છે અને અનુચ્છેદ ૩૬૮ હેઠળ તેમાં સુધારો થઈ શકે છે, પરંતુ \"મૂળભૂત માળખા\" (Basic Structure) ને નુકસાન ન થવું જોઈએ.",
            "LIC ઓફ ઈન્ડિયા કેસ (૧૯૯૫): સુપ્રીમ કોર્ટે ફરી પુષ્ટિ કરી કે આમુખ બંધારણનો અભિન્ન અંગ છે.",
            "કાનૂની દરજ્જો: આમુખ ધારાસભાને સત્તા આપતું નથી કે રોકતું નથી; તે ન્યાયયોગ્ય (Enforceable in court) નથી."
          ],
          "realLifeExampleEn": "Whenever a new law is challenged in the Supreme Court for violating secularism or democracy, judges read the Constitution alongside the Preamble to interpret its true spirit—even though no one files a case citing the Preamble alone.",
          "realLifeExampleGu": "જ્યારે પણ કોઈ નવો કાયદો બિનસાંપ્રદાયિકતા કે લોકશાહીની વિરુદ્ધ હોવાનું જણાવી સુપ્રીમ કોર્ટમાં પડકારાય છે, ત્યારે ન્યાયાધીશો બંધારણની સાચી ભાવના સમજવા આમુખનો સહારો લે છે.",
          "keyTerms": [
            "Berubari Case (1960)",
            "Kesavananda Bharati (1973)",
            "Basic Structure Doctrine",
            "Non-Justiciable"
          ]
        }
      ],
      "summaryPointsEn": [
        "Based on Nehru’s Objectives Resolution; N.A. Palkhivala called it the \"Identity Card of the Constitution\".",
        "Exact State Nature: Sovereign, Socialist, Secular, Democratic, Republic.",
        "Amended only once (42nd Amendment, 1976): added Socialist, Secular, Integrity.",
        "Kesavananda Bharati (1973) & LIC (1995): Preamble IS an integral part of the Constitution, but non-justiciable."
      ],
      "summaryPointsGu": [
        "નેહરુના ઉદ્દેશ્ય પ્રસ્તાવ પર આધારિત; એન.એ. પાલખીવાલાએ તેને \"બંધારણનું ઓળખપત્ર\" કહ્યું.",
        "ચોક્કસ ક્રમ: સાર્વભૌમ, સમાજવાદી, બિનસાંપ્રદાયિક, લોકશાહી, પ્રજાસત્તાક.",
        "માત્ર એક જ વાર સુધારો (૪૨મો સુધારો, ૧૯૭૬): સમાજવાદી, બિનસાંપ્રદાયિક અને અખંડિતતા શબ્દો ઉમેરાયા.",
        "કેશવાનંદ ભારતી (૧૯૭૩) અને LIC (૧૯૯૫): આમુખ બંધારણનો ભાગ છે, પરંતુ ન્યાયયોગ્ય (Justiciable) નથી."
      ]
    },
    {
      "id": "polity-ch-04",
      "chapterNumber": 4,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "4. Salient Features of the Constitution",
      "titleGu": "૪. બંધારણની મુખ્ય વિશેષતાઓ",
      "readingTimeMinutes": 14,
      "status": "published",
      "examFocusEn": "Very high-yield for Prelims: Borrowed features (Country -> Provision), all 12 Schedules, and scholars’ descriptions of Indian federalism (K.C. Wheare, Granville Austin).",
      "examFocusGu": "પ્રિલિમ્સ માટે અત્યંત મહત્વપૂર્ણ: વિદેશી સ્ત્રોતો (કયા દેશમાંથી શું લેવાયું), તમામ ૧૨ અનુસૂચિઓ, અને ભારતીય સંઘવાદ વિશે વિદ્વાનોના વિધાનો.",
      "sections": [
        {
          "id": "polity-ch-04-s1",
          "headingEn": "4.1 Lengthiest Written Constitution, Rigidity + Flexibility & Federal-Unitary Blend",
          "headingGu": "૪.૧ વિશ્વનું સૌથી લાંબું લેખિત બંધારણ, કઠોરતા + પરિવર્તનશીલતા અને સંઘીય માળખું",
          "simpleExplanationEn": "India’s Constitution is the longest written Constitution in the world because it covers not just the Central Government, but also State Governments, Fundamental Rights, Directive Principles, Elections, Scheduled Areas, and detailed administrative rules—all in one single document. It is neither too rigid (impossible to change, like the US Constitution) nor too flexible (changed by an ordinary law, like the UK). Instead, some parts change easily by simple majority, while core federal parts require a special majority + half the states.",
          "simpleExplanationGu": "ભારતનું બંધારણ વિશ્વનું સૌથી લાંબું લેખિત બંધારણ છે, કારણ કે તેમાં કેન્દ્ર ઉપરાંત રાજ્યો, મૂળભૂત અધિકારો, માર્ગદર્શક સિદ્ધાંતો, ચૂંટણી અને વહીવટી નિયમો બધું જ એક દસ્તાવેજમાં છે. તે અમેરિકાની જેમ અતિશય કઠોર પણ નથી અને બ્રિટનની જેમ સાવ લવચીક પણ નથી—તેમાં બંનેનો સમન્વય છે.",
          "importantPointsEn": [
            "Original vs Current Size: Originally (1949) had a Preamble, 395 Articles (22 Parts), and 8 Schedules. Officially, constitutional numbering still runs strictly from 1 to 395; additions are made with alphanumeric suffixes (e.g., 21A, 39A, 51A, 243A–243ZG, 279A) while repealed articles (e.g., Art. 31) are omitted. The Constitution currently has 25 Parts and 12 Schedules. The current total of Articles depends on how inserted lettered Articles and repealed provisions are counted, so no single fixed figure is given here. Schedules added later: 9th (1st Amendment 1951), 10th (52nd Amendment 1985), 11th (73rd Amendment 1992), 12th (74th Amendment 1992).",
            "Blend of Rigidity & Flexibility (Art. 368): Special majority of Parliament (2/3rd present & voting + >50% of total strength) OR Special majority + ratification by half of the States; simple majority amendments (e.g., Art. 2, 3, 169) lie outside Art. 368.",
            "Federal System with Unitary Bias: Two governments, division of powers, written supremacy vs. strong Centre, single Constitution, single citizenship, All-India Services, integrated judiciary, and Emergency provisions (Art. 352, 356, 360).",
            "Famous Descriptions: K.C. Wheare (\"Quasi-federal\"); Granville Austin (\"Co-operative federalism\"); Morris Jones (\"Bargaining federalism\"); Ivor Jennings (\"Federation with a strong centralising tendency\")."
          ],
          "importantPointsGu": [
            "મૂળ vs વર્તમાન માળખું: મૂળ (૧૯૪૯) માં ૩૯૫ અનુચ્છેદ (૨૨ ભાગ) અને ૮ અનુસૂચિઓ હતી. સત્તાવાર રીતે ક્રમાંક આજે પણ ૧ થી ૩૯૫ સુધી જ છે; નવા સુધારાઓ આલ્ફાન્યૂમેરિક પ્રત્યયો (જેમ કે ૨૧A, ૫૧A, ૨૪૩A–ZG) દ્વારા ઉમેરાય છે. હાલમાં બંધારણમાં ૨૫ ભાગ અને ૧૨ અનુસૂચિઓ છે. અનુચ્છેદોની કુલ સંખ્યા ઉમેરાયેલા અક્ષર-પ્રત્યયવાળા અને રદ થયેલા અનુચ્છેદોની ગણતરી પર આધારિત હોવાથી અહીં કોઈ એક નિશ્ચિત સંખ્યા આપી નથી. પછીથી ઉમેરાયેલી અનુસૂચિઓ: ૯મી (૧લો સુધારો ૧૯૫૧), ૧૦મી (૫૨મો સુધારો ૧૯૮૫), ૧૧મી (૭૩મો સુધારો ૧૯૯૨), ૧૨મી (૭૪મો સુધારો ૧૯૯૨).",
            "કઠોર અને લવચીકનો સમન્વય (અનુચ્છેદ ૩૬૮): સંસદની વિશેષ બહુમતી અથવા વિશેષ બહુમતી + અડધા રાજ્યોની મંજૂરી; સાદી બહુમતીથી થતા સુધારા અનુચ્છેદ ૩૬૮ ની બહાર છે.",
            "એકાત્મક ઝુકાવ સાથેની સંઘીય વ્યવસ્થા: બે સ્તરની સરકાર અને સત્તાનું વિભાજન (સંઘીય લક્ષણ) + મજબૂત કેન્દ્ર, એકલ નાગરિકતા, અખિલ ભારતીય સેવાઓ, એકીકૃત ન્યાયતંત્ર (એકાત્મક લક્ષણ).",
            "પ્રસિદ્ધ વર્ણનો: કે.સી. વ્હીયર (\"અર્ધ-સંઘીય / Quasi-federal\"); ગ્રેનવિલ ઓસ્ટિન (\"સહકારી સંઘવાદ\"); મોરિસ જોન્સ (\"સોદાબાજીનો સંઘવાદ\")."
          ],
          "realLifeExampleEn": "When India introduced GST in 2017 (101st Amendment), Parliament needed BOTH a 2/3rd special majority AND ratification by at least half of India’s State Assemblies (including Gujarat)—showing how India’s Constitution protects federal balance on tax powers.",
          "realLifeExampleGu": "૨૦૧૭ માં GST (૧૦૧મો સુધારો) લાવતી વખતે સંસદની ૨/૩ વિશેષ બહુમતી ઉપરાંત ઓછામાં ઓછા અડધા રાજ્યોની વિધાનસભાઓની મંજૂરી લેવી પડી હતી—જે સંઘીય સંતુલનનું જીવંત ઉદાહરણ છે.",
          "keyTerms": [
            "395 Articles, 12 Schedules",
            "Quasi-federal (K.C. Wheare)",
            "Article 368"
          ]
        },
        {
          "id": "polity-ch-04-s2",
          "headingEn": "4.2 Parliamentary System, Synthesis of Supremacies & Key Democratic Pillars",
          "headingGu": "૪.૨ સંસદીય પ્રણાલી, ન્યાયિક સમીક્ષા અને લોકશાહીના સ્તંભો",
          "simpleExplanationEn": "India chose the British Parliamentary system where the executive (Prime Minister & Cabinet) is part of and accountable to the Parliament. At the same time, India balanced Parliament’s power with an independent Supreme Court that can strike down unconstitutional laws. Other defining features include Universal Adult Franchise (18+ voting), Single Citizenship across all states, Independent Constitutional Bodies (ECI, CAG, UPSC), and a unique Three-Tier Government (Centre, States, and Panchayats/Municipalities).",
          "simpleExplanationGu": "ભારતે બ્રિટિશ સંસદીય પ્રણાલી અપનાવી જેમાં વડાપ્રધાન અને મંત્રીમંડળ સંસદને જવાબદાર હોય છે. સાથે જ સંસદની સત્તા અને ન્યાયતંત્રની સર્વોપરિતા વચ્ચે સંતુલન રાખ્યું છે. ઉપરાંત ૧૮+ વયના સૌને મતાધિકાર, એકલ નાગરિકતા, સ્વતંત્ર સંસ્થાઓ (ECI, CAG, UPSC) અને ત્રિ-સ્તરીય સરકાર (કેન્દ્ર, રાજ્ય અને પંચાયત/નગરપાલિકા) તેની ઓળખ છે.",
          "importantPointsEn": [
            "Synthesis of Parliamentary Sovereignty (UK) & Judicial Supremacy (USA): Indian Parliament can amend most of the Constitution, while Supreme Court can declare laws void if they violate Fundamental Rights or Basic Structure.",
            "Universal Adult Franchise: Voting age lowered from 21 to 18 years by the 61st Constitutional Amendment Act, 1988 (came into force in 1989).",
            "Fundamental Duties (Part IVA, Art. 51A): Added by 42nd Amendment (1976) on Swaran Singh Committee’s recommendation (10 duties; 11th duty added by 86th Amendment, 2002).",
            "Three-Tier Government & Co-operatives: 73rd & 74th Amendments (1992) added Parts IX and IXA (Panchayats & Municipalities); 97th Amendment (2011) gave constitutional status to Co-operative Societies through Part IXB (Note: In Union of India v. Rajendra N. Shah (2021), the Supreme Court struck down Part IXB for cooperative societies operating within an individual State for lack of state ratification under Art. 368(2), upholding it for Multi-State Co-operative Societies and cooperative societies within Union Territories)."
          ],
          "importantPointsGu": [
            "સંસદીય સાર્વભૌમત્વ (UK) અને ન્યાયિક સર્વોપરિતા (USA) નો સમન્વય: સંસદ બંધારણમાં સુધારો કરી શકે છે, પરંતુ સુપ્રીમ કોર્ટ મૂળભૂત માળખા કે અધિકારોનો ભંગ કરતા કાયદા રદ કરી શકે છે.",
            "સાર્વત્રિક પુખ્ત મતાધિકાર: ૬૧મા બંધારણીય સુધારા (૧૯૮૮, અમલ ૧૯૮૯) દ્વારા મતદાનની ઉંમર ૨૧ થી ઘટાડી ૧૮ વર્ષ કરવામાં આવી.",
            "મૂળભૂત ફરજો (ભાગ ૪A, અનુચ્છેદ ૫૧A): સ્વર્ણ સિંહ સમિતિની ભલામણથી ૪૨મા સુધારા (૧૯૭૬) દ્વારા ૧૦ ફરજો ઉમેરાઈ (૮૬મા સુધારા, ૨૦૦૨ થી ૧૧મી ફરજ ઉમેરાઈ).",
            "ત્રિ-સ્તરીય સરકાર અને સહકારી મંડળીઓ: ૭૩મા અને ૭૪મા સુધારા (૧૯૯૨) થી પંચાયતો અને નગરપાલિકાઓ તથા ૯૭મા સુધારા (૨૦૧૧) થી સહકારી મંડળીઓ (ભાગ ૯B) ઉમેરાઈ (નોંધ: સુપ્રીમ કોર્ટે ૨૦૨૧ ના રાજેન્દ્ર એન. શાહ કેસમાં રાજ્ય કક્ષાની સહકારી મંડળીઓ માટે ભાગ ૯B રદ કર્યો છે; તે માત્ર મલ્ટી-સ્ટેટ સહકારી મંડળીઓ અને કેન્દ્રશાસિત પ્રદેશો — UTs ની મંડળીઓ માટે માન્ય છે)."
          ],
          "realLifeExampleEn": "Whether you live in Gujarat, Maharashtra, or Assam, you hold only one Indian Citizenship and one Voter ID valid anywhere in India—unlike the USA where citizens hold both US and State citizenship.",
          "realLifeExampleGu": "તમે ગુજરાતમાં રહો કે આસામમાં, તમારી પાસે માત્ર એક જ \"ભારતીય નાગરિકતા\" હોય છે—અમેરિકાની જેમ દેશ અને રાજ્યની અલગ-અલગ બેવડી નાગરિકતા હોતી નથી.",
          "keyTerms": [
            "61st Amendment (18 Years)",
            "Swaran Singh Committee",
            "73rd & 74th Amendments",
            "97th Amendment (Co-operatives)"
          ]
        }
      ],
      "comparisonTable": {
        "titleEn": "Borrowed Features of the Indian Constitution (Complete Exam Table)",
        "titleGu": "ભારતીય બંધારણના વિદેશી સ્ત્રોતો (સંપૂર્ણ પરીક્ષાલક્ષી કોષ્ટક)",
        "headersEn": [
          "Source Country / Act",
          "Features Borrowed"
        ],
        "headersGu": [
          "સ્ત્રોત (દેશ / અધિનિયમ)",
          "લેવામાં આવેલી જોગવાઈઓ"
        ],
        "rowsEn": [
          [
            "GOI Act of 1935",
            "Federal Scheme, Office of Governor, Judiciary, Public Service Commissions, Emergency provisions, Administrative details"
          ],
          [
            "British Constitution",
            "Parliamentary government, Rule of Law, Legislative procedure, Single citizenship, Cabinet system, Prerogative writs, Parliamentary privileges, Bicameralism"
          ],
          [
            "US Constitution",
            "Fundamental Rights, Independence of Judiciary, Judicial Review, Impeachment of President, Removal of SC & HC judges, Post of Vice-President"
          ],
          [
            "Irish Constitution",
            "Directive Principles of State Policy (DPSP), Nomination of members to Rajya Sabha, Method of election of President"
          ],
          [
            "Canadian Constitution",
            "Federation with a strong Centre, Residuary powers with Centre, Appointment of State Governors by Centre, Advisory jurisdiction of SC"
          ],
          [
            "Australian Constitution",
            "Concurrent List, Freedom of trade, commerce & intercourse, Joint sitting of two Houses of Parliament"
          ],
          [
            "Weimar Constitution (Germany)",
            "Suspension of Fundamental Rights during Emergency"
          ],
          [
            "Soviet Constitution (USSR)",
            "Fundamental Duties, Ideal of Justice (social, economic, political) in Preamble"
          ],
          [
            "French Constitution",
            "Republic and ideals of Liberty, Equality & Fraternity in Preamble"
          ],
          [
            "South African Constitution",
            "Procedure for Amendment of Constitution, Election of members of Rajya Sabha"
          ],
          [
            "Japanese Constitution",
            "Procedure established by Law"
          ]
        ],
        "rowsGu": [
          [
            "ભારત સરકાર અધિનિયમ ૧૯૩૫",
            "સંઘીય માળખું, રાજ્યપાલનું પદ, ન્યાયતંત્ર, જાહેર સેવા આયોગ, કટોકટીની જોગવાઈઓ"
          ],
          [
            "બ્રિટિશ બંધારણ",
            "સંસદીય શાસન, કાયદાનું શાસન (Rule of Law), એકલ નાગરિકતા, કેબિનેટ પ્રણાલી, રિટ (Writs), દ્વિગૃહી વ્યવસ્થા"
          ],
          [
            "અમેરિકન બંધારણ",
            "મૂળભૂત અધિકારો, ન્યાયતંત્રની સ્વતંત્રતા, ન્યાયિક સમીક્ષા, રાષ્ટ્રપતિ પર મહાભિયોગ, SC/HC ન્યાયાધીશોને હટાવવાની રીત, ઉપરાષ્ટ્રપતિ પદ"
          ],
          [
            "આયર્લેન્ડનું બંધારણ",
            "રાજ્યનીતિના માર્ગદર્શક સિદ્ધાંતો (DPSP), રાજ્યસભામાં સભ્યોની નિમણૂક, રાષ્ટ્રપતિની ચૂંટણી પદ્ધતિ"
          ],
          [
            "કેનેડાનું બંધારણ",
            "મજબૂત કેન્દ્ર સાથેનું સંઘીય માળખું, શેષ સત્તાઓ (Residuary Powers) કેન્દ્ર પાસે, કેન્દ્ર દ્વારા રાજ્યપાલની નિમણૂક, SC નું સલાહકારી ક્ષેત્રાધિકાર"
          ],
          [
            "ઓસ્ટ્રેલિયાનું બંધારણ",
            "સમવર્તી યાદી (Concurrent List), વેપાર-વાણિજ્યની સ્વતંત્રતા, સંસદના બંને ગૃહોની સંયુક્ત બેઠક"
          ],
          [
            "જર્મની (વાઈમર બંધારણ)",
            "કટોકટી દરમિયાન મૂળભૂત અધિકારોની મોકૂફી"
          ],
          [
            "સોવિયેત સંઘ (USSR)",
            "મૂળભૂત ફરજો, આમુખમાં ન્યાયનો આદર્શ (સામાજિક, આર્થિક, રાજકીય)"
          ],
          [
            "ફ્રાન્સનું બંધારણ",
            "પ્રજાસત્તાક અને આમુખમાં સ્વતંત્રતા, સમાનતા તથા બંધુતાના આદર્શો"
          ],
          [
            "દક્ષિણ આફ્રિકાનું બંધારણ",
            "બંધારણમાં સુધારો કરવાની પ્રક્રિયા, રાજ્યસભાના સભ્યોની ચૂંટણી"
          ],
          [
            "જાપાનનું બંધારણ",
            "કાયદા દ્વારા સ્થાપિત પ્રક્રિયા (Procedure established by Law)"
          ]
        ]
      },
      "summaryPointsEn": [
        "Originally 395 Articles, 22 Parts, 8 Schedules -> 25 Parts and 12 Schedules (the current article total depends on how inserted and repealed provisions are counted).",
        "K.C. Wheare: \"Quasi-federal\"; Granville Austin: \"Co-operative federalism\".",
        "61st Amendment (1988): Voting age 21 -> 18; 42nd Amendment (1976): Fundamental Duties; 73rd/74th (1992): Local Govt; 97th (2011): Co-operatives.",
        "Master the Borrowed Features table—at least 1 Prelims question frequently comes directly from it."
      ],
      "summaryPointsGu": [
        "મૂળ ૩૯૫ અનુચ્છેદ, ૨૨ ભાગ, ૮ અનુસૂચિ -> હાલ ૨૫ ભાગ અને ૧૨ અનુસૂચિ (અનુચ્છેદોની કુલ સંખ્યા ઉમેરાયેલા અને રદ થયેલા અનુચ્છેદોની ગણતરી પર આધારિત).",
        "કે.સી. વ્હીયર: \"અર્ધ-સંઘીય\"; ગ્રેનવિલ ઓસ્ટિન: \"સહકારી સંઘવાદ\".",
        "૬૧મો સુધારો (૧૯૮૮): મતદાન ઉંમર ૨૧ -> ૧૮; ૪૨મો (૧૯૭૬): મૂળભૂત ફરજો; ૭૩/૭૪મો (૧૯૯૨): પંચાયત/નગરપાલિકા.",
        "વિદેશી સ્ત્રોતોનું કોષ્ટક પ્રિલિમ્સ માટે અત્યંત મહત્વપૂર્ણ છે."
      ]
    },
    {
      "id": "polity-ch-05",
      "chapterNumber": 5,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "5. Union and Its Territory (Articles 1–4)",
      "titleGu": "૫. સંઘ અને તેનું રાજ્યક્ષેત્ર (અનુચ્છેદ ૧–૪)",
      "readingTimeMinutes": 13,
      "status": "published",
      "examFocusEn": "Key Prelims & GPSC Mains focus: Articles 1–4, \"Union of States\" vs \"Federation\", Berubari Union Case (1960) & 100th Amendment (2015), Dhar/JVP/Fazl Ali Commissions, and Creation of Gujarat (May 1, 1960).",
      "examFocusGu": "પ્રિલિમ્સ અને GPSC મેઈન્સ માટે મહત્વપૂર્ણ: અનુચ્છેદ ૧–૪, \"રાજ્યોનો સંઘ\", બેરુબારી કેસ (૧૯૬૦) અને ૧૦૦મો સુધારો (૨૦૧૫), ધર/JVP/ફઝલ અલી આયોગ, અને ગુજરાતની સ્થાપના (૧ મે ૧૯૬૦).",
      "sections": [
        {
          "id": "polity-ch-05-s1",
          "headingEn": "5.1 Articles 1–4 & Ceding Territory (Berubari Case)",
          "headingGu": "૫.૧ અનુચ્છેદ ૧–૪ અને પ્રદેશ સોંપવાની પ્રક્રિયા (બેરુબારી કેસ)",
          "simpleExplanationEn": "Article 1 names our country \"India, that is Bharat\" and designates it a \"Union of States\". As Dr. B.R. Ambedkar explained in the Constituent Assembly, this phrase was preferred over \"Federation of States\" for two fundamental reasons: first, the Indian Union is not the result of an agreement among constituent states (unlike the US); second, the states have no right to secede from the Union. Under Articles 2–4, Parliament has plenary power to admit new states or reorganize state boundaries and names by simple majority—even if a state assembly objects. That is why India is described as \"an indestructible Union of destructible states\". However, ceding Indian territory to a foreign power requires a Constitutional Amendment under Article 368.",
          "simpleExplanationGu": "અનુચ્છેદ ૧ આપણા દેશને \"ઈન્ડિયા, અર્થાત ભારત\" કહે છે અને તેને \"રાજ્યોનો સંઘ\" (Union of States) જાહેર કરે છે. ડૉ. બાબાસાહેબ આંબેડકરે બંધારણ સભામાં સ્પષ્ટ કર્યું હતું કે \"સંઘ\" શબ્દ પસંદ કરવાના બે મુખ્ય કારણો છે: (૧) ભારતીય સંઘ રાજ્યો વચ્ચેના કરારનું પરિણામ નથી, અને (૨) કોઈ પણ રાજ્યને ભારતથી અલગ (Secede) થવાનો કોઈ બંધારણીય અધિકાર નથી. અનુચ્છેદ ૨–૪ હેઠળ સંસદ સાદી બહુમતીથી નવા રાજ્યો બનાવી શકે છે કે સીમાઓ બદલી શકે છે. આથી ભારત \"વિનાશી રાજ્યોનો અવિનાશી સંઘ\" કહેવાય છે. ભારતનો કોઈ પ્રદેશ વિદેશને સોંપવા માટે અનુચ્છેદ ૩૬૮ હેઠળ સુધારો જરૂરી છે.",
          "importantPointsEn": [
            "Article 1: \"India, that is Bharat, shall be a Union of States.\" Dr. Ambedkar emphasized that the Union is indestructible and states have no right to unilaterally secede. \"Territory of India\" (States + UTs + Acquired territories) is a wider expression than \"Union of India\" (only States).",
            "Article 2: Admission or establishment of new states (not already part of the Union of India). Note: Sikkim was associated via the 35th Amendment (1974, Art. 2A) and admitted as a full state via the 36th Amendment (1975, Art. 371F), rather than an ordinary law under Art. 2.",
            "Article 3: Formation of new states & alteration of areas, boundaries, or names of existing states. Two conditions: (1) Prior recommendation of the President, (2) President must refer the bill to the concerned State Legislature for its views within a specified period—views are NOT binding.",
            "Article 4: Laws made under Articles 2 and 3 are passed by simple majority and are NOT considered amendments under Article 368.",
            "Berubari Union Case (1960): SC held Parliament CANNOT cede Indian territory to a foreign state under Art. 3; it requires a Constitutional Amendment under Art. 368 (9th Amendment, 1960; also 100th Amendment, 2015 for India–Bangladesh Land Boundary Agreement). Settling a boundary dispute without ceding territory can be done by executive action (1969 SC ruling)."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૧: \"ઈન્ડિયા, અર્થાત ભારત, રાજ્યોનો સંઘ રહેશે.\" \"ભારતનું રાજ્યક્ષેત્ર\" (રાજ્યો + UT + સંપાદિત પ્રદેશો) એ \"ભારત સંઘ\" (માત્ર રાજ્યો) કરતાં વ્યાપક શબ્દ છે.",
            "અનુચ્છેદ ૨: નવા રાજ્યોનો પ્રવેશ કે સ્થાપના (નોંધ: સિક્કિમ ૩૫મા સુધારા ૧૯૭૪ થી સહયોગી અને ૩૬મા સુધારા ૧૯૭૫ થી પૂર્ણ રાજ્ય બન્યું, સાદા કાયદાથી નહીં).",
            "અનુચ્છેદ ૩: હાલના રાજ્યોમાંથી નવા રાજ્યોનું નિર્માણ, વિસ્તાર, સરહદ કે નામમાં ફેરફાર. ૨ શરતો: (૧) રાષ્ટ્રપતિની પૂર્વ મંજૂરી, (૨) સંબંધિત રાજ્ય વિધાનમંડળનો અભિપ્રાય મંગાવવો (પરંતુ અભિપ્રાય સંસદ માટે બંધનકર્તા નથી).",
            "અનુચ્છેદ ૪: અનુચ્છેદ ૨ અને ૩ હેઠળના કાયદા સાદી બહુમતીથી પસાર થાય છે અને તેને અનુચ્છેદ ૩૬૮ હેઠળ સુધારો ગણાતો નથી.",
            "બેરુબારી કેસ (૧૯૬૦): સુપ્રીમ કોર્ટે ઠરાવ્યું કે વિદેશી દેશને ભારતીય પ્રદેશ સોંપવા અનુચ્છેદ ૩૬૮ હેઠળ સુધારો જરૂરી છે (૯મો સુધારો ૧૯૬૦; ભારત-બાંગ્લાદેશ સરહદ કરાર માટે ૧૦૦મો સુધારો ૨૦૧૫)."
          ],
          "realLifeExampleEn": "When Telangana was carved out of Andhra Pradesh in 2014, the Andhra Pradesh Assembly opposed the bifurcation—yet Parliament passed the bill by simple majority under Article 3 because state views are advisory, not binding.",
          "realLifeExampleGu": "૨૦૧૪ માં આંધ્રપ્રદેશમાંથી તેલંગાણા અલગ કરાયું ત્યારે આંધ્રપ્રદેશ વિધાનસભાએ વિરોધ કર્યો હતો, છતાં સંસદે અનુચ્છેદ ૩ હેઠળ સાદી બહુમતીથી કાયદો પસાર કર્યો કારણ કે રાજ્યનો અભિપ્રાય બંધનકર્તા નથી.",
          "keyTerms": [
            "Union of States (Art. 1)",
            "Article 3 (Simple Majority)",
            "Berubari Case (1960)",
            "100th Amendment (2015)"
          ]
        },
        {
          "id": "polity-ch-05-s2",
          "headingEn": "5.2 Evolution of States, Linguistic Reorganization & Creation of Gujarat",
          "headingGu": "૫.૨ રાજ્યોનું પુનર્ગઠન અને ગુજરાત રાજ્યની સ્થાપના",
          "simpleExplanationEn": "At independence, India had about 565 princely states. Their accession and integration into the Indian Union took place through different political and administrative processes; the cases of Hyderabad (Police Action, Operation Polo, September 1948), Junagadh (plebiscite, February 1948) and Jammu & Kashmir (Instrument of Accession, October 1947) are often discussed separately. The number of 'integrated states' differs depending on whether one counts accession, merger or later administrative integration, so no single total is given here. Next came demands for states based on language. After the Dhar and JVP committees, Andhra State was created in 1953, followed by the States Reorganisation Commission (1953–55) and the States Reorganisation Act, 1956 (14 States and 6 Union Territories). On 1 May 1960, Bombay State was divided to create Maharashtra and Gujarat.",
          "simpleExplanationGu": "આઝાદી સમયે ભારતમાં આશરે ૫૬૫ દેશી રજવાડાં હતાં. તેમનું ભારતીય સંઘમાં જોડાણ અને વહીવટી એકીકરણ અલગ-અલગ રાજકીય તથા વહીવટી તબક્કાઓમાં થયું હતું. હૈદરાબાદ (સપ્ટેમ્બર ૧૯૪૮ની પોલીસ કાર્યવાહી — ઓપરેશન પોલો), જૂનાગઢ (ફેબ્રુઆરી ૧૯૪૮નું લોકમત) અને જમ્મુ-કાશ્મીર (ઓક્ટોબર ૧૯૪૭નું જોડાણ પત્ર/Instrument of Accession) ના કિસ્સાઓ અલગથી સમજવા યોગ્ય છે. 'જોડાણ', 'વિલીનીકરણ' અને પછીના વહીવટી એકીકરણની ગણતરી અલગ-અલગ હોવાથી અહીં એક જ કુલ આંકડો આપ્યો નથી. ત્યારબાદ ભાષાના આધારે રાજ્યોની માંગ ઊઠી. ૧૯૫૩ માં આંધ્ર રાજ્ય રચાયું; ત્યારબાદ રાજ્ય પુનર્ગઠન આયોગ (૧૯૫૩–૫૫) અને રાજ્ય પુનર્ગઠન અધિનિયમ, ૧૯૫૬ દ્વારા ૧૪ રાજ્યો અને ૬ કેન્દ્રશાસિત પ્રદેશો રચાયા. ૧ મે ૧૯૬૦ ના રોજ બોમ્બે રાજ્યનું વિભાજન થઈ મહારાષ્ટ્ર અને ગુજરાત રચાયા.",
          "importantPointsEn": [
            "Dhar Commission (1948) & JVP Committee (1948–49 — Nehru, Patel, Pattabhi Sitaramayya): Rejected language as the basis for state reorganization, favouring administrative convenience.",
            "First Linguistic State (Oct 1953): Andhra State created from Madras after Potti Sriramulu’s 58-day hunger strike (19 Oct – 15 Dec 1952).",
            "Fazl Ali Commission (1953–55): 3 members (Fazl Ali, K.M. Panikkar, H.N. Kunzru); accepted language broadly as a basis but rejected \"one language–one state\".",
            "States Reorganisation Act 1956 & 7th Amendment (1956): Abolished Part A/B/C/D states; created 14 States and 6 UTs.",
            "Creation of Gujarat (May 1, 1960): Bombay Reorganisation Act 1960 bifurcated Bombay State into Maharashtra and Gujarat (15th State of India).",
            "Later Additions -> Present (28 States, 8 UTs): Nagaland (1963), Haryana (1966), Himachal Pradesh (1971), Manipur/Tripura/Meghalaya (1972), Sikkim (35th & 36th Amendments 1974–75, 22nd State), Mizoram/Arunachal/Goa (1987), Chhattisgarh/Uttarakhand/Jharkhand (2000), Telangana (2014), J&K Reorganisation Act 2019 (J&K & Ladakh UTs from Oct 31, 2019; DNH & Daman-Diu merged Jan 26, 2020)."
          ],
          "importantPointsGu": [
            "ધર આયોગ (૧૯૪૮) અને JVP સમિતિ (૧૯૪૮–૪૯): વહીવટી સુવિધાને પ્રાધાન્ય આપી ભાષાના આધારે રાજ્યોની માંગ નકારી.",
            "પ્રથમ ભાષાકીય રાજ્ય (ઓક્ટોબર ૧૯૫૩): પોટ્ટી શ્રીરામુલુના ૫૮ દિવસના ઉપવાસ (૧૯ ઓક્ટો. – ૧૫ ડિસે. ૧૯૫૨) બાદ મદ્રાસમાંથી આંધ્ર રાજ્યની રચના.",
            "ફઝલ અલી આયોગ (૧૯૫૩–૫૫): ૩ સભ્યો (ફઝલ અલી, કે.એમ. પણિક્કર, એચ.એન. કુંઝરુ); ભાષાને આધાર ગણ્યો પરંતુ \"એક ભાષા–એક રાજ્ય\" નો સિદ્ધાંત નકાર્યો.",
            "રાજ્ય પુનર્ગઠન અધિનિયમ ૧૯૫૬ અને ૭મો સુધારો: ૧૪ રાજ્યો અને ૬ કેન્દ્રશાસિત પ્રદેશોની રચના.",
            "ગુજરાતની સ્થાપના (૧ મે ૧૯૬૦): બોમ્બે પુનર્ગઠન અધિનિયમ ૧૯૬૦ દ્વારા મહારાષ્ટ્ર અને ગુજરાત (ભારતનું ૧૫મું રાજ્ય) અલગ થયા.",
            "હાલની સ્થિતિ (૨૮ રાજ્યો, ૮ UT): સિક્કિમ (૩૬મો સુધારો ૧૯૭૫), છત્તીસગઢ/ઉત્તરાખંડ/ઝારખંડ (૨૦૦૦), તેલંગાણા (૨૦૧૪), જમ્મુ-કાશ્મીર અને લદ્દાખ UT (૩૧ ઓક્ટોબર ૨૦૧૯), દાદરા-નગર હવેલી અને દમણ-દીવનું વિલીનીકરણ (૨૬ જાન્યુ. ૨૦૨૦)."
          ],
          "realLifeExampleEn": "Every year on May 1, Gujarat celebrates \"Gujarat Gaurav Din\" (Gujarat Foundation Day) to commemorate May 1, 1960, when Gujarat became India’s 15th State under the Bombay Reorganisation Act, 1960.",
          "realLifeExampleGu": "દર વર્ષે ૧ મે ના રોજ ગુજરાતમાં \"ગુજરાત ગૌરવ દિન\" ઉજવાય છે, કારણ કે ૧ મે ૧૯૬૦ ના રોજ બોમ્બે પુનર્ગઠન અધિનિયમ હેઠળ ગુજરાત ભારતનું ૧૫મું રાજ્ય બન્યું હતું.",
          "keyTerms": [
            "Dhar & JVP Committee",
            "Fazl Ali Commission (1953)",
            "Gujarat (15th State, 1960)",
            "28 States & 8 UTs"
          ]
        }
      ],
      "summaryPointsEn": [
        "Art. 1: \"India, that is Bharat, shall be a Union of States\" — states have no right to secede.",
        "Art. 2–4: Simple majority for new states/boundary changes; state views under Art. 3 are not binding.",
        "Berubari (1960): Ceding territory to a foreign nation needs Art. 368 amendment (e.g., 9th & 100th Amendments).",
        "1956 Act: 14 States & 6 UTs -> Gujarat became 15th State on May 1, 1960 -> Today 28 States & 8 UTs."
      ],
      "summaryPointsGu": [
        "અનુચ્છેદ ૧: \"ભારત રાજ્યોનો સંઘ રહેશે\" — રાજ્યોને અલગ થવાનો અધિકાર નથી.",
        "અનુચ્છેદ ૨–૪: સાદી બહુમતીથી નવા રાજ્યો/સરહદ ફેરફાર; રાજ્યનો અભિપ્રાય બંધનકર્તા નથી.",
        "બેરુબારી (૧૯૬૦): વિદેશને પ્રદેશ આપવા અનુચ્છેદ ૩૬૮ હેઠળ સુધારો જરૂરી (૯મો અને ૧૦૦મો સુધારો).",
        "૧૯૫૬: ૧૪ રાજ્યો, ૬ UT -> ૧ મે ૧૯૬૦: ગુજરાત ૧૫મું રાજ્ય -> હાલ ૨૮ રાજ્યો અને ૮ UT."
      ]
    },
    {
      "id": "polity-ch-06",
      "chapterNumber": 6,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "6. Citizenship (Articles 5–11)",
      "titleGu": "૬. નાગરિકતા (અનુચ્છેદ ૫–૧૧)",
      "readingTimeMinutes": 12,
      "status": "published",
      "examFocusEn": "Important for UPSC & GPSC Prelims: Articles 5–11 scope (Jan 26, 1950 only), 5 ways of acquisition & 3 ways of loss under Citizenship Act 1955, Single Citizenship, and NRI vs OCI rights.",
      "examFocusGu": "UPSC અને GPSC પ્રિલિમ્સ માટે મહત્વપૂર્ણ: અનુચ્છેદ ૫–૧૧, નાગરિકતા અધિનિયમ ૧૯૫૫ હેઠળ નાગરિકતા મેળવવાની ૫ રીતો અને ગુમાવવાની ૩ રીતો, એકલ નાગરિકતા, અને NRI vs OCI.",
      "sections": [
        {
          "id": "polity-ch-06-s1",
          "headingEn": "6.1 Constitutional Provisions (Part II: Articles 5–11)",
          "headingGu": "૬.૧ બંધારણીય જોગવાઈઓ (ભાગ ૨: અનુચ્છેદ ૫–૧૧)",
          "simpleExplanationEn": "The Constitution does NOT lay down permanent rules for who becomes a citizen in the future—it only decided who became an Indian citizen on Republic Day (January 26, 1950) after Partition. For everything after 1950, Article 11 gave Parliament full power to make citizenship laws, which Parliament did through the Citizenship Act of 1955.",
          "simpleExplanationGu": "બંધારણમાં ભવિષ્યની કાયમી નાગરિકતાના નિયમો નથી—તેમાં માત્ર ૨૬ જાન્યુઆરી ૧૯૫૦ (પ્રજાસત્તાક દિન) ના રોજ કોણ ભારતીય નાગરિક ગણાશે તે નક્કી કરાયું છે. ત્યારબાદના નિયમો બનાવવાની સંપૂર્ણ સત્તા અનુચ્છેદ ૧૧ દ્વારા સંસદને આપવામાં આવી છે (નાગરિકતા અધિનિયમ, ૧૯૫૫).",
          "importantPointsEn": [
            "Article 5: Citizenship at commencement (Jan 26, 1950) by domicile + birth in India / either parent born in India / ordinarily resident for 5 years immediately before commencement.",
            "Article 6: Rights of citizenship of persons who migrated to India from Pakistan (cut-off date: July 19, 1948).",
            "Article 7: Persons who migrated to Pakistan after March 1, 1947, and returned to India under a permit for permanent resettlement.",
            "Article 8: Persons of Indian origin residing outside India (registered with diplomatic/consular representative).",
            "Article 9: At the commencement of the Constitution (Jan 26, 1950), a person who had voluntarily acquired citizenship of a foreign State was not deemed to be an Indian citizen under Articles 5, 6 or 8. Acquisition of foreign citizenship after commencement is governed by Section 9 of the Citizenship Act, 1955, enacted under Parliament's power in Article 11.",
            "Articles 10 & 11: Continuance of citizenship rights; Article 11 gives Parliament plenary power to regulate acquisition and termination of citizenship."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૫: બંધારણના આરંભે (૨૬ જાન્યુ. ૧૯૫૦) ભારતમાં નિવાસ (Domicile) અને જન્મ/માતા-પિતા/૫ વર્ષના વસવાટના આધારે નાગરિકતા.",
            "અનુચ્છેદ ૬: પાકિસ્તાનથી ભારત સ્થળાંતરિત થયેલા વ્યક્તિઓની નાગરિકતા (કટ-ઓફ તારીખ: ૧૯ જુલાઈ ૧૯૪૮).",
            "અનુચ્છેદ ૭: ૧ માર્ચ ૧૯૪૭ પછી પાકિસ્તાન ગયેલા અને કાયમી વસવાટ માટે ભારત પરત ફરેલા વ્યક્તિઓ.",
            "અનુચ્છેદ ૮: ભારત બહાર રહેતા ભારતીય મૂળના વ્યક્તિઓની નાગરિકતા.",
            "અનુચ્છેદ ૯: બંધારણના આરંભે (૧૯૫૦) જેણે સ્વેચ્છાએ વિદેશી નાગરિકતા લીધી હતી તે નાગરિક ગણાયા નહીં. ૧૯૫૦ પછી વિદેશી નાગરિકતા સ્વીકારવા પર નાગરિકતાની સમાપ્તિ નાગરિકતા અધિનિયમ, ૧૯૫૫ ની કલમ ૯ મુજબ થાય છે (એકલ નાગરિકતા સિદ્ધાંત).",
            "અનુચ્છેદ ૧૦ અને ૧૧: નાગરિકતાના અધિકારોનું ચાલુ રહેવું; અનુચ્છેદ ૧૧ સંસદને નાગરિકતા અંગે કાયદા બનાવવાની સંપૂર્ણ સત્તા આપે છે."
          ],
          "realLifeExampleEn": "Under Section 9 of the Citizenship Act, 1955 (reflecting the principle of Article 9 and Single Citizenship), if an Indian citizen voluntarily acquires citizenship of another country (such as Canada or the UK), their Indian citizenship immediately terminates by operation of law.",
          "realLifeExampleGu": "નાગરિકતા અધિનિયમ, ૧૯૫૫ ની કલમ ૯ (અનુચ્છેદ ૯ અને એકલ નાગરિકતાનો સિદ્ધાંત) મુજબ, જો કોઈ ભારતીય નાગરિક સ્વેચ્છાએ કેનેડા કે બ્રિટન જેવા દેશની નાગરિકતા મેળવે, તો તેની ભારતીય નાગરિકતા આપોઆપ કાયદાકીય રીતે સમાપ્ત થાય છે.",
          "keyTerms": [
            "Articles 5–11",
            "July 19, 1948 Cut-off",
            "Article 9 (No Dual Citizenship)",
            "Article 11 (Parliament Power)"
          ]
        },
        {
          "id": "polity-ch-06-s2",
          "headingEn": "6.2 Citizenship Act 1955 (Acquisition, Loss) & NRI vs OCI",
          "headingGu": "૬.૨ નાગરિકતા અધિનિયમ ૧૯૫૫ (પ્રાપ્તિ, સમાપ્તિ) અને NRI vs OCI",
          "simpleExplanationEn": "Under the Citizenship Act, 1955, there are 5 ways to acquire Indian citizenship (Birth, Descent, Registration, Naturalisation, Incorporation of Territory) and 3 ways to lose it (Renunciation, Termination, Deprivation). Many people confuse NRIs with OCIs: an NRI is a full Indian citizen living abroad (with voting rights), whereas an OCI cardholder is a foreign citizen of Indian origin who gets lifelong visa-free travel to India—but cannot vote or hold constitutional posts.",
          "simpleExplanationGu": "નાગરિકતા અધિનિયમ ૧૯૫૫ હેઠળ ભારતીય નાગરિકતા મેળવવાની ૫ રીતો (જન્મ, વંશ, નોંધણી, દેશીયકરણ, પ્રદેશનો સમાવેશ) અને ગુમાવવાની ૩ રીતો (ત્યાગ, સમાપ્તિ, વંચિત કરવું) છે. NRI એ વિદેશમાં રહેતો સંપૂર્ણ ભારતીય નાગરિક છે (મતદાન અધિકાર સાથે), જ્યારે OCI એ ભારતીય મૂળનો વિદેશી નાગરિક છે જેને ભારત આવવા માટે આજીવન વિઝા મળે છે—પરંતુ મતદાન કે બંધારણીય પદનો અધિકાર નથી.",
          "importantPointsEn": [
            "5 Ways of Acquisition (Act of 1955): (1) Birth: born in India from 26 Jan 1950 to before 1 July 1987 — either parent’s citizenship is irrelevant; from 1 July 1987 to before 3 Dec 2004 — at least one parent must be an Indian citizen; on/after 3 Dec 2004 — both parents must be Indian citizens, or one must be an Indian citizen and the other must not be an illegal migrant. (2) Descent: born outside India from 26 Jan 1950 to before 10 Dec 1992 — father must be an Indian citizen; from 10 Dec 1992 to before 3 Dec 2004 — either parent must be an Indian citizen; on/after 3 Dec 2004 — either parent must be an Indian citizen and the birth must be registered at an Indian consulate within the prescribed period (normally one year, or later with permission), with the prescribed parental declaration. (3) Registration, (4) Naturalisation: The Citizenship (Amendment) Act, 2019 (CAA) provides a special route under Section 6B for persons belonging to the Hindu, Sikh, Buddhist, Jain, Parsi or Christian communities from Afghanistan, Bangladesh or Pakistan who entered India on or before 31 Dec 2014 and are covered by the specified exemptions under the Passport (Entry into India) Act, 1920 or Foreigners Act, 1946. Proof of persecution is not a separate eligibility condition stated in the Act. The CAA also exempts the specified Sixth Schedule tribal areas and Inner Line Permit areas. For eligible applicants, the aggregate residence/service requirement in the Third Schedule is reduced from 11 years to 5 years; the separate 12-month immediately preceding period remains., (5) Incorporation of Territory (e.g., Puducherry 1962, Sikkim 1975).",
            "3 Ways of Loss: (1) Renunciation (voluntary declaration), (2) Termination (automatic upon voluntarily acquiring foreign citizenship), (3) Deprivation (compulsory action by the Central Government on statutory grounds, including fraud, disloyalty, or being sentenced to imprisonment for at least 2 years in any country within 5 years after registration or naturalisation, or 7 years' continuous ordinary residence outside India, subject to the Act's conditions).",
            "Residence and movement qualifications: Article 16(3) empowers Parliament to prescribe residence requirements for certain classes of public employment in a State or Union Territory. Article 19(5) separately permits reasonable restrictions on movement and residence in the interests of the general public or for protecting the interests of Scheduled Tribes; it is not an exception to the principle of single citizenship.",
            "NRI vs OCI: PIO scheme merged with OCI in 2015. OCI is NOT dual citizenship; OCI cardholders have specified parity with NRIs in economic, financial and educational fields (subject to notified exceptions), but have NO voting rights (Art. 326), no right to be registered as an elector, and cannot contest elections or hold constitutional offices reserved for Indian citizens. An eligible NRI remains an Indian citizen, must register as an overseas elector (Form 6A), and can vote only in person at the polling station in the constituency linked to the Indian address in the passport, on production of the original passport."
          ],
          "importantPointsGu": [
            "નાગરિકતા મેળવવાની ૫ રીતો: (૧) જન્મ દ્વારા — ૨૬ જાન્યુઆરી ૧૯૫૦ થી ૧ જુલાઈ ૧૯૮૭ પહેલાં ભારતમાં જન્મે તો માતા-પિતાની નાગરિકતા શરત નથી; ૧ જુલાઈ ૧૯૮૭ થી ૨ ડિસેમ્બર ૨૦૦૪ સુધી જન્મે તો ઓછામાં ઓછા એક માતા/પિતા ભારતીય નાગરિક હોવા જોઈએ; ૩ ડિસેમ્બર ૨૦૦૪ પછી જન્મે તો બંને માતા-પિતા ભારતીય નાગરિક હોવા જોઈએ અથવા એક ભારતીય નાગરિક અને બીજો ગેરકાયદેસર સ્થળાંતરિત ન હોવો જોઈએ. (૨) વંશ દ્વારા — ૧૦ ડિસેમ્બર ૧૯૯૨ પહેલાં વિદેશમાં જન્મે તો પિતા ભારતીય નાગરિક હોવા જોઈએ; ૧૦ ડિસેમ્બર ૧૯૯૨ થી ૨ ડિસેમ્બર ૨૦૦૪ સુધી કોઈ એક માતા/પિતા ભારતીય નાગરિક હોવા જોઈએ; ૩ ડિસેમ્બર ૨૦૦૪ પછી જન્મે તો ઓછામાં ઓછા એક માતા/પિતા ભારતીય નાગરિક હોવા જોઈએ અને જન્મની ભારતીય કોન્સ્યુલેટમાં નિર્ધારિત સમયમર્યાદામાં નોંધણી તથા જરૂરી માતા-પિતાની ઘોષણા જરૂરી છે. (૩) નોંધણી દ્વારા, (૪) દેશીયકરણ દ્વારા — CAA ૨૦૧૯ ની કલમ ૬B હેઠળ અફઘાનિસ્તાન, બાંગ્લાદેશ અથવા પાકિસ્તાનના હિન્દુ, શીખ, બૌદ્ધ, જૈન, પારસી અથવા ખ્રિસ્તી સમુદાયના, ૩૧ ડિસેમ્બર ૨૦૧૪ ના રોજ અથવા તે પહેલાં ભારતમાં પ્રવેશેલા અને નિર્ધારિત કાયદાકીય મુક્તિ ધરાવતા વ્યક્તિઓ માટે વિશેષ માર્ગ છે; કાયદામાં સતામણીનો અલગ પુરાવો ફરજિયાત પાત્રતા તરીકે દર્શાવેલો નથી. નિર્ધારિત છઠ્ઠી અનુસૂચિ અને ILP વિસ્તારો મુક્ત છે. પાત્ર અરજદારો માટે ત્રીજી અનુસૂચિની કુલ નિવાસ/સરકારી સેવાની મુદત ૧૧ વર્ષથી ઘટાડી ૫ વર્ષ કરાઈ છે, પરંતુ અરજી પહેલાંના સતત ૧૨ મહિનાની શરત યથાવત્ છે. (૫) પ્રદેશના સમાવેશ દ્વારા (દા.ત. પુડુચેરી, સિક્કિમ).",
            "નાગરિકતા ગુમાવવાની ૩ રીતો: (૧) સ્વેચ્છાએ ત્યાગ (Renunciation), (૨) સ્વેચ્છાએ અન્ય દેશની નાગરિકતા મેળવવાથી સમાપ્તિ (Termination), (૩) કેન્દ્ર સરકાર દ્વારા વંચિત કરવું (Deprivation) — કાયદાકીય કારણોમાં છેતરપિંડી, અપ્રમાણિકતા/રાજ્ય પ્રત્યે અવિશ્વાસુ વર્તન, નોંધણી અથવા દેશીયકરણ પછીના ૫ વર્ષમાં કોઈપણ દેશમાં ઓછામાં ઓછી ૨ વર્ષની કેદની સજા, અથવા કાયદામાં નિર્ધારિત શરતો હેઠળ સતત ૭ વર્ષ વિદેશમાં સામાન્ય નિવાસનો સમાવેશ થાય છે.",
            "નિવાસ અને અવરજવર અંગેની જોગવાઈઓ: અનુ. ૧૬(૩) હેઠળ સંસદ ચોક્કસ જાહેર નોકરીઓ માટે રાજ્ય/કેન્દ્રશાસિત પ્રદેશમાં નિવાસની શરત નક્કી કરી શકે છે. અનુ. ૧૯(૫) સામાન્ય જનહિત અથવા અનુસૂચિત જનજાતિઓના હિતોના રક્ષણ માટે અવરજવર અને નિવાસ પર વાજબી પ્રતિબંધો મંજૂર કરે છે; તે એકલ નાગરિકતાના સિદ્ધાંતનો અપવાદ નથી.",
            "NRI vs OCI: ૨૦૧૫ માં PIO યોજનાને OCI માં ભેળવી દેવાઈ. OCI એ બેવડી નાગરિકતા નથી; OCI ને મતદાન કે ચૂંટણી લડવાનો અધિકાર નથી. પાત્ર NRI ભારતીય નાગરિક રહે છે, પરંતુ મતદાર તરીકે નોંધણી (Form 6A) કરાવવી પડે છે અને પાસપોર્ટમાં દર્શાવેલા ભારતમાંના સરનામા સાથે જોડાયેલા મતવિસ્તારના મતદાન મથક પર મૂળ પાસપોર્ટ બતાવીને વ્યક્તિગત રીતે જ મત આપી શકે છે."
          ],
          "realLifeExampleEn": "A Gujarati software engineer working in the US on an H-1B visa with an Indian passport is an NRI (full Indian citizen who can vote). If they later become a US citizen and take an OCI card, they can visit family in Gujarat anytime without a visa—but can no longer vote in Indian elections.",
          "realLifeExampleGu": "અમેરિકામાં ભારતીય પાસપોર્ટ પર કામ કરતો ગુજરાતી એન્જિનિયર NRI છે (ભારતીય નાગરિક, મતદાન કરી શકે). પરંતુ જો તે અમેરિકન નાગરિકતા લઈ OCI કાર્ડ મેળવે, તો તે વિઝા વિના ગુજરાત આવી શકે છે, પરંતુ ભારતની ચૂંટણીમાં મતદાન કરી શકતો નથી.",
          "keyTerms": [
            "Citizenship Act 1955",
            "5 Acquisition & 3 Loss Modes",
            "NRI vs OCI (2015 Merger)"
          ]
        }
      ],
      "summaryPointsEn": [
        "Part II (Art. 5–11) governs citizenship only on Jan 26, 1950; Art. 11 empowers Parliament -> Citizenship Act, 1955.",
        "Acquisition (5): Birth, Descent, Registration, Naturalisation, Incorporation of Territory.",
        "Loss (3): Renunciation, Termination, Deprivation.",
        "India follows Single Citizenship (from UK); OCI is NOT dual citizenship (no voting, no constitutional posts)."
      ],
      "summaryPointsGu": [
        "ભાગ ૨ (અનુચ્છેદ ૫–૧૧) ૨૬ જાન્યુ. ૧૯૫૦ ની નાગરિકતા દર્શાવે છે; અનુચ્છેદ ૧૧ હેઠળ નાગરિકતા અધિનિયમ ૧૯૫૫.",
        "પ્રાપ્તિ (૫): જન્મ, વંશ, નોંધણી, દેશીયકરણ, પ્રદેશ સમાવેશ.",
        "સમાપ્તિ (૩): ત્યાગ, સમાપ્તિ, વંચિત કરવું.",
        "એકલ નાગરિકતા (UK માંથી); OCI બેવડી નાગરિકતા નથી (મતદાન કે બંધારણીય પદનો અધિકાર નથી)."
      ]
    },
    {
      "id": "polity-ch-07",
      "chapterNumber": 7,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "7. Fundamental Rights (Articles 12–35)",
      "titleGu": "૭. મૂળભૂત અધિકારો (અનુચ્છેદ ૧૨–૩૫)",
      "readingTimeMinutes": 20,
      "status": "published",
      "examFocusEn": "Most tested chapter in UPSC & GPSC: Every Article (12–35), Citizens-only FRs (15, 16, 19, 29, 30), 5 Writs (Art. 32 vs 226), 44th & 86th & 103rd Amendments, and Maneka Gandhi (1978).",
      "examFocusGu": "UPSC અને GPSC માં સૌથી વધુ પૂછાતું પ્રકરણ: અનુચ્છેદ ૧૨–૩૫, માત્ર નાગરિકો માટેના અધિકારો (૧૫, ૧૬, ૧૯, ૨૯, ૩૦), ૫ રિટ (અનુચ્છેદ ૩૨ vs ૨૨૬), ૪૪મો, ૮૬મો, ૧૦૩મો સુધારો અને મેનકા ગાંધી કેસ.",
      "sections": [
        {
          "id": "polity-ch-07-s1",
          "headingEn": "7.1 Meaning, Article 12 (State), Article 13 (Judicial Review) & Right to Equality (Art. 14–18)",
          "headingGu": "૭.૧ અર્થ, અનુચ્છેદ ૧૨ (રાજ્ય), અનુચ્છેદ ૧૩ અને સમાનતાનો અધિકાર (અનુચ્છેદ ૧૪–૧૮)",
          "simpleExplanationEn": "Part III (Articles 12–35) is called the \"Magna Carta of India\". Fundamental Rights protect citizens from arbitrary government action. Before granting rights, Article 12 defines who \"the State\" is (Central/State Governments, Parliament/Assemblies, Municipalities/Panchayats, and govt bodies like LIC/ONGC). Article 13 makes laws void only to the extent that they are inconsistent with or in derogation of Fundamental Rights. Article 13(4) excludes constitutional amendments made under Article 368 from Article 13; such amendments remain subject to the Basic Structure limitation. Articles 14–18 guarantee Equality before Law and abolish untouchability and titles.",
          "simpleExplanationGu": "ભાગ ૩ (અનુચ્છેદ ૧૨–૩૫) ને \"ભારતનો મેગ્ના કાર્ટા\" કહેવાય છે. મૂળભૂત અધિકારો નાગરિકોને સરકારની મનમાની સામે રક્ષણ આપે છે. અનુચ્છેદ ૧૨ \"રાજ્ય\" ની વ્યાખ્યા આપે છે (કેન્દ્ર/રાજ્ય સરકાર, સંસદ, પંચાયત, LIC/ONGC જેવી સંસ્થાઓ). અનુચ્છેદ ૧૩ મુજબ મૂળભૂત અધિકારો સાથે અસંગત કાયદો માત્ર અસંગતતાની હદ સુધી અમાન્ય બને છે. અનુચ્છેદ ૧૩(૪) હેઠળ અનુચ્છેદ ૩૬૮ મુજબના બંધારણીય સુધારા અનુચ્છેદ ૧૩ હેઠળ આવતા નથી, પરંતુ તેઓ મૂળભૂત માળખાની કસોટીને આધીન રહે છે. અનુચ્છેદ ૧૪–૧૮ સમાનતાનો અધિકાર આપે છે.",
          "importantPointsEn": [
            "Citizens-only FRs: Articles 15, 16, 19, 29, and 30. Available to BOTH Citizens & Foreigners: Articles 14, 20, 21, 21A, 22, 23, 24, 25, 26, 27, 28.",
            "Article 14: \"Equality before law\" (British — negative concept) & \"Equal protection of laws\" (US — positive concept); Rule of Law (A.V. Dicey).",
            "Article 15: Art. 15(1) prohibits discrimination by the State only on 5 grounds (Religion, Race, Caste, Sex, Place of Birth). Crucially, Art. 15(2) also prohibits discrimination by BOTH State and private citizens in access to shops, public restaurants, hotels, public entertainment, or public wells/tanks/ghats. Added clauses: 15(4) (1st Amend 1951), 15(5) (93rd Amend 2005; excludes minority educational institutions under Art. 30(1)), and 15(6) (103rd Amend 2019; EWS reservation, also excludes minority educational institutions under Art. 30(1)).",
            "Article 16: Equality of opportunity in public employment. Indra Sawhney Case (1992): 27% OBC reservation upheld, 50% cap & creamy layer rule established. Art. 16(4A) enables reservation in promotion for SC/ST in specified circumstances; Art. 16(4B) allows carrying forward unfilled reserved vacancies; Art. 16(6) provides EWS reservation (103rd Amendment, 2019).",
            "Article 17 & 18: Art. 17 abolishes Untouchability (enforced by the Protection of Civil Rights Act, 1955, originally enacted as the Untouchability (Offences) Act, 1955 and renamed/strengthened in 1976). Art. 18 abolishes Titles (except military & academic; Balaji Raghavan Case 1996 upheld Bharat Ratna & Padma awards as National Honours, not titles).",
            "Articles 33–35: Art. 33 empowers Parliament to modify the application of Fundamental Rights to armed forces, forces maintaining public order, intelligence organisations and related services; Art. 34 deals with restrictions/indemnity in areas where martial law was in force; Art. 35 gives Parliament exclusive law-making power on specified matters under Part III."
          ],
          "importantPointsGu": [
            "માત્ર ભારતીય નાગરિકોને મળતા અધિકારો: અનુચ્છેદ ૧૫, ૧૬, ૧૯, ૨૯, ૩૦. નાગરિકો અને વિદેશીઓ બંનેને મળતા અધિકારો: ૧૪, ૨૦, ૨૧, ૨૧A, ૨૨ થી ૨૮.",
            "અનુચ્છેદ ૧૪: \"કાયદા સમક્ષ સમાનતા\" (બ્રિટન) અને \"કાયદાનું સમાન રક્ષણ\" (અમેરિકા); એ.વી. ડાયસીનો \"કાયદાનું શાસન\" (Rule of Law) સિદ્ધાંત.",
            "અનુચ્છેદ ૧૫: ૧૫(૧) રાજ્ય દ્વારા ૫ આધારો પર ભેદભાવ અટકાવે છે; જ્યારે ૧૫(૨) રાજ્ય અને નાગરિક બંને સામે દુકાનો, હોટલો, જાહેર કુવા-તળાવોના ઉપયોગમાં સમાન પ્રવેશ સુનિશ્ચિત કરે છે. ૧૫(૪), ૧૫(૫) અને ૧૫(૬) દ્વારા પછાત વર્ગો/SC-ST તથા EWS માટે વિશેષ જોગવાઈઓ; ૧૫(૫) અને ૧૫(૬) હેઠળ અનુ. ૩૦(૧) ની લઘુમતી શૈક્ષણિક સંસ્થાઓને અપવાદ છે.",
            "અનુચ્છેદ ૧૬: જાહેર નોકરીમાં તકની સમાનતા. ઈન્દ્રા સાહની કેસ (૧૯૯૨): ૨૭% OBC અનામત માન્ય, સામાન્ય રીતે ૫૦% મર્યાદા અને ક્રિમી લેયર નિયમ. અનુ. ૧૬(૪A) SC/ST માટે નિર્ધારિત પરિસ્થિતિમાં બઢતીમાં અનામત અને ૧૬(૪B) બાકી રહેલી અનામત ખાલી જગ્યાઓ આગળ લઈ જવાની જોગવાઈ કરે છે; ૧૬(૬) EWS અનામત આપે છે.",
            "અનુચ્છેદ ૧૭ અને ૧૮: અનુ. ૧૭ થી અસ્પૃશ્યતા નાબૂદ (સિવિલ રાઇટ્સ પ્રોટેક્શન એક્ટ, ૧૯૫૫ — મૂળ 'અસ્પૃશ્યતા (ગુના) અધિનિયમ, ૧૯૫૫' તરીકે ઘડાયો અને ૧૯૭૬ માં સુધારી નવું નામ અપાયું); અનુ. ૧૮ થી ખિતાબો નાબૂદ (બાલાજી રાઘવન કેસ ૧૯૯૬ મુજબ ભારત રત્ન/પદ્મ પુરસ્કારો રાષ્ટ્રીય સન્માન છે, ખિતાબ નથી).",
            "અનુચ્છેદ ૩૩–૩૫: અનુ. ૩૩ હેઠળ સંસદ સશસ્ત્ર દળો, જાહેર વ્યવસ્થા જાળવતા દળો અને ગુપ્તચર સંસ્થાઓ માટે મૂળભૂત અધિકારોના ઉપયોગમાં ફેરફાર કરી શકે છે; અનુ. ૩૪ માર્શલ લો લાગુ હોય તેવા વિસ્તારમાં પ્રતિબંધો/ક્ષતિપૂર્તિ સાથે સંબંધિત છે; અનુ. ૩૫ ભાગ ૩ના નિર્દિષ્ટ વિષયો પર કાયદો બનાવવાની વિશેષ સત્તા સંસદને આપે છે."
          ],
          "realLifeExampleEn": "When the Supreme Court struck down Section 66A of the Information Technology Act for violating the freedom of speech and expression, it applied Article 13. Separately, the 99th Constitutional Amendment and the NJAC Act were struck down in 2015 for violating the Basic Structure, particularly judicial independence; that decision should not be described as an Article 13 ruling against an ordinary law.",
          "realLifeExampleGu": "જ્યારે સુપ્રીમ કોર્ટે IT એક્ટની કલમ ૬૬A ને અભિવ્યક્તિની સ્વતંત્રતાના ભંગ બદલ રદ કરી, ત્યારે તેણે અનુચ્છેદ ૧૩ ની ન્યાયિક સમીક્ષાની સત્તાનો ઉપયોગ કર્યો હતો.",
          "keyTerms": [
            "Art. 12 State",
            "Art. 13 Judicial Review",
            "Indra Sawhney (1992)",
            "103rd Amendment (EWS)"
          ]
        },
        {
          "id": "polity-ch-07-s2",
          "headingEn": "7.2 Freedom (Art. 19–22), Exploitation (23–24), Religion (25–28), Minorities (29–30) & Remedies (Art. 32)",
          "headingGu": "૭.૨ સ્વતંત્રતા (૧૯–૨૨), શોષણ વિરુદ્ધ (૨૩–૨૪), ધર્મ (૨૫–૨૮), લઘુમતી (૨૯–૩૦) અને ઉપાય (અનુ. ૩૨)",
          "simpleExplanationEn": "Articles 19–22 protect your 6 freedoms, fair trial, life and personal liberty, and free education (ages 6–14). Articles 23–24 ban human trafficking and child labour. Articles 25–28 protect religious freedom, while Article 29(1) protects the right of any section of citizens having a distinct language, script or culture to conserve it; it is not restricted only to minorities. Article 29(2) protects against denial of admission to State-maintained or State-aided educational institutions on specified grounds. Article 30 separately protects the educational rights of religious and linguistic minorities. Most importantly, Article 32 gives you the right to go directly to the Supreme Court if any Fundamental Right is violated—Dr. Ambedkar called Article 32 the \"heart and soul of the Constitution\".",
          "simpleExplanationGu": "અનુચ્છેદ ૧૯–૨૨ માં ૬ સ્વતંત્રતાઓ, જીવન અને અંગત સ્વાતંત્ર્ય તથા ૬–૧૪ વર્ષના બાળકોને મફત શિક્ષણ (૨૧A) મળે છે. અનુ. ૨૩–૨૪ માનવ તસ્કરી અને બાળમજૂરી પર રોક લગાવે છે. અનુ. ૨૫–૨૮ ધાર્મિક સ્વતંત્રતા આપે છે. અનુ. ૨૯(૧) કોઈપણ વિશિષ્ટ ભાષા, લિપિ અથવા સંસ્કૃતિ ધરાવતા નાગરિકોના વર્ગને તેનું સંરક્ષણ કરવાનો અધિકાર આપે છે—તે માત્ર લઘુમતીઓ પૂરતો મર્યાદિત નથી. અનુ. ૨૯(૨) રાજ્ય સંચાલિત અથવા રાજ્ય સહાયિત શૈક્ષણિક સંસ્થામાં નિર્દિષ્ટ આધારો પર પ્રવેશ નકારવા સામે રક્ષણ આપે છે. અનુ. ૩૦ ધાર્મિક અને ભાષાકીય લઘુમતીઓને શૈક્ષણિક સંસ્થાઓ સ્થાપવા અને ચલાવવાનો અધિકાર આપે છે. સૌથી મહત્વપૂર્ણ અનુચ્છેદ ૩૨ નાગરિકોને સીધા સુપ્રીમ કોર્ટમાં જવાની સત્તા આપે છે—ડૉ. આંબેડકરે અનુ. ૩૨ ને \"બંધારણનો આત્મા અને હૃદય\" કહ્યું હતું.",
          "importantPointsEn": [
            "Article 19: 6 Freedoms — (a) Speech & Expression, (b) Peaceful Assembly, (c) Associations/Unions/Co-operative Societies (97th Amendment 2011), (d) Movement, (e) Residence, (g) Profession. Right to Property (19(1)(f) & Art. 31) deleted by 44th Amendment (1978) -> made a legal right under Art. 300A.",
            "Article 20 & 22: Art. 20 protects against ex-post-facto criminal conviction/penalty, double jeopardy and compelled self-incrimination. Under Art. 22(2), an arrested person must be produced before the nearest magistrate within 24 hours, excluding the time necessary for the journey from the place of arrest to the court. The protections in Art. 22(1) and (2) do not apply to enemy aliens or persons arrested/detained under a preventive-detention law (Art. 22(3)); preventive detention beyond 3 months is subject to the safeguards and exceptions in Art. 22(4)–(7). Art. 20 & 21 cannot be suspended through an order under Art. 359 during a National Emergency (44th Amendment, 1978).",
            "Article 21 & 21A: Article 21 guarantees Right to Life and Personal Liberty. In A.K. Gopalan (1950), SC took a narrow view ('procedure established by law'). In Maneka Gandhi (1978), SC ruled that procedure must be 'just, fair and reasonable' (due process). Landmark expansions include: K.S. Puttaswamy (2017) affirming Right to Privacy as intrinsic to Art. 21; Francis Coralie (right to live with human dignity); Olga Tellis (right to livelihood); M.C. Mehta (right to clean environment). Art. 21A (86th Amendment, 2002): Free & compulsory education for ages 6–14.",
            "Articles 23–30: Art. 23 bans trafficking & forced labour (begar); Art. 24 prohibits employment of children below 14 in factories, mines and hazardous employment; Art. 25–28 guarantee freedom of religion; Art. 29(1) protects the cultural interests of any section of citizens with a distinct language, script or culture; Art. 29(2) protects against specified admission discrimination; Art. 30 protects the educational rights of religious and linguistic minorities.",
            "Article 32 (5 Writs): Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo-Warranto. SC (Art. 32) issues writs ONLY for FRs; High Court (Art. 226) issues writs for FRs AND ordinary legal rights (wider writ jurisdiction)."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૧૯: ૬ સ્વતંત્રતાઓ (અભિવ્યક્તિ, સભા, સંઘ/સહકારી મંડળી, હરવા-ફરવા, વસવાટ, વ્યવસાય). મિલકતનો અધિકાર ૪૪મા સુધારા (૧૯૭૮) થી હટાવી અનુચ્છેદ ૩૦૦A હેઠળ કાનૂની અધિકાર બનાવાયો.",
            "અનુચ્છેદ ૨૦ અને ૨૨: અનુ. ૨૦ (પૂર્વવર્તી દંડ નહીં, બેવડી સજા નહીં, સ્વ-દોષારોપણ નહીં). રાષ્ટ્રીય કટોકટીમાં પણ અનુચ્છેદ ૨૦ અને ૨૧ મોકૂફ રાખી શકાતા નથી (૪૪મો સુધારો, ૧૯૭૮).",
            "અનુચ્છેદ ૨૧ અને ૨૧A: એ.કે. ગોપાલન (૧૯૫૦) ની સંકુચિત વ્યાખ્યા બદલીને મેનકા ગાંધી કેસ (૧૯૭૮) માં સુપ્રીમ કોર્ટે ઠરાવ્યું કે કાયદાની પ્રક્રિયા 'ન્યાયી, વાજબી અને તર્કસંગત' (Due Process) હોવી જોઈએ. કે.એસ. પુટ્ટાસ્વામી કેસ (૨૦૧૭) માં ૯ ન્યાયાધીશોની ખંડપીઠે ગોપનીયતાને મૂળભૂત અધિકાર ગણાવ્યો; રાજ્યના હસ્તક્ષેપ માટે કાયદેસર આધાર, યોગ્ય રાજ્ય હેતુ અને પ્રમાણસરતા જરૂરી છે, સાથે દુરુપયોગ સામે પ્રક્રિયાત્મક સુરક્ષાઓ હોવી જોઈએ; માનવીય ગરિમા સાથે જીવવાનો અધિકાર (ફ્રાન્સિસ કોરાલી); આજીવિકાનો અધિકાર (ઓલ્ગા ટેલિસ); સ્વચ્છ પર્યાવરણનો અધિકાર (એમ.સી. મહેતા). અનુચ્છેદ ૨૧A (૮૬મો સુધારો, ૨૦૦૨): ૬–૧૪ વર્ષના બાળકોને મફત અને ફરજિયાત શિક્ષણ.",
            "અનુચ્છેદ ૨૩–૩૦: અનુ. ૨૩ (માનવ તસ્કરી અને બળજબરીના શ્રમ પર પ્રતિબંધ), અનુ. ૨૪ (૧૪ વર્ષથી ઓછી ઉંમરના બાળકોને કારખાના, ખાણ અથવા જોખમી કામમાં રોજગાર પર પ્રતિબંધ), અનુ. ૨૫–૨૮ (ધાર્મિક સ્વતંત્રતા), અનુ. ૨૯(૧) (વિશિષ્ટ ભાષા, લિપિ અથવા સંસ્કૃતિ ધરાવતા કોઈપણ નાગરિક વર્ગનો સંરક્ષણ અધિકાર), અનુ. ૨૯(૨) (પ્રવેશમાં નિર્દિષ્ટ ભેદભાવ સામે રક્ષણ), અનુ. ૩૦ (ધાર્મિક/ભાષાકીય લઘુમતીની શૈક્ષણિક સંસ્થાઓ).",
            "અનુચ્છેદ ૩૨ (૫ રિટ): બંદી પ્રત્યક્ષીકરણ (Habeas Corpus), પરમાદેશ (Mandamus), પ્રતિષેધ (Prohibition), ઉત્પ્રેષણ (Certiorari), અધિકાર પૃચ્છા (Quo-Warranto). હાઈકોર્ટ (૨૨૬) નું રિટ ક્ષેત્રાધિકાર સુપ્રીમ કોર્ટ (૩૨) કરતાં વિશાળ છે."
          ],
          "realLifeExampleEn": "If police fail to produce an arrested person before the nearest magistrate within 24 hours, excluding the necessary journey time, the family may seek a Habeas Corpus writ in the High Court (Art. 226) or, where a Fundamental Right is involved, the Supreme Court (Art. 32). The constitutional safeguards in Article 22(1)–(2) are subject to the exceptions in Article 22(3).",
          "realLifeExampleGu": "જો પોલીસ કોઈ વ્યક્તિને ગેરકાયદેસર રીતે અટકાયતમાં રાખે અને ૨૪ કલાકમાં મેજિસ્ટ્રેટ સમક્ષ રજૂ ન કરે, તો પરિવાર હાઈકોર્ટ (અનુ. ૨૨૬) કે સુપ્રીમ કોર્ટ (અનુ. ૩૨) માં \"હેબિયસ કોર્પસ\" (બંદી પ્રત્યક્ષીકરણ) રિટ દાખલ કરી શકે છે.",
          "keyTerms": [
            "Art. 21 Maneka Gandhi",
            "Art. 21A (86th Amend)",
            "Art. 300A (44th Amend)",
            "5 Writs (Art. 32)"
          ]
        }
      ],
      "comparisonTable": {
        "titleEn": "The 5 Constitutional Writs (Articles 32 & 226)",
        "titleGu": "બંધારણની ૫ રિટ (અનુચ્છેદ ૩૨ અને ૨૨૬)",
        "headersEn": [
          "Writ",
          "Literal Meaning",
          "Purpose"
        ],
        "headersGu": [
          "રિટ (Writ)",
          "શાબ્દિક અર્થ",
          "હેતુ"
        ],
        "rowsEn": [
          [
            "Habeas Corpus",
            "To have the body of",
            "Release a person unlawfully detained (against both public & private persons)."
          ],
          [
            "Mandamus",
            "We command",
            "Order a public official/body to perform a legal duty they failed to do (NOT against President/Governor/private individuals)."
          ],
          [
            "Prohibition",
            "To forbid",
            "Higher court stops a lower court/tribunal from exceeding its jurisdiction (preventive)."
          ],
          [
            "Certiorari",
            "To be certified",
            "Higher court quashes an order already passed by a lower court/tribunal without jurisdiction (preventive + curative)."
          ],
          [
            "Quo-Warranto",
            "By what authority",
            "Challenges the legality of a person holding a public office."
          ]
        ],
        "rowsGu": [
          [
            "હેબિયસ કોર્પસ (બંદી પ્રત્યક્ષીકરણ)",
            "શરીરને હાજર કરો",
            "ગેરકાયદેસર અટકાયતમાંથી વ્યક્તિને મુક્ત કરાવવા (સરકારી અને ખાનગી બંને સામે)."
          ],
          [
            "મેન્ડેમસ (પરમાદેશ)",
            "અમે આદેશ આપીએ છીએ",
            "જાહેર અધિકારીને તેની કાયદેસરની ફરજ બજાવવાનો આદેશ (રાષ્ટ્રપતિ/રાજ્યપાલ કે ખાનગી વ્યક્તિ સામે નહીં)."
          ],
          [
            "પ્રોહિબિશન (પ્રતિષેધ)",
            "મનાઈ કરવી",
            "ઉપલી અદાલત નીચલી અદાલતને તેના અધિકારક્ષેત્ર બહાર જતી અટકાવે છે."
          ],
          [
            "સર્શિયોરારી (ઉત્પ્રેષણ)",
            "પ્રમાણિત કરવું",
            "ઉપલી અદાલત નીચલી અદાલતના અધિકારક્ષેત્ર બહારના ચુકાદાને રદ કરે છે."
          ],
          [
            "ક્વો-વોરન્ટો (અધિકાર પૃચ્છા)",
            "કયા અધિકારથી?",
            "કોઈ વ્યક્તિ ગેરકાયદેસર રીતે જાહેર હોદ્દા પર બેઠી હોય તો તેની કાયદેસરતા તપાસવા."
          ]
        ]
      },
      "summaryPointsEn": [
        "Citizens-only FRs: 15, 16, 19, 29, 30. Non-suspendable during Emergency: Art. 20 & 21.",
        "44th Amendment (1978): Right to Property moved from Art. 31 to Art. 300A.",
        "86th Amendment (2002): Added Art. 21A (free education 6–14 yrs). 103rd Amendment (2019): 10% EWS (15(6), 16(6)).",
        "Art. 32 (SC) = 5 Writs (\"Heart & Soul\"); Art. 226 (HC) has wider writ jurisdiction."
      ],
      "summaryPointsGu": [
        "માત્ર નાગરિકો માટે: ૧૫, ૧૬, ૧૯, ૨૯, ૩૦. કટોકટીમાં પણ મોકૂફ ન થાય: અનુચ્છેદ ૨૦ અને ૨૧.",
        "૪૪મો સુધારો (૧૯૭૮): મિલકતનો અધિકાર અનુ. ૩૦૦A માં ખસેડાયો.",
        "૮૬મો સુધારો (૨૦૦૨): અનુ. ૨૧A (૬–૧૪ વર્ષ મફત શિક્ષણ). ૧૦૩મો સુધારો (૨૦૧૯): ૧૦% EWS.",
        "અનુ. ૩૨ (SC) = ૫ રિટ (\"બંધારણનો આત્મા\"); અનુ. ૨૨૬ (HC) નું ક્ષેત્રાધિકાર વધુ વિશાળ."
      ]
    },
    {
      "id": "polity-ch-08",
      "chapterNumber": 8,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "8. Directive Principles of State Policy (Articles 36–51)",
      "titleGu": "૮. રાજ્યનીતિના માર્ગદર્શક સિદ્ધાંતો (અનુચ્છેદ ૩૬–૫૧)",
      "readingTimeMinutes": 13,
      "status": "published",
      "examFocusEn": "High-yield for Prelims & Mains: Socialist/Gandhian/Liberal classification, Art. 40 (Panchayats), Art. 44 (UCC), Art. 45, Art. 50 (Separation of Judiciary), Amendments (42nd, 44th, 86th, 97th), and Minerva Mills (1980).",
      "examFocusGu": "પ્રિલિમ્સ અને મેઈન્સ માટે મહત્વપૂર્ણ: સમાજવાદી/ગાંધીવાદી/ઉદારવાદી વર્ગીકરણ, અનુ. ૪૦ (પંચાયત), અનુ. ૪૪ (UCC), અનુ. ૫૦ (ન્યાયતંત્રનું વિભાજન), સુધારા (૪૨, ૪૪, ૮૬, ૯૭) અને મિનર્વા મિલ્સ કેસ.",
      "sections": [
        {
          "id": "polity-ch-08-s1",
          "headingEn": "8.1 Nature, 3 Classifications (Socialistic, Gandhian, Liberal) & Key Articles",
          "headingGu": "૮.૧ સ્વરૂપ, ૩ વર્ગીકરણ (સમાજવાદી, ગાંધીવાદી, ઉદારવાદી) અને મુખ્ય અનુચ્છેદો",
          "simpleExplanationEn": "If Fundamental Rights tell the government what it MUST NOT do to citizens, Directive Principles (Part IV, Articles 36–51, borrowed from Ireland) tell the government what positive goals it SHOULD aim for—like panchayats, free legal aid, equal pay, Uniform Civil Code, and protecting the environment. They are non-justiciable (you cannot sue the government in court if a DPSP isn’t implemented yet), but Article 37 says they are fundamental in governing the country.",
          "simpleExplanationGu": "મૂળભૂત અધિકારો સરકારને અટકાવે છે, જ્યારે રાજ્યનીતિના માર્ગદર્શક સિદ્ધાંતો (ભાગ ૪, અનુચ્છેદ ૩૬–૫૧, આયર્લેન્ડથી પ્રેરિત) સરકારને કલ્યાણકારી રાજ્ય બનાવવા માટેનું માર્ગદર્શન આપે છે. તે ન્યાયયોગ્ય નથી (કોર્ટમાં અમલ કરાવી શકાતા નથી), પરંતુ અનુચ્છેદ ૩૭ મુજબ દેશના શાસનમાં તે પાયાના છે.",
          "importantPointsEn": [
            "Socialistic Principles: Art. 38 (welfare state), Art. 39 (equal pay for equal work, prevent concentration of wealth), Art. 39A (free legal aid), Art. 41 (right to work/public assistance), Art. 42 (just & humane conditions + maternity relief), Art. 43 (living wage), Art. 43A (workers’ participation in management), Art. 47 (nutrition & public health).",
            "Gandhian Principles: Art. 40 (Village Panchayats), Art. 43 (cottage industries), Art. 43B (co-operative societies), Art. 46 (educational/economic interests of SCs, STs & weaker sections), Art. 47 (prohibit intoxicating drinks & drugs), Art. 48 (prohibit slaughter of cows & calves).",
            "Liberal-Intellectual Principles: Art. 44 (Uniform Civil Code), Art. 45 (early childhood care below 6 years), Art. 48 (modernize agriculture & animal husbandry), Art. 48A (protect environment, forests & wildlife), Art. 49 (protect monuments), Art. 50 (separate judiciary from executive), Art. 51 (promote international peace & security).",
            "Amendments Adding DPSPs: 42nd (1976) inserted 3 new articles (Art. 39A free legal aid, 43A workers' participation, 48A environment & wildlife) and amended existing Art. 39(f) (healthy development of children); 44th (1978) added Art. 38(2); 86th (2002) modified Art. 45; 97th (2011) added Art. 43B."
          ],
          "importantPointsGu": [
            "સમાજવાદી સિદ્ધાંતો: અનુ. ૩૮ (કલ્યાણકારી રાજ્ય), ૩૯ (સમાન કામ માટે સમાન વેતન), ૩૯A (મફત કાનૂની સહાય), ૪૧ (કામનો અધિકાર), ૪૨ (પ્રસૂતિ સહાય), ૪૩A (ઉદ્યોગોમાં કામદારોની ભાગીદારી), ૪૭ (પોષણ અને જાહેર આરોગ્ય).",
            "ગાંધીવાદી સિદ્ધાંતો: અનુ. ૪૦ (ગ્રામ પંચાયતોની રચના), ૪૩ (કુટિર ઉદ્યોગો), ૪૩B (સહકારી મંડળીઓ), ૪૬ (SC/ST/નબળા વર્ગોનું હિત), ૪૭ (દારૂબંધી/નશાબંધી), ૪૮ (ગૌવંશ હત્યા પર પ્રતિબંધ).",
            "ઉદારવાદી-બૌદ્ધિક સિદ્ધાંતો: અનુ. ૪૪ (સમાન નાગરિક સંહિતા — UCC), ૪૫ (૬ વર્ષથી નાના બાળકોનું શિક્ષણ/સંભાળ), ૪૮A (પર્યાવરણ અને વન્યજીવ સંરક્ષણ), ૪૯ (ઐતિહાસિક સ્મારકોનું રક્ષણ), ૫૦ (કારોબારીથી ન્યાયતંત્ર અલગ), ૫૧ (આંતરરાષ્ટ્રીય શાંતિ).",
            "સુધારા: ૪૨મો (૧૯૭૬) થી ૩ નવા અનુચ્છેદ (૩૯A, ૪૩A, ૪૮A) ઉમેરાયા અને ૩૯(f) માં સુધારો કરાયો; ૪૪મો (૧૯૭૮) થી ૩૮(૨); ૮૬મો (૨૦૦૨) થી ૪૫; ૯૭મો (૨૦૧૧) થી ૪૩B ઉમેરાયો."
          ],
          "realLifeExampleEn": "MGNREGA (Art. 41), NALSA free legal aid (Art. 39A), Panchayati Raj 73rd Amendment (Art. 40), Maternity Benefit Act (Art. 42), and Gujarat’s Prohibition policy (Art. 47) are all real-world laws implementing DPSPs.",
          "realLifeExampleGu": "મનરેગા (અનુ. ૪૧), મફત કાનૂની સહાય — NALSA (અનુ. ૩૯A), પંચાયતી રાજ (અનુ. ૪૦), પ્રસૂતિ લાભ કાયદો (અનુ. ૪૨) અને ગુજરાતની નશાબંધી નીતિ (અનુ. ૪૭) એ માર્ગદર્શક સિદ્ધાંતોના જ વાસ્તવિક અમલ છે.",
          "keyTerms": [
            "Art. 40 Panchayats",
            "Art. 44 UCC",
            "Art. 50 Separation",
            "Minerva Mills (1980)"
          ]
        },
        {
          "id": "polity-ch-08-s2",
          "headingEn": "8.2 Fundamental Rights vs. DPSP Conflict (Supreme Court Evolution)",
          "headingGu": "૮.૨ મૂળભૂત અધિકારો vs માર્ગદર્શક સિદ્ધાંતો: સુપ્રીમ કોર્ટના ચુકાદા",
          "simpleExplanationEn": "Whenever Parliament tried to implement DPSPs (like land reforms), citizens argued it violated their Fundamental Rights. The Supreme Court settled this across landmark cases: in Champakam Dorairajan (1951), FRs won over DPSPs; in Minerva Mills (1980), the Court held that the Constitution rests on the bedrock of balance and harmony between FRs and DPSPs—neither can destroy the other.",
          "simpleExplanationGu": "જ્યારે સંસદે માર્ગદર્શક સિદ્ધાંતો (જેમ કે જમીન સુધારણા) લાગુ કર્યા ત્યારે મૂળભૂત અધિકારો સાથે ટકરાવ થયો. ૧૯૫૧ ના ચંપકમ દોરાઈરાજન કેસમાં મૂળભૂત અધિકારોને પ્રાધાન્ય મળ્યું, પરંતુ ૧૯૮૦ ના મિનર્વા મિલ્સ કેસમાં સુપ્રીમ કોર્ટે ઠરાવ્યું કે બંધારણ મૂળભૂત અધિકારો અને DPSP વચ્ચેના \"સંતુલન અને સુમેળ\" પર ટકેલું છે.",
          "importantPointsEn": [
            "Champakam Dorairajan (1951): FRs prevail over DPSPs in case of conflict, though FRs can be amended to implement DPSPs.",
            "25th Amendment (1971): Added Art. 31C protecting laws implementing Art. 39(b) & 39(c) from Art. 14 and Art. 19 challenges.",
            "Minerva Mills Case (1980): Struck down 42nd Amendment’s extension of Art. 31C to ALL DPSPs; held that \"harmony and balance between FRs and DPSPs is an essential feature of the Basic Structure\"."
          ],
          "importantPointsGu": [
            "ચંપકમ દોરાઈરાજન કેસ (૧૯૫૧): ટકરાવની સ્થિતિમાં મૂળભૂત અધિકારો સર્વોપરી ગણાશે.",
            "૨૫મો સુધારો (૧૯૭૧): અનુચ્છેદ ૩૧C ઉમેરી ૩૯(b) અને ૩૯(c) ના અમલ માટેના કાયદાઓને અનુ. ૧૪ અને ૧૯ થી રક્ષણ અપાયું.",
            "મિનર્વા મિલ્સ કેસ (૧૯૮૦): સુપ્રીમ કોર્ટે ઠરાવ્યું કે મૂળભૂત અધિકારો અને DPSP વચ્ચેનું સંતુલન \"મૂળભૂત માળખા\" નો ભાગ છે."
          ],
          "realLifeExampleEn": "Granville Austin famously described Fundamental Rights and Directive Principles together as \"the Conscience of the Constitution\".",
          "realLifeExampleGu": "ગ્રેનવિલ ઓસ્ટિને મૂળભૂત અધિકારો અને માર્ગદર્શક સિદ્ધાંતો બંનેને સાથે મળીને \"બંધારણની અંતરાત્મા (Conscience of the Constitution)\" કહ્યા છે.",
          "keyTerms": [
            "Champakam Dorairajan (1951)",
            "Article 31C",
            "Minerva Mills (1980)"
          ]
        }
      ],
      "summaryPointsEn": [
        "Part IV (Art. 36–51), borrowed from Ireland; non-justiciable yet fundamental in governance (Art. 37).",
        "42nd Amend (1976): 3 new DPSPs (39A, 43A, 48A) + amended 39(f); 44th (1978): 38(2); 86th (2002): 45; 97th (2011): 43B.",
        "Minerva Mills (1980): Balance between FRs and DPSPs is part of the Basic Structure."
      ],
      "summaryPointsGu": [
        "ભાગ ૪ (અનુ. ૩૬–૫૧), આયર્લેન્ડથી પ્રેરિત; ન્યાયયોગ્ય નથી છતાં શાસનમાં પાયાના છે.",
        "૪૨મો સુધારો: ૩ નવા DPSP (૩૯A, ૪૩A, ૪૮A) + ૩૯(f) સુધારો; ૮૬મો: ૪૫; ૯૭મો: ૪૩B.",
        "મિનર્વા મિલ્સ (૧૯૮૦): FR અને DPSP વચ્ચેનું સંતુલન મૂળભૂત માળખું છે."
      ]
    },
    {
      "id": "polity-ch-09",
      "chapterNumber": 9,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "9. Fundamental Duties (Article 51A)",
      "titleGu": "૯. મૂળભૂત ફરજો (અનુચ્છેદ ૫૧A)",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "High-yield Prelims facts: Swaran Singh Committee (1976), 42nd Amendment (10 duties), 86th Amendment (11th duty, Art. 51A(k)), USSR inspiration, and Verma Committee (1999).",
      "examFocusGu": "પ્રિલિમ્સ માટે ચોક્કસ તથ્યો: સ્વર્ણ સિંહ સમિતિ (૧૯૭૬), ૪૨મો સુધારો (૧૦ ફરજો), ૮૬મો સુધારો (૧૧મી ફરજ — ૫૧A(k)), USSR પ્રેરણા, અને વર્મા સમિતિ (૧૯૯૯).",
      "sections": [
        {
          "id": "polity-ch-09-s1",
          "headingEn": "9.1 Swaran Singh Committee, All 11 Duties & Legal Enforceability",
          "headingGu": "૯.૧ સ્વર્ણ સિંહ સમિતિ, તમામ ૧૧ ફરજો અને કાનૂની અમલ",
          "simpleExplanationEn": "The original Constitution (1950) had Fundamental Rights, not Fundamental Duties. In 1976, the Swaran Singh Committee recommended adding duties so citizens remember that rights come with responsibilities. Inspired by the USSR Constitution, the 42nd Amendment (1976) added Part IVA (Article 51A) with 10 duties, and the 86th Amendment (2002) added the 11th duty (educating children aged 6–14). They apply ONLY to Indian citizens.",
          "simpleExplanationGu": "મૂળ બંધારણ (૧૯૫૦) માં મૂળભૂત ફરજો નહોતી. ૧૯૭૬ માં સ્વર્ણ સિંહ સમિતિની ભલામણથી, USSR ના બંધારણથી પ્રેરાઈને ૪૨મા સુધારા (૧૯૭૬) દ્વારા ભાગ ૪A (અનુચ્છેદ ૫૧A) માં ૧૦ મૂળભૂત ફરજો ઉમેરાઈ અને ૮૬મા સુધારા (૨૦૦૨) થી ૧૧મી ફરજ ઉમેરાઈ. આ ફરજો માત્ર ભારતીય નાગરિકોને જ લાગુ પડે છે.",
          "importantPointsEn": [
            "11 Duties under Art. 51A: (a) Respect Constitution, National Flag & Anthem; (b) Cherish freedom struggle ideals; (c) Uphold sovereignty, unity & integrity; (d) Defend country; (e) Promote harmony & renounce practices derogatory to women; (f) Preserve composite culture; (g) Protect environment (forests, lakes, rivers, wildlife); (h) Develop scientific temper & humanism; (i) Safeguard public property & abjure violence; (j) Strive towards excellence; (k) Parents/guardians to provide education opportunities to child aged 6–14 (86th Amendment, 2002).",
            "Key Facts: Apply ONLY to citizens (not foreigners); non-justiciable (no direct court enforcement), though Parliament can enforce them via ordinary laws (e.g., Prevention of Insults to National Honour Act 1971, Wildlife Protection Act 1972).",
            "Verma Committee (1999): Identified existing legal provisions implementing Fundamental Duties."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૫૧A ની ૧૧ ફરજો: (a) બંધારણ, રાષ્ટ્રધ્વજ અને રાષ્ટ્રગીતનો આદર; (b) સ્વતંત્રતા સંગ્રામના આદર્શો જાળવવા; (c) સાર્વભૌમત્વ, એકતા અને અખંડિતતાનું રક્ષણ; (d) દેશનું રક્ષણ; (e) ભાઈચારો અને સ્ત્રીઓના ગૌરવ વિરુદ્ધ પ્રથાઓનો ત્યાગ; (f) સમન્વયી સંસ્કૃતિની જાળવણી; (g) પર્યાવરણ/જંગલ/નદી/વન્યજીવોનું રક્ષણ; (h) વૈજ્ઞાનિક અભિગમ; (i) જાહેર મિલકતનું રક્ષણ; (j) શ્રેષ્ઠતા તરફ પ્રયાસ; (k) ૬–૧૪ વર્ષના બાળકોને શિક્ષણની તક આપવી (૮૬મો સુધારો, ૨૦૦૨).",
            "મુખ્ય તથ્યો: માત્ર ભારતીય નાગરિકોને જ લાગુ; ન્યાયયોગ્ય નથી, પરંતુ સંસદ કાયદા બનાવી અમલ કરાવી શકે છે (દા.ત. રાષ્ટ્રીય ગૌરવ અપમાન નિવારણ અધિનિયમ ૧૯૭૧).",
            "વર્મા સમિતિ (૧૯૯૯): મૂળભૂત ફરજો લાગુ કરતા કાયદાઓની ઓળખ કરી."
          ],
          "realLifeExampleEn": "When you show respect to the National Flag and Anthem or protect forests and wildlife, you are practising Art. 51A(a) and Art. 51A(g)—supported by laws like the Prevention of Insults to National Honour Act, 1971 and Wildlife Protection Act, 1972. (Note: In the 2018 Shyam Narayan Chouksey ruling, the Supreme Court clarified that playing the Anthem before film screenings is optional and standing is not a statutory offence under the 1971 Act).",
          "realLifeExampleGu": "રાષ્ટ્રગીત-રાષ્ટ્રધ્વજનો આદર કે વન્યજીવોનું રક્ષણ કરવું એ અનુચ્છેદ ૫૧A(a) અને ૫૧A(g) નું પાલન છે (નોંધ: ૨૦૧૮ માં સુપ્રીમ કોર્ટે સ્પષ્ટ કર્યું કે સિનેમા હોલમાં રાષ્ટ્રગીત વગાડવું ઐચ્છિક છે, ફરજિયાત નહીં).",
          "keyTerms": [
            "Swaran Singh Committee",
            "42nd Amend (10 Duties)",
            "86th Amend (11th Duty)",
            "Verma Committee (1999)"
          ]
        }
      ],
      "summaryPointsEn": [
        "Part IVA, Art. 51A — inspired by USSR; added by 42nd Amendment (1976) on Swaran Singh Committee recommendation.",
        "11th duty (51A(k), education 6–14 yrs) added by 86th Amendment (2002).",
        "Applies ONLY to citizens; non-justiciable unless backed by Parliamentary law."
      ],
      "summaryPointsGu": [
        "ભાગ ૪A, અનુચ્છેદ ૫૧A — USSR થી પ્રેરિત; સ્વર્ણ સિંહ સમિતિ અને ૪૨મો સુધારો (૧૯૭૬).",
        "૧૧મી ફરજ (૬–૧૪ વર્ષ શિક્ષણ) ૮૬મા સુધારા (૨૦૦૨) થી ઉમેરાઈ.",
        "માત્ર નાગરિકોને લાગુ; ન્યાયયોગ્ય નથી."
      ]
    },
    {
      "id": "polity-ch-10",
      "chapterNumber": 10,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "10. Amendment of the Constitution (Article 368)",
      "titleGu": "૧૦. બંધારણમાં સુધારો (અનુચ્છેદ ૩૬૮)",
      "readingTimeMinutes": 10,
      "status": "published",
      "examFocusEn": "Prelims staple: 3 types of majorities, no joint sitting for amendment bills, no prior Presidential permission needed, 24th Amendment (1971) obligatory assent.",
      "examFocusGu": "પ્રિલિમ્સ માટે ખાસ: બહુમતીના ૩ પ્રકાર, સુધારા બિલ માટે સંયુક્ત બેઠક ન થઈ શકે, રાષ્ટ્રપતિની પૂર્વ મંજૂરી જરૂરી નથી, ૨૪મો સુધારો (૧૯૭૧) થી રાષ્ટ્રપતિની સહી ફરજિયાત.",
      "sections": [
        {
          "id": "polity-ch-10-s1",
          "headingEn": "10.1 Procedure Under Article 368 & 3 Types of Amendments",
          "headingGu": "૧૦.૧ અનુચ્છેદ ૩૬૮ હેઠળ પ્રક્રિયા અને સુધારાના ૩ પ્રકાર",
          "simpleExplanationEn": "Part XX (Article 368, borrowed from South Africa) explains how India updates its Constitution. Unlike ordinary bills, an Amendment Bill under Article 368 CANNOT be passed in a joint sitting if Lok Sabha and Rajya Sabha disagree—both Houses must pass it separately. Also, State Legislatures cannot introduce a Constitutional Amendment Bill.",
          "simpleExplanationGu": "ભાગ ૨૦ (અનુચ્છેદ ૩૬૮, દક્ષિણ આફ્રિકાથી પ્રેરિત) બંધારણમાં સુધારાની પ્રક્રિયા દર્શાવે છે. સામાન્ય બિલથી વિપરીત, બંધારણીય સુધારા બિલ માટે સંયુક્ત બેઠક (Joint Sitting) બોલાવી શકાતી નથી—બંને ગૃહોએ અલગ-અલગ પસાર કરવું પડે છે.",
          "importantPointsEn": [
            "3 Types of Amendments: (1) Simple Majority (outside Art. 368: Art. 2, 3, 169, 2nd/5th/6th Schedules); (2) Special Majority of Parliament (Art. 368: >50% of total membership + 2/3rd of members present & voting — e.g., FRs, DPSPs); (3) Special Majority + Ratification by half of the States by simple majority (federal provisions: Presidential election Art. 54–55, SC/HC, 7th Schedule, GST, Art. 368).",
            "Key Procedural Rules: Can be initiated in EITHER House of Parliament (NOT State Legislature), by a Minister OR Private Member; NO prior permission of President required; NO joint sitting allowed.",
            "24th Constitutional Amendment Act (1971): Made it obligatory for the President to give assent to a Constitutional Amendment Bill (cannot withhold or return it)."
          ],
          "importantPointsGu": [
            "સુધારાના ૩ પ્રકાર: (૧) સાદી બહુમતી (અનુ. ૩૬૮ ની બહાર: અનુ. ૨, ૩, ૧૬૯, ૨જી/૫મી/૬ઠ્ઠી અનુસૂચિ); (૨) સંસદની વિશેષ બહુમતી (કુલ સભ્યોના ૫૦%+ અને હાજર તથા મતદાન કરનારના ૨/૩ — દા.ત. FR, DPSP); (૩) વિશેષ બહુમતી + અડધા રાજ્યોની વિધાનસભાઓની સાદી બહુમતીથી મંજૂરી (રાષ્ટ્રપતિ ચૂંટણી, SC/HC, ૭મી અનુસૂચિ, અનુ. ૩૬૮).",
            "નિયમો: સંસદના કોઈપણ ગૃહમાં રજૂ કરી શકાય (રાજ્ય વિધાનસભામાં નહીં); મંત્રી કે ખાનગી સભ્ય રજૂ કરી શકે; રાષ્ટ્રપતિની પૂર્વ મંજૂરી જરૂરી નથી; સંયુક્ત બેઠકની જોગવાઈ નથી.",
            "૨૪મો સુધારો (૧૯૭૧): રાષ્ટ્રપતિ માટે બંધારણીય સુધારા બિલ પર સહી (મંજૂરી) આપવી ફરજિયાત બનાવાઈ."
          ],
          "realLifeExampleEn": "When Parliament passed the 128th Constitutional Amendment Bill (Nari Shakti Vandan Adhiniyam / 106th Amendment Act, 2023 for 33% women’s reservation), it required a special majority in both Houses.",
          "realLifeExampleGu": "૨૦૨૩ માં ૧૦૬મો બંધારણીય સુધારો (નારી શક્તિ વંદન અધિનિયમ — ૩૩% મહિલા અનામત) પસાર કરવા માટે લોકસભા અને રાજ્યસભા બંનેમાં અલગ-અલગ વિશેષ બહુમતી જરૂરી હતી.",
          "keyTerms": [
            "Article 368",
            "No Joint Sitting",
            "24th Amendment (1971)",
            "Half States Ratification"
          ]
        }
      ],
      "summaryPointsEn": [
        "Part XX, Art. 368 (South Africa): Special majority OR Special majority + half states ratification.",
        "No prior Presidential permission; no joint sitting; President MUST give assent (24th Amendment, 1971)."
      ],
      "diagramTitleEn": "How a Constitutional Amendment Bill Passes (Article 368)",
      "diagramTitleGu": "બંધારણીય સુધારા બિલ પસાર થવાની પ્રક્રિયા (અનુચ્છેદ ૩૬૮)",
      "diagramNodes": [
        {
          "id": "amend-1",
          "labelEn": "1. Introduce in Parliament",
          "labelGu": "૧. સંસદમાં રજૂઆત",
          "detailEn": "Introduced in either Lok Sabha or Rajya Sabha (NOT State Legislature), by Minister or Private Member; NO prior President permission needed.",
          "detailGu": "લોકસભા કે રાજ્યસભા ગમે તેમાં રજૂ થઈ શકે (રાજ્ય વિધાનસભામાં નહીં); રાષ્ટ્રપતિની પૂર્વ મંજૂરી જરૂરી નથી."
        },
        {
          "id": "amend-2",
          "labelEn": "2. Special Majority (Both Houses)",
          "labelGu": "૨. બંને ગૃહોમાં વિશેષ બહુમતી",
          "detailEn": "Each House must pass separately (>50% total strength + 2/3rd present & voting). NO Joint Sitting allowed if deadlock occurs.",
          "detailGu": "બંને ગૃહોએ અલગ-અલગ વિશેષ બહુમતીથી પસાર કરવું પડે; સંયુક્ત બેઠકની જોગવાઈ નથી."
        },
        {
          "id": "amend-3",
          "labelEn": "3. State Ratification (If Federal)",
          "labelGu": "૩. રાજ્યોની મંજૂરી (જો સંઘીય)",
          "detailEn": "If federal provisions (Art. 54, 7th Schedule, SC/HC, Art. 368) are amended, at least half of State Assemblies must ratify by simple majority.",
          "detailGu": "સંઘીય બાબતોમાં અડધા રાજ્યોની વિધાનસભાઓની સાદી બહુમતીથી મંજૂરી જરૂરી."
        },
        {
          "id": "amend-4",
          "labelEn": "4. Mandatory Assent",
          "labelGu": "૪. રાષ્ટ્રપતિની ફરજિયાત સહી",
          "detailEn": "Under the 24th Amendment (1971), the President MUST give assent—cannot withhold or return the Bill.",
          "detailGu": "૨૪મા સુધારા (૧૯૭૧) મુજબ રાષ્ટ્રપતિએ બિલ પર સહી કરવી ફરજિયાત છે."
        }
      ],
      "summaryPointsGu": [
        "ભાગ ૨૦, અનુચ્છેદ ૩૬૮ (દ. આફ્રિકા): વિશેષ બહુમતી અથવા વિશેષ બહુમતી + અડધા રાજ્યોની મંજૂરી.",
        "રાષ્ટ્રપતિની પૂર્વ મંજૂરી કે સંયુક્ત બેઠક નહીં; ૨૪મા સુધારા (૧૯૭૧) થી સહી ફરજિયાત."
      ]
    },
    {
      "id": "polity-ch-11",
      "chapterNumber": 11,
      "partNumber": 1,
      "partTitleEn": "Part I: Constitutional Framework",
      "partTitleGu": "ભાગ ૧: બંધારણીય માળખું",
      "titleEn": "11. Basic Structure of the Constitution",
      "titleGu": "૧૧. બંધારણનું મૂળભૂત માળખું (Basic Structure)",
      "readingTimeMinutes": 10,
      "status": "published",
      "examFocusEn": "Crucial for UPSC & GPSC Mains + Prelims: Chronology from Shankari Prasad (1951) -> Golaknath (1967) -> Kesavananda Bharati (1973) -> Minerva Mills (1980) -> I.R. Coelho (2007).",
      "examFocusGu": "UPSC અને GPSC મેઈન્સ તથા પ્રિલિમ્સ માટે અત્યંત મહત્વનું: શંકરી પ્રસાદ (૧૯૫૧) -> ગોલકનાથ (૧૯૬૭) -> કેશવાનંદ ભારતી (૧૯૭૩) -> મિનર્વા મિલ્સ (૧૯૮૦) -> આઈ.આર. કોએલ્હો (૨૦૦૭).",
      "sections": [
        {
          "id": "polity-ch-11-s1",
          "headingEn": "11.1 Evolution & Elements of the Basic Structure Doctrine",
          "headingGu": "૧૧.૧ મૂળભૂત માળખાના સિદ્ધાંતનો વિકાસ અને તેના તત્વો",
          "simpleExplanationEn": "The word \"Basic Structure\" does NOT appear anywhere in the Constitution—it was created by the Supreme Court in the historic Kesavananda Bharati case (April 24, 1973). Parliament has the power to amend the Constitution, even Fundamental Rights, BUT it cannot rewrite or destroy the Constitution’s core identity (like Democracy, Secularism, Federalism, Judicial Review, and Rule of Law).",
          "simpleExplanationGu": "\"મૂળભૂત માળખું\" (Basic Structure) શબ્દ બંધારણમાં ક્યાંય લખેલો નથી—તે સુપ્રીમ કોર્ટે ૨૪ એપ્રિલ ૧૯૭૩ ના કેશવાનંદ ભારતી કેસમાં આપેલો સિદ્ધાંત છે. સંસદ બંધારણમાં સુધારો કરી શકે છે, પરંતુ બંધારણની મૂળ ઓળખ (જેમ કે લોકશાહી, બિનસાંપ્રદાયિકતા, સંઘવાદ, ન્યાયિક સમીક્ષા) નષ્ટ કરી શકતી નથી.",
          "importantPointsEn": [
            "Shankari Prasad (1951) & Sajjan Singh (1965): SC held Parliament CAN amend Fundamental Rights under Art. 368 (\"law\" in Art. 13 only means ordinary law).",
            "Golaknath Case (1967): SC reversed its view—held FRs are \"transcendental & immutable\" and Parliament CANNOT take away FRs. Parliament responded with the 24th Amendment (1971) amending Art. 13 and Art. 368.",
            "Kesavananda Bharati Case (April 24, 1973 — 13-judge bench, 7:6): Overruled Golaknath; upheld 24th Amendment; ruled Parliament can amend ANY part of the Constitution, including FRs, provided it does NOT alter or destroy the \"Basic Structure\".",
            "Indira Nehru Gandhi v. Raj Narain (1975): SC struck down clause (4) of Article 329A (inserted by 39th Amendment) which put the election of the PM beyond judicial scrutiny; reaffirmed democracy, free and fair elections, and judicial review as Basic Structure.",
            "Minerva Mills v. Union of India (1980): Struck down clauses (4) and (5) of Art. 368 (added by 42nd Amendment) that gave unlimited amending power to Parliament and excluded judicial review; held that limited amending power itself, and harmony between FRs and DPSPs, are part of the Basic Structure.",
            "Waman Rao (1981) & I.R. Coelho (2007): SC established that the Basic Structure doctrine applies prospectively from April 24, 1973; any law placed in the 9th Schedule after April 24, 1973 is open to Judicial Review if it violates Fundamental Rights forming part of the Basic Structure.",
            "Key Basic Structure Elements: Supremacy of Constitution, Sovereign Democratic Republic, Secularism, Separation of Powers, Federalism (S.R. Bommai 1994), Judicial Review, Free & Fair Elections, Rule of Law, Harmony between FR & DPSP."
          ],
          "importantPointsGu": [
            "શંકરી પ્રસાદ (૧૯૫૧) અને સજ્જન સિંહ (૧૯૬૫): સંસદ અનુ. ૩૬૮ હેઠળ મૂળભૂત અધિકારોમાં સુધારો કરી શકે છે.",
            "ગોલકનાથ કેસ (૧૯૬૭): સુપ્રીમ કોર્ટે ઠરાવ્યું કે સંસદ મૂળભૂત અધિકારો છીનવી શકે નહીં. જવાબમાં સંસદે ૨૪મો સુધારો (૧૯૭૧) પસાર કર્યો.",
            "કેશવાનંદ ભારતી કેસ (૨૪ એપ્રિલ ૧૯૭૩ — ૧૩ ન્યાયાધીશો, ૭:૬ ચુકાદો): સંસદ બંધારણના કોઈપણ ભાગમાં સુધારો કરી શકે છે, પરંતુ \"મૂળભૂત માળખું\" (Basic Structure) નષ્ટ કરી શકતી નથી.",
            "ઈન્દિરા નહેરુ ગાંધી કેસ (૧૯૭૫): ૩૯મા સુધારાની કલમ રદ કરી; ન્યાયિક સમીક્ષા અને મુક્ત ચૂંટણીને મૂળભૂત માળખા તરીકે પુનઃસ્થાપિત કર્યા.",
            "મિનર્વા મિલ્સ કેસ (૧૯૮૦): ૪૨મા સુધારા દ્વારા સંસદને મળેલી અમર્યાદિત સુધારા સત્તા રદ કરી; મૂળભૂત અધિકારો અને DPSP વચ્ચેનું સંતુલન મૂળભૂત માળખું ગણાયું.",
            "વામન રાવ (૧૯૮૧) અને આઈ.આર. કોએલ્હો (૨૦૦૭): ૨૪ એપ્રિલ ૧૯૭૩ પછી ૯મી અનુસૂચિમાં મુકાયેલા કાયદા પણ મૂળભૂત માળખાના ઉલ્લંઘન બદલ ન્યાયિક સમીક્ષાને પાત્ર છે.",
            "મુખ્ય તત્વો: બંધારણની સર્વોપરિતા, લોકશાહી-પ્રજાસત્તાક, બિનસાંપ્રદાયિકતા, સત્તા વિભાજન, સંઘવાદ (એસ.આર. બોમ્માઈ ૧૯૯૪), ન્યાયિક સમીક્ષા, કાયદાનું શાસન."
          ],
          "realLifeExampleEn": "In 2015, the Supreme Court struck down the 99th Constitutional Amendment (NJAC Act) because the Court held that judicial independence is part of the Constitution’s Basic Structure.",
          "realLifeExampleGu": "૨૦૧૫ માં સુપ્રીમ કોર્ટે ૯૯મો બંધારણીય સુધારો (NJAC) રદ કર્યો, કારણ કે ન્યાયતંત્રની સ્વતંત્રતા બંધારણના \"મૂળભૂત માળખા\" નો ભાગ છે.",
          "keyTerms": [
            "Golaknath (1967)",
            "Kesavananda Bharati (1973)",
            "I.R. Coelho (2007)",
            "9th Schedule"
          ]
        }
      ],
      "summaryPointsEn": [
        "Basic Structure is a judicial innovation (Kesavananda Bharati, April 24, 1973), not written in the Constitution.",
        "Parliament can amend any part of the Constitution except its Basic Structure.",
        "I.R. Coelho (2007): Even 9th Schedule laws after April 24, 1973 are subject to Basic Structure review."
      ],
      "summaryPointsGu": [
        "મૂળભૂત માળખું બંધારણમાં લખાયેલું નથી; તે કેશવાનંદ ભારતી કેસ (૨૪ એપ્રિલ ૧૯૭૩) ની દેન છે.",
        "સંસદ મૂળભૂત માળખા સિવાય કોઈપણ ભાગમાં સુધારો કરી શકે છે.",
        "આઈ.આર. કોએલ્હો (૨૦૦૭): ૨૪ એપ્રિલ ૧૯૭૩ પછી ૯મી અનુસૂચિના કાયદાઓની પણ સમીક્ષા થઈ શકે છે."
      ]
    },
    {
      "id": "polity-ch-12",
      "chapterNumber": 12,
      "partNumber": 2,
      "partTitleEn": "Part II: System of Government",
      "partTitleGu": "ભાગ ૨: શાસન પ્રણાલી",
      "titleEn": "12. Parliamentary System",
      "titleGu": "૧૨. સંસદીય શાસન પ્રણાલી",
      "readingTimeMinutes": 10,
      "status": "published",
      "examFocusEn": "Prelims & Mains: Articles 74–75 (Centre) & 163–164 (States), Collective Responsibility, Parliamentary vs Presidential system, and Swaran Singh Committee rejection of Presidential shift.",
      "examFocusGu": "પ્રિલિમ્સ અને મેઈન્સ: અનુચ્છેદ ૭૪–૭૫ અને ૧૬૩–૧૬૪, સામૂહિક જવાબદારી, સંસદીય vs પ્રમુખશાહી પ્રણાલી.",
      "sections": [
        {
          "id": "polity-ch-12-s1",
          "headingEn": "12.1 Features of Parliamentary Government & Comparison with Presidential System",
          "headingGu": "૧૨.૧ સંસદીય શાસનની વિશેષતાઓ અને પ્રમુખશાહી પ્રણાલી સાથે તુલના",
          "simpleExplanationEn": "In a Parliamentary system (Cabinet/Westminster model), the Executive (PM & Ministers) is drawn from and stays accountable to the Legislature (Parliament). Unlike the US Presidential system where the President has a fixed 4-year term and is separate from Congress, an Indian Prime Minister stays in office only as long as the Council of Ministers enjoys majority support in the Lok Sabha.",
          "simpleExplanationGu": "સંસદીય પ્રણાલીમાં કારોબારી (વડાપ્રધાન અને મંત્રીઓ) ધારાસભા (સંસદ) માંથી જ બને છે અને સંસદને જવાબદાર રહે છે. અમેરિકાની પ્રમુખશાહી પ્રણાલીથી વિપરીત, ભારતમાં સરકાર લોકસભાનો વિશ્વાસ હોય ત્યાં સુધી જ સત્તા પર રહે છે.",
          "importantPointsEn": [
            "Constitutional Basis: Articles 74–75 (Centre) and Articles 163–164 (States).",
            "Key Features: Nominal (President) vs Real Executive (PM); Majority Party Rule; Collective Responsibility (Art. 75(3) to Lok Sabha); Executive-Legislature Overlap / Ministerial Membership of Legislature (under Art. 75(5), every minister must be or become a member of either House of Parliament within 6 consecutive months); Leadership of PM; Dissolution of Lok Sabha; Secrecy of procedure.",
            "Why India chose Parliamentary System (K.M. Munshi / Ambedkar): Familiarity from 1919/1935 Acts, preference for daily accountability over stability, and representation of India’s vast diversity."
          ],
          "importantPointsGu": [
            "બંધારણીય આધાર: અનુચ્છેદ ૭૪–૭૫ (કેન્દ્ર) અને ૧૬૩–૧૬૪ (રાજ્ય).",
            "મુખ્ય લક્ષણો: નામમાત્રના વડા (રાષ્ટ્રપતિ) અને વાસ્તવિક વડા (PM); બહુમતી પક્ષનું શાસન; લોકસભા પ્રત્યે સામૂહિક જવાબદારી (અનુ. ૭૫(૩)); કારોબારી-ધારાસભા જોડાણ (અનુ. ૭૫(૫) મુજબ મંત્રીએ ૬ મહિનામાં સંસદના કોઈપણ એક ગૃહના સભ્ય બનવું અનિવાર્ય); લોકસભાનું વિસર્જન.",
            "શા માટે અપનાવી: ૧૯૧૯/૧૯૩૫ ના કાયદાઓનો અનુભવ, સ્થિરતા કરતાં જવાબદારીને પ્રાધાન્ય, અને વિવિધતાનું પ્રતિનિધિત્વ."
          ],
          "realLifeExampleEn": "When a No-Confidence Motion is passed in the Lok Sabha, the entire Council of Ministers—including ministers from Rajya Sabha—must resign together (\"swim and sink together\").",
          "realLifeExampleGu": "લોકસભામાં અવિશ્વાસ પ્રસ્તાવ પસાર થાય ત્યારે સમગ્ર મંત્રી પરિષદે (રાજ્યસભાના મંત્રીઓ સહિત) એકસાથે રાજીનામું આપવું પડે છે.",
          "keyTerms": [
            "Articles 74–75",
            "Collective Responsibility",
            "Westminster Model"
          ]
        }
      ],
      "comparisonTable": {
        "titleEn": "Parliamentary (India) vs Presidential (USA) System",
        "titleGu": "સંસદીય (ભારત) vs પ્રમુખશાહી (અમેરિકા) પ્રણાલી",
        "headersEn": [
          "Basis",
          "Parliamentary System",
          "Presidential System"
        ],
        "headersGu": [
          "આધાર",
          "સંસદીય પ્રણાલી",
          "પ્રમુખશાહી પ્રણાલી"
        ],
        "rowsEn": [
          [
            "Executive",
            "Dual (President nominal, PM real)",
            "Single (President is Head of State & Govt)"
          ],
          [
            "Accountability",
            "Ministers accountable to Lok Sabha",
            "President & Secretaries NOT accountable to Congress"
          ],
          [
            "Tenure",
            "Depends on majority in Lower House",
            "Fixed 4-year term; Lower House cannot be dissolved"
          ],
          [
            "Separation of Powers",
            "Fusion of Executive & Legislature",
            "Strict separation of powers"
          ]
        ],
        "rowsGu": [
          [
            "કારોબારી",
            "બેવડી (રાષ્ટ્રપતિ નામમાત્ર, PM વાસ્તવિક)",
            "એક જ (રાષ્ટ્રપતિ જ દેશ અને સરકારના વડા)"
          ],
          [
            "જવાબદારી",
            "મંત્રીઓ લોકસભાને જવાબદાર",
            "રાષ્ટ્રપતિ સંસદ (કોંગ્રેસ) ને જવાબદાર નથી"
          ],
          [
            "કાર્યકાળ",
            "નીચલા ગૃહની બહુમતી પર આધારિત",
            "નિશ્ચિત ૪ વર્ષ; નીચલું ગૃહ ભંગ થતું નથી"
          ],
          [
            "સત્તા વિભાજન",
            "કારોબારી અને ધારાસભા જોડાયેલા",
            "સત્તાઓનું સ્પષ્ટ વિભાજન"
          ]
        ]
      },
      "summaryPointsEn": [
        "Art. 74–75 (Centre) & 163–164 (States): Collective responsibility is the bedrock of Parliamentary democracy.",
        "India preferred responsibility over rigid stability."
      ],
      "summaryPointsGu": [
        "અનુ. ૭૪–૭૫ અને ૧૬૩–૧૬૪: સામૂહિક જવાબદારી સંસદીય લોકશાહીનો પાયો છે.",
        "ભારતે કડક સ્થિરતાને બદલે જવાબદારીને પ્રાધાન્ય આપ્યું."
      ]
    },
    {
      "id": "polity-ch-13",
      "chapterNumber": 13,
      "partNumber": 2,
      "partTitleEn": "Part II: System of Government",
      "partTitleGu": "ભાગ ૨: શાસન પ્રણાલી",
      "titleEn": "13. Federal System",
      "titleGu": "૧૩. સંઘીય શાસન વ્યવસ્થા",
      "readingTimeMinutes": 9,
      "status": "published",
      "examFocusEn": "Prelims & Mains: Federal features vs Unitary features of India, and S.R. Bommai (1994) holding Federalism as Basic Structure.",
      "examFocusGu": "પ્રિલિમ્સ અને મેઈન્સ: સંઘીય લક્ષણો vs એકાત્મક લક્ષણો, અને એસ.આર. બોમ્માઈ કેસ (૧૯૯૪).",
      "sections": [
        {
          "id": "polity-ch-13-s1",
          "headingEn": "13.1 Federal vs. Unitary Features of the Indian Constitution",
          "headingGu": "૧૩.૧ ભારતીય બંધારણના સંઘીય અને એકાત્મક લક્ષણો",
          "simpleExplanationEn": "In a classic federation like the USA, the Constitution explicitly enumerates federal powers while reserving all undelegated powers to the States or people (Tenth Amendment). India is federal in normal times—with two governments, a written Constitution, 7th Schedule power division, and an independent Supreme Court—but has a strong Centre (unitary bias) to protect national unity during crises.",
          "simpleExplanationGu": "અમેરિકામાં કેન્દ્રની સત્તાઓ મર્યાદિત અને બાકી તમામ સત્તાઓ રાજ્યો પાસે સુરક્ષિત છે (૧૦મો સુધારો), જ્યારે ભારતમાં સામાન્ય સમયમાં સંઘીય માળખું છે પરંતુ દેશની એકતા જાળવવા કેન્દ્રને વિશેષ સત્તાઓ અપાઈ છે.",
          "importantPointsEn": [
            "Federal Features: Dual Polity (Centre + States), Written Constitution, Division of Powers (7th Schedule), Supremacy of Constitution, Rigid Constitution (Art. 368 for federal provisions), Independent Judiciary, Bicameralism (Rajya Sabha represents states).",
            "Unitary Features: Strong Centre (more subjects & residuary powers Art. 248), States not indestructible (Art. 3), Single Constitution, Single Citizenship, Integrated Judiciary, All-India Services (IAS, IPS, IFoS under Art. 312), Governor appointed by Centre, Emergency Provisions, Veto over State Bills (Art. 201).",
            "S.R. Bommai Case (1994): SC declared Federalism is part of the Basic Structure of the Constitution."
          ],
          "importantPointsGu": [
            "સંઘીય લક્ષણો: બેવડું શાસન, લેખિત બંધારણ, સત્તાનું વિભાજન (૭મી અનુસૂચિ), બંધારણની સર્વોપરિતા, સ્વતંત્ર ન્યાયતંત્ર, દ્વિગૃહી સંસદ (રાજ્યસભા).",
            "એકાત્મક લક્ષણો: મજબૂત કેન્દ્ર (અવશિષ્ટ સત્તાઓ અનુ. ૨૪૮), એક બંધારણ, એકલ નાગરિકતા, એકીકૃત ન્યાયતંત્ર, અખિલ ભારતીય સેવાઓ (અનુ. ૩૧૨), કેન્દ્ર દ્વારા રાજ્યપાલની નિમણૂક, કટોકટીની જોગવાઈઓ.",
            "એસ.આર. બોમ્માઈ કેસ (૧૯૯૪): સુપ્રીમ કોર્ટે સંઘવાદને \"મૂળભૂત માળખા\" નો ભાગ જાહેર કર્યો."
          ],
          "realLifeExampleEn": "An IAS officer in Gujarat is recruited and trained by the Union (UPSC/DoPT) yet serves under the Gujarat State Government—an All-India Service mechanism unique to India’s cooperative federalism.",
          "realLifeExampleGu": "ગુજરાતમાં ફરજ બજાવતા IAS અધિકારીની પસંદગી કેન્દ્ર (UPSC) દ્વારા થાય છે પરંતુ તેઓ રાજ્ય સરકાર હેઠળ કામ કરે છે—જે ભારતના સહકારી સંઘવાદનું અનોખું ઉદાહરણ છે.",
          "keyTerms": [
            "7th Schedule",
            "Art. 248 Residuary Powers",
            "Art. 312 All-India Services",
            "S.R. Bommai (1994)"
          ]
        }
      ],
      "summaryPointsEn": [
        "Federalism is part of Basic Structure (S.R. Bommai, 1994); India combines federal structure with a strong Centre."
      ],
      "summaryPointsGu": [
        "એસ.આર. બોમ્માઈ (૧૯૯૪): સંઘવાદ મૂળભૂત માળખું છે; ભારતમાં મજબૂત કેન્દ્ર સાથેનું સંઘીય માળખું છે."
      ]
    },
    {
      "id": "polity-ch-14",
      "chapterNumber": 14,
      "partNumber": 2,
      "partTitleEn": "Part II: System of Government",
      "partTitleGu": "ભાગ ૨: શાસન પ્રણાલી",
      "titleEn": "14. Centre–State Relations",
      "titleGu": "૧૪. કેન્દ્ર–રાજ્ય સંબંધો",
      "readingTimeMinutes": 14,
      "status": "published",
      "examFocusEn": "High-yield for Mains & Prelims: Legislative (Art. 245–255, 7th Schedule), Administrative (256–263), Financial (268–293, GST Council Art. 279A), and Sarkaria (1983) + Punchhi (2007) Commissions.",
      "examFocusGu": "મેઈન્સ અને પ્રિલિમ્સ: વિધાયી (૨૪૫–૨૫૫), વહીવટી (૨૫૬–૨૬૩), નાણાકીય (૨૬૮–૨૯૩, GST કાઉન્સિલ ૨૭૯A), સરકારિયા (૧૯૮૩) અને પુંછી (૨૦૦૭) આયોગ.",
      "sections": [
        {
          "id": "polity-ch-14-s1",
          "headingEn": "14.1 Legislative, Administrative & Financial Relations + Commissions",
          "headingGu": "૧૪.૧ વિધાયી, વહીવટી, નાણાકીય સંબંધો અને સુધારા આયોગો",
          "simpleExplanationEn": "Centre–State relations work across three pillars: (1) Legislative (who makes laws—Union, State, Concurrent Lists), (2) Administrative (who enforces laws—Centre can issue directions under Art. 256–257), and (3) Financial (who collects & shares taxes—Finance Commission Art. 280 & GST Council Art. 279A).",
          "simpleExplanationGu": "કેન્દ્ર–રાજ્ય સંબંધો ત્રણ સ્તંભ પર ટકેલા છે: (૧) વિધાયી (કાયદા કોણ બનાવે—૭મી અનુસૂચિ), (૨) વહીવટી (અનુ. ૨૫૬–૨૫૭), અને (૩) નાણાકીય (નાણા પંચ અનુ. ૨૮૦ અને GST કાઉન્સિલ અનુ. ૨૭૯A).",
          "importantPointsEn": [
            "Legislative Relations (Part XI, Art. 245–255): 7th Schedule — Union List (98 subjects after the 101st Amendment (GST) removed some taxation entries; older books quote 100; originally 97), State List (59 after GST; older books quote 61; originally 66), Concurrent List (52, originally 47 — 42nd Amendment 1976 shifted 5 subjects: Education, Forests, Weights & Measures, Protection of Wild Animals & Birds, Administration of Justice). Residuary powers with Parliament (Art. 248).",
            "When Parliament Can Legislate on State List: Art. 249 (Rajya Sabha resolution by 2/3rd present & voting), Art. 250 (National Emergency), Art. 252 (two or more states request), Art. 253 (international treaties), Art. 356 (President’s Rule).",
            "Administrative Relations (Part XI, Art. 256–263): States are constitutionally obligated to comply with Union laws (Art. 256); Centre can give directions regarding construction of means of communication of national importance and protection of railways (Art. 257); Failure to comply with Union directions may invite President's Rule under Art. 365; Art. 258/258A enable mutual delegation of executive functions; Art. 312 creates All-India Services (common to Centre & States); Art. 262 deals with Inter-State River Water Disputes; Art. 263 provides for the Inter-State Council.",
            "Financial Relations (Part XII, Art. 268–293): GST Council (Art. 279A, 101st Amendment 2016 — chaired by Union Finance Minister; Centre 1/3rd weightage, States 2/3rd weightage, 3/4th majority needed); Finance Commission (Art. 280); Grants-in-aid (Art. 275 statutory, Art. 282 discretionary).",
            "Key Commissions: First ARC (1966), Rajamannar Committee (1969, Tamil Nadu), Sarkaria Commission (1983–88 — recommended permanent Inter-State Council), Punchhi Commission (2007–10 — recommended fixed 5-year tenure & impeachment-like removal for Governors)."
          ],
          "importantPointsGu": [
            "વિધાયી સંબંધો (ભાગ ૧૧, અનુ. ૨૪૫–૨૫૫): સંઘ યાદી (૯૮ — GST સુધારા પછી; જૂનાં પુસ્તકોમાં ૧૦૦; મૂળ ૯૭), રાજ્ય યાદી (૫૯ — GST પછી; જૂનાં પુસ્તકોમાં ૬૧; મૂળ ૬૬), સમવર્તી યાદી (૫૨; મૂળ ૪૭ — ૪૨મા સુધારા ૧૯૭૬ થી શિક્ષણ, જંગલ વગેરે ૫ વિષયો રાજ્યમાંથી સમવર્તી યાદીમાં મુકાયા). અવશિષ્ટ સત્તા સંસદ પાસે (અનુ. ૨૪૮).",
            "રાજ્ય યાદી પર સંસદના કાયદા: અનુ. ૨૪૯ (રાજ્યસભા ૨/૩ ઠરાવ), ૨૫૦ (રાષ્ટ્રીય કટોકટી), ૨૫૨ (બે કે વધુ રાજ્યોની વિનંતી), ૨૫૩ (આંતરરાષ્ટ્રીય સંધિ), ૩૫૬ (રાષ્ટ્રપતિ શાસન).",
            "વહીવટી સંબંધો (ભાગ ૧૧, અનુ. ૨૫૬–૨૬૩): કેન્દ્રના કાયદાઓનું પાલન કરવાની રાજ્યની ફરજ (અનુ. ૨૫૬); રાષ્ટ્રીય સંચાર અને રેલવે રક્ષણ અંગે કેન્દ્રના નિર્દેશો (અનુ. ૨૫૭); કેન્દ્રના નિર્દેશો ન માનવા બદલ અનુ. ૩૬૫ હેઠળ રાષ્ટ્રપતિ શાસન લાગુ થઈ શકે; કારોબારી કાર્યોની પરસ્પર સોંપણી (અનુ. ૨૫૮/૨૫૮A); અખિલ ભારતીય સેવાઓ (અનુ. ૩૧૨); આંતરરાજ્ય જળ વિવાદો (અનુ. ૨૬૨) અને આંતરરાજ્ય પરિષદ (અનુ. ૨૬૩).",
            "નાણાકીય સંબંધો: GST કાઉન્સિલ (અનુ. ૨૭૯A, ૧૦૧મો સુધારો — કેન્દ્રીય નાણામંત્રી અધ્યક્ષ, કેન્દ્રનો ૧/૩ અને રાજ્યોનો ૨/૩ મતભાર); નાણા પંચ (અનુ. ૨૮૦).",
            "મુખ્ય આયોગો: રાજમન્નાર સમિતિ (૧૯૬૯), સરકારિયા આયોગ (૧૯૮૩), પુંછી આયોગ (૨૦૦૭)."
          ],
          "realLifeExampleEn": "Education is in the Concurrent List (moved in 1976), which is why both the Union (NEP 2020 / RTE) and States (Gujarat Board / GCERT) make education policies—with Central law prevailing in case of direct conflict (Art. 254).",
          "realLifeExampleGu": "શિક્ષણ સમવર્તી યાદીમાં હોવાથી કેન્દ્ર (NEP 2020) અને ગુજરાત સરકાર (GCERT) બંને નીતિઓ બનાવી શકે છે—જો ટકરાવ થાય તો અનુચ્છેદ ૨૫૪ મુજબ કેન્દ્રનો કાયદો માન્ય રહે છે.",
          "keyTerms": [
            "Art. 249 (Rajya Sabha)",
            "42nd Amend (5 Subjects)",
            "GST Council Art. 279A",
            "Sarkaria & Punchhi"
          ]
        }
      ],
      "summaryPointsEn": [
        "42nd Amendment (1976) moved 5 subjects (incl. Education, Forests) from State to Concurrent List.",
        "Parliament legislates on State List under Art. 249, 250, 252, 253, 356.",
        "GST Council (Art. 279A): 1/3rd Centre + 2/3rd States voting weight; 3/4th majority required."
      ],
      "summaryPointsGu": [
        "૪૨મો સુધારો (૧૯૭૬): શિક્ષણ, જંગલ સહિત ૫ વિષયો સમવર્તી યાદીમાં.",
        "સંસદ રાજ્ય યાદીના વિષયો પર અનુ. ૨૪૯, ૨૫૦, ૨૫૨, ૨૫૩ અને ૩૫૬ હેઠળ કાયદા ઘડી શકે છે.",
        "GST કાઉન્સિલ (અનુ. ૨૭૯A): કેન્દ્ર ૧/૩ અને રાજ્યો ૨/૩ મતભાર; ૩/૪ બહુમતી જરૂરી."
      ]
    },
    {
      "id": "polity-ch-15",
      "chapterNumber": 15,
      "partNumber": 2,
      "partTitleEn": "Part II: System of Government",
      "partTitleGu": "ભાગ ૨: શાસન પ્રણાલી",
      "titleEn": "15. Inter-State Relations",
      "titleGu": "૧૫. આંતર-રાજ્ય સંબંધો",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Prelims favourite: Art. 262 (Inter-State Water Disputes), Art. 263 (Inter-State Council, 1990), and Zonal Councils (statutory under States Reorganisation Act 1956, chaired by Union Home Minister).",
      "examFocusGu": "પ્રિલિમ્સ માટે: અનુચ્છેદ ૨૬૨ (નદી જળ વિવાદ), અનુચ્છેદ ૨૬૩ (આંતર-રાજ્ય પરિષદ, ૧૯૯૦), અને પ્રાદેશિક પરિષદો (Zonal Councils — ગૃહમંત્રી અધ્યક્ષ).",
      "sections": [
        {
          "id": "polity-ch-15-s1",
          "headingEn": "15.1 Water Disputes (Art. 262), Inter-State Council (Art. 263) & Zonal Councils",
          "headingGu": "૧૫.૧ જળ વિવાદ (અનુ. ૨૬૨), આંતર-રાજ્ય પરિષદ (અનુ. ૨૬૩) અને પ્રાદેશિક પરિષદો",
          "simpleExplanationEn": "States share rivers, highways, and borders—so disputes happen. The Constitution provides special mechanisms to resolve them smoothly: Article 262 allows Parliament to bar Supreme Court jurisdiction over river water disputes via tribunals, Article 263 sets up the Inter-State Council (chaired by PM), and the 1956 Act created Zonal Councils (chaired by the Union Home Minister) for regional cooperation.",
          "simpleExplanationGu": "રાજ્યો વચ્ચે નદીના પાણી, સરહદ કે વેપારના પ્રશ્નો ઉકેલવા બંધારણમાં ખાસ વ્યવસ્થા છે: અનુચ્છેદ ૨૬૨ (નદી જળ વિવાદ ટ્રિબ્યુનલ), અનુચ્છેદ ૨૬૩ (આંતર-રાજ્ય પરિષદ — અધ્યક્ષ: વડાપ્રધાન), અને ૧૯૫૬ ના કાયદા હેઠળ પ્રાદેશિક પરિષદો (અધ્યક્ષ: કેન્દ્રીય ગૃહમંત્રી).",
          "importantPointsEn": [
            "Article 262: Parliament may provide for adjudication of inter-state river water disputes and bar Supreme Court jurisdiction (Inter-State River Water Disputes Act, 1956). Note: The River Boards Act, 1956 was enacted separately under Entry 56 of the Union List (for regulation and development of inter-state rivers in public interest), not Article 262.",
            "Article 263 (Inter-State Council): Established in 1990 (V.P. Singh Govt) on Sarkaria Commission’s recommendation; chaired by Prime Minister (all CMs + UT Administrators + 6 Union Cabinet Ministers).",
            "Zonal Councils: STATUTORY bodies (NOT constitutional) created by States Reorganisation Act, 1956 (5 Zonal Councils: Northern, Central, Eastern, Western — includes Gujarat, Southern) + North-Eastern Council (1971 Act). Chaired by Union Home Minister.",
            "Articles 301–307: Freedom of trade, commerce and intercourse throughout India."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૨૬૨: સંસદ આંતર-રાજ્ય નદી જળ વિવાદોના નિર્ણય માટે કાયદો ઘડી શકે અને સુપ્રીમ કોર્ટના અધિકારક્ષેત્રને અટકાવી શકે (આંતર-રાજ્ય નદી જળ વિવાદ અધિનિયમ, ૧૯૫૬). નોંધ: નદી બોર્ડ અધિનિયમ, ૧૯૫૬ અનુ. ૨૬૨ હેઠળ નહીં, પરંતુ સંઘ યાદીની પ્રવિષ્ટિ ૫૬ હેઠળ અલગથી ઘડાયો હતો.",
            "અનુચ્છેદ ૨૬૩ (આંતર-રાજ્ય પરિષદ): ૧૯૯૦ માં (વી.પી. સિંહ સરકાર) સરકારિયા આયોગની ભલામણથી સ્થાપના; અધ્યક્ષ = વડાપ્રધાન (સભ્યો: તમામ મુખ્યમંત્રીઓ + UT ના પ્રશાસકો + ૬ કેન્દ્રીય કેબિનેટ મંત્રીઓ).",
            "પ્રાદેશિક પરિષદો (Zonal Councils): વૈધાનિક સંસ્થા (બંધારણીય નહીં) — રાજ્ય પુનર્ગઠન અધિનિયમ, ૧૯૫૬ થી ૫ પરિષદો: ઉત્તર, મધ્ય, પૂર્વ, પશ્ચિમ (ગુજરાત આમાં) અને દક્ષિણ + ૧૯૭૧ ના કાયદાથી ઉત્તર-પૂર્વ પરિષદ. અધ્યક્ષ = કેન્દ્રીય ગૃહમંત્રી.",
            "અનુચ્છેદ ૩૦૧–૩૦૭: સમગ્ર ભારતમાં વેપાર, વાણિજ્ય અને આદાનપ્રદાનની સ્વતંત્રતા."
          ],
          "realLifeExampleEn": "Gujarat belongs to the Western Zonal Council (along with Maharashtra, Goa, and Dadra & Nagar Haveli and Daman & Diu), and the Narmada Water Disputes Tribunal was set up under the 1956 Act backed by Article 262.",
          "realLifeExampleGu": "ગુજરાત \"પશ્ચિમ પ્રાદેશિક પરિષદ\" (Western Zonal Council) નો ભાગ છે, અને નર્મદા જળ વિવાદ ટ્રિબ્યુનલની રચના અનુચ્છેદ ૨૬૨ હેઠળના ૧૯૫૬ ના જળ વિવાદ કાયદાથી થઈ હતી (જ્યારે રિવર બોર્ડ એક્ટ ૧૯૫૬ એ સંઘ યાદીની એન્ટ્રી ૫૬ હેઠળ છે).",
          "keyTerms": [
            "Art. 262 Water Disputes",
            "Art. 263 Inter-State Council",
            "Zonal Councils (Home Minister)"
          ]
        }
      ],
      "summaryPointsEn": [
        "Inter-State Council (Art. 263): Constitutional, chaired by PM. Zonal Councils (1956 Act): Statutory, chaired by Union Home Minister."
      ],
      "summaryPointsGu": [
        "આંતર-રાજ્ય પરિષદ (અનુ. ૨૬૩): બંધારણીય, અધ્યક્ષ = PM. પ્રાદેશિક પરિષદ (૧૯૫૬): વૈધાનિક, અધ્યક્ષ = ગૃહમંત્રી."
      ]
    },
    {
      "id": "polity-ch-16",
      "chapterNumber": 16,
      "partNumber": 2,
      "partTitleEn": "Part II: System of Government",
      "partTitleGu": "ભાગ ૨: શાસન પ્રણાલી",
      "titleEn": "16. Emergency Provisions (Articles 352–360)",
      "titleGu": "૧૬. કટોકટીની જોગવાઈઓ (અનુચ્છેદ ૩૫૨–૩૬૦)",
      "readingTimeMinutes": 13,
      "status": "published",
      "examFocusEn": "Must-know Prelims comparison: Art. 352 (National), Art. 356 (President’s Rule), Art. 360 (Financial) — approval timelines (1 month vs 2 months), majority type, effect on Art. 19/20/21, and 44th Amendment (1978).",
      "examFocusGu": "પ્રિલિમ્સ માટે ખાસ: અનુ. ૩૫૨ (રાષ્ટ્રીય), ૩૫૬ (રાષ્ટ્રપતિ શાસન), ૩૬૦ (નાણાકીય) — મંજૂરી સમયમર્યાદા (૧ vs ૨ મહિના), બહુમતી, અનુ. ૧૯/૨૦/૨૧ પર અસર, અને ૪૪મો સુધારો (૧૯૭૮).",
      "sections": [
        {
          "id": "polity-ch-16-s1",
          "headingEn": "16.1 Three Types of Emergencies & 44th Amendment Safeguards",
          "headingGu": "૧૬.૧ કટોકટીના ત્રણ પ્રકાર અને ૪૪મા સુધારાના રક્ષણાત્મક નિયમો",
          "simpleExplanationEn": "Part XVIII (Articles 352–360) lets the Centre temporarily assume extraordinary powers during severe national crises: (1) National Emergency (war, external aggression, armed rebellion), (2) President’s Rule (failure of constitutional machinery in a state), and (3) Financial Emergency. After the 1975–77 Emergency, the 44th Amendment (1978) added strict safeguards so Emergency powers cannot be misused easily.",
          "simpleExplanationGu": "ભાગ ૧૮ (અનુચ્છેદ ૩૫૨–૩૬૦) ગંભીર સંકટ સમયે કટોકટીની ૩ જોગવાઈ આપે છે: (૧) રાષ્ટ્રીય કટોકટી, (૨) રાષ્ટ્રપતિ શાસન, અને (૩) નાણાકીય કટોકટી. ૧૯૭૫ ની કટોકટી બાદ ૪૪મા સુધારા (૧૯૭૮) થી દુરુપયોગ રોકવા કડક નિયમો ઉમેરાયા.",
          "importantPointsEn": [
            "Article 352 (National Emergency): Grounds — war, external aggression or \"armed rebellion\" (the 44th Amendment, 1978 replaced \"internal disturbance\"). The President may issue a proclamation only after the Union Cabinet’s decision has been communicated to the President in writing. Parliamentary approval is required within 1 month by special majority; once approved, it continues for 6 months at a time and may be extended indefinitely through further approvals. Proclaimed three times: 1962, 1971 and 1975.",
            "Effect on Fundamental Rights: Art. 358 applies only during an Emergency based on war or external aggression (not armed rebellion). During that period, Art. 19 does not restrict the State’s power to make laws or take executive action under such laws, but Art. 358(2) protects only a law that contains a recital stating that it relates to the Proclamation of Emergency, and executive action taken under such a law. Art. 359 allows a Presidential Order to suspend the right to move courts for enforcement of the Fundamental Rights specified in that Order; Articles 20 and 21 cannot be included. It does not automatically suspend every other Fundamental Right.",
            "Article 356 (President’s Rule / State Emergency): Parliamentary approval within 2 MONTHS by Simple Majority; max 3 years (beyond 1 year requires BOTH conditions conjunctively under Art. 356(5): National Emergency in operation AND Election Commission certification that holding assembly elections is not feasible). S.R. Bommai (1994): Subject to Judicial Review.",
            "Article 360 (Financial Emergency): Parliamentary approval within 2 MONTHS by Simple Majority; continues indefinitely once approved; NEVER declared in India so far."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૩૫૨ (રાષ્ટ્રીય કટોકટી): યુદ્ધ, બાહ્ય આક્રમણ કે \"સશસ્ત્ર બળવો\" (૪૪મા સુધારાથી \"આંતરિક અશાંતિ\" બદલાયું). કેન્દ્રીય કેબિનેટનો નિર્ણય રાષ્ટ્રપતિને લેખિતમાં જણાવવો જરૂરી છે; ૧ મહિનામાં વિશેષ બહુમતીથી સંસદીય મંજૂરી લેવી પડે છે. ભારતમાં ૩ વાર લાગુ (૧૯૬૨, ૧૯૭૧, ૧૯૭૫).",
            "મૂળભૂત અધિકારો પર અસર: અનુ. ૩૫૮ યુદ્ધ/બાહ્ય આક્રમણની કટોકટીમાં જ લાગુ પડે છે (સશસ્ત્ર બળવામાં નહીં). આ જોગવાઈનો લાભ માત્ર એવી કાયદાને મળે છે જેના પ્રસ્તાવનામાં તે કટોકટીની ઘોષણા સાથે સંબંધિત છે એવો ઉલ્લેખ હોય; તેવા કાયદા હેઠળની કારોબારી કાર્યવાહી પણ આવરી લેવાય છે. અનુ. ૩૫૯ હેઠળ રાષ્ટ્રપતિના આદેશમાં દર્શાવેલા મૂળભૂત અધિકારોના અમલ માટે અદાલતમાં જવાનો અધિકાર સ્થગિત થઈ શકે છે; અનુ. ૨૦ અને ૨૧ તેમાં સામેલ કરી શકાતા નથી. બાકીના બધા અધિકારો આપમેળે સ્થગિત થતા નથી.",
            "અનુચ્છેદ ૩૫૬ (રાષ્ટ્રપતિ શાસન): ૨ મહિનામાં સાદી બહુમતીથી મંજૂરી; મહત્તમ ૩ વર્ષ. એસ.આર. બોમ્માઈ કેસ (૧૯૯૪): ન્યાયિક સમીક્ષાને પાત્ર.",
            "અનુચ્છેદ ૩૬૦ (નાણાકીય કટોકટી): ૨ મહિનામાં સાદી બહુમતીથી મંજૂરી; ભારતમાં આજ સુધી ક્યારેય લાગુ થઈ નથી."
          ],
          "realLifeExampleEn": "Before the 44th Amendment (1978), the Constitution did not expressly require the Union Cabinet’s decision to be communicated to the President in writing before a National Emergency proclamation. Article 352(3), added by the amendment, now allows the President to proclaim it only after the Union Cabinet’s decision has been communicated in writing—so the decision rests with the Cabinet, not with the Prime Minister alone.",
          "realLifeExampleGu": "૪૪મા સુધારા (૧૯૭૮) પહેલાં રાષ્ટ્રીય કટોકટી જાહેર કરવા માટે કેન્દ્રીય કેબિનેટનો નિર્ણય રાષ્ટ્રપતિને લેખિતમાં જણાવવાની સ્પષ્ટ બંધારણીય શરત નહોતી. સુધારા દ્વારા ઉમેરાયેલ અનુ. ૩૫૨(૩) મુજબ હવે કેન્દ્રીય કેબિનેટનો નિર્ણય રાષ્ટ્રપતિને લેખિતમાં જણાવાયા પછી જ કટોકટી જાહેર થઈ શકે છે—એટલે નિર્ણય કેબિનેટનો હોય છે, વડાપ્રધાનનો એકલાનો નહીં.",
          "keyTerms": [
            "Art. 352 (1 Month, Special)",
            "Art. 356 (2 Months, Simple)",
            "Art. 360 (Never Declared)",
            "44th Amendment"
          ]
        }
      ],
      "summaryPointsEn": [
        "352: Cabinet decision communicated to President in writing; approval within 1 month by Special Majority; Art. 20 & 21 cannot be suspended under Art. 359.",
        "356: 2 months, Simple Majority, max 3 yrs. 360: 2 months, Simple Majority, never used."
      ],
      "summaryPointsGu": [
        "૩૫૨: કેન્દ્રીય કેબિનેટનો નિર્ણય રાષ્ટ્રપતિને લેખિતમાં જણાવવો; ૧ મહિનામાં વિશેષ બહુમતીથી મંજૂરી; અનુ. ૨૦ અને ૨૧ ને અનુ. ૩૫૯ હેઠળ સ્થગિત કરી શકાતા નથી.",
        "૩૫૬: ૨ મહિના, સાદી બહુમતી, મહત્તમ ૩ વર્ષ. ૩૬૦: ૨ મહિના, સાદી બહુમતી, ક્યારેય ઉપયોગમાં નથી લેવાયો."
      ]
    },
    {
      "id": "polity-ch-17",
      "chapterNumber": 17,
      "partNumber": 3,
      "partTitleEn": "Part III: Central Government",
      "partTitleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "titleEn": "17. President of India",
      "titleGu": "૧૭. ભારતના રાષ્ટ્રપતિ",
      "readingTimeMinutes": 14,
      "status": "published",
      "examFocusEn": "Top Prelims topic: Electoral College (Art. 54 — who votes vs who does NOT), Impeachment (Art. 61 — nominated MPs vote, MLAs do NOT), Veto powers (Art. 111), Ordinance (Art. 123), and Pardoning Power (Art. 72).",
      "examFocusGu": "પ્રિલિમ્સ માટે અત્યંત મહત્વપૂર્ણ: મતદાર મંડળ (અનુ. ૫૪), મહાભિયોગ (અનુ. ૬૧ — કોણ ભાગ લે), વીટો સત્તા (અનુ. ૧૧૧), વટહુકમ (અનુ. ૧૨૩), અને માફીની સત્તા (અનુ. ૭૨).",
      "sections": [
        {
          "id": "polity-ch-17-s1",
          "headingEn": "17.1 Election (Art. 54–55), Impeachment (Art. 61) & Key Powers (Art. 72, 111, 123)",
          "headingGu": "૧૭.૧ ચૂંટણી (૫૪–૫૫), મહાભિયોગ (૬૧) અને મુખ્ય સત્તાઓ (૭૨, ૧૧૧, ૧૨૩)",
          "simpleExplanationEn": "The President (Part V, Articles 52–78) is India’s Head of State and First Citizen. They are elected indirectly by an Electoral College of elected MPs and elected MLAs (never nominated members). Under Article 74, the President normally acts on the aid and advice of the Council of Ministers, though they hold crucial constitutional powers like Veto, Ordinances (when Parliament is not in session), and Pardoning powers.",
          "simpleExplanationGu": "રાષ્ટ્રપતિ (ભાગ ૫, અનુ. ૫૨–૭૮) દેશના પ્રથમ નાગરિક અને બંધારણીય વડા છે. તેમની ચૂંટણી ચૂંટાયેલા સાંસદો અને ચૂંટાયેલા ધારાસભ્યો દ્વારા પરોક્ષ રીતે થાય છે (નિયુક્ત સભ્યો મત આપતા નથી). અનુ. ૭૪ મુજબ તેઓ મંત્રી પરિષદની સલાહથી કાર્ય કરે છે.",
          "importantPointsEn": [
            "Electoral College (Art. 54): ONLY Elected MPs (LS + RS) + Elected MLAs of States + Elected MLAs of Delhi & Puducherry (70th Amendment, 1992). Nominated MPs/MLAs and MLCs do NOT vote.",
            "Qualifications (Art. 58): Indian citizen, 35+ years, qualified for Lok Sabha election, no office of profit.",
            "Impeachment (Art. 61): Only ground = \"Violation of the Constitution\"; initiated in EITHER House (1/4th members sign + 14 days notice); passed by 2/3rd of TOTAL membership of each House. Nominated MPs participate in impeachment, while State MLAs do NOT.",
            "Veto Powers (Art. 111): Absolute Veto, Suspensive Veto (cannot be used on Money Bill; overridden by ordinary majority if returned once), Pocket Veto (no time limit in India, e.g., Zail Singh on Indian Post Office Bill 1986).",
            "Ordinance Power (Art. 123): Issued when either or both Houses are not in session; must be approved within 6 weeks of Parliament reassembly (max life = 6 months + 6 weeks).",
            "Pardoning Power (Art. 72): Pardon, Commutation, Remission, Respite, Reprieve — covers Union laws, Court Martial, AND Death Sentences (Governor under Art. 161 CANNOT pardon death sentence or court martial)."
          ],
          "importantPointsGu": [
            "મતદાર મંડળ (અનુ. ૫૪): માત્ર ચૂંટાયેલા સાંસદો (LS + RS) અને રાજ્યો/દિલ્હી/પુડુચેરીના ચૂંટાયેલા ધારાસભ્યો (MLAs). નિયુક્ત સભ્યો અને MLC મત આપતા નથી.",
            "લાયકાત (અનુ. ૫૮): ભારતીય નાગરિક, ઓછામાં ઓછા ૩૫ વર્ષ, લોકસભાની ચૂંટણી માટે લાયક અને લાભનું પદ ધરાવતા ન હોય.",
            "મહાભિયોગ (અનુ. ૬૧): માત્ર \"બંધારણનો ભંગ\" ના આધારે; કોઈપણ ગૃહમાં શરૂ થઈ શકે (૧/૪ સભ્યોની સહી + ૧૪ દિવસની નોટિસ); બંને ગૃહોના કુલ સભ્યોના ૨/૩ બહુમતીથી પસાર. નિયુક્ત સાંસદો ભાગ લે છે, MLAs નહીં.",
            "વીટો સત્તા (અનુ. ૧૧૧): સંપૂર્ણ વીટો, નિલંબનકારી વીટો (નાણાં બિલ પર નહીં), પોકેટ વીટો (કોઈ સમયમર્યાદા નથી).",
            "વટહુકમ (અનુ. ૧૨૩): સંસદ સત્રમાં ન હોય ત્યારે; સંસદ મળ્યાના ૬ અઠવાડિયામાં મંજૂરી જરૂરી (મહત્તમ આયુષ્ય = ૬ મહિના + ૬ અઠવાડિયા).",
            "માફીની સત્તા (અનુ. ૭૨): મૃત્યુદંડ અને કોર્ટ માર્શલની સજા માફ કરવાની સત્તા માત્ર રાષ્ટ્રપતિને છે (રાજ્યપાલ અનુ. ૧૬૧ હેઠળ મૃત્યુદંડ માફ કરી શકતા નથી)."
          ],
          "realLifeExampleEn": "Notice the contrast: Nominated Rajya Sabha MPs CANNOT vote in the President’s election (Art. 54), yet they CAN vote in the President’s impeachment (Art. 61). State MLAs vote in the election, NOT in impeachment.",
          "realLifeExampleGu": "ચૂંટણીમાં નિયુક્ત સાંસદો મત આપતા નથી પરંતુ મહાભિયોગમાં મત આપે છે; જ્યારે રાજ્યોના MLAs ચૂંટણીમાં મત આપે છે પરંતુ મહાભિયોગમાં ભાગ લેતા નથી.",
          "keyTerms": [
            "Art. 54 Electoral College",
            "Art. 61 Impeachment",
            "Art. 123 Ordinance",
            "Art. 72 Pardon"
          ]
        }
      ],
      "summaryPointsEn": [
        "Art. 54: Elected MPs + Elected MLAs only. Art. 61: Requires 1/4th member signatures + 14-day notice, and 2/3rd of total membership of each House separately (no joint sitting).",
        "Art. 123 Ordinance max life: 6 months + 6 weeks. Art. 72: President alone can pardon death sentences & court martial."
      ],
      "summaryPointsGu": [
        "અનુ. ૫૪: માત્ર ચૂંટાયેલા MPs + MLAs. અનુ. ૬૧: ૧/૪ સભ્યોની સહી + ૧૪ દિવસની નોટિસ, અને દરેક ગૃહના કુલ સભ્યોના ૨/૩ અલગ બહુમતી (સંયુક્ત બેઠક નહીં).",
        "અનુ. ૧૨૩ વટહુકમ: મહત્તમ ૬ મહિના + ૬ અઠવાડિયા. અનુ. ૭૨: મૃત્યુદંડ માત્ર રાષ્ટ્રપતિ માફ કરી શકે."
      ]
    },
    {
      "id": "polity-ch-18",
      "chapterNumber": 18,
      "partNumber": 3,
      "partTitleEn": "Part III: Central Government",
      "partTitleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "titleEn": "18. Vice-President of India",
      "titleGu": "૧૮. ભારતના ઉપરાષ્ટ્રપતિ",
      "readingTimeMinutes": 7,
      "status": "published",
      "examFocusEn": "Prelims comparison with President: Both elected & nominated MPs vote (NO MLAs), Ex-officio Chairman of Rajya Sabha (Art. 64), and removal by Rajya Sabha effective majority + Lok Sabha simple majority.",
      "examFocusGu": "રાષ્ટ્રપતિ સાથે તુલના: ચૂંટાયેલા અને નિયુક્ત બંને સાંસદો મત આપે છે (MLAs નહીં), રાજ્યસભાના હોદ્દાની રૂએ સભાપતિ (અનુ. ૬૪).",
      "sections": [
        {
          "id": "polity-ch-18-s1",
          "headingEn": "18.1 Election, Removal & Role as Rajya Sabha Chairman (Art. 63–71)",
          "headingGu": "૧૮.૧ ચૂંટણી, પદમુક્તિ અને રાજ્યસભાના સભાપતિ તરીકેની ભૂમિકા",
          "simpleExplanationEn": "The Vice-President (Article 63) holds the second-highest office in India (inspired by the US Vice-President). Their main daily job is acting as the Ex-officio Chairman of the Rajya Sabha (Article 64), and stepping in as Acting President if the President’s office falls vacant (for max 6 months).",
          "simpleExplanationGu": "ઉપરાષ્ટ્રપતિ (અનુચ્છેદ ૬૩) દેશનું બીજું સર્વોચ્ચ પદ છે. તેમનું મુખ્ય કાર્ય રાજ્યસભાના હોદ્દાની રૂએ સભાપતિ (અનુ. ૬૪) તરીકે કામ કરવાનું અને રાષ્ટ્રપતિનું પદ ખાલી પડે ત્યારે કાર્યકારી રાષ્ટ્રપતિ બનવાનું (મહત્તમ ૬ મહિના) છે.",
          "importantPointsEn": [
            "Electoral College (Art. 66): BOTH Elected AND Nominated MPs (Lok Sabha + Rajya Sabha); State MLAs do NOT participate.",
            "Qualifications: Indian citizen, 35+ years, qualified for Rajya Sabha election.",
            "Removal (Art. 67(b)): No formal impeachment; resolution introduced ONLY in Rajya Sabha (14 days notice), passed by Effective Majority (majority of all then members) in Rajya Sabha and agreed to by Lok Sabha by Simple Majority."
          ],
          "importantPointsGu": [
            "મતદાર મંડળ (અનુ. ૬૬): સંસદના ચૂંટાયેલા અને નિયુક્ત બંને સભ્યો (MLAs ભાગ લેતા નથી).",
            "લાયકાત: ૩૫+ વર્ષ અને રાજ્યસભાના સભ્ય બનવાની લાયકાત.",
            "પદમુક્તિ (અનુ. ૬૭(b)): ઠરાવ માત્ર રાજ્યસભામાં જ રજૂ થઈ શકે (૧૪ દિવસની નોટિસ); રાજ્યસભાની તત્કાલીન બહુમતી (Effective Majority) અને લોકસભાની સાદી બહુમતીથી પસાર."
          ],
          "realLifeExampleEn": "The Vice-President receives salary in their capacity as Chairman of the Rajya Sabha, not as Vice-President.",
          "realLifeExampleGu": "ઉપરાષ્ટ્રપતિને પગાર ઉપરાષ્ટ્રપતિ પદ માટે નહીં, પરંતુ રાજ્યસભાના સભાપતિ તરીકે મળે છે.",
          "keyTerms": [
            "Art. 63–67",
            "All MPs Vote",
            "Ex-officio Chairman RS"
          ]
        }
      ],
      "summaryPointsEn": [
        "VP Election: All MPs (elected + nominated), no MLAs. Removal: Initiated ONLY in Rajya Sabha."
      ],
      "summaryPointsGu": [
        "ચૂંટણી: તમામ સાંસદો (MLAs નહીં). પદમુક્તિ: માત્ર રાજ્યસભામાં શરૂ થઈ શકે."
      ]
    },
    {
      "id": "polity-ch-19",
      "chapterNumber": 19,
      "partNumber": 3,
      "partTitleEn": "Part III: Central Government",
      "partTitleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "titleEn": "19. Prime Minister & Central Council of Ministers",
      "titleGu": "૧૯. વડાપ્રધાન અને કેન્દ્રીય મંત્રી પરિષદ",
      "readingTimeMinutes": 10,
      "status": "published",
      "examFocusEn": "Prelims & Mains: Art. 74 (advice binding after 42nd/44th Amendments), Art. 75 (91st Amendment 15% cap, 6-month non-MP rule), Art. 78 (PM duties), and Council of Ministers vs Cabinet.",
      "examFocusGu": "પ્રિલિમ્સ અને મેઈન્સ: અનુ. ૭૪ (સલાહ બંધનકર્તા), અનુ. ૭૫ (૯૧મો સુધારો ૧૫% મર્યાદા), અનુ. ૭૮ (PM ની ફરજો), અને મંત્રી પરિષદ vs કેબિનેટ.",
      "sections": [
        {
          "id": "polity-ch-19-s1",
          "headingEn": "19.1 Articles 74, 75, 78 & 91st Amendment (15% Limit)",
          "headingGu": "૧૯.૧ અનુચ્છેદ ૭૪, ૭૫, ૭૮ અને ૯૧મો સુધારો (૧૫% મર્યાદા)",
          "simpleExplanationEn": "The President is the head of the state, while the Prime Minister is the head of the government. Under Article 74, the Council of Ministers headed by the PM aids and advises the President—and that advice is binding (the President can return it once for reconsideration under the 44th Amendment). A person who is not a member of Parliament can be appointed Prime Minister or Minister, but must become a member of either House of Parliament (Lok Sabha or Rajya Sabha, via election or nomination) within 6 consecutive months (Article 75(5)).",
          "simpleExplanationGu": "રાષ્ટ્રપતિ દેશના વડા છે, જ્યારે વડાપ્રધાન સરકારના વડા છે. અનુ. ૭૪ મુજબ PM ની આગેવાની હેઠળની મંત્રી પરિષદની સલાહ રાષ્ટ્રપતિ માટે બંધનકર્તા છે (૪૪મા સુધારા મુજબ ૧ વાર પુનર્વિચાર માટે પરત મોકલી શકે). સંસદના સભ્ય ન હોય તેવી વ્યક્તિ પણ વડાપ્રધાન કે મંત્રી બની શકે છે, પરંતુ તેણે ૬ મહિનામાં સંસદના કોઈપણ એક ગૃહ (લોકસભા કે રાજ્યસભા - ચૂંટણી કે નામાંકન દ્વારા) ના સભ્ય બનવું ફરજિયાત છે (અનુચ્છેદ ૭૫(૫)).",
          "importantPointsEn": [
            "Article 74: Advice of Council of Ministers is binding on President (42nd Amendment 1976; 44th Amendment 1978 allowed sending back once).",
            "Article 75: PM appointed by President; other ministers appointed on PM’s advice; 91st Amendment Act (2003) capped total ministers (including PM) at 15% of total strength of Lok Sabha; Collective responsibility to Lok Sabha (75(3)); a Minister who is not a member of either House of Parliament for 6 consecutive months ceases to be a Minister (75(5) — membership can be via election or nomination to Rajya Sabha).",
            "Article 78: PM’s duty to communicate all Cabinet decisions and legislative proposals to the President.",
            "Council of Ministers (Art. 74/75 — 3 tiers: Cabinet, Ministers of State, Deputy Ministers) vs Cabinet (smaller core body; term \"Cabinet\" added only in Art. 352 by 44th Amendment 1978)."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૭૪: મંત્રી પરિષદની સલાહ બંધનકર્તા (૪૨મો સુધારો; ૪૪મા સુધારાથી ૧ વાર પુનર્વિચાર).",
            "અનુચ્છેદ ૭૫: ૯૧મો સુધારો (૨૦૦૩) — મંત્રી પરિષદની કુલ સંખ્યા (PM સહિત) લોકસભાના ૧૫% થી વધુ ન હોઈ શકે; સંસદના કોઈપણ ગૃહના સભ્ય ન હોય તો ૬ મહિનામાં સભ્યપદ (ચૂંટણી કે નામાંકન) મેળવવું ફરજિયાત (અનુ. ૭૫(૫)).",
            "અનુચ્છેદ ૭૮: વહીવટ અને કાયદાના નિર્ણયો રાષ્ટ્રપતિને જણાવવાની PM ની ફરજ.",
            "કેબિનેટ શબ્દ મૂળ બંધારણમાં નહોતો—૪૪મા સુધારા (૧૯૭૮) થી માત્ર અનુચ્છેદ ૩૫૨ માં ઉમેરાયો."
          ],
          "realLifeExampleEn": "When Dr. S. Jaishankar was appointed External Affairs Minister in May 2019, he was not an MP—he was subsequently elected to the Rajya Sabha from Gujarat within the 6-month window under Article 75(5).",
          "realLifeExampleGu": "મે ૨૦૧૯ માં ડૉ. એસ. જયશંકર વિદેશ મંત્રી બન્યા ત્યારે તેઓ સાંસદ નહોતા—ત્યારબાદ ૬ મહિનામાં ગુજરાતમાંથી રાજ્યસભાના સાંસદ તરીકે ચૂંટાયા હતા.",
          "keyTerms": [
            "Art. 74 Binding Advice",
            "91st Amendment (15%)",
            "Art. 78 PM Duties",
            "Cabinet in Art. 352"
          ]
        }
      ],
      "summaryPointsEn": [
        "91st Amendment (2003): Max 15% of Lok Sabha strength. \"Cabinet\" appears only in Art. 352 (44th Amend)."
      ],
      "summaryPointsGu": [
        "૯૧મો સુધારો (૨૦૦૩): લોકસભાના મહત્તમ ૧૫% મંત્રીઓ. \"કેબિનેટ\" શબ્દ માત્ર અનુ. ૩૫૨ માં છે."
      ]
    },
    {
      "id": "polity-ch-20",
      "chapterNumber": 20,
      "partNumber": 3,
      "partTitleEn": "Part III: Central Government",
      "partTitleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "titleEn": "20. Parliament (Lok Sabha, Rajya Sabha & Law-making)",
      "titleGu": "૨૦. સંસદ (લોકસભા, રાજ્યસભા અને કાયદા ઘડતર)",
      "readingTimeMinutes": 18,
      "status": "published",
      "examFocusEn": "Highest-weightage Central Govt chapter: Art. 79–122, Speaker powers, Anti-Defection (10th Schedule), Ordinary vs Money Bill (Art. 110) vs Financial Bill (Art. 117), Joint Sitting (Art. 108), and Zero Hour/Motions.",
      "examFocusGu": "કેન્દ્ર સરકારનું સૌથી મહત્વપૂર્ણ પ્રકરણ: અનુ. ૭૯–૧૨૨, સ્પીકરની સત્તા, પક્ષપલટા વિરોધી કાયદો (૧૦મી અનુસૂચિ), નાણાં બિલ (અનુ. ૧૧૦), સંયુક્ત બેઠક (અનુ. ૧૦૮).",
      "sections": [
        {
          "id": "polity-ch-20-s1",
          "headingEn": "20.1 Composition, Speaker, Anti-Defection & Legislative Procedures",
          "headingGu": "૨૦.૧ રચના, સ્પીકર, પક્ષપલટા કાયદો અને બિલ પસાર કરવાની પ્રક્રિયા",
          "simpleExplanationEn": "Under Article 79, Parliament has THREE parts: the President, Rajya Sabha (Council of States), and Lok Sabha (House of the People). Rajya Sabha is a permanent House (1/3rd retire every 2 years), while Lok Sabha has a normal 5-year term. Different bills follow different rules: Money Bills (Art. 110) can ONLY start in Lok Sabha and Rajya Sabha cannot reject or amend them (only 14 days to return).",
          "simpleExplanationGu": "અનુચ્છેદ ૭૯ મુજબ સંસદના ત્રણ અંગ છે: રાષ્ટ્રપતિ, રાજ્યસભા અને લોકસભા. રાજ્યસભા કાયમી ગૃહ છે (દર ૨ વર્ષે ૧/૩ સભ્યો નિવૃત્ત થાય). નાણાં બિલ (અનુ. ૧૧૦) માત્ર લોકસભામાં જ રજૂ થઈ શકે છે અને રાજ્યસભા તેને ૧૪ દિવસથી વધુ રોકી શકતી નથી.",
          "importantPointsEn": [
            "Composition: Rajya Sabha max 250 (present 245: 233 elected representatives from States and Union Territories + 12 nominated by President). Lok Sabha max 550 (530 states + 20 UTs; 104th Amendment 2019 ended 2 Anglo-Indian nominations); present 543.",
            "Quorum: 1/10th of total strength of each House (including Presiding Officer).",
            "Anti-Defection Law (10th Schedule, 52nd Amendment 1985 & 91st Amendment 2003): Decided by Presiding Officer (Speaker/Chairman); subject to Judicial Review (Kihoto Hollohan 1992).",
            "Money Bill (Art. 110): Certified by Speaker (final within the parliamentary legislative process, but subject to limited judicial review in case of substantial constitutional violation; Puttaswamy 2018 and Rojer Mathew v. South Indian Bank 2019); introduced ONLY in Lok Sabha with President’s prior recommendation; RS has max 14 days; NO joint sitting; President cannot return it.",
            "Parliamentary Privileges (Art. 105 for Parliament, Art. 194 for States): Individual privileges include freedom of speech in House (immune from court proceedings under Art. 105(2)) and freedom from arrest in civil cases 40 days before and after sessions. Collective privileges include right to publish debates, exclude strangers, and punish members/outsiders for breach of privilege or contempt.",
            "Parliamentary Devices & Question Hour: Question Hour is the first hour of a sitting — Starred Questions (require oral answer, supplementary questions permitted), Unstarred Questions (require written answer, no supplementaries), Short Notice Questions (urgent public importance, given with <10 days notice). Zero Hour (informal Indian innovation since 1962, not in Rules of Procedure) follows Question Hour for raising urgent public matters without prior notice.",
            "Parliamentary Motions: No-Confidence Motion (Lok Sabha only, needs 50 members' support under Rule 198; if passed, Ministry must resign); Censure Motion (states specific policies/reasons, can target individual ministers; does not force resignation); Adjournment Motion (Lok Sabha only, draws attention to urgent definite matter of public importance; involves censure element); Calling Attention Motion (calls minister's attention to urgent public matter).",
            "Budget Procedure (Art. 112–114): Annual Financial Statement (Art. 112). Stages: (1) Presentation, (2) General Discussion, (3) Scrutiny by DRSCs, (4) Voting on Demands for Grants (Lok Sabha exclusive power; Cut Motions: Policy Cut to Re 1, Economy Cut, Token Cut by ₹100; 'Guillotine' is applied on the last day to vote on all remaining demands without discussion), (5) Passing of Appropriation Bill (Art. 114 — mandatory to withdraw money from Consolidated Fund of India), (6) Passing of Finance Bill. The 75-day provisional-collection mechanism under the Provisional Collection of Taxes Act, 2023 applies to specified declared tax provisions; it is not a general constitutional deadline for every Finance Bill.",
            "Joint Sitting (Art. 108): Summoned by the President and presided over by the Lok Sabha Speaker; available only for ordinary/financial bills—not for Money Bills or Constitutional Amendment Bills. Held 3 times so far (1961, 1978, 2002).",
            "Special Powers of Rajya Sabha: Art. 249 (State List law) and Art. 312 (a 2/3 majority of members present and voting may pass a national-interest resolution; Parliament may then create an All-India Service by law). Rajya Sabha also initiates the Vice-President’s removal resolution.",
            "Pressure Groups and Civil Society: A pressure group seeks to influence public policy or government decisions without directly contesting elections to capture political power. Types include business/trade associations, trade unions, farmers’ organisations, professional bodies, student groups, caste/community associations and issue-based environmental or rights groups. Methods include petitions, memoranda, consultations, peaceful demonstrations, media campaigns, research and (where lawful) litigation. They deepen participation and provide expertise, but opaque funding, unequal access, coercive methods and narrow sectional demands can distort public interest. Distinguish them from political parties: parties seek to form government; pressure groups seek to influence those who govern."
          ],
          "importantPointsGu": [
            "રચના: રાજ્યસભા મહત્તમ ૨૫૦ (હાલ ૨૪૫: રાજ્યો અને UTsમાંથી ૨૩૩ ચૂંટાયેલા + રાષ્ટ્રપતિ દ્વારા ૧૨ નિયુક્ત). લોકસભા મહત્તમ ૫૫૦ (હાલ ૫૪૩; ૧૦૪મા સુધારા ૨૦૧૯ થી ૨ એંગ્લો-ઈન્ડિયન નામાંકન સમાપ્ત).",
            "કોરમ (Quorum): કુલ સભ્યસંખ્યાના ૧/૧૦ ભાગ (પ્રમુખ સહિત).",
            "પક્ષપલટા વિરોધી કાયદો (૧૦મી અનુસૂચિ, ૫૨મો સુધારો ૧૯૮૫): નિર્ણય અધ્યક્ષ/સ્પીકર લે છે, જે ન્યાયિક સમીક્ષાને પાત્ર છે (કિહોટો હોલોહન કેસ ૧૯૯૨).",
            "નાણાં બિલ (અનુ. ૧૧૦): સ્પીકરનું પ્રમાણપત્ર સંસદીય પ્રક્રિયામાં અંતિમ છે, પરંતુ બંધારણીય ઉલ્લંઘન હોય તો મર્યાદિત ન્યાયિક સમીક્ષા થઈ શકે છે (પુટ્ટાસ્વામી ૨૦૧૮ અને રોજર મેથ્યુ v. સાઉથ ઇન્ડિયન બેંક ૨૦૧૯); માત્ર લોકસભામાં જ રજૂ થાય; રાજ્યસભા પાસે ૧૪ દિવસ; સંયુક્ત બેઠક નહીં.",
            "સંસદીય વિશેષાધિકારો (અનુ. ૧૦૫ સંસદ, અનુ. ૧૯૪ વિધાનમંડળ): ગૃહોમાં વાણી સ્વાતંત્ર્ય (અદાલતી કાર્યવાહીથી મુક્તિ) અને દીવાની કેસોમાં સત્રના ૪૦ દિવસ પહેલા/પછી ધરપકડ સામે રક્ષણ. સામૂહિક રીતે કાર્યવાહી પ્રકાશિત કરવાનો અને અવમાનના બદલ સજા કરવાનો અધિકાર.",
            "પ્રશ્નકાળ અને સંસદીય સાધનો: પ્રથમ કલાક પ્રશ્નકાળ — તારાંકિત પ્રશ્નો (મૌખિક જવાબ, પૂરક પ્રશ્નો પૂછી શકાય), અતારાંકિત પ્રશ્નો (લેખિત જવાબ, પૂરક પ્રશ્નો નહીં), અલ્પસૂચના પ્રશ્નો (<૧૦ દિવસની નોટિસ). શૂન્યકાળ (Zero Hour — ૧૯૬૨ થી ભારતીય મૌલિક વ્યવસ્થા, નિયમોમાં ઉલ્લેખ નથી) તાત્કાલિક લોકહિતના મુદ્દા ઉઠાવવા માટે વપરાય છે.",
            "સંસદીય પ્રસ્તાવો: અવિશ્વાસ પ્રસ્તાવ (માત્ર લોકસભા, ૫૦ સભ્યોનું સમર્થન જરૂરી; પસાર થાય તો મંત્રીમંડળે રાજીનામું આપવું પડે); નિંદા પ્રસ્તાવ (ચોક્કસ નીતિ સામે); કામરોકો પ્રસ્તાવ (Adjournment Motion — લોકસભામાં તાત્કાલિક ગંભીર મુદ્દા પર ચર્ચા માટે).",
            "બજેટ પ્રક્રિયા (અનુ. ૧૧૨–૧૧૪): વાર્ષિક નાણાકીય પત્રક (અનુ. ૧૧૨). તબક્કા: રજૂઆત -> સામાન્ય ચર્ચા -> સ્થાયી સમિતિઓ (DRSCs) દ્વારા તપાસ -> અનુદાનની માંગણીઓ પર મતદાન (માત્ર લોકસભામાં; કાપ પ્રસ્તાવ — નીતિ કાપ ₹૧, કરકસર કાપ, ટોકન કાપ ₹૧૦૦; અંતિમ દિવસે બાકી માંગણીઓ ચર્ચા વિના પસાર કરવા 'ગિલોટિન' લાગુ થાય છે) -> વિનિયોગ બિલ (અનુ. ૧૧૪ — ભારતની સંચિત નિધિમાંથી નાણાં ઉપાડવા ફરજિયાત) -> નાણાં બિલ (કરવેરા દર).",
            "સંયુક્ત બેઠક (અનુ. ૧૦૮): રાષ્ટ્રપતિ બોલાવે છે, અધ્યક્ષતા લોકસભા સ્પીકર કરે છે. માત્ર સામાન્ય/નાણાકીય બિલ માટે (નાણાં બિલ કે બંધારણીય સુધારા માટે નહીં). અત્યાર સુધી ૩ વાર મળી (૧૯૬૧, ૧૯૭૮, ૨૦૦૨).",
            "રાજ્યસભાની વિશેષ સત્તાઓ: અનુ. ૨૪૯ (રાજ્ય યાદી પર કાયદા માટે ઠરાવ) અને અનુ. ૩૧૨ (હાજર અને મતદાન કરતા સભ્યોના ૨/૩ બહુમતીથી રાષ્ટ્રીય હિતનો ઠરાવ; ત્યારબાદ સંસદ કાયદા દ્વારા અખિલ ભારતીય સેવા બનાવી શકે). ઉપરાષ્ટ્રપતિને દૂર કરવાનો ઠરાવ પણ રાજ્યસભામાં શરૂ થાય છે.",
            "દબાણ જૂથો અને નાગરિક સમાજ: દબાણ જૂથો ચૂંટણી લડીને સત્તા મેળવવાને બદલે સરકારની નીતિ અને નિર્ણયોને પ્રભાવિત કરવાનો પ્રયાસ કરે છે. ઉદાહરણ: ઉદ્યોગ/વેપાર સંગઠનો, મજૂર સંઘો, ખેડૂત સંગઠનો, વ્યાવસાયિક સંસ્થાઓ, વિદ્યાર્થી જૂથો, સામાજિક સમુદાય સંગઠનો અને પર્યાવરણ/માનવ અધિકાર આધારિત જૂથો. તેઓ આવેદનપત્ર, ચર્ચા-પરામર્શ, શાંતિપૂર્ણ પ્રદર્શન, મીડિયા અભિયાન, સંશોધન અને કાયદેસર ન્યાયિક કાર્યવાહી જેવા માર્ગો અપનાવે છે. તેઓ લોકભાગીદારી અને નિષ્ણાત જ્ઞાન વધારે છે; પરંતુ અસ્પષ્ટ ભંડોળ, અસમાન પહોંચ, દબાણની અયોગ્ય રીતો અને સંકુચિત હિતો જાહેર હિતને નુકસાન પહોંચાડી શકે છે. રાજકીય પક્ષો સરકાર રચવા ચૂંટણી લડે છે, જ્યારે દબાણ જૂથો સરકારની નીતિઓને પ્રભાવિત કરવા પ્રયત્ન કરે છે."
          ],
          "realLifeExampleEn": "Zero Hour (12 noon, right after Question Hour) is an Indian parliamentary innovation—not mentioned in the Rules of Procedure—where MPs raise urgent matters without prior notice.",
          "realLifeExampleGu": "શૂન્યકાળ (Zero Hour — બપોરે ૧૨ વાગ્યે) એ ભારતીય સંસદની મૌલિક દેન છે, જેનો ઉલ્લેખ બંધારણ કે નિયમોમાં નથી; તેમાં સાંસદો પૂર્વ સૂચના વિના તાત્કાલિક મુદ્દા ઉઠાવે છે.",
          "keyTerms": [
            "Art. 110 Money Bill",
            "Art. 108 Joint Sitting",
            "10th Schedule",
            "Zero Hour"
          ]
        }
      ],
      "summaryPointsEn": [
        "Money Bill (Art. 110): LS only, 14 days RS, Speaker decides, no Joint Sitting.",
        "Joint Sitting (Art. 108): Presided by LS Speaker; held 3 times (1961, 1978, 2002).",
        "104th Amendment (2019): Removed 2 Anglo-Indian seats in Lok Sabha.",
        "Pressure groups influence public policy but do not seek to form government; assess both democratic contributions and risks."
      ],
      "diagramTitleEn": "How a Bill Becomes an Act in Parliament",
      "diagramTitleGu": "સંસદમાં બિલમાંથી કાયદો બનવાની પ્રક્રિયા",
      "diagramNodes": [
        {
          "id": "bill-1",
          "labelEn": "1. Introduction (First Reading)",
          "labelGu": "૧. રજૂઆત (પ્રથમ વાંચન)",
          "detailEn": "Ordinary Bill: either House. Money Bill (Art. 110): ONLY Lok Sabha with President’s prior recommendation.",
          "detailGu": "સામાન્ય બિલ: કોઈપણ ગૃહમાં. નાણાં બિલ (અનુ. ૧૧૦): માત્ર લોકસભામાં રાષ્ટ્રપતિની પૂર્વ મંજૂરીથી."
        },
        {
          "id": "bill-2",
          "labelEn": "2. Debate & Voting (2nd & 3rd)",
          "labelGu": "૨. ચર્ચા અને મતદાન",
          "detailEn": "Detailed clause-by-clause scrutiny (often via Standing/Select Committee) followed by voting in the originating House.",
          "detailGu": "સમિતિ દ્વારા વિગતવાર તપાસ અને કલમવાર ચર્ચા પછી મૂળ ગૃહમાં મતદાન."
        },
        {
          "id": "bill-3",
          "labelEn": "3. Second House / Deadlock",
          "labelGu": "૩. બીજું ગૃહ / ગતિરોધ",
          "detailEn": "Money Bill: RS has max 14 days (cannot amend/reject). Ordinary Bill: deadlock (>6 months) can trigger Joint Sitting (Art. 108).",
          "detailGu": "નાણાં બિલ: RS પાસે મહત્તમ ૧૪ દિવસ. સામાન્ય બિલમાં ગતિરોધ થાય તો સંયુક્ત બેઠક (અનુ. ૧૦૮)."
        },
        {
          "id": "bill-4",
          "labelEn": "4. President’s Assent (Art. 111)",
          "labelGu": "૪. રાષ્ટ્રપતિની મંજૂરી (અનુ. ૧૧૧)",
          "detailEn": "President may give assent, withhold, or return an Ordinary Bill once; once re-passed, assent is obligatory.",
          "detailGu": "રાષ્ટ્રપતિ સામાન્ય બિલ ૧ વાર પરત મોકલી શકે; ફરી પસાર થાય તો સહી ફરજિયાત."
        }
      ],
      "summaryPointsGu": [
        "નાણાં બિલ (અનુ. ૧૧૦): માત્ર LS, RS ને ૧૪ દિવસ, સંયુક્ત બેઠક નહીં.",
        "સંયુક્ત બેઠક (અનુ. ૧૦૮): અધ્યક્ષતા LS સ્પીકર; ૩ વાર મળી (૧૯૬૧, ૧૯૭૮, ૨૦૦૨).",
        "૧૦૪મો સુધારો (૨૦૧૯): લોકસભામાં ૨ એંગ્લો-ઈન્ડિયન નિયુક્ત બેઠકો સમાપ્ત.",
        "દબાણ જૂથો સરકાર રચવા ચૂંટણી લડતા નથી; તેઓ નીતિ-નિર્ણયો પ્રભાવિત કરે છે. તેમની લોકશાહી ભૂમિકા અને સંભવિત જોખમો બંને સમજવા."
      ]
    },
    {
      "id": "polity-ch-21",
      "chapterNumber": 21,
      "partNumber": 3,
      "partTitleEn": "Part III: Central Government",
      "partTitleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "titleEn": "21. Parliamentary Committees",
      "titleGu": "૨૧. સંસદીય સમિતિઓ",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Prelims favourite: Public Accounts Committee (22 members: 15 LS + 7 RS, Opposition Chairman), Estimates Committee (30 members: ALL from Lok Sabha — largest), Public Undertakings (22: 15+7).",
      "examFocusGu": "પ્રિલિમ્સ માટે: જાહેર હિસાબ સમિતિ — PAC (૨૨ સભ્યો: ૧૫ LS + ૭ RS), અંદાજ સમિતિ (૩૦ સભ્યો: તમામ લોકસભામાંથી — સૌથી મોટી), જાહેર સાહસ સમિતિ (૨૨: ૧૫+૭).",
      "sections": [
        {
          "id": "polity-ch-21-s1",
          "headingEn": "21.1 Financial Committees (PAC, Estimates, COPU) & DRSCs",
          "headingGu": "૨૧.૧ નાણાકીય સમિતિઓ (PAC, અંદાજ, COPU) અને સ્થાયી સમિતિઓ",
          "simpleExplanationEn": "Parliament has too much detailed work to check every ministry’s budget on the floor of the House. So it works through Standing Committees—especially the 3 Financial Committees (PAC, Estimates, Public Undertakings) and 24 Departmentally Related Standing Committees (DRSCs). Ministers CANNOT be members of these financial committees.",
          "simpleExplanationGu": "સંસદના દરેક મંત્રાલયના હિસાબો અને બજેટની ઊંડાણપૂર્વક તપાસ કરવા સંસદીય સમિતિઓ કામ કરે છે. ત્રણ મુખ્ય નાણાકીય સમિતિઓ (PAC, અંદાજ સમિતિ, જાહેર સાહસ સમિતિ) માં કોઈ મંત્રી સભ્ય બની શકતા નથી.",
          "importantPointsEn": [
            "Public Accounts Committee (PAC — est. 1921 under 1919 Act): 22 members (15 LS + 7 RS); 1-year term; NO minister; since 1967 Chairman is from Opposition; examines CAG reports.",
            "Estimates Committee (est. 1950): 30 members — ALL from Lok Sabha (largest parliamentary committee); 1-year term; NO minister; suggests economies in public expenditure.",
            "Committee on Public Undertakings (est. 1964, Krishna Menon Committee): 22 members (15 LS + 7 RS); 1-year term; NO minister.",
            "24 DRSCs (1993, expanded in 2004): 31 members each (21 LS + 10 RS); 16 under LS Speaker + 8 under RS Chairman."
          ],
          "importantPointsGu": [
            "જાહેર હિસાબ સમિતિ — PAC (૧૯૨૧): ૨૨ સભ્યો (૧૫ LS + ૭ RS); ૧ વર્ષ કાર્યકાળ; અધ્યક્ષ વિપક્ષમાંથી (૧૯૬૭ થી); CAG ના રિપોર્ટ તપાસે.",
            "અંદાજ સમિતિ (૧૯૫૦): ૩૦ સભ્યો — તમામ લોકસભામાંથી (સૌથી મોટી સમિતિ); બજેટમાં કરકસર સૂચવે.",
            "જાહેર સાહસ સમિતિ (૧૯૬૪, કૃષ્ણ મેનન સમિતિ): ૨૨ સભ્યો (૧૫ LS + ૭ RS).",
            "૨૪ વિભાગીય સ્થાયી સમિતિઓ (DRSCs): દરેકમાં ૩૧ સભ્યો (૨૧ LS + ૧૦ RS)."
          ],
          "realLifeExampleEn": "When CAG audits government spending, the Public Accounts Committee (chaired by an Opposition MP) questions top IAS Secretaries of ministries to ensure accountability.",
          "realLifeExampleGu": "CAG ના ઓડિટ રિપોર્ટ પર જાહેર હિસાબ સમિતિ (જેના અધ્યક્ષ વિપક્ષના સાંસદ હોય છે) મંત્રાલયોના ઉચ્ચ અધિકારીઓ પાસેથી હિસાબ માંગે છે.",
          "keyTerms": [
            "PAC (15+7)",
            "Estimates (30 LS only)",
            "COPU (15+7)",
            "24 DRSCs (21+10)"
          ]
        }
      ],
      "summaryPointsEn": [
        "PAC: 22 (15+7), Opposition Chairman. Estimates: 30 (LS only). COPU: 22 (15+7). No ministers allowed."
      ],
      "summaryPointsGu": [
        "PAC: ૨૨ (૧૫+૭), વિપક્ષી અધ્યક્ષ. અંદાજ: ૩૦ (માત્ર LS). મંત્રીઓ સભ્ય ન બની શકે."
      ]
    },
    {
      "id": "polity-ch-22",
      "chapterNumber": 22,
      "partNumber": 3,
      "partTitleEn": "Part III: Central Government",
      "partTitleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "titleEn": "22. Supreme Court of India",
      "titleGu": "૨૨. ભારતની સર્વોચ્ચ અદાલત (સુપ્રીમ કોર્ટ)",
      "readingTimeMinutes": 13,
      "status": "published",
      "examFocusEn": "High-yield Prelims: Art. 124–147, Collegium (Third Judges Case 1998, NJAC struck down 2015), Original (Art. 131), Writ (32), SLP (136), Review (137), Advisory (Art. 143), Court of Record (129).",
      "examFocusGu": "પ્રિલિમ્સ માટે: અનુ. ૧૨૪–૧૪૭, કોલેજિયમ, મૂળ ક્ષેત્રાધિકાર (૧૩૧), SLP (૧૩૬), પુનર્વિચાર (૧૩૭), સલાહકારી (૧૪૩), કોર્ટ ઓફ રેકોર્ડ (૧૨૯).",
      "sections": [
        {
          "id": "polity-ch-22-s1",
          "headingEn": "22.1 Judges, Collegium, Removal & Jurisdictions (Art. 124–147)",
          "headingGu": "૨૨.૧ ન્યાયાધીશો, કોલેજિયમ, પદમુક્તિ અને ક્ષેત્રાધિકારો (અનુ. ૧૨૪–૧૪૭)",
          "simpleExplanationEn": "Unlike the US (separate federal & state courts), India has a single integrated judiciary headed by the Supreme Court (inaugurated Jan 28, 1950). Judges are appointed by the President through the Collegium system (CJI + 4 senior-most SC judges) and can only be removed by a tough Parliamentary process (Special Majority in both Houses) to protect judicial independence.",
          "simpleExplanationGu": "અમેરિકાની જેમ અલગ સંઘીય અને રાજ્ય અદાલતો નથી; ભારતમાં એકીકૃત ન્યાયતંત્ર છે જેની ટોચ પર સુપ્રીમ કોર્ટ છે (સ્થાપના: ૨૮ જાન્યુઆરી ૧૯૫૦). ન્યાયાધીશોની નિમણૂક રાષ્ટ્રપતિ કોલેજિયમ સિસ્ટમ (CJI + ૪ વરિષ્ઠ જજ) ની ભલામણથી કરે છે, અને ન્યાયિક સ્વતંત્રતા જાળવવા તેમને માત્ર સંસદના બંને ગૃહોની વિશેષ બહુમતીવાળી કડક પ્રક્રિયાથી જ દૂર કરી શકાય છે.",
          "importantPointsEn": [
            "Strength & Tenure: Sanctioned strength is 38 judges (1 CJI + 37 puisne judges) following the Supreme Court (Number of Judges) Amendment Act, 2026 (doj.gov.in; increased from 34). Retirement age: 65 years (NO minimum age).",
            "Collegium System: Evolved through First (1981), Second (1993), and Third Judges Case (1998) — CJI + 4 senior-most SC judges. 99th Amendment (NJAC) struck down in 2015 (Fourth Judges Case).",
            "Removal (Art. 124(4)): Grounds — \"Proved misbehaviour or incapacity\"; Special Majority in both Houses in the same session (Judges (Inquiry) Act, 1968).",
            "Key Jurisdictions: Original (Art. 131 — Centre vs States / State vs State; expressly excludes disputes arising out of pre-Constitution treaties/covenants/sanads that continue in operation, and specified inter-State river water disputes where Parliament by law under Art. 262 excludes judicial jurisdiction); Writ (Art. 32); Appellate (132–134); Special Leave Petition — SLP (Art. 136); Review (Art. 137); Advisory (Art. 143 — advice NOT binding on President); Court of Record (Art. 129).",
            "Complete Justice (Art. 142): The Supreme Court may pass any decree or order necessary to do complete justice in any matter pending before it."
          ],
          "importantPointsGu": [
            "સંખ્યા અને વયમર્યાદા: મંજૂર સંખ્યા ૩૮ ન્યાયાધીશો (૧ CJI + ૩૭ જજ — doj.gov.in ૨૦૨૬ સુધારા મુજબ; અગાઉ ૩૪); નિવૃત્તિ વય: ૬૫ વર્ષ.",
            "કોલેજિયમ સિસ્ટમ: CJI + ૪ વરિષ્ઠ જજ. ૯૯મો સુધારો (NJAC) ૨૦૧૫ માં રદ થયો.",
            "પદમુક્તિ (અનુ. ૧૨૪(૪)): સાબિત થયેલ ગેરવર્તણૂક કે અક્ષમતાના આધારે બંને ગૃહોની વિશેષ બહુમતીથી.",
            "ક્ષેત્રાધિકારો: મૂળ (અનુ. ૧૩૧ — કેન્દ્ર vs રાજ્ય / રાજ્ય vs રાજ્ય; પૂર્વ-બંધારણીય સંધિઓ અને અનુ. ૨૬૨ હેઠળ સંસદીય કાયદા દ્વારા બાકાત કરાયેલ આંતરરાજ્ય જળ વિવાદો મુક્ત છે), રિટ (અનુ. ૩૨), અપીલીય (અનુ. ૧૩૨–૧૩૪), SLP (અનુ. ૧૩૬), પુનર્વિચાર (અનુ. ૧૩૭), સલાહકારી (અનુ. ૧૪૩ — સલાહ બંધનકર્તા નથી), કોર્ટ ઓફ રેકોર્ડ (અનુ. ૧૨૯).",
            "સંપૂર્ણ ન્યાય (અનુ. ૧૪૨) દ્વારા કોઈપણ અસાધારણ કેસમાં સુપ્રીમ કોર્ટ હુકમ કરી શકે છે."
          ],
          "realLifeExampleEn": "When the Supreme Court decided the Ayodhya case (2019) or ordered compensation/relief in unique cases, it used Article 142 (\"complete justice\") alongside its appellate powers.",
          "realLifeExampleGu": "સુપ્રીમ કોર્ટ અસાધારણ કેસોમાં \"સંપૂર્ણ ન્યાય\" (Complete Justice) કરવા માટે અનુચ્છેદ ૧૪૨ ની વિશેષ સત્તાનો ઉપયોગ કરે છે.",
          "keyTerms": [
            "38 Judges (1+37)",
            "Collegium & NJAC (2015)",
            "Art. 131 Original",
            "Art. 143 Advisory"
          ]
        }
      ],
      "summaryPointsEn": [
        "SC: 38 sanctioned judges (1 CJI + 37 judges, updated per 2026 amendment; previously 34), retire at 65; Collegium (CJI + 4); Art. 131 (Federal disputes), Art. 143 (Advisory)."
      ],
      "diagramTitleEn": "India’s Single Integrated Judiciary Hierarchy",
      "diagramTitleGu": "ભારતનું એકીકૃત ન્યાયતંત્ર માળખું",
      "diagramNodes": [
        {
          "id": "jud-1",
          "labelEn": "1. Subordinate Courts",
          "labelGu": "૧. તાબાની / જિલ્લા અદાલતો",
          "detailEn": "District & Sessions Judge (highest civil/criminal court in district) plus Civil Judges & Judicial Magistrates (Art. 233–237).",
          "detailGu": "જિલ્લા અને સેશન્સ ન્યાયાધીશ (જિલ્લાની સર્વોચ્ચ અદાલત) તથા સિવિલ/મેજિસ્ટ્રેટ કોર્ટ."
        },
        {
          "id": "jud-2",
          "labelEn": "2. High Courts (25 in India)",
          "labelGu": "૨. વડી અદાલતો (૨૫ હાઈકોર્ટ)",
          "detailEn": "Head of state judiciary; issues Writs for FRs & legal rights (Art. 226) and supervises all lower courts/tribunals (Art. 227).",
          "detailGu": "રાજ્યની સર્વોચ્ચ અદાલત; અનુ. ૨૨૬ હેઠળ રિટ અને અનુ. ૨૨૭ હેઠળ દેખરેખ."
        },
        {
          "id": "jud-3",
          "labelEn": "3. Supreme Court (Apex)",
          "labelGu": "૩. સર્વોચ્ચ અદાલત (સુપ્રીમ કોર્ટ)",
          "detailEn": "Final court of appeal (Art. 132–136), federal arbiter (Art. 131), guarantor of FRs (Art. 32), and guardian of Basic Structure.",
          "detailGu": "દેશની અંતિમ અપીલ અદાલત (અનુ. ૧૩૨–૧૩૬), સંઘીય વિવાદો (૧૩૧) અને મૂળભૂત અધિકારોની રક્ષક (૩૨)."
        },
        {
          "id": "jud-4",
          "labelEn": "4. Binding Precedent (Art. 141)",
          "labelGu": "૪. બંધનકર્તા ચુકાદો (અનુ. ૧૪૧)",
          "detailEn": "Law declared by the Supreme Court is binding on all courts within the territory of India (Art. 141).",
          "detailGu": "સુપ્રીમ કોર્ટે જાહેર કરેલો કાયદો ભારતની તમામ અદાલતો માટે બંધનકર્તા છે."
        }
      ],
      "summaryPointsGu": [
        "SC: ૩૮ મંજૂર જજ (૧ CJI + ૩૭ જજ — ૨૦૨૬ ના સુધારા મુજબ; અગાઉ ૩૪), ૬૫ વર્ષ નિવૃત્તિ; અનુ. ૧૩૧ (મૂળ), અનુ. ૧૪૩ (સલાહકારી), અનુ. ૧૪૨ (સંપૂર્ણ ન્યાય)."
      ]
    },
    {
      "id": "polity-ch-23",
      "chapterNumber": 23,
      "partNumber": 3,
      "partTitleEn": "Part III: Central Government",
      "partTitleGu": "ભાગ ૩: કેન્દ્ર સરકાર",
      "titleEn": "23. Judicial Review, Judicial Activism & PIL",
      "titleGu": "૨૩. ન્યાયિક સમીક્ષા, ન્યાયિક સક્રિયતા અને PIL",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Mains & Prelims: Judicial Review (constitutional basis and remedies under Arts. 13, 32 and 226), Judicial Activism vs Overreach, and PIL pioneers (Justice P.N. Bhagwati & V.R. Krishna Iyer).",
      "examFocusGu": "મેઈન્સ અને પ્રિલિમ્સ: ન્યાયિક સમીક્ષા (અમેરિકાથી પ્રેરિત), ન્યાયિક સક્રિયતા vs અતિરેક, અને PIL ના પ્રણેતા (જસ્ટિસ પી.એન. ભગવતી અને વી.આર. કૃષ્ણ અય્યર).",
      "sections": [
        {
          "id": "polity-ch-23-s1",
          "headingEn": "23.1 Judicial Review vs. Judicial Activism & Public Interest Litigation (PIL)",
          "headingGu": "૨૩.૧ ન્યાયિક સમીક્ષા vs ન્યાયિક સક્રિયતા અને જાહેર હિતની અરજી (PIL)",
          "simpleExplanationEn": "Judicial Review is the court’s constitutional power to strike down unconstitutional laws or executive actions. Judicial Activism is when judges proactively protect citizens’ rights and push governments to act. PIL (Public Interest Litigation), pioneered in India in the late 1970s–1980s by Justice P.N. Bhagwati and Justice V.R. Krishna Iyer, relaxed the strict \"locus standi\" rule so any public-spirited citizen can approach the court on behalf of the poor or disadvantaged.",
          "simpleExplanationGu": "ન્યાયિક સમીક્ષા એટલે બંધારણ વિરોધી કાયદા કે કારોબારી કાર્યવાહીને રદ કરવાની કોર્ટની સત્તા. ન્યાયિક સક્રિયતા એટલે ન્યાયાધીશો નાગરિકોના અધિકારોનું સક્રિય રીતે રક્ષણ કરે અને સરકારને કાર્ય કરવા પ્રેરે. ૧૯૭૦ના દાયકાના અંતથી ૧૯૮૦ના દાયકામાં જસ્ટિસ પી.એન. ભગવતી અને જસ્ટિસ વી.આર. કૃષ્ણ અય્યરે ભારતમાં PIL (જાહેર હિતની અરજી) વિકસાવી, જેણે \"લોકસ સ્ટેન્ડી\" ના કડક નિયમમાં છૂટછાટ આપી—જેથી કોઈપણ જાહેર-હિતચિંતક નાગરિક ગરીબો કે વંચિતો વતી કોર્ટનો દરવાજો ખખડાવી શકે.",
          "importantPointsEn": [
            "Judicial Review: Declared part of Basic Structure (Minerva Mills 1980); anchored in Art. 13, 32, 131–136, 226.",
            "PIL (Origin in USA, 1960s): Introduced in India by Justice V.R. Krishna Iyer & Justice P.N. Bhagwati; relaxes traditional \"Locus Standi\" rule.",
            "Judicial Overreach: When courts step into policy-making or executive/legislative domains beyond constitutional balance."
          ],
          "importantPointsGu": [
            "ન્યાયિક સમીક્ષા: મિનર્વા મિલ્સ (૧૯૮૦) મુજબ મૂળભૂત માળખું; અનુ. ૧૩, ૩૨, ૨૨૬ માં આધાર.",
            "PIL: ભારતમાં જસ્ટિસ વી.આર. કૃષ્ણ અય્યર અને જસ્ટિસ પી.એન. ભગવતી દ્વારા શરૂ; \"લોકસ સ્ટેન્ડી\" ના નિયમમાં છૂટછાટ.",
            "ન્યાયિક અતિરેક (Judicial Overreach): જ્યારે અદાલતો બંધારણીય સંતુલનથી આગળ વધીને નીતિ-ઘડતર અથવા કારોબારી/વિધાનમંડળના ક્ષેત્રમાં પ્રવેશ કરે."
          ],
          "realLifeExampleEn": "The Vishakha Guidelines (1997) against workplace sexual harassment and the Right to Clean Air/Water orders came out of PILs—even before Parliament passed dedicated laws.",
          "realLifeExampleGu": "કાર્યસ્થળે મહિલા સુરક્ષા માટેની \"વિશાખા માર્ગદર્શિકા\" (૧૯૯૭) અને શુદ્ધ હવા-પાણીના ચુકાદાઓ PIL દ્વારા જ આવ્યા હતા.",
          "keyTerms": [
            "Judicial Review (Art. 13)",
            "PIL (P.N. Bhagwati)",
            "Locus Standi"
          ]
        }
      ],
      "summaryPointsEn": [
        "Judicial Review = Basic Structure. PIL (Bhagwati & Krishna Iyer) relaxed Locus Standi for public welfare."
      ],
      "summaryPointsGu": [
        "ન્યાયિક સમીક્ષા = મૂળભૂત માળખું. PIL (પી.એન. ભગવતી) દ્વારા જાહેર હિતમાં સરળ ન્યાય."
      ]
    },
    {
      "id": "polity-ch-24",
      "chapterNumber": 24,
      "partNumber": 4,
      "partTitleEn": "Part IV: State Government",
      "partTitleGu": "ભાગ ૪: રાજ્ય સરકાર",
      "titleEn": "24. Governor",
      "titleGu": "૨૪. રાજ્યપાલ (Governor)",
      "readingTimeMinutes": 11,
      "status": "published",
      "examFocusEn": "High-yield Prelims & Mains: Articles 153–161, 7th Amendment (1956 — one Governor for 2+ states), Art. 200–201 (Reservation of Bills for President), Art. 213 (Ordinance), and Art. 161 vs Art. 72.",
      "examFocusGu": "પ્રિલિમ્સ અને મેઈન્સ: અનુ. ૧૫૩–૧૬૧, ૭મો સુધારો (બે કે વધુ રાજ્યો માટે એક રાજ્યપાલ), અનુ. ૨૦૦–૨૦૧ (રાષ્ટ્રપતિ માટે બિલ અનામત), અનુ. ૨૧૩ (વટહુકમ).",
      "sections": [
        {
          "id": "polity-ch-24-s1",
          "headingEn": "24.1 Dual Role, Appointment, Discretionary Powers & Articles 153–213",
          "headingGu": "૨૪.૧ બેવડી ભૂમિકા, નિમણૂક, સ્વવિવેક સત્તાઓ અને અનુચ્છેદ ૧૫૩–૨૧૩",
          "simpleExplanationEn": "The Governor (Part VI, Articles 153–167) plays a dual role: they are the constitutional head of the State AND the representative of the Union Government. Unlike the President (who is elected), the Governor is appointed by the President (Canadian model) and holds office \"during the pleasure of the President\".",
          "simpleExplanationGu": "રાજ્યપાલ (ભાગ ૬, અનુ. ૧૫૩–૧૬૭) બેવડી ભૂમિકા ભજવે છે: રાજ્યના બંધારણીય વડા અને કેન્દ્ર સરકારના પ્રતિનિધિ. રાષ્ટ્રપતિથી વિપરીત, રાજ્યપાલની નિમણૂક રાષ્ટ્રપતિ દ્વારા થાય છે (કેનેડા મોડેલ).",
          "importantPointsEn": [
            "7th Constitutional Amendment (1956): One person can be appointed Governor for two or more states.",
            "Qualifications (Art. 157): Indian citizen, 35+ years (plus 2 conventions: outsider to the state & consult CM).",
            "Discretionary Powers (Art. 163): The Constitution recognizes limited areas of Governor discretion under Article 163; it is not a general personal discretion. On Article 200, the Supreme Court’s Presidential Reference opinion of 20 November 2025 clarified that the Governor may (1) assent to a Bill, (2) reserve it for the President, or (3) withhold assent and return a non-Money Bill with comments for reconsideration. There is no deemed assent and no judicially fixed timeline; prolonged, unexplained inaction may invite limited judicial intervention by mandamus, but the merits of the Governor’s choice are not reviewed. The same holds for the President’s decision on a reserved Bill under Article 201: no judicially fixed timeline and no deemed assent. Other areas include: (1) Constitutional Discretion — reserving state bills for President (Art. 200–201), reporting failure of constitutional machinery (Art. 356), exercising functions as administrator of adjoining UT, and only those specific special responsibilities assigned by particular clauses (for example, Art. 371(2), 371A and 371H); (2) Situational Discretion — appointing CM in a hung assembly or upon sudden death of incumbent, dismissing a council of ministers that fails a floor test, or dissolving the assembly. Crucially, judicial reviews (S.R. Bommai 1994, Rameshwar Prasad 2006, Nabam Rebia 2016) established that the Governor cannot act arbitrarily, must summon the House on Cabinet advice, and must test legislative majority only on the floor of the House.",
            "Ordinance Power (Art. 213) & Pardoning Power (Art. 161): Cannot pardon death sentence or court-martial (unlike President under Art. 72)."
          ],
          "importantPointsGu": [
            "૭મો સુધારો (૧૯૫૬): એક જ વ્યક્તિને બે કે વધુ રાજ્યોના રાજ્યપાલ બનાવી શકાય.",
            "લાયકાત (અનુ. ૧૫૭): ભારતીય નાગરિક, ૩૫+ વર્ષ. રાષ્ટ્રપતિની મરજી હોય ત્યાં સુધી પદ પર.",
            "સ્વવિવેક સત્તાઓ (અનુ. ૧૬૩): રાજ્યપાલને સામાન્ય અને અમર્યાદિત વ્યક્તિગત સ્વવિવેક નથી; બંધારણ અથવા માન્ય ન્યાયિક અર્થઘટનથી માન્ય થયેલા મર્યાદિત ક્ષેત્રોમાં જ સ્વવિવેક વાપરી શકે છે. અનુ. ૨૦૦ અંગે સુપ્રીમ કોર્ટના ૨૦ નવેમ્બર ૨૦૨૫ના રાષ્ટ્રપતિ સંદર્ભના અભિપ્રાય (2025 INSC 1333) મુજબ રાજ્યપાલ પાસે ત્રણ વિકલ્પ છે: (૧) સંમતિ આપવી, (૨) બિલ રાષ્ટ્રપતિના વિચારાર્થે અનામત રાખવું, અથવા (૩) નાણાં બિલ સિવાયના બિલને સંમતિ રોકીને ટિપ્પણીઓ સાથે વિધાનમંડળને પુનર્વિચાર માટે પરત મોકલવું. પ્રથમ પરંતુક ચોથો વિકલ્પ ઊભો કરતો નથી. અનુ. ૨૦૦ હેઠળ ન્યાયિક રીતે નક્કી કરેલી સમયમર્યાદા કે 'માની લીધેલી સંમતિ' (deemed assent) નથી; પરંતુ લાંબી, અસ્પષ્ટ અને અનિશ્ચિત નિષ્ક્રિયતા હોય તો અદાલત મર્યાદિત આદેશ (mandamus) આપી શકે છે, નિર્ણયના ગુણદોષની સમીક્ષા નહીં. રાષ્ટ્રપતિના અનુ. ૨૦૧ હેઠળના નિર્ણય માટે પણ ન્યાયિક સમયમર્યાદા કે deemed assent નથી. અન્ય ક્ષેત્રોમાં અનુ. ૩૫૬ અંગે અહેવાલ, UT પ્રશાસક તરીકેની કામગીરી અને અનુ. ૩૭૧(૨), ૩૭૧A, ૩૭૧H જેવી ચોક્કસ વિશેષ જવાબદારીઓનો સમાવેશ થાય છે. ત્રિશંકુ વિધાનસભામાં મુખ્યમંત્રીની નિમણૂક પરિસ્થિતિગત નિર્ણય છે. એસ.આર. બોમ્માઈ (૧૯૯૪), રામેશ્વર પ્રસાદ (૨૦૦૬) અને નાબામ રેબિયા (૨૦૧૬) મુજબ મનસ્વી કાર્યવાહી માન્ય નથી અને બહુમતીની ચકાસણી સામાન્ય રીતે ગૃહના ફ્લોર પર થવી જોઈએ.",
            "વટહુકમ (અનુ. ૨૧૩) અને માફી (અનુ. ૧૬૧): રાજ્યપાલ મૃત્યુદંડ કે કોર્ટ માર્શલ માફ કરી શકતા નથી."
          ],
          "realLifeExampleEn": "Under Article 371(2), the President may provide for separate development boards for Saurashtra, Kutch and the rest of Gujarat. The Governor has special responsibility to ensure equitable allocation of development funds, adequate facilities for technical education and vocational training, and adequate opportunities for employment in State services in these regions.",
          "realLifeExampleGu": "અનુચ્છેદ ૩૭૧(૨) હેઠળ સૌરાષ્ટ્ર, કચ્છ અને બાકીના ગુજરાત માટે અલગ વિકાસ બોર્ડની જોગવાઈ થઈ શકે છે. રાજ્યપાલની વિશેષ જવાબદારીમાં વિકાસ ભંડોળની સમાન ફાળવણી, ટેકનિકલ શિક્ષણ અને વ્યાવસાયિક તાલીમની પૂરતી સુવિધાઓ, તથા રાજ્ય સેવાઓમાં રોજગારની પૂરતી તકો સુનિશ્ચિત કરવી સામેલ છે.",
          "keyTerms": [
            "7th Amend (1956)",
            "Art. 200–201 Reservation",
            "Art. 213 Ordinance",
            "Art. 371(2) Gujarat"
          ]
        }
      ],
      "summaryPointsEn": [
        "Governor appointed by President (Canadian model); 7th Amend allows 1 Governor for 2+ states.",
        "Art. 161: Governor cannot pardon a death sentence or court-martial sentence (contrast Art. 72).",
        "Art. 200 (SC Presidential Reference, 20 Nov 2025): three options; return with comments is available only for a non-Money Bill; no deemed assent or judicially fixed timeline; prolonged unexplained inaction may attract limited mandamus."
      ],
      "summaryPointsGu": [
        "રાજ્યપાલની નિમણૂક રાષ્ટ્રપતિ દ્વારા (કેનેડાનું મોડેલ); ૭મા સુધારા મુજબ બે કે વધુ રાજ્યો માટે એક જ રાજ્યપાલ.",
        "અનુ. ૧૬૧ હેઠળ રાજ્યપાલ મૃત્યુદંડ કે કોર્ટ માર્શલની સજા માફ કરી શકતા નથી (અનુ. ૭૨ થી વિપરીત).",
        "અનુ. ૨૦૦ અંગે સુપ્રીમ કોર્ટ (૨૦ નવેમ્બર ૨૦૨૫): ત્રણ વિકલ્પ; નાણાં બિલ પરત મોકલી શકાતું નથી; deemed assent કે ન્યાયિક સમયમર્યાદા નથી; લાંબી અસ્પષ્ટ નિષ્ક્રિયતા સામે મર્યાદિત mandamus શક્ય."
      ]
    },
    {
      "id": "polity-ch-25",
      "chapterNumber": 25,
      "partNumber": 4,
      "partTitleEn": "Part IV: State Government",
      "partTitleGu": "ભાગ ૪: રાજ્ય સરકાર",
      "titleEn": "25. Chief Minister & State Council of Ministers",
      "titleGu": "૨૫. મુખ્યમંત્રી અને રાજ્ય મંત્રી પરિષદ",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Key Articles: Art. 163 (Aid & advice + discretion), Art. 164 (91st Amendment 15% cap, minimum 12 ministers in small states), Art. 167 (CM duties to Governor).",
      "examFocusGu": "મુખ્ય અનુચ્છેદો: અનુ. ૧૬૩, અનુ. ૧૬૪ (૯૧મો સુધારો ૧૫% મર્યાદા અને ઓછામાં ઓછા ૧૨ મંત્રી), અનુ. ૧૬૭.",
      "sections": [
        {
          "id": "polity-ch-25-s1",
          "headingEn": "25.1 Articles 163, 164, 167 & 91st Amendment Cap",
          "headingGu": "૨૫.૧ અનુચ્છેદ ૧૬૩, ૧૬૪, ૧૬૭ અને ૯૧મો સુધારો",
          "simpleExplanationEn": "Just as the Prime Minister leads the Union Government, the Chief Minister leads the State Government. Under Article 164, the CM and Council of Ministers are collectively responsible to the State Legislative Assembly (Vidhan Sabha).",
          "simpleExplanationGu": "જે રીતે કેન્દ્રમાં વડાપ્રધાન, તે રીતે રાજ્યમાં મુખ્યમંત્રી સરકારના વાસ્તવિક વડા હોય છે. અનુ. ૧૬૪ મુજબ રાજ્ય મંત્રી પરિષદ વિધાનસભા પ્રત્યે સામૂહિક રીતે જવાબદાર રહે છે.",
          "importantPointsEn": [
            "Article 163: Council of Ministers headed by CM aids & advises Governor, except where Governor acts in discretion.",
            "Article 164: 91st Amendment (2003) — total State Ministers (incl. CM) max 15% of Legislative Assembly strength, and NOT less than 12 (exception: Delhi 10% under Art. 239AA). A Minister who is not a member of the State Legislature for 6 consecutive months ceases to be a Minister (Art. 164(4) — must become a member of either the Legislative Assembly/MLA or Legislative Council/MLC, by election or nomination).",
            "Article 167: CM’s duty to communicate Cabinet decisions & legislative proposals to Governor."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૧૬૩: મંત્રી પરિષદની સલાહ; રાજ્યપાલના સ્વવિવેક સિવાય બંધનકર્તા.",
            "અનુચ્છેદ ૧૬૪: ૯૧મો સુધારો (૨૦૦૩) — વિધાનસભાના મહત્તમ ૧૫% અને ઓછામાં ઓછા ૧૨ મંત્રીઓ (દિલ્હી ૧૦%). રાજ્ય વિધાનમંડળના સભ્ય ન હોય તો ૬ મહિનામાં કોઈપણ ગૃહ (વિધાનસભા કે વિધાન પરિષદ - ચૂંટણી કે નામાંકન દ્વારા) ના સભ્ય બનવું ફરજિયાત (અનુ. ૧૬૪(૪)).",
            "અનુચ્છેદ ૧૬૭: રાજ્યપાલને વહીવટ અને કાયદાના નિર્ણયો જણાવવાની મુખ્યમંત્રીની ફરજ."
          ],
          "realLifeExampleEn": "In Gujarat’s 182-member Legislative Assembly, the maximum size of the State Council of Ministers (15% of 182) is 27 ministers, including the Chief Minister.",
          "realLifeExampleGu": "ગુજરાતની ૧૮૨ બેઠકોની વિધાનસભામાં ૧૫% મર્યાદા મુજબ મુખ્યમંત્રી સહિત મહત્તમ ૨૭ મંત્રીઓ જ બની શકે.",
          "keyTerms": [
            "Art. 163–164",
            "91st Amendment (15% / Min 12)",
            "Art. 167 CM Duties"
          ]
        }
      ],
      "summaryPointsEn": [
        "State Ministers capped at 15% of Assembly strength (minimum 12) under 91st Amendment (2003)."
      ],
      "summaryPointsGu": [
        "૯૧મો સુધારો (૨૦૦૩): વિધાનસભાના મહત્તમ ૧૫% અને ઓછામાં ઓછા ૧૨ મંત્રીઓ."
      ]
    },
    {
      "id": "polity-ch-26",
      "chapterNumber": 26,
      "partNumber": 4,
      "partTitleEn": "Part IV: State Government",
      "partTitleGu": "ભાગ ૪: રાજ્ય સરકાર",
      "titleEn": "26. State Legislature",
      "titleGu": "૨૬. રાજ્ય વિધાનમંડળ",
      "readingTimeMinutes": 11,
      "status": "published",
      "examFocusEn": "Prelims favourite: Unicameral vs Bicameral states (6 states: UP, Bihar, Maharashtra, Karnataka, Andhra Pradesh, Telangana), Art. 169 (creation/abolition of Vidhan Parishad), and NO joint sitting in states.",
      "examFocusGu": "પ્રિલિમ્સ માટે: ૬ રાજ્યોમાં દ્વિગૃહી વિધાનમંડળ (UP, બિહાર, મહારાષ્ટ્ર, કર્ણાટક, આંધ્ર, તેલંગાણા), અનુ. ૧૬૯ (વિધાન પરિષદ), અને રાજ્યોમાં સંયુક્ત બેઠકની જોગવાઈ નથી.",
      "sections": [
        {
          "id": "polity-ch-26-s1",
          "headingEn": "26.1 Vidhan Sabha, Vidhan Parishad (Art. 169) & Legislative Procedure",
          "headingGu": "૨૬.૧ વિધાનસભા, વિધાન પરિષદ (અનુ. ૧૬૯) અને કાયદા પ્રક્રિયા",
          "simpleExplanationEn": "Most Indian states (including Gujarat) have a single House—the Legislative Assembly (Vidhan Sabha). Only 6 states currently have a second House, the Legislative Council (Vidhan Parishad). Under Article 169, Parliament can create or abolish a state’s Legislative Council by simple majority if the State Assembly passes a special majority resolution. Unlike Parliament, there is NO joint sitting in a State Legislature.",
          "simpleExplanationGu": "ગુજરાત સહિત મોટાભાગના રાજ્યોમાં એકગૃહી વિધાનસભા છે. માત્ર ૬ રાજ્યોમાં વિધાન પરિષદ (ઉપલું ગૃહ) છે. અનુ. ૧૬૯ હેઠળ રાજ્ય વિધાનસભાની વિશેષ બહુમતીના ઠરાવ પરથી સંસદ સાદી બહુમતીથી વિધાન પરિષદ બનાવી કે રદ કરી શકે. રાજ્યોમાં સંયુક્ત બેઠક (Joint Sitting) ની જોગવાઈ નથી.",
          "importantPointsEn": [
            "6 Bicameral States: Uttar Pradesh, Bihar, Maharashtra, Karnataka, Andhra Pradesh, Telangana.",
            "Strength: Vidhan Sabha min 60, max 500 (exceptions: Goa/Mizoram 40, Sikkim 32). Vidhan Parishad min 40, max 1/3rd of Assembly.",
            "Vidhan Parishad Election (Art. 171): 1/3rd by local bodies, 1/3rd by MLAs, 1/12th by graduates (3 yrs), 1/12th by teachers (3 yrs), 1/6th nominated by Governor.",
            "Powers vs Assembly: Vidhan Parishad can delay an Ordinary Bill for max 4 months (3 months first time + 1 month second time) and Money Bill for 14 days. NO Joint Sitting."
          ],
          "importantPointsGu": [
            "૬ દ્વિગૃહી રાજ્યો: ઉત્તરપ્રદેશ, બિહાર, મહારાષ્ટ્ર, કર્ણાટક, આંધ્રપ્રદેશ, તેલંગાણા (ગુજરાત એકગૃહી છે — ૧૮૨ બેઠકો).",
            "સભ્યસંખ્યા: વિધાનસભા ન્યૂનતમ ૬૦, મહત્તમ ૫૦૦. વિધાન પરિષદ ન્યૂનતમ ૪૦, મહત્તમ વિધાનસભાના ૧/૩.",
            "વિધાન પરિષદની રચના (અનુ. ૧૭૧): ૧/૩ સ્થાનિક સ્વરાજ્ય, ૧/૩ MLAs, ૧/૧૨ સ્નાતકો, ૧/૧૨ શિક્ષકો, ૧/૬ રાજ્યપાલ દ્વારા નિયુક્ત.",
            "સત્તા: વિધાન પરિષદ સામાન્ય બિલને મહત્તમ ૪ મહિના (૩+૧) અને નાણાં બિલને ૧૪ દિવસ રોકી શકે. સંયુક્ત બેઠકની જોગવાઈ નથી."
          ],
          "realLifeExampleEn": "Gujarat has a unicameral legislature (182-seat Gujarat Legislative Assembly in Gandhinagar) and does not have a Vidhan Parishad.",
          "realLifeExampleGu": "ગુજરાતમાં ગાંધીનગર ખાતે ૧૮૨ બેઠકોની એકગૃહી વિધાનસભા છે (વિધાન પરિષદ નથી).",
          "keyTerms": [
            "6 Bicameral States",
            "Art. 169 Simple Majority",
            "Max 4 Months Delay",
            "No Joint Sitting"
          ]
        }
      ],
      "summaryPointsEn": [
        "6 Bicameral States (UP, Bihar, MH, KA, AP, TS); Art. 169 creates/abolishes Council; max 4 months delay; no Joint Sitting."
      ],
      "summaryPointsGu": [
        "૬ દ્વિગૃહી રાજ્યો; અનુ. ૧૬૯ થી વિધાન પરિષદ સર્જન/નાબૂદી; મહત્તમ ૪ મહિના વિલંબ; સંયુક્ત બેઠક નહીં."
      ]
    },
    {
      "id": "polity-ch-27",
      "chapterNumber": 27,
      "partNumber": 4,
      "partTitleEn": "Part IV: State Government",
      "partTitleGu": "ભાગ ૪: રાજ્ય સરકાર",
      "titleEn": "27. High Courts & Subordinate Courts",
      "titleGu": "૨૭. વડી અદાલતો (હાઈકોર્ટ) અને તાબાની અદાલતો",
      "readingTimeMinutes": 10,
      "status": "published",
      "examFocusEn": "Prelims facts: Articles 214–237, 25 High Courts in India, retirement age 62 years, Art. 226 wider writ power than Art. 32, and NALSA / Lok Adalats.",
      "examFocusGu": "પ્રિલિમ્સ માટે: અનુ. ૨૧૪–૨૩૭, ભારતમાં ૨૫ હાઈકોર્ટ, નિવૃત્તિ વય ૬૨ વર્ષ, અનુ. ૨૨૬ ની વિશાળ રિટ સત્તા, અને લોક અદાલત.",
      "sections": [
        {
          "id": "polity-ch-27-s1",
          "headingEn": "27.1 High Court Structure, Writs (Art. 226) & Subordinate Judiciary",
          "headingGu": "૨૭.૧ હાઈકોર્ટનું માળખું, રિટ (અનુ. ૨૨૬) અને તાબાની અદાલતો",
          "simpleExplanationEn": "High Courts (Articles 214–231) sit at the top of a state’s judicial administration. Currently India has 25 High Courts (some shared by multiple states/UTs, plus Delhi & J&K-Ladakh). High Court judges retire at 62 and are appointed by the President after consulting the CJI, State Governor, and HC Chief Justice.",
          "simpleExplanationGu": "રાજ્યના ન્યાયતંત્રની ટોચ પર હાઈકોર્ટ (અનુ. ૨૧૪–૨૩૧) હોય છે. હાલમાં ભારતમાં ૨૫ હાઈકોર્ટ છે. હાઈકોર્ટના ન્યાયાધીશો ૬૨ વર્ષે નિવૃત્ત થાય છે અને તેમની નિમણૂક રાષ્ટ્રપતિ કરે છે.",
          "importantPointsEn": [
            "25 High Courts: 7th Amendment (1956) allowed a common High Court for 2+ states/UTs. Latest: Andhra Pradesh (Amaravati) & Telangana (Hyderabad), 2019.",
            "Tenure & Removal: Retire at 62 years (15th Amendment 1963 raised from 60 to 62); removed by President in same manner as SC judge; salaries charged on Consolidated Fund of State, while PENSION is charged on Consolidated Fund of India.",
            "Art. 226 (Writs) & Art. 227 (Superintendence): Art. 226 covers both Fundamental Rights AND ordinary legal rights (wider than SC Art. 32).",
            "Subordinate Courts (Art. 233–237): District Judges appointed by Governor in consultation with High Court; Lok Adalats given statutory status under Legal Services Authorities Act, 1987 (award is final & binding, no appeal)."
          ],
          "importantPointsGu": [
            "૨૫ હાઈકોર્ટ: ૭મો સુધારો (૧૯૫૬) થી બે કે વધુ રાજ્યો માટે સંયુક્ત હાઈકોર્ટની જોગવાઈ. (ગુજરાત હાઈકોર્ટ — અમદાવાદ, સ્થાપના ૧ મે ૧૯૬૦).",
            "કાર્યકાળ: નિવૃત્તિ વય ૬૨ વર્ષ; પગાર રાજ્યની સંચિત નિધિમાંથી, જ્યારે પેન્શન ભારતની સંચિત નિધિમાંથી અપાય છે.",
            "અનુ. ૨૨૬ (રિટ) અને ૨૨૭ (દેખરેખ): અનુ. ૨૨૬ મૂળભૂત અધિકારો ઉપરાંત સામાન્ય કાનૂની અધિકારો માટે પણ રિટ બહાર પાડી શકે.",
            "તાબાની અદાલતો (અનુ. ૨૩૩–૨૩૭): જિલ્લા ન્યાયાધીશોની નિમણૂક રાજ્યપાલ હાઈકોર્ટની સલાહથી કરે છે. લોક અદાલત (૧૯૮૭ નો કાયદો) નો નિર્ણય અંતિમ હોય છે, અપીલ થઈ શકતી નથી."
          ],
          "realLifeExampleEn": "The High Court of Gujarat was established on May 1, 1960 (at Ahmedabad) upon the bifurcation of Bombay State.",
          "realLifeExampleGu": "૧ મે ૧૯૬૦ ના રોજ બોમ્બે રાજ્યમાંથી ગુજરાત અલગ પડતાં અમદાવાદ ખાતે ગુજરાત હાઈકોર્ટની સ્થાપના થઈ હતી.",
          "keyTerms": [
            "25 High Courts",
            "62 Years Retirement",
            "Art. 226 Writs",
            "Lok Adalat (1987 Act)"
          ]
        }
      ],
      "summaryPointsEn": [
        "25 HCs; retire at 62; salary from State Fund, pension from Consolidated Fund of India; Art. 226 wider than Art. 32."
      ],
      "summaryPointsGu": [
        "૨૫ હાઈકોર્ટ; ૬૨ વર્ષ નિવૃત્તિ; પગાર રાજ્ય નિધિમાંથી અને પેન્શન કેન્દ્ર નિધિમાંથી; અનુ. ૨૨૬ વધુ વિશાળ."
      ]
    },
    {
      "id": "polity-ch-28",
      "chapterNumber": 28,
      "partNumber": 5,
      "partTitleEn": "Part V: Local Government & Special Areas",
      "partTitleGu": "ભાગ ૫: સ્થાનિક સ્વરાજ્ય અને વિશેષ વિસ્તારો",
      "titleEn": "28. Panchayati Raj (73rd Amendment)",
      "titleGu": "૨૮. પંચાયતી રાજ (૭૩મો બંધારણીય સુધારો)",
      "readingTimeMinutes": 13,
      "status": "published",
      "examFocusEn": "GPSC & UPSC favourite: Balwant Rai Mehta (1957, 3-tier), Ashok Mehta (1977, 2-tier), L.M. Singhvi (1986), 73rd Amendment (1992, Part IX, Art. 243–243O, 11th Schedule 29 items), Compulsory vs Voluntary provisions, and PESA Act (1996).",
      "examFocusGu": "GPSC અને UPSC નો પ્રિય વિષય: બળવંતરાય મહેતા (૧૯૫૭, ૩-સ્તરીય), અશોક મહેતા (૧૯૭૭, ૨-સ્તરીય), ૭૩મો સુધારો (૧૯૯૨, ભાગ ૯, ૧૧મી અનુસૂચિ ૨૯ વિષયો), ફરજિયાત vs સ્વૈચ્છિક જોગવાઈઓ અને PESA ૧૯૯૬.",
      "sections": [
        {
          "id": "polity-ch-28-s1",
          "headingEn": "28.1 Evolution Committees, 73rd Amendment (1992) & PESA Act (1996)",
          "headingGu": "૨૮.૧ સમિતિઓનો વિકાસ, ૭૩મો સુધારો (૧૯૯૨) અને PESA અધિનિયમ (૧૯૯૬)",
          "simpleExplanationEn": "Democracy works best when villagers decide their own local roads, schools, and water works. Balwant Rai Mehta Committee (1957) first proposed 3-tier Panchayati Raj (launched in Nagaur, Rajasthan on Oct 2, 1959). In 1992, the 73rd Constitutional Amendment gave Panchayats constitutional status (Part IX, 11th Schedule with 29 subjects), making 5-year elections and minimum 1/3rd women reservation mandatory.",
          "simpleExplanationGu": "લોકશાહી ત્યારે જ મજબૂત બને જ્યારે ગામના નિર્ણયો ગામના લોકો લે. ૧૯૫૭ માં બળવંતરાય મહેતા સમિતિએ ૩-સ્તરીય પંચાયતી રાજ સૂચવ્યું (૨ ઓક્ટો. ૧૯૫૯, નાગૌર, રાજસ્થાનમાં પ્રારંભ). ૧૯૯૨ ના ૭૩મા સુધારાથી પંચાયતોને બંધારણીય દરજ્જો (ભાગ ૯, ૧૧મી અનુસૂચિ — ૨૯ વિષયો) મળ્યો.",
          "importantPointsEn": [
            "Key Committees: Balwant Rai Mehta (1957 — 3-tier); Ashok Mehta (1977 — 2-tier); G.V.K. Rao (1985); L.M. Singhvi (1986 — first recommended constitutional status); Thungon (1988).",
            "73rd Amendment Act (1992, effective April 24, 1993 — Panchayati Raj Day): Added Part IX (Art. 243–243O) & 11th Schedule (29 functional items).",
            "Compulsory Provisions: Gram Sabha; SC/ST seat reservation in proportion to population (Art. 243D); at least 1/3 of seats reserved for women, including SC/ST women (many states incl. Gujarat give 50%); 3-tier system (states <20 lakh population may skip intermediate tier); direct elections to all seats; minimum age 21 years; 5-year term (fresh election must be held within 6 months if dissolved, but NO fresh election is necessary if the remaining term is less than 6 months; the newly elected Panchayat serves ONLY the remainder of the original term); State Election Commission (Art. 243K) & State Finance Commission (Art. 243I).",
            "State Election Commission (Art. 243K & 243ZA): Independent constitutional authority; SEC is appointed by Governor and can ONLY be removed in like manner and on like grounds as a Judge of a High Court; conditions of service cannot be varied to their disadvantage after appointment.",
            "State Finance Commission (Art. 243I & 243Y): Constituted every 5 years by the Governor to review financial health and recommend principles for sharing net tax revenues between State and local bodies, allocation between tiers, grants-in-aid from State Consolidated Fund, and measures to augment resources.",
            "Gujarat Panchayati Raj Framework: Enacted as Gujarat Panchayats Act, 1993 (replacing the 1961 Act) to implement 73rd Amendment mandates across 3 tiers (Gram, Taluka, and District Panchayats); provides 50% reservation for women in all PRIs (Gujarat Act No. 13 of 2014); pioneered 'Samras Gram Yojana' in 2001 (providing special development incentive grants to villages that elect Sarpanch and ward members unanimously without contest).",
            "PESA Act (1996): Extended Part IX to 5th Schedule areas with modifications. Gram Sabha powers include safeguarding traditions, customs, cultural identity and community resources; approving plans/programmes; beneficiary selection; mandatory consultation before land acquisition and resettlement; ownership of minor forest produce; prevention of land alienation and restoration of unlawfully alienated tribal land; management of village markets and money-lending; and control over local plans/resources as provided by law. The exact powers and implementation depend on the Act and State PESA rules. Article 243A leaves the Gram Sabha’s powers to State law, so the Constitution itself does not grant every one of these powers uniformly."
          ],
          "importantPointsGu": [
            "મુખ્ય સમિતિઓ: બળવંતરાય મહેતા (૧૯૫૭ — ૩-સ્તરીય); અશોક મહેતા (૧૯૭૭ — ૨-સ્તરીય); જી.વી.કે. રાવ (૧૯૮૫); એલ.એમ. સિંઘવી (૧૯૮૬ — બંધારણીય દરજ્જાની ભલામણ).",
            "૭૩મો સુધારો (૧૯૯૨, અમલ ૨૪ એપ્રિલ ૧૯૯૩ — પંચાયતી રાજ દિવસ): ભાગ ૯ (અનુ. ૨૪૩–૨૪૩O) અને ૧૧મી અનુસૂચિ (૨૯ વિષયો) ઉમેરાઈ.",
            "ફરજિયાત જોગવાઈઓ: ગ્રામસભા; અનુ. ૨૪૩D હેઠળ SC/ST માટે વસ્તીના પ્રમાણમાં બેઠકોનું અનામત; મહિલાઓ માટે ઓછામાં ઓછી ૧/૩ બેઠકો (SC/ST મહિલાઓ સહિત; ગુજરાત સહિત ઘણા રાજ્યોમાં ૫૦%); ૩-સ્તરીય વ્યવસ્થા (૨૦ લાખથી ઓછી વસ્તીમાં મધ્યમ સ્તર મરજિયાત); લઘુત્તમ ઉંમર ૨૧ વર્ષ; ૫ વર્ષ કાર્યકાળ (વિસર્જન થાય તો ૬ મહિનામાં ચૂંટણી યોજવી જરૂરી છે, પરંતુ જો બાકી સમયગાળો ૬ મહિનાથી ઓછો હોય તો ચૂંટણી જરૂરી નથી; નવી ચૂંટાયેલી પંચાયત માત્ર બાકી સમય માટે જ ચાલુ રહે છે); રાજ્ય ચૂંટણી પંચ (૨૪૩K) અને રાજ્ય નાણા પંચ (૨૪૩I).",
            "રાજ્ય ચૂંટણી પંચ (અનુ. ૨૪૩K અને ૨૪૩ZA): સ્વતંત્ર બંધારણીય સંસ્થા; નિમણૂક રાજ્યપાલ કરે પરંતુ પદ પરથી હાઈકોર્ટના જજની જેમ જ હટાવી શકાય; પંચાયતો અને નગરપાલિકાઓની ચૂંટણી યોજવાની સંપૂર્ણ સત્તા ધરાવે છે.",
            "રાજ્ય નાણા પંચ (અનુ. ૨૪૩I અને ૨૪૩Y): રાજ્યપાલ દ્વારા દર ૫ વર્ષે રચના; રાજ્યની સંચિત નિધિમાંથી કરની વહેંચણી અને સ્થાનિક સંસ્થાઓની આર્થિક સ્થિતિ સુધારવાની ભલામણ કરે છે.",
            "ગુજરાત પંચાયત અધિનિયમ, ૧૯૯૩: ૧૯૬૧ ના કાયદાના સ્થાને ૭૩મા સુધારાના અમલ માટે પસાર કરાયો; ૩-સ્તરીય માળખું (ગ્રામ, તાલુકા, જિલ્લા પંચાયત); મહિલાઓ માટે તમામ સ્તરે ૫૦% અનામત (૨૦૧૪ ના સુધારાથી); 'સમરસ ગ્રામ યોજના' (૨૦૦૧ માં શરૂ — ચૂંટણી વિના સર્વસંમતિથી બિનહરીફ પંચાયત ચૂંટતા ગામોને વિશેષ વિકાસ અનુદાન આપવામાં આવે છે).",
            "PESA અધિનિયમ (૧૯૯૬): જરૂરી ફેરફારો સાથે ભાગ ૯ ને ૫મી અનુસૂચિના વિસ્તારોમાં વિસ્તારે છે. ગ્રામસભાની સત્તાઓમાં પરંપરા, રિવાજ, સાંસ્કૃતિક ઓળખ અને સામુદાયિક સંસાધનોનું રક્ષણ; યોજનાઓને મંજૂરી; લાભાર્થીઓની પસંદગી; જમીન સંપાદન અને પુનર્વસન પહેલાં પરામર્શ; ગૌણ વનપેદાશ પર માલિકી; ગેરકાયદે જમીન હસ્તાંતરણ અટકાવવું અને જમીન પરત અપાવવી; સ્થાનિક બજારો અને ધિરાણ પર નિયંત્રણ વગેરેનો સમાવેશ થાય છે. ચોક્કસ અમલ PESA કાયદા અને રાજ્યના નિયમો પર આધારિત છે. અનુ. ૨૪૩A ગ્રામસભાની સત્તાઓ રાજ્યના કાયદા પર છોડે છે, તેથી બંધારણ પોતે આ બધી સત્તાઓ એકસરખી રીતે આપતું નથી."
          ],
          "realLifeExampleEn": "Gujarat implemented Panchayati Raj on April 1, 1963 (Gujarat Panchayats Act 1961) and today provides 50% reservation for women across Gram, Taluka, and District Panchayats.",
          "realLifeExampleGu": "ગુજરાતમાં ૧ એપ્રિલ ૧૯૬૩ થી પંચાયતી રાજ અમલમાં આવ્યું અને આજે ગુજરાતમાં ગ્રામ, તાલુકા અને જિલ્લા પંચાયતોમાં મહિલાઓને ૫૦% અનામત મળે છે.",
          "keyTerms": [
            "Balwant Rai Mehta (1957)",
            "73rd Amend (11th Sched, 29 items)",
            "21 Years Age",
            "PESA 1996"
          ]
        }
      ],
      "summaryPointsEn": [
        "73rd Amendment (effective April 24, 1993): Part IX, 11th Schedule (29 items), min age 21, min 1/3rd women reservation, SEC & SFC."
      ],
      "diagramTitleEn": "3-Tier Panchayati Raj Architecture (73rd Amendment)",
      "diagramTitleGu": "૩-સ્તરીય પંચાયતી રાજનું માળખું (૭૩મો સુધારો)",
      "diagramNodes": [
        {
          "id": "pr-1",
          "labelEn": "1. Gram Sabha (Foundation)",
          "labelGu": "૧. ગ્રામ સભા (પાયો)",
          "detailEn": "All registered adult voters in the village electoral roll (Art. 243A); approves village plans & social audits.",
          "detailGu": "ગામની મતદાર યાદીમાં નોંધાયેલા તમામ પુખ્ત મતદારો (અનુ. ૨૪૩A); ગામના વિકાસ કાર્યોને મંજૂરી આપે."
        },
        {
          "id": "pr-2",
          "labelEn": "2. Gram Panchayat (Village)",
          "labelGu": "૨. ગ્રામ પંચાયત (ગામ સ્તર)",
          "detailEn": "Directly elected ward members + Sarpanch; handles local sanitation, street lights, drinking water & village roads.",
          "detailGu": "સીધા ચૂંટાયેલા સભ્યો અને સરપંચ; ગામની સ્વચ્છતા, પીવાનું પાણી અને પ્રાથમિક સુવિધાઓ."
        },
        {
          "id": "pr-3",
          "labelEn": "3. Taluka / Block Panchayat",
          "labelGu": "૩. તાલુકા પંચાયત (મધ્યમ સ્તર)",
          "detailEn": "Intermediate tier (optional if state population <20 lakh); coordinates block-level development schemes.",
          "detailGu": "મધ્યમ સ્તર (૨૦ લાખથી ઓછી વસ્તીવાળા રાજ્યોમાં મરજિયાત); તાલુકા કક્ષાની યોજનાઓનું સંકલન."
        },
        {
          "id": "pr-4",
          "labelEn": "4. District / Zilla Parishad",
          "labelGu": "૪. જિલ્લા પંચાયત (જિલ્લા સ્તર)",
          "detailEn": "Apex rural local body in the district; plans and distributes funds across Taluka & Gram Panchayats.",
          "detailGu": "જિલ્લાનું સર્વોચ્ચ ગ્રામીણ સ્થાનિક સ્વરાજ્ય; જિલ્લાનું આયોજન અને ભંડોળની ફાળવણી."
        }
      ],
      "summaryPointsGu": [
        "૭૩મો સુધારો (૨૪ એપ્રિલ ૧૯૯૩): ભાગ ૯, ૧૧મી અનુસૂચિ (૨૯ વિષયો), ઉંમર ૨૧, ૧/૩ મહિલા અનામત."
      ]
    },
    {
      "id": "polity-ch-29",
      "chapterNumber": 29,
      "partNumber": 5,
      "partTitleEn": "Part V: Local Government & Special Areas",
      "partTitleGu": "ભાગ ૫: સ્થાનિક સ્વરાજ્ય અને વિશેષ વિસ્તારો",
      "titleEn": "29. Municipalities (74th Amendment)",
      "titleGu": "૨૯. નગરપાલિકાઓ અને મહાનગરપાલિકાઓ (૭૪મો સુધારો)",
      "readingTimeMinutes": 9,
      "status": "published",
      "examFocusEn": "Prelims facts: 74th Amendment (1992, Part IXA, Art. 243P–243ZG, 12th Schedule 18 items), 3 types of municipalities, and District Planning Committee (Art. 243ZD) + Metropolitan Planning Committee (243ZE).",
      "examFocusGu": "પ્રિલિમ્સ માટે: ૭૪મો સુધારો (૧૯૯૨, ભાગ ૯A, ૧૨મી અનુસૂચિ ૧૮ વિષયો), નગરપાલિકાના ૩ પ્રકાર, અને DPC (૨૪૩ZD) + MPC (૨૪૩ZE).",
      "sections": [
        {
          "id": "polity-ch-29-s1",
          "headingEn": "29.1 Part IXA, 12th Schedule (18 Items) & Types of Urban Bodies",
          "headingGu": "૨૯.૧ ભાગ ૯A, ૧૨મી અનુસૂચિ (૧૮ વિષયો) અને શહેરી સંસ્થાઓના પ્રકાર",
          "simpleExplanationEn": "Just as the 73rd Amendment empowered villages, the 74th Amendment (1992, effective June 1, 1993) gave constitutional status to Urban Local Bodies (Part IXA, 12th Schedule with 18 subjects). It defines three tiers of urban local bodies based on population/transition: Nagar Panchayat, Municipal Council, and Municipal Corporation.",
          "simpleExplanationGu": "૭૩મા સુધારાની જેમ ૭૪મા સુધારા (૧૯૯૨, અમલ ૧ જૂન ૧૯૯૩) દ્વારા શહેરી સ્થાનિક સ્વરાજ્યને બંધારણીય દરજ્જો મળ્યો (ભાગ ૯A, ૧૨મી અનુસૂચિ — ૧૮ વિષયો). વસ્તી અને સંક્રમણના આધારે શહેરી સ્થાનિક સંસ્થાઓના ત્રણ પ્રકાર છે: નગર પંચાયત, નગરપાલિકા (મ્યુનિસિપલ કાઉન્સિલ) અને મહાનગરપાલિકા (મ્યુનિસિપલ કોર્પોરેશન).",
          "importantPointsEn": [
            "Three Types (Art. 243Q): (1) Nagar Panchayat (transitional rural-to-urban area), (2) Municipal Council / Nagarpalika (smaller urban area), (3) Municipal Corporation / Mahanagarpalika (larger urban area).",
            "12th Schedule: Contains 18 functional items (urban planning, public health, solid waste, slum improvement, etc.).",
            "Planning Committees: District Planning Committee — DPC (Art. 243ZD): at least 4/5 of its members are elected by and from the elected members of district-level Panchayats and Municipalities in the district, in proportion to rural and urban population. Metropolitan Planning Committee — MPC (Art. 243ZE): at least 2/3 of its members are elected by and from elected Municipal Council/Corporation members and Chairpersons of Panchayats in the metropolitan area, in proportion to population. A metropolitan area is an area with a population of 10 lakh or more. Ward Committees (Art. 243S) are required in municipalities with a population of 3 lakh or more. Seats are reserved for SC/ST in proportion to population and at least one-third of seats are reserved for women (including seats reserved for SC/ST women); the chairperson offices are also reserved as provided by law. Municipalities normally have a five-year term; elections must be completed before expiry, or within six months of dissolution (unless the remainder of the term is less than six months)."
          ],
          "importantPointsGu": [
            "૩ પ્રકાર (અનુ. ૨૪૩Q): (૧) નગર પંચાયત (સંક્રમણકાલીન વિસ્તાર), (૨) નગરપાલિકા (નાનું શહેર), (૩) મહાનગરપાલિકા (મોટું શહેર).",
            "૧૨મી અનુસૂચિ: ૧૮ વિષયો (શહેરી આયોજન, જાહેર આરોગ્ય, સ્વચ્છતા વગેરે).",
            "આયોજન સમિતિઓ: DPC (અનુ. ૨૪૩ZD) ના ઓછામાં ઓછા ૪/૫ સભ્યો જિલ્લા પંચાયત અને નગરપાલિકાના ચૂંટાયેલા સભ્યોમાંથી, ગ્રામ્ય અને શહેરી વસ્તીના પ્રમાણમાં ચૂંટાય છે. MPC (અનુ. ૨૪૩ZE) ના ઓછામાં ઓછા ૨/૩ સભ્યો મહાનગર વિસ્તારની નગરપાલિકાઓના ચૂંટાયેલા સભ્યો અને પંચાયતના અધ્યક્ષોમાંથી વસ્તીના પ્રમાણમાં ચૂંટાય છે. મહાનગર વિસ્તારની વસ્તી ૧૦ લાખ કે તેથી વધુ હોય છે. ૩ લાખ કે તેથી વધુ વસ્તીની નગરપાલિકામાં વોર્ડ સમિતિ (અનુ. ૨૪૩S) ફરજિયાત છે. SC/ST માટે વસ્તીના પ્રમાણમાં બેઠકો અને મહિલાઓ માટે ઓછામાં ઓછી ૧/૩ બેઠકો અનામત છે (SC/ST મહિલાઓ માટેની અનામત સહિત); અધ્યક્ષ પદોનું અનામત કાયદા મુજબ થાય છે. નગરપાલિકાનો સામાન્ય કાર્યકાળ ૫ વર્ષ છે; કાર્યકાળ પૂરો થાય તે પહેલાં અથવા વિસર્જન પછી ૬ મહિનામાં ચૂંટણી થવી જોઈએ (બાકી કાર્યકાળ ૬ મહિનાથી ઓછો હોય તો અપવાદ)."
          ],
          "realLifeExampleEn": "Ahmedabad Municipal Corporation (AMC), Surat (SMC), Vadodara (VMC), and Rajkot (RMC) operate under the constitutional mandate of Part IXA.",
          "realLifeExampleGu": "અમદાવાદ (AMC), સુરત (SMC), વડોદરા (VMC) અને રાજકોટ (RMC) મહાનગરપાલિકાઓ ભાગ ૯A ના બંધારણીય માળખા હેઠળ કાર્ય કરે છે.",
          "keyTerms": [
            "74th Amend (12th Sched, 18 items)",
            "Art. 243Q (3 Types)",
            "DPC (4/5th) & MPC (2/3rd)"
          ]
        }
      ],
      "summaryPointsEn": [
        "74th Amendment (1992): Part IXA, 12th Schedule (18 items), DPC (Art. 243ZD) & MPC (Art. 243ZE)."
      ],
      "summaryPointsGu": [
        "૭૪મો સુધારો: ભાગ ૯A, ૧૨મી અનુસૂચિ (૧૮ વિષયો), DPC (૨૪૩ZD) અને MPC (૨૪૩ZE)."
      ]
    },
    {
      "id": "polity-ch-30",
      "chapterNumber": 30,
      "partNumber": 5,
      "partTitleEn": "Part V: Local Government & Special Areas",
      "partTitleGu": "ભાગ ૫: સ્થાનિક સ્વરાજ્ય અને વિશેષ વિસ્તારો",
      "titleEn": "30. Union Territories",
      "titleGu": "૩૦. કેન્દ્રશાસિત પ્રદેશો (Union Territories)",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Prelims facts: Part VIII (Art. 239–241), 8 UTs, 3 UTs with Legislative Assemblies (Delhi, Puducherry, J&K), Art. 239AA (69th Amendment 1991 for Delhi — 10% Minister cap), and Art. 240 (President’s regulations).",
      "examFocusGu": "પ્રિલિમ્સ માટે: ભાગ ૮ (અનુ. ૨૩૯–૨૪૧), ૮ UT, વિધાનસભા ધરાવતા ૩ UT (દિલ્હી, પુડુચેરી, J&K), અનુ. ૨૩૯AA (દિલ્હી — ૬૯મો સુધારો ૧૯૯૧, ૧૦% મંત્રીઓ).",
      "sections": [
        {
          "id": "polity-ch-30-s1",
          "headingEn": "30.1 Administration of UTs (Art. 239–241) & Special Status of Delhi (Art. 239AA)",
          "headingGu": "૩૦.૧ UT નો વહીવટ (અનુ. ૨૩૯–૨૪૧) અને દિલ્હીનો વિશેષ દરજ્જો (અનુ. ૨૩૯AA)",
          "simpleExplanationEn": "Union Territories (Part VIII, Articles 239–241) are directly administered by the President through an Administrator/Lieutenant Governor. Out of India’s 8 UTs, three (Delhi, Puducherry, and Jammu & Kashmir) have their own elected Legislative Assemblies and Chief Ministers.",
          "simpleExplanationGu": "કેન્દ્રશાસિત પ્રદેશો (ભાગ ૮, અનુ. ૨૩૯–૨૪૧) નો વહીવટ રાષ્ટ્રપતિ દ્વારા નિયુક્ત પ્રશાસક કે ઉપરાજ્યપાલ (LG) મારફતે થાય છે. ભારતના ૮ UT માંથી ૩ (દિલ્હી, પુડુચેરી અને જમ્મુ-કાશ્મીર) પાસે પોતાની વિધાનસભા અને મુખ્યમંત્રી છે.",
          "importantPointsEn": [
            "8 UTs: Andaman & Nicobar, Chandigarh, Dadra & Nagar Haveli and Daman & Diu, Delhi, Jammu & Kashmir, Ladakh, Lakshadweep, Puducherry.",
            "Special Status of Delhi (69th Amendment Act, 1991 — Art. 239AA): Designated as National Capital Territory (NCT); 70-member Assembly; Council of Ministers capped at 10% (7 ministers incl. CM); Assembly CANNOT legislate on Public Order, Police, and Land (Entries 1, 2, 18 of State List).",
            "President’s Regulation Power (Art. 240): For Andaman & Nicobar, Lakshadweep, Dadra & Nagar Haveli and Daman & Diu, and Puducherry (only when Assembly is suspended/dissolved). Note: Ladakh is NOT listed in Article 240; it is administered under the J&K Reorganisation Act, 2019 via Article 239."
          ],
          "importantPointsGu": [
            "૮ UT: અંદમાન-નિકોબાર, ચંદીગઢ, દાદરા-નગર હવેલી અને દમણ-દીવ, દિલ્હી, જમ્મુ-કાશ્મીર, લદ્દાખ, લક્ષદ્વીપ, પુડુચેરી.",
            "દિલ્હીનો વિશેષ દરજ્જો (૬૯મો સુધારો, ૧૯૯૧ — અનુ. ૨૩૯AA): ૭૦ બેઠકોની વિધાનસભા; મંત્રીઓ ૧૦% (મહત્તમ ૭); જાહેર વ્યવસ્થા, પોલીસ અને જમીન (Public Order, Police, Land) પર દિલ્હી વિધાનસભા કાયદો બનાવી શકતી નથી.",
            "રાષ્ટ્રપતિની નિયમનકારી સત્તા (અનુ. ૨૪૦): અંદમાન-નિકોબાર, લક્ષદ્વીપ, દાદરા-નગર હવેલી અને દમણ-દીવ તથા પુડુચેરી (માત્ર વિધાનસભા સ્થગિત/વિસર્જિત હોય ત્યારે). નોંધ: લદ્દાખ અનુ. ૨૪૦ માં સામેલ નથી; તે J&K પુનર્ગઠન અધિનિયમ, ૨૦૧૯ હેઠળ અનુ. ૨૩૯ દ્વારા સંચાલિત થાય છે."
          ],
          "realLifeExampleEn": "Dadra & Nagar Haveli and Daman & Diu—located right on Gujarat’s southern border—were merged into a single Union Territory on January 26, 2020.",
          "realLifeExampleGu": "ગુજરાતની દક્ષિણ સરહદે આવેલા દાદરા-નગર હવેલી અને દમણ-દીવને ૨૬ જાન્યુઆરી ૨૦૨૦ થી એક જ કેન્દ્રશાસિત પ્રદેશ તરીકે મર્જ કરાયા છે.",
          "keyTerms": [
            "8 UTs",
            "Art. 239AA (69th Amend)",
            "10% Delhi Ministers",
            "Police/Public Order/Land"
          ]
        }
      ],
      "summaryPointsEn": [
        "Part VIII (Art. 239–241): 8 UTs; 3 have Assemblies (Delhi, Puducherry, J&K); Delhi excludes Police, Public Order, Land."
      ],
      "summaryPointsGu": [
        "ભાગ ૮: ૮ UT; ૩ માં વિધાનસભા; દિલ્હીમાં પોલીસ, જાહેર વ્યવસ્થા અને જમીન કેન્દ્ર પાસે."
      ]
    },
    {
      "id": "polity-ch-31",
      "chapterNumber": 31,
      "partNumber": 5,
      "partTitleEn": "Part V: Local Government & Special Areas",
      "partTitleGu": "ભાગ ૫: સ્થાનિક સ્વરાજ્ય અને વિશેષ વિસ્તારો",
      "titleEn": "31. Scheduled and Tribal Areas (Schedules 5 & 6)",
      "titleGu": "૩૧. અનુસૂચિત અને આદિજાતિ વિસ્તારો (અનુસૂચિ ૫ અને ૬)",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "High-yield Prelims distinction: 5th Schedule (10 states incl. Gujarat — Tribes Advisory Council) vs 6th Schedule (4 NE states: AMTM — Assam, Meghalaya, Tripura, Mizoram — Autonomous District Councils).",
      "examFocusGu": "પ્રિલિમ્સ માટે અત્યંત મહત્વનો તફાવત: ૫મી અનુસૂચિ (ગુજરાત સહિત ૧૦ રાજ્યો — આદિજાતિ સલાહકાર પરિષદ) vs ૬ઠ્ઠી અનુસૂચિ (૪ રાજ્યો AMTM — આસામ, મેઘાલય, ત્રિપુરા, મિઝોરમ).",
      "sections": [
        {
          "id": "polity-ch-31-s1",
          "headingEn": "31.1 5th Schedule (10 States incl. Gujarat) vs. 6th Schedule (AMTM)",
          "headingGu": "૩૧.૧ ૫મી અનુસૂચિ (ગુજરાત સહિત ૧૦ રાજ્યો) vs ૬ઠ્ઠી અનુસૂચિ (AMTM)",
          "simpleExplanationEn": "Article 244 protects tribal communities’ land, culture, and self-governance through two Schedules. The 5th Schedule covers Scheduled Areas in 10 mainland states (including Gujarat’s eastern tribal belt), while the 6th Schedule grants deeper autonomy through Autonomous District Councils in 4 North-Eastern states (Assam, Meghalaya, Tripura, Mizoram).",
          "simpleExplanationGu": "અનુચ્છેદ ૨૪૪ આદિજાતિ સમુદાયોની જમીન, સંસ્કૃતિ અને સ્વશાસનના રક્ષણ માટે ૫મી અને ૬ઠ્ઠી અનુસૂચિની જોગવાઈ કરે છે. ૫મી અનુસૂચિ ગુજરાત સહિત ૧૦ રાજ્યોમાં, જ્યારે ૬ઠ્ઠી અનુસૂચિ પૂર્વોત્તરના ૪ રાજ્યો (AMTM) માં લાગુ પડે છે.",
          "importantPointsEn": [
            "5th Schedule (Art. 244(1)): 10 states (AP, Telangana, Chhattisgarh, Gujarat, HP, Jharkhand, MP, Maharashtra, Odisha, Rajasthan). President declares Scheduled Areas; Governor submits annual report to President; Tribes Advisory Council (TAC) of max 20 members (3/4th ST MLAs).",
            "6th Schedule (Art. 244(2)): 4 states ONLY — Assam, Meghalaya, Tripura, Mizoram (AMTM). Autonomous District Councils (ADCs) generally have max 30 members (26 elected + 4 nominated by Governor; Bodoland Territorial Council is an exception with up to 46 members) with legislative, judicial & financial powers."
          ],
          "importantPointsGu": [
            "૫મી અનુસૂચિ (અનુ. ૨૪૪(૧)): ગુજરાત સહિત ૧૦ રાજ્યો. રાષ્ટ્રપતિ અનુસૂચિત વિસ્તાર જાહેર કરે; રાજ્યપાલ વાર્ષિક રિપોર્ટ આપે; આદિજાતિ સલાહકાર પરિષદ (TAC) — મહત્તમ ૨૦ સભ્યો (૩/૪ ST ધારાસભ્યો).",
            "૬ઠ્ઠી અનુસૂચિ (અનુ. ૨૪૪(૨)): માત્ર ૪ રાજ્યો — આસામ, મેઘાલય, ત્રિપુરા, મિઝોરમ (AMTM). સ્વાયત્ત જિલ્લા પરિષદો (ADC) — સામાન્ય રીતે મહત્તમ ૩૦ સભ્યો (૨૬ ચૂંટાયેલા + ૪ નિયુક્ત; બોડોલેન્ડ ટેરિટોરિયલ કાઉન્સિલમાં મહત્તમ ૪૬ સભ્યો)."
          ],
          "realLifeExampleEn": "Gujarat’s officially notified Scheduled Areas and applicable tribal villages across the 14 districts identified in Gujarat Government tribal-development/ITDP references (the list includes Banaskantha, Dahod, Panchmahal, Chhotaudepur, Narmada, Bharuch, Surat, Tapi, Navsari, Valsad, Dang, Sabarkantha, Aravalli and Mahisagar). The ITDP district list is not identical to the precise villages/talukas notified as Scheduled Areas. The 5th Schedule and Gujarat PESA Rules apply to the specifically notified areas; PESA provides Gram Sabha roles in local governance and community resources.",
          "realLifeExampleGu": "ગુજરાત સરકારના આદિજાતિ વિકાસ/ITDP સંદર્ભોમાં દર્શાવેલી ૧૪ જિલ્લાઓની યાદીમાં બનાસકાંઠાનો સમાવેશ થાય છે. ITDP જિલ્લાઓની યાદીને રાષ્ટ્રપતિ દ્વારા ચોક્કસપણે અધિસૂચિત અનુસૂચિત વિસ્તારનાં ગામો/તાલુકાઓની યાદી સમાન ન ગણવી; ૫મી અનુસૂચિ અને ગુજરાત PESA નિયમો ચોક્કસ અધિસૂચિત વિસ્તારોમાં લાગુ પડે છે, જ્યાં ગૌણ વનપેદાશ અને સ્થાનિક નિર્ણયો માટે ગ્રામસભાને વિશેષ સત્તા મળે છે.",
          "keyTerms": [
            "5th Schedule (10 States, TAC)",
            "6th Schedule (AMTM, ADCs)",
            "Article 244"
          ]
        }
      ],
      "summaryPointsEn": [
        "5th Schedule: 10 states (incl. Gujarat), Tribes Advisory Council. 6th Schedule: 4 states (AMTM), Autonomous District Councils."
      ],
      "summaryPointsGu": [
        "૫મી અનુસૂચિ: ૧૦ રાજ્યો (ગુજરાત સહિત), TAC. ૬ઠ્ઠી: ૪ રાજ્યો (AMTM), ADC."
      ]
    },
    {
      "id": "polity-ch-32",
      "chapterNumber": 32,
      "partNumber": 6,
      "partTitleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "partTitleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "titleEn": "32. Election Commission of India (Article 324)",
      "titleGu": "૩૨. ભારતનું ચૂંટણી પંચ (અનુચ્છેદ ૩૨૪)",
      "readingTimeMinutes": 9,
      "status": "published",
      "examFocusEn": "Prelims & Mains: Art. 324, 6 yrs / 65 yrs tenure, conducts Parliament + State + President + VP elections (NOT Panchayats/Municipalities — done by State Election Commission), and 2023 CEC Appointment Act.",
      "examFocusGu": "પ્રિલિમ્સ અને મેઈન્સ: અનુ. ૩૨૪, ૬ વર્ષ / ૬૫ વર્ષ કાર્યકાળ, સંસદ/રાજ્ય/રાષ્ટ્રપતિ/ઉપરાષ્ટ્રપતિની ચૂંટણી (પંચાયત/નગરપાલિકા રાજ્ય ચૂંટણી પંચ કરાવે છે).",
      "sections": [
        {
          "id": "polity-ch-32-s1",
          "headingEn": "32.1 Composition, Independence, Powers & Electoral Reforms (Art. 324–329)",
          "headingGu": "૩૨.૧ રચના, સ્વતંત્રતા, સત્તાઓ અને ચૂંટણી સુધારા (અનુ. ૩૨૪–૩૨૯)",
          "simpleExplanationEn": "Article 324 creates a permanent, independent Election Commission of India (est. Jan 25, 1950 — National Voters’ Day) to ensure free and fair elections for Parliament, State Legislatures, President, and Vice-President. Local Panchayat and Municipal elections are conducted separately by State Election Commissions (Art. 243K/243ZA).",
          "simpleExplanationGu": "અનુચ્છેદ ૩૨૪ હેઠળ ૨૫ જાન્યુઆરી ૧૯૫૦ (રાષ્ટ્રીય મતદાતા દિવસ) ના રોજ ભારતીય ચૂંટણી પંચની સ્થાપના થઈ. તે સંસદ, વિધાનમંડળ, રાષ્ટ્રપતિ અને ઉપરાષ્ટ્રપતિની ચૂંટણી યોજે છે (પંચાયત/નગરપાલિકાની ચૂંટણી રાજ્ય ચૂંટણી પંચ યોજે છે).",
          "importantPointsEn": [
            "Article 324(2) Composition & Evolution: The Constitution does not fix a permanent number of commissioners; Art. 324(2) states ECI consists of CEC and such number of other ECs as the President may fix from time to time. From 1950 to Oct 1989, it functioned as a single-member body. In Oct 1989, two ECs were appointed; made a multi-member body permanently in October 1993 (1 CEC + 2 ECs with equal powers and equal salary, deciding matters by majority). Tenure: 6 years or 65 years of age (whichever earlier).",
            "Removal: CEC removed in same manner and on same grounds as Supreme Court Judge (proved misbehaviour or incapacity, special majority in Parliament); other ECs removed by President ONLY on recommendation of CEC.",
            "CEC and Other ECs Act, 2023: Selection Committee = PM + Leader of Opposition in Lok Sabha + 1 Union Cabinet Minister nominated by PM.",
            "RPA 1950 & RPA 1951: Representation of the People Act, 1950 provides for allocation of seats, delimitation of constituencies, voter qualifications, and preparation of electoral rolls. Representation of the People Act, 1951 governs conduct of elections, qualifications/disqualifications of MPs/MLAs, corrupt practices, election disputes, and registration of political parties.",
            "Disqualifications & Landmark Rulings: Section 8(3) of RPA 1951 disqualifies a lawmaker convicted of an offence and sentenced to 2+ years imprisonment, for the term of sentence + 6 years after release. In Lily Thomas v. Union of India (2013), SC struck down Section 8(4) of RPA 1951 which had protected convicted sitting MPs/MLAs pending appeal, making disqualification instantaneous upon conviction.",
            "Model Code of Conduct (MCC) & Symbols: MCC is a set of consensus guidelines operational from the date election dates are announced until results; non-statutory, but enforced via ECI plenary powers under Art. 324. Election Symbols (Reservation and Allotment) Order, 1968 governs recognition of National and State parties and symbol disputes."
          ],
          "importantPointsGu": [
            "અનુચ્છેદ ૩૨૪(૨) રચના અને ઇતિહાસ: બંધારણમાં કમિશનરોની નિશ્ચિત સંખ્યા નથી; રાષ્ટ્રપતિ જરૂર મુજબ સંખ્યા નક્કી કરે છે (અનુ. ૩૨૪(૨)). ૧૯૫૦ થી ૧૯૮૯ સુધી ૧ સભ્ય પંચ હતું; ઓક્ટોબર ૧૯૯૩ થી કાયમી ધોરણે ૩-સભ્યો (૧ CEC + ૨ ECs) ધરાવે છે (તમામ સભ્યોને સમાન સત્તા-વેતન હોય છે અને નિર્ણય બહુમતીથી લેવાય છે). કાર્યકાળ: ૬ વર્ષ અથવા ૬૫ વર્ષ.",
            "પદમુક્તિ: CEC ને સુપ્રીમ કોર્ટના ન્યાયાધીશની જેમ જ (સંસદની વિશેષ બહુમતીથી) હટાવી શકાય; અન્ય ECs ને રાષ્ટ્રપતિ CEC ની ભલામણથી જ હટાવી શકે.",
            "૨૦૨૩ નો કાયદો: પસંદગી સમિતિ = વડાપ્રધાન + લોકસભાના વિપક્ષી નેતા + ૧ કેન્દ્રીય કેબિનેટ મંત્રી.",
            "લોક પ્રતિનિધિત્વ અધિનિયમ ૧૯૫૦ અને ૧૯૫૧: RPA ૧૯૫૦ બેઠકોની ફાળવણી, સીમાંકન અને મતદાર યાદી સાથે સંબંધિત છે; જ્યારે RPA ૧૯૫૧ ચૂંટણીનું સંચાલન, ઉમેદવારોની લાયકાત/ગેરલાયકાત, પક્ષોની નોંધણી અને ભ્રષ્ટ આચરણોનું નિયમન કરે છે.",
            "ગેરલાયકાત અને લિલી થોમસ કેસ: RPA ૧૯૫૧ ની કલમ ૮(૩) મુજબ ૨ કે તેથી વધુ વર્ષની જેલની સજા થાય તો સભ્યપદ રદ થાય છે અને જેલ મુક્તિ પછી ૬ વર્ષ સુધી ચૂંટણી લડી શકાતી નથી. લિલી થોમસ કેસ (૨૦૧૩) માં સુપ્રીમ કોર્ટે કલમ ૮(૪) રદ કરી દોષિત સાંસદ/ધારાસભ્યનું સભ્યપદ તત્કાળ રદ કરવાનો આદેશ આપ્યો.",
            "આદર્શ આચારસંહિતા (MCC) અને ચૂંટણી ચિહ્નો: ચૂંટણીની જાહેરાતથી પરિણામ સુધી લાગુ; કોઈ વૈધાનિક કાયદો નથી પરંતુ અનુ. ૩૨૪ હેઠળ ચૂંટણી પંચ અમલ કરાવે છે; ૧૯૬૮ ના આદેશ મુજબ રાષ્ટ્રીય અને રાજ્ય પક્ષોને માન્યતા તથા ચિહ્નો ફાળવાય છે."
          ],
          "realLifeExampleEn": "Every January 25 is celebrated as National Voters’ Day because the Election Commission of India was established on January 25, 1950.",
          "realLifeExampleGu": "૨૫ જાન્યુઆરી ૧૯૫૦ ના રોજ ચૂંટણી પંચની સ્થાપના થઈ હોવાથી દર વર્ષે ૨૫ જાન્યુઆરી \"રાષ્ટ્રીય મતદાતા દિવસ\" તરીકે ઉજવાય છે.",
          "keyTerms": [
            "Art. 324",
            "6 yrs / 65 yrs",
            "Jan 25 Voters Day",
            "SEC for Local Polls"
          ]
        }
      ],
      "summaryPointsEn": [
        "Art. 324: CEC + 2 ECs (6/65 yrs); conducts Union, State, President, VP elections (not Panchayats/Municipalities)."
      ],
      "summaryPointsGu": [
        "અનુ. ૩૨૪: CEC + ૨ ECs (૬/૬૫ વર્ષ); પંચાયત/નગરપાલિકા સિવાયની તમામ મુખ્ય ચૂંટણીઓ."
      ]
    },
    {
      "id": "polity-ch-33",
      "chapterNumber": 33,
      "partNumber": 6,
      "partTitleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "partTitleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "titleEn": "33. UPSC & GPSC (Public Service Commissions)",
      "titleGu": "૩૩. UPSC અને GPSC (જાહેર સેવા આયોગ)",
      "readingTimeMinutes": 9,
      "status": "published",
      "examFocusEn": "GPSC + UPSC essential: Articles 315–323, 6/65 (UPSC) vs 6/62 (SPSC/GPSC), SPSC members appointed by Governor but REMOVED ONLY by President, and Joint SPSC (statutory).",
      "examFocusGu": "GPSC અને UPSC માટે ખાસ: અનુ. ૩૧૫–૩૨૩, ૬/૬૫ (UPSC) vs ૬/૬૨ (GPSC), SPSC સભ્યોની નિમણૂક રાજ્યપાલ કરે પરંતુ પદમુક્તિ માત્ર રાષ્ટ્રપતિ જ કરી શકે.",
      "sections": [
        {
          "id": "polity-ch-33-s1",
          "headingEn": "33.1 Articles 315–323: UPSC, SPSC (GPSC) & JSPSC",
          "headingGu": "૩૩.૧ અનુચ્છેદ ૩૧૫–૩૨૩: UPSC, SPSC (GPSC) અને સંયુક્ત આયોગ",
          "simpleExplanationEn": "Part XIV (Articles 315–323) sets up independent Public Service Commissions—UPSC at the Centre and State PSCs (like GPSC in Gujarat) at the State level—so civil service recruitment stays merit-based and free from political pressure.",
          "simpleExplanationGu": "ભાગ ૧૪ (અનુ. ૩૧૫–૩૨૩) કેન્દ્રમાં UPSC અને રાજ્યોમાં GPSC જેવા સ્વતંત્ર જાહેર સેવા આયોગની સ્થાપના કરે છે, જેથી ભરતી પ્રક્રિયા નિષ્પક્ષ અને મેરિટ આધારિત રહે.",
          "importantPointsEn": [
            "Tenure: UPSC = 6 years or 65 years age; SPSC (GPSC) = 6 years or 62 years age (41st Amendment 1976 raised from 60 to 62).",
            "Key Trap (Appointment vs Removal): SPSC (GPSC) Chairman & members are APPOINTED by the Governor, BUT can ONLY be REMOVED by the President under Article 317. A Supreme Court inquiry is specifically mandatory ONLY for removal on grounds of 'misbehaviour' (Art. 317(1) — SC advice is binding on President). For grounds such as being adjudged an insolvent, engaging in paid employment outside official duties, or infirmity of mind or body (Art. 317(3)), the President can remove a member directly without an SC inquiry.",
            "Joint SPSC (JSPSC): Created by an Act of Parliament on request of concerned state legislatures (STATUTORY body, not constitutional).",
            "Independence: Expenses charged on Consolidated Fund; Chairman/members ineligible for further employment under Govt after term (except UPSC/SPSC upward movement)."
          ],
          "importantPointsGu": [
            "કાર્યકાળ: UPSC = ૬ વર્ષ અથવા ૬૫ વર્ષ; GPSC (SPSC) = ૬ વર્ષ અથવા ૬૨ વર્ષ (૪૧મો સુધારો ૧૯૭૬ થી ૬૦ થી ૬૨ કરાઈ).",
            "મહત્વનો મુદ્દો (પદમુક્તિ અનુ. ૩૧૭): GPSC ના અધ્યક્ષ અને સભ્યોની નિમણૂક રાજ્યપાલ કરે છે, પરંતુ પદ પરથી માત્ર રાષ્ટ્રપતિ જ હટાવી શકે છે. સુપ્રીમ કોર્ટની તપાસ માત્ર 'કદાચાર' (Misbehaviour - અનુ. ૩૧૭(૧)) ના આધાર પર જ ફરજિયાત છે (જેની સલાહ રાષ્ટ્રપતિ માટે બંધનકર્તા છે); જ્યારે નાદારી, બહારની સવેતન નોકરી કે શારીરિક-માનસિક અસમર્થતા (અનુ. ૩૧૭(૩)) ના આધારે રાષ્ટ્રપતિ SC તપાસ વગર સીધા જ હટાવી શકે છે.",
            "સંયુક્ત જાહેર સેવા આયોગ (JSPSC): રાજ્યોની વિનંતીથી સંસદના કાયદા દ્વારા બને છે (વૈધાનિક સંસ્થા).",
            "સ્વતંત્રતા: ખર્ચ સંચિત નિધિ પર ભારિત; અધ્યક્ષ/સભ્યો કાર્યકાળ પછી સરકાર હેઠળ વધુ નોકરી માટે અપાત્ર (UPSC/SPSC માં ઉચ્ચ પદ પર જવાના અપવાદ સાથે)."
          ],
          "realLifeExampleEn": "GPSC (Gujarat Public Service Commission) was established in 1960 under Article 315 and submits its annual report to the Governor of Gujarat, who lays it before the Gujarat Legislative Assembly (Art. 323).",
          "realLifeExampleGu": "GPSC ની સ્થાપના ૧૯૬૦ માં અનુચ્છેદ ૩૧૫ હેઠળ થઈ અને તે પોતાનો વાર્ષિક અહેવાલ ગુજરાતના રાજ્યપાલને સુપરત કરે છે (અનુ. ૩૨૩).",
          "keyTerms": [
            "Art. 315–323",
            "6/65 (UPSC) vs 6/62 (GPSC)",
            "President Removes SPSC"
          ]
        }
      ],
      "summaryPointsEn": [
        "UPSC (6/65 yrs) & SPSC/GPSC (6/62 yrs). Governor appoints SPSC members, President alone removes them."
      ],
      "summaryPointsGu": [
        "UPSC (૬/૬૫) અને GPSC (૬/૬૨); નિમણૂક રાજ્યપાલ, પદમુક્તિ માત્ર રાષ્ટ્રપતિ."
      ]
    },
    {
      "id": "polity-ch-34",
      "chapterNumber": 34,
      "partNumber": 6,
      "partTitleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "partTitleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "titleEn": "34. Finance Commission (Article 280)",
      "titleGu": "૩૪. નાણા પંચ (અનુચ્છેદ ૨૮૦)",
      "readingTimeMinutes": 7,
      "status": "published",
      "examFocusEn": "Prelims facts: Art. 280 (quasi-judicial, constituted every 5 years by President), 1 Chairman + 4 members, 15th FC (N.K. Singh — 41% devolution) & 16th FC (Dr. Arvind Panagariya).",
      "examFocusGu": "પ્રિલિમ્સ માટે: અનુ. ૨૮૦ (અર્ધ-ન્યાયિક સંસ્થા, દર ૫ વર્ષે રાષ્ટ્રપતિ દ્વારા રચના), ૧ અધ્યક્ષ + ૪ સભ્યો, ૧૫મું નાણા પંચ (એન.કે. સિંહ) અને ૧૬મું નાણા પંચ (ડૉ. અરવિંદ પનગઢિયા).",
      "sections": [
        {
          "id": "polity-ch-34-s1",
          "headingEn": "34.1 Composition, Functions & 15th/16th Finance Commissions",
          "headingGu": "૩૪.૧ રચના, કાર્યો અને ૧૫મું / ૧૬મું નાણા પંચ",
          "simpleExplanationEn": "Article 280 sets up a Finance Commission every 5 years (or earlier) to decide how central tax revenue should be fairly shared between the Union and the States (vertical & horizontal devolution). Its recommendations are advisory, not legally binding.",
          "simpleExplanationGu": "અનુચ્છેદ ૨૮૦ હેઠળ રાષ્ટ્રપતિ દર ૫ વર્ષે નાણા પંચની રચના કરે છે, જે કેન્દ્ર અને રાજ્યો વચ્ચે કરની આવકની વહેંચણી (Devolution) અંગે ભલામણ કરે છે. તેની ભલામણો સલાહકારી હોય છે.",
          "importantPointsEn": [
            "Composition: 1 Chairman + 4 members appointed by President (qualifications determined by Parliament under the Finance Commission (Miscellaneous Provisions) Act, 1951); quasi-judicial body.",
            "Core Functions: Distribution of net tax proceeds between Centre & States; principles for Grants-in-aid (Art. 275); measures to augment State Consolidated Fund for Panchayats/Municipalities.",
            "Recent Commissions: 1st FC (K.C. Neogy, 1951); 15th FC (N.K. Singh — 41% vertical devolution for 2021–26); 16th FC (constituted Dec 2023 under Chairman Dr. Arvind Panagariya; formally submitted its report for the award period 2026–2031 to the President of India on 17 November 2025, and tabled in Parliament on 1 February 2026 with 41% vertical devolution retained)."
          ],
          "importantPointsGu": [
            "રચના: ૧ અધ્યક્ષ + ૪ સભ્યો (રાષ્ટ્રપતિ દ્વારા નિમણૂક; લાયકાત સંસદ દ્વારા નાણા પંચ (પરચુરણ જોગવાઈઓ) અધિનિયમ, ૧૯૫૧ હેઠળ નક્કી); અર્ધ-ન્યાયિક સંસ્થા.",
            "મુખ્ય કાર્યો: કેન્દ્ર અને રાજ્યો વચ્ચે ચોખ્ખી કરઆવકની વહેંચણી; સહાયક અનુદાનના સિદ્ધાંતો (અનુ. ૨૭૫); પંચાયતો/નગરપાલિકાઓ માટે રાજ્યની સંચિત નિધિ વધારવાના પગલાં.",
            "તાજેતરના પંચ: ૧મું (કે.સી. નિયોગી, ૧૯૫૧); ૧૫મું નાણા પંચ (એન.કે. સિંહ — ૪૧% હિસ્સો); ૧૬મું નાણા પંચ (અધ્યક્ષ: ડૉ. અરવિંદ પનગઢિયા — ૨૦૨૬–૨૦૩૧ ના ૫ વર્ષ માટેનો અહેવાલ ૧૭ નવેમ્બર ૨૦૨૫ ના રોજ રાષ્ટ્રપતિને સુપરત કર્યો, જે ૧ ફેબ્રુઆરી ૨૦૨૬ ના રોજ સંસદમાં રજૂ થયો અને ૪૧% હિસ્સો યથાવત રાખ્યો)."
          ],
          "realLifeExampleEn": "The divisible pool of central taxes (the net proceeds of shareable Union taxes, excluding cesses, surcharges and the cost of collection) is shared with states like Gujarat based on the horizontal devolution formula: under current 16th Finance Commission frameworks, tax effort was removed and replaced by States' contribution to GDP (10%), alongside Income Distance (42.5%), Population (17.5%), Demographic Performance (10%), Area (10%), and Forest (10%).",
          "realLifeExampleGu": "કેન્દ્રના કરના ચોખ્ખા ઉત્પાદન (ડિવિઝિબલ પુલ — જેમાં સેસ, સરચાર્જ અને કર વસૂલાતનો ખર્ચ સામેલ નથી) માંથી ગુજરાત જેવા રાજ્યોનો હિસ્સો નાણા પંચના ફોર્મ્યુલા મુજબ નક્કી થાય છે: ૧૬મા નાણા પંચમાં કર પ્રયાસ (Tax Effort) ની જગ્યાએ GDP માં રાજ્યના યોગદાન (૧૦%) ને સ્થાન અપાયું છે (આવક અંતર ૪૨.૫%, વસ્તી ૧૭.૫%, વસ્તીશાસ્ત્રીય પ્રદર્શન ૧૦%, ક્ષેત્રફળ ૧૦%, જંગલ ૧૦%).",
          "keyTerms": [
            "Art. 280",
            "1+4 Members",
            "15th FC (41%)",
            "16th FC (Arvind Panagariya)",
            "Report Submitted 17 Nov 2025"
          ]
        }
      ],
      "summaryPointsEn": [
        "Art. 280: 1 Chairman + 4 members every 5 years; advisory; 16th FC chaired by Dr. Arvind Panagariya submitted its 2026–31 report on 17 Nov 2025."
      ],
      "summaryPointsGu": [
        "અનુ. ૨૮૦: ૧+૪ સભ્યો, દર ૫ વર્ષે; ૧૬મા નાણા પંચે (ડૉ. અરવિંદ પનગઢિયા) ૨૦૨૬–૩૧ માટેનો અહેવાલ ૧૭ નવેમ્બર ૨૦૨૫ ના રોજ રાષ્ટ્રપતિને સુપરત કર્યો."
      ]
    },
    {
      "id": "polity-ch-35",
      "chapterNumber": 35,
      "partNumber": 6,
      "partTitleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "partTitleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "titleEn": "35. Comptroller and Auditor General (CAG, Article 148)",
      "titleGu": "૩૫. કેગ — CAG (અનુચ્છેદ ૧૪૮)",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Prelims facts: Articles 148–151, \"Guardian of the Public Purse\", 6 yrs / 65 yrs tenure, removed like SC judge, reports to President/Governor (Art. 151), and friend/philosopher/guide of PAC.",
      "examFocusGu": "પ્રિલિમ્સ માટે: અનુ. ૧૪૮–૧૫૧, \"જાહેર તિજોરીના રક્ષક\", ૬/૬૫ વર્ષ કાર્યકાળ, SC જજની જેમ પદમુક્તિ, અને PAC ના મિત્ર-માર્ગદર્શક.",
      "sections": [
        {
          "id": "polity-ch-35-s1",
          "headingEn": "35.1 Independence, Duties & Reports (Articles 148–151)",
          "headingGu": "૩૫.૧ સ્વતંત્રતા, ફરજો અને અહેવાલો (અનુચ્છેદ ૧૪૮–૧૫૧)",
          "simpleExplanationEn": "Dr. B.R. Ambedkar called the CAG (Article 148) the most important officer under the Constitution—the \"Guardian of the Public Purse\". CAG audits all expenditure from the Consolidated Fund of India and of every State, and submits audit reports to the President/Governor, which are then examined by the Public Accounts Committee (PAC).",
          "simpleExplanationGu": "ડૉ. બી.આર. આંબેડકરે CAG (અનુ. ૧૪૮) ને બંધારણ હેઠળનો સૌથી મહત્વપૂર્ણ અધિકારી અને \"જાહેર તિજોરીનો રક્ષક\" કહ્યો છે. CAG ભારતની સંચિત નિધિ અને દરેક રાજ્યની સંચિત નિધિમાંથી થતા તમામ ખર્ચનું ઓડિટ કરે છે અને ઓડિટ અહેવાલ રાષ્ટ્રપતિ/રાજ્યપાલને સુપરત કરે છે, જેની ત્યારબાદ જાહેર હિસાબ સમિતિ (PAC) દ્વારા તપાસ થાય છે.",
          "importantPointsEn": [
            "Tenure & Removal: 6 years or 65 years age; removed like a Supreme Court Judge; NOT eligible for further office under Central or State Govt after retirement.",
            "Audit Role: Audits Consolidated Fund, Contingency Fund & Public Account of both Centre and States. (Since 1976, Union accounts separated from audit — CAG audits Central govt accounts, while still compiling & auditing State accounts).",
            "Article 151: CAG submits audit reports relating to Union accounts to the President (who causes them to be laid before Parliament) and State accounts to the Governor. Under statutory practice (CAG Act, 1971), reports commonly cover Appropriation Accounts, Finance Accounts, and Public Undertakings / Commercial reports, which are examined by the PAC / COPU."
          ],
          "importantPointsGu": [
            "કાર્યકાળ: ૬ વર્ષ અથવા ૬૫ વર્ષ; SC ના ન્યાયાધીશની જેમ જ પદમુક્તિ; નિવૃત્તિ પછી સરકારી હોદ્દો ન લઈ શકે.",
            "ઓડિટની ભૂમિકા: કેન્દ્ર અને રાજ્યોની સંચિત નિધિ, આકસ્મિક નિધિ અને જાહેર હિસાબનું ઓડિટ. (૧૯૭૬ થી કેન્દ્રના હિસાબો ઓડિટથી અલગ કરાયા — CAG કેન્દ્રના હિસાબોનું ઓડિટ કરે છે, જ્યારે રાજ્યોના હિસાબોનું સંકલન અને ઓડિટ બંને કરે છે).",
            "અનુચ્છેદ ૧૫૧: CAG કેન્દ્રના ઓડિટ અહેવાલો રાષ્ટ્રપતિને અને રાજ્યના અહેવાલો રાજ્યપાલને સુપરત કરે છે. વૈધાનિક પ્રથા મુજબ તેમાં વિનિયોગ (Appropriation), નાણાકીય (Finance) અને જાહેર સાહસોના અહેવાલો હોય છે, જેની તપાસ PAC / COPU કરે છે."
          ],
          "realLifeExampleEn": "Note: Unlike the UK CAG (who approves money BEFORE it is spent — Comptroller + Auditor), India’s CAG is purely an Auditor General after money is spent.",
          "realLifeExampleGu": "નોંધ: બ્રિટનના CAG ખર્ચ પહેલાં મંજૂરી આપે છે, જ્યારે ભારતના CAG માત્ર ખર્ચ થયા પછી ઓડિટ કરે છે.",
          "keyTerms": [
            "Art. 148–151",
            "6 yrs / 65 yrs",
            "Guardian of Public Purse",
            "PAC Guide"
          ]
        }
      ],
      "summaryPointsEn": [
        "Art. 148–151: 6/65 yrs, removed like SC judge, audits Centre & States, no post-retirement govt office."
      ],
      "summaryPointsGu": [
        "અનુ. ૧૪૮–૧૫૧: ૬/૬૫ વર્ષ; કેન્દ્ર અને રાજ્યો બંનેનું ઓડિટ; નિવૃત્તિ પછી સરકારી નોકરી નહીં."
      ]
    },
    {
      "id": "polity-ch-36",
      "chapterNumber": 36,
      "partNumber": 6,
      "partTitleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "partTitleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "titleEn": "36. Attorney General & Advocate General",
      "titleGu": "૩૬. એટર્ની જનરલ અને એડવોકેટ જનરલ",
      "readingTimeMinutes": 7,
      "status": "published",
      "examFocusEn": "Prelims facts: Art. 76 (Attorney General of India) & Art. 165 (Advocate General of State), Art. 88/177 (right to speak in Parliament/Assembly WITHOUT voting right), pleasure of President/Governor.",
      "examFocusGu": "પ્રિલિમ્સ માટે: અનુ. ૭૬ (એટર્ની જનરલ) અને અનુ. ૧૬૫ (એડવોકેટ જનરલ), અનુ. ૮૮/૧૭૭ (સંસદ/વિધાનસભામાં બોલવાનો અધિકાર — મતદાન નહીં).",
      "sections": [
        {
          "id": "polity-ch-36-s1",
          "headingEn": "36.1 Highest Law Officers of India (Art. 76) & State (Art. 165)",
          "headingGu": "૩૬.૧ દેશના (અનુ. ૭૬) અને રાજ્યના (અનુ. ૧૬૫) સર્વોચ્ચ કાયદા અધિકારીઓ",
          "simpleExplanationEn": "The Attorney General of India (Art. 76) is the Government of India’s chief legal advisor and lawyer in the Supreme Court; the Advocate General (Art. 165) plays the same role for each State Government. Both can attend and speak in Parliament/State Legislature (Art. 88 / 177), though they CANNOT vote.",
          "simpleExplanationGu": "ભારતના એટર્ની જનરલ (અનુ. ૭૬) કેન્દ્ર સરકારના અને એડવોકેટ જનરલ (અનુ. ૧૬૫) રાજ્ય સરકારના સર્વોચ્ચ કાયદા અધિકારી હોય છે. તેઓ ગૃહમાં બોલી શકે છે પરંતુ મત આપી શકતા નથી.",
          "importantPointsEn": [
            "Attorney General (Art. 76): Qualified to be SC Judge; appointed by President & holds office during President’s pleasure; right of audience in all courts in India; right to speak/take part in Parliament (Art. 88) WITHOUT right to vote; NOT a full-time govt servant (can do private legal practice except against Govt).",
            "Advocate General (Art. 165): Qualified to be High Court Judge; appointed by Governor & holds office during Governor’s pleasure; right to speak in State Legislature (Art. 177) WITHOUT voting right."
          ],
          "importantPointsGu": [
            "એટર્ની જનરલ (અનુ. ૭૬): સુપ્રીમ કોર્ટના જજ બનવાની લાયકાત; રાષ્ટ્રપતિની મરજીથી પદ; અનુ. ૮૮ હેઠળ સંસદમાં બોલવાનો અધિકાર (મતદાન નહીં); ખાનગી પ્રેક્ટિસ કરી શકે (સરકાર વિરુદ્ધ નહીં).",
            "એડવોકેટ જનરલ (અનુ. ૧૬૫): હાઈકોર્ટના જજ બનવાની લાયકાત; રાજ્યપાલની મરજીથી પદ; અનુ. ૧૭૭ હેઠળ વિધાનસભામાં બોલવાનો અધિકાર (મતદાન નહીં)."
          ],
          "realLifeExampleEn": "Solicitor General of India is a statutory/subordinate law officer assisting the Attorney General—unlike the Attorney General, the Solicitor General is NOT mentioned in the Constitution.",
          "realLifeExampleGu": "સોલિસિટર જનરલ ઓફ ઈન્ડિયા એ એટર્ની જનરલને મદદ કરનાર વૈધાનિક અધિકારી છે—તેમનો ઉલ્લેખ બંધારણમાં નથી.",
          "keyTerms": [
            "Art. 76 AG",
            "Art. 165 Advocate General",
            "Art. 88 Speak Without Vote"
          ]
        }
      ],
      "summaryPointsEn": [
        "AG (Art. 76) & Advocate General (Art. 165): Pleasure of President/Governor; speak in House without vote."
      ],
      "summaryPointsGu": [
        "અનુ. ૭૬ (AG) અને ૧૬૫ (એડવોકેટ જનરલ): ગૃહમાં બોલી શકે પરંતુ મતદાન નહીં."
      ]
    },
    {
      "id": "polity-ch-37",
      "chapterNumber": 37,
      "partNumber": 6,
      "partTitleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "partTitleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "titleEn": "37. NITI Aayog, NHRC & Central Vigilance Commission",
      "titleGu": "૩૭. નીતિ આયોગ, NHRC અને CVC",
      "readingTimeMinutes": 10,
      "status": "published",
      "examFocusEn": "Prelims distinction: Extra-constitutional executive body (NITI Aayog, Jan 1, 2015) vs Statutory bodies (NHRC 1993 Act, CVC 2003 Act on Santhanam Committee).",
      "examFocusGu": "પ્રિલિમ્સ માટે: બિન-બંધારણીય/કારોબારી સંસ્થા (નીતિ આયોગ, ૧ જાન્યુ. ૨૦૧૫) vs વૈધાનિક સંસ્થાઓ (NHRC ૧૯૯૩, CVC ૨૦૦૩).",
      "sections": [
        {
          "id": "polity-ch-37-s1",
          "headingEn": "37.1 Non-Constitutional Bodies: NITI Aayog, NHRC & CVC",
          "headingGu": "૩૭.૧ બિન-બંધારણીય સંસ્થાઓ: નીતિ આયોગ, NHRC અને CVC",
          "simpleExplanationEn": "Not all important Indian institutions are written in the Constitution—some are created by Cabinet Resolution (like NITI Aayog) or by Acts of Parliament (statutory bodies like NHRC and CVC).",
          "simpleExplanationGu": "બધી જ મહત્વની સંસ્થાઓ બંધારણમાં લખાયેલી નથી—કેટલીક કેબિનેટ ઠરાવથી (નીતિ આયોગ) અને કેટલીક સંસદના કાયદાથી (NHRC, CVC) બનેલી છે.",
          "importantPointsEn": [
            "NITI Aayog (Jan 1, 2015): Replaced Planning Commission (1950); Executive (non-constitutional, non-statutory) think tank; Chairperson = Prime Minister; Governing Council = Chief Ministers of all States and Union Territories with Legislative Assemblies (Delhi, Puducherry, Jammu & Kashmir), and Lieutenant Governors / Administrators of other Union Territories, alongside ex-officio members, Vice-Chairperson, and full-time members.",
            "NHRC (est. 1993 under Protection of Human Rights Act, 1993 — amended 2019): Statutory body; Chairman = retired CJI or SC Judge; tenure = 3 years or 70 years age (2019 amendment); appointed by President on 6-member committee headed by PM.",
            "CVC (est. 1964 on Santhanam Committee, statutory status 2003): Apex vigilance body; 1 Central Vigilance Commissioner + max 2 Vigilance Commissioners; tenure = 4 years or 65 years age; appointed by President on 3-member committee (PM, Home Minister, Leader of Opposition in LS).",
            "CBI (Central Bureau of Investigation): Set up on April 1, 1963 by executive resolution on the recommendation of the Santhanam Committee (originated as Special Police Establishment in 1941); NOT a statutory body (derives investigative powers from the Delhi Special Police Establishment Act, 1946); superintended by CVC for Prevention of Corruption Act cases, and by DoPT/Central Govt for other matters; Director appointed by 3-member committee (PM, LoP in Lok Sabha, CJI or nominee SC Judge) with a minimum 2-year tenure; requires State consent under Section 6 of DSPE Act (General Consent vs Specific Consent)."
          ],
          "importantPointsGu": [
            "નીતિ આયોગ (૧ જાન્યુ. ૨૦૧૫): આયોજન પંચ (૧૯૫૦) ના સ્થાને; કારોબારી ઠરાવથી બનેલ થિંક ટેન્ક; અધ્યક્ષ = વડાપ્રધાન; ગવર્નિંગ કાઉન્સિલ = તમામ રાજ્યો અને વિધાનસભાઓ ધરાવતા UTs (દિલ્હી, પુડુચેરી, જમ્મુ-કાશ્મીર) ના મુખ્યમંત્રીઓ તથા અન્ય UTs ના લેફ્ટનન્ટ ગવર્નર/પ્રશાસકો.",
            "NHRC (૧૯૯૩ નો કાયદો, ૨૦૧૯ માં સુધારો): વૈધાનિક સંસ્થા; અધ્યક્ષ = નિવૃત્ત CJI કે SC જજ; કાર્યકાળ = ૩ વર્ષ અથવા ૭૦ વર્ષ.",
            "CVC (૧૯૬૪ સંથાનમ સમિતિ, ૨૦૦૩ માં વૈધાનિક દરજ્જો): કાર્યકાળ = ૪ વર્ષ અથવા ૬૫ વર્ષ; નિમણૂક સમિતિ = PM + ગૃહમંત્રી + LS વિપક્ષી નેતા.",
            "CBI (કેન્દ્રીય અન્વેષણ બ્યુરો): સંથાનમ સમિતિની ભલામણથી ૧ એપ્રિલ ૧૯૬૩ ના રોજ કારોબારી ઠરાવથી સ્થાપના (મૂળ ૧૯૪૧ નું SPE); બંધારણીય કે વૈધાનિક સંસ્થા નથી, પરંતુ દિલ્હી સ્પેશિયલ પોલીસ એસ્ટાબ્લિશમેન્ટ (DSPE) એક્ટ, ૧૯૪૬ હેઠળ તપાસ સત્તા ધરાવે છે; ભ્રષ્ટાચાર નિવારણ કેસોમાં CVC ની અને અન્ય બાબતોમાં DoPT ની દેખરેખ; ડાયરેક્ટરની નિમણૂક PM + વિપક્ષી નેતા + CJI ની સમિતિ દ્વારા ઓછામાં ઓછા ૨ વર્ષ માટે થાય છે; રાજ્યમાં તપાસ માટે DSPE એક્ટની કલમ ૬ હેઠળ રાજ્યની મંજૂરી (જનરલ કન્સેન્ટ) જરૂરી."
          ],
          "realLifeExampleEn": "Notice the different tenures: UPSC/CAG/ECI = 6/65 yrs; NHRC = 3/70 yrs; CVC = 4/65 yrs — a classic UPSC/GPSC Prelims match-the-following question.",
          "realLifeExampleGu": "કાર્યકાળનો તફાવત પ્રિલિમ્સમાં પૂછાય છે: UPSC/CAG/ECI = ૬/૬૫; NHRC = ૩/૭૦; CVC = ૪/૬૫.",
          "keyTerms": [
            "NITI Aayog (Jan 1, 2015)",
            "NHRC (3/70 yrs)",
            "CVC (4/65 yrs, Santhanam)",
            "CBI (DSPE Act 1946)"
          ]
        }
      ],
      "summaryPointsEn": [
        "NITI Aayog (2015, Executive); NHRC (1993 Act, 3/70 yrs); CVC (Santhanam Committee, 2003 Act, 4/65 yrs); CBI (DSPE Act 1946)."
      ],
      "summaryPointsGu": [
        "નીતિ આયોગ (૨૦૧૫, કારોબારી); NHRC (૩/૭૦ વર્ષ); CVC (૪/૬૫ વર્ષ); CBI (DSPE એક્ટ ૧૯૪૬)."
      ]
    },
    {
      "id": "polity-ch-38",
      "chapterNumber": 38,
      "partNumber": 6,
      "partTitleEn": "Part VI: Constitutional & Non-Constitutional Bodies",
      "partTitleGu": "ભાગ ૬: બંધારણીય અને બિન-બંધારણીય સંસ્થાઓ",
      "titleEn": "38. Lokpal, Lokayukta & Right to Information (RTI)",
      "titleGu": "૩૮. લોકપાલ, લોકાયુક્ત અને માહિતીનો અધિકાર (RTI)",
      "readingTimeMinutes": 9,
      "status": "published",
      "examFocusEn": "Prelims facts: Lokpal & Lokayuktas Act 2013 (5/70 yrs, PM covered with safeguards), First Lokayukta state (Maharashtra: Act 1971, established 25 Oct 1972; Gujarat Lokayukta), and RTI Act 2005 (CIC 2019 amendment).",
      "examFocusGu": "પ્રિલિમ્સ માટે: લોકપાલ અધિનિયમ ૨૦૧૩ (૫/૭૦ વર્ષ), પ્રથમ લોકાયુક્ત રાજ્ય (મહારાષ્ટ્ર: ૧૯૭૧ નો કાયદો, સ્થાપના ૨૫ ઓક્ટોબર ૧૯૭૨), અને RTI અધિનિયમ ૨૦૦૫.",
      "sections": [
        {
          "id": "polity-ch-38-s1",
          "headingEn": "38.1 Lokpal (2013 Act), Lokayuktas & RTI Act (2005)",
          "headingGu": "૩૮.૧ લોકપાલ (૨૦૧૩), લોકાયુક્ત અને RTI અધિનિયમ (૨૦૦૫)",
          "simpleExplanationEn": "Lokpal (Centre) and Lokayuktas (States) are statutory anti-corruption ombudsman bodies created under the Lokpal and Lokayuktas Act, 2013. Alongside them, the Right to Information (RTI) Act, 2005 empowers citizens to demand transparency from public authorities within 30 days.",
          "simpleExplanationGu": "ભ્રષ્ટાચાર નિવારણ માટે ૨૦૧૩ ના કાયદા હેઠળ કેન્દ્રમાં લોકપાલ અને રાજ્યોમાં લોકાયુક્તની જોગવાઈ છે. સાથે જ RTI અધિનિયમ ૨૦૦૫ નાગરિકોને ૩૦ દિવસમાં સરકારી માહિતી મેળવવાનો અધિકાર આપે છે.",
          "importantPointsEn": [
            "Lokpal (2013 Act): 1 Chairperson + max 8 members (50% judicial; 50% SC/ST/OBC/Minorities/Women); tenure = 5 years or 70 years age; selection committee = PM, LS Speaker, LoP in LS, CJI (or nominee), 1 eminent jurist; covers PM (with safeguards), Ministers, MPs, Group A–D officers.",
            "Lokayukta: Maharashtra passed the Lokayukta and Upa-Lokayuktas Act in 1971 and formally established the Lokayukta institution on 25 October 1972 (first State to establish the institution), whereas Odisha was the first to pass the legislation (1970) but established the institution in 1983.",
            "RTI Act (2005): Central Information Commission (CIC) & State Information Commissions; 2019 Amendment empowered Central Govt to prescribe CIC/IC tenure & salaries (now 3 years / 65 years age under rules)."
          ],
          "importantPointsGu": [
            "લોકપાલ (૨૦૧૩ નો કાયદો): ૧ અધ્યક્ષ + મહત્તમ ૮ સભ્યો (૫૦% ન્યાયિક, ૫૦% SC/ST/OBC/લઘુમતી/મહિલા); કાર્યકાળ = ૫ વર્ષ અથવા ૭૦ વર્ષ; PM, મંત્રીઓ, સાંસદો સામે તપાસ.",
            "લોકાયુક્ત: મહારાષ્ટ્રે ૧૯૭૧ માં કાયદો પસાર કરી ૨૫ ઓક્ટોબર ૧૯૭૨ ના રોજ લોકાયુક્ત સંસ્થાની સ્થાપના કરી (સંસ્થા સ્થાપનાર પ્રથમ રાજ્ય); જ્યારે ઓડિશાએ કાયદો પ્રથમ (૧૯૭૦) બનાવ્યો પરંતુ સંસ્થા ૧૯૮૩ માં સ્થાપી.",
            "RTI અધિનિયમ (૨૦૦૫): કેન્દ્રીય અને રાજ્ય માહિતી આયોગ (૨૦૧૯ ના સુધારાથી કાર્યકાળ કેન્દ્ર સરકાર નક્કી કરે છે)."
          ],
          "realLifeExampleEn": "Any Indian citizen can file an RTI application to seek public records within 30 days (48 hours where a person’s life or liberty is involved); the application fee is ₹20 for Gujarat State departments under Gujarat RTI Rules 2010, and ₹10 for Central Government departments under Central RTI Rules 2012.",
          "realLifeExampleGu": "કોઈપણ નાગરિક નિયત ફી (ગુજરાત સરકાર માટે ₹૨૦ અને કેન્દ્ર સરકાર માટે ₹૧૦) ભરી સરકારી વિભાગ પાસેથી ૩૦ દિવસમાં (જીવન-સ્વતંત્રતાની બાબતમાં ૪૮ કલાકમાં) માહિતી માંગી શકે છે.",
          "keyTerms": [
            "Lokpal (5/70 yrs)",
            "Maharashtra Lokayukta (1971)",
            "RTI Act 2005 (30 Days)"
          ]
        }
      ],
      "summaryPointsEn": [
        "Lokpal (2013 Act): 1+8 members, 5/70 yrs. First Lokayukta: Maharashtra (1971). RTI Act (2005): 30-day reply."
      ],
      "summaryPointsGu": [
        "લોકપાલ (૨૦૧૩): ૧+૮ સભ્યો, ૫/૭૦ વર્ષ. RTI (૨૦૦૫): ૩૦ દિવસમાં માહિતી."
      ]
    },
    {
      "id": "polity-ch-39",
      "chapterNumber": 39,
      "partNumber": 7,
      "partTitleEn": "Part VII: Special Constitutional Provisions & Commissions",
      "partTitleGu": "ભાગ ૭: વિશેષ બંધારણીય જોગવાઈઓ અને આયોગો",
      "titleEn": "39. National Commissions for SCs, STs, BCs & Linguistic Minorities",
      "titleGu": "૩૯. SC, ST, OBC અને ભાષાકીય લઘુમતી માટેના રાષ્ટ્રીય આયોગો",
      "readingTimeMinutes": 9,
      "status": "published",
      "examFocusEn": "High-yield Amendments: 65th (1990), 89th (2003 — separated NCSC Art. 338 & NCST Art. 338A), 102nd (2018 — NCBC Art. 338B), and 7th Amendment (1956 — Art. 350B Linguistic Minorities).",
      "examFocusGu": "અત્યંત મહત્વપૂર્ણ સુધારા: ૮૯મો સુધારો (૨૦૦૩ — NCSC અનુ. ૩૩૮ અને NCST અનુ. ૩૩૮A અલગ થયા), ૧૦૨મો સુધારો (૨૦૧૮ — NCBC અનુ. ૩૩૮B), અનુ. ૩૫૦B.",
      "sections": [
        {
          "id": "polity-ch-39-s1",
          "headingEn": "39.1 Articles 338, 338A, 338B & 350B",
          "headingGu": "૩૯.૧ અનુચ્છેદ ૩૩૮, ૩૩૮A, ૩૩૮B અને ૩૫૦B",
          "simpleExplanationEn": "To safeguard constitutional protections for Scheduled Castes, Scheduled Tribes, Socially & Educationally Backward Classes, and Linguistic Minorities, the Constitution provides dedicated independent commissions.",
          "simpleExplanationGu": "અનુસૂચિત જાતિ (SC), અનુસૂચિત જનજાતિ (ST), પછાત વર્ગો (OBC) અને ભાષાકીય લઘુમતીઓના અધિકારોના રક્ષણ માટે બંધારણમાં અલગ-અલગ આયોગોની જોગવાઈ છે.",
          "importantPointsEn": [
            "NCSC (Art. 338) & NCST (Art. 338A): Originally one combined commission (65th Amendment, 1990); bifurcated by 89th Constitutional Amendment Act, 2003 (effective 2004). Each has Chairperson + Vice-Chairperson + 3 Members (appointed by President).",
            "NCBC (Art. 338B): Given constitutional status by 102nd Constitutional Amendment Act, 2018 (also added Art. 342A); 105th Amendment (2021) restored states’ power to maintain state OBC lists.",
            "Special Officer for Linguistic Minorities (Art. 350B): Added by 7th Amendment (1956) on SRC recommendation; HQ at Prayagraj (Allahabad); under Ministry of Minority Affairs."
          ],
          "importantPointsGu": [
            "NCSC (અનુ. ૩૩૮) અને NCST (અનુ. ૩૩૮A): ૮૯મા સુધારા (૨૦૦૩) થી બંને અલગ થયા; ૧ અધ્યક્ષ + ૧ ઉપાધ્યક્ષ + ૩ સભ્યો (રાષ્ટ્રપતિ દ્વારા નિમણૂક).",
            "NCBC (અનુ. ૩૩૮B): ૧૦૨મા સુધારા (૨૦૧૮) થી બંધારણીય દરજ્જો; ૧૦૫મા સુધારા (૨૦૨૧) થી રાજ્યોને પોતાની OBC યાદી બનાવવાની સત્તા પરત મળી.",
            "ભાષાકીય લઘુમતી વિશેષ અધિકારી (અનુ. ૩૫૦B): ૭મા સુધારા (૧૯૫૬) થી ઉમેરાયો."
          ],
          "realLifeExampleEn": "All three Commissions (NCSC, NCST, NCBC) enjoy the powers of a Civil Court while investigating complaints and summoning officials.",
          "realLifeExampleGu": "NCSC, NCST અને NCBC ત્રણેય આયોગોને તપાસ દરમિયાન દીવાની અદાલત (Civil Court) જેવી સત્તા મળેલી છે.",
          "keyTerms": [
            "89th Amend (338 & 338A)",
            "102nd Amend (338B)",
            "105th Amend (2021)",
            "Art. 350B"
          ]
        }
      ],
      "summaryPointsEn": [
        "89th Amend (2003): NCSC (338) & NCST (338A). 102nd Amend (2018): NCBC (338B). 7th Amend (1956): Art. 350B."
      ],
      "summaryPointsGu": [
        "૮૯મો સુધારો: ૩૩૮ & ૩૩૮A; ૧૦૨મો: ૩૩૮B; ૭મો: ૩૫૦B."
      ]
    },
    {
      "id": "polity-ch-40",
      "chapterNumber": 40,
      "partNumber": 7,
      "partTitleEn": "Part VII: Special Constitutional Provisions & Commissions",
      "partTitleGu": "ભાગ ૭: વિશેષ બંધારણીય જોગવાઈઓ અને આયોગો",
      "titleEn": "40. Special Provisions for States (Article 371 — Gujarat & Others)",
      "titleGu": "૪૦. રાજ્યો માટે વિશેષ જોગવાઈઓ (અનુચ્છેદ ૩૭૧ — ગુજરાત અને અન્ય)",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "GPSC + UPSC Prelims favourite: Art. 371 to 371J (12 states: Maharashtra & Gujarat 371, Nagaland 371A, Assam 371B, Manipur 371C, AP/Telangana 371D, AP Central University 371E, Sikkim 371F, Mizoram 371G, Arunachal 371H, Goa 371I, Karnataka 371J).",
      "examFocusGu": "GPSC અને UPSC માટે ખાસ: અનુ. ૩૭૧ થી ૩૭૧J (મહારાષ્ટ્ર અને ગુજરાત ૩૭૧, નાગાલેન્ડ ૩૭૧A, સિક્કિમ ૩૭૧F, કર્ણાટક ૩૭૧J).",
      "sections": [
        {
          "id": "polity-ch-40-s1",
          "headingEn": "40.1 Part XXI: Articles 371 to 371J",
          "headingGu": "૪૦.૧ ભાગ ૨૧: અનુચ્છેદ ૩૭૧ થી ૩૭૧J",
          "simpleExplanationEn": "Part XXI (Articles 369–392, “Temporary, Transitional and Special Provisions”) includes Articles 371 to 371J, which make special provisions for 12 states to address regional development imbalances, tribal customs, and local needs. For GPSC, Article 371 is especially important because it covers Gujarat (Saurashtra, Kutch & the rest of Gujarat) and Maharashtra (Vidarbha, Marathwada & the rest of Maharashtra).",
          "simpleExplanationGu": "ભાગ ૨૧ (અનુચ્છેદ ૩૬૯–૩૯૨ — અસ્થાયી, સંક્રમણકારી અને વિશેષ જોગવાઈઓ) માં અનુચ્છેદ ૩૭૧ થી ૩૭૧J પ્રાદેશિક વિકાસ, આદિજાતિ સંસ્કૃતિ અને સ્થાનિક જરૂરિયાતો માટે ૧૨ રાજ્યોને વિશેષ જોગવાઈ આપે છે—જેમાં અનુ. ૩૭૧ ગુજરાત (સૌરાષ્ટ્ર, કચ્છ અને બાકીનું ગુજરાત) અને મહારાષ્ટ્ર માટે મહત્વપૂર્ણ છે.",
          "importantPointsEn": [
            "Art. 371: Maharashtra & Gujarat (Governor’s special responsibility for establishment of separate development boards for Vidarbha, Marathwada, and the rest of Maharashtra; and Saurashtra, Kutch, and the rest of Gujarat).",
            "Key North-East & Other States: 371A (Nagaland — protects religious/social practices, customary law and ownership/transfer of land and resources, subject to constitutional conditions); 371B (Assam — committee of the Legislative Assembly for tribal areas); 371C (Manipur — Hill Areas Committee and special reporting); 371D (Andhra Pradesh & Telangana — equitable opportunities in public employment and education/local cadres); 371E (Parliament may establish a Central University in Andhra Pradesh); 371F (Sikkim — special provisions on its integration); 371G (Mizoram — protects religious/social practices, customary law and land ownership, subject to constitutional conditions); 371H (Arunachal Pradesh — Governor has special responsibility for law and order); 371I (Goa — Legislative Assembly shall consist of not less than 30 members); 371J (Karnataka — special development board, equitable opportunities in education and public employment, and reservation provisions for the Kalyana Karnataka region)."
          ],
          "importantPointsGu": [
            "અનુ. ૩૭૧: મહારાષ્ટ્ર અને ગુજરાત (વિદર્ભ, મરાઠવાડા અને બાકીનું મહારાષ્ટ્ર; તેમજ સૌરાષ્ટ્ર, કચ્છ અને બાકીનું ગુજરાત માટે અલગ વિકાસ બોર્ડ અંગે રાજ્યપાલની વિશેષ જવાબદારી).",
            "અન્ય રાજ્યો: ૩૭૧A (નાગાલેન્ડ — પરંપરાગત કાયદા, સામાજિક-ધાર્મિક રિવાજો અને જમીન/સંસાધનોનું રક્ષણ); ૩૭૧B (આસામ — આદિવાસી વિસ્તારો માટે વિધાનસભાની સમિતિ); ૩૭૧C (મણિપુર — પહાડી વિસ્તારોની સમિતિ); ૩૭૧D (આંધ્રપ્રદેશ/તેલંગાણા — જાહેર રોજગાર અને શિક્ષણમાં સમાન તકો/સ્થાનિક કેડર); ૩૭૧E (આંધ્રપ્રદેશમાં કેન્દ્રીય યુનિવર્સિટી સ્થાપવાની સંસદની સત્તા); ૩૭૧F (સિક્કિમ — ભારતમાં વિલીનીકરણ પછીની વિશેષ જોગવાઈઓ); ૩૭૧G (મિઝોરમ — પરંપરાગત કાયદા, સામાજિક-ધાર્મિક રિવાજો અને જમીનનું રક્ષણ); ૩૭૧H (અરુણાચલ — કાયદો અને વ્યવસ્થા અંગે રાજ્યપાલની વિશેષ જવાબદારી); ૩૭૧I (ગોવા — વિધાનસભામાં ઓછામાં ઓછા ૩૦ સભ્યો); ૩૭૧J (કર્ણાટક — કલ્યાણ કર્ણાટક માટે વિકાસ બોર્ડ, શિક્ષણ/જાહેર રોજગારમાં સમાન તકો અને અનામત)."
          ],
          "realLifeExampleEn": "Article 371J (98th Amendment, 2012) is the most recently added Article in the 371 series, creating a special development board for the Hyderabad-Karnataka (Kalyana-Karnataka) region.",
          "realLifeExampleGu": "અનુચ્છેદ ૩૭૧J (૯૮મો સુધારો, ૨૦૧૨) આ શ્રેણીમાં ઉમેરાયેલો સૌથી નવો અનુચ્છેદ છે.",
          "keyTerms": [
            "Art. 371 (Gujarat)",
            "371A Nagaland",
            "371F Sikkim",
            "371J Karnataka"
          ]
        }
      ],
      "summaryPointsEn": [
        "Art. 371–371J cover 12 states; Art. 371 covers Gujarat (Saurashtra, Kutch & the rest of Gujarat) and Maharashtra (Vidarbha, Marathwada & the rest of Maharashtra)."
      ],
      "summaryPointsGu": [
        "અનુ. ૩૭૧–૩૭૧J ૧૨ રાજ્યો માટે; અનુ. ૩૭૧ ગુજરાત (સૌરાષ્ટ્ર, કચ્છ અને બાકીનું ગુજરાત) અને મહારાષ્ટ્ર (વિદર્ભ, મરાઠવાડા અને બાકીનું મહારાષ્ટ્ર) માટે."
      ]
    },
    {
      "id": "polity-ch-41",
      "chapterNumber": 41,
      "partNumber": 7,
      "partTitleEn": "Part VII: Special Constitutional Provisions & Commissions",
      "partTitleGu": "ભાગ ૭: વિશેષ બંધારણીય જોગવાઈઓ અને આયોગો",
      "titleEn": "41. Official Language (Part XVII, Articles 343–351) & 8th Schedule",
      "titleGu": "૪૧. રાજભાષા (ભાગ ૧૭, અનુચ્છેદ ૩૪૩–૩૫૧) અને ૮મી અનુસૂચિ",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Prelims staple: Art. 343 (Hindi in Devanagari script), 8th Schedule 22 languages (originally 14; 21st Sindhi 1967; 71st Konkani/Manipuri/Nepali 1992; 92nd Bodo/Dogri/Maithili/Santhali 2003), and Classical Languages.",
      "examFocusGu": "પ્રિલિમ્સ માટે ખાસ: અનુ. ૩૪૩ (હિન્દી-દેવનાગરી), ૮મી અનુસૂચિમાં ૨૨ ભાષાઓ (મૂળ ૧૪ -> ૨૧મો સિંધી, ૭૧મો કોંકણી/મણિપુરી/નેપાળી, ૯૨મો બોડો/ડોગરી/મૈથિલી/સંથાલી) અને શાસ્ત્રીય ભાષાઓ.",
      "sections": [
        {
          "id": "polity-ch-41-s1",
          "headingEn": "41.1 Union, State & Court Languages + 22 Languages of 8th Schedule",
          "headingGu": "૪૧.૧ સંઘ, રાજ્ય અને કોર્ટની ભાષાઓ + ૮મી અનુસૂચિની ૨૨ ભાષાઓ",
          "simpleExplanationEn": "India has NO single \"National Language\" in the Constitution. Article 343 declares Hindi (in Devanagari script) as the Official Language of the Union, alongside English for official purposes. The 8th Schedule lists 22 Scheduled Languages (including Gujarati); it does not make all 22 languages Official Languages of the Union.",
          "simpleExplanationGu": "ભારતીય બંધારણમાં કોઈ \"રાષ્ટ્રભાષા\" નથી; અનુ. ૩૪૩ મુજબ દેવનાગરી લિપિમાં હિન્દી એ સંઘની \"રાજભાષા\" છે. ૮મી અનુસૂચિમાં ગુજરાતી સહિત ૨૨ અનુસૂચિત ભાષાઓ છે; આ બધી સંઘની રાજભાષાઓ નથી.",
          "importantPointsEn": [
            "Art. 343 & 345: Union Official Language = Hindi in Devanagari (Official Languages Act, 1963 continued English indefinitely). State Legislature may adopt any regional language (Gujarat adopted Gujarati).",
            "Art. 348: Supreme Court & High Court proceedings are in English (unless Parliament provides otherwise; Governor with President’s consent may authorize Hindi/state language in HC proceedings, NOT judgments without English translation).",
            "8th Schedule (14 -> 22 Languages): 21st Amend (1967) added Sindhi; 71st (1992) added Konkani, Manipuri, Nepali; 92nd (2003) added Bodo, Dogri, Maithili, Santhali; 96th (2011) renamed Oriya -> Odia.",
            "Classical Languages: Tamil (2004), Sanskrit (2005), Kannada & Telugu (2008), Malayalam (2013), Odia (2014), plus Marathi, Pali, Prakrit, Assamese, Bengali (approved in Oct 2024)."
          ],
          "importantPointsGu": [
            "અનુ. ૩૪૩ અને ૩૪૫: સંઘની રાજભાષા = હિન્દી (દેવનાગરી); ૧૯૬૩ ના કાયદાથી અંગ્રેજી ચાલુ. ગુજરાતની રાજભાષા = ગુજરાતી.",
            "અનુ. ૩૪૮: સુપ્રીમ કોર્ટ અને હાઈકોર્ટની કાર્યવાહી અંગ્રેજીમાં (સંસદ અન્યથા જોગવાઈ ન કરે ત્યાં સુધી); રાજ્યપાલ રાષ્ટ્રપતિની સંમતિથી હાઈકોર્ટની કાર્યવાહીમાં હિન્દી/રાજ્યની ભાષાને મંજૂરી આપી શકે, પરંતુ અંગ્રેજી અનુવાદ વિના ચુકાદા નહીં.",
            "૮મી અનુસૂચિ (મૂળ ૧૪ -> હાલ ૨૨): ૨૧મો સુધારો (સિંધી), ૭૧મો (કોંકણી, મણિપુરી, નેપાળી), ૯૨મો (બોડો, ડોગરી, મૈથિલી, સંથાલી), ૯૬મો (ઓડિયા નામ).",
            "શાસ્ત્રીય ભાષાઓ: તમિલ (૨૦૦૪), સંસ્કૃત (૨૦૦૫), કન્નડ અને તેલુગુ (૨૦૦૮), મલયાલમ (૨૦૧૩), ઓડિયા (૨૦૧૪), તથા ઓક્ટોબર ૨૦૨૪ માં મરાઠી, પાલી, પ્રાકૃત, આસામી અને બંગાળી."
          ],
          "realLifeExampleEn": "Because Gujarati is in the 8th Schedule, candidates can write the UPSC Civil Services Mains exam in Gujarati.",
          "realLifeExampleGu": "ગુજરાતી ૮મી અનુસૂચિમાં સામેલ હોવાથી વિદ્યાર્થીઓ UPSC મેઈન્સની પરીક્ષા ગુજરાતી ભાષામાં આપી શકે છે.",
          "keyTerms": [
            "Art. 343 Official Language",
            "22 Languages (8th Sched)",
            "Art. 348 Courts in English"
          ]
        }
      ],
      "summaryPointsEn": [
        "Art. 343: Hindi (Devanagari) Official Language; Art. 348: SC/HC in English; 8th Schedule: 22 languages."
      ],
      "summaryPointsGu": [
        "અનુ. ૩૪૩: હિન્દી રાજભાષા; અનુ. ૩૪૮: કોર્ટ અંગ્રેજીમાં; ૮મી અનુસૂચિ: ૨૨ ભાષાઓ."
      ]
    },
    {
      "id": "polity-ch-42",
      "chapterNumber": 42,
      "partNumber": 7,
      "partTitleEn": "Part VII: Special Constitutional Provisions & Commissions",
      "partTitleGu": "ભાગ ૭: વિશેષ બંધારણીય જોગવાઈઓ અને આયોગો",
      "titleEn": "42. Tribunals (Part XIVA) & Public Services (Part XIV)",
      "titleGu": "૪૨. ટ્રિબ્યુનલ્સ (ભાગ ૧૪A) અને જાહેર સેવાઓ (ભાગ ૧૪)",
      "readingTimeMinutes": 8,
      "status": "published",
      "examFocusEn": "Prelims facts: 42nd Amendment (1976) added Part XIVA (Art. 323A Administrative Tribunals — Parliament only; Art. 323B Other Tribunals), L. Chandra Kumar (1997), and Art. 311–312 (All-India Services).",
      "examFocusGu": "પ્રિલિમ્સ માટે: ૪૨મો સુધારો (૧૯૭૬) — ભાગ ૧૪A (અનુ. ૩૨૩A CAT, અનુ. ૩૨૩B), એલ. ચંદ્રકુમાર કેસ (૧૯૯૭), અને અનુ. ૩૧૧–૩૧૨.",
      "sections": [
        {
          "id": "polity-ch-42-s1",
          "headingEn": "42.1 Articles 323A, 323B & Civil Service Protections (Articles 308–314)",
          "headingGu": "૪૨.૧ અનુચ્છેદ ૩૨૩A, ૩૨૩B અને સિવિલ સેવા રક્ષણ (અનુ. ૩૦૮–૩૧૪)",
          "simpleExplanationEn": "To reduce court delays in service disputes, tax, and environmental matters, the 42nd Amendment (1976) added Part XIVA for Tribunals. Meanwhile, Articles 308–314 govern civil servants—protecting them from arbitrary dismissal (Art. 311) and allowing new All-India Services to be created on a Rajya Sabha resolution (Art. 312).",
          "simpleExplanationGu": "કોર્ટનું ભારણ ઘટાડવા ૪૨મા સુધારા (૧૯૭૬) થી ટ્રિબ્યુનલ્સ (ભાગ ૧૪A) ઉમેરાયું. જ્યારે અનુ. ૩૦૮–૩૧૪ સિવિલ સેવકોને રક્ષણ (અનુ. ૩૧૧) અને અખિલ ભારતીય સેવાઓ (અનુ. ૩૧૨) ની જોગવાઈ કરે છે.",
          "importantPointsEn": [
            "Art. 323A (Administrative Tribunals): Established ONLY by Parliament (e.g., CAT — 1985); covers public service recruitment & service conditions.",
            "Art. 323B (Other Tribunals): Can be established by BOTH Parliament & State Legislatures (tax, land reforms, elections, rent).",
            "L. Chandra Kumar Case (1997): SC ruled tribunal decisions ARE subject to High Court writ jurisdiction (Art. 226/227) — Judicial Review is Basic Structure.",
            "Art. 311 & 312: Civil servant cannot be dismissed by an authority subordinate to appointing authority + right to be heard (Art. 311). Rajya Sabha (2/3rd of members present and voting) may pass a resolution declaring it necessary in the national interest; Parliament may then create a new All-India Service by law under Art. 312. Art. 311(2) exceptions to the inquiry requirement: (a) dismissal/removal/reduction in rank on conduct leading to criminal conviction; (b) inquiry not reasonably practicable; or (c) President/Governor is satisfied that an inquiry is not expedient in the interest of State security. Also note Art. 309 (recruitment/service conditions), Art. 310 (pleasure doctrine), Art. 313 (transitional provisions), and note Art. 314 was repealed by the 28th Amendment, 1972."
          ],
          "importantPointsGu": [
            "અનુ. ૩૨૩A (વહીવટી ટ્રિબ્યુનલ — CAT ૧૯૮૫): માત્ર સંસદ જ સ્થાપી શકે.",
            "અનુ. ૩૨૩B (અન્ય ટ્રિબ્યુનલ્સ): સંસદ અને રાજ્ય વિધાનમંડળ બંને સ્થાપી શકે.",
            "એલ. ચંદ્રકુમાર કેસ (૧૯૯૭): ટ્રિબ્યુનલના નિર્ણયોને હાઈકોર્ટમાં પડકારી શકાય છે.",
            "અનુ. ૩૧૧ અને ૩૧૨: સિવિલ સેવકોને બરતરફી સામે રક્ષણ; રાજ્યસભા હાજર અને મતદાન કરતા સભ્યોના ૨/૩ બહુમતીથી રાષ્ટ્રીય હિતમાં ઠરાવ પસાર કરે છે; ત્યારબાદ સંસદ કાયદા દ્વારા અનુ. ૩૧૨ હેઠળ નવી અખિલ ભારતીય સેવા બનાવી શકે છે. અનુ. ૩૧૧(૨) હેઠળ તપાસની જરૂરિયાતના અપવાદ: (ક) ફોજદારી દોષસિદ્ધિ પર બરતરફી/દૂર કરવું/પદઘટાડો; (ખ) તપાસ કરવી વાજબી રીતે શક્ય ન હોય; અથવા (ગ) રાજ્યની સુરક્ષાના હિતમાં તપાસ કરવી યોગ્ય ન હોવાનું રાષ્ટ્રપતિ/રાજ્યપાલ માને. સાથે અનુ. ૩૦૯ (ભરતી અને સેવા શરતો), ૩૧૦ (પ્રસાદપર્યંત સિદ્ધાંત), ૩૧૩ (સંક્રમણ જોગવાઈ) પણ મહત્વપૂર્ણ છે; અનુ. ૩૧૪ ને ૨૮મા સુધારા, ૧૯૭૨ દ્વારા રદ કરવામાં આવ્યો."
          ],
          "realLifeExampleEn": "If an IAS or central government employee has a service/promotion dispute, they first approach the Central Administrative Tribunal (CAT) before going to the High Court.",
          "realLifeExampleGu": "કેન્દ્રીય કર્મચારી કે IAS અધિકારીના નોકરી સંબંધિત વિવાદો સૌપ્રથમ CAT (કેન્દ્રીય વહીવટી ટ્રિબ્યુનલ) માં જાય છે.",
          "keyTerms": [
            "42nd Amend (Part XIVA)",
            "323A vs 323B",
            "L. Chandra Kumar (1997)",
            "Art. 311–312"
          ]
        }
      ],
      "summaryPointsEn": [
        "323A (Parliament only) vs 323B (Parliament & States); L. Chandra Kumar (1997): High Court review applies; Art. 312: Rajya Sabha may pass a two-thirds (members present and voting) resolution declaring it necessary in the national interest, after which Parliament may create an All-India Service by law."
      ],
      "summaryPointsGu": [
        "૩૨૩A માત્ર સંસદ; ૩૨૩B બંને; એલ. ચંદ્રકુમાર: HC સમીક્ષા માન્ય."
      ]
    },
    {
      "id": "polity-ch-43",
      "chapterNumber": 43,
      "partNumber": 7,
      "partTitleEn": "Part VII: Special Constitutional Provisions & Commissions",
      "partTitleGu": "ભાગ ૭: વિશેષ બંધારણીય જોગવાઈઓ અને આયોગો",
      "titleEn": "43. Master Reference: All 12 Schedules & Key Constitutional Amendments",
      "titleGu": "૪૩. માસ્ટર રેફરન્સ: તમામ ૧૨ અનુસૂચિઓ અને મુખ્ય બંધારણીય સુધારા",
      "readingTimeMinutes": 12,
      "status": "published",
      "examFocusEn": "Must-revise before every Prelims: All 12 Schedules (1 to 12) + Top Constitutional Amendments (1st, 7th, 24th, 42nd, 44th, 52nd, 61st, 73rd, 74th, 86th, 91st, 97th, 101st, 102nd, 103rd, 104th, 105th, 106th).",
      "examFocusGu": "દરેક પ્રિલિમ્સ પહેલાં અવશ્ય વાંચવા જેવું: તમામ ૧૨ અનુસૂચિઓ અને મુખ્ય સુધારા (૧, ૭, ૨૪, ૪૨, ૪૪, ૫૨, ૬૧, ૭૩, ૭૪, ૮૬, ૯૧, ૧૦૧, ૧૦૨, ૧૦૩, ૧૦૪, ૧૦૫, ૧૦૬).",
      "sections": [
        {
          "id": "polity-ch-43-s1",
          "headingEn": "43.1 Key Constitutional Amendments At a Glance (1st to 106th)",
          "headingGu": "૪૩.૧ મુખ્ય બંધારણીય સુધારાઓ એક નજરમાં (૧લો થી ૧૦૬મો)",
          "simpleExplanationEn": "This final reference chapter puts every Schedule (1 to 12) and the most frequently tested Constitutional Amendments in one place for fast 5-minute revision before any UPSC or GPSC exam.",
          "simpleExplanationGu": "આ અંતિમ રેફરન્સ પ્રકરણમાં UPSC અને GPSC ની પરીક્ષા પહેલાં ઝડપી રિવિઝન માટે તમામ ૧૨ અનુસૂચિઓ અને મહત્વપૂર્ણ બંધારણીય સુધારાઓ એકસાથે આપેલા છે.",
          "importantPointsEn": [
            "1st (1951): Added 9th Schedule & Art. 15(4). 7th (1956): States Reorganisation (14 States, 6 UTs) & common Governor/HC.",
            "42nd (1976 — \"Mini Constitution\"): Added Socialist, Secular, Integrity to Preamble; Fundamental Duties (51A); inserted 3 new DPSPs (39A, 43A, 48A) & amended 39(f).",
            "44th (1978): Restored powers after Emergency; Right to Property moved to Art. 300A; Art. 20–21 non-suspendable; \"Armed Rebellion\".",
            "52nd (1985): 10th Schedule (Anti-Defection). 61st (1988): Voting age 21 -> 18. 73rd & 74th (1992): Panchayats & Municipalities.",
            "86th (2002): Art. 21A (Right to Education). 91st (2003): 15% cap on Ministers. 97th (2011): Co-operative Societies (Part IXB — struck down by SC in 2021 for single-state cooperatives; operative only for Multi-State Cooperative Societies and cooperative societies in Union Territories).",
            "101st (2016): GST & Art. 279A. 102nd (2018): NCBC (338B). 103rd (2019): 10% EWS. 104th (2019): Extended reservation for SCs and STs in Lok Sabha and State Legislative Assemblies for 10 years up to 25 January 2030 (amended Art. 334); discontinued nominated seats for Anglo-Indians in Lok Sabha and State Assemblies. 105th (2021): State OBC lists. 106th (2023): Nari Shakti Vandan — approximately one-third of seats in the Lok Sabha, State Legislative Assemblies and Delhi Legislative Assembly are reserved for women; this includes one-third of SC/ST-reserved seats for women belonging to those communities. It takes effect only after publication of the relevant figures from the first Census conducted after the Amendment and a delimitation exercise. Under Art. 334A, the reservation initially ceases after 15 years from commencement, subject to Parliament providing for its continuation by law; rotation takes effect after each subsequent delimitation as Parliament may determine. It does not apply to the Rajya Sabha or Legislative Councils."
          ],
          "importantPointsGu": [
            "૧લો (૧૯૫૧): ૯મી અનુસૂચિ અને અનુ. ૧૫(૪) ઉમેર્યા. ૭મો (૧૯૫૬): રાજ્ય પુનર્ગઠન (૧૪ રાજ્યો, ૬ UT) અને સંયુક્ત રાજ્યપાલ/હાઈકોર્ટની જોગવાઈ.",
            "૪૨મો (૧૯૭૬ — \"મિની બંધારણ\"): આમુખમાં સમાજવાદી, ધર્મનિરપેક્ષ અને અખંડિતતા શબ્દો ઉમેર્યા; મૂળભૂત ફરજો (૫૧A); ૩ નવા DPSP (૩૯A, ૪૩A, ૪૮A) ઉમેર્યા અને ૩૯(f) માં સુધારો કર્યો.",
            "૪૪મો (૧૯૭૮): કટોકટી પછી સત્તાઓ પુનઃસ્થાપિત; મિલકતનો અધિકાર અનુ. ૩૦૦A માં ખસેડ્યો; અનુ. ૨૦–૨૧ અમોકૂફ ન થઈ શકે; \"સશસ્ત્ર બળવો\" શબ્દ.",
            "૫૨મો (૧૯૮૫): ૧૦મી અનુસૂચિ (પક્ષપલટા વિરોધી કાયદો). ૬૧મો (૧૯૮૮): મતદાન ઉંમર ૨૧ -> ૧૮. ૭૩મો અને ૭૪મો (૧૯૯૨): પંચાયતો અને નગરપાલિકાઓ.",
            "૮૬મો (૨૦૦૨): અનુ. ૨૧A (શિક્ષણનો અધિકાર). ૯૧મો (૨૦૦૩): મંત્રીઓ પર ૧૫% મર્યાદા. ૯૭મો (૨૦૧૧): સહકારી મંડળીઓ (ભાગ ૯B — ૨૦૨૧ માં સુપ્રીમ કોર્ટે રાજ્ય સહકારી મંડળીઓ માટે રદ કર્યો; માત્ર મલ્ટી-સ્ટેટ સહકારી મંડળીઓ અને UTs માટે અમલી).",
            "૧૦૧મો (૨૦૧૬): GST. ૧૦૨મો (૨૦૧૮): NCBC. ૧૦૩મો (૨૦૧૯): ૧૦% EWS. ૧૦૪મો (૨૦૧૯): લોકસભા અને વિધાનસભાઓમાં SC/ST અનામત ૧૦ વર્ષ (૨૫ જાન્યુઆરી ૨૦૩૦ સુધી, અનુ. ૩૩૪ સુધારી) લંબાવી; એંગ્લો-ઈન્ડિયન બેઠકો સમાપ્ત કરી. ૧૦૫મો (૨૦૨૧): રાજ્ય OBC યાદી. ૧૦૬મો (૨૦૨૩): લોકસભા, રાજ્ય વિધાનસભા અને દિલ્હીની વિધાનસભામાં આશરે ૩૩% બેઠકો મહિલાઓ માટે અનામત; તેમાં SC/ST માટે અનામત બેઠકોમાંથી એક-તૃતીયાંશ મહિલાઓ માટેનો સમાવેશ થાય છે. પ્રથમ સુધારા-પછીની વસ્તીગણતરીના સંબંધિત આંકડા પ્રસિદ્ધ થયા બાદ સીમાંકન થયા પછી જ અમલ; અનુ. ૩૩૪A મુજબ શરૂઆતમાં ૧૫ વર્ષ માટે, પરંતુ સંસદ કાયદાથી સમયગાળો ચાલુ રાખી શકે છે; બેઠકોનું ફેરબદલ દરેક અનુગામી સીમાંકન પછી સંસદ કાયદાથી નક્કી કરે તેમ થશે. રાજ્યસભા અને વિધાન પરિષદમાં લાગુ પડતું નથી."
          ],
          "realLifeExampleEn": "Mnemonic for all 12 Schedules: \"TEARS OF OLD PM\" — Territories, Emoluments, Affirmations, Rajya Sabha, Scheduled Areas, Other Tribal Areas, Federal Lists, Official Languages, Land Reforms (9th), Defection (10th), Panchayats (11th), Municipalities (12th).",
          "realLifeExampleGu": "૧૨ અનુસૂચિઓ યાદ રાખવાની સરળ ટ્રિક: \"TEARS OF OLD PM\" — રાજ્યો, પગાર, શપથ, રાજ્યસભા, ૫મી-૬ઠ્ઠી અનુસૂચિ, ૭મી યાદીઓ, ૨૨ ભાષાઓ, ૯મી (જમીન સુધારા), ૧૦મી (પક્ષપલટો), ૧૧મી (પંચાયત), ૧૨મી (નગરપાલિકા).",
          "keyTerms": [
            "TEARS OF OLD PM (12 Schedules)",
            "42nd & 44th Amendments",
            "101st–106th Amendments"
          ]
        }
      ],
      "comparisonTable": {
        "titleEn": "All 12 Schedules of the Indian Constitution",
        "titleGu": "ભારતીય બંધારણની તમામ ૧૨ અનુસૂચિઓ",
        "headersEn": [
          "Schedule",
          "Subject Matter"
        ],
        "headersGu": [
          "અનુસૂચિ",
          "વિષય"
        ],
        "rowsEn": [
          [
            "1st Schedule",
            "Names of States & Union Territories and their territorial jurisdiction"
          ],
          [
            "2nd Schedule",
            "Emoluments, allowances & privileges (President, Governors, Speakers, Judges, CAG)"
          ],
          [
            "3rd Schedule",
            "Forms of Oaths and Affirmations"
          ],
          [
            "4th Schedule",
            "Allocation of seats in the Rajya Sabha to States and UTs"
          ],
          [
            "5th Schedule",
            "Administration & control of Scheduled Areas and Scheduled Tribes (10 states)"
          ],
          [
            "6th Schedule",
            "Administration of Tribal Areas in Assam, Meghalaya, Tripura & Mizoram (AMTM)"
          ],
          [
            "7th Schedule",
            "Division of powers: Union List (98), State List (59), Concurrent List (52) — older books quote 100 and 61 for the first two (pre-GST counting)"
          ],
          [
            "8th Schedule",
            "22 Scheduled Languages listed in the Eighth Schedule (they are not all Union Official Languages)"
          ],
          [
            "9th Schedule (1st Amend, 1951)",
            "Acts & regulations (originally land reforms) — post-April 24, 1973 open to review"
          ],
          [
            "10th Schedule (52nd Amend, 1985)",
            "Disqualification on ground of defection (Anti-Defection Law)"
          ],
          [
            "11th Schedule (73rd Amend, 1992)",
            "Powers, authority & responsibilities of Panchayats (29 matters)"
          ],
          [
            "12th Schedule (74th Amend, 1992)",
            "Powers, authority & responsibilities of Municipalities (18 matters)"
          ]
        ],
        "rowsGu": [
          [
            "૧લી અનુસૂચિ",
            "રાજ્યો અને કેન્દ્રશાસિત પ્રદેશોના નામ અને વિસ્તાર"
          ],
          [
            "૨જી અનુસૂચિ",
            "પગાર, ભથ્થાં અને વિશેષાધિકારો (રાષ્ટ્રપતિ, રાજ્યપાલ, જજ, CAG)"
          ],
          [
            "૩જી અનુસૂચિ",
            "શપથ અને પ્રતિજ્ઞાના નમૂના"
          ],
          [
            "૪થી અનુસૂચિ",
            "રાજ્યસભામાં રાજ્યો અને UT ની બેઠકોની ફાળવણી"
          ],
          [
            "૫મી અનુસૂચિ",
            "અનુસૂચિત વિસ્તારો અને આદિજાતિઓનો વહીવટ (૧૦ રાજ્યો)"
          ],
          [
            "૬ઠ્ઠી અનુસૂચિ",
            "આસામ, મેઘાલય, ત્રિપુરા અને મિઝોરમના આદિજાતિ વિસ્તારો"
          ],
          [
            "૭મી અનુસૂચિ",
            "સત્તા વિભાજન: સંઘ યાદી (૯૮), રાજ્ય યાદી (૫૯), સમવર્તી યાદી (૫૨) — જૂનાં પુસ્તકોમાં પ્રથમ બે માટે ૧૦૦ અને ૬૧ (GST પહેલાંની ગણતરી)"
          ],
          [
            "૮મી અનુસૂચિ",
            "બંધારણ દ્વારા માન્ય ૨૨ ભાષાઓ"
          ],
          [
            "૯મી અનુસૂચિ (૧લો સુધારો, ૧૯૫૧)",
            "જમીન સુધારણા અને અન્ય કાયદાઓ"
          ],
          [
            "૧૦મી અનુસૂચિ (૫૨મો સુધારો, ૧૯૮૫)",
            "પક્ષપલટા વિરોધી કાયદો"
          ],
          [
            "૧૧મી અનુસૂચિ (૭૩મો સુધારો, ૧૯૯૨)",
            "પંચાયતોની સત્તા અને ૨૯ વિષયો"
          ],
          [
            "૧૨મી અનુસૂચિ (૭૪મો સુધારો, ૧૯૯૨)",
            "નગરપાલિકાઓની સત્તા અને ૧૮ વિષયો"
          ]
        ]
      },
      "summaryPointsEn": [
        "Master all 12 Schedules (\"TEARS OF OLD PM\") and Amendments 1, 7, 24, 42, 44, 52, 61, 73, 74, 86, 91, 97, 101–106."
      ],
      "summaryPointsGu": [
        "તમામ ૧૨ અનુસૂચિઓ અને ૧–૧૦૬ સુધીના મુખ્ય બંધારણીય સુધારા પરીક્ષા માટે અત્યંત મહત્વપૂર્ણ છે."
      ]
    }
  ]
};