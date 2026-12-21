const sources = {
  "social": [
    "Stanford Encyclopedia of Philosophy, Socialism, §§1, 4",
    "https://plato.stanford.edu/entries/socialism/"
  ],
  "marx": [
    "Stanford Encyclopedia of Philosophy, Karl Marx, §§2–6",
    "https://plato.stanford.edu/entries/marx/"
  ],
  "gotha": [
    "Karl Marx, Critique of the Gotha Programme (1875), part I",
    "https://www.marxists.org/archive/marx/works/1875/gotha/ch01.htm"
  ],
  "transition": [
    "Marx, Critique of the Gotha Programme, part IV",
    "https://www.marxists.org/archive/marx/works/1875/gotha/ch04.htm"
  ],
  "manifesto": [
    "Karl Marx and Friedrich Engels, Manifesto of the Communist Party (1848), chapter I",
    "https://www.marxists.org/archive/marx/works/1848/communist-manifesto/ch01.htm"
  ],
  "owen": [
    "Friedrich Engels, Socialism, Utopian and Scientific (1880), chapter I",
    "https://www.marxists.org/archive/marx/works/1880/soc-utop/ch01.htm"
  ],
  "value": [
    "Marx, Capital, vol. I (1867), chapter 9",
    "https://www.marxists.org/archive/marx/works/1867-c1/ch09.htm"
  ],
  "alienation": [
    "Marx, Estranged Labour (1844)",
    "https://www.marxists.org/archive/marx/works/1844/manuscripts/labour.htm"
  ],
  "base": [
    "Marx, A Contribution to the Critique of Political Economy (1859), preface",
    "https://www.marxists.org/archive/marx/works/1859/critique-pol-economy/preface.htm"
  ],
  "rosa": [
    "Rosa Luxemburg, Reform or Revolution (1900), introduction",
    "https://www.marxists.org/archive/luxemburg/1900/reform-revolution/intro.htm"
  ],
  "act": [
    "UK Parliament, The 1833 Factory Act",
    "https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/"
  ],
  "ussr": [
    "Constitution of the USSR (1977), Novosti Press Agency edition, cover, preamble p. 11 and articles 6, 10–11, 14",
    "https://www.marxists.org/history/ussr/government/constitution/1977/constitution-ussr-1977.pdf"
  ],
  "property": [
    "Marx and Engels, Manifesto, chapter II",
    "https://www.marxists.org/archive/marx/works/1848/communist-manifesto/ch02.htm"
  ],
  "vanguard": [
    "Vladimir Lenin, What Is to Be Done? (1902), chapter IV",
    "https://www.marxists.org/archive/lenin/works/1901/witbd/iv.htm"
  ],
  "loc": [
    "Library of Congress, Revelations from the Russian Archives, Internal Workings of the Soviet Union",
    "https://www.loc.gov/exhibits/archives/intn.html"
  ],
  "engels": [
    "Engels, Socialism, Utopian and Scientific, chapter III",
    "https://www.marxists.org/archive/marx/works/1880/soc-utop/ch03.htm"
  ],
  "preface": [
    "Marx and Engels, Manifesto, preface to the 1882 Russian edition",
    "https://www.marxists.org/archive/marx/works/1848/communist-manifesto/preface.htm"
  ],
  "hours": [
    "Marx, Capital, vol. I, chapter 10",
    "https://www.marxists.org/archive/marx/works/1867-c1/ch10.htm"
  ],
  "machinery": [
    "Marx, Capital, vol. I, chapter 15, Machinery and Modern Industry, §§3, 7",
    "https://www.marxists.org/archive/marx/works/1867-c1/ch15.htm"
  ],
  "capital": [
    "Marx, Capital, vol. I, chapter 32",
    "https://www.marxists.org/archive/marx/works/1867-c1/ch32.htm"
  ],
  "spd": [
    "SPD, Grundsatzprogramm (Bad Godesberg, 1959), pp. 13–18. Friedrich-Ebert-Stiftung",
    "https://library.fes.de/pdf-files/bibliothek/retro-scans/fa-57721.pdf"
  ],
  "ed": [
    "Eduard Bernstein, Evolutionary Socialism (1899), part III",
    "https://www.marxists.org/reference/archive/bernstein/works/1899/evsoc/index.htm"
  ],
  "lenin": [
    "Lenin, The State and Revolution (1917), chapter V, §§2–4",
    "https://www.marxists.org/archive/lenin/works/1917/staterev/ch05.htm"
  ],
  "kas": [
    "Matthias Schäfer, Principles and Core Values of the Social Market Economy (2010), Konrad-Adenauer-Stiftung",
    "https://www.kas.de/c/document_library/get_file?uuid=1edaf68e-7fd8-fd44-2ea0-0a6946b3ce48&groupId=252038"
  ],
  "erhard": [
    "Christian L. Glossner, The Making of the German Post-War Economy, Konrad-Adenauer-Stiftung",
    "https://www.kas.de/documents/252038/253252/glossner.pdf/e6010d07-84d0-1842-4b27-f30b7890e74c"
  ],
  "nordic": [
    "Nordic Welfare Centre, The Nordic welfare model, strong public foundations for a productive private sector",
    "https://nordicwelfare.org/news/the-nordic-welfare-model-strong-public-foundations-for-a-productive-private-sector/"
  ],
  "welfare": [
    "Nordic Health and Welfare Statistics, About the Nordic welfare model",
    "https://nomesco-nososco.org/welfare/about-nordic-welfare-model-0"
  ],
  "china": [
    "World Bank, Lessons from China’s Economic Reform",
    "https://documents1.worldbank.org/curated/en/169101468914762305/pdf/Lessons-from-Chinas-economic-reform.pdf"
  ],
  "prc": [
    "Constitution of the People’s Republic of China, articles 1, 6–7, 11, 15 and 18",
    "https://english.www.gov.cn/archive/lawsregulations/201911/20/content_WS5ed8856ec6d0b3f0e9499913.html"
  ],
  "mao": [
    "Columbia University, Asia for Educators, Mao Zedong, Biographical and Political Profile",
    "https://afe.easia.columbia.edu/special/china_1900_mao_early.htm"
  ],
  "great": [
    "Columbia University, Asia for Educators, China since 1950, primary sources",
    "https://afe.easia.columbia.edu/tps/1950_cn.htm"
  ],
  "russia": [
    "Marquette University, The Russian Revolution of 1917",
    "https://academic.mu.edu/meissnerd/russian-rev.htm"
  ],
  "harmony": [
    "University of Evansville, Robert Owen and the founding of New Harmony",
    "https://faculty.evansville.edu/ck6/bstud/robtowen.html"
  ],
  "spotify": [
    "Swedish Institute, 10 Swedish brands and innovations, §5",
    "https://sweden.se/work-business/business-in-sweden/10-swedish-brands-and-innovations"
  ],
  "democracy": [
    "Encyclopaedia Britannica, Social democracy",
    "https://www.britannica.com/topic/social-democracy"
  ]
};
