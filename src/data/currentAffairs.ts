import { CurrentAffairItem } from '@/types';

export interface CurrentAffairSource {
  id: string;
  name: string;
  purposeEn: string;
  purposeGu: string;
  url: string;
}

export const CURRENT_AFFAIRS_SOURCES: CurrentAffairSource[] = [
  {
    id: 'src-pib',
    name: 'PIB (Press Information Bureau)',
    purposeEn: 'Official Union Government decisions, Cabinet approvals, and national schemes',
    purposeGu: 'કેન્દ્ર સરકારના સત્તાવાર નિર્ણયો, કેબિનેટ મંજૂરીઓ અને રાષ્ટ્રીય યોજનાઓ',
    url: 'https://www.pib.gov.in/',
  },
  {
    id: 'src-prs',
    name: 'PRS Legislative Research',
    purposeEn: 'Parliamentary Bills, Acts, Standing Committee reports, and legislative analysis',
    purposeGu: 'સંસદીય ખરડા, કાયદાઓ, સ્થાયી સમિતિના અહેવાલો અને વિશ્લેષણ',
    url: 'https://prsindia.org/',
  },
  {
    id: 'src-rbi',
    name: 'RBI (Reserve Bank of India)',
    purposeEn: 'Monetary Policy Committee (MPC) decisions, banking regulation, and macroeconomy',
    purposeGu: 'નાણાકીય નીતિ સમિતિ (MPC) ના નિર્ણયો, બેંકિંગ નિયમન અને અર્થતંત્ર',
    url: 'https://www.rbi.org.in/',
  },
  {
    id: 'src-isro',
    name: 'ISRO (Indian Space Research Organisation)',
    purposeEn: 'Space missions, launch vehicles, satellite navigation, and space science',
    purposeGu: 'અવકાશ મિશન, પ્રક્ષેપણ યાનો, સેટેલાઇટ નેવિગેશન અને વિજ્ઞાન',
    url: 'https://www.isro.gov.in/',
  },
  {
    id: 'src-guj',
    name: 'Gujarat Government Portal',
    purposeEn: 'State Cabinet decisions, Gujarat policies, industrial hubs, and welfare schemes',
    purposeGu: 'રાજ્ય કેબિનેટ નિર્ણયો, ગુજરાતની નીતિઓ, ઔદ્યોગિક કેન્દ્રો અને કલ્યાણ યોજનાઓ',
    url: 'https://gujaratindia.gov.in/',
  },
  {
    id: 'src-gpsc',
    name: 'GPSC Official Portal',
    purposeEn: 'Official examination notifications, syllabus updates, and exam calendar',
    purposeGu: 'અધિકૃત પરીક્ષા જાહેરાતો, અભ્યાસક્રમ અપડેટ્સ અને પરીક્ષા કેલેન્ડર',
    url: 'https://gpsc.gujarat.gov.in/',
  },
  {
    id: 'src-upsc',
    name: 'UPSC Official Portal',
    purposeEn: 'Civil Services Examination notifications, annual reports, and official guidelines',
    purposeGu: 'સિવિલ સર્વિસીસ પરીક્ષા જાહેરાતો, વાર્ષિક અહેવાલો અને સત્તાવાર માર્ગદર્શિકા',
    url: 'https://upsc.gov.in/',
  },
];

export interface MonthArchiveMeta {
  key: string; // '2026-12'
  labelEn: string;
  labelGu: string;
  themeEn: string;
  themeGu: string;
}

export const CURRENT_AFFAIRS_MONTHS: MonthArchiveMeta[] = [
  { key: '2026-12', labelEn: 'December 2026', labelGu: 'ડિસેમ્બર ૨૦૨૬', themeEn: 'Monetary Policy, GIFT IFSC & Space Tech', themeGu: 'નાણાકીય નીતિ, ગિફ્ટ સિટી અને અવકાશ વિજ્ઞાન' },
  { key: '2026-11', labelEn: 'November 2026', labelGu: 'નવેમ્બર ૨૦૨૬', themeEn: 'Constitutional Bench, Parliament & COP Climate', themeGu: 'બંધારણીય પીઠ, સંસદ અને આબોહવા સંમેલન' },
  { key: '2026-10', labelEn: 'October 2026', labelGu: 'ઓક્ટોબર ૨૦૨૬', themeEn: 'Maritime Heritage, Semiconductor & Global Summits', themeGu: 'દરિયાઈ વારસો, સેમિકન્ડક્ટર અને વૈશ્વિક શિખર સંમેલન' },
  { key: '2026-09', labelEn: 'September 2026', labelGu: 'સપ્ટેમ્બર ૨૦૨૬', themeEn: 'Green Hydrogen, Federalism & Digital Public Infrastructure', themeGu: 'ગ્રીન હાઇડ્રોજન, સંઘવાદ અને ડિજિટલ ઇન્ફ્રાસ્ટ્રક્ચર' },
  { key: '2026-08', labelEn: 'August 2026', labelGu: 'ઓગસ્ટ ૨૦૨૬', themeEn: 'Independence Day Initiatives & Bio-Economy', themeGu: 'સ્વતંત્રતા દિવસની પહેલો અને બાયો-ઇકોનોમી' },
  { key: '2026-07', labelEn: 'July 2026', labelGu: 'જુલાઈ ૨૦૨૬', themeEn: 'Union Budget, Fiscal Glide Path & Gujarat Schemes', themeGu: 'કેન્દ્રીય બજેટ, રાજકોષીય નીતિ અને ગુજરાત યોજનાઓ' },
  { key: '2026-06', labelEn: 'June 2026', labelGu: 'જૂન ૨૦૨૬', themeEn: 'Environment, Ramsar Wetlands & Defence Tech', themeGu: 'પર્યાવરણ, રામસર સ્થળો અને સંરક્ષણ ટેકનોલોજી' },
  { key: '2026-05', labelEn: 'May 2026', labelGu: 'મે ૨૦૨૬', themeEn: 'Judicial Reforms, AI Governance & Trade', themeGu: 'ન્યાયિક સુધારા, AI શાસન અને વેપાર' },
  { key: '2026-04', labelEn: 'April 2026', labelGu: 'એપ્રિલ ૨૦૨૬', themeEn: 'Panchayati Raj, Cooperatives & Blue Economy', themeGu: 'પંચાયતી રાજ, સહકારી ક્ષેત્ર અને બ્લુ ઇકોનોમી' },
  { key: '2026-03', labelEn: 'March 2026', labelGu: 'માર્ચ ૨૦૨૬', themeEn: 'Women Empowerment, Energy Transition & Culture', themeGu: 'મહિલા સશક્તિકરણ, ઊર્જા સંક્રમણ અને સંસ્કૃતિ' },
  { key: '2026-02', labelEn: 'February 2026', labelGu: 'ફેબ્રુઆરી ૨૦૨૬', themeEn: 'Economic Survey, Agriculture & Urban Mobility', themeGu: 'આર્થિક સર્વેક્ષણ, કૃષિ અને શહેરી પરિવહન' },
  { key: '2026-01', labelEn: 'January 2026', labelGu: 'જાન્યુઆરી ૨૦૨૬', themeEn: 'Republic Day, Constitutional Values & Foreign Policy', themeGu: 'પ્રજાસત્તાક દિવસ, બંધારણીય મૂલ્યો અને વિદેશ નીતિ' },
];

