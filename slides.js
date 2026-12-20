// Each entry holds the visible slide, speaking cues, and the keys for its sources.
const slides = [];
function slide(section, title, layout, body, cues, refs) {
  slides.push({section,title,layout,body,cues,refs:refs.split(' ')});
}
const pic = (key,alt,cl='') => `<img draggable="false" class="${cl}" src="assets/${key}.webp" data-credit="${key}" alt="${alt}">`;
const tag = t => `<div class="tag">${t}</div>`;
const pair = (head,text) => `<div class="pair"><h3>${head}</h3><p>${text}</p></div>`;
const correction = i => tag('Myth check 0'+i);
const red = t => `<em>${t}</em>`;

slide('Political economy','Who owns the factory?', 'cover', `
  <div class="poster"><div class="sun"></div>
  ${pic('marx','Portrait of Karl Marx','portrait')}
  ${pic('works','Industrial mills and chimneys','works')}</div>
  <div class="copy">
    <h1>Who owns<br>the factory<em>?</em></h1>
    <p>Marxism, socialism, communism<br>and the modern market economy</p>
  </div>`,[
  'Imagine you work in a textile mill. On Monday you get a shorter shift. On Tuesday you get free healthcare. On Wednesday you and your coworkers take ownership of the mill. Which day changed who was in charge?',
  'Keep that factory in mind. It will help us separate what Marx thought was wrong with capitalism from what different movements wanted to do about it.'
], 'marx social');

slide('The industrial roots','The 12-hour limit','limit',`
  <div class="photo">${pic('looms','Weavers and power looms in an 1835 engraving')}</div>
  <div class="copy">${tag('Britain, 1833')}
  <h2><em>12</em> hours</h2>
  <p>That was the legal daily limit for factory workers aged <b>13 to 18</b> in textile mills covered by the new Factory Act.</p>
  <p>Parliament sent just four inspectors to enforce the rules across some 4,000 mills.</p></div>`,[
  'Twelve hours sounds like a punishing day. In 1833 it counted as a reform. The law also restricted younger children’s hours and required some schooling. Many mills evaded the rules.',
  'By the 1840s, mechanized production could turn out astonishing amounts of cloth. Who could decide whether a faster loom meant more fabric or a shorter working day?'
], 'act hours');

slide('The industrial roots','Who sets the working day?', 'classes',`
  <h2>Who sets the working day?</h2>
  <div class="cols">
  ${pair('The bourgeoisie','Owners control the <b>means of production</b>. In a textile mill, that means the building, the looms and the raw cotton.')}
  ${pair('The proletariat','Workers earn a wage by selling their <b>ability to work</b>. They can operate every loom in the mill and still have no say over its future.')}
  </div>
  ${pic('crowd','Factory workers leaving an industrial site around 1900','crowd')}`,[
  'Marx singled out two positions in a relationship. Owning a coat or a few tools doesn’t make a weaver a capitalist. What matters here is who controls the resources other people need to earn a living.',
  'There were also farmers, shopkeepers and many others. These two classes help explain one conflict at the heart of industrial capitalism. People were already testing ways to change it.'
], 'manifesto property social');

slide('The industrial roots','Socialism predates Marx','owen redfield',`
  <div class="copy">${correction(1)}
  <h2>Socialism<br>predates Marx</h2>
  <p>Robert Owen bought New Harmony, Indiana, in January 1825 to build a cooperative community. Karl Marx was six years old.</p>
  </div><div class="plate">${pic('owen','An early vision of a cooperative settlement at New Harmony')}<span>A design for New Harmony</span></div>`,[
  'Robert Owen wanted to demonstrate that a community could organize production cooperatively. In France, Charles Fourier imagined communities that would make work attractive. Henri de Saint-Simon wanted industry to serve society as a whole.',
  'Marx and Engels admired their criticism of poverty. They doubted that even a successful model village would persuade owners to give up power. Engels called the alternative scientific socialism. He thought history could explain who had both the motive and the power to change production.'
], 'harmony owen marx');

slide('Marx’s diagnosis','The source code of a debate','book',`
  <div class="bookart">${pic('capital','The 1867 title page of Das Kapital')}</div>
  <div class="copy">${tag('Karl Marx, Capital, 1867')}
  <h2>The source code<br>of a debate</h2>
  <p>Marxism offers a theory of how capitalism works and why workers might overturn it.</p>
  <p>Marx left many details of the next economy open. His readers could share a diagnosis and still disagree about what to build.</p></div>`,[
  'Think of source code that different groups can read and modify. The analogy describes debates among people influenced by Marx. Socialism has older and independent traditions, and Marx himself was a communist.',
  'Capital spends hundreds of pages on matters like wages and the working day. It gives future mill workers far less direction about how to set production targets. Let’s see what the diagnosis does explain.'
], 'marx value gotha');

