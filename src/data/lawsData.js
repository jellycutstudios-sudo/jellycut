/**
 * Single source of truth for Jellycut Studios — The 11 Laws of Marketing.
 * Primary experience (/laws): Original, conversational Malayalam written for
 * Kerala business owners, creators, and founders.
 * Equivalent English edition (/en/laws): Independent, natural English copy.
 */

export const LAWS_META = {
  publishedDate: '2027-01-01',
  modifiedDate: '2027-01-01',
  campaignUrl:
    'https://www.jellycutstudio.com/laws?utm_source=instagram&utm_medium=dm&utm_campaign=11_marketing_laws&utm_content=comment_laws',
  canonicalMl: 'https://www.jellycutstudio.com/laws',
  canonicalEn: 'https://www.jellycutstudio.com/en/laws',
  ogImageMl: '/og-laws-ml.jpg',
  ogImageEn: '/og-laws-en.jpg',
};

export const LAWS_REFERENCES = [
  {
    id: 'kahneman-nobel',
    title: 'Daniel Kahneman — Nobel Prize Facts (2002)',
    publisher: 'The Nobel Foundation',
    url: 'https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/facts/',
    note: {
      ml: 'ആളുകൾ തീരുമാനങ്ങൾ എടുക്കുമ്പോൾ നഷ്ടത്തെ എങ്ങനെ കാണുന്നു (Loss Aversion, Prospect Theory) എന്നതിനെക്കുറിച്ചുള്ള അടിസ്ഥാന പഠനം.',
      en: 'Foundational reference on decision-making under uncertainty, prospect theory, and loss aversion.',
    },
  },
  {
    id: 'nng-interaction-cost',
    title: 'Interaction Cost: Definition',
    publisher: 'Nielsen Norman Group',
    url: 'https://www.nngroup.com/articles/interaction-cost/',
    note: {
      ml: 'അനാവശ്യ സ്റ്റെപ്പുകൾ കൂട്ടിയാൽ ആളുകൾ എങ്ങനെയാണ് വാങ്ങുന്നതിന് മുൻപേ മടിച്ചു പോകുന്നത് എന്ന് വിശദീകരിക്കുന്ന ആർട്ടിക്കിൾ.',
      en: 'How unnecessary mental and physical effort increases friction in digital customer journeys.',
    },
  },
  {
    id: 'apa-mere-exposure',
    title: 'Mere-Exposure Effect',
    publisher: 'APA Dictionary of Psychology',
    url: 'https://dictionary.apa.org/mere-exposure-effect',
    note: {
      ml: 'ഒരു കാര്യം വീണ്ടും വീണ്ടും കാണുമ്പോൾ മനസ്സിൽ പരിചയവും ഇഷ്ടവും ഉണ്ടാകുന്നത് എങ്ങനെയെന്ന് പറയുന്ന നിർവചനം.',
      en: 'Psychological definition of how repeated exposure shapes familiarity and preference.',
    },
  },
];

export const LAWS_PORTFOLIO = [
  {
    slug: 'filbey-neural-crunch',
    title: 'Filbey — The Neural Crunch',
    category: 'AI Video Ads',
    image: '/filbey_f2_sauce.jpg',
    lawBadge: { ml: '01 · ATTENTION', en: 'LAW 01 · ATTENTION' },
    note: {
      ml: 'ലോഗോ കാണിച്ച് തുടങ്ങാതെ, കാണുമ്പോൾ തന്നെ കണ്ണ് നിൽക്കുന്ന ഫുഡ് ക്ലോസ്-അപ്പ് വെച്ചാണ് ആദ്യ സെക്കൻഡ് തുടങ്ങുന്നത്.',
      en: 'Opens on tactile food close-ups instead of a logo slate to earn attention in the opening frame.',
    },
    alt: {
      ml: 'Filbey AI വീഡിയോ പരസ്യത്തിലെ ശ്രദ്ധ പിടിക്കുന്ന സോസ് ക്ലോസ്-അപ്പ് ഫ്രെയിം',
      en: 'Close-up sauce splash frame from the Filbey AI video ad illustrating visual attention',
    },
  },
  {
    slug: 'showaiter-plus-halwa-branding',
    title: 'Showaiter Plus',
    category: 'Branding',
    image: '/showaiter_tasting_box.webp',
    lawBadge: { ml: '08 & 09 · REPETITION & ASSOCIATION', en: 'LAW 08 & 09 · REPETITION & ASSOCIATION' },
    note: {
      ml: 'ബോക്സ്, ബാഗ്, ഷോപ്പ് — എല്ലായിടത്തും ഒരേ കളറും സ്റ്റൈലും. കണ്ടാലുടൻ പ്രീമിയം ഗിഫ്റ്റ് എന്നൊരു ഫീൽ മനസ്സിൽ വരും.',
      en: 'Consistent palette, typography, and gifting cues across packaging and retail build recognizable heritage and craft associations.',
    },
    alt: {
      ml: 'Showaiter Plus ബഹ്‌റൈനി ഹൽവ ബ്രാൻഡിങ്ങിന്റെ ലക്ഷ്വറി ടേസ്റ്റിങ് ബോക്സ്',
      en: 'Showaiter Plus luxury halwa tasting box demonstrating consistent brand repetition and association',
    },
  },
  {
    slug: 'treat-in-kerala',
    title: 'Treat In Kerala',
    category: 'Websites',
    image: '/treat_kerala_home.webp',
    lawBadge: { ml: '04 · FRICTION', en: 'LAW 04 · FRICTION' },
    note: {
      ml: 'ഇംഗ്ലീഷും അറബിക്കും, നേരിട്ടുള്ള ചികിത്സാ നിരക്കുകളും, എളുപ്പത്തിൽ കോൺടാക്റ്റ് ചെയ്യാനുള്ള വഴിയും — തിരഞ്ഞ് കഷ്ടപ്പെടേണ്ട.',
      en: 'Bilingual English and Arabic (RTL) navigation with direct hospital rates removes unnecessary steps for international patients.',
    },
    alt: {
      ml: 'Treat In Kerala വെബ്‌സൈറ്റ് ലാപ്‌ടോപ്പിലും അറബിക് RTL മൊബൈൽ വ്യൂവിലും',
      en: 'Treat In Kerala bilingual English and Arabic RTL website reducing booking friction',
    },
  },
];