export const CURRENT_AFFAIRS: CurrentAffairItem[] = [
  {
    id: 'ca-2026-12-rbi-mpc',
    date: '01 Dec 2026',
    isoDate: '2026-12-01',
    monthKey: '2026-12',
    monthLabelEn: 'December 2026',
    monthLabelGu: 'ડિસેમ્બર ૨૦૨૬',
    category: 'national',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-3',
    headlineEn: 'RBI Monetary Policy: Repo Rate, Inflation Targeting & Liquidity Stance',
    headlineGu: 'RBI નાણાકીય નીતિ: રેપો રેટ, ફુગાવાનું લક્ષ્ય અને તરલતા (Liquidity) વલણ',
    topicTagEn: 'Indian Economy -> Monetary Policy & Banking Regulation',
    topicTagGu: 'ભારતીય અર્થતંત્ર -> નાણાકીય નીતિ અને બેંકિંગ નિયમન',
    whatHappenedEn:
      'The Reserve Bank of India’s Monetary Policy Committee (MPC) reviewed the bi-monthly policy rate, maintaining a calibrated balance between CPI inflation control (4% target) and sustaining India’s GDP growth momentum.',
    whatHappenedGu:
      'ભારતીય રિઝર્વ બેંક (RBI) ની નાણાકીય નીતિ સમિતિ (MPC) એ દ્વિ-માસિક નીતિગત દરની સમીક્ષા કરી, જેમાં CPI ફુગાવાને ૪% ના લક્ષ્ય પર નિયંત્રિત રાખવા અને ભારતના GDP વિકાસ દરને જાળવી રાખવા વચ્ચે સંતુલન સાધવામાં આવ્યું.',
    whyInNewsEn:
      'Food price volatility, global crude oil fluctuations, and strong domestic credit demand required the MPC to evaluate whether to adjust the policy repo rate and Cash Reserve Ratio (CRR) to manage systemic liquidity.',
    whyInNewsGu:
      'ખાદ્ય ચીજવસ્તુઓના ભાવમાં વધઘટ, વૈશ્વિક ક્રૂડ ઓઇલના ભાવની અનિશ્ચિતતા અને સ્થાનિક ધિરાણ માંગને કારણે MPC એ સિસ્ટમમાં તરલતા (Liquidity) મેનેજ કરવા રેપો રેટ અને CRR અંગે નિર્ણય લેવો જરૂરી બન્યો.',
    detailedExplanationEn:
      'Under the Flexible Inflation Targeting (FIT) framework adopted in 2016, the RBI Act, 1934 (Section 45ZB) mandates a 6-member MPC to maintain CPI headline inflation at 4% within a tolerance band of +/- 2% (i.e., 2% to 6%). The Repo Rate is the rate at which the RBI lends short-term funds to commercial banks against government securities (LAF). When inflation rises above comfort levels, tightening or holding rates elevated raises borrowing costs, moderating aggregate demand. Conversely, CRR adjustments directly alter the lendable liquidity base of scheduled commercial banks.',
    detailedExplanationGu:
      '૨૦૧૬ માં અપનાવવામાં આવેલા ફ્લેક્સિબલ ઇન્ફ્લેશન ટાર્ગેટિંગ (FIT) માળખા હેઠળ, RBI અધિનિયમ ૧૯૩૪ (કલમ 45ZB) મુજબ ૬-સભ્યોની MPC ને CPI ફુગાવો ૪% (+/- ૨%, એટલે કે ૨% થી ૬% ની વચ્ચે) જાળવવાની જવાબદારી સોંપવામાં આવી છે. રેપો રેટ એ દર છે જેના પર RBI સરકારી જામીનગીરીઓ (G-Secs) સામે વાણિજ્યિક બેંકોને ટૂંકા ગાળાનું ધિરાણ આપે છે. રેપો રેટ ઊંચો રાખવાથી ધિરાણ મોંઘું બને છે અને ફુગાવો કાબૂમાં આવે છે, જ્યારે CRR માં ફેરફાર બેંકોની તરલતા પર સીધી અસર કરે છે.',
    importantFactsEn: [
      'MPC Composition: 6 members (3 RBI officials including the Governor as ex-officio Chairperson + 3 Central Government nominees appointed for 4 years).',
      'Casting Vote: In case of a tie, the RBI Governor exercises a second or casting vote.',
      'Inflation Target: 4% CPI (Combined) with a tolerance band of 2% to 6%, set by the Government of India in consultation with RBI every 5 years.',
      'Policy Corridor: Standing Deposit Facility (SDF) forms the floor and Marginal Standing Facility (MSF) / Bank Rate forms the ceiling around the Repo Rate.',
    ],
    importantFactsGu: [
      'MPC ની રચના: કુલ ૬ સભ્યો (RBI ગવર્નર સહિત ૩ RBI અધિકારીઓ + કેન્દ્ર સરકાર દ્વારા ૪ વર્ષ માટે નિયુક્ત ૩ બાહ્ય સભ્યો).',
      'નિર્ણાયક મત (Casting Vote): મત સરખા થાય ત્યારે RBI ગવર્નર પાસે બીજો એટલે કે નિર્ણાયક મત આપવાનો અધિકાર છે.',
      'ફુગાવાનું લક્ષ્ય: ભારત સરકાર દ્વારા દર ૫ વર્ષે RBI ના પરામર્શથી ૪% CPI (મહત્તમ ૬%, લઘુત્તમ ૨%) નક્કી કરાય છે.',
      'પોલિસી કોરિડોર: SDF નીચલી સપાટી (Floor) અને MSF / બેંક રેટ ઉપલી સપાટી (Ceiling) તરીકે કાર્ય કરે છે.',
    ],
    staticGkConnectionEn:
      'Monetary Policy Tools (Quantitative: Repo, Reverse Repo, SDF, MSF, CRR, SLR, OMO; Qualitative: Moral Suasion, Margin Requirements) and Urjit Patel Committee recommendations.',
    staticGkConnectionGu:
      'નાણાકીય નીતિના સાધનો (જથ્થાત્મક: રેપો, રિવર્સ રેપો, SDF, MSF, CRR, SLR, OMO; ગુણાત્મક: નૈતિક સમજાવટ, માર્જિન જરૂરિયાત) અને ઉર્જિત પટેલ સમિતિની ભલામણો.',
    relatedBookNameEn: 'Sankalp Indian Economy -> Monetary Policy & Banking',
    relatedBookNameGu: 'સંકલ્પ ભારતીય અર્થતંત્ર -> નાણાકીય નીતિ અને બેંકિંગ',
    gpscRelevanceEn:
      'GPSC Class 1/2 Prelims frequently asks factual questions on MPC composition, Section 45ZB of the RBI Act, CRR vs SLR differences, and SDF/MSF definitions. Relevant for GS-3 Economic Planning & Banking.',
    gpscRelevanceGu:
      'GPSC વર્ગ ૧/૨ પ્રિલિમ્સમાં MPC ની રચના, RBI એક્ટ કલમ 45ZB, CRR વિરુદ્ધ SLR અને SDF/MSF વિશે સીધા પ્રશ્નો પૂછાય છે. મેઈન્સ GS-3 અર્થતંત્ર માટે અત્યંત મહત્વપૂર્ણ.',
    upscRelevanceEn:
      'UPSC GS Paper III (Indian Economy: Inclusive growth, monetary transmission, inflation management) and Prelims Economy section on RBI instruments and CPI vs WPI.',
    upscRelevanceGu:
      'UPSC GS પેપર-૩ (ભારતીય અર્થતંત્ર: નાણાકીય પ્રસારણ, ફુગાવાનું સંચાલન) અને પ્રિલિમ્સમાં RBI ના સાધનો તથા CPI વિરુદ્ધ WPI ના પ્રશ્નો.',
    prelimsMcqs: [
      {
        id: 'mcq-rbi-1',
        questionEn:
          'With reference to the Monetary Policy Committee (MPC) of India, consider the following statements:\n1. It was given statutory backing by amending the RBI Act, 1934.\n2. It consists of 6 members where all members are nominated by the Central Government.\n3. The RBI Governor does not have a casting vote in case of a tie.\nWhich of the statements given above is/are correct?',
        questionGu:
          'ભારતની નાણાકીય નીતિ સમિતિ (MPC) ના સંદર્ભમાં નીચેના વિધાનો ધ્યાને લો:\n૧. RBI અધિનિયમ, ૧૯૩૪ માં સુધારો કરીને તેને વૈધાનિક દરજ્જો આપવામાં આવ્યો હતો.\n૨. તેમાં ૬ સભ્યો હોય છે અને તમામ સભ્યોની નિમણૂક કેન્દ્ર સરકાર દ્વારા કરવામાં આવે છે.\n૩. સમાન મતના કિસ્સામાં RBI ગવર્નર પાસે નિર્ણાયક મત (Casting vote) હોતો નથી.\nઉપર્યુક્ત પૈકી કયું/કયા વિધાન સાચું/સાચાં છે?',
        options: [
          { id: 'a', textEn: '1 only', textGu: 'માત્ર ૧', isCorrect: true },
          { id: 'b', textEn: '1 and 2 only', textGu: 'માત્ર ૧ અને ૨', isCorrect: false },
          { id: 'c', textEn: '2 and 3 only', textGu: 'માત્ર ૨ અને ૩', isCorrect: false },
          { id: 'd', textEn: '1, 2 and 3', textGu: '૧, ૨ અને ૩ તમામ', isCorrect: false },
        ],
        explanationEn:
          'Statement 1 is correct (Finance Act 2016 amended RBI Act, 1934). Statement 2 is incorrect because 3 members are from RBI and 3 are nominated by the Central Government. Statement 3 is incorrect because the RBI Governor holds a casting vote in the event of a tie.',
        explanationGu:
          'વિધાન ૧ સાચું છે (નાણા અધિનિયમ ૨૦૧૬ દ્વારા RBI એક્ટ, ૧૯૩૪ માં સુધારો કરાયો). વિધાન ૨ ખોટું છે કારણ કે ૩ સભ્યો RBI ના અને ૩ કેન્દ્ર સરકાર દ્વારા નિયુક્ત હોય છે. વિધાન ૩ ખોટું છે કારણ કે ટાઈ પડે ત્યારે ગવર્નર પાસે નિર્ણાયક મત હોય છે.',
      },
    ],
    mainsQuestionEn:
      '"Flexible Inflation Targeting has anchored inflationary expectations in India, yet supply-side food shocks continue to challenge monetary policy transmission." Discuss with reference to RBI’s recent policy stance. (250 words)',
    mainsQuestionGu:
      '"ફ્લેક્સિબલ ઇન્ફ્લેશન ટાર્ગેટિંગે ભારતમાં ફુગાવાની અપેક્ષાઓને સ્થિર કરી છે, પરંતુ પુરવઠા-પક્ષના ખાદ્ય ફુગાવાના આંચકાઓ હજુ પણ નાણાકીય નીતિના પ્રસારણને પડકારે છે." RBI ના તાજેતરના નીતિગત વલણના સંદર્ભમાં ચર્ચા કરો. (૨૫૦ શબ્દો)',
    mainsHintsEn: 'Structure: Define FIT (2016) -> Achievements in core inflation -> Supply-side constraints (monsoon, MSP, global logistics) -> Coordination between Fiscal & Monetary policy.',
    mainsHintsGu: 'માળખું: FIT (૨૦૧૬) ની વ્યાખ્યા -> કોર ફુગાવામાં સફળતા -> પુરવઠા-પક્ષની મર્યાદાઓ -> રાજકોષીય અને નાણાકીય નીતિ વચ્ચે સંકલન.',
    sourceName: 'RBI (Reserve Bank of India)',
    sourceUrl: 'https://www.rbi.org.in/',
  },
  {
    id: 'ca-2026-12-gift-ifsc',
    date: '01 Dec 2026',
    isoDate: '2026-12-01',
    monthKey: '2026-12',
    monthLabelEn: 'December 2026',
    monthLabelGu: 'ડિસેમ્બર ૨૦૨૬',
    category: 'gujarat',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-3',
    headlineEn: 'GIFT City IFSC: Direct Foreign Listing & Sustainable Finance Hub Expansion',
    headlineGu: 'ગિફ્ટ સિટી (GIFT IFSC): ડાયરેક્ટ ફોરેન લિસ્ટિંગ અને ગ્રીન ફાઇનાન્સ હબનો વિસ્તાર',
    topicTagEn: 'Gujarat Economy -> GIFT City & International Financial Services',
    topicTagGu: 'ગુજરાતનું અર્થતંત્ર -> ગિફ્ટ સિટી અને આંતરરાષ્ટ્રીય નાણાકીય સેવાઓ',
    whatHappenedEn:
      'The International Financial Services Centres Authority (IFSCA) operationalised expanded direct listing and sustainable finance norms at GIFT City, Gandhinagar, enabling Indian companies and green bond issuers to tap global institutional capital.',
    whatHappenedGu:
      'ઇન્ટરનેશનલ ફાઇનાન્સિયલ સર્વિસીસ સેન્ટર્સ ઓથોરિટી (IFSCA) દ્વારા ગાંધીનગર સ્થિત ગિફ્ટ સિટીમાં ભારતીય કંપનીઓ માટે ડાયરેક્ટ લિસ્ટિંગ અને ગ્રીન બોન્ડ ઇશ્યૂ કરવાના વિસ્તૃત નિયમો અમલી બનાવવામાં આવ્યા.',
    whyInNewsEn:
      'To position Gujarat as an international financial hub competing with Singapore and Dubai, reducing India’s dependence on offshore centres for dollar-denominated capital raising, aircraft leasing, and fintech testing.',
    whyInNewsGu:
      'સિંગાપોર અને દુબઈની સમકક્ષ ગુજરાતને વૈશ્વિક નાણાકીય કેન્દ્ર બનાવવા અને વિદેશી મૂડી એકત્ર કરવા, એરક્રાફ્ટ લીઝિંગ તથા ફિનટેક સેવાઓ માટે વિદેશી કેન્દ્રો પરની નિર્ભરતા ઘટાડવા.',
    detailedExplanationEn:
      'GIFT City (Gujarat International Finance Tec-City) is India’s first operational International Financial Services Centre (IFSC) set up under the SEZ Act, 2005. Under FEMA regulations, an IFSC is treated as a foreign territory for currency and financial transactions, enabling transactions in freely convertible foreign currencies. Established under the IFSCA Act, 2019 (headquartered in Gandhinagar), IFSCA acts as a unified regulator combining the powers of RBI, SEBI, IRDAI, and PFRDA within IFSCs.',
    detailedExplanationGu:
      'ગિફ્ટ સિટી (GIFT City) એ SEZ અધિનિયમ, ૨૦૦૫ હેઠળ સ્થપાયેલું ભારતનું પ્રથમ કાર્યરત આંતરરાષ્ટ્રીય નાણાકીય સેવા કેન્દ્ર (IFSC) છે. FEMA ના નિયમો હેઠળ તેને વિદેશી નાણાકીય ક્ષેત્ર તરીકે ગણવામાં આવે છે. IFSCA અધિનિયમ, ૨૦૧૯ હેઠળ ગાંધીનગરમાં મુખ્ય મથક સાથે સ્થપાયેલ IFSCA, IFSC ની અંદર RBI, SEBI, IRDAI અને PFRDA ની સંયુક્ત સત્તાઓ ધરાવતું એકીકૃત નિયમનકાર છે.',
    importantFactsEn: [
      'Location: Gandhinagar, Gujarat (between Ahmedabad and Gandhinagar along the Sabarmati river).',
      'Statutory Regulator: IFSCA (established April 2020 under IFSCA Act, 2019), headquartered in GIFT City.',
      'Unified Mandate: Replaces multiple domestic regulators (RBI, SEBI, IRDAI, PFRDA) inside the IFSC.',
      'Key Ecosystems: International Bullion Exchange (IIBX), Aircraft & Ship Leasing, FinTech Regulatory Sandbox, Foreign Universities.',
    ],
    importantFactsGu: [
      'સ્થળ: ગાંધીનગર, ગુજરાત (સાબરમતી નદીના કાંઠે અમદાવાદ અને ગાંધીનગર વચ્ચે).',
      'વૈધાનિક નિયમનકાર: IFSCA (IFSCA એક્ટ, ૨૦૧૯ હેઠળ એપ્રિલ ૨૦૨૦ માં સ્થાપિત), મુખ્ય મથક: ગિફ્ટ સિટી.',
      'એકીકૃત સત્તા: IFSC ની અંદર RBI, SEBI, IRDAI અને PFRDA ના બદલે એકમાત્ર નિયમનકાર.',
      'મુખ્ય પ્રવૃત્તિઓ: ઇન્ટરનેશનલ બુલિયન એક્સચેન્જ (IIBX), એરક્રાફ્ટ લીઝિંગ, ફિનટેક સેન્ડબોક્સ અને વિદેશી યુનિવર્સિટી કેમ્પસ.',
    ],
    staticGkConnectionEn:
      'Special Economic Zones (SEZ Act, 2005), Foreign Exchange Management Act (FEMA, 1999), Financial Sector Regulators in India.',
    staticGkConnectionGu:
      'વિશેષ આર્થિક ક્ષેત્ર (SEZ એક્ટ, ૨૦૦૫), વિદેશી હૂંડિયામણ વ્યવસ્થાપન અધિનિયમ (FEMA, ૧૯૯૯), ભારતના નાણાકીય નિયમનકારો.',
    relatedBookNameEn: 'Sankalp Indian Economy -> Gujarat Industrial & Financial Hubs',
    relatedBookNameGu: 'સંકલ્પ ભારતીય અર્થતંત્ર -> ગુજરાતના ઔદ્યોગિક અને નાણાકીય કેન્દ્રો',
    gpscRelevanceEn:
      'High-priority Gujarat-specific economy topic for GPSC Class 1/2 Prelims and Mains (GS-3): IFSCA headquarters, IIBX, and Gujarat’s role in financial services.',
    gpscRelevanceGu:
      'GPSC વર્ગ ૧/૨ પ્રિલિમ્સ અને મેઈન્સ (GS-3) માટે અત્યંત મહત્વપૂર્ણ ગુજરાત-કેન્દ્રિત વિષય: IFSCA નું મુખ્ય મથક, IIBX અને ગુજરાતની નાણાકીય ભૂમિકા.',
    upscRelevanceEn:
      'UPSC GS Paper III (Mobilisation of resources, capital markets, financial inclusion & Ease of Doing Business).',
    upscRelevanceGu:
      'UPSC GS પેપર-૩ (સંસાધનોનું એકત્રીકરણ, મૂડી બજાર અને વેપાર કરવાની સરળતા).',
    prelimsMcqs: [
      {
        id: 'mcq-gift-1',
        questionEn:
          'Which of the following statements is/are correct regarding the International Financial Services Centres Authority (IFSCA)?\n1. It is headquartered in Mumbai.\n2. It serves as a unified regulator combining powers of RBI, SEBI, IRDAI, and PFRDA for IFSCs in India.\nSelect the correct answer:',
        questionGu:
          'ઇન્ટરનેશનલ ફાઇનાન્સિયલ સર્વિસીસ સેન્ટર્સ ઓથોરિટી (IFSCA) અંગે નીચેના પૈકી કયું વિધાન સાચું છે?\n૧. તેનું મુખ્ય મથક મુંબઈ ખાતે આવેલું છે.\n૨. તે ભારતમાં IFSC માટે RBI, SEBI, IRDAI અને PFRDA ની સત્તાઓ ધરાવતું સંયુક્ત નિયમનકાર છે.\nસાચો વિકલ્પ પસંદ કરો:',
        options: [
          { id: 'a', textEn: '1 only', textGu: 'માત્ર ૧', isCorrect: false },
          { id: 'b', textEn: '2 only', textGu: 'માત્ર ૨', isCorrect: true },
          { id: 'c', textEn: 'Both 1 and 2', textGu: '૧ અને ૨ બંને', isCorrect: false },
          { id: 'd', textEn: 'Neither 1 nor 2', textGu: '૧ કે ૨ પૈકી એક પણ નહીં', isCorrect: false },
        ],
        explanationEn:
          'Statement 1 is incorrect because IFSCA is headquartered in GIFT City, Gandhinagar (Gujarat), not Mumbai. Statement 2 is correct under the IFSCA Act, 2019.',
        explanationGu:
          'વિધાન ૧ ખોટું છે કારણ કે IFSCA નું મુખ્ય મથક ગિફ્ટ સિટી, ગાંધીનગર (ગુજરાત) ખાતે છે, મુંબઈમાં નહીં. વિધાન ૨ સાચું છે.',
      },
    ],
    mainsQuestionEn:
      'Evaluate how GIFT City IFSC in Gujarat can reduce India’s reliance on offshore financial hubs and accelerate green capital mobilisation. (150 words)',
    mainsQuestionGu:
      'ગુજરાતનું ગિફ્ટ સિટી IFSC વિદેશી નાણાકીય કેન્દ્રો પર ભારતની નિર્ભરતા ઘટાડવામાં અને ગ્રીન મૂડી એકત્ર કરવામાં કેવી રીતે મદદરૂપ થઈ શકે તેનું મૂલ્યાંકન કરો. (૧૫૦ શબ્દો)',
    sourceName: 'Gujarat Government Portal & PIB',
    sourceUrl: 'https://gujaratindia.gov.in/',
  },
  {
    id: 'ca-2026-12-isro-gaganyaan',
    date: '01 Dec 2026',
    isoDate: '2026-12-01',
    monthKey: '2026-12',
    monthLabelEn: 'December 2026',
    monthLabelGu: 'ડિસેમ્બર ૨૦૨૬',
    category: 'science_tech',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-3',
    headlineEn: 'ISRO Gaganyaan & Next-Gen Launch Vehicle (NGLV) Milestones',
    headlineGu: 'ISRO ગગનયાન મિશન અને નેક્સ્ટ-જનરેશન લોન્ચ વ્હીકલ (NGLV) ની પ્રગતિ',
    topicTagEn: 'Science & Technology -> Indian Space Programme & Launch Vehicles',
    topicTagGu: 'વિજ્ઞાન અને ટેકનોલોજી -> ભારતીય અવકાશ કાર્યક્રમ અને પ્રક્ષેપણ યાનો',
    whatHappenedEn:
      'ISRO completed critical human-rated environmental control and crew escape validation milestones for the Gaganyaan programme alongside advancing the reusable Next-Generation Launch Vehicle (NGLV - Soorya) architecture.',
    whatHappenedGu:
      'ISRO એ ગગનયાન માનવ અવકાશ મિશન માટે હ્યુમન-રેટેડ ક્રૂ એસ્કેપ સિસ્ટમ અને પર્યાવરણીય નિયંત્રણ પરીક્ષણો પૂર્ણ કર્યા, તેમજ પુનઃઉપયોગી NGLV (સૂર્ય) રોકેટની કામગીરી આગળ વધારી.',
    whyInNewsEn:
      'India aims to achieve indigenous human spaceflight capability (Gaganyaan), establish the Bharatiya Antariksh Station (BAS) by 2035, and land an Indian astronaut on the Moon by 2040.',
    whyInNewsGu:
      'ભારત સ્વદેશી માનવ અવકાશ ઉડાન ક્ષમતા (ગગનયાન) હાંસલ કરવા, ૨૦૩૫ સુધીમાં ભારતીય અંતરિક્ષ સ્ટેશન (BAS) સ્થાપવા અને ૨૦૪૦ સુધીમાં ચંદ્ર પર ભારતીય અવકાશયાત્રી મોકલવા તરફ આગળ વધી રહ્યું છે.',
    detailedExplanationEn:
      'Gaganyaan uses a human-rated version of the LVM3 (HLVM3) rocket, equipped with a Crew Escape System (CES) and an Orbital Module comprising a Crew Module (CM) and Service Module (SM). Before crewed flight, uncrewed test flights carrying the humanoid robot Vyommitra validate life-support systems (ECLSS). Meanwhile, NGLV uses semi-cryogenic propulsion (LOX-Methane) with reusable booster recovery, tripling payload capacity to Low Earth Orbit compared to LVM3.',
    detailedExplanationGu:
      'ગગનયાન મિશનમાં LVM3 ના હ્યુમન-રેટેડ વર્ઝન (HLVM3) નો ઉપયોગ થાય છે, જેમાં ક્રૂ એસ્કેપ સિસ્ટમ (CES) અને ઓર્બિટલ મોડ્યુલ (ક્રૂ મોડ્યુલ + સર્વિસ મોડ્યુલ) હોય છે. માનવ ઉડાન પહેલાં વ્યૉમમિત્ર (Vyommitra) નામના હ્યુમનોઇડ રોબોટ સાથે માનવરહિત પરીક્ષણ ઉડાન યોજાય છે. બીજી તરફ NGLV રોકેટમાં પુનઃઉપયોગી બૂસ્ટર અને LOX-મિથેન એન્જિનનો ઉપયોગ થશે.',
    importantFactsEn: [
      'Launch Vehicle for Gaganyaan: Human-Rated LVM3 (HLVM3) — 3-stage rocket (Solid S200, Liquid L110, Cryogenic C25).',
      'Target Orbit: Low Earth Orbit (LEO) at ~400 km altitude for a 3-day mission.',
      'Uncrewed Precursor: Vyommitra (half-humanoid AI robot) built by ISRO Inertial Systems Unit.',
      'Space Vision 2047: Bharatiya Antariksh Station (BAS) by 2035 and Indian Moon Landing by 2040.',
    ],
    importantFactsGu: [
      'ગગનયાન પ્રક્ષેપણ યાન: હ્યુમન-રેટેડ LVM3 (HLVM3) — ૩ તબક્કાનું રોકેટ (સોલિડ, લિક્વિડ અને ક્રાયોજેનિક).',
      'લક્ષ્ય ભ્રમણકક્ષા: પૃથ્વીની નીચલી ભ્રમણકક્ષા (LEO) આશરે ૪૦૦ કિમી ઊંચાઈ પર ૩ દિવસનું મિશન.',
      'માનવરહિત પરીક્ષણ: વ્યૉમમિત્ર (Vyommitra) — ISRO દ્વારા નિર્મિત હ્યુમનોઇડ રોબોટ.',
      'સ્પેસ વિઝન ૨૦૪૭: ૨૦૩૫ સુધીમાં ભારતીય અંતરિક્ષ સ્ટેશન (BAS) અને ૨૦૪૦ માં ચંદ્ર પર માનવ ઉતરાણ.',
    ],
    staticGkConnectionEn:
      'Orbits (LEO, MEO, GEO, SSO), Indian Launch Vehicles (PSLV, GSLV, LVM3, SSLV), and Cryogenic vs Semi-Cryogenic engines.',
    staticGkConnectionGu:
      'ભ્રમણકક્ષાઓ (LEO, MEO, GEO, SSO), ભારતીય પ્રક્ષેપણ યાનો (PSLV, GSLV, LVM3, SSLV) અને ક્રાયોજેનિક એન્જિન.',
    relatedBookNameEn: 'Sankalp Science & Technology -> Space Missions',
    relatedBookNameGu: 'સંકલ્પ વિજ્ઞાન અને ટેકનોલોજી -> અવકાશ મિશન',
    gpscRelevanceEn:
      'GPSC Prelims regularly tests ISRO launch vehicle stages, Vyommitra, orbit altitudes, and Gujarat’s Space Applications Centre (SAC-ISRO) in Ahmedabad.',
    gpscRelevanceGu:
      'GPSC પ્રિલિમ્સમાં ISRO ના રોકેટના તબક્કાઓ, વ્યૉમમિત્ર, ભ્રમણકક્ષા અને અમદાવાદ સ્થિત SAC-ISRO અંગે નિયમિત પ્રશ્નો પૂછાય છે.',
    upscRelevanceEn:
      'UPSC GS Paper III (Awareness in the fields of Space; indigenisation of technology) and Prelims Science & Technology.',
    upscRelevanceGu:
      'UPSC GS પેપર-૩ (અવકાશ ક્ષેત્રે જાગૃતિ, ટેકનોલોજીનું સ્વદેશીકરણ) અને પ્રિલિમ્સ વિજ્ઞાન-ટેકનોલોજી.',
    prelimsMcqs: [
      {
        id: 'mcq-isro-1',
        questionEn:
          'Which launch vehicle is designated to carry the Gaganyaan Orbital Module into Low Earth Orbit?',
        questionGu:
          'ગગનયાન ઓર્બિટલ મોડ્યુલને પૃથ્વીની નીચલી ભ્રમણકક્ષા (LEO) માં લઈ જવા માટે કયા પ્રક્ષેપણ યાનનો ઉપયોગ થાય છે?',
        options: [
          { id: 'a', textEn: 'PSLV-XL', textGu: 'PSLV-XL', isCorrect: false },
          { id: 'b', textEn: 'SSLV-D3', textGu: 'SSLV-D3', isCorrect: false },
          { id: 'c', textEn: 'Human-Rated LVM3 (HLVM3)', textGu: 'હ્યુમન-રેટેડ LVM3 (HLVM3)', isCorrect: true },
          { id: 'd', textEn: 'GSLV Mk-II', textGu: 'GSLV Mk-II', isCorrect: false },
        ],
        explanationEn:
          'Gaganyaan uses HLVM3 (Human-Rated Launch Vehicle Mark-3), modified from LVM3 with human-rated reliability and an integrated Crew Escape System.',
        explanationGu:
          'ગગનયાન માટે HLVM3 (હ્યુમન-રેટેડ LVM3) નો ઉપયોગ કરવામાં આવે છે, જેમાં ક્રૂ એસ્કેપ સિસ્ટમ સામેલ છે.',
      },
    ],
    mainsQuestionEn:
      'Discuss the strategic, scientific, and economic significance of India’s Gaganyaan mission and the proposed Bharatiya Antariksh Station (BAS). (150 words)',
    mainsQuestionGu:
      'ભારતના ગગનયાન મિશન અને પ્રસ્તાવિત ભારતીય અંતરિક્ષ સ્ટેશન (BAS) ના વ્યૂહાત્મક, વૈજ્ઞાનિક અને આર્થિક મહત્વની ચર્ચા કરો. (૧૫૦ શબ્દો)',
    sourceName: 'ISRO (Indian Space Research Organisation)',
    sourceUrl: 'https://www.isro.gov.in/',
  },
  {
    id: 'ca-2026-11-sc-subclassification',
    date: '18 Nov 2026',
    isoDate: '2026-11-18',
    monthKey: '2026-11',
    monthLabelEn: 'November 2026',
    monthLabelGu: 'નવેમ્બર ૨૦૨૬',
    category: 'national',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-2',
    headlineEn: 'Supreme Court 7-Judge Bench Ruling on Sub-Classification of SC/ST Reservations',
    headlineGu: 'સુપ્રીમ કોર્ટની ૭ ન્યાયાધીશોની પીઠ: SC/ST અનામતમાં પેટા-વર્ગીકરણ (Sub-classification) નો ચુકાદો',
    topicTagEn: 'Indian Polity -> Fundamental Rights, Equality & Affirmative Action',
    topicTagGu: 'ભારતીય રાજ્યવ્યવસ્થા -> મૂળભૂત અધિકારો, સમાનતા અને અનામત જોગવાઈઓ',
    whatHappenedEn:
      'A 7-judge Constitution Bench of the Supreme Court, by a 6:1 majority, upheld the constitutional validity of States sub-classifying Scheduled Castes (SCs) and Scheduled Tribes (STs) to prioritise the most backward sub-groups.',
    whatHappenedGu:
      'સુપ્રીમ કોર્ટની ૭ ન્યાયાધીશોની બંધારણીય પીઠે ૬:૧ ની બહુમતીથી ચુકાદો આપ્યો કે અનુસૂચિત જાતિ (SC) અને જનજાતિ (ST) માં સૌથી વધુ પછાત પેટા-જૂથોને પ્રાથમિકતા આપવા માટે રાજ્યો પેટા-વર્ગીકરણ કરી શકે છે.',
    whyInNewsEn:
      'Several states sought to reserve a portion of the SC quota for the most disadvantaged communities within the SC list, which had previously been barred by the 2004 E.V. Chinnaiah judgment.',
    whyInNewsGu:
      'અનેક રાજ્યોએ SC યાદીમાં રહેલા અત્યંત વંચિત સમુદાયો માટે ક્વોટાની અંદર ક્વોટા આપવાનો પ્રયાસ કર્યો હતો, જે ૨૦૦૪ ના ઇ.વી. ચિન્નૈયા ચુકાદાને કારણે અટકી ગયો હતો.',
    detailedExplanationEn:
      'In State of Punjab v. Davinder Singh, the Supreme Court overruled its 2004 five-judge bench verdict in E.V. Chinnaiah v. State of Andhra Pradesh. The Court clarified that Article 341 empowers the President only to notify the SC list, and does not create a homogeneous class immune from reasonable classification under Article 14. However, States must back sub-classification with quantifiable, empirical data showing inadequate representation and cannot exclude any caste completely.',
    detailedExplanationGu:
      'પંજાબ રાજ્ય વિરુદ્ધ દવિન્દર સિંહ કેસમાં સુપ્રીમ કોર્ટે ૨૦૦૪ ના ઇ.વી. ચિન્નૈયા ચુકાદાને રદ કર્યો. કોર્ટે સ્પષ્ટ કર્યું કે અનુચ્છેદ ૩૪૧ માત્ર રાષ્ટ્રપતિને SC યાદી જાહેર કરવાની સત્તા આપે છે, પરંતુ તે અનુચ્છેદ ૧૪ હેઠળ વાજબી વર્ગીકરણને અટકાવતું નથી. જોકે રાજ્યોએ આ માટે વિશ્વસનીય અને આંકડાકીય ડેટા રજૂ કરવો પડશે.',
    importantFactsEn: [
      'Bench Majority: 6:1 (7-Judge Constitution Bench).',
      'Overruled Case: E.V. Chinnaiah v. State of Andhra Pradesh (2004).',
      'Key Articles: Article 14 (Right to Equality), Article 15(4), Article 16(4), Article 341 (Scheduled Castes list), Article 342 (Scheduled Tribes list).',
      'Condition: Sub-classification must be supported by empirical data and cannot grant 100% of the quota to a single sub-group.',
    ],
    importantFactsGu: [
      'પીઠની બહુમતી: ૬:૧ (૭ ન્યાયાધીશોની બંધારણીય પીઠ).',
      'રદ કરાયેલો ચુકાદો: ઇ.વી. ચિન્નૈયા વિરુદ્ધ આંધ્રપ્રદેશ રાજ્ય (૨૦૦૪).',
      'મહત્વપૂર્ણ અનુચ્છેદ: અનુચ્છેદ ૧૪, ૧૫(૪), ૧૬(૪), ૩૪૧ (SC યાદી) અને ૩૪૨ (ST યાદી).',
      'શરત: પેટા-વર્ગીકરણ આંકડાકીય પુરાવા પર આધારિત હોવું જોઈએ અને કોઈ એક જૂથને ૧૦૦% ક્વોટા આપી શકાય નહીં.',
    ],
    staticGkConnectionEn:
      'Articles 14–18 (Right to Equality), Indra Sawhney Judgment (1992), Creamy Layer concept, and Presidential Notification under Articles 341 & 342.',
    staticGkConnectionGu:
      'અનુચ્છેદ ૧૪ થી ૧૮ (સમાનતાનો અધિકાર), ઇન્દ્રા સાહની ચુકાદો (૧૯૯૨), ક્રિમી લેયર અને અનુચ્છેદ ૩૪૧-૩૪૨.',
    relatedBookNameEn: 'Sankalp Indian Polity -> Fundamental Rights (Articles 14-18)',
    relatedBookNameGu: 'સંકલ્પ ભારતીય બંધારણ -> મૂળભૂત અધિકારો (અનુચ્છેદ ૧૪-૧૮)',
    gpscRelevanceEn:
      'Essential for GPSC Prelims Polity questions on Article 341/342, Constitution Bench sizes, and GPSC Mains GS-2 Constitutional Governance.',
    gpscRelevanceGu:
      'GPSC પ્રિલિમ્સમાં અનુચ્છેદ ૩૪૧/૩૪૨, બંધારણીય પીઠ અને મેઈન્સ GS-2 બંધારણીય શાસન માટે અત્યંત ઉપયોગી.',
    upscRelevanceEn:
      'UPSC GS Paper II (Indian Constitution — historical underpinnings, evolution, features, amendments, significant provisions and basic structure; Welfare mechanisms).',
    upscRelevanceGu:
      'UPSC GS પેપર-૨ (ભારતીય બંધારણ, ન્યાયિક ચુકાદાઓ અને સામાજિક ન્યાય).',
    prelimsMcqs: [
      {
        id: 'mcq-sc-1',
        questionEn:
          'Under the Constitution of India, who is empowered to notify the list of Scheduled Castes for a State or Union Territory under Article 341?',
        questionGu:
          'ભારતના બંધારણના અનુચ્છેદ ૩૪૧ હેઠળ કોઈ રાજ્ય અથવા કેન્દ્રશાસિત પ્રદેશ માટે અનુસૂચિત જાતિ (SC) ની યાદી જાહેર કરવાની સત્તા કોની પાસે છે?',
        options: [
          { id: 'a', textEn: 'The Governor of the State', textGu: 'રાજ્યના રાજ્યપાલ', isCorrect: false },
          { id: 'b', textEn: 'The President of India', textGu: 'ભારતના રાષ્ટ્રપતિ', isCorrect: true },
          { id: 'c', textEn: 'The National Commission for Scheduled Castes', textGu: 'રાષ્ટ્રીય અનુસૂચિત જાતિ આયોગ', isCorrect: false },
          { id: 'd', textEn: 'The State Legislature', textGu: 'રાજ્ય વિધાનસભા', isCorrect: false },
        ],
        explanationEn:
          'Under Article 341(1), the President may, with respect to any State or UT (after consultation with the Governor in case of a State), specify the castes deemed to be Scheduled Castes. Subsequent modifications require an Act of Parliament under Article 341(2).',
        explanationGu:
          'અનુચ્છેદ ૩૪૧(૧) હેઠળ ભારતના રાષ્ટ્રપતિ (રાજ્યના કિસ્સામાં રાજ્યપાલના પરામર્શથી) SC યાદી જાહેર કરે છે. ત્યારબાદ તેમાં કોઈ ફેરફાર માત્ર સંસદના કાયદા દ્વારા જ થઈ શકે છે.',
      },
    ],
    mainsQuestionEn:
      'Critically examine how the Supreme Court’s ruling on sub-classification of Scheduled Castes balances substantive equality under Article 14 with federal flexibility. (250 words)',
    mainsQuestionGu:
      'અનુસૂચિત જાતિઓના પેટા-વર્ગીકરણ અંગેનો સુપ્રીમ કોર્ટનો ચુકાદો અનુચ્છેદ ૧૪ હેઠળની વાસ્તવિક સમાનતા અને સંઘીય લવચીકતા વચ્ચે કેવી રીતે સંતુલન સાધે છે તેનું વિવેચનાત્મક પરીક્ષણ કરો. (૨૫૦ શબ્દો)',
    sourceName: 'PRS Legislative Research & PIB',
    sourceUrl: 'https://prsindia.org/',
  },
  {
    id: 'ca-2026-11-international-brics-imec',
    date: '10 Nov 2026',
    isoDate: '2026-11-10',
    monthKey: '2026-11',
    monthLabelEn: 'November 2026',
    monthLabelGu: 'નવેમ્બર ૨૦૨૬',
    category: 'international',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-2',
    headlineEn: 'India’s Multi-Alignment: BRICS Expansion, Global South & Connectivity Corridors',
    headlineGu: 'ભારતની બહુ-સંલગ્નતા (Multi-Alignment): BRICS વિસ્તરણ, ગ્લોબલ સાઉથ અને કનેક્ટિવિટી કોરિડોર',
    topicTagEn: 'International Relations -> Groupings, Global South & Multilateralism',
    topicTagGu: 'આંતરરાષ્ટ્રીય સંબંધો -> વૈશ્વિક સંગઠનો, ગ્લોબલ સાઉથ અને બહુપક્ષીયતા',
    whatHappenedEn:
      'India actively engaged in multilateral summits advocating Global South representation, local currency trade settlements, and resilient supply-chain corridors linking India to West Asia and Europe.',
    whatHappenedGu:
      'ભારતે બહુપક્ષીય શિખર સંમેલનોમાં ગ્લોબલ સાઉથના પ્રતિનિધિત્વ, સ્થાનિક ચલણમાં વેપાર અને ભારતને પશ્ચિમ એશિયા તથા યુરોપ સાથે જોડતા કનેક્ટિવિટી કોરિડોર પર ભાર મૂક્યો.',
    whyInNewsEn:
      'With expanding BRICS membership and ongoing geopolitical shifts, India’s strategic autonomy allows it to partner simultaneously with Western frameworks (Quad, IMEC) and Global South platforms (BRICS, Voice of Global South).',
    whyInNewsGu:
      'BRICS ના વિસ્તરણ અને બદલાતા વૈશ્વિક સમીકરણો વચ્ચે ભારતની વ્યૂહાત્મક સ્વાયત્તતા તેને પશ્ચિમી જૂથો (Quad, IMEC) અને ગ્લોબલ સાઉથ (BRICS) બંને સાથે સંતુલિત ભાગીદારી જાળવવા સક્ષમ બનાવે છે.',
    detailedExplanationEn:
      'India’s contemporary foreign policy rests on "strategic autonomy" and "multi-alignment" rather than rigid bloc politics. In BRICS (now expanded beyond Brazil, Russia, India, China, South Africa to include Egypt, Ethiopia, Iran, UAE, and Indonesia as full members), India champions reform of UNSC and Bretton Woods institutions (IMF/World Bank), Digital Public Infrastructure (DPI) sharing, and New Development Bank (NDB) project financing without geopolitical confrontation.',
    detailedExplanationGu:
      'ભારતની આધુનિક વિદેશ નીતિ કોઈ એક જૂથમાં જોડાવાને બદલે "વ્યૂહાત્મક સ્વાયત્તતા" અને "બહુ-સંલગ્નતા" પર આધારિત છે. વિસ્તૃત BRICS (બ્રાઝિલ, રશિયા, ભારત, ચીન, દક્ષિણ આફ્રિકા ઉપરાંત ઈજિપ્ત, ઈથિયોપિયા, ઈરાન, UAE વગેરે) માં ભારત UNSC અને IMF/વિશ્વ બેંકના સુધારા તથા ડિજિટલ પબ્લિક ઇન્ફ્રાસ્ટ્રક્ચર (DPI) ના પ્રસાર પર ભાર મૂકે છે.',
    importantFactsEn: [
      'New Development Bank (NDB): Headquartered in Shanghai, China; established by BRICS nations in 2014 (Fortaleza Declaration).',
      'IMEC (India-Middle East-Europe Economic Corridor): Announced during G20 New Delhi Summit (2023) connecting Mundra/Kandla/JNPT to UAE, Saudi Arabia, Jordan, Israel, and Europe.',
      'Gujarat Port Link: Mundra and Deendayal (Kandla) ports in Gujarat serve as key western maritime gateways for IMEC and INSTC.',
    ],
    importantFactsGu: [
      'ન્યુ ડેવલપમેન્ટ બેંક (NDB): મુખ્ય મથક શાંઘાઈ (ચીન); ૨૦૧૪ ના ફોર્ટાલેઝા ઘોષણાપત્ર દ્વારા સ્થાપિત.',
      'IMEC કોરિડોર: G20 નવી દિલ્હી સમિટમાં જાહેર; ભારતના પશ્ચિમી બંદરોને UAE, સાઉદી અરેબિયા અને યુરોપ સાથે જોડતો કોરિડોર.',
      'ગુજરાતનું મહત્વ: મુંદ્રા અને દીનદયાળ (કંડલા) બંદરો IMEC અને INSTC માટે મુખ્ય દરિયાઈ પ્રવેશદ્વાર છે.',
    ],
    staticGkConnectionEn:
      'Non-Aligned Movement (NAM) to Multi-Alignment, UN Reforms, Bretton Woods Institutions, and International Transport Corridors (INSTC & IMEC).',
    staticGkConnectionGu:
      'બિનજોડાણવાદ (NAM) થી બહુ-સંલગ્નતા, UN સુધારા અને આંતરરાષ્ટ્રીય પરિવહન કોરિડોર (INSTC અને IMEC).',
    relatedBookNameEn: 'Sankalp Indian Polity & IR -> India & Its Global Relations',
    relatedBookNameGu: 'સંકલ્પ ભારતીય બંધારણ અને IR -> ભારતના વૈશ્વિક સંબંધો',
    gpscRelevanceEn:
      'GPSC Prelims & Mains (GS-2 International Relations): BRICS members, NDB headquarters, and role of Gujarat ports (Kandla, Mundra) in global trade corridors.',
    gpscRelevanceGu:
      'GPSC પ્રિલિમ્સ અને મેઈન્સ (GS-2 આંતરરાષ્ટ્રીય સંબંધો): BRICS સભ્યો, NDB નું મથક અને વૈશ્વિક કોરિડોરમાં ગુજરાતના બંદરોની ભૂમિકા.',
    upscRelevanceEn:
      'UPSC GS Paper II (Bilateral, regional and global groupings and agreements involving India and/or affecting India’s interests).',
    upscRelevanceGu:
      'UPSC GS પેપર-૨ (ભારતને અસર કરતા દ્વિપક્ષીય, પ્રાદેશિક અને વૈશ્વિક જૂથો અને સમજૂતીઓ).',
    prelimsMcqs: [
      {
        id: 'mcq-ir-1',
        questionEn:
          'Where is the headquarters of the New Development Bank (NDB), established by the BRICS countries, located?',
        questionGu:
          'BRICS દેશો દ્વારા સ્થાપિત ન્યુ ડેવલપમેન્ટ બેંક (NDB) નું મુખ્ય મથક ક્યાં આવેલું છે?',
        options: [
          { id: 'a', textEn: 'Beijing, China', textGu: 'બેઇજિંગ, ચીન', isCorrect: false },
          { id: 'b', textEn: 'Shanghai, China', textGu: 'શાંઘાઈ, ચીન', isCorrect: true },
          { id: 'c', textEn: 'New Delhi, India', textGu: 'નવી દિલ્હી, ભારત', isCorrect: false },
          { id: 'd', textEn: 'Johannesburg, South Africa', textGu: 'જોહાનિસબર્ગ, દક્ષિણ આફ્રિકા', isCorrect: false },
        ],
        explanationEn:
          'The New Development Bank (NDB) was agreed upon at the 6th BRICS Summit in Fortaleza (2014) and is headquartered in Shanghai, China (whereas AIIB is in Beijing).',
        explanationGu:
          'NDB નું મુખ્ય મથક શાંઘાઈ, ચીન ખાતે આવેલું છે (જ્યારે AIIB નું મુખ્ય મથક બેઇજિંગમાં છે).',
      },
    ],
    mainsQuestionEn:
      'Explain how India balances its participation in BRICS and the Quad without compromising its strategic autonomy. (150 words)',
    mainsQuestionGu:
      'ભારત પોતાની વ્યૂહાત્મક સ્વાયત્તતા સાથે સમાધાન કર્યા વિના BRICS અને Quad બંનેમાં ભાગીદારી વચ્ચે કેવી રીતે સંતુલન જાળવે છે તે સમજાવો. (૧૫૦ શબ્દો)',
    sourceName: 'PIB (Ministry of External Affairs)',
    sourceUrl: 'https://www.pib.gov.in/',
  },
  {
    id: 'ca-2026-10-lothal-nmhc',
    date: '22 Oct 2026',
    isoDate: '2026-10-22',
    monthKey: '2026-10',
    monthLabelEn: 'October 2026',
    monthLabelGu: 'ઓક્ટોબર ૨૦૨૬',
    category: 'gujarat',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-1',
    headlineEn: 'National Maritime Heritage Complex (NMHC) at Lothal: Phase-1 Milestone',
    headlineGu: 'લોથલ ખાતે નેશનલ મેરીટાઇમ હેરિટેજ કોમ્પ્લેક્સ (NMHC): પ્રથમ તબક્કાની સિદ્ધિ',
    topicTagEn: 'Art & Culture -> Harappan Civilization & Gujarat Maritime Legacy',
    topicTagGu: 'કલા અને સંસ્કૃતિ -> સિંધુ ખીણની સંસ્કૃતિ અને ગુજરાતનો દરિયાઈ વારસો',
    whatHappenedEn:
      'The Union Cabinet and Ministry of Ports, Shipping & Waterways reviewed Phase-1A completion of the National Maritime Heritage Complex (NMHC) at Lothal, Gujarat, under the Sagarmala Programme.',
    whatHappenedGu:
      'કેન્દ્રીય બંદરો અને જહાજ મંત્રાલય દ્વારા સાગરમાલા પ્રોજેક્ટ હેઠળ ગુજરાતના લોથલ ખાતે નિર્માણાધીન નેશનલ મેરીટાઇમ હેરિટેજ કોમ્પ્લેક્સ (NMHC) ના પ્રથમ તબક્કાની કામગીરીની સમીક્ષા કરવામાં આવી.',
    whyInNewsEn:
      'Designed to showcase India’s 4,500-year-old maritime history—from the Indus Valley tidal dockyard at Lothal to Chola naval expeditions and modern maritime trade.',
    whyInNewsGu:
      'લોથલના ૪,૫૦૦ વર્ષ જૂના સિંધુ સંસ્કૃતિના ભરતી આધારિત ડૉકયાર્ડથી લઈને ચોલ નૌકાદળ અને આધુનિક દરિયાઈ વેપાર સુધીના ભવ્ય ઇતિહાસને વિશ્વ સમક્ષ રજૂ કરવા માટે.',
    detailedExplanationEn:
      'Lothal, located in Dholka taluka of Ahmedabad district between the Bhogavo and Sabarmati rivers, was excavated by archaeologist S.R. Rao (1954–1963). It features the world’s earliest known brick-built tidal dockyard connected to the Gulf of Khambhat, bead-making factories, double burials, and Persian Gulf seals proving maritime trade with Mesopotamia.',
    detailedExplanationGu:
      'અમદાવાદ જિલ્લાના ધોળકા તાલુકામાં ભોગાવો અને સાબરમતી નદીઓ વચ્ચે આવેલા લોથલનું ઉત્ખનન પુરાતત્વવિદ્ એસ.આર. રાવ (૧૯૫૪-૧૯૬૩) દ્વારા કરવામાં આવ્યું હતું. અહીં વિશ્વનું સૌથી પ્રાચીન ઈંટોનું બનેલું ભરતી ડૉકયાર્ડ, મણકા બનાવવાના કારખાના અને મેસોપોટેમિયા સાથેના વેપારના પુરાવારૂપ ફારસી મુદ્રાઓ મળી આવી છે.',
    importantFactsEn: [
      'Site Location: Saragwala village, Dholka taluka, Ahmedabad district, Gujarat (on Bhogavo river).',
      'Excavator: S.R. Rao (discovered in 1954).',
      'Key Archaeological Finds: Tidal brick dockyard, rice husk remains, bead-making factory, fire altars, Persian Gulf seal.',
      'Project Framework: Developed under Sagarmala Programme by Ministry of Ports, Shipping and Waterways.',
    ],
    importantFactsGu: [
      'સ્થળ: સરગવાળા ગામ, ધોળકા તાલુકો, અમદાવાદ જિલ્લો, ગુજરાત (ભોગાવો નદી કાંઠે).',
      'ઉત્ખનનકર્તા: એસ.આર. રાવ (૧૯૫૪ માં શોધ).',
      'મુખ્ય અવશેષો: ભરતી આધારિત ઈંટોનું ડૉકયાર્ડ, ચોખાના ફોતરાં, મણકાનું કારખાનું, અગ્નિવેદી અને પર્શિયન ગલ્ફની મુદ્રા.',
      'યોજના: સાગરમાલા પ્રોજેક્ટ હેઠળ કેન્દ્રીય બંદરો અને જહાજ મંત્રાલય દ્વારા વિકાસ.',
    ],
    staticGkConnectionEn:
      'Indus Valley Civilization sites in Gujarat (Lothal, Dholavira, Rangpur, Surkotada, Desalpur, Rojdi).',
    staticGkConnectionGu:
      'ગુજરાતના સિંધુ ખીણની સંસ્કૃતિના સ્થળો (લોથલ, ધોળાવીરા, રંગપુર, સુરકોટડા, દેસલપુર, રોઝડી).',
    relatedBookNameEn: 'Sankalp History & Cultural Heritage -> Harappan Sites in Gujarat',
    relatedBookNameGu: 'સંકલ્પ ઇતિહાસ અને સાંસ્કૃતિક વારસો -> ગુજરાતના હડપ્પીય સ્થળો',
    gpscRelevanceEn:
      'Every GPSC Class 1/2 Prelims asks questions on Gujarat Harappan sites, rivers, excavators, and unique artifacts from Lothal and Dholavira.',
    gpscRelevanceGu:
      'GPSC વર્ગ ૧/૨ પ્રિલિમ્સમાં ગુજરાતના હડપ્પીય સ્થળો, તેમની નદીઓ, ઉત્ખનનકર્તાઓ અને અવશેષો પર દર વર્ષે પ્રશ્નો પૂછાય છે.',
    upscRelevanceEn:
      'UPSC GS Paper I (Indian Heritage and Culture: Harappan town planning, maritime trade, and heritage conservation).',
    upscRelevanceGu:
      'UPSC GS પેપર-૧ (ભારતીય વારસો અને સંસ્કૃતિ: હડપ્પીય નગર આયોજન, દરિયાઈ વેપાર અને વારસાનું સંરક્ષણ).',
    prelimsMcqs: [
      {
        id: 'mcq-lothal-1',
        questionEn:
          'The ancient Harappan site of Lothal in Gujarat is situated near which river?',
        questionGu:
          'ગુજરાતનું પ્રાચીન હડપ્પીય સ્થળ લોથલ કઈ નદીના કિનારે આવેલું છે?',
        options: [
          { id: 'a', textEn: 'Bhogavo', textGu: 'ભોગાવો', isCorrect: true },
          { id: 'b', textEn: 'Mahi', textGu: 'મહી', isCorrect: false },
          { id: 'c', textEn: 'Tapi', textGu: 'તાપી', isCorrect: false },
          { id: 'd', textEn: 'Bhadar', textGu: 'ભાદર', isCorrect: false },
        ],
        explanationEn:
          'Lothal is situated near the confluence of the Bhogavo and Sabarmati rivers in Ahmedabad district, Gujarat, near the Gulf of Khambhat.',
        explanationGu:
          'લોથલ અમદાવાદ જિલ્લામાં ભોગાવો અને સાબરમતી નદીના સંગમ વિસ્તાર નજીક ખંભાતના અખાત પાસે આવેલું છે.',
      },
    ],
    mainsQuestionEn:
      'Explain how maritime archaeological sites like Lothal demonstrate the global trade integration of the Indus Valley Civilization. (150 words)',
    mainsQuestionGu:
      'લોથલ જેવા દરિયાઈ પુરાતત્વીય સ્થળો સિંધુ ખીણની સંસ્કૃતિના વૈશ્વિક વેપાર સંબંધોને કેવી રીતે દર્શાવે છે તે સમજાવો. (૧૫૦ શબ્દો)',
    sourceName: 'PIB & Gujarat Government Portal',
    sourceUrl: 'https://www.pib.gov.in/',
  },
  {
    id: 'ca-2026-09-gujarat-semiconductor',
    date: '15 Sep 2026',
    isoDate: '2026-09-15',
    monthKey: '2026-09',
    monthLabelEn: 'September 2026',
    monthLabelGu: 'સપ્ટેમ્બર ૨૦૨૬',
    category: 'science_tech',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-3',
    headlineEn: 'Gujarat Semiconductor Policy & Dholera-Sanand Chip Manufacturing Ecosystem',
    headlineGu: 'ગુજરાત સેમિકન્ડક્ટર નીતિ અને ધોલેરા-સાણંદ ચિપ મેન્યુફેક્ચરિંગ ઇકોસિસ્ટમ',
    topicTagEn: 'Science & Economy -> Semicon India & Gujarat Industrial Policy',
    topicTagGu: 'વિજ્ઞાન અને અર્થતંત્ર -> સેમિકોન ઇન્ડિયા અને ગુજરાત ઔદ્યોગિક નીતિ',
    whatHappenedEn:
      'India’s first commercial semiconductor fab at Dholera Special Investment Region (DSIR) and OSAT/ATMP units in Sanand achieved key infrastructure milestones under the India Semiconductor Mission and Gujarat Semiconductor Policy.',
    whatHappenedGu:
      'ભારતની પ્રથમ વાણિજ્યિક સેમિકન્ડક્ટર ફેબ (ધોલેરા SIR) અને સાણંદ ખાતે OSAT/ATMP એકમોએ ઇન્ડિયા સેમિકન્ડક્ટર મિશન અને ગુજરાત સેમિકન્ડક્ટર નીતિ હેઠળ મહત્વપૂર્ણ માળખાકીય સીમાચિહ્ન પાર કર્યું.',
    whyInNewsEn:
      'Gujarat became the first state in India to announce a dedicated Semiconductor Policy (2022–2027), offering capital subsidies, zero stamp duty, and dedicated power/water tariffs to build domestic chip resilience.',
    whyInNewsGu:
      'સમર્પિત સેમિકન્ડક્ટર નીતિ (૨૦૨૨-૨૦૨૭) જાહેર કરનાર ગુજરાત ભારતનું પ્રથમ રાજ્ય છે, જે સ્થાનિક ચિપ ઉત્પાદનને વેગ આપવા મૂડી સબસિડી અને માળખાકીય સુવિધાઓ પૂરી પાડે છે.',
    detailedExplanationEn:
      'Semiconductors (integrated circuits made primarily of silicon wafers) power smartphones, EVs, defence radars, and AI servers. Manufacturing involves two major phases: Front-end Fabrication (Fab) at Dholera and Back-end Assembly, Testing, Marking, and Packaging (ATMP/OSAT) at Sanand. Under the Semicon India Programme, the Union Government provides 50% fiscal support, supplemented by Gujarat’s additional 40% capital assistance on the central subsidy.',
    detailedExplanationGu:
      'સેમિકન્ડક્ટર (સિલિકોન વેફર પર આધારિત IC) સ્માર્ટફોન, EV, સંરક્ષણ રડાર અને AI સર્વરમાં વપરાય છે. તેના ઉત્પાદનમાં બે મુખ્ય તબક્કા છે: ધોલેરામાં ફ્રન્ટ-એન્ડ ફેબ્રિકેશન (Fab) અને સાણંદમાં બેક-એન્ડ એસેમ્બલી-ટેસ્ટિંગ (ATMP/OSAT). સેમિકોન ઇન્ડિયા હેઠળ કેન્દ્ર સરકાર ૫૦% નાણાકીય સહાય આપે છે, જેમાં ગુજરાત સરકાર વધારાની ૪૦% મૂડી સહાય ઉમેરે છે.',
    importantFactsEn: [
      'First Dedicated State Policy: Gujarat Semiconductor Policy (2022–2027).',
      'Key Hubs in Gujarat: Dholera SIR (Semicon City for Fab) and Sanand GIDC (ATMP/OSAT units).',
      'Central Nodal Agency: India Semiconductor Mission (ISM) under Ministry of Electronics & IT (MeitY).',
      'Strategic Goal: Reduce dependence on Taiwan, South Korea, and China for critical electronics.',
    ],
    importantFactsGu: [
      'પ્રથમ સમર્પિત રાજ્ય નીતિ: ગુજરાત સેમિકન્ડક્ટર નીતિ (૨૦૨૨-૨૦૨૭).',
      'ગુજરાતના મુખ્ય કેન્દ્રો: ધોલેરા SIR (ફેબ માટે સેમિકોન સિટી) અને સાણંદ GIDC (ATMP/OSAT એકમો).',
      'કેન્દ્રીય નોડલ એજન્સી: ઇન્ડિયા સેમિકન્ડક્ટર મિશન (ISM), MeitY હેઠળ.',
      'વ્યૂહાત્મક લક્ષ્ય: મહત્વપૂર્ણ ઇલેક્ટ્રોનિક્સ માટે તાઇવાન, દક્ષિણ કોરિયા અને ચીન પરની નિર્ભરતા ઘટાડવી.',
    ],
    staticGkConnectionEn:
      'Make in India, Production Linked Incentive (PLI) Schemes, Special Investment Regions (SIR) in Gujarat, and Electronics Supply Chains.',
    staticGkConnectionGu:
      'મેક ઇન ઇન્ડિયા, PLI યોજનાઓ, ગુજરાતના સ્પેશિયલ ઇન્વેસ્ટમેન્ટ રિજન (SIR) અને ઇલેક્ટ્રોનિક્સ સપ્લાય ચેઇન.',
    relatedBookNameEn: 'Sankalp Indian Economy -> Industrial Policy & Infrastructure',
    relatedBookNameGu: 'સંકલ્પ ભારતીય અર્થતંત્ર -> ઔદ્યોગિક નીતિ અને માળખાગત સુવિધા',
    gpscRelevanceEn:
      'Direct questions on Dholera SIR, Sanand ATMP plants, and Gujarat Semiconductor Policy 2022–27 in GPSC Class 1/2 Prelims & Mains.',
    gpscRelevanceGu:
      'GPSC વર્ગ ૧/૨ પ્રિલિમ્સ અને મેઈન્સમાં ધોલેરા SIR, સાણંદ પ્લાન્ટ અને ગુજરાત સેમિકન્ડક્ટર નીતિ ૨૦૨૨-૨૭ અંગે સીધા પ્રશ્નો પૂછાય છે.',
    upscRelevanceEn:
      'UPSC GS Paper III (Science & Technology developments, domestic manufacturing, PLI schemes, and strategic supply chain resilience).',
    upscRelevanceGu:
      'UPSC GS પેપર-૩ (વિજ્ઞાન-ટેકનોલોજી વિકાસ, સ્થાનિક ઉત્પાદન અને વ્યૂહાત્મક સપ્લાય ચેઇન).',
    prelimsMcqs: [
      {
        id: 'mcq-semi-1',
        questionEn:
          'Which state became the first in India to launch a dedicated Semiconductor Policy (2022–2027) establishing a "Semicon City" at Dholera?',
        questionGu:
          'ધોલેરા ખાતે "સેમિકોન સિટી" ની સ્થાપના માટે સમર્પિત સેમિકન્ડક્ટર નીતિ (૨૦૨૨-૨૦૨૭) જાહેર કરનાર ભારતનું પ્રથમ રાજ્ય કયું છે?',
        options: [
          { id: 'a', textEn: 'Karnataka', textGu: 'કર્ણાટક', isCorrect: false },
          { id: 'b', textEn: 'Tamil Nadu', textGu: 'તમિલનાડુ', isCorrect: false },
          { id: 'c', textEn: 'Gujarat', textGu: 'ગુજરાત', isCorrect: true },
          { id: 'd', textEn: 'Maharashtra', textGu: 'મહારાષ્ટ્ર', isCorrect: false },
        ],
        explanationEn:
          'Gujarat was the first Indian state to launch a dedicated Semiconductor Policy (2022–2027), designating Dholera SIR as Semicon City.',
        explanationGu:
          'ગુજરાત ૨૦૨૨-૨૦૨૭ માટે સમર્પિત સેમિકન્ડક્ટર નીતિ જાહેર કરનાર ભારતનું પ્રથમ રાજ્ય છે.',
      },
    ],
    mainsQuestionEn:
      'Why is domestic semiconductor manufacturing critical for India’s economic and national security? Assess Gujarat’s emergence as India’s semiconductor hub. (250 words)',
    mainsQuestionGu:
      'ભારતની આર્થિક અને રાષ્ટ્રીય સુરક્ષા માટે સ્થાનિક સેમિકન્ડક્ટર ઉત્પાદન કેમ મહત્વપૂર્ણ છે? ભારતના સેમિકન્ડક્ટર હબ તરીકે ગુજરાતના ઉદયનું મૂલ્યાંકન કરો. (૨૫૦ શબ્દો)',
    sourceName: 'PIB & Gujarat Government Portal',
    sourceUrl: 'https://gujaratindia.gov.in/',
  },
  {
    id: 'ca-2026-07-union-budget-fiscal',
    date: '23 Jul 2026',
    isoDate: '2026-07-23',
    monthKey: '2026-07',
    monthLabelEn: 'July 2026',
    monthLabelGu: 'જુલાઈ ૨૦૨૬',
    category: 'national',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-3',
    headlineEn: 'Union Budget & Fiscal Consolidation: FRBM Glide Path, Capex & Debt-to-GDP',
    headlineGu: 'કેન્દ્રીય બજેટ અને રાજકોષીય એકત્રીકરણ: FRBM પથ, મૂડી ખર્ચ (Capex) અને દેવું-GDP ગુણોત્તર',
    topicTagEn: 'Indian Economy -> Government Budgeting & Fiscal Policy',
    topicTagGu: 'ભારતીય અર્થતંત્ર -> સરકારી બજેટ અને રાજકોષીય નીતિ',
    whatHappenedEn:
      'The Union Budget reiterated India’s commitment to fiscal consolidation by targeting a steady reduction in the fiscal deficit and transitioning toward Debt-to-GDP ratio as the primary fiscal anchor while sustaining high public capital expenditure.',
    whatHappenedGu:
      'કેન્દ્રીય બજેટમાં જાહેર મૂડી ખર્ચ (Capex) ઊંચો જાળવી રાખીને રાજકોષીય ખાધમાં ક્રમશઃ ઘટાડો કરવાની અને દેવું-GDP ગુણોત્તરને મુખ્ય રાજકોષીય માપદંડ બનાવવાની પ્રતિબદ્ધતા વ્યક્ત કરાઈ.',
    whyInNewsEn:
      'Balancing infrastructure-led growth (multiplier effect of capital expenditure) with macroeconomic stability, sovereign credit ratings, and lower government borrowing costs.',
    whyInNewsGu:
      'માળખાકીય સુવિધા આધારિત વિકાસ (મૂડી ખર્ચની ગુણક અસર) અને મેક્રોઇકોનોમિક સ્થિરતા તથા સોવરિન ક્રેડિટ રેટિંગ વચ્ચે સંતુલન જાળવવા માટે.',
    detailedExplanationEn:
      'Fiscal Deficit represents the excess of total government expenditure over total non-debt receipts (revenue receipts + recovery of loans + disinvestment). Under the Fiscal Responsibility and Budget Management (FRBM) Act, 2003 (and N.K. Singh Committee review), fiscal discipline ensures private investment is not crowded out. Capital expenditure (roads, railways, green energy, ports) has a fiscal multiplier significantly higher than revenue expenditure (subsidies, salaries), driving long-term productive capacity.',
    detailedExplanationGu:
      'રાજકોષીય ખાધ (Fiscal Deficit) એ સરકારના કુલ ખર્ચ અને બિન-દેવા પ્રાપ્તિઓ (મહેસૂલી આવક + લોન વસૂલાત + ડિસઇન્વેસ્ટમેન્ટ) વચ્ચેનો તફાવત દર્શાવે છે. FRBM અધિનિયમ, ૨૦૦૩ (અને એન.કે. સિંહ સમિતિ) હેઠળ રાજકોષીય શિસ્ત જાળવવાથી ખાનગી રોકાણને અવકાશ મળે છે. મહેસૂલી ખર્ચ કરતાં મૂડી ખર્ચ (રસ્તા, રેલવે, બંદરો) ની ગુણક અસર ઘણી વધુ હોય છે.',
    importantFactsEn: [
      'Constitutional Term: Article 112 uses the term "Annual Financial Statement" (the word "Budget" is not in the Constitution).',
      'FRBM Act: Enacted in 2003 to institutionalise fiscal discipline; N.K. Singh Committee (2017) recommended Debt-to-GDP as primary anchor.',
      'Deficit Types: Revenue Deficit, Effective Revenue Deficit, Fiscal Deficit, and Primary Deficit (Fiscal Deficit minus Interest Payments).',
    ],
    importantFactsGu: [
      'બંધારણીય જોગવાઈ: અનુચ્છેદ ૧૧૨ માં "વાર્ષિક નાણાકીય નિવેદન" શબ્દ છે ("બજેટ" શબ્દ બંધારણમાં નથી).',
      'FRBM અધિનિયમ: ૨૦૦૩ માં અમલી; એન.કે. સિંહ સમિતિ (૨૦૧૭) એ દેવું-GDP ગુણોત્તરની ભલામણ કરી હતી.',
      'ખાધના પ્રકારો: મહેસૂલી ખાધ, અસરકારક મહેસૂલી ખાધ, રાજકોષીય ખાધ અને પ્રાથમિક ખાધ (રાજકોષીય ખાધ - વ્યાજની ચુકવણી).',
    ],
    staticGkConnectionEn:
      'Annual Financial Statement (Article 112), Consolidated Fund of India (Article 266), Finance Commission (Article 280), and Deficit Indicators.',
    staticGkConnectionGu:
      'વાર્ષિક નાણાકીય નિવેદન (અનુચ્છેદ ૧૧૨), ભારતની સંચિત નિધિ (અનુચ્છેદ ૨૬૬), નાણા આયોગ (અનુચ્છેદ ૨૮૦) અને ખાધના સૂચકો.',
    relatedBookNameEn: 'Sankalp Indian Economy -> Fiscal Policy & Union Budget',
    relatedBookNameGu: 'સંકલ્પ ભારતીય અર્થતંત્ર -> રાજકોષીય નીતિ અને કેન્દ્રીય બજેટ',
    gpscRelevanceEn:
      'GPSC Class 1/2 Prelims frequently tests Primary Deficit formula, Article 112, Revenue vs Capital Expenditure classification, and 16th Finance Commission.',
    gpscRelevanceGu:
      'GPSC વર્ગ ૧/૨ પ્રિલિમ્સમાં પ્રાથમિક ખાધનું સૂત્ર, અનુચ્છેદ ૧૧૨, મહેસૂલી વિરુદ્ધ મૂડી ખર્ચ અને ૧૬મા નાણા આયોગ અંગે પ્રશ્નો પૂછાય છે.',
    upscRelevanceEn:
      'UPSC GS Paper III (Government Budgeting, Inclusive Growth, Investment Models, and Infrastructure).',
    upscRelevanceGu:
      'UPSC GS પેપર-૩ (સરકારી બજેટ, સર્વસમાવેશી વૃદ્ધિ અને રોકાણ મોડેલો).',
    prelimsMcqs: [
      {
        id: 'mcq-budget-1',
        questionEn:
          'Primary Deficit in the Union Budget is calculated as:',
        questionGu:
          'કેન્દ્રીય બજેટમાં પ્રાથમિક ખાધ (Primary Deficit) ની ગણતરી કેવી રીતે કરવામાં આવે છે?',
        options: [
          { id: 'a', textEn: 'Revenue Deficit minus Grants for creation of capital assets', textGu: 'મહેસૂલી ખાધ - મૂડી અસ્કયામતોના નિર્માણ માટેની ગ્રાન્ટ', isCorrect: false },
          { id: 'b', textEn: 'Fiscal Deficit minus Interest Payments', textGu: 'રાજકોષીય ખાધ - વ્યાજની ચુકવણી', isCorrect: true },
          { id: 'c', textEn: 'Total Expenditure minus Total Revenue', textGu: 'કુલ ખર્ચ - કુલ મહેસૂલી આવક', isCorrect: false },
          { id: 'd', textEn: 'Capital Expenditure minus Borrowings', textGu: 'મૂડી ખર્ચ - ઉધાર', isCorrect: false },
        ],
        explanationEn:
          'Primary Deficit = Fiscal Deficit − Interest Payments. It indicates how much of government borrowing is going towards meeting expenses other than past debt interest.',
        explanationGu:
          'પ્રાથમિક ખાધ = રાજકોષીય ખાધ − વ્યાજની ચુકવણી. તે દર્શાવે છે કે વર્તમાન ખર્ચ માટે કેટલું નવું દેવું લેવું પડી રહ્યું છે.',
      },
    ],
    mainsQuestionEn:
      'Distinguish between Revenue Expenditure and Capital Expenditure. Why does prioritising public Capex accelerate long-term GDP growth? (150 words)',
    mainsQuestionGu:
      'મહેસૂલી ખર્ચ અને મૂડી ખર્ચ વચ્ચેનો તફાવત સ્પષ્ટ કરો. જાહેર મૂડી ખર્ચને પ્રાથમિકતા આપવાથી લાંબા ગાળાનો GDP વિકાસ કેવી રીતે ઝડપી બને છે? (૧૫૦ શબ્દો)',
    sourceName: 'PIB (Ministry of Finance)',
    sourceUrl: 'https://www.pib.gov.in/',
  },
  {
    id: 'ca-2026-06-ramsar-wetlands',
    date: '05 Jun 2026',
    isoDate: '2026-06-05',
    monthKey: '2026-06',
    monthLabelEn: 'June 2026',
    monthLabelGu: 'જૂન ૨૦૨૬',
    category: 'gujarat',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-3',
    headlineEn: 'World Environment Day: Ramsar Wetlands Conservation & Gujarat’s 4 Ramsar Sites',
    headlineGu: 'વિશ્વ પર્યાવરણ દિવસ: રામસર આર્દ્રભૂમિ સંરક્ષણ અને ગુજરાતના ૪ રામસર સ્થળો',
    topicTagEn: 'Environment & Ecology -> Wetlands, Ramsar Convention & Biodiversity',
    topicTagGu: 'પર્યાવરણ અને પરિસ્થિતિકી -> આર્દ્રભૂમિ, રામસર સંમેલન અને જૈવવિવિધતા',
    whatHappenedEn:
      'On World Environment Day, the Ministry of Environment, Forest and Climate Change (MoEFCC) reviewed India’s Ramsar wetland network and MISHTI mangrove restoration initiatives across coastal Gujarat.',
    whatHappenedGu:
      'વિશ્વ પર્યાવરણ દિવસ નિમિત્તે MoEFCC દ્વારા ભારતના રામસર આર્દ્રભૂમિ નેટવર્ક અને ગુજરાતના દરિયાકાંઠાના વિસ્તારોમાં MISHTI મેન્ગ્રુવ પુનઃસ્થાપન અભિયાનની સમીક્ષા કરવામાં આવી.',
    whyInNewsEn:
      'Wetlands act as natural carbon sinks, flood buffers, and migratory bird sanctuaries along the Central Asian Flyway, making their wise use vital for climate resilience.',
    whyInNewsGu:
      'આર્દ્રભૂમિ (Wetlands) કુદરતી કાર્બન સિંક, પૂર નિયંત્રક અને સેન્ટ્રલ એશિયન ફ્લાયવેના યાયાવર પક્ષીઓના આશ્રયસ્થાન તરીકે આબોહવા પરિવર્તન સામે રક્ષણ આપે છે.',
    detailedExplanationEn:
      'The Ramsar Convention on Wetlands (signed on 2 February 1971 in Ramsar, Iran) promotes the conservation and "wise use" of wetlands worldwide. India joined in 1982 and currently holds the highest number of Ramsar sites in Asia. Gujarat hosts four major Ramsar sites: Nalsarovar Bird Sanctuary (2012), Thol Lake Wildlife Sanctuary (2021), Wadhvana Wetland (2021), and Khijadiya Wildlife Sanctuary (2022).',
    detailedExplanationGu:
      'રામસર સંમેલન (૨ ફેબ્રુઆરી ૧૯૭૧ ના રોજ ઈરાનના રામસર શહેરમાં હસ્તાક્ષર) વિશ્વભરમાં આર્દ્રભૂમિના સંરક્ષણ અને "વિવેકપૂર્ણ ઉપયોગ" (Wise Use) ને પ્રોત્સાહન આપે છે. ભારત ૧૯૮૨ માં તેમાં જોડાયું અને એશિયામાં સૌથી વધુ રામસર સ્થળો ધરાવે છે. ગુજરાતમાં ૪ રામસર સ્થળો છે: નળસરોવર (૨૦૧૨), થોળ સરોવર (૨૦૨૧), વઢવાણા (૨૦૨૧) અને ખીજડિયા (૨૦૨૨).',
    importantFactsEn: [
      '4 Ramsar Sites of Gujarat: Nalsarovar (Ahmedabad/Surendranagar), Thol (Mehsana), Wadhvana (Vadodara), Khijadiya (Jamnagar).',
      'World Wetlands Day: Observed every year on 2 February.',
      'Montreux Record: Register of Ramsar sites facing ecological change (Keoladeo National Park & Loktak Lake in India).',
      'MISHTI Scheme: Mangrove Initiative for Shoreline Habitats & Tangible Incomes.',
    ],
    importantFactsGu: [
      'ગુજરાતના ૪ રામસર સ્થળો: નળસરોવર (અમદાવાદ/સુરેન્દ્રનગર), થોળ (મહેસાણા), વઢવાણા (વડોદરા), ખીજડિયા (જામનગર).',
      'વિશ્વ આર્દ્રભૂમિ દિવસ: દર વર્ષે ૨ ફેબ્રુઆરી.',
      'મોન્ટ્રેક્સ રેકોર્ડ: પર્યાવરણીય જોખમ ધરાવતા રામસર સ્થળોની યાદી (ભારતમાં કેવલાદેવ અને લોકટક).',
      'MISHTI યોજના: દરિયાકાંઠાના મેન્ગ્રુવ જંગલોના સંવર્ધન માટેની યોજના.',
    ],
    staticGkConnectionEn:
      'Wetland Conservation and Management Rules, 2017; Wildlife Protection Act, 1972; Central Asian Flyway.',
    staticGkConnectionGu:
      'વેટલેન્ડ કન્ઝર્વેશન નિયમો ૨૦૧૭; વન્યજીવ સંરક્ષણ અધિનિયમ ૧૯૭૨; સેન્ટ્રલ એશિયન ફ્લાયવે.',
    relatedBookNameEn: 'Sankalp Environment & Geography -> Protected Areas & Wetlands',
    relatedBookNameGu: 'સંકલ્પ પર્યાવરણ અને ભૂગોળ -> અભયારણ્યો અને આર્દ્રભૂમિ',
    gpscRelevanceEn:
      'Frequently asked in GPSC Prelims: exact districts of Gujarat’s 4 Ramsar sites (Nalsarovar, Thol, Wadhvana, Khijadiya) and chronological order.',
    gpscRelevanceGu:
      'GPSC પ્રિલિમ્સમાં વારંવાર પૂછાતા પ્રશ્નો: ગુજરાતના ૪ રામસર સ્થળોના જિલ્લાઓ (નળસરોવર, થોળ, વઢવાણા, ખીજડિયા).',
    upscRelevanceEn:
      'UPSC GS Paper III (Conservation, environmental pollution and degradation) and Prelims Environment section.',
    upscRelevanceGu:
      'UPSC GS પેપર-૩ (પર્યાવરણ સંરક્ષણ, જૈવવિવિધતા) અને પ્રિલિમ્સ પર્યાવરણ વિભાગ.',
    prelimsMcqs: [
      {
        id: 'mcq-ramsar-1',
        questionEn:
          'Which of the following is NOT one of the four Ramsar Wetland Sites located in Gujarat?',
        questionGu:
          'નીચેના પૈકી કયું સ્થળ ગુજરાતના ચાર રામસર આર્દ્રભૂમિ સ્થળોમાં સામેલ નથી?',
        options: [
          { id: 'a', textEn: 'Nalsarovar Bird Sanctuary', textGu: 'નળસરોવર પક્ષી અભયારણ્ય', isCorrect: false },
          { id: 'b', textEn: 'Thol Lake Wildlife Sanctuary', textGu: 'થોળ સરોવર વન્યજીવ અભયારણ્ય', isCorrect: false },
          { id: 'c', textEn: 'Wadhvana Wetland', textGu: 'વઢવાણા આર્દ્રભૂમિ', isCorrect: false },
          { id: 'd', textEn: 'Velavadar Blackbuck National Park', textGu: 'વેળાવદર કાળિયાર રાષ્ટ્રીય ઉદ્યાન', isCorrect: true },
        ],
        explanationEn:
          'Velavadar is a grassland National Park known for Blackbucks, not a Ramsar site. Gujarat’s 4 Ramsar sites are Nalsarovar, Thol, Wadhvana, and Khijadiya.',
        explanationGu:
          'વેળાવદર એ કાળિયાર માટે જાણીતું ઘાસના મેદાનનું રાષ્ટ્રીય ઉદ્યાન છે, રામસર સ્થળ નથી. ગુજરાતના ૪ રામસર સ્થળો નળસરોવર, થોળ, વઢવાણા અને ખીજડિયા છે.',
      },
    ],
    mainsQuestionEn:
      'Discuss the ecological and economic importance of coastal wetlands and mangroves in Gujarat in mitigating climate-induced disasters. (150 words)',
    mainsQuestionGu:
      'આબોહવા સંબંધિત આપત્તિઓને ઘટાડવામાં ગુજરાતની દરિયાકાંઠાની આર્દ્રભૂમિ અને મેન્ગ્રુવના પરિસ્થિતિકીય અને આર્થિક મહત્વની ચર્ચા કરો. (૧૫૦ શબ્દો)',
    sourceName: 'PIB & MoEFCC',
    sourceUrl: 'https://www.pib.gov.in/',
  },
  {
    id: 'ca-2026-04-prs-parliamentary-bills',
    date: '14 Apr 2026',
    isoDate: '2026-04-14',
    monthKey: '2026-04',
    monthLabelEn: 'April 2026',
    monthLabelGu: 'એપ્રિલ ૨૦૨૬',
    category: 'national',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-2',
    headlineEn: 'Parliamentary Functioning: Money Bills vs Financial Bills & Committee Scrutiny',
    headlineGu: 'સંસદીય કાર્યપ્રણાલી: નાણા ખરડો (Money Bill) વિરુદ્ધ નાણાકીય ખરડો અને સમિતિ ચકાસણી',
    topicTagEn: 'Indian Polity -> Parliament, Legislative Procedures & Committees',
    topicTagGu: 'ભારતીય રાજ્યવ્યવસ્થા -> સંસદ, કાયદાકીય પ્રક્રિયા અને સમિતિઓ',
    whatHappenedEn:
      'Legislative reviews highlighted the distinction between Money Bills (Article 110) and Financial Bills (Article 117), alongside the role of Departmentally Related Standing Committees (DRSCs) in improving law-making quality.',
    whatHappenedGu:
      'કાયદાકીય સમીક્ષાઓમાં નાણા ખરડા (અનુચ્છેદ ૧૧૦) અને નાણાકીય ખરડા (અનુચ્છેદ ૧૧૭) વચ્ચેના તફાવત તેમજ કાયદાની ગુણવત્તા સુધારવામાં સંસદીય સ્થાયી સમિતિઓ (DRSCs) ની ભૂમિકા પર પ્રકાશ પાડવામાં આવ્યો.',
    whyInNewsEn:
      'Ensuring bicameral accountability of the Rajya Sabha and thorough technical scrutiny of complex bills before passage in Parliament.',
    whyInNewsGu:
      'રાજ્યસભાની દ્વિગૃહી જવાબદેહિતા સુનિશ્ચિત કરવા અને સંસદમાં ખરડા પસાર થતા પહેલા તેની ઊંડાણપૂર્વક તકનીકી તપાસ કરવા માટે.',
    detailedExplanationEn:
      'Under Article 110, a Money Bill deals exclusively with matters specified in sub-clauses (a) to (g) (taxation, borrowing, Consolidated Fund). Only the Lok Sabha Speaker certifies a bill as a Money Bill, and Rajya Sabha can only recommend amendments within 14 days without rejecting or amending it directly. By contrast, Financial Bills Category I (Article 117(1)) and Category II (Article 117(3)) allow full Rajya Sabha powers to amend or reject, and permit a Joint Sitting (Article 108) in case of deadlock.',
    detailedExplanationGu:
      'અનુચ્છેદ ૧૧૦ હેઠળ નાણા ખરડો માત્ર કરવેરા, ઉધાર અને સંચિત નિધિને લગતી બાબતો પૂરતો મર્યાદિત હોય છે. તેને નાણા ખરડા તરીકે પ્રમાણિત કરવાની અંતિમ સત્તા લોકસભાના અધ્યક્ષ (Speaker) પાસે હોય છે અને રાજ્યસભા તેને માત્ર ૧૪ દિવસ સુધી રોકી શકે છે. તેનાથી વિપરીત, નાણાકીય ખરડા (અનુચ્છેદ ૧૧૭) માં રાજ્યસભા પાસે સમાન સત્તાઓ હોય છે અને સંયુક્ત બેઠક (અનુચ્છેદ ૧૦૮) બોલાવી શકાય છે.',
    importantFactsEn: [
      'Article 110: Definition of Money Bills; Speaker’s certification is final.',
      'Rajya Sabha Time Limit: Maximum 14 days for Money Bills; President cannot return a Money Bill for reconsideration.',
      'No Joint Sitting (Article 108) for Money Bills or Constitutional Amendment Bills (Article 368).',
      'DRSCs: 24 Departmentally Related Standing Committees (16 under Lok Sabha, 8 under Rajya Sabha).',
    ],
    importantFactsGu: [
      'અનુચ્છેદ ૧૧૦: નાણા ખરડાની વ્યાખ્યા; લોકસભા અધ્યક્ષનું પ્રમાણપત્ર અંતિમ ગણાય છે.',
      'રાજ્યસભા સમયમર્યાદા: નાણા ખરડા માટે મહત્તમ ૧૪ દિવસ; રાષ્ટ્રપતિ તેને પુનર્વિચાર માટે પરત મોકલી શકતા નથી.',
      'સંયુક્ત બેઠક (અનુચ્છેદ ૧૦૮): નાણા ખરડા અને બંધારણીય સુધારા ખરડા (અનુચ્છેદ ૩૬૮) માટે સંયુક્ત બેઠકની જોગવાઈ નથી.',
      'સ્થાયી સમિતિઓ: કુલ ૨૪ DRSCs (૧૬ લોકસભા હેઠળ અને ૮ રાજ્યસભા હેઠળ).',
    ],
    staticGkConnectionEn:
      'Parliamentary Procedures, Types of Bills (Ordinary, Money, Financial, Constitutional Amendment), Speaker’s Powers, and Parliamentary Committees.',
    staticGkConnectionGu:
      'સંસદીય પ્રક્રિયાઓ, ખરડાના પ્રકારો (સામાન્ય, નાણા, નાણાકીય, બંધારણીય સુધારા) અને સંસદીય સમિતિઓ.',
    relatedBookNameEn: 'Sankalp Indian Polity -> Parliament & Legislative Procedure',
    relatedBookNameGu: 'સંકલ્પ ભારતીય બંધારણ -> સંસદ અને કાયદાકીય પ્રક્રિયા',
    gpscRelevanceEn:
      'Classic high-yield GPSC Prelims topic: differences between Article 110 and Article 117, 14-day rule, and Joint Sitting applicability.',
    gpscRelevanceGu:
      'GPSC પ્રિલિમ્સનો અત્યંત મહત્વપૂર્ણ વિષય: અનુચ્છેદ ૧૧૦ અને ૧૧૭ વચ્ચેનો તફાવત, ૧૪ દિવસનો નિયમ અને સંયુક્ત બેઠક.',
    upscRelevanceEn:
      'UPSC GS Paper II (Parliament and State legislatures — structure, functioning, conduct of business, powers & privileges).',
    upscRelevanceGu:
      'UPSC GS પેપર-૨ (સંસદ અને રાજ્ય વિધાનમંડળો — રચના, કાર્યપદ્ધતિ અને સત્તાઓ).',
    prelimsMcqs: [
      {
        id: 'mcq-parl-1',
        questionEn:
          'With reference to a Money Bill under Article 110 of the Indian Constitution, which of the following statements is INCORRECT?',
        questionGu:
          'ભારતીય બંધારણના અનુચ્છેદ ૧૧૦ હેઠળ નાણા ખરડા (Money Bill) અંગે નીચેના પૈકી કયું વિધાન ખોટું છે?',
        options: [
          { id: 'a', textEn: 'It can only be introduced in the Lok Sabha with prior recommendation of the President.', textGu: 'તે રાષ્ટ્રપતિની પૂર્વ મંજૂરીથી માત્ર લોકસભામાં જ રજૂ કરી શકાય છે.', isCorrect: false },
          { id: 'b', textEn: 'The Rajya Sabha cannot amend or reject a Money Bill.', textGu: 'રાજ્યસભા નાણા ખરડામાં સુધારો કરી શકતી નથી કે તેને નકારી શકતી નથી.', isCorrect: false },
          { id: 'c', textEn: 'The President can return a Money Bill to Parliament for reconsideration.', textGu: 'રાષ્ટ્રપતિ નાણા ખરડાને સંસદમાં પુનર્વિચાર માટે પરત મોકલી શકે છે.', isCorrect: true },
          { id: 'd', textEn: 'The decision of the Speaker of the Lok Sabha on whether a bill is a Money Bill is final.', textGu: 'કોઈ ખરડો નાણા ખરડો છે કે નહીં તે અંગે લોકસભા અધ્યક્ષનો નિર્ણય અંતિમ હોય છે.', isCorrect: false },
        ],
        explanationEn:
          'Under Article 111, the President may either give assent or withhold assent to a Money Bill, but CANNOT return it for reconsideration by the Houses.',
        explanationGu:
          'અનુચ્છેદ ૧૧૧ હેઠળ રાષ્ટ્રપતિ નાણા ખરડાને મંજૂરી આપી શકે છે અથવા રોકી શકે છે, પરંતુ તેને પુનર્વિચાર માટે સંસદમાં પરત મોકલી શકતા નથી.',
      },
    ],
    mainsQuestionEn:
      'Examine the role of Parliamentary Standing Committees in strengthening legislative scrutiny and executive accountability in India. (150 words)',
    mainsQuestionGu:
      'ભારતમાં કાયદાકીય ચકાસણી અને કારોબારીની જવાબદેહિતાને મજબૂત બનાવવામાં સંસદીય સ્થાયી સમિતિઓની ભૂમિકાનું પરીક્ષણ કરો. (૧૫૦ શબ્દો)',
    sourceName: 'PRS Legislative Research',
    sourceUrl: 'https://prsindia.org/',
  },
  {
    id: 'ca-2026-01-republic-day-constitutional-values',
    date: '26 Jan 2026',
    isoDate: '2026-01-26',
    monthKey: '2026-01',
    monthLabelEn: 'January 2026',
    monthLabelGu: 'જાન્યુઆરી ૨૦૨૬',
    category: 'national',
    examTarget: 'Both',
    stage: 'Both',
    gsPaper: 'GS-2',
    headlineEn: 'Republic Day Reflections: Constitutional Morality, Cooperative Federalism & Preamble',
    headlineGu: 'પ્રજાસત્તાક દિવસ વિશેષ: બંધારણીય નૈતિકતા, સહકારી સંઘવાદ અને આમુખના આદર્શો',
    topicTagEn: 'Indian Polity -> Preamble, Federalism & Basic Structure',
    topicTagGu: 'ભારતીય રાજ્યવ્યવસ્થા -> આમુખ, સંઘવાદ અને મૂળભૂત માળખું',
    whatHappenedEn:
      'On Republic Day, national discourse highlighted the enduring significance of the Preamble’s ideals—Justice, Liberty, Equality, and Fraternity—and the institutional strengthening of Cooperative Federalism.',
    whatHappenedGu:
      'પ્રજાસત્તાક દિવસ નિમિત્તે બંધારણના આમુખમાં સમાવિષ્ટ ન્યાય, સ્વતંત્રતા, સમાનતા અને બંધુત્વના આદર્શો તેમજ સહકારી સંઘવાદ (Cooperative Federalism) ને મજબૂત કરવાના મહત્વ પર ભાર મૂકાયો.',
    whyInNewsEn:
      'India adopted its Constitution on 26 November 1949 and commenced it on 26 January 1950 (honouring the 1930 Purna Swaraj declaration), establishing a Sovereign, Socialist, Secular, Democratic Republic.',
    whyInNewsGu:
      'ભારતે ૨૬ નવેમ્બર ૧૯૪૯ ના રોજ બંધારણ અપનાવ્યું અને ૨૬ જાન્યુઆરી ૧૯૫૦ (૧૯૩૦ ના પૂર્ણ સ્વરાજ દિવસની યાદમાં) ના રોજ અમલમાં મૂકીને સાર્વભૌમ, લોકશાહી પ્રજાસત્તાકની સ્થાપના કરી.',
    detailedExplanationEn:
      'The Preamble serves as the philosophical key to the Indian Constitution. In Kesavananda Bharati v. State of Kerala (1973), the Supreme Court held that the Preamble is an integral part of the Constitution and its core values form part of the "Basic Structure". Cooperative Federalism—exemplified by institutions like the GST Council (Article 279A), NITI Aayog, and Inter-State Council (Article 263)—balances Union coordination with State autonomy.',
    detailedExplanationGu:
      'આમુખ એ ભારતીય બંધારણની દાર્શનિક ચાવી છે. કેશવાનંદ ભારતી કેસ (૧૯૭૩) માં સુપ્રીમ કોર્ટે ઠરાવ્યું કે આમુખ બંધારણનો અભિન્ન અંગ છે અને તેના મૂળભૂત આદર્શો "મૂળભૂત માળખા" (Basic Structure) નો ભાગ છે. GST કાઉન્સિલ (અનુચ્છેદ 279A) અને આંતર-રાજ્ય પરિષદ (અનુચ્છેદ ૨૬૩) સહકારી સંઘવાદના ઉત્તમ ઉદાહરણો છે.',
    importantFactsEn: [
      '42nd Constitutional Amendment Act, 1976: Added three words to the Preamble — "Socialist", "Secular", and "Integrity".',
      'Date of Adoption: 26 November 1949 (Constitution Day). Date of Commencement: 26 January 1950 (Republic Day).',
      'Cooperative Federalism Bodies: Inter-State Council (Art 263), GST Council (Art 279A), Finance Commission (Art 280).',
    ],
    importantFactsGu: [
      '૪૨ મો બંધારણીય સુધારો, ૧૯૭૬: આમુખમાં ત્રણ શબ્દો ઉમેરાયા — "સમાજવાદી" (Socialist), "ધર્મનિરપેક્ષ" (Secular) અને "અખંડિતતા" (Integrity).',
      'અપનાવ્યાની તારીખ: ૨૬ નવેમ્બર ૧૯૪૯ (બંધારણ દિવસ). અમલની તારીખ: ૨૬ જાન્યુઆરી ૧૯૫૦.',
      'સહકારી સંઘવાદની સંસ્થાઓ: આંતર-રાજ્ય પરિષદ (અનુ. ૨૬૩), GST કાઉન્સિલ (અનુ. 279A), નાણા આયોગ (અનુ. ૨૮૦).',
    ],
    staticGkConnectionEn:
      'Making of the Constitution, Preamble Keywords, Basic Structure Doctrine, and Centre-State Relations.',
    staticGkConnectionGu:
      'બંધારણનું ઘડતર, આમુખના શબ્દો, મૂળભૂત માળખાનો સિદ્ધાંત અને કેન્દ્ર-રાજ્ય સંબંધો.',
    relatedBookNameEn: 'Sankalp Indian Polity -> Preamble & Making of the Constitution',
    relatedBookNameGu: 'સંકલ્પ ભારતીય બંધારણ -> આમુખ અને બંધારણનું ઘડતર',
    gpscRelevanceEn:
      'GPSC Prelims regularly tests the exact sequence of Preamble words, 42nd Amendment additions, and Articles 263 / 279A.',
    gpscRelevanceGu:
      'GPSC પ્રિલિમ્સમાં આમુખના શબ્દોનો ક્રમ, ૪૨ મા સુધારા દ્વારા ઉમેરાયેલા શબ્દો અને અનુચ્છેદ ૨૬૩/279A અંગે પ્રશ્નો પૂછાય છે.',
    upscRelevanceEn:
      'UPSC GS Paper II (Indian Constitution, Basic Structure Doctrine, and Federalism) & Essay Paper.',
    upscRelevanceGu:
      'UPSC GS પેપર-૨ (ભારતીય બંધારણ, મૂળભૂત માળખું, સંઘવાદ) અને નિબંધ (Essay) પેપર.',
    prelimsMcqs: [
      {
        id: 'mcq-rep-1',
        questionEn:
          'Which three words were inserted into the Preamble of the Indian Constitution by the 42nd Constitutional Amendment Act, 1976?',
        questionGu:
          '૪૨ મા બંધારણીય સુધારા અધિનિયમ, ૧૯૭૬ દ્વારા ભારતીય બંધારણના આમુખમાં કયા ત્રણ શબ્દો ઉમેરવામાં આવ્યા હતા?',
        options: [
          { id: 'a', textEn: 'Sovereign, Democratic, Republic', textGu: 'સાર્વભૌમ, લોકશાહી, પ્રજાસત્તાક', isCorrect: false },
          { id: 'b', textEn: 'Socialist, Secular, Integrity', textGu: 'સમાજવાદી, ધર્મનિરપેક્ષ, અખંડિતતા', isCorrect: true },
          { id: 'c', textEn: 'Justice, Liberty, Equality', textGu: 'ન્યાય, સ્વતંત્રતા, સમાનતા', isCorrect: false },
          { id: 'd', textEn: 'Federal, Secular, Fraternity', textGu: 'સંઘીય, ધર્મનિરપેક્ષ, બંધુત્વ', isCorrect: false },
        ],
        explanationEn:
          'The 42nd Amendment Act (1976) amended the Preamble only once, adding "Socialist", "Secular", and "Integrity".',
        explanationGu:
          '૪૨ મા બંધારણીય સુધારા (૧૯૭૬) દ્વારા આમુખમાં માત્ર એક જ વાર સુધારો કરીને "સમાજવાદી", "ધર્મનિરપેક્ષ" અને "અખંડિતતા" શબ્દો ઉમેરાયા હતા.',
      },
    ],
    mainsQuestionEn:
      '"Cooperative Federalism is the cornerstone of India’s governance architecture, yet fiscal and institutional frictions persist." Discuss with examples. (250 words)',
    mainsQuestionGu:
      '"સહકારી સંઘવાદ ભારતના શાસન માળખાનો આધારસ્તંભ છે, તેમ છતાં રાજકોષીય અને સંસ્થાકીય ઘર્ષણો જોવા મળે છે." ઉદાહરણો સાથે ચર્ચા કરો. (૨૫૦ શબ્દો)',
    sourceName: 'PIB & UPSC Official Portal',
    sourceUrl: 'https://www.pib.gov.in/',
  },
];
