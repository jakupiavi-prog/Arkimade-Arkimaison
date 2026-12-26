// Public site copy. English remains the source for the CMS and static HTML.
const siteLanguage = (() => {
  const sq = {
    "Choose your design studio": "Zgjidhni studion tuaj",
    "Arkimaison & Arkimade — Choose Your Studio": "Arkimaison & Arkimade — Zgjidhni studion tuaj",
    "Two perspectives. One considered approach. Discover Arkimaison interior design and Arkimade architecture.": "Dy këndvështrime, një qasje e përbashkët. Zbuloni dizajnin e brendshëm të Arkimaison dhe arkitekturën e Arkimade.",
    "ARCHITECTURE & FORM": "ARKITEKTURË DHE FORMË",
    "THE FORM OF POSSIBILITY": "MUNDËSITË MARRIN FORMË",
    "Architecture": "Arkitekturë",
    "A vision made tangible.": "Një vizion që bëhet realitet.",
    "Spaces shaped around you.": "Hapësira të krijuara për ju.",
    "EXPLORE ARKIMADE": "ZBULONI ARKIMADE",
    "Form. Space. Perspective.": "Formë. Hapësirë. Perspektivë.",
    "INTERIORS & LIVING": "INTERIER DHE JETESË",
    "THE SPACES WITHIN": "HAPËSIRAT E BRENDSHME",
    "Interior Design": "Dizajn i brendshëm",
    "A feeling of home.": "Ndjesia e shtëpisë.",
    "Considered in every detail.": "Kujdes në çdo detaj.",
    "EXPLORE ARKIMAISON": "ZBULONI ARKIMAISON",
    "Texture. Light. Belonging.": "Teksturë. Dritë. Përkatësi.",
    "Arkimade is an architecture studio exploring considered spaces, natural materials, and a quieter way of living.": "Arkimade është një studio arkitekture që ndërthur hapësira të projektuara me kujdes, materiale natyrore dhe një mënyrë jetese më të qetë.",
    "Arkimaison interior design. Thoughtful rooms, considered materials, and spaces that feel like you.": "Dizajn i brendshëm nga Arkimaison. Dhoma të menduara me kujdes, materiale të zgjedhura dhe hapësira që ju pasqyrojnë.",
    "Arkimade: choose a studio": "Arkimade, zgjidhni një studio",
    "Arkimaison: choose a studio": "Arkimaison, zgjidhni një studio",
    "Main navigation": "Menuja kryesore",
    "Explore Arkimaison interior design": "Zbuloni dizajnin e brendshëm të Arkimaison",
    "Explore Arkimade architecture": "Zbuloni arkitekturën e Arkimade",
    "Open navigation": "Hapni menunë",
    "Close navigation": "Mbyllni menunë",
    "Previous photograph": "Fotoja e mëparshme",
    "Next photograph": "Fotoja tjetër",
    "Previous photo": "Fotoja e mëparshme",
    "Next photo": "Fotoja tjetër",
    "Play": "Luaj",
    "Pause": "Pauzë",
    "Close project": "Mbyllni projektin",
    "Close consultation form": "Mbyllni formularin e konsultimit",
    "City, country": "Qyteti, shteti",
    "Tell us about your site, ideas, and timeline…": "Na tregoni për vendin, idetë dhe afatet tuaja…",
    "Arkimade — Architecture": "Arkimade — Arkitekturë",
    "ARCHITECTURE": "ARKITEKTURË",
    "Projects": "Projekte",
    "Our approach": "Qasja jonë",
    "Studio": "Studio",
    "Staff": "Stafi",
    "Contact": "Kontakt",
    "ARCHITECTURE FOR THE WAY YOU LIVE": "ARKITEKTURË PËR MËNYRËN TUAJ TË JETESËS",
    "Discover space you": "Zbuloni ku",
    "truly belong in": "ndiheni në shtëpi",
    "Homes shaped by natural light, the landscape and the way you live.": "Shtëpi që marrin formë nga drita natyrore, peizazhi dhe mënyra juaj e jetesës.",
    "PLAN YOUR PROJECT": "PLANIFIKONI PROJEKTIN TUAJ",
    "Explore our work": "Zbuloni punën tonë",
    "Selected projects": "Projekte të zgjedhura",
    "Browse our architectural concepts by category.": "Shfletoni konceptet tona arkitekturore sipas kategorisë.",
    "Category": "Kategoria",
    "All categories": "Të gjitha kategoritë",
    "Housing": "Banim",
    "Social building": "Objekte sociale",
    "Education": "Arsim",
    "Urban planning": "Planifikim urban",
    "Restoration": "Restaurim",
    "Villa": "Vilë",
    "Apartments": "Apartamente",
    "Offices": "Zyra",
    "Hotels": "Hotele",
    "Restaurants": "Restorante",
    "Beauty salons": "Sallone bukurie",
    "Stone, light & a slower pace": "Gur, dritë dhe një ritëm më i qetë",
    "Single storey": "Një kat",
    "A dialogue between water & sky": "Një dialog mes ujit dhe qiellit",
    "A new perspective on urban living": "Një këndvështrim i ri për jetën në qytet",
    "Three storeys": "Tre kate",
    "There are no projects to display in this category yet.": "Nuk ka ende projekte në këtë kategori.",
    "Discuss your project": "Flasim për projektin tuaj",
    "DISCUSS YOUR PROJECT": "FLASIM PËR PROJEKTIN TUAJ",
    "THE ARKIMADE PERSPECTIVE": "KËNDVËSHTRIMI I ARKIMADE",
    "Exclusive": "Unike",
    "by nature": "nga natyra",
    "Considered spaces. A quieter kind of sophistication. Exploring natural light, honest materials, and the pleasure of feeling at home.": "Hapësira të menduara me kujdes dhe një elegancë e përmbajtur. Eksplorojmë dritën natyrore, materialet në formën e tyre të pastër dhe kënaqësinë e të ndierit në shtëpi.",
    "Discover our approach": "Zbuloni qasjen tonë",
    "THOUGHTFUL FROM THE FIRST LINE": "ME KUJDES QË NGA VIJA E PARË",
    "A place begins": "Çdo hapësirë nis",
    "with a conversation.": "me një bisedë.",
    "Every home is personal.": "Çdo shtëpi është personale.",
    "Our process starts with you.": "Procesi ynë nis me ju.",
    "Listen & discover": "Dëgjojmë dhe zbulojmë",
    "How do you live? What brings you calm? We begin with your everyday rituals, your ambitions, and the character of the site. Together, we define what home should feel like.": "Si jetoni? Çfarë ju sjell qetësi? Nisim nga zakonet tuaja të përditshme, synimet dhe karakteri i vendit. Së bashku përcaktojmë se si dëshironi të ndiheni në shtëpi.",
    "Explore & refine": "Eksplorojmë dhe përmirësojmë",
    "Ideas take shape through sketches, material studies and spatial exploration. We consider the relationship between light, landscape and each room, refining the design with you.": "Idetë marrin formë përmes skicave, studimit të materialeve dhe eksplorimit të hapësirës. Shqyrtojmë lidhjen mes dritës, peizazhit dhe çdo dhome, duke e përmirësuar projektin bashkë me ju.",
    "Detail & realise": "Detajojmë dhe realizojmë",
    "From the broadest gesture to the smallest junction, we bring the design into focus. Careful documentation and collaboration guide a considered vision toward a built home.": "Nga ideja e përgjithshme te detaji më i vogël, qartësojmë çdo pjesë të projektit. Dokumentimi i kujdesshëm dhe bashkëpunimi e kthejnë vizionin në një shtëpi të ndërtuar.",
    "YOUR NEXT CHAPTER": "KAPITULLI JUAJ I RADHËS",
    "Let's make room": "T’i japim hapësirë",
    "for your vision.": "vizionit tuaj.",
    "START A CONVERSATION": "NISIM NJË BISEDË",
    "Start a conversation": "Nisim një bisedë",
    "Architecture shaped around you.": "Arkitekturë e krijuar për ju.",
    "Back to top ↑": "Në krye ↑",
    "Concept portfolio · architecture": "Portofol konceptesh · arkitekturë",
    "A GOOD PLACE TO BEGIN": "HAPI I PARË",
    "Tell us what": "Na tregoni çfarë",
    "you have in mind.": "keni në mendje.",
    "A few details to start shaping your project.": "Disa hollësi për t’i dhënë formë projektit tuaj.",
    "Your name": "Emri juaj",
    "Email address": "Adresa e emailit",
    "Project type": "Lloji i projektit",
    "New residence": "Banesë e re",
    "Renovation": "Rinovim",
    "Interior architecture": "Arkitekturë e brendshme",
    "Something else": "Tjetër",
    "Project location": "Vendndodhja e projektit",
    "Your vision": "Vizioni juaj",
    "CREATE MY PROJECT BRIEF": "KRIJO PËRMBLEDHJEN E PROJEKTIT",
    "This concept site creates a brief you can download and share. No enquiry is sent.": "Kjo faqe krijon një përmbledhje që mund ta shkarkoni dhe ta ndani. Nuk dërgohet asnjë kërkesë.",
    "Your project brief is ready. Download it to share with your chosen studio.": "Përmbledhja e projektit është gati. Shkarkojeni për ta ndarë me studion e zgjedhur.",
    "DOWNLOAD YOUR BRIEF ↓": "SHKARKONI PËRMBLEDHJEN ↓",
    "Edit details": "Ndryshoni të dhënat",
    "Arkimaison — Interior Design": "Arkimaison — Dizajn i brendshëm",
    "INTERIOR DESIGN": "DIZAJN I BRENDSHËM",
    "The art of": "Arti i të ndierit",
    "feeling at home.": "në shtëpi.",
    "Interiors shaped around your life.": "Interierë të krijuar për jetën tuaj.",
    "Considered textures, natural light,": "Tekstura të zgjedhura, dritë natyrore",
    "and a quieter kind of beauty.": "dhe një bukuri e qetë.",
    "INTERIORS FOR THE WAY YOU LIVE": "INTERIERË PËR MËNYRËN TUAJ TË JETESËS",
    "EXPLORE OUR WORK": "ZBULONI PUNËN TONË",
    "A personal perspective.": "Një këndvështrim personal.",
    "A place of your own.": "Një vend vetëm për ju.",
    "From a single room to a complete home,": "Nga një dhomë te e gjithë shtëpia,",
    "explore interiors that bring together": "zbuloni interierë që ndërthurin",
    "comfort, character, and considered detail.": "rehatinë, karakterin dhe kujdesin për detajet.",
    "A selection of illustrative design concepts.": "Një përzgjedhje konceptesh ilustruese të dizajnit.",
    "The Quiet Living Room": "Dhoma e qetë e ndenjjes",
    "Soft textures & sculptural forms": "Tekstura të buta dhe forma skulpturore",
    "Living room": "Dhomë ndenjjeje",
    "Interior concept": "Koncept interieri",
    "Interior design": "Dizajn i brendshëm",
    "The Gathered Kitchen": "Kuzhina që na mbledh",
    "Natural stone & everyday rituals": "Gur natyror dhe rituale të përditshme",
    "Kitchen & dining": "Kuzhinë dhe ngrënie",
    "The Restful Suite": "Suita e qetë",
    "Layered light & a softer pace": "Ndriçim i ndërthurur dhe një ritëm më i qetë",
    "Bedroom": "Dhomë gjumi",
    "THE ARKIMAISON PERSPECTIVE": "KËNDVËSHTRIMI I ARKIMAISON",
    "Considered.": "Me kujdes.",
    "Down to the detail.": "Deri në detaj.",
    "A favourite texture. A beautifully balanced room. Light that changes with the day. We bring the elements of your interior together with purpose and a personal point of view.": "Një teksturë e dashur. Një dhomë në harmoni. Dritë që ndryshon gjatë ditës. Çdo element të interierit e zgjedhim me kujdes, sipas shijes suaj.",
    "Your home.": "Shtëpia juaj.",
    "Your way of living.": "Mënyra juaj e jetesës.",
    "Good interiors begin with listening.": "Një interier i mirë nis duke dëgjuar.",
    "How do you use your space? What makes you feel at home? We start with your everyday routines, your favourite things, and what you want your rooms to become.": "Si e përdorni hapësirën tuaj? Çfarë ju bën të ndiheni në shtëpi? Nisim me rutinën tuaj të përditshme, gjërat që doni dhe mënyrën si i imagjinoni dhomat tuaja.",
    "Layouts, materials, colours, and lighting come together in a clear interior concept. We explore furniture, finishes, and the small details that give your home its character.": "Organizimi i hapësirës, materialet, ngjyrat dhe ndriçimi bashkohen në një koncept të qartë. Eksplorojmë mobiliet, veshjet dhe hollësitë që i japin karakter shtëpisë suaj.",
    "We refine the joinery, lighting, finishes, and furniture into a cohesive direction. A considered interior brief helps you take the next steps toward bringing your space to life.": "Harmonizojmë punimet e drurit, ndriçimin, veshjet dhe mobiliet. Një përmbledhje e detajuar e projektit ju ndihmon të hidhni hapat e ardhshëm drejt realizimit të tij.",
    "Make yourself": "Ndihuni si",
    "at home.": "në shtëpi.",
    "Interiors with a sense of belonging.": "Interierë ku ndiheni në shtëpi.",
    "Concept portfolio · interior design": "Portofol konceptesh · dizajn i brendshëm",
    "Complete home interiors": "Interieri i gjithë shtëpisë",
    "Single room redesign": "Riprojektim i një dhome",
    "Furniture & styling": "Mobilim dhe dekorim",
    "Kitchen & bathroom": "Kuzhinë dhe banjë",
    "Meet the people behind arkimade.": "Njihuni me ekipin e Arkimade.",
    "Staff members": "Anëtarët e stafit",
    "Staff · Arkimade": "Stafi · Arkimade",
    "THE PEOPLE BEHIND THE WORK": "NJERËZIT PAS PROJEKTEVE",
    "Different minds.": "Mendime të ndryshme.",
    "Shared intention.": "Një qëllim i përbashkët.",
    "Thoughtful spaces begin with a conversation. Meet the people who bring curiosity, care, and a considered eye to every project.": "Hapësirat e menduara mirë nisin me një bisedë. Njihuni me njerëzit që sjellin kureshtje, kujdes dhe vëmendje në çdo projekt.",
    "Good work begins with people.": "Puna e mirë nis me njerëzit.",
    "Get to know the voices, ideas, and experience behind our studio. Team introductions are coming soon.": "Njihuni me zërat, idetë dhe përvojën e studios sonë. Së shpejti do t’ju prezantojmë ekipin.",
    "Back to Arkimade": "Kthehu tek Arkimade",
    "Meet the people behind arkimaison.": "Njihuni me ekipin e Arkimaison.",
    "Staff · Arkimaison": "Stafi · Arkimaison",
    "Individual perspectives.": "Këndvështrime individuale.",
    "A shared sense of home.": "Një ndjesi e përbashkët për shtëpinë.",
    "A feeling for materials. An eye for detail. Meet the people who turn everyday spaces into places that feel like you.": "Ndjeshmëri ndaj materialeve. Vëmendje ndaj detajeve. Njihuni me njerëzit që i kthejnë hapësirat e përditshme në vende që ju pasqyrojnë.",
    "Back to Arkimaison": "Kthehu tek Arkimaison",
    "New projects are coming soon.": "Së shpejti do të shtohen projekte të reja.",
    "Contact details": "Të dhënat e kontaktit",
    "A calm contemporary living room with layered natural textures": "Dhomë ndenjjeje moderne me tekstura natyrore",
    "A thoughtfully layered contemporary interior": "Interier modern me tekstura të ndërthurura",
    "A timber and glass home lit from within at dusk": "Shtëpi prej druri dhe xhami e ndriçuar nga brenda në muzg",
    "A mature tree in the courtyard beside timber-clad walls": "Pemë e madhe në oborr pranë mureve të veshura me dru",
    "A light-filled dining space with a concrete staircase": "Ambient ngrënieje plot dritë me shkallë betoni",
    "Timber-clad entrance framed by white walls and a low garden": "Hyrje e veshur me dru mes mureve të bardha dhe një kopshti të ulët",
    "A shaded terrace overlooking a blue pool": "Tarracë me hije përballë një pishine blu",
    "Stepped white villa with glass balconies and a curved pool": "Vilë e bardhë me ballkone xhami dhe pishinë të harkuar",
    "Sunlit garden sheltered by a mature tree and timber façades": "Kopsht me diell i mbrojtur nga një pemë e madhe dhe fasada druri",
    "Contemporary living room with a neutral palette": "Dhomë ndenjjeje moderne me ngjyra neutrale",
    "A considered kitchen and dining interior": "Kuzhinë dhe ambient ngrënieje i projektuar me kujdes",
    "A restful bedroom with soft textiles": "Dhomë gjumi e qetë me pëlhura të buta",
    "A thoughtfully styled contemporary interior": "Interier modern i dekoruar me kujdes",
    "An illustrative study in restraint. Warm timber, textured stone and generous glazing bring the landscape into the home. The low roof creates a protected threshold between intimate interiors and the open garden.": "Një studim mbi thjeshtësinë. Druri në tone të ngrohta, guri me teksturë dhe dritaret e mëdha sjellin peizazhin brenda shtëpisë. Çatia e ulët krijon një kalim të mbrojtur mes ambienteve private dhe kopshtit të hapur.",
    "An illustrative courtyard concept organised around a reflecting pool, exploring the meeting of architecture and horizon. Deep overhangs temper the light while open living spaces follow the rhythm of the water.": "Një oborr i konceptuar rreth një pasqyre uji, aty ku arkitektura takohet me horizontin. Strehët e thella zbusin dritën, ndërsa hapësirat e hapura ndjekin ritmin e ujit.",
    "An illustrative vertical home with room to breathe. Layered terraces and planted edges offer privacy while keeping the house connected to its surroundings.": "Një shtëpi e konceptuar në lartësi, me hapësirë për të marrë frymë. Tarracat në nivele dhe gjelbërimi ofrojnë privatësi duke ruajtur lidhjen me mjedisin përreth.",
    "An illustrative living space built around soft upholstery, sculptural furniture, and a gentle palette. Layered textures and natural light create a place for everyday comfort.": "Një hapësirë ndenjjeje me tapiceri të butë, mobilie me forma skulpturore dhe ngjyra të lehta. Teksturat e ndërthurura dhe drita natyrore krijojnë rehati në përditshmëri.",
    "An illustrative kitchen and dining concept centred on daily rituals. Natural surfaces, considered storage, and a welcoming gathering space balance practicality with a quiet elegance.": "Një kuzhinë dhe zonë ngrënieje e menduar për ritualet e përditshme. Sipërfaqet natyrore, vendet e ruajtjes dhe një hapësirë mikpritëse ndërthurin prakticitetin me elegancën e përmbajtur.",
    "An illustrative bedroom concept with soft textiles, restrained furniture, and layered lighting. A calm material palette creates a restful retreat at the end of the day.": "Një dhomë gjumi me tekstile të buta, mobilie të thjeshta dhe ndriçim në disa nivele. Materialet në tone të qeta krijojnë një vend çlodhjeje në fund të ditës."
  };
  const root = document.documentElement;
  const key = 'arki-language';
  const read = () => {
    try {return localStorage.getItem(key) === 'sq' ? 'sq' : 'en';}
    catch {return root.lang;}
  };
  const projectCopy = JSON.parse(document.querySelector('#project-translations')?.textContent || '{"en":{},"sq":{}}');
  const known = text => Object.hasOwn(sq,text) || Object.hasOwn(projectCopy.en,text) || Object.hasOwn(projectCopy.sq,text);
  const t = text => Object.hasOwn(projectCopy[root.lang],text) ? projectCopy[root.lang][text]
    : root.lang === 'sq' && Object.hasOwn(sq,text) ? sq[text] : text;
  const button = document.createElement('button');
  button.className = 'language-toggle';
  button.type = 'button';
  const header = document.querySelector('.header');
  if (header) header.insertBefore(button,header.querySelector('.menu-button'));
  else document.body.append(button);

  // Store only translated nodes so changing languages preserves form values and open sections.
  const entries = [];
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script,style')) continue;
    const source = node.data.trim();
    if (known(source)) {
      const original = node.data;
      entries.push(() => {node.data = original.replace(source,()=>t(source));});
    }
  }
  for (const selector of ['title','meta[name="description"]','[alt]','[aria-label]','[placeholder]']) {
    document.querySelectorAll(selector).forEach(element => {
      const attr = selector.startsWith('[') ? selector.slice(1,-1) : selector === 'title' ? 'textContent' : 'content';
      const source = attr.includes('-') ? element.getAttribute(attr) : element[attr];
      if (known(source)) entries.push(() => {
        if (attr.includes('-')) element.setAttribute(attr,t(source));
        else element[attr] = t(source);
      });
    });
  }
  function render(language) {
    root.lang = language;
    entries.forEach(update => update());
    const toEnglish = language === 'sq';
    button.lang = toEnglish ? 'en' : 'sq';
    button.title = toEnglish ? 'Switch to English' : 'Kalo në shqip';
    button.setAttribute('aria-label',button.title);
    button.innerHTML = toEnglish
      ? '<img src="assets/flags/gb.svg" alt=""> EN'
      : '<img src="assets/flags/al.svg" alt=""> SQ';
    const menu = document.querySelector('.menu-button');
    if (menu) menu.setAttribute('aria-label',t(menu.getAttribute('aria-expanded') === 'true' ? 'Close navigation' : 'Open navigation'));
    document.dispatchEvent(new Event('languagechange'));
  }
  button.addEventListener('click',() => {
    render(root.lang === 'sq' ? 'en' : 'sq');
    try {localStorage.setItem(key,root.lang);} catch {}
  });
  window.addEventListener('pageshow',() => {if (read() !== root.lang) render(read());});
  render(read());
  return {t};
})();
