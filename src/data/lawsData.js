/**
 * Single source of truth for Jellycut Studios — The 11 Laws of Marketing.
 * Shared by the React page (src/pages/LawsPage.jsx), SEO metadata (src/lib/seo.js),
 * and the build-time static prerenderer (scripts/prerender-laws.mjs).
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
      ml: 'അനിശ്ചിതത്വത്തിലുള്ള തീരുമാനങ്ങൾ, prospect theory, loss aversion എന്നിവയെക്കുറിച്ചുള്ള അടിസ്ഥാന പഠനം.',
      en: 'Foundational reference on decision-making under uncertainty, prospect theory, and loss aversion.',
    },
  },
  {
    id: 'nng-interaction-cost',
    title: 'Interaction Cost: Definition',
    publisher: 'Nielsen Norman Group',
    url: 'https://www.nngroup.com/articles/interaction-cost/',
    note: {
      ml: 'അനാവശ്യമായ സ്റ്റെപ്പുകളും കൺഫ്യൂഷനും യൂസർ എക്സ്പീരിയൻസിലും ഫ്രിക്ഷനിലും ഉണ്ടാക്കുന്ന സ്വാധീനം.',
      en: 'How unnecessary mental and physical effort increases friction in digital customer journeys.',
    },
  },
  {
    id: 'apa-mere-exposure',
    title: 'Mere-Exposure Effect',
    publisher: 'APA Dictionary of Psychology',
    url: 'https://dictionary.apa.org/mere-exposure-effect',
    note: {
      ml: 'ആവർത്തിച്ചുള്ള എക്സ്പോഷർ പരിചയബോധവും ബ്രാൻഡ് ഓർമ്മയും എങ്ങനെ വർധിപ്പിക്കുന്നു എന്നതിനുള്ള മനഃശാസ്ത്ര നിർവചനം.',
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
    lawBadge: { ml: 'LAW 01 · ATTENTION', en: 'LAW 01 · ATTENTION' },
    note: {
      ml: 'ലോഗോ കൊണ്ടല്ല, കാണുമ്പോൾ തന്നെ ശ്രദ്ധ പിടിച്ചുനിർത്തുന്ന ഫുഡ് ക്ലോസ്-അപ്പ് ഫ്രെയിം കൊണ്ടാണ് ആദ്യ സെക്കൻഡ് തുടങ്ങുന്നത്.',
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
    lawBadge: { ml: 'LAW 08 & 09 · REPETITION & ASSOCIATION', en: 'LAW 08 & 09 · REPETITION & ASSOCIATION' },
    note: {
      ml: 'പാക്കേജിങ്, ഗിഫ്റ്റിങ്, റീട്ടെയിൽ തുടങ്ങി എല്ലാ ടച്ച്‌പോയിന്റുകളിലും ഒരേ നിറവും ഭാവവും ഉപയോഗിച്ച് ക്രാഫ്റ്റും പ്രീമിയം അസോസിയേഷനും സൃഷ്ടിക്കുന്നു.',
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
    lawBadge: { ml: 'LAW 04 · FRICTION', en: 'LAW 04 · FRICTION' },
    note: {
      ml: 'ഇംഗ്ലീഷ്, അറബിക് (RTL) ഭാഷകളും നേരിട്ടുള്ള ആശുപത്രി നിരക്കുകളും ലളിതമായ കോൺടാക്റ്റ് വഴിയും നൽകി ബുക്കിങ് പ്രക്രിയയിലെ ഫ്രിക്ഷൻ കുറയ്ക്കുന്നു.',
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
    seoTitle: '11 മാർക്കറ്റിങ് നിയമങ്ങൾ | Marketing Guide | Jellycut',
    seoDescription:
      'നല്ല പ്രോഡക്റ്റ് ഉണ്ടായിട്ടും വിൽപ്പന കുറയുന്നുണ്ടോ? ലളിതമായ ഉദാഹരണങ്ങളും സൗജന്യ ചെക്ക്‌ലിസ്റ്റുമായി 11 പ്രായോഗിക മാർക്കറ്റിങ് നിയമങ്ങൾ മലയാളത്തിൽ.',
    breadcrumbHome: 'ഹോം',
    breadcrumbCurrent: '11 മാർക്കറ്റിങ് നിയമങ്ങൾ',
    nav: {
      home: 'Jellycut Studios',
      chaptersLabel: 'നിയമങ്ങൾ',
      checklistLabel: 'ചെക്ക്‌ലിസ്റ്റ്',
      switchToLabel: 'English',
      switchToHref: '/en/laws',
    },
    hero: {
      eyebrow: 'THE JELLYCUT PLAYBOOK / 01',
      h1: 'നിങ്ങൾ അറിഞ്ഞിരിക്കേണ്ട 11 മാർക്കറ്റിങ് നിയമങ്ങൾ',
      hookLine1: 'നല്ല പ്രോഡക്റ്റുണ്ട്. നല്ല ഓഫറുണ്ട്. എന്നിട്ടും ആളുകൾ വാങ്ങുന്നില്ലേ?',
      hookLine2: 'പ്രശ്നം ചിലപ്പോൾ പ്രോഡക്റ്റിന്റെയല്ല, അത് നിങ്ങൾ മാർക്കറ്റ് ചെയ്യുന്ന രീതിയിലായിരിക്കും.',
      description:
        'ആളുകൾ എങ്ങനെ ശ്രദ്ധിക്കുന്നു, വിശ്വസിക്കുന്നു, വാങ്ങാൻ തീരുമാനിക്കുന്നു എന്നത് മനസ്സിലാക്കാൻ സഹായിക്കുന്ന പതിനൊന്ന് പ്രായോഗിക മാർക്കറ്റിങ് തത്വങ്ങൾ. ലളിതമായ ഉദാഹരണങ്ങൾക്കൊപ്പം.',
      primaryCta: '11 നിയമങ്ങൾ വായിക്കാം',
      secondaryCta: 'Marketing Checklist',
      credibility: 'A free marketing resource by Jellycut Studios.',
      illustrationCaption: 'ഒരേ നല്ല ഓഫർ തന്നെ — ശരിയായ ഫ്രെയിമിങ് ഇല്ലാതെ മറഞ്ഞുപോകുന്നതും, ശ്രദ്ധയോടെ അവതരിപ്പിച്ചാൽ ആളുകളിലെത്തുന്നതും.',
      illustrationAlt: 'നല്ല ഓഫറും ഫലപ്രദമായ മാർക്കറ്റിങ്ങും തമ്മിലുള്ള വ്യത്യാസം കാണിക്കുന്ന എഡിറ്റോറിയൽ ഡയഗ്രം',
    },
    quickAnswer: {
      eyebrow: 'QUICK ANSWER',
      heading: 'എന്താണ് ഈ 11 മാർക്കറ്റിങ് നിയമങ്ങൾ?',
      body: 'ശ്രദ്ധ നേടുക, പ്രസക്തി വ്യക്തമാക്കുക, വിശ്വാസം വളർത്തുക, വാങ്ങാനുള്ള തടസ്സങ്ങൾ കുറയ്ക്കുക, യഥാർത്ഥ വാല്യു കാണിച്ചുകൊടുക്കുക എന്നിവയ്ക്ക് ബിസിനസ്സുകളെ സഹായിക്കുന്ന പതിനൊന്ന് പ്രായോഗിക മാർക്കറ്റിങ് & consumer behavior തത്വങ്ങളുടെ സമാഹാരമാണ് ഈ പ്ലേബുക്ക്.',
      disclaimer:
        'ശ്രദ്ധിക്കുക: ഇവ പ്രായോഗിക മാർക്കറ്റിങ് തത്വങ്ങളാണ്; എല്ലായിടത്തും ഒരേപോലെ അംഗീകരിക്കപ്പെട്ടതോ റിസൾട്ട് ഉറപ്പുനൽകുന്നതോ ആയ ശാസ്ത്രീയ നിയമങ്ങളുടെ ലിസ്റ്റല്ല.',
      indexHeading: '11 നിയമങ്ങളുടെ സൂചിക',
      metaNote: 'അവസാനം അപ്‌ഡേറ്റ് ചെയ്തത്: ജനുവരി 2027 · എഡിറ്റോറിയൽ: Jellycut Studios',
    },
    labels: {
      example: 'ഉദാഹരണം',
      mistake: 'സാധാരണ തെറ്റ്',
      action: 'ഇന്ന് ചെയ്യാവുന്നത്',
      lawPrefix: 'LAW',
      of: 'of',
      backToIndex: 'സൂചികയിലേക്ക്',
      nextLaw: 'അടുത്ത നിയമം',
    },
    laws: [
      {
        num: '01',
        slug: 'attention',
        term: 'Attention',
        headline: 'ആദ്യം ശ്രദ്ധ കിട്ടണം.',
        explanation:
          'ആരും നിങ്ങളുടെ മെസേജ് ശ്രദ്ധിച്ചില്ലെങ്കിൽ, എത്ര മികച്ച ഓഫറും കടന്നുപോകും. ഇന്ന് ആളുകൾ സെക്കൻഡുകൾക്കുള്ളിലാണ് ഒരു കണ്ടന്റ് കാണണോ വേണ്ടയോ എന്ന് തീരുമാനിക്കുന്നത്.',
        example:
          'ഒരു റസ്റ്റോറന്റ് വീഡിയോ സ്വന്തം ലോഗോയും അഡ്രസ്സും കാണിച്ച് തുടങ്ങുന്നു. മറ്റൊന്ന് ആവി പറക്കുന്ന സിഗ്നേച്ചർ ഡിഷിന്റെ ക്ലോസ്-അപ്പ് കാണിച്ച് തുടങ്ങുന്നു. ആദ്യ ശ്രദ്ധ പിടിച്ചുനിർത്താൻ രണ്ടാമത്തെ രീതിയാണ് കൂടുതൽ ഫലപ്രദമാകാൻ സാധ്യതയുള്ളത്.',
        mistake: 'വീഡിയോയുടെ ആദ്യ 3–5 സെക്കൻഡ് ലോഗോ ആനിമേഷനോ "Welcome to..." പോലുള്ള പൊതുവായ തുടക്കമോ കൊണ്ട് കളയുന്നത്.',
        action: 'നിങ്ങളുടെ അടുത്ത വീഡിയോ പരസ്യത്തിന്റെ ആദ്യ 3 സെക്കൻഡ് പരിശോധിക്കൂ — കാണുന്നയാൾക്ക് ഉടൻ ശ്രദ്ധ പിടിക്കുന്ന ഒരു വിഷ്വലോ ചോദ്യമോ അതിലുണ്ടോ?',
        caption: 'തിരക്കേറിയ ഫീഡിൽ വ്യത്യസ്തമായ ഒരു ഫ്രെയിം ഉടൻ ശ്രദ്ധ നേടുന്നു.',
        alt: 'നിരവധി സാധാരണ ഫീഡ് പോസ്റ്റുകൾക്കിടയിൽ ഒരു വ്യത്യസ്തമായ പരസ്യം ശ്രദ്ധ നേടുന്ന ഡയഗ്രം',
      },
      {
        num: '02',
        slug: 'relevance',
        term: 'Relevance',
        headline: 'ആളുകൾക്ക് അവരുമായി ബന്ധമുള്ള കാര്യങ്ങളാണ് വേണ്ടത്.',
        explanation:
          'എല്ലാവർക്കും വേണ്ടിയുള്ള പൊതുവായ മെസേജിനേക്കാൾ, ഒരു പ്രത്യേക കൂട്ടരുടെ ആവശ്യം നേരിട്ട് പറയുന്ന മെസേജിനാണ് അർത്ഥവും പ്രതികരണവും കൂടുതൽ.',
        example:
          'വെറും "Big Clothing Sale" എന്ന് പറയുന്നതിനേക്കാൾ, "കല്യാണത്തിന് ബഡ്ജറ്റ്-ഫ്രണ്ട്‌ലി ഔട്ട്ഫിറ്റ് നോക്കുന്നവർക്കായി" എന്ന് പറയുന്ന ക്യാമ്പയിൻ ശരിയായ കസ്റ്റമറുമായി പെട്ടെന്ന് കണക്റ്റ് ചെയ്യും.',
        mistake: 'പരസ്യത്തിൽ സ്വന്തം പ്രോഡക്റ്റിന്റെ ഫീച്ചറുകൾ മാത്രം എഴുതുകയും, ഇത് ആർക്കുവേണ്ടിയാണെന്ന് പറയാതിരിക്കുകയും ചെയ്യുന്നത്.',
        action: 'അടുത്ത പരസ്യം എഴുതുന്നതിന് മുമ്പ്, നിങ്ങളുടെ കസ്റ്റമർ ഇന്ന് നേരിടുന്ന ഒരു കൃത്യമായ പ്രശ്നം എഴുതി വെക്കൂ.',
        caption: 'പൊതുവായ മെസേജ് കടന്നുപോകുമ്പോൾ, പ്രസക്തമായ മെസേജ് ശരിയായ ആളിലെത്തുന്നു.',
        alt: 'പൊതുവായ മെസേജും ടാർഗെറ്റഡ് പ്രസക്തമായ മെസേജും തമ്മിലുള്ള വ്യത്യാസം കാണിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '03',
        slug: 'emotion',
        term: 'Emotion',
        headline: 'വാങ്ങാനുള്ള തീരുമാനത്തിൽ ഇമോഷനും പ്രധാനമാണ്.',
        explanation:
          'വിലയും ക്വാളിറ്റിയും പോലെ പ്രായോഗിക കാരണങ്ങൾക്കൊപ്പം തന്നെ, ഒരു പ്രോഡക്റ്റ് കാണുമ്പോൾ തോന്നുന്ന ഫീലിങ്ങും വാങ്ങാനുള്ള തീരുമാനത്തെ സ്വാധീനിക്കാറുണ്ട്.',
        example:
          'ഒരു ജ്വല്ലറി പരസ്യം വെറും ഗ്രാം, തൂക്കം, ഡിസൈൻ എന്നിവ പറയുന്നതിനേക്കാൾ, അമ്മയ്ക്കോ പ്രിയപ്പെട്ടവർക്കോ ഒരു സമ്മാനം നൽകുന്നതിന്റെ സന്തോഷം കൂടി കാണിക്കുമ്പോൾ അത് മനസ്സിൽ നിൽക്കും.',
        mistake: 'പ്രോഡക്റ്റ് ലിസ്റ്റ് പോലെ വെറും ടെക്നിക്കൽ ഡീറ്റെയിൽസ് മാത്രം പറഞ്ഞ് കസ്റ്റമറുമായി യാതൊരു ഫീലിങ്ങും സൃഷ്ടിക്കാതിരിക്കുന്നത്.',
        action: 'നിങ്ങളുടെ അടുത്ത പരസ്യം കാണുമ്പോൾ കസ്റ്റമർക്ക് എന്ത് ഫീലിങ് തോന്നണം എന്ന് ഒരൊറ്റ വാക്കിൽ എഴുതി വെക്കൂ (ഉദാ: ആത്മവിശ്വാസം, സന്തോഷം, ആശ്വാസം).',
        caption: 'വെറും ഫീച്ചറുകളേക്കാൾ, അനുഭവമാണ് ആളുകളിൽ ഓർമ്മ സൃഷ്ടിക്കുന്നത്.',
        alt: 'സാങ്കേതിക വിവരങ്ങളും ഇമോഷണൽ അനുഭവവും താരതമ്യം ചെയ്യുന്ന ഡയഗ്രം',
      },
      {
        num: '04',
        slug: 'friction',
        term: 'Friction',
        headline: 'വാങ്ങുന്നത് എളുപ്പമാക്കുക.',
        explanation:
          'അനാവശ്യമായ സ്റ്റെപ്പുകൾ, വ്യക്തതയില്ലാത്ത വിവരങ്ങൾ, സങ്കീർണ്ണമായ ഫോമുകൾ — ഇവയെല്ലാം താൽപ്പര്യമുള്ള കസ്റ്റമറെ പോലും ഇടയ്ക്കുവെച്ച് പിന്തിരിപ്പിക്കാം.',
        example:
          'വില അറിയാൻ മാത്രം ഒരു നീണ്ട ഫോം പൂരിപ്പിക്കേണ്ടി വരുന്നതും, വ്യക്തമായ വിവരങ്ങളും സിംപിൾ എൻക്വയറി ബട്ടണുമുള്ള പ്രോഡക്റ്റ് പേജും തമ്മിൽ വലിയ വ്യത്യാസമുണ്ട്.',
        mistake: 'എല്ലാ വിവരങ്ങളും "DM for price" ആക്കി വെക്കുന്നതോ, മൊബൈലിൽ ഉപയോഗിക്കാൻ ബുദ്ധിമുട്ടുള്ള വെബ്സൈറ്റ്/ഫോം നൽകുന്നതോ.',
        action: 'ഇന്ന് തന്നെ നിങ്ങളുടെ കസ്റ്റമർ ജേർണിയിൽ നിന്ന് അനാവശ്യമായ ഒരൊറ്റ സ്റ്റെപ്പ് ഒഴിവാക്കൂ.',
        caption: 'ആറ് സ്റ്റെപ്പുള്ള ബുദ്ധിമുട്ടുള്ള യാത്രയിൽ നിന്ന് മൂന്ന് സ്റ്റെപ്പുള്ള ലളിതമായ വഴിയിലേക്ക്.',
        alt: 'ആറ് ഘട്ടമുള്ള സങ്കീർണ്ണമായ വാങ്ങൽ പ്രക്രിയ മൂന്ന് ലളിതമായ ഘട്ടങ്ങളായി മാറുന്ന ഡയഗ്രം',
      },
      {
        num: '05',
        slug: 'urgency',
        term: 'Urgency',
        headline: 'ഇപ്പോൾ വാങ്ങാൻ ഒരു കാരണം വേണം.',
        explanation:
          'പ്രോഡക്റ്റ് ഇഷ്ടപ്പെട്ടാലും "പിന്നീട് നോക്കാം" എന്ന് പറഞ്ഞ് ആളുകൾ മാറ്റിവെക്കാറുണ്ട്. യഥാർത്ഥമായ സമയപരിധിയോ ലിമിറ്റഡ് കപ്പാസിറ്റിയോ വ്യക്തമായി പറയുന്നത് ശരിയായ സമയത്ത് തീരുമാനം എടുക്കാൻ സഹായിക്കും.',
        example:
          'ഒരു ബേക്കറിയിലെ ഫെസ്റ്റിവൽ ഗിഫ്റ്റ് ബോക്സ് പ്രീ-ഓർഡർ, നിർമ്മാണ പരിധി ഉള്ളതിനാൽ ശരിയായ ഒരു തീയതിയിൽ ക്ലോസ് ചെയ്യുന്നു എന്ന് വ്യക്തമായി അറിയിക്കുന്നത്.',
        mistake: 'വ്യാജ കൗണ്ട്‌ഡൗൺ ടൈമറുകളും, "Last 2 left!" പോലുള്ള കള്ള സ്കെയർസിറ്റിയും ഉപയോഗിക്കുന്നത്. അത് ബ്രാൻഡ് വിശ്വാസം തകർക്കും.',
        action: 'നിങ്ങളുടെ ഓഫറിനോ ബുക്കിങ്ങിനോ ഒരു യഥാർത്ഥ ഡെഡ്‌ലൈനോ കപ്പാസിറ്റി ലിമിറ്റോ ഉണ്ടെങ്കിൽ അത് സത്യസന്ധമായി, വ്യക്തമായി പറയൂ.',
        caption: 'വ്യാജ ടൈമറല്ല, യഥാർത്ഥ ബുക്കിങ് കപ്പാസിറ്റിയും സമയപരിധിയുമാണ് വിശ്വാസം വളർത്തുന്നത്.',
        alt: 'യഥാർത്ഥ ബുക്കിങ് സ്ലോട്ടുകളും ഡെഡ്‌ലൈനും കാണിക്കുന്ന കലണ്ടർ ഡയഗ്രം',
      },
      {
        num: '06',
        slug: 'identity',
        term: 'Identity',
        headline: 'ആളുകൾ പ്രോഡക്റ്റ് മാത്രമല്ല, ഒരു ഇമേജും വാങ്ങുന്നു.',
        explanation:
          'തങ്ങൾ ആരാണ്, അല്ലെങ്കിൽ എങ്ങനെ ആയിത്തീരാൻ ആഗ്രഹിക്കുന്നു എന്നത് പ്രകടിപ്പിക്കാൻ ആളുകൾ ബ്രാൻഡുകളും പ്രോഡക്റ്റുകളും തിരഞ്ഞെടുക്കാറുണ്ട്.',
        example:
          'ഒരാൾ റണ്ണിങ് ഷൂ വാങ്ങുന്നത് കംഫർട്ടിന് വേണ്ടി മാത്രമല്ല — "ഞാൻ ഫിറ്റ്നസ്സ് ശ്രദ്ധിക്കുന്ന ഒരാളാണ്" എന്ന ഐഡന്റിറ്റിയുടെ ഭാഗമായുമാണ്.',
        mistake: 'പ്രോഡക്റ്റിനെ ഒരു സാധാരണ വസ്തു മാത്രമായി അവതരിപ്പിക്കുകയും, അത് ഉപയോഗിക്കുന്നയാളുടെ ലൈഫ്സ്റ്റൈലോ സ്വപ്നമോ പറയാതിരിക്കുകയും ചെയ്യുന്നത്.',
        action: 'നിങ്ങളുടെ മികച്ച കസ്റ്റമർ എങ്ങനെയുള്ള വ്യക്തിയാകാനാണ് ആഗ്രഹിക്കുന്നത് എന്ന് ഒരു വാക്യത്തിൽ വിവരിക്കൂ.',
        caption: 'പ്രോഡക്റ്റും കസ്റ്റമറുടെ ലൈഫ്സ്റ്റൈൽ ഇമേജും തമ്മിലുള്ള ബന്ധം.',
        alt: 'ഒരു പ്രോഡക്റ്റും കസ്റ്റമർ ആഗ്രഹിക്കുന്ന ലൈഫ്സ്റ്റൈൽ ഐഡന്റിറ്റിയും ബന്ധിപ്പിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '07',
        slug: 'contrast',
        term: 'Contrast',
        headline: 'താരതമ്യം ചെയ്യുമ്പോഴാണ് വാല്യു മനസ്സിലാകുന്നത്.',
        explanation:
          'ഒരു ഓപ്ഷൻ ഒറ്റയ്ക്ക് കാണുമ്പോഴേക്കാൾ, ന്യായവും വ്യക്തവുമായ രണ്ട് ഓപ്ഷനുകൾ തമ്മിൽ താരതമ്യം ചെയ്യുമ്പോൾ അതിലെ വ്യത്യാസം കസ്റ്റമർക്ക് എളുപ്പം മനസ്സിലാകും.',
        example:
          'ഒരു സർവീസ് ബിസിനസ്സ് ബേസിക് പാക്കേജും പ്രീമിയം പാക്കേജും വ്യക്തമായ സ്കോപ്പും ഡെലിവറബിൾസും സഹിതം അടുത്തു കാണിക്കുന്നത്.',
        mistake: 'വ്യാജ റെഫറൻസ് വിലകൾ (ഉയർത്തിക്കാട്ടി ഡിസ്കൗണ്ട് പറയുന്നത്) അല്ലെങ്കിൽ എതിരാളികളെ തെറ്റിദ്ധരിപ്പിക്കുന്ന താരതമ്യങ്ങൾ ഉപയോഗിക്കുന്നത്.',
        action: 'നിങ്ങളുടെ സർവീസ് അല്ലെങ്കിൽ പ്രോഡക്റ്റ് പാക്കേജുകൾ ഒരൊറ്റ നോട്ടത്തിൽ താരതമ്യം ചെയ്യാൻ പാകത്തിന് ലളിതമാക്കൂ.',
        caption: 'വ്യക്തവും സത്യസന്ധവുമായ പാക്കേജ് വ്യത്യാസങ്ങൾ തീരുമാനം എളുപ്പമാക്കുന്നു.',
        alt: 'രണ്ട് സുതാര്യമായ പാക്കേജ് ഓപ്ഷനുകൾ തമ്മിലുള്ള വ്യക്തമായ താരതമ്യ ഡയഗ്രം',
      },
      {
        num: '08',
        slug: 'repetition',
        term: 'Repetition',
        headline: 'വീണ്ടും കാണുമ്പോഴാണ് ഓർമ്മയിൽ നിൽക്കുന്നത്.',
        explanation:
          'ഒരൊറ്റ പോസ്റ്റോ പരസ്യമോ കൊണ്ട് ആളുകൾ ഒരു ബ്രാൻഡ് ഓർത്തിരിക്കണമെന്നില്ല. സ്ഥിരതയോടെയുള്ള ആവർത്തിച്ചുള്ള എക്സ്പോഷർ പരിചയബോധം കൂട്ടുന്നു — പക്ഷേ വിശ്വാസം കിട്ടാൻ ക്വാളിറ്റിയും സത്യസന്ധതയും കൂടി വേണം.',
        example:
          'ഒരു ലോക്കൽ കഫേ ഇൻസ്റ്റാഗ്രാം പോസ്റ്റുകളിലും കപ്പുകളിലും പാക്കേജിങ്ങിലും സൈനേജിലും ഒരേ തിരിച്ചറിയാവുന്ന വിഷ്വൽ ഐഡന്റിറ്റി ഉപയോഗിക്കുന്നത്.',
        mistake: 'ഓരോ പോസ്റ്റിലും നിറവും ഫോണ്ടും ശൈലിയും മാറ്റുന്നത് — കസ്റ്റമർക്ക് ഇത് ഒരേ ബ്രാൻഡാണെന്ന് തിരിച്ചറിയാൻ തന്നെ കഴിയില്ല.',
        action: 'നിങ്ങളുടെ അടുത്ത ക്യാമ്പയിനിലുടനീളം ഒരേ മെസേജും ഒരേ വിഷ്വൽ ശൈലിയും (നിറം, ഫോണ്ട്, ടോൺ) തീരുമാനിക്കൂ.',
        caption: 'വ്യത്യസ്ത ടച്ച്‌പോയിന്റുകളിൽ ഒരേ ബ്രാൻഡ് ഐഡന്റിറ്റി ആവർത്തിക്കുമ്പോൾ ഓർമ്മ ശക്തമാകുന്നു.',
        alt: 'പോസ്റ്റ്, പാക്കേജിങ്, കാർഡ്, സൈനേജ് എന്നിവയിലൂടെ ഒരേ ബ്രാൻഡ് ചിഹ്നം ആവർത്തിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '09',
        slug: 'association',
        term: 'Association',
        headline: 'നിങ്ങളുടെ ബ്രാൻഡ് എന്തിന്റെ പേരിലാണ് അറിയപ്പെടേണ്ടത്?',
        explanation:
          'നിങ്ങളുടെ ബ്രാൻഡ് കേൾക്കുമ്പോൾ ആളുകളുടെ മനസ്സിലേക്ക് ഏത് വികാരം, ക്വാളിറ്റി, അല്ലെങ്കിൽ കാറ്റഗറിയാണ് വരുന്നത് എന്നതിനെ സ്ഥിരമായ അസോസിയേഷനുകൾ രൂപപ്പെടുത്തുന്നു.',
        example:
          'ഒരു പ്രീമിയം ഗിഫ്റ്റ് ബ്രാൻഡ് പാക്കേജിങ്ങിലൂടെയും ക്യാമ്പയിനുകളിലൂടെയും ക്രാഫ്റ്റ്മാൻഷിപ്പ്, കരുതലുള്ള സമ്മാനം, ക്വാളിറ്റി എന്നിവ ആവർത്തിച്ച് അവതരിപ്പിക്കുന്നത്.',
        mistake: '"Cheap", "Premium", "Fast", "Luxury" എന്നിങ്ങനെ പരസ്പരവിരുദ്ധമായ സന്ദേശങ്ങൾ ഒരുമിച്ച് നൽകി ബ്രാൻഡിന്റെ ഇമേജ് അവ്യക്തമാക്കുന്നത്.',
        action: 'നിങ്ങളുടെ ബ്രാൻഡ് കേൾക്കുമ്പോൾ കസ്റ്റമറുടെ മനസ്സിൽ വരേണ്ട മൂന്ന് ഗുണങ്ങൾ തിരഞ്ഞെടുക്കൂ.',
        caption: 'വ്യക്തമായ മൂന്ന് ഗുണങ്ങളുമായി ബ്രാൻഡിനെ ബന്ധിപ്പിക്കുന്നത് പൊസിഷനിങ് ശക്തമാക്കുന്നു.',
        alt: 'ഒരു ബ്രാൻഡിനെ മൂന്ന് വ്യക്തമായ ഗുണങ്ങളുമായി ബന്ധിപ്പിക്കുന്ന നെറ്റ്‌വർക്ക് ഡയഗ്രം',
      },
      {
        num: '10',
        slug: 'value',
        term: 'Value',
        headline: 'പ്രോഡക്റ്റിനേക്കാൾ പ്രധാനമാണ് അതുകൊണ്ട് കിട്ടുന്ന റിസൾട്ട്.',
        explanation:
          'സാങ്കേതിക ഫീച്ചറുകളേക്കാൾ, "ഇതുകൊണ്ട് എന്റെ ജീവിതത്തിൽ/ബിസിനസ്സിൽ എന്ത് എളുപ്പമാകും?" എന്നതിനാണ് കസ്റ്റമർമാർ പൊതുവെ കൂടുതൽ താൽപ്പര്യം കാണിക്കുന്നത്.',
        example:
          'ഒരു ഫുഡ് പ്രോസസറിന്റെ മോട്ടോർ വാട്ടേജും ബ്ലേഡ് സ്പെസിഫിക്കേഷനും മാത്രം പറയുന്നതിന് പകരം, രാവിലത്തെ പാചകം അത് എത്ര എളുപ്പമാക്കുന്നു എന്ന് കാണിക്കുന്നത്.',
        mistake: 'സോഫ്റ്റ്‌വെയറിന്റെയോ പ്രോഡക്റ്റിന്റെയോ ഫീച്ചർ ലിസ്റ്റ് മാത്രം എഴുതി, അതുകൊണ്ടുള്ള യഥാർത്ഥ പ്രയോജനം പറയാതെ വിടുന്നത്.',
        action: 'നിങ്ങളുടെ വെബ്സൈറ്റിലോ പരസ്യത്തിലോ ഉള്ള ഒരു ഫീച്ചർ എടുത്ത് അത് കസ്റ്റമർക്ക് നൽകുന്ന പ്രയോജനമാക്കി മാറ്റി എഴുതൂ.',
        caption: 'ഫീച്ചറുകൾ പറയുന്നു; റിസൾട്ട് ബോധ്യപ്പെടുത്തുന്നു.',
        alt: 'സാങ്കേതിക ഫീച്ചറുകളിൽ നിന്ന് കസ്റ്റമറുടെ യഥാർത്ഥ പ്രയോജനത്തിലേക്കുള്ള മാറ്റം കാണിക്കുന്ന ഡയഗ്രം',
      },
      {
        num: '11',
        slug: 'loss-aversion',
        term: 'Loss Aversion',
        headline: 'കിട്ടുന്ന നേട്ടം പോലെ തന്നെ നഷ്ടവും പ്രധാനമാണ്.',
        explanation:
          'തീരുമാനങ്ങൾ എടുക്കുമ്പോൾ പുതിയൊരു നേട്ടത്തിനൊപ്പം, "ഇത് ചെയ്യാതെ ഇരുന്നാൽ എന്ത് നഷ്ടപ്പെടാം?" എന്നതിനോടും ആളുകൾ പ്രത്യേക ശ്രദ്ധ കാണിക്കാറുണ്ട്.',
        example:
          'പഴയ വെബ്സൈറ്റ് മാറ്റണോ എന്ന് ആലോചിക്കുന്ന ഒരു ബിസിനസ്സ് ഉടമ, മൊബൈലിൽ സൈറ്റ് ഉപയോഗിക്കാൻ ബുദ്ധിമുട്ടായി നഷ്ടപ്പെടാനിടയുള്ള എൻക്വയറികളെക്കുറിച്ച് ചിന്തിക്കുന്നത്.',
        mistake: 'ഭയപ്പെടുത്തുന്ന ഭാഷയോ അടിസ്ഥാനമില്ലാത്ത സാമ്പത്തിക നഷ്ടക്കണക്കുകളോ (fearmongering) ഉപയോഗിച്ച് ആളുകളെ സമ്മർദ്ദത്തിലാക്കുന്നത്.',
        action: 'കസ്റ്റമർ ഈ പ്രശ്നം പരിഹരിക്കാതെ വിട്ടാൽ നേരിടാനിടയുള്ള യഥാർത്ഥ നഷ്ടം ശാന്തമായും സത്യസന്ധമായും വിശദീകരിക്കൂ.',
        caption: 'പ്രശ്നം പരിഹരിക്കുന്ന വഴിയും മാറ്റിവെക്കുന്ന വഴിയും തമ്മിലുള്ള യാഥാർത്ഥ്യപരമായ താരതമ്യം.',
        alt: 'പ്രശ്നം പരിഹരിക്കാതിരുന്നാൽ ഉണ്ടാകുന്ന നഷ്ടവും പരിഹരിച്ചാലുള്ള സ്ഥിരതയും കാണിക്കുന്ന രണ്ട് പാതകളുള്ള ഡയഗ്രം',
      },
    ],
    checklist: {
      eyebrow: 'SELF-ASSESSMENT CHECKLIST',
      heading: 'നിങ്ങളുടെ മാർക്കറ്റിങ് എത്രത്തോളം റെഡിയാണ്?',
      description: 'ഓരോ പോയിന്റും നിങ്ങളുടെ സ്വന്തം പരസ്യം, ബ്രാൻഡ്, വെബ്സൈറ്റ് എന്നിവയുമായി തട്ടിച്ചുനോക്കി ടിക്ക് ചെയ്യൂ.',
      disclaimer:
        'ഇതൊരു സ്വയം-വിലയിരുത്തൽ (self-assessment) ചെക്ക്‌ലിസ്റ്റ് മാത്രമാണ്; ഔദ്യോഗികമായ മാർക്കറ്റിങ് ഫലപ്രാപ്തി സ്കോർ അല്ല. നിങ്ങളുടെ ടിക്ക്‌മാർക്കുകൾ ഈ ഡിവൈസിൽ മാത്രമാണ് സേവ് ചെയ്യുന്നത്.',
      progressLabel: 'പൂർത്തിയായത്',
      resetBtn: 'Reset',
      copyBtn: 'Copy checklist',
      copiedBtn: 'Copied!',
      shareBtn: 'Share',
      sharedBtn: 'Shared!',
      items: [
        'എന്റെ ക്രിയേറ്റീവ് ആദ്യ ശ്രദ്ധ പിടിക്കുന്നുണ്ടോ?',
        'എന്റെ മെസേജ് ശരിയായ ടാർഗെറ്റ് ഓഡിയൻസിന് പ്രസക്തമാണോ?',
        'അതിൽ ഒരു ഇമോഷണൽ ബെനഫിറ്റ് വ്യക്തമാണോ?',
        'വാങ്ങാനോ ഞങ്ങളെ കോൺടാക്റ്റ് ചെയ്യാനോ എളുപ്പമാണോ?',
        'ഇപ്പോൾ തന്നെ ആക്ഷൻ എടുക്കാൻ യഥാർത്ഥമായ ഒരു കാരണമുണ്ടോ?',
        'കസ്റ്റമർ ആഗ്രഹിക്കുന്ന ഐഡന്റിറ്റിയെ എന്റെ ബ്രാൻഡ് പിന്തുണയ്ക്കുന്നുണ്ടോ?',
        'ഓഫറിന്റെ വാല്യു മറ്റു ഓപ്ഷനുകളുമായി എളുപ്പം താരതമ്യം ചെയ്യാമോ?',
        'എന്റെ മെസേജിങ്ങും വിഷ്വൽ ശൈലിയും സ്ഥിരതയുള്ളതാണോ?',
        'എന്റെ ബ്രാൻഡിന് വ്യക്തമായ അസോസിയേഷനുകൾ ഉണ്ടോ?',
        'ഫീച്ചറിനേക്കാൾ കസ്റ്റമർക്ക് കിട്ടുന്ന റിസൾട്ടാണോ ഞാൻ പറയുന്നത്?',
        'പ്രശ്നം പരിഹരിക്കാതിരുന്നാലുള്ള യഥാർത്ഥ നഷ്ടം ഞാൻ വ്യക്തമാക്കുന്നുണ്ടോ?',
      ],
      tiers: [
        { min: 0, max: 3, title: 'അടിസ്ഥാന കാര്യങ്ങളിൽ നിന്ന് തുടങ്ങാം.', note: 'ആദ്യം ശ്രദ്ധ (01), പ്രസക്തി (02), ഫ്രിക്ഷൻ (04) എന്നിവയിൽ ഫോക്കസ് ചെയ്യുന്നത് നല്ലൊരു തുടക്കമാകും.' },
        { min: 4, max: 7, title: 'നല്ലൊരു അടിത്തറയുണ്ട് — പക്ഷേ മെച്ചപ്പെടുത്താൻ അവസരങ്ങളുണ്ട്.', note: 'ടിക്ക് ചെയ്യാത്ത 2–3 പോയിന്റുകൾ എടുത്ത് നിങ്ങളുടെ അടുത്ത ക്യാമ്പയിനിൽ പ്രയോഗിക്കൂ.' },
        { min: 8, max: 10, title: 'നിങ്ങളുടെ മാർക്കറ്റിങ് അടിസ്ഥാനങ്ങൾ നന്നായി കവർ ചെയ്തിട്ടുണ്ട്.', note: 'ബാക്കിയുള്ള ചെറിയ പോയിന്റുകൾ കൂടി പരീക്ഷിച്ച് സ്ഥിരത നിലനിർത്തൂ.' },
        { min: 11, max: 11, title: 'ശക്തമായ ചെക്ക്‌ലിസ്റ്റ് പൂർത്തീകരണം. തുടർന്നും ടെസ്റ്റ് ചെയ്ത് മെച്ചപ്പെടുത്തൂ.', note: 'ഓരോ പുതിയ ക്യാമ്പയിനിന് മുമ്പും ഈ 11 ചോദ്യങ്ങൾ വീണ്ടും പരിശോധിക്കൂ.' },
      ],
    },
    conversion: {
      eyebrow: 'FROM PRINCIPLE TO EXECUTION',
      heading: 'ഈ കാര്യങ്ങൾ മനസ്സിലാക്കുന്നത് ആദ്യപടി. ശരിയായി നടപ്പിലാക്കുന്നതാണ് അടുത്തത്.',
      body: 'ക്രിയേറ്റീവ് പരസ്യങ്ങൾ, ബ്രാൻഡ് ഐഡന്റിറ്റി, കൺവേർഷൻ-ഫോക്കസ്ഡ് വെബ്സൈറ്റുകൾ & വെബ് ആപ്പുകൾ എന്നിവയിലൂടെ ഈ തത്വങ്ങൾ പ്രായോഗികമായി നടപ്പിലാക്കാൻ Jellycut Studios ബിസിനസ്സുകളെ സഹായിക്കുന്നു.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Our Work',
      portfolioHeading: 'ഈ തത്വങ്ങൾ കാണാവുന്ന ഞങ്ങളുടെ ചില വർക്കുകൾ',
      viewCaseStudy: 'Case study കാണുക',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'സാധാരണയായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ',
      items: [
        {
          q: 'എന്താണ് ഈ 11 മാർക്കറ്റിങ് നിയമങ്ങൾ?',
          a: 'ശ്രദ്ധ, പ്രസക്തി, ഇമോഷൻ, ഫ്രിക്ഷൻ, അർജൻസി, ഐഡന്റിറ്റി, കോൺട്രാസ്റ്റ്, റിപ്പറ്റിഷൻ, അസോസിയേഷൻ, വാല്യു, ലോസ് അവേർഷൻ എന്നീ 11 പ്രായോഗിക തത്വങ്ങളാണ് ഇവ. കസ്റ്റമർമാർ എങ്ങനെ ശ്രദ്ധിക്കുകയും വാങ്ങാൻ തീരുമാനിക്കുകയും ചെയ്യുന്നു എന്ന് ലളിതമായി മനസ്സിലാക്കാനാണ് ഈ പ്ലേബുക്ക് ഇവയെ ഒരുമിച്ച് ചേർത്തിരിക്കുന്നത്.',
        },
        {
          q: 'നല്ല പ്രോഡക്റ്റുകൾ ചിലപ്പോൾ വിൽക്കാൻ കഴിയാതെ പോകുന്നത് എന്തുകൊണ്ടാണ്?',
          a: 'പ്രോഡക്റ്റ് മികച്ചതായിരുന്നാലും ആളുകൾ അത് ശ്രദ്ധിക്കുകയോ, തങ്ങൾക്ക് എങ്ങനെ പ്രയോജനപ്പെടും എന്ന് മനസ്സിലാക്കുകയോ ചെയ്യാത്തതാണ് പലപ്പോഴും കാരണം. വ്യക്തമല്ലാത്ത മെസേജിങ്, ബുദ്ധിമുട്ടുള്ള വാങ്ങൽ പ്രക്രിയ, വിശ്വാസക്കുറവ് എന്നിവയും ഇതിന് കാരണമാകാം.',
        },
        {
          q: 'വാങ്ങാനുള്ള തീരുമാനങ്ങളിൽ മാർക്കറ്റിങ് സൈക്കോളജി എങ്ങനെയാണ് സ്വാധീനിക്കുന്നത്?',
          a: 'ആളുകൾ വെറും ലോജിക്കും ഫീച്ചറുകളും നോക്കിയല്ല, ശ്രദ്ധ, വികാരങ്ങൾ, പരിചയബോധം, നഷ്ടഭയം എന്നിവയുടെ അടിസ്ഥാനത്തിലും കൂടിയാണ് തീരുമാനമെടുക്കുന്നത്. ഈ പാറ്റേണുകൾ മനസ്സിലാക്കുന്നത് കൂടുതൽ വ്യക്തവും പ്രസക്തവുമായ ആശയവിനിമയം നടത്താൻ സഹായിക്കുന്നു.',
        },
        {
          q: 'ചെറുകിട ബിസിനസ്സുകൾക്ക് ഈ മാർക്കറ്റിങ് തത്വങ്ങൾ എങ്ങനെ ഉപയോഗിക്കാം?',
          a: 'വലിയ ബഡ്ജറ്റില്ലാതെ തന്നെ ഒരു തത്വത്തിൽ നിന്ന് തുടങ്ങാം. ഉദാഹരണത്തിന്, അടുത്ത റീലിന്റെ ആദ്യ 3 സെക്കൻഡ് നന്നാക്കുക, DM/വെബ്സൈറ്റ് എൻക്വയറി ലളിതമാക്കുക, അല്ലെങ്കിൽ എല്ലാ പോസ്റ്റുകളിലും ഒരേ നിറവും ഫോണ്ടും ഉപയോഗിക്കുക.',
        },
        {
          q: 'Attention-ഉം Relevance-ഉം തമ്മിലുള്ള വ്യത്യാസം എന്താണ്?',
          a: 'Attention ആളുകളെ ഒന്ന് നിൽക്കാനും നോക്കാനും പ്രേരിപ്പിക്കുന്നു; Relevance "ഇത് എനിക്ക് വേണ്ടിയുള്ളതാണ്" എന്ന് തോന്നിപ്പിക്കുന്നു. ശ്രദ്ധ മാത്രം നേടിയാൽ വ്യൂസ് കിട്ടാം, പക്ഷേ പ്രസക്തിയുണ്ടെങ്കിലേ താൽപ്പര്യവും എൻക്വയറിയും ഉണ്ടാകൂ.',
        },
        {
          q: 'വാങ്ങാനുള്ള തടസ്സങ്ങൾ (buying friction) എങ്ങനെ കുറയ്ക്കാം?',
          a: 'വില/പ്രോസസ്സ് സംബന്ധിച്ച പ്രധാന വിവരങ്ങൾ വ്യക്തമാക്കുക, അനാവശ്യ ഫോം ഫീൽഡുകൾ ഒഴിവാക്കുക, മൊബൈലിൽ വേഗം തുറക്കുന്ന പേജുകൾ ഉപയോഗിക്കുക, കോൺടാക്റ്റ് ചെയ്യാൻ ഒരു വ്യക്തമായ ബട്ടൺ നൽകുക.',
        },
        {
          q: 'കസ്റ്റമറെ തെറ്റിദ്ധരിപ്പിക്കാതെ അർജൻസി എങ്ങനെ ഉണ്ടാക്കാം?',
          a: 'യഥാർത്ഥ സമയപരിധികൾ, സീസണൽ പ്രീ-ഓർഡർ തീയതികൾ, അല്ലെങ്കിൽ മാസത്തിൽ നിങ്ങൾക്ക് എടുക്കാൻ കഴിയുന്ന പ്രോജക്റ്റുകളുടെ യഥാർത്ഥ പരിധി മാത്രം വ്യക്തമായി പറയുക. വ്യാജ ടൈമറുകളും കള്ള സ്കെയർസിറ്റിയും ഒഴിവാക്കുക.',
        },
        {
          q: 'മാർക്കറ്റിങ്ങിൽ Loss Aversion എന്നാൽ എന്താണ്?',
          a: 'പുതിയൊരു നേട്ടം ലഭിക്കുന്നതിനേക്കാൾ, നിലവിലുള്ളതോ കിട്ടാനിടയുള്ളതോ ആയ ഒന്ന് നഷ്ടപ്പെടുന്നതിനോട് ആളുകൾ കൂടുതൽ ശ്രദ്ധ കാണിക്കുന്ന മനഃശാസ്ത്ര പ്രവണതയാണിത്. സത്യസന്ധമായി ഉപയോഗിച്ചാൽ, ഒരു പ്രശ്നം പരിഹരിക്കാതിരുന്നാലുള്ള യഥാർത്ഥ ചെലവ് വ്യക്തമാക്കാൻ ഇത് സഹായിക്കും.',
        },
        {
          q: 'ചെറിയ ബഡ്ജറ്റിൽ എന്റെ മാർക്കറ്റിങ് എങ്ങനെ മെച്ചപ്പെടുത്താം?',
          a: 'വ്യക്തതയിലും സ്ഥിരതയിലും ശ്രദ്ധ കേന്ദ്രീകരിക്കുക: നിങ്ങളുടെ പ്രധാന കസ്റ്റമർ പ്രശ്നം കൃത്യമായി പറയുക, യഥാർത്ഥ ഉൽപ്പന്ന ക്ലോസ്-അപ്പുകൾ ഉപയോഗിക്കുക, എൻക്വയറി എളുപ്പമാക്കുക, എല്ലാ പ്ലാറ്റ്‌ഫോമിലും ഒരേ വിഷ്വൽ ഐഡന്റിറ്റി പാലിക്കുക.',
        },
      ],
    },
    references: {
      eyebrow: 'FURTHER READING',
      heading: 'കൂടുതൽ വായിക്കാൻ (Verified References)',
      note: 'consumer behavior, decision psychology, loss aversion എന്നിവയെക്കുറിച്ചുള്ള ആധികാരിക റഫറൻസുകൾ.',
    },
    shareText:
      'Jellycut Studios — നിങ്ങൾ അറിഞ്ഞിരിക്കേണ്ട 11 മാർക്കറ്റിങ് നിയമങ്ങൾ (ലളിതമായ ഉദാഹരണങ്ങളും സൗജന്യ ചെക്ക്‌ലിസ്റ്റും).',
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
      h1: '11 Laws of Marketing You Should Know',
      hookLine1: 'Good product. Good offer. Still not selling?',
      hookLine2: 'Sometimes the problem is not the product — it is how the product is marketed.',
      description:
        'Eleven practical marketing principles that help explain how people notice, trust, and decide to buy — paired with everyday examples and an interactive checklist.',
      primaryCta: 'Read the 11 laws',
      secondaryCta: 'Marketing Checklist',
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
      action: 'Do this today',
      lawPrefix: 'LAW',
      of: 'of',
      backToIndex: 'Back to index',
      nextLaw: 'Next law',
    },
    laws: [
      {
        num: '01',
        slug: 'attention',
        term: 'Attention',
        headline: 'You have to earn attention first.',
        explanation:
          'If nobody notices your message, even a great offer can pass by completely unseen. On modern feeds, people decide within seconds whether to keep watching or scroll on.',
        example:
          'One restaurant opens a video with its logo and street address. Another opens on an appetizing close-up of its signature dish. The second approach is generally better positioned to capture initial attention.',
        mistake: 'Spending the first three to five seconds on a spinning logo animation or a generic "Welcome to..." intro.',
        action: 'Review the first three seconds of your next video advertisement and make sure something concrete earns attention right away.',
        caption: 'Inside a crowded feed, one distinct visual frame earns the pause.',
        alt: 'Diagram of a crowded social media feed where one distinctive creative stands out',
      },
      {
        num: '02',
        slug: 'relevance',
        term: 'Relevance',
        headline: 'People care about what relates to them.',
        explanation:
          'Messages become far more meaningful when they address the specific needs and context of their intended audience instead of trying to speak to everyone at once.',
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
        headline: 'Emotion matters in buying decisions.',
        explanation:
          'Practical details like price and quality matter, and emotions often influence buying decisions alongside reasoning — especially when people are choosing between similar options.',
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
        headline: 'Make it easy to buy.',
        explanation:
          'Unnecessary steps, unclear pricing or contact details, and complicated purchase flows can stop interested buyers before they ever finish an enquiry.',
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
        headline: 'Give a real reason to act now.',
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
        headline: 'People buy an identity, not just a product.',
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
        headline: 'Value becomes clear through comparison.',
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
        headline: 'Consistent exposure builds memory.',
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
        headline: 'What should your brand be known for?',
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
        headline: 'The outcome matters more than the feature.',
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
        headline: 'Potential losses weigh as heavily as gains.',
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
      eyebrow: 'SELF-ASSESSMENT CHECKLIST',
      heading: 'How strong is your marketing?',
      description: 'Review your current ad, brand, or website honestly and check the principles already in place.',
      disclaimer:
        'This is an informal self-assessment checklist, not a validated marketing effectiveness score. Selections stay locally on your device.',
      progressLabel: 'Completed',
      resetBtn: 'Reset',
      copyBtn: 'Copy checklist',
      copiedBtn: 'Copied!',
      shareBtn: 'Share',
      sharedBtn: 'Shared!',
      items: [
        'Does my creative capture attention?',
        'Is my message relevant to my target audience?',
        'Does it communicate an emotional benefit?',
        'Is buying or contacting us easy?',
        'Is there a genuine reason to act now?',
        "Does my brand support the customer's desired identity?",
        'Is the value easy to compare?',
        'Is my messaging consistent?',
        'Does my brand have clear associations?',
        'Do I communicate customer outcomes?',
        'Do I explain the realistic cost of inaction?',
      ],
      tiers: [
        { min: 0, max: 3, title: 'Start with the fundamentals.', note: 'Focus on Attention (01), Relevance (02), and Friction (04) before scaling anything else.' },
        { min: 4, max: 7, title: 'You have a foundation, but there are opportunities to improve.', note: 'Pick two or three unchecked items and apply them to your next campaign.' },
        { min: 8, max: 10, title: 'Your marketing fundamentals are well covered.', note: 'Tighten the remaining gaps and keep your visual voice consistent.' },
        { min: 11, max: 11, title: 'Strong checklist completion. Continue testing and improving.', note: 'Re-run these eleven checks before launching each major campaign.' },
      ],
    },
    conversion: {
      eyebrow: 'FROM PRINCIPLE TO EXECUTION',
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
      'Jellycut Studios — 11 Laws of Marketing: practical principles, real examples & a free interactive checklist.',
  },
};