slide('Marx’s diagnosis','Power in the mill','engine',`
  <div class="copy"><h2>Power in<br>the mill</h2>
  ${pair('Historical materialism','Moving weaving from homes to costly mills put owners in a stronger position. Marx argued that the way people produce goods shapes laws and politics.')}
  ${pair('Class struggle','Owners could run the looms longer to earn more. Workers could organize to demand shorter hours. That conflict helped change the law.')}</div>
  <div class="machine">${pic('engine','Technical engraving of a Boulton and Watt steam engine')}</div>`,[
  'For Marx, property and production form the economic base. The legal and political institutions that grow around it are part of the superstructure. The 1833 law shows how politics can then reshape work.',
  'The groups change across eras. A lord and a serf had different obligations from a mill owner and a wage earner. Marx saw conflicts over who controls production and its benefits as a force for historical change.',
  'To see why one extra hour mattered to the owner, put a value on a day’s work.'
], 'base manifesto hours act');

slide('Marx’s diagnosis','Where does surplus value come from?', 'value',`
  <h2>Where does surplus value come from?</h2>
  <p>Imagine a 12-hour shift in Marx’s model. Each hour adds the same amount of value.</p>
  <div class="ruler"><span>Start</span><span>6 hours</span><span>12 hours</span></div>
  <div class="shift"><div>Necessary labour</div><div>Surplus labour</div></div>
  <div class="cols"><p>In six hours, the worker creates value equal to the day’s wage.</p><p>The next six hours create <b>surplus value</b> that the owner keeps.</p></div>
  <p class="bottom"><b>Alienation</b> describes the worker’s loss of control over how they work and what they make.</p>`,[
  'The worker receives the agreed wage for the whole shift. The contract buys the use of their labour power for a day. In this example, six hours of work reproduce its value. That leaves six more hours for the owner.',
  'The split is illustrative. Marx treats raw materials and wear on machines as existing value that passes into the cloth. Surplus value is the source of profit, interest and rent in his theory, so it differs from a firm’s net profit.',
  'Now picture hundreds of owners, each trying to produce more cloth at lower cost.'
], 'value hours alienation');

slide('Marx’s diagnosis','When every mill produces more','crisis dark',`
  <div class="photo">${pic('steel','A suspended ladle inside the Otis Steel Mill')}</div>
  <div class="copy"><h2>When every mill<br>produces more</h2>
  <p>One owner can gain an edge with a faster loom. If every mill does it, they may produce more cloth than buyers can afford.</p>
  <p>Marx expected repeated crises to concentrate ownership and push workers to unite against capitalism.</p>
  </div>`,[
  'This is what overproduction means here. People may still need clothes, yet the mills can’t sell enough at a profit. The weakest firms close or sell out, and survivors acquire their equipment.',
  'Marx thought capitalism would bring workers together and create the conditions for its own overthrow. That was a prediction. As wages and voting rights expanded in parts of Europe, some socialists questioned it.'
], 'manifesto capital ed');

slide('The three forks','Where Marx’s readers disagreed','forks',`
  <h2>Where Marx’s readers disagreed</h2>
  <div class="tree">
   <strong>Marx’s<br> critique</strong>
   <div class="branches">
   <a href="#10"><span>01</span>How can workers win power?</a>
   <a href="#11"><span>02</span>What comes after capitalism?</a>
   <a href="#13"><span>03</span>Should private ownership survive?</a>
   </div>
  </div>`,[
  'These are three separate disputes. Two people might agree on elections and disagree about who should own the factory after the election.',
  'Start with the argument over method. If workers can use their votes to reduce the working day, can they keep voting until they control the mill?'
], 'rosa ed lenin social');