export const LAWS_COPY = {
  ml: {
    lang: 'ml',
    htmlLang: 'ml',
    ogLocale: 'ml_IN',
    canonical: LAWS_META.canonicalMl,
    alternateUrl: LAWS_META.canonicalEn,
    ogImage: LAWS_META.ogImageMl,
    seoTitle: '11 Marketing Laws — നല്ല ഓഫറുണ്ടായിട്ടും സെയിൽസ് ഇല്ലേ? | Jellycut Studios',
    seoDescription:
      'നല്ല പ്രോഡക്റ്റും ഓഫറും ഉണ്ടായിട്ടും സെയിൽസ് കുറയുന്നോ? ചായ കുടിച്ച് സംസാരിക്കുന്ന പോലെ ലളിതമായ മലയാളത്തിൽ 11 Marketing Laws, ഉദാഹരണങ്ങൾ, ചെക്ക്‌ലിസ്റ്റ്.',
    breadcrumbHome: 'ഹോം',
    breadcrumbCurrent: '11 Marketing Laws',
    nav: {
      home: 'Jellycut Studios',
      chaptersLabel: 'നിയമങ്ങൾ',
      checklistLabel: 'ചെക്ക്‌ലിസ്റ്റ്',
      switchToLabel: 'English',
      switchToHref: '/en/laws',
    },
    hero: {
      eyebrow: 'THE JELLYCUT PLAYBOOK / 01',
      h1: 'നല്ല ഓഫറുണ്ട്. എന്നിട്ടും സെയിൽസ് ഇല്ലേ?',
      h1Sub: 'നിങ്ങൾ അറിഞ്ഞിരിക്കേണ്ട 11 Marketing Laws.',
      descriptionParts: [
        'നല്ലൊരു പ്രോഡക്റ്റ് ഉണ്ടായാൽ മാത്രം പോരാ. ആളുകൾ അത് ശ്രദ്ധിക്കണം, ഇഷ്ടപ്പെടണം, വിശ്വസിക്കണം.',
        'ചില പരസ്യങ്ങൾ കണ്ടാൽ നമ്മൾ ഉടനെ വാങ്ങും. മറ്റു ചിലത് കണ്ടില്ലെന്ന് നടിച്ച് സ്ക്രോൾ ചെയ്യും. എന്തുകൊണ്ടാണെന്ന് ചിന്തിച്ചിട്ടുണ്ടോ?',
        'അതിന്റെ പിന്നിലുള്ള പതിനൊന്ന് കാര്യങ്ങളാണ് നമ്മൾ ഇവിടെ നോക്കുന്നത്. നിങ്ങളുടെ സ്വന്തം ബിസിനസിലും ഉപയോഗിക്കാവുന്ന സിംപിൾ കാര്യങ്ങൾ.',
      ],
      primaryCta: '11 കാര്യങ്ങളും അറിയാം',
      secondaryCta: 'എന്റെ മാർക്കറ്റിങ് ചെക്ക് ചെയ്യാം',
      credibility: 'Jellycut Studios-ന്റെ ഒരു സൗജന്യ മാർക്കറ്റിങ് ഗൈഡ്.',
      illustrationCaption: 'ഒരേ പ്രോഡക്റ്റ്, ഒരേ ഓഫർ. പക്ഷേ അവതരിപ്പിക്കുന്ന രീതി മാറിയാൽ ആളുകളുടെ പ്രതികരണവും മാറും.',
      illustrationAlt: 'നല്ല ഓഫറും നല്ല മാർക്കറ്റിങ്ങും തമ്മിലുള്ള വ്യത്യാസം കാണിക്കുന്ന ഡയഗ്രം',
    },
    quickAnswer: {
      eyebrow: 'ചുരുക്കത്തിൽ',
      heading: 'എന്താണ് ഈ 11 Marketing Laws?',
      body: 'ഒരു കസ്റ്റമർ നിങ്ങളുടെ പോസ്റ്റ് കണ്ട്, വിശ്വസിച്ച്, വാങ്ങാൻ തീരുമാനിക്കുന്നത് എങ്ങനെയാണെന്ന് മനസ്സിലാക്കാൻ സഹായിക്കുന്ന 11 സിംപിൾ കാര്യങ്ങളാണ് ഇത്.',
      disclaimer:
        'ഒരു കാര്യം വ്യക്തമാക്കാം — ഇത് ശാസ്ത്രീയമായി ഗ്യാരണ്ടി തരുന്ന നിയമങ്ങളല്ല; പല ബിസിനസുകളിലും വർക്ക് ചെയ്യുന്ന പ്രായോഗിക മാർക്കറ്റിങ് കാര്യങ്ങളാണ്.',
      indexHeading: 'ഇവയാണ് ആ 11 കാര്യങ്ങൾ',
      metaNote: 'അവസാനം അപ്‌ഡേറ്റ് ചെയ്തത്: ജനുവരി 2027 · Jellycut Studios',
    },
    labels: {
      example: 'ഉദാഹരണം',
      mistake: 'ചെയ്യരുതാത്തത്',
      action: 'ഒന്ന് ചെയ്തു നോക്കൂ!',
      lawPrefix: 'LAW',
      of: 'of',
      backToIndex: 'മുകളിലേക്ക്',
      nextLaw: 'അടുത്തത്',
    },
    laws: [
      {
        num: '01',
        slug: 'attention',
        term: 'Attention',
        headline: 'ആദ്യം ആളുകൾ നിങ്ങളെ ശ്രദ്ധിക്കണം.',
        situation: 'ഇൻസ്റ്റാഗ്രാമിൽ നമ്മൾ ഒരു ദിവസം നൂറുകണക്കിന് റീലുകളാണ് സ്ക്രോൾ ചെയ്ത് വിടുന്നത്, അല്ലേ?',
        explanation:
          'ആ തിരക്കിനിടയിൽ ആളുകൾ ആദ്യം നിങ്ങളുടെ പോസ്റ്റ് കണ്ട് ഒന്ന് നിൽക്കണം. ആരും നിർത്തി നോക്കിയില്ലെങ്കിൽ, നിങ്ങളുടെ കയ്യിലുള്ള ഏറ്റവും നല്ല ഓഫർ പോലും ആരുമറിയാതെ കടന്നുപോകും.',
        example:
          'ഒരു റസ്റ്റോറന്റ് റീൽ തുടങ്ങുന്നത് അവരുടെ ലോഗോയും സ്ഥലത്തിന്റെ പേരും കാണിച്ചാണ്. മറ്റൊരാൾ ചൂടുള്ള, കാണുമ്പോൾ തന്നെ കൊതി തോന്നുന്ന ബിരിയാണിയുടെ ഒരു ക്ലോസ്-അപ്പ് വെച്ചാണ് തുടങ്ങുന്നത്. നമ്മൾ ഏത് വീഡിയോയിലായിരിക്കും കൈ നിർത്തി നോക്കുക?',
        mistake: 'ആദ്യത്തെ 3 സെക്കൻഡ് കറങ്ങുന്ന ലോഗോയോ, "Welcome to our page" പോലുള്ള സാധാരണ ഇൻട്രോയോ കാണിച്ച് കളയുന്നത്.',
        action: 'നിങ്ങളുടെ അടുത്ത Reel അല്ലെങ്കിൽ വീഡിയോ പോസ്റ്റ് അപ്‌ലോഡ് ചെയ്യുന്നതിന് മുമ്പ്, ആദ്യത്തെ 3 സെക്കൻഡ് മാത്രം ഒന്ന് കാണുക. ഒരു അപരിചിതൻ അവിടെ നിർത്തി നോക്കുമോ?',
        caption: 'തിരക്കേറിയ ഫീഡിൽ വ്യത്യസ്തമായ ഒരു തുടക്കം ഉടൻ കണ്ണ് പിടിച്ചുനിർത്തും.',
        alt: 'നിരവധി സാധാരണ പോസ്റ്റുകൾക്കിടയിൽ ഒരു വ്യത്യസ്തമായ റീൽ ശ്രദ്ധ നേടുന്ന ഡയഗ്രം',
      },
      {
        num: '02',
        slug: 'relevance',
        term: 'Relevance',
        headline: 'ഇത് എനിക്ക് വേണ്ടിയുള്ളതാണോ?',
        situation: 'നിങ്ങളുടെ കല്യാണം അടുത്ത മാസമാണെന്ന് കരുതുക. അപ്പോൾ റോഡിൽ കണ്ട രണ്ട് ബോർഡുകളിൽ ഏതാണ് നിങ്ങളുടെ കണ്ണിൽ പെടുക?',
        explanation:
          'ആളുകൾ എപ്പോഴും സ്വന്തം ആവശ്യങ്ങൾക്കാണ് ചെവി കൊടുക്കുന്നത്. "എല്ലാവർക്കും വേണ്ടി" എന്നൊരു പോസ്റ്റ് ഇട്ടാൽ ആർക്കും അത് സ്വന്തം കാര്യമാണെന്ന് തോന്നില്ല. എന്നാൽ ഒരു പ്രത്യേക കൂട്ടരുടെ പ്രശ്നം നേരെ പറഞ്ഞാൽ അവർ ഉടനെ ശ്രദ്ധിക്കും.',
        example:
          '"Big Dress Sale" എന്നൊരു സാധാരണ പോസ്റ്റർ ഒരു വശത്ത്. "കല്യാണത്തിന് ബഡ്ജറ്റിൽ നല്ല സാരിയോ ലഹങ്കയോ തിരയുന്നവരാണോ?" എന്നൊരു പോസ്റ്റ് മറുവശത്ത്. രണ്ടാമത്തെ പോസ്റ്റ് ശരിയായ കസ്റ്റമർ ഉറപ്പായും നിർത്തി വായിക്കും.',
        mistake: 'പ്രോഡക്റ്റിനെക്കുറിച്ച് മാത്രം വലിയ വിവരണം എഴുതുക; പക്ഷേ "ഇത് ആർക്ക് വേണ്ടിയാണ്?" എന്ന് പറയാൻ വിട്ടുപോകുക.',
        action: 'അടുത്ത പോസ്റ്റ് എഴുതുന്നതിന് മുമ്പ്, നിങ്ങളുടെ കസ്റ്റമർ ഇപ്പോൾ തല പുകയ്ക്കുന്ന ഒരു കൃത്യമായ കാര്യം മനസ്സിൽ കണ്ട് തുടങ്ങുക.',
        caption: 'എല്ലാവരോടും പറയുന്നത് ആരും കേൾക്കില്ല; കൃത്യമായ ആളോട് പറഞ്ഞാൽ കണക്റ്റ് ആകും.',
        alt: 'പൊതുവായ മെസേജും കൃത്യമായ കസ്റ്റമറിന് വേണ്ടിയുള്ള മെസേജും തമ്മിലുള്ള വ്യത്യാസം',
      },
      {
        num: '03',
        slug: 'emotion',
        term: 'Emotion',
        headline: 'ചിലത് നമ്മൾ വാങ്ങുന്നത് ഇഷ്ടം തോന്നിയിട്ടാണ്.',
        situation: 'ചുമ്മാ ഒന്ന് ആലോചിച്ചു നോക്കൂ — നമ്മൾ വാങ്ങുന്ന എല്ലാ സാധനങ്ങളും കണക്കും വിലയും മാത്രം നോക്കിയാണോ എടുക്കുന്നത്?',
        explanation:
          'അല്ല! ക്വാളിറ്റിയും വിലയും നോക്കും, ശരിയാണ്. പക്ഷേ അതിനോടൊപ്പം "ഇത് എനിക്ക് ഇഷ്ടപ്പെട്ടു", "ഇത് കൊടുത്താൽ അവർ സന്തോഷിക്കും" എന്നൊരു ഫീലിങ് കൂടിയാണ് നമ്മളെ തീരുമാനത്തിലേക്ക് കൊണ്ടുപോകുന്നത്.',
        example:
          'ഒരു ജ്വല്ലറി പരസ്യത്തിൽ വെറും പവന്റെ തൂക്കവും ഡിസൈനും മാത്രം പറയുന്നതിന് പകരം, ആദ്യ ശമ്പളം കൊണ്ട് അമ്മയ്ക്ക് ഒരു ചെയിൻ സമ്മാനിക്കുന്ന ചെറിയൊരു രംഗം കാണിച്ചാലോ? ആ പരസ്യം നമ്മുടെ മനസ്സിൽ തങ്ങും.',
        mistake: 'കടയിലെ സ്റ്റോക്ക് ലിസ്റ്റ് പോലെ വെറും ഫീച്ചറുകളും വിലയും മാത്രം നിരത്തി പോസ്റ്റ് ഇടുന്നത്.',
        action: 'അടുത്ത പരസ്യം കാണുമ്പോൾ കസ്റ്റമറുടെ മനസ്സിൽ എന്ത് ഫീലിങ് വരണം? "സന്തോഷം", "ധൈര്യം", "ആശ്വാസം" — അതിൽ ഒന്ന് തീരുമാനിച്ചേ കണ്ടന്റ് ഉണ്ടാക്കൂ.',
        caption: 'കണക്കുകൾ കാര്യം പറഞ്ഞുതരും; ഫീലിങ് ആണ് മനസ്സിൽ തങ്ങിനിൽക്കുന്നത്.',
        alt: 'വെറും ഫീച്ചറുകളും ഇമോഷണൽ ഫീലിങ്ങും താരതമ്യം ചെയ്യുന്ന ഡയഗ്രം',
      },
      {
        num: '04',
        slug: 'friction',
        term: 'Friction',
        headline: 'വാങ്ങുന്നത് ബുദ്ധിമുട്ടാക്കരുത്.',
        situation: 'ഇൻസ്റ്റാഗ്രാമിൽ ഒരു ഷർട്ട് കണ്ട് നിങ്ങൾക്ക് ഇഷ്ടമായി. പക്ഷേ വില ചോദിച്ചാൽ "DM check ചെയ്യൂ" എന്ന് മാത്രം, പിന്നെ ലിങ്ക് ചോദിക്കണം, ഫോം നിറയ്ക്കണം... നിങ്ങൾ അപ്പോഴും വാങ്ങുമോ?',
        explanation:
          'മിക്കവരും അവിടെവെച്ച് തിരിച്ച് പോരും! വാങ്ങാൻ തയ്യാറായി വരുന്ന കസ്റ്റമറുടെ വഴിയിൽ അനാവശ്യമായ സ്റ്റെപ്പുകളും സംശയങ്ങളും ഉണ്ടായാൽ നല്ല Sales അവിടെ നഷ്ടപ്പെടും.',
        example:
          'ഒരു ഇൻസ്റ്റാഗ്രാം ക്ലോത്തിങ് ബിസിനസ്സ് വിലയും സൈസും ചോദിക്കാൻ വലിയൊരു ഫോം കൊടുക്കുന്നു. വേറൊരാൾ പോസ്റ്റിന് താഴെ തന്നെ വിലയും വ്യക്തമായ WhatsApp ഓർഡർ ബട്ടണും വെക്കുന്നു. കസ്റ്റമർ സ്വാഭാവികമായും എളുപ്പമുള്ള വഴിയാണ് എടുക്കുക.',
        mistake: 'എല്ലാത്തിനും "DM for price" ഇട്ടു വെക്കലും, ഫോണിൽ തുറക്കാൻ തന്നെ പാടുപെടുന്ന വെബ്സൈറ്റും.',
        action: 'ഒരു പുതിയ കസ്റ്റമറായി നിങ്ങളുടെ പേജിലോ വെബ്സൈറ്റിലോ കയറി നോക്കൂ. ഏറ്റവും ബോറടിപ്പിക്കുന്ന ഒരൊറ്റ സ്റ്റെപ്പ് ഇന്ന് തന്നെ ഒഴിവാക്കൂ.',
        caption: 'വളഞ്ഞ 6 സ്റ്റെപ്പുകളെക്കാൾ, നേരെയുള്ള 3 സ്റ്റെപ്പുകളാണ് കസ്റ്റമർക്ക് ഇഷ്ടം.',
        alt: 'ആറ് സ്റ്റെപ്പുള്ള ബുദ്ധിമുട്ടുള്ള വാങ്ങൽ വഴി മൂന്ന് സ്റ്റെപ്പായി ലളിതമാക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '05',
        slug: 'urgency',
        term: 'Urgency',
        headline: 'എന്തിന് ഇപ്പോൾ വാങ്ങണം?',
        situation: '"നല്ലതാണ്, പിന്നെ വാങ്ങാം" എന്ന് പറഞ്ഞ് നമ്മൾ സേവ് ചെയ്തു വെച്ച എത്ര പോസ്റ്റുകൾ ഫോണിലുണ്ട്?',
        explanation:
          'അങ്ങനെ മാറ്റിവെക്കുന്നതിൽ പലതും പിന്നീട് ആരും വാങ്ങാറില്ല. പക്ഷേ സത്യസന്ധമായ ഒരു അവസാന തീയതിയോ, പരിമിതമായ സ്റ്റോക്കോ ഉണ്ടെങ്കിൽ, ഇഷ്ടപ്പെട്ട കസ്റ്റമർ അപ്പോൾ തന്നെ തീരുമാനമെടുക്കും.',
        example:
          'ഓണത്തിനോ ക്രിസ്മസിനോ ഹോം ബേക്കറി ഉണ്ടാക്കുന്ന കേക്ക് ബോക്സ്, ദിവസം ഇത്ര എണ്ണമേ ചെയ്യാൻ പറ്റൂ എന്നതിനാൽ "ബുക്കിങ് വെള്ളിയാഴ്ച വൈകുന്നേരം വരെ" എന്ന് വ്യക്തമായി പറയുന്നത്. അത് സത്യമായ കാരണം കൊണ്ടാണ്.',
        mistake: 'കസ്റ്റമറെ പറ്റിക്കാൻ വ്യാജ ടൈമറുകളും, "Last 2 pieces!" എന്നും എന്നും പറയുന്നത്. ഒരിക്കൽ പിടിയിലായാൽ പിന്നെ ആരും വിശ്വസിക്കില്ല.',
        action: 'നിങ്ങളുടെ പ്രോഡക്റ്റിനോ സർവീസിനോ ശരിക്കുമുള്ള ഒരു സമയപരിധിയോ പരിധിയോ ഉണ്ടെങ്കിൽ, അത് വളച്ചുകെട്ടില്ലാതെ വ്യക്തമായി പറയൂ.',
        caption: 'കള്ള ടൈമറല്ല; ശരിക്കുമുള്ള സമയപരിധിയും ബുക്കിങ് സ്ലോട്ടുകളുമാണ് വിശ്വാസം കൂട്ടുന്നത്.',
        alt: 'യഥാർത്ഥ ബുക്കിങ് സ്ലോട്ടുകളും ഡെഡ്‌ലൈനും കാണിക്കുന്ന കലണ്ടർ ഡയഗ്രം',
      },
      {
        num: '06',
        slug: 'identity',
        term: 'Identity',
        headline: 'നമ്മൾ ഉപയോഗിക്കുന്ന സാധനങ്ങളും നമ്മളെക്കുറിച്ച് പലതും പറയും.',
        situation: 'ഒരു ബ്രാൻഡഡ് കപ്പിൽ കാപ്പി കുടിക്കുമ്പോഴും, ഇഷ്ടപ്പെട്ട ഒരു സ്റ്റൈലിൽ ഡ്രസ്സ് ചെയ്യുമ്പോഴും നമ്മൾ ഒരു സാധനം മാത്രമാണോ ഉപയോഗിക്കുന്നത്?',
        explanation:
          'ചിലപ്പോഴൊക്കെ നമ്മൾ വാങ്ങുന്നത് "ഞാൻ ഇങ്ങനെയൊരു ആളാണ്" എന്ന് കാണിക്കാനും, അല്ലെങ്കിൽ "ഞാൻ അങ്ങനെയാകാൻ ആഗ്രഹിക്കുന്നു" എന്ന് തോന്നിപ്പിക്കാനും കൂടിയാണ്.',
        example:
          'ഒരാൾ നല്ല റണ്ണിങ് ഷൂ വാങ്ങുന്നത് ഓടാൻ സൗകര്യം ഉള്ളതുകൊണ്ട് മാത്രമല്ല — "ഞാൻ ആരോഗ്യവും ഫിറ്റ്നസ്സും ശ്രദ്ധിക്കുന്ന ഒരാളാണ്" എന്നൊരു ഇമേജ് കൂടി അതിനകത്തുണ്ട്.',
        mistake: 'പ്രോഡക്റ്റിന്റെ സാധാരണ ഉപയോഗം മാത്രം പറഞ്ഞ്, അത് ഉപയോഗിക്കുന്നവരുടെ സ്റ്റൈലിനെയും സ്വപ്നത്തെയും അവഗണിക്കുന്നത്.',
        action: 'നിങ്ങളുടെ പ്രോഡക്റ്റ് വാങ്ങുന്ന കസ്റ്റമർ എങ്ങനെയുള്ള ആളാകാനാണ് ആഗ്രഹിക്കുന്നത് എന്ന് ഒരു ചെറിയ വരിയിൽ എഴുതി നോക്കൂ.',
        caption: 'നല്ല ബ്രാൻഡുകൾ പ്രോഡക്റ്റിനൊപ്പം കസ്റ്റമറുടെ ഇമേജും ചേർത്ത് പറയും.',
        alt: 'ഒരു പ്രോഡക്റ്റും ആളുകൾ ആഗ്രഹിക്കുന്ന ലൈഫ്സ്റ്റൈൽ ഇമേജും ബന്ധിപ്പിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '07',
        slug: 'contrast',
        term: 'Contrast',
        headline: 'താരതമ്യം ചെയ്താൽ കാര്യം മനസ്സിലാകും.',
        situation: 'ഒരു ഫ്രീലാൻസർ "വെബ്സൈറ്റ് — ₹15,000" എന്ന് മാത്രം പറഞ്ഞാൽ അത് കൂടുതലാണോ കുറവാണോ എന്ന് കസ്റ്റമർക്ക് എങ്ങനെ മനസ്സിലാകും?',
        explanation:
          'ഒരൊറ്റ ഓപ്ഷൻ ഒറ്റയ്ക്ക് കാണുമ്പോൾ വിലയും ക്വാളിറ്റിയും അളക്കാൻ പ്രയാസമാണ്. എന്നാൽ വ്യത്യാസങ്ങൾ വ്യക്തമായി വെച്ച് രണ്ട് ഓപ്ഷനുകൾ അടുത്ത് കാണിച്ചാൽ ഏതാണ് തനിക്ക് വേണ്ടതെന്ന് കസ്റ്റമർക്ക് പെട്ടെന്ന് പിടികിട്ടും.',
        example:
          'ഒരു സർവീസ് ബിസിനസ്സ് "Basic" പാക്കേജിലും "Standard/Premium" പാക്കേജിലും കൃത്യമായി എന്തൊക്കെ കിട്ടും, എന്തൊക്കെ വ്യത്യാസമുണ്ടെന്ന് ചെറിയൊരു ടേബിളിൽ തെളിച്ചു കാണിക്കുന്നത്.',
        mistake: 'പഴയ വില വെറുതെ കൂട്ടി വെട്ടിയിട്ട് "വൻ ഡിസ്കൗണ്ട്!" എന്ന് പറ്റിക്കുകയോ, മറ്റുള്ളവരെ മോശമായി ചിത്രീകരിക്കുകയോ ചെയ്യുന്നത്.',
        action: 'നിങ്ങളുടെ പാക്കേജുകളോ ഓഫറുകളോ കസ്റ്റമർക്ക് ഒറ്റ നോട്ടത്തിൽ താരതമ്യം ചെയ്യാൻ പറ്റുന്ന രീതിയിൽ ഒന്നുകൂടി ക്ലിയർ ആക്കൂ.',
        caption: 'വ്യക്തമായി അടുത്ത് വെച്ചാൽ, വിലയല്ല — വാല്യു ആണ് ആദ്യം കണ്ണിൽ പെടുക.',
        alt: 'രണ്ട് സുതാര്യമായ പാക്കേജ് ഓപ്ഷനുകൾ തമ്മിലുള്ള വ്യക്തമായ താരതമ്യ ഡയഗ്രം',
      },
      {
        num: '08',
        slug: 'repetition',
        term: 'Repetition',
        headline: 'വീണ്ടും വീണ്ടും കണ്ടാലേ ഓർമ്മയിൽ നിൽക്കൂ.',
        situation: 'ഇൻസ്റ്റാഗ്രാമിൽ ഒരിക്കൽ മാത്രം കണ്ട ഒരു കടയുടെ പേര് ഒരാഴ്ച കഴിഞ്ഞാൽ നിങ്ങൾക്ക് ഓർമ്മയുണ്ടാകുമോ?',
        explanation:
          'ഇല്ലെന്ന് തന്നെ പറയാം. ഒരേ സ്റ്റൈലിൽ വീണ്ടും വീണ്ടും കാണുമ്പോഴാണ് ഒരു പേര് മനസ്സിൽ പതിഞ്ഞുകൂടുന്നത്. എന്നാൽ വെറുതെ ആവർത്തിച്ചാൽ മാത്രം വിശ്വാസം വരില്ല — കൊടുക്കുന്ന സാധനത്തിനും സർവീസിനും ക്വാളിറ്റി കൂടി വേണം.',
        example:
          'നമ്മുടെ നാട്ടിലെ ഒരു കഫേ — അവരുടെ Instagram പോസ്റ്റുകളിലും, കാപ്പി കപ്പിലും, ബോർഡിലും എപ്പോഴും ഒരേ കളറും ഫോണ്ടും ഒരേ ഫീലുമാണ്. കുറച്ചു തവണ കാണുമ്പോൾ തന്നെ ആ കളർ കണ്ടാൽ ആ കഫേ ഓർമ്മ വരും.',
        mistake: 'ഇന്ന് നീല, നാളെ മഞ്ഞ, അടുത്ത ദിവസം വേറെ ഫോണ്ട് — അങ്ങനെ മാറ്റിക്കൊണ്ടിരുന്നാൽ കസ്റ്റമർക്ക് അത് നിങ്ങളുടെ പേജാണെന്ന് തന്നെ തിരിച്ചറിയാൻ കഴിയില്ല.',
        action: 'അടുത്ത ഒരു മാസത്തേക്ക് ഒരു നിശ്ചിത കളർ സ്റ്റൈലും ടോണും ഉറപ്പിച്ച്, നിങ്ങളുടെ എല്ലാ പോസ്റ്റുകളിലും അത് തന്നെ ഉപയോഗിക്കൂ.',
        caption: 'എല്ലാ ടച്ച്‌പോയിന്റിലും ഒരേ മുഖം — കണ്ടുകണ്ട് അത് പരിചിതമാകും.',
        alt: 'പോസ്റ്റ്, ബാഗ്, കാർഡ്, സൈനേജ് എന്നിവയിലൂടെ ഒരേ ബ്രാൻഡ് ചിഹ്നം ആവർത്തിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '09',
        slug: 'association',
        term: 'Association',
        headline: 'നിങ്ങളുടെ ബ്രാൻഡ് കേൾക്കുമ്പോൾ എന്താണ് ഓർമ്മ വരുന്നത്?',
        situation: 'നാട്ടിൽ "ചായ" എന്ന് പറയുമ്പോൾ ചില കടകൾ, "നല്ല പായ്ക്കിങ്" എന്ന് പറയുമ്പോൾ ചില ബ്രാൻഡുകൾ — ഉടനെ മനസ്സിലേക്ക് വരാറില്ലേ?',
        explanation:
          'അതാണ് Brand Association. നിങ്ങൾ തുടർച്ചയായി കാണിക്കുന്ന കാര്യങ്ങളും അനുഭവങ്ങളും കൂടിച്ചേർന്നാണ് "ഇവർക്ക് ഇതാണ് പ്ലസ് പോയിന്റ്" എന്ന് ആളുകൾ മനസ്സിൽ ഉറപ്പിക്കുന്നത്.',
        example:
          'ഒരു ഗിഫ്റ്റ് ഹാമ്പർ ബ്രാൻഡ് എപ്പോഴും വൃത്തിയുള്ള പാക്കേജിങ്, ശ്രദ്ധയോടെ എഴുതിയ നോട്ട്, നല്ല ക്വാളിറ്റി സാധനങ്ങൾ എന്നിവയാണ് കാണിക്കുന്നത്. കുറച്ചു കഴിയുമ്പോൾ ആ ബ്രാൻഡ് കേട്ടാൽ തന്നെ "കരുതലോടെ തരുന്ന സമ്മാനം" എന്നൊരു ഫീൽ വരും.',
        mistake: '"ഏറ്റവും വിലക്കുറവ്", "സൂപ്പർ ലക്ഷ്വറി", "അത്ഭുത വേഗം" — ഇതെല്ലാം ഒരേ സമയത്ത് പറഞ്ഞാൽ ആളുകൾക്ക് നിങ്ങളെ ഒറ്റ കാര്യത്തിലും ഓർക്കാൻ കഴിയില്ല.',
        action: 'നിങ്ങളുടെ ബ്രാൻഡിന്റെ പേര് കേൾക്കുമ്പോൾ ആളുകൾ ഓർക്കേണ്ട 3 നല്ല ഗുണങ്ങൾ ഒരു പേപ്പറിൽ എഴുതി വെക്കൂ. ഇനി മുതൽ ആ മൂന്ന് കാര്യങ്ങളിലാണ് ഫോക്കസ്.',
        caption: 'വ്യക്തമായ മൂന്ന് ഗുണങ്ങളാണ് ഒരു പേരിനെ നല്ലൊരു ബ്രാൻഡാക്കി മാറ്റുന്നത്.',
        alt: 'ഒരു ബ്രാൻഡിനെ മൂന്ന് വ്യക്തമായ ഗുണങ്ങളുമായി ബന്ധിപ്പിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '10',
        slug: 'value',
        term: 'Value',
        headline: 'ഇത് വാങ്ങിയാൽ എനിക്ക് എന്ത് ഗുണം കിട്ടും?',
        situation: 'ഒരു കടയിൽ ചെന്നപ്പോൾ കടക്കാരൻ ഫുഡ് പ്രോസസറിന്റെ മോട്ടോർ പവറും ബ്ലേഡ് സൈസും നിർത്താതെ പറയുന്നു. ശരിക്കും നമ്മൾ കേൾക്കാൻ ആഗ്രഹിക്കുന്നത് അതാണോ?',
        explanation:
          'നമ്മളെല്ലാവരും ഉള്ളിൽ ചോദിക്കുന്നത് ഒരു ചോദ്യം മാത്രമാണ് — "ഇതുകൊണ്ട് എന്റെ ജീവിതം എന്ത് എളുപ്പമാകും?" ഫീച്ചറുകളേക്കാൾ, അതിൽ നിന്ന് കിട്ടുന്ന ഗുണമാണ് കസ്റ്റമർക്ക് ഏറ്റവും പ്രധാനം.',
        example:
          '"750W മോട്ടോർ, 3 സ്റ്റെയിൻലെസ് സ്റ്റീൽ ബ്ലേഡുകൾ" എന്ന് പറയുന്നതിന് പകരം, "രാവിലത്തെ തിരക്കിൽ ചമ്മന്തിയും ജ്യൂസും വെറും മിനിറ്റുകൾക്കുള്ളിൽ റെഡി" എന്ന് പറഞ്ഞാൽ പെട്ടെന്ന് കാര്യം പിടികിട്ടും.',
        mistake: 'പ്രോഡക്റ്റിന്റെ ടെക്നിക്കൽ വിവരങ്ങൾ മാത്രം നിറച്ച്, കസ്റ്റമർക്ക് അതുകൊണ്ട് എന്താണ് ഉപകാരം എന്ന് പറയാതെ വിടുന്നത്.',
        action: 'നിങ്ങളുടെ വെബ്സൈറ്റിലോ ബയോയിലോ ഉള്ള ഒരു ഫീച്ചർ എടുത്ത്, "ഇതുകൊണ്ട് കസ്റ്റമർക്ക് എന്ത് എളുപ്പമാകും?" എന്ന രീതിയിൽ മാറ്റി എഴുതൂ.',
        caption: 'ഫീച്ചറുകൾ പ്രോഡക്റ്റിനെക്കുറിച്ച് പറയും; റിസൾട്ടാണ് കസ്റ്റമറെക്കൊണ്ട് വാങ്ങിപ്പിക്കുക.',
        alt: 'സാങ്കേതിക ഫീച്ചറിൽ നിന്ന് കസ്റ്റമറുടെ ഗുണത്തിലേക്കുള്ള മാറ്റം കാണിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '11',
        slug: 'loss-aversion',
        term: 'Loss Aversion',
        headline: 'വാങ്ങിയില്ലെങ്കിൽ എന്താണ് നഷ്ടം?',
        situation: '"പുതിയത് കിട്ടാനുള്ള സന്തോഷം" ആണോ, അതോ "കയ്യിലുള്ളത് പോകാതിരിക്കാനുള്ള ശ്രദ്ധ" ആണോ നമ്മളെ പെട്ടെന്ന് തീരുമാനത്തിലേക്ക് എത്തിക്കുക?',
        explanation:
          'പലപ്പോഴും കിട്ടുന്ന നേട്ടത്തേക്കാൾ, നഷ്ടപ്പെടാൻ പോകുന്ന കാര്യം നമ്മൾ കൂടുതൽ ഗൗരവത്തോടെ എടുക്കാറുണ്ട്. അതിനർത്ഥം ആളുകളെ പേടിപ്പിക്കണം എന്നല്ല — ഒരു പ്രശ്നം മാറ്റിവെച്ചാൽ ഉണ്ടാകുന്ന യഥാർത്ഥ നഷ്ടം സത്യസന്ധമായി കാണിക്കാം എന്നാണ്.',
        example:
          'പഴയ വെബ്സൈറ്റ് മാറ്റണോ എന്ന് ആലോചിക്കുന്ന ഒരു ബിസിനസ്സ് ഉടമ. "പുതിയ സൈറ്റ് നല്ലതായിരിക്കും" എന്നതിനേക്കാൾ, "ഫോണിൽ സൈറ്റ് തുറക്കാൻ പാടുപെട്ട് ദിവസവും കുറേ എൻക്വയറികൾ കൈവിട്ടു പോകുന്നുണ്ടാകാം" എന്ന് പറഞ്ഞാൽ കാര്യം വേഗം മനസ്സിലാകും.',
        mistake: 'പൊള്ളയായ ഭയപ്പെടുത്തലും, തെളിവില്ലാത്ത നഷ്ടക്കണക്കുകളും പറഞ്ഞ് കസ്റ്റമറെ സമ്മർദ്ദത്തിലാക്കുന്നത്.',
        action: 'നിങ്ങളുടെ സർവീസ് എടുക്കാതെ പ്രശ്നം അങ്ങനെ തന്നെ വിട്ടാൽ കസ്റ്റമർക്ക് എന്താണ് ശരിക്കും നഷ്ടപ്പെടുക? ശാന്തമായും സത്യസന്ധമായും അത് പറയാൻ പഠിക്കൂ.',
        caption: 'പേടിപ്പിക്കലല്ല — പ്രശ്നം പരിഹരിക്കാതിരുന്നാലുള്ള യഥാർത്ഥ ചെലവ് വ്യക്തമാക്കലാണ് ഇത്.',
        alt: 'പ്രശ്നം പരിഹരിക്കുന്ന വഴിയും മാറ്റിവെച്ചാൽ ഉണ്ടാകുന്ന നഷ്ടവും കാണിക്കുന്ന രണ്ട് പാതകൾ',
      },
    ],
    checklist: {
      eyebrow: 'QUICK SELF-CHECK',
      heading: 'ഇനി നിങ്ങളുടെ ബിസിനസ് ഒന്ന് ചെക്ക് ചെയ്താലോ?',
      description: 'നിങ്ങളുടെ അവസാനത്തെ പോസ്റ്റോ പരസ്യമോ വെബ്സൈറ്റോ മനസ്സിൽ കണ്ട് സത്യസന്ധമായി ഒന്ന് ടിക്ക് ചെയ്തു നോക്കൂ.',
      disclaimer:
        'ഇതൊരു ഫ്രണ്ട്‌ലി സെൽഫ്-ചെക്ക് മാത്രമാണ് — ഔദ്യോഗിക സ്കോർ ഒന്നുമല്ല. നിങ്ങൾ ടിക്ക് ചെയ്യുന്നത് നിങ്ങളുടെ ഫോണിൽ/കമ്പ്യൂട്ടറിൽ മാത്രമാണ് സേവ് ആകുന്നത്.',
      progressLabel: 'ടിക്ക് ചെയ്തത്',
      resetBtn: 'വീണ്ടും തുടങ്ങാം',
      copyBtn: 'Copy checklist',
      copiedBtn: 'Copied!',
      shareBtn: 'Share',
      sharedBtn: 'Shared!',
      items: [
        'എന്റെ പോസ്റ്റോ Reel-ഓ കാണുമ്പോൾ ആദ്യ 3 സെക്കൻഡിൽ തന്നെ ആളുകൾ ഒന്ന് നിൽക്കുമോ?',
        'ഇത് ആർക്ക് വേണ്ടിയാണെന്ന് കണ്ടാലുടൻ മനസ്സിലാകുമോ?',
        'വെറും വിവരങ്ങളല്ലാതെ, ചെറിയൊരു ഫീലിങ് എന്റെ പരസ്യത്തിലുണ്ടോ?',
        'വില അറിയാനോ ഓർഡർ ചെയ്യാനോ കോൺടാക്റ്റ് ചെയ്യാനോ കസ്റ്റമർക്ക് എളുപ്പമാണോ?',
        'ശരിക്കുമുള്ള ഒരു ഡെഡ്‌ലൈനോ പരിധിയോ ഉണ്ടെങ്കിൽ ഞാൻ അത് വ്യക്തമായി പറഞ്ഞിട്ടുണ്ടോ?',
        'ഈ സാധനം വാങ്ങുമ്പോൾ കസ്റ്റമർക്ക് സ്വയം നല്ലൊരു ഇമേജ് തോന്നുമോ?',
        'എന്റെ ഓഫറോ പാക്കേജോ കണ്ടാലുടൻ താരതമ്യം ചെയ്ത് മനസ്സിലാക്കാൻ പറ്റുമോ?',
        'എന്റെ പോസ്റ്റുകളിലും പാക്കിങ്ങിലും ഒരേ കളറും സ്റ്റൈലും ആണോ?',
        'എന്റെ ബ്രാൻഡ് കേട്ടാൽ ആളുകൾക്ക് 3 നല്ല കാര്യങ്ങൾ ഓർമ്മ വരുമോ?',
        'ഫീച്ചർ മാത്രം പറയാതെ, കസ്റ്റമർക്ക് കിട്ടുന്ന ഗുണം ഞാൻ കാണിക്കുന്നുണ്ടോ?',
        'പ്രശ്നം പരിഹരിച്ചില്ലെങ്കിൽ ഉണ്ടാകുന്ന യഥാർത്ഥ നഷ്ടം ഞാൻ വ്യക്തമായി പറയുന്നുണ്ടോ?',
      ],
      tiers: [
        { min: 0, max: 3, title: 'ടെൻഷൻ അടിക്കേണ്ട — ഇവിടുന്ന് തുടങ്ങാം!', note: 'ആദ്യം 01 (ശ്രദ്ധ), 02 (പ്രസക്തി), 04 (എളുപ്പമുള്ള വഴി) — ഈ മൂന്നെണ്ണം മാത്രം ഒന്ന് ശരിയാക്കി നോക്കൂ.' },
        { min: 4, max: 7, title: 'നല്ലൊരു തുടക്കമുണ്ട്, കുറച്ചുകൂടി നന്നാക്കാം.', note: 'ടിക്ക് ചെയ്യാത്ത 2–3 കാര്യങ്ങൾ എടുത്ത് നിങ്ങളുടെ അടുത്ത പോസ്റ്റിൽ ഒന്ന് പരീക്ഷിച്ചു നോക്കൂ.' },
        { min: 8, max: 10, title: 'അടിപൊളി! പ്രധാനപ്പെട്ട മിക്ക കാര്യങ്ങളും നിങ്ങൾ ചെയ്യുന്നുണ്ട്.', note: 'ബാക്കിയുള്ള ചെറിയ വിടവുകൾ കൂടി ശരിയാക്കി ഈ സ്ഥിരത വിടാതെ പിടിക്കൂ.' },
        { min: 11, max: 11, title: 'എല്ലാ പോയിന്റുകളും ഓക്കേ! ഇനി ടെസ്റ്റ് ചെയ്ത് മുന്നോട്ട്.', note: 'ഓരോ പുതിയ ഓഫറിനും ക്യാമ്പയിനിനും മുമ്പ് ഈ ലിസ്റ്റ് ഒരിക്കൽ കൂടി നോക്കുന്നത് നല്ലൊരു ശീലമാണ്.' },
      ],
    },
    conversion: {
      eyebrow: 'അടുത്ത പടി',
      heading: 'കാര്യങ്ങൾ മനസ്സിലാക്കുന്നത് എളുപ്പമാണ്. അത് ശരിയായി നടപ്പിലാക്കുമ്പോഴാണ് മാറ്റം കാണുന്നത്.',
      body: 'നല്ല വീഡിയോ പരസ്യങ്ങൾ, ബ്രാൻഡ് ഐഡന്റിറ്റി, വേഗത്തിൽ തുറക്കുന്ന വെബ്സൈറ്റുകൾ & വെബ് ആപ്പുകൾ — ഇവയിലൂടെ ഈ കാര്യങ്ങൾ ബിസിനസിൽ നടപ്പിലാക്കാൻ Jellycut Studios സഹായിക്കുന്നുണ്ട്.',
      primaryCta: 'ഒരു പ്രോജക്റ്റ് തുടങ്ങാം',
      secondaryCta: 'ഞങ്ങളുടെ വർക്കുകൾ കാണാം',
      portfolioHeading: 'ഇക്കാര്യങ്ങൾ കാണാവുന്ന ഞങ്ങളുടെ ചില വർക്കുകൾ',
      viewCaseStudy: 'കൂടുതൽ കാണാം',
    },
    faq: {
      eyebrow: 'ചോദ്യങ്ങളും ഉത്തരങ്ങളും',
      heading: 'സാധാരണയായി ചോദിക്കാറുള്ള ചോദ്യങ്ങൾ',
      items: [
        {
          q: 'ഈ 11 Marketing Laws ശരിക്കും എന്താണ്?',
          a: 'ആളുകൾ ഒരു ബിസിനസിനെ ശ്രദ്ധിച്ച്, വിശ്വസിച്ച്, വാങ്ങാൻ തീരുമാനിക്കുന്നത് എങ്ങനെയാണെന്ന് ലളിതമായി പറയുന്ന 11 പ്രായോഗിക കാര്യങ്ങളാണ് ഇത്. Attention, Relevance, Emotion, Friction, Urgency, Identity, Contrast, Repetition, Association, Value, Loss Aversion — ഇവയെല്ലാം കൂടി ഒരു ചെറിയ ഗൈഡാക്കി മാറ്റിയതാണ്.',
        },
        {
          q: 'നല്ല പ്രോഡക്റ്റ് ഉണ്ടായിട്ടും ബിസിനസിൽ സെയിൽസ് കുറയുന്നത് എന്തുകൊണ്ടാണ്?',
          a: 'മിക്കപ്പോഴും ആളുകൾ നിങ്ങളുടെ പ്രോഡക്റ്റ് ശ്രദ്ധിക്കുന്നില്ല, അല്ലെങ്കിൽ അതുകൊണ്ട് തങ്ങൾക്ക് എന്ത് ഗുണമാണെന്ന് അവർക്ക് മനസ്സിലാകുന്നില്ല എന്നതാണ് കാരണം. കോൺടാക്റ്റ് ചെയ്യാൻ ബുദ്ധിമുട്ടുള്ള വഴിയും വിശ്വാസക്കുറവും കാരണമാകാം.',
        },
        {
          q: 'കസ്റ്റമർമാർ വാങ്ങാൻ തീരുമാനിക്കുന്നത് സൈക്കോളജി നോക്കിയാണോ?',
          a: 'പല തീരുമാനങ്ങളും ലോജിക് മാത്രമല്ല; ശ്രദ്ധ, ഇഷ്ടം, പരിചയം, നഷ്ടപ്പെടുമോ എന്ന ചിന്ത എന്നിവ കൂടി ചേർന്നാണ് ഉണ്ടാകുന്നത്. ഈ കാര്യങ്ങൾ അറിഞ്ഞാൽ കസ്റ്റമർക്ക് മനസ്സിലാകുന്ന ഭാഷയിൽ സംസാരിക്കാൻ എളുപ്പമാകും.',
        },
        {
          q: 'ചെറിയ ബിസിനസിന് ഇതെല്ലാം എങ്ങനെ ചെയ്തു തുടങ്ങാം?',
          a: 'ഒറ്റയടിക്ക് എല്ലാം മാറ്റാൻ നിൽക്കേണ്ട, ഒരൊറ്റ കാര്യത്തിൽ നിന്ന് തുടങ്ങൂ. അടുത്ത Reel-ന്റെ ആദ്യ 3 സെക്കൻഡ് നന്നാക്കുക, WhatsApp/DM എൻക്വയറി എളുപ്പമാക്കുക, അല്ലെങ്കിൽ എല്ലാ പോസ്റ്റിലും ഒരേ കളർ ഉപയോഗിക്കുക — അത് മതി തുടങ്ങാൻ.',
        },
        {
          q: 'Attention-ഉം Relevance-ഉം തമ്മിൽ എന്താണ് വ്യത്യാസം?',
          a: 'Attention ആളുകളെ സ്ക്രോൾ നിർത്തി ഒന്ന് നോക്കാൻ സഹായിക്കും; Relevance അവരെക്കൊണ്ട് "അരേ, ഇത് എനിക്ക് വേണ്ടിയുള്ളതാണല്ലോ" എന്ന് ചിന്തിപ്പിക്കും. വ്യൂസ് കിട്ടാൻ ശ്രദ്ധ മതി, പക്ഷേ എൻക്വയറി കിട്ടാൻ പ്രസക്തി കൂടിയേ തീരൂ.',
        },
        {
          q: 'കസ്റ്റമർക്ക് വാങ്ങാൻ എളുപ്പമാക്കാൻ (friction കുറയ്ക്കാൻ) എന്താണ് ചെയ്യേണ്ടത്?',
          a: 'ചോദിക്കാനുള്ള പ്രധാന വിവരങ്ങൾ വ്യക്തമായി വെക്കുക, അനാവശ്യ ഫോമുകൾ ഒഴിവാക്കുക, ഫോണിൽ വേഗം തുറക്കുന്ന പേജ് ഉപയോഗിക്കുക, ഒരു വ്യക്തമായ ഓർഡർ അല്ലെങ്കിൽ WhatsApp ബട്ടൺ നൽകുക.',
        },
        {
          q: 'ആളുകളെ പറ്റിക്കാതെ എങ്ങനെ Urgency ഉണ്ടാക്കാം?',
          a: 'ശരിക്കുമുള്ള തീയതികളോ പരിമിതമായ പ്രോഡക്ഷൻ കപ്പാസിറ്റിയോ മാത്രം പറയുക — ഉദാഹരണത്തിന് ഫെസ്റ്റിവൽ പ്രീ-ഓർഡർ അവസാനിക്കുന്ന ദിവസം. വ്യാജ കൗണ്ട്‌ഡൗൺ ടൈമറുകൾ ഒഴിവാക്കുന്നതാണ് വിശ്വാസത്തിന് നല്ലത്.',
        },
        {
          q: 'Marketing-ൽ Loss Aversion എന്നാൽ ലളിതമായി എന്താണ്?',
          a: 'പുതിയൊരു ലാഭം കിട്ടുന്നതിനേക്കാൾ, കയ്യിലുള്ളതോ കിട്ടാനിടയുള്ളതോ ആയ ഒന്ന് നഷ്ടപ്പെടുന്നതിനെ ആളുകൾ കൂടുതൽ ഗൗരവമായി കാണുന്ന സ്വഭാവമാണിത്. പേടിപ്പിക്കാനല്ല, പ്രശ്നം മാറ്റിവെച്ചാലുള്ള യഥാർത്ഥ നഷ്ടം പറയാനാണ് ഇത് ഉപയോഗിക്കേണ്ടത്.',
        },
        {
          q: 'ബഡ്ജറ്റ് കുറവുള്ളപ്പോൾ മാർക്കറ്റിങ് എങ്ങനെ മെച്ചപ്പെടുത്താം?',
          a: 'വലിയ പരസ്യച്ചെലവിന് മുമ്പ് ക്ലാരിറ്റിയും സ്ഥിരതയും കൊണ്ടുവരൂ. കസ്റ്റമറുടെ ഒരു പ്രധാന പ്രശ്നം നേരെ പറയുക, പ്രോഡക്റ്റിന്റെ നല്ല ക്ലോസ്-അപ്പ് വീഡിയോ എടുക്കുക, കോൺടാക്റ്റ് ചെയ്യാൻ എളുപ്പമാക്കുക, എല്ലാ പോസ്റ്റിലും ഒരേ ബ്രാൻഡ് സ്റ്റൈൽ സൂക്ഷിക്കുക.',
        },
      ],
    },
    references: {
      eyebrow: 'കൂടുതൽ അറിയാൻ',
      heading: 'റഫറൻസുകൾ',
      note: 'തീരുമാനങ്ങളെടുക്കുന്ന മനഃശാസ്ത്രം, interaction cost, repetition എന്നിവയെക്കുറിച്ചുള്ള വിശ്വസനീയമായ വായനകൾ.',
    },
    shareText:
      'നല്ല ഓഫറുണ്ട്, എന്നിട്ടും സെയിൽസ് ഇല്ലേ? നിങ്ങൾ അറിഞ്ഞിരിക്കേണ്ട 11 Marketing Laws — Jellycut Studios-ന്റെ ഫ്രീ മലയാളം ഗൈഡ്.',
  },

  en: {
    lang: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    canonical: LAWS_META.canonicalEn,
    alternateUrl: LAWS_META.canonicalMl,
    ogImage: LAWS_META.ogImageEn,
    seoTitle: '11 Laws of Marketing: A Practical Guide | Jellycut Studios',
    seoDescription:
      'Learn 11 practical marketing principles with relatable examples and a free interactive checklist for business owners, founders and creators.',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: '11 Laws of Marketing',
    nav: {
      home: 'Jellycut Studios',
      chaptersLabel: 'Laws',
      checklistLabel: 'Checklist',
      switchToLabel: 'മലയാളം',
      switchToHref: '/laws',
    },
    hero: {
      eyebrow: 'THE JELLYCUT PLAYBOOK / 01',
      h1: 'Good offer. Still not selling?',
      h1Sub: '11 Laws of Marketing You Should Know.',
      descriptionParts: [
        'A good product alone is rarely enough. People have to notice it, feel something for it, and trust it.',
        'Ever wondered why we stop and buy from some ads while scrolling straight past others?',
        'These are eleven simple principles behind how people actually decide — explained with everyday examples you can apply to your own business.',
      ],
      primaryCta: 'Read all 11 laws',
      secondaryCta: 'Check my marketing',
      credibility: 'A free marketing resource by Jellycut Studios.',
      illustrationCaption: 'The same solid offer: overlooked without clear framing, or understood quickly when marketed with intention.',
      illustrationAlt: 'Editorial diagram comparing a good offer without marketing clarity against effective marketing',
    },
    quickAnswer: {
      eyebrow: 'QUICK ANSWER',
      heading: 'What are the 11 laws of marketing?',
      body: 'This playbook brings together eleven practical marketing and consumer-behavior principles that help businesses capture attention, communicate relevance, build trust, reduce buying friction, and articulate real value.',
      disclaimer:
        'Note: These are practical working principles, not a universally standardized or scientifically guaranteed list of marketing laws.',
      indexHeading: 'Index of the 11 laws',
      metaNote: 'Last updated: January 2027 · Editorial: Jellycut Studios',
    },
    labels: {
      example: 'Example',
      mistake: 'Common mistake',
      action: 'Try this today!',
      lawPrefix: 'LAW',
      of: 'of',
      backToIndex: 'Back to top',
      nextLaw: 'Next',
    },
    laws: [
      {
        num: '01',
        slug: 'attention',
        term: 'Attention',
        headline: 'First, people need to notice you.',
        situation: 'Think about how many Instagram reels you scroll past in a single evening without remembering a single one.',
        explanation:
          'If nobody pauses on your post, even a great offer passes by unseen. On crowded feeds, people decide in seconds whether something is worth watching.',
        example:
          'One restaurant opens a video with its logo and street address. Another opens on an appetizing close-up of its signature dish. The second approach is generally better positioned to earn that first pause.',
        mistake: 'Spending the first three to five seconds on a spinning logo animation or a generic "Welcome to..." intro.',
        action: 'Review the first three seconds of your next video advertisement and make sure something concrete earns attention right away.',
        caption: 'Inside a crowded feed, one distinct visual frame earns the pause.',
        alt: 'Diagram of a crowded social media feed where one distinctive creative stands out',
      },
      {
        num: '02',
        slug: 'relevance',
        term: 'Relevance',
        headline: 'Is this meant for me?',
        situation: 'Imagine a wedding is coming up next month — which billboard on the road catches your eye first?',
        explanation:
          'Messages land harder when they speak directly to a specific need instead of trying to talk to everyone at once.',
        example:
          'A generic "Big Clothing Sale" announcement versus a campaign speaking directly to shoppers looking for an affordable outfit for an upcoming wedding.',
        mistake: 'Writing ads solely about what you sell without clearly signaling who the message is for.',
        action: 'Identify one specific customer problem before writing your next advertisement.',
        caption: 'Generic messages pass right by; relevant messages connect with the right buyer.',
        alt: 'Diagram comparing a broad message passing unnoticed against a relevant message reaching its intended customer',
      },
      {
        num: '03',
        slug: 'emotion',
        term: 'Emotion',
        headline: 'Sometimes we buy because it feels right.',
        situation: 'Honestly, is everything you buy decided purely by specs and spreadsheets?',
        explanation:
          'Practical details like price and quality matter, and emotions often influence buying decisions right alongside reasoning.',
        example:
          'A jewellery advertisement communicates the personal meaning of giving a thoughtful gift rather than listing only gold weight and technical design specs.',
        mistake: 'Presenting creative like a flat specification sheet with no sense of how the product feels or fits into real life.',
        action: 'Identify the single feeling you want customers to experience when they see your next advertisement.',
        caption: 'Facts inform the choice; feelings help people remember it.',
        alt: 'Split editorial diagram contrasting technical product features with emotional resonance',
      },
      {
        num: '04',
        slug: 'friction',
        term: 'Friction',
        headline: 'Do not make buying hard.',
        situation: 'You spot a shirt you like on Instagram, message for the price, wait for a reply, request a link, then hit a long form — would you still buy?',
        explanation:
          'Unnecessary steps, unclear pricing or contact details, and complicated purchase flows quietly stop ready buyers before they ever enquire.',
        example:
          'Forcing customers through a long form just to ask for a price, compared with a clear product page and a simple enquiry button.',
        mistake: 'Hiding essential details behind vague "DM for price" loops or mobile pages that are slow and awkward to navigate.',
        action: "Remove one unnecessary step from your customer's buying or enquiry process.",
        caption: 'Simplifying a six-step maze into a clear three-step journey reduces drop-off.',
        alt: 'Diagram showing a complicated six-step customer journey simplified into three clear steps',
      },
      {
        num: '05',
        slug: 'urgency',
        term: 'Urgency',
        headline: 'Why should I buy right now?',
        situation: 'How many products have you saved on Instagram thinking, "Nice, I will buy this later"?',
        explanation:
          'Even interested customers procrastinate. A genuine deadline or real availability constraint helps ready buyers make a timely decision.',
        example:
          'A bakery closes pre-orders for a festive gift box on a real cutoff date because kitchen production capacity is limited.',
        mistake: 'Using fake countdown timers, fabricated scarcity, or repeated "last chance" alerts — these erode long-term trust.',
        action: 'Communicate any genuine deadlines or capacity limits clearly and honestly.',
        caption: 'Honest deadlines and real booking capacity — never fake countdowns.',
        alt: 'Minimal calendar diagram showing real booked slots and a genuine order cutoff date',
      },
      {
        num: '06',
        slug: 'identity',
        term: 'Identity',
        headline: 'What we use says something about us.',
        situation: 'When someone picks a café cup, watch, or pair of sneakers, is it ever only about utility?',
        explanation:
          'Products and brands often help customers express who they are today or the kind of person they aspire to become.',
        example:
          'Someone buys running shoes not only for cushioning and durability, but also because staying fit is part of how they see themselves.',
        mistake: 'Treating a product as an isolated commodity without reflecting the lifestyle or values of the buyer.',
        action: 'Write one sentence describing the kind of person your ideal customer wants to become.',
        caption: 'The object connects directly to a broader personal self-image.',
        alt: 'Diagram connecting a product silhouette to an aspirational lifestyle identity',
      },
      {
        num: '07',
        slug: 'contrast',
        term: 'Contrast',
        headline: 'Comparison makes value click.',
        situation: 'If a freelancer says "Website — $1,500" with zero context, how does a buyer know if that is high or fair?',
        explanation:
          'Relevant and fair comparisons make the practical differences between options much easier for a buyer to evaluate.',
        example:
          'A basic service package placed side by side with a premium package, with transparent differences in scope and deliverables.',
        mistake: 'Inventing inflated reference prices for fake discounts or making misleading comparisons against competitors.',
        action: 'Make your service or product packages easier to compare at a glance.',
        caption: 'Transparent side-by-side differences help buyers pick with confidence.',
        alt: 'Diagram of two clean side-by-side package layouts with transparent feature comparisons',
      },
      {
        num: '08',
        slug: 'repetition',
        term: 'Repetition',
        headline: 'We remember what we see again and again.',
        situation: 'Do you usually remember the name of a shop you saw once on Instagram a week ago?',
        explanation:
          'A single post rarely builds recall. Consistent, repeated exposure strengthens recognition and familiarity — though repetition alone never guarantees trust without quality.',
        example:
          'A local café applies the same recognizable visual identity across its Instagram feed, takeaway cups, packaging, and storefront sign.',
        mistake: 'Changing colors, typography, and tone on every post so returning viewers never recognize your brand.',
        action: 'Choose one recognizable message and visual identity and keep it consistent across your next campaign.',
        caption: 'One recognizable mark repeated across touchpoints compounds familiarity.',
        alt: 'Diagram showing a single brand mark consistently appearing across phone feed, bag, card, and storefront sign',
      },
      {
        num: '09',
        slug: 'association',
        term: 'Association',
        headline: 'What comes to mind when people hear your name?',
        situation: 'Say a well-known local brand out loud — notice how a specific feeling or promise immediately follows?',
        explanation:
          'Over time, repeated associations between a brand and a specific feeling, category, or standard shape how customers perceive it.',
        example:
          'A premium gift brand repeatedly reinforces craftsmanship, thoughtful gifting, and material quality across its packaging and campaigns.',
        mistake: 'Mixing contradictory signals — claiming "luxury", "cheapest", and "fastest" all at once until nothing sticks.',
        action: 'Choose three clear qualities you want customers to associate with your brand.',
        caption: 'Strong brands anchor themselves to a small, coherent cluster of ideas.',
        alt: 'Hub-and-spoke diagram connecting a brand to three clear qualities: Craft, Thoughtful, and Quality',
      },
      {
        num: '10',
        slug: 'value',
        term: 'Value',
        headline: 'What do I actually get out of this?',
        situation: 'Walk into an appliance store and hear "750W motor, triple blades" — isn’t your real question how much easier cooking gets?',
        explanation:
          'Customers are usually more interested in the practical result or relief a product creates than in its underlying technical specifications.',
        example:
          'Instead of listing only a food processor’s motor wattage and blade specs, demonstrate how it saves time during busy weekday cooking.',
        mistake: 'Filling landing pages and ads with feature lists without explaining what changes for the customer.',
        action: 'Rewrite one product or service feature as a clear, meaningful customer outcome.',
        caption: 'Features describe the tool; outcomes explain why it matters.',
        alt: 'Before-and-after diagram illustrating the shift from technical specifications to customer outcomes',
      },
      {
        num: '11',
        slug: 'loss-aversion',
        term: 'Loss Aversion',
        headline: 'What happens if I do nothing?',
        situation: 'What pushes decisions harder — the excitement of gaining something new, or noticing what is slipping away?',
        explanation:
          'When making decisions, people can be particularly sensitive to what they might lose — not just what they stand to gain.',
        example:
          'A business owner weighing a website redesign evaluates the enquiries they may be losing because customers struggle to use the current mobile site.',
        mistake: 'Using fearmongering or exaggerated, unsupported financial claims to pressure buyers.',
        action: 'Explain the realistic cost of leaving the customer’s problem unresolved.',
        caption: 'Two calm paths: addressing the leak versus leaving it unresolved.',
        alt: 'Two-path diagram contrasting an unresolved customer leak with a steady addressed journey',
      },
    ],
    checklist: {
      eyebrow: 'QUICK SELF-CHECK',
      heading: 'How is your business doing right now?',
      description: 'Review your current ad, brand, or website honestly and check what is already working.',
      disclaimer:
        'This is an informal self-check checklist, not a validated marketing effectiveness score. Selections stay locally on your device.',
      progressLabel: 'Checked',
      resetBtn: 'Reset',
      copyBtn: 'Copy checklist',
      copiedBtn: 'Copied!',
      shareBtn: 'Share',
      sharedBtn: 'Shared!',
      items: [
        'Would people actually pause during the first 3 seconds of my post or reel?',
        'Is it immediately clear who my message is for?',
        'Is there a real feeling behind it — not just dry product details?',
        'Is it easy for someone to check prices, order, or contact us?',
        'If there is a real deadline or limit, do I state it clearly?',
        'Does buying from us make customers feel good about who they are?',
        'Are my offers or packages easy to compare at a glance?',
        'Do my posts, packaging, and site look like the same brand?',
        'Would customers immediately name 3 good things about our brand?',
        'Do I show the real outcome instead of only listing features?',
        'Do I calmly explain the realistic cost of leaving the problem unsolved?',
      ],
      tiers: [
        { min: 0, max: 3, title: 'No stress — start right here.', note: 'Focus on 01 (Attention), 02 (Relevance), and 04 (Friction) first.' },
        { min: 4, max: 7, title: 'Solid start with clear room to grow.', note: 'Pick two or three unchecked items and test them on your next post.' },
        { min: 8, max: 10, title: 'Nice — most fundamentals are in place.', note: 'Tighten the remaining gaps and keep your brand voice consistent.' },
        { min: 11, max: 11, title: 'Every box checked. Keep testing and improving.', note: 'Revisit these eleven checks before launching each new campaign.' },
      ],
    },
    conversion: {
      eyebrow: 'NEXT STEP',
      heading: 'Knowing the principles is one thing. Putting them to work is another.',
      body: 'Jellycut Studios helps businesses apply these principles through creative advertising, brand identity, and conversion-focused digital experiences.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Our Work',
      portfolioHeading: 'Principles in practice — selected Jellycut work',
      viewCaseStudy: 'View case study',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'What are the 11 laws of marketing?',
          a: 'They are eleven practical marketing and consumer-behavior principles compiled in this playbook: Attention, Relevance, Emotion, Friction, Urgency, Identity, Contrast, Repetition, Association, Value, and Loss Aversion. They serve as a clear framework for understanding how people notice brands, evaluate offers, and decide to buy.',
        },
        {
          q: 'Why do good products sometimes fail to sell?',
          a: 'Because product quality alone does not guarantee attention or comprehension. If the right audience does not notice the offer, understand how it helps them, trust the brand, or find an easy way to enquire, even strong products struggle to convert.',
        },
        {
          q: 'How does marketing psychology influence buying decisions?',
          a: 'People combine practical reasoning with mental shortcuts, emotions, familiarity, and sensitivity to potential losses. Understanding those patterns helps businesses communicate more clearly and remove unnecessary hesitation.',
        },
        {
          q: 'How can small businesses apply these marketing principles?',
          a: 'Start with one small change per campaign instead of redesigning everything at once. Tighten the first three seconds of a reel, simplify your enquiry path on mobile, clarify your offer comparison, or standardize your colors and typography across posts.',
        },
        {
          q: 'What is the difference between attention and relevance?',
          a: 'Attention makes someone stop scrolling and look; relevance makes them realize the message is meant for them. Attention without relevance can produce empty views, while relevance turns that pause into genuine interest.',
        },
        {
          q: 'How can businesses reduce buying friction?',
          a: 'Remove unnecessary steps and unanswered questions. Show clear information upfront, shorten forms, ensure fast mobile loading, and make the next action (enquire, order, or contact) obvious and easy to tap.',
        },
        {
          q: 'How can businesses create urgency without misleading customers?',
          a: 'Only reference real constraints such as festive pre-order cutoffs, genuine seasonal windows, or limited monthly production capacity. Avoid fake timers and manufactured scarcity that damage credibility.',
        },
        {
          q: 'What is loss aversion in marketing?',
          a: 'Loss aversion describes the tendency for people to weigh potential losses heavily when making decisions. Used responsibly, it helps clarify the realistic cost of leaving a problem unsolved — without resorting to fearmongering.',
        },
        {
          q: 'How can I improve my marketing with a limited budget?',
          a: 'Prioritize clarity and consistency over volume. Speak directly to one specific customer problem, shoot honest close-up visuals of your product, make contacting you effortless, and keep your brand look recognizable across every post.',
        },
      ],
    },
    references: {
      eyebrow: 'FURTHER READING',
      heading: 'Verified references',
      note: 'Independent resources on decision psychology, loss aversion, interaction cost, and repeated exposure.',
    },
    shareText:
      'Good offer, still not selling? 11 Laws of Marketing — a free practical guide by Jellycut Studios.',
  },
};