slide('Fork 01 / Method','Revolution or reform?', 'method',`
  <h2>Revolution or reform?</h2>
  <div class="cols">
  <div>${pic('lenin','Vladimir Lenin')}<div>${tag('Vladimir Lenin')}<h3>Revolution</h3></div>
  <p>Lenin argued that existing state institutions protected owners. Workers would need to overthrow that state and build their own.</p></div>
  <div>${pic('bernstein','Eduard Bernstein')}<div>${tag('Eduard Bernstein')}<h3>Reform</h3></div>
  <p>Bernstein saw workers gaining power through unions and the vote. He argued they could transform capitalism through democratic reforms.</p></div>
  </div>`,[
  'Lenin believed the ruling class would resist losing power by force. Marx called transitional working-class rule the dictatorship of the proletariat. Lenin’s party later claimed to exercise that power on workers’ behalf.',
  'Rosa Luxemburg also thought a revolutionary break was necessary. She valued everyday reforms while arguing that winning them could never replace the struggle for power. Revolutionaries disagreed sharply about party rule.',
  'Bernstein pointed to trade unions, cooperatives and parliamentary gains. He questioned both the prediction of an imminent collapse and the need to wait for one. But what would victory actually look like?'
], 'lenin transition rosa ed');

slide('Fork 02 / Stages','Socialism and communism','stages dark',`
  <h2>Socialism and communism</h2>
  <p>Marx described two phases of communism in 1875. Lenin popularized these labels in 1917.</p>
  <div class="cols">
  <div>${tag('Lower phase')}<h3>Socialism</h3><p>Society owns the means of production. People draw goods according to their work, after setting aside a share for common needs.</p><b>Distribution by contribution</b></div>
  <div>${tag('Higher phase')}<h3>Communism</h3><p>People can meet their needs without money. As classes disappear, the state loses its role as an instrument of class rule.</p><b>Distribution by need</b></div>
  </div>`,[
  'Both phases already involve common ownership. Personal belongings are a separate issue. The relevant difference is between the shirt you wear and the mill that produces shirts for profit.',
  'Marx described labour certificates in the lower phase. Later socialist states used wages and money. In the higher ideal, people can draw what they need without money or certificates. Marx wrote, “From each according to his ability, to each according to his needs!”',
  'Lenin still saw a role for public enforcement in the lower phase. The claim that the state would wither away concerns coercive class rule. People would still need to coordinate production. Many socialists use the word socialism more broadly.'
], 'gotha transition lenin engels property');

slide('Fork 02 / Stages','A Communist Party can run a state','party redfield',`
  <div class="copy">${correction(2)}<h2>Communist Party,<br>socialist state</h2>
  <p>The Soviet Union had a Communist Party, a state and a wage system. Its leaders described their society as <b>socialist</b>.</p>
  <p>No country has reached the classless, stateless society Marx envisioned.</p></div>
  <div class="photo">${pic('speech','Lenin addressing a crowd in Moscow in 1920')}</div>`,[
  'There are two legitimate uses of the same word. A historian can call the USSR a communist state to identify the party in power. A political theorist can ask whether it achieved higher communism. Those questions have different answers.',
  'The full name was the Union of Soviet Socialist Republics. Its 1977 constitution treated communism as a future goal. The same distinction between party and destination helps make sense of Mao’s China and Cuba.',
  'Other socialist movements began reconsidering the destination itself.'
], 'ussr lenin gotha prc');

slide('Fork 03 / Ownership','Should the workers own the mill?', 'ownership',`
  <h2>Should the workers own the mill?</h2>
  <div class="cols">
  ${pair('Democratic socialism','Use democracy to put productive assets under social control. Workers might own the mill together and still sell cloth on a market.')}
  ${pair('Social democracy','Keep private firms and markets. Give workers bargaining power and use taxes to fund services available to everyone.')}
  </div>
  <div class="panorama">${pic('spinning','Rows of machines and workers in the Magnolia Cotton Mills')}</div>`,[
  'Here is a useful modern distinction, though actual parties overlap and sometimes use both names. Both can campaign for shorter hours and universal healthcare.',
  'Ask what happens after those reforms succeed. A democratic socialist might go on to transfer ownership to the workforce. A social democrat might be satisfied with a privately owned mill where the union negotiates pay and the community shares the gains.',
  'A cooperative can compete with other mills. That is why markets and private ownership need separate questions.'
], 'social democracy ed spd');

slide('Fork 03 / Ownership','The SPD’s turn at Bad Godesberg', 'godesberg',`
  <div class="year">1959</div>
  <div class="copy">${tag('Bad Godesberg, West Germany')}
  <blockquote lang="de">“Wettbewerb soweit wie möglich – Planung soweit wie nötig!”</blockquote>
  <p class="translation">“As much competition as possible, as much planning as necessary.”</p>
  <p>Germany’s Social Democratic Party (SPD) endorsed competitive markets while keeping public ownership as a way to curb concentrated power.</p></div>`,[
  'At Bad Godesberg the SPD widened its appeal beyond the industrial working class. Its programme still invoked democratic socialism and drew on several ethical traditions. It gave up the idea that a single economic doctrine had all the answers.',
  'The German line appears on page 14. Notice how much turns on the word competition. The programme asked whether a handful of owners could dictate terms to everyone else.'
], 'spd');

slide('Fork 03 / Ownership','Is Sweden socialist?', 'sweden redfield',`
  <div class="copy">${correction(3)}
  <h2>Is Sweden<br>socialist?</h2>
  <p>Sweden combines private firms like Spotify with collective bargaining and tax-funded healthcare.</p>
  <p>A welfare state tells us <b>how people share risks</b>. Ownership tells us <b>who controls production</b>.</p></div>
  <div class="photo">${pic('sweden','Vasabron and the Stockholm waterfront')}</div>`,[
  'Under the ownership definition, Sweden is a mixed market economy with a large welfare state. Denmark and Norway also combine public services with private firms. The Nordic countries differ, especially in the extent of state ownership.',
  'Return to the mill. If employees can see a doctor without worrying about the bill, they have more security. The shareholders can still own the mill. Germany arrived at a related combination by a different intellectual route.'
], 'nordic welfare social spotify');

slide('Modern market economies','Erhard’s social market economy', 'erhard',`
  <div class="photo">${pic('erhard','Portrait of Ludwig Erhard in 1964')}</div>
  <div class="copy">${tag('Ludwig Erhard, West Germany')}
  <h2 lang="de">Soziale<br>Marktwirtschaft</h2>
  <p>Erhard saw competition as a way to spread prosperity. Firms that compete for customers have a reason to cut prices.</p>
  <p>That requires a strong referee. The state must prevent cartels, protect property and keep money stable.</p></div>`,[
  'Ordoliberals such as Walter Eucken worried about two ways to lose economic freedom. A cartel could dictate prices, and a government could direct production. Their experience of industrial concentration and Nazi controls shaped the rules they wanted after the war.',
  'Alfred Müller-Armack coined the term social market economy. Ludwig Erhard championed it in postwar West Germany under the banner Wohlstand für alle, prosperity for all.',
  'Ordnungspolitik means shaping the rules within which firms act. Subsidiarity favours help close to the person where possible. Market conformity means designing support that preserves price signals. Both leave room for a social safety net.'
], 'kas erhard');

slide('Modern market economies','What if bread costs too much?', 'bread',`
  <h2>What if bread costs too much?</h2>
  <p>Imagine a town where a few bakeries dominate sales and families struggle to afford a loaf.</p>
  <div class="cols">
  <div>${tag('Erhard’s social market economy')}<h3>Can bakeries compete?</h3><p>Investigate price fixing. Make it easier for a new bakery to enter. Help households that still need support.</p></div>
  <div>${tag('Social democracy')}<h3>Can families afford it?</h3><p>Even a competitive price may be out of reach. Strengthen wage bargaining and use taxes and benefits to raise household incomes.</p></div></div>
  <p class="bottom">Modern Germany uses both approaches. The difference lies in which problem each tradition tackles first.</p>`,[
  'Erhard starts from economic liberalism and asks what rules and protections make competition socially useful. Social democrats come from the labour movement and ask how far democracy should reshape the distribution of income and power.',
  'These are emphases. Social democrats also oppose cartels. Christian democrats helped build social insurance. German workers can have a voice on supervisory boards without owning the company.',
  'Economists distinguish rules for the market from direct action on the economic process, or Prozesspolitik. Active fiscal policy is one example. No party has a monopoly on either tool.'
], 'spd kas erhard nordic');

const matrix = [
 ['Question','Marxism','Socialism','Communism','Social democracy','Social market economy'],
 ['Core idea','A critique of capitalism','Social control of production','Marx’s higher phase','Markets with broad social rights','Erhard’s competitive order'],
 ['Who owns capital?','Examines private ownership','Workers, communities or the public','Everyone in common','Mostly private owners','Mostly private owners'],
 ['Allocation','Explains markets and crises','Planning or markets','By need, without money','Markets and public services','Competitive prices'],
 ['What does the state do?','Often protects the ruling class','Varies from oversight to planning','The state withers away','Regulates and redistributes','Prevents cartels and provides a safety net'],
 ['Guiding principle','Class conflict drives change','Collective control over investment','Each contributes by ability and receives by need','Share gains and risks','Prosperity through competition']
];
slide('Comparison','Five ideas side by side','matrix',`
  <h2>Five ideas side by side</h2>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Comparison of five ideas">
  <table>${matrix.map((row,i)=>'<tr>'+row.map((cell,j)=>!i||!j?`<th scope="${i?'row':'col'}">${cell}</th>`:`<td>${cell}</td>`).join('')+'</tr>').join('')}</table></div>
  <a class="skip" href="#21">Skip the two case studies <span>→</span></a>`,[
  'Read across the ownership row first. The first column asks what ownership explains. The next two describe social ownership at different levels of generality. Both columns on the right accept a large private sector.',
  'Now read the allocation row. Markets can exist under several ownership arrangements. Socialism here has its wider meaning, so distribution by contribution applies to Lenin’s lower phase specifically.',
  'If time is short, jump to the conclusion. Otherwise, test the comparison against two cases where political power complicates the picture.'
], 'marx social gotha lenin spd kas');

slide('Case study 01 / USSR','Why the Soviet state grew stronger','soviet dark',`
  <div class="photo">${pic('dam','A train beside the Dnieper hydroelectric project under construction in 1931')}</div>
  <div class="copy">${tag('Russia, 1917 to the Stalin era')}
  <h2>The state grew<br>stronger</h2>
  <p>Most Russians were peasants in 1917. Lenin’s revolutionary party claimed the authority to act for the working class.</p>
  <p>Under Stalin, central planning and forced collectivization gave party officials more control over jobs, food and investment.</p></div>`,[
  'Marx often drew on industrial Britain. Russia had important industrial centres but a largely rural population. Marx and Engels had also considered a Russian route through village communes, conditional on revolution elsewhere. History was less rigid than a simple timetable suggests.',
  'Lenin had argued for a disciplined vanguard of professional revolutionaries years before 1917. The Bolsheviks seized power amid war and the collapse of the old order. Under Stalin, forced industrialization, collectivization and repression deepened central control.',
  'The party controlled appointments to key posts through the nomenklatura system. Officials who owed their positions to that machinery had powerful reasons to preserve it. Who could make a state like that give up its power?'
], 'russia preface vanguard loc ussr');

slide('Case study 02 / China','Markets under one-party rule', 'china',`
  <div class="copy"><h2>Markets under<br>one-party rule</h2>
  ${pair('Under Mao','The revolution drew strength from rural peasants. Once in power, the Communist Party collectivized farming.')}
  ${pair('From 1978','Reforms under Deng Xiaoping opened space for private firms and foreign investment. The party kept political control and the state retained key industries.')}</div>
  <div class="photo">${pic('china','The Pudong skyline across the river in Shanghai')}</div>`,[
  'Mao made peasant mobilization central to a movement that had often imagined urban workers in the lead. The Great Leap Forward pushed collectivization to disastrous extremes. The later Cultural Revolution was a separate struggle over politics and authority.',
  'Reform began in the countryside. Households gained greater control of production, and later reforms expanded foreign trade and stock markets. China’s constitution calls the system a socialist market economy and explicitly recognizes private enterprise.',
  'Analysts disagree about labels such as state capitalism. We can still answer two separate questions. What can a private business decide? Who can challenge the ruling party for power?'
], 'mao great china prc');

slide('Conclusion','Who owns the factory?', 'close',`
  <div class="copy"><h2>Who owns<br>the factory<em>?</em></h2>
  <p><b>Marxism</b> explains why ownership shapes power. <b>Socialism</b> puts production under social control. In Marx’s higher <b>communism</b>, class rule disappears.</p>
  <p>If the mill stays private, the debate shifts. <b>Erhard</b> starts with fair competition. <b>Social democrats</b> start with how workers share in the gains.</p></div>
  <div class="photo">${pic('mechanic','A mechanic working on a steam pump in Lewis Hine’s 1920 photograph')}</div>`,[
  'Back to our three days at the mill. A shorter shift changed working conditions. Healthcare changed how people shared risk. On Wednesday the workers became owners. Only Wednesday changed who controlled the mill, and one cooperative alone does not transform an entire economy.',
  'The next time someone calls a policy socialist, ask which decision has changed hands. Who owns the factory? Who decides what to produce? Who gets the benefits? Those answers tell you more than the label.'
], 'marx social gotha kas spd');
