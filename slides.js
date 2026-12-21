'use strict';

// Each item is a complete stop in the talk. Identical elements in consecutive
// stops stay mounted. CSS moves the shared artwork and updates the diagrams.
const slides = [];
function slide(section, title, scene, state, parts, cues, refs) {
  slides.push({ section, title, scene, state, parts, cues, refs: refs.split(' ') });
}
const picture = (key, alt='') =>
  `<img draggable="false" src="assets/${key}.webp" data-credit="${key}" alt="${alt}">`;
const studio = (key,alt) => `<img draggable="false" src="assets/${key}.webp" alt="${alt}">`;
const factory = {model:studio('mill','A scale model of the textile mill')};
const spools = {yarn:studio('spools','Three wooden spools of cotton thread')};
const bullets = (...points) =>
  '<ul class="points">'+points.map(point=>`<li><span>${point}</span></li>`).join('')+'</ul>';
const answer = (...points) => ({explanation:bullets(...points)});
const label = (name,text) => `<span>${icon(name)}${text}</span>`;

// The face reaches the inner bezel. One path-length unit equals one hour.
const clockMarks=Array.from({length:60},(_,i)=>{
  const hour=i%5===0, t=i*Math.PI/30;
  const tick=`<path transform="rotate(${i*6} 500 500)" d="M500 147v${hour?24:11}" stroke-width="${hour?6:2.5}"/>`;
  if(!hour)return tick;
  return tick+`<text x="${500+288*Math.sin(t)}" y="${500-288*Math.cos(t)}">${i/5||12}</text>`;
}).join('');
const clockHand=side=>`<g class="hand ${side}">
  <path d="M486 500 491 269 500 242 509 269 514 500Z" fill="#faf7ec" stroke="#27251f" stroke-width="2"/>
  <path d="M500 245 508 269 513 500H500Z" fill="#c6c5bd"/>
</g>`;
const shift = {
  hours:studio('clock','A twelve-hour shift, divided into hours worked')+
    `<svg class="dial" viewBox="0 0 1000 1000" aria-hidden="true">
      <circle cx="500" cy="500" r="368" fill="#73716b"/>
      <g transform="rotate(-90 500 500)" fill="none" stroke-width="368">
        <circle class="earned" cx="500" cy="500" r="184" pathLength="12"/>
        <circle class="surplus" cx="500" cy="500" r="184" pathLength="12"/>
      </g>
      <g class="marks">${clockMarks}</g>
      ${clockHand('start')}${clockHand('finish')}
      <g class="pin">
        <circle cx="500" cy="500" r="28" fill="#22211f" stroke="#dedbd1" stroke-width="5"/>
        <circle cx="500" cy="500" r="14" fill="#f35a2b"/>
        <path d="M491 496a10 10 0 0 1 13-5" stroke="#ffb28d" stroke-width="3" fill="none"/>
      </g>
    </svg><div class="readout"><strong>12</strong><strong>10</strong><span>hours</span></div>`
};
const wages = {
  ...shift, firstHalf:'Day’s wage<b>6 h</b>'
};
const work = 'Work and wages';

slide('Political economy','Who owns the factory?', 'cover','opening',{
  ...factory,
  opening: '<h1>Who owns<br>the factory<span>?</span></h1><p>Marxism, socialism, communism<br>and the modern market economy</p>'
},[
  'Imagine you work in a textile mill. Your union wins a shorter shift. Later, the government gives everyone healthcare. Eventually, you and your coworkers buy the mill together. Which of those changes made you an owner?',
  'Each of those changes could improve your life. They give you very different kinds of power. Let’s start with the one you would notice at the end of a long shift.'
], 'marx social');

slide(work,'The 12-hour day','mill','day',{
  ...shift, firstHalf:'Full shift<b>12 h</b>',
  ...answer(
    '<b>Britain, 1833.</b> A 12-hour limit for teenagers in many textile mills',
    'Many had worked longer shifts',
    'Imagine weavers asking for <b>10 hours at the same pay</b>')
},[
  'Twelve hours was an upper limit for 13- to 18-year-olds in the mills the law covered. Younger children had shorter limits. Four inspectors covered some 4,000 mills. Many employers evaded the law.',
  'Picture the mill at the end of the tenth hour. The weaver wants to go home. The owner has orders to fill. Who gets to decide when the looms stop?'
], 'act hours');

const analysisSection='Work and wages';
slide(analysisSection,'The last two hours','mill','conflict',{
  ...shift, firstHalf:'Undisputed<b>10 h</b>', secondHalf:'In dispute<b>2 h</b>',
  ...answer(
    '<b>Owners</b> want two more hours of output from their looms',
    '<b>Weavers</b> depend on wages and want those hours at home',
    'For Karl Marx, this was <b>class struggle</b>')
},[
  'Marx called the owners of productive capital the bourgeoisie and the wage workers the proletariat. The looms, cotton and building are the means of production. Owning a shirt is different from owning the mill that makes it.',
  'When weaving moved from homes to expensive mills, control over work shifted. Marx argued that the way people produce goods shapes laws and politics. This is historical materialism.',
  'The dispute over hours is an example of class struggle. And when workers have little say over the work itself or what becomes of their cloth, Marx calls that alienation. Why does the owner care so much about those final hours?'
], 'manifesto property base alienation hours');

slide(analysisSection,'Surplus value','mill','twelve',{
  ...wages, secondHalf:'Surplus value<b>6 h</b>',
  ...answer(
    'Suppose <b>six hours</b> of weaving cover the day’s wage',
    'The weaver adds value for another six hours',
    'The owner keeps the extra value. Marx called it <b>surplus value</b>')
},[
  'This is a simplified example from Marx’s theory. Each hour adds the same amount of new value. The day’s wage buys the worker’s time for the whole shift, and the employer pays the agreed amount.',
  'We have already accounted for cotton and wear on the machinery. In Marx’s account, surplus value is the source of profit, rent and interest. It differs from the profit on a company’s accounts.',
  'Keep the wage and the hourly output the same. What happens if the workers win their demand for a ten-hour day?'
], 'value hours marx');

slide(analysisSection,'The 10-hour day','mill','ten',{
  ...wages, secondHalf:'Surplus value<b>4 h</b>',
  ...answer(
    'Weavers win <b>two hours off</b> at the same pay',
    'Surplus falls from six hours to <b>four</b>',
    'The owner can buy a faster loom to make up the difference')
},[
  'The dark half of the dial still covers the first six hours. The red sector shrinks from six hours to four. The two hours in grey now belong to the weavers.',
  'The workers have gained time. The owner still decides what to do with the mill and could buy a machine that produces more cloth per hour.'
], 'hours value');

slide(analysisSection,'When mills make too much','supply','many',{
  ...spools,
  ...answer(
    'A faster loom cuts one mill’s costs',
    'When every mill upgrades, supply can exceed demand. Marx called this <b>overproduction</b>',
    'Bigger firms can buy up failing mills',
    'Marx expected workers to organize as ownership concentrated')
},[
  'A shortage of paying customers can coexist with plenty of people who still need clothes. Marx called this overproduction. A mill might cut jobs even though its workers are more productive than ever.',
  'This is much of what Marxism tries to explain. Who controls production? How do their decisions affect workers? Why can a growing economy be unstable?',
  'Marx expected workers eventually to overturn capitalism. Even before he wrote about it, some people had tried to organize work differently.'
], 'manifesto capital marx');

const change = 'Social ownership';
const ledger = (owner,sale,decision) => ({
  labels: label('factory','Mill ownership')+label('store','Cloth sales'),
  question:label('handshake','Pay set by'),
  owner, sale, decision
});
const cooperative = {...factory,...ledger('The workers','On the market','Cooperative members')};
const privateMill = ledger('Private shareholders','On the market','Managers and unions');

slide(change,'Who should own the mill?','ownership','cooperative',{
  ...cooperative,
  ...answer(
    'Marx argued for <b>common ownership</b>',
    'Under socialism, workers or the public control production',
    'In a cooperative, weavers could vote to use faster looms for shorter shifts')
},[
  'Marxism explains how control over production gives owners power. Social ownership was Marx’s answer to that problem. Here is one possible form, a worker cooperative. The mill can still compete with other mills for customers. A market answers how cloth gets sold. Ownership answers who has the final say over the enterprise.',
  'One cooperative inside a capitalist economy does not make the entire economy socialist. The larger question is how widely that kind of control extends.'
], 'social property');

slide(change,'Socialism before Marx','ownership','owen',{
  ...ledger('The workers','On the market','Cooperative members'), date:'1825', exhibit:picture('owen','Robert Owen’s proposed cooperative community'),
  ...answer(
    'Robert Owen bought New Harmony, Indiana, to build a cooperative community',
    'Karl Marx was six years old',
    'Owen hoped others would follow. Marx doubted owners would give up power voluntarily')
},[
  'The illustration shows a plan for a cooperative community. The three facts below it still describe our example mill. Owen was trying to change life across a whole community. Charles Fourier and Henri de Saint-Simon also proposed alternatives to industrial capitalism.',
  'Marx and Engels shared their concern about poverty. They wanted to explain where workers might find the power to change who owned industry. Engels called their approach scientific socialism.',
  'Marx spent much more time examining capitalism than describing the daily decisions of a future society. Socialists who agreed with him could still disagree about how to get there.'
], 'harmony owen marx social');

// The two alternatives stay in the header throughout the comparison.
slide(change,'Revolution or reform?','debate','method',{
  revolution:picture('lenin','Vladimir Lenin')+'<span><strong>Revolution</strong><small>Vladimir Lenin</small></span>'+icon('arrow-up-right'),
  reform:picture('bernstein','Eduard Bernstein')+'<span><strong>Reform</strong><small>Eduard Bernstein</small></span>'+icon('arrow-up-right'),
  left:bullets('The state protects the owners’ interests','Workers must <b>overthrow it</b> and form a new government'),
  right:bullets('Workers won shorter hours and the vote','Unions and elected governments can <b>shift power gradually</b>')
},[
  'Both men sought socialism. Their immediate disagreement was over whether workers could use existing institutions to achieve it.',
  'Lenin thought owners would resist by force. Marx used the phrase dictatorship of the proletariat for a period of working-class rule. Lenin’s party would later claim to exercise that authority on workers’ behalf.',
  'Rosa Luxemburg also believed a revolution was necessary. She valued everyday reforms but doubted they could add up to socialism. Revolutionaries themselves disagreed over party power.',
  'Suppose the revolution succeeds. What did Lenin expect to happen next?'
], 'rosa ed lenin transition');

const phases='Socialism and communism';
const phaseLabels = { rowNames: label('factory','Ownership')+label('shirt','Getting a shirt')+label('landmark','The state') };
const lower = {
  exhibit:picture('speech','Lenin addressing a crowd in Moscow, 1920'),
  ...phaseLabels, leftName:'Socialism', leftOwner:'Society as a whole',
  leftGoods:'A share based on work',
  leftState:'Enforces distribution rules'
};
const higher = {
  rightName:'Communism', rightOwner:'Society as a whole',
  rightGoods:'Free when you need one',
  rightState:'Withers away as classes disappear'
};
slide(phases,'Lenin’s idea of socialism','comparison','lower',{
  ...lower, rightName:'Capitalism',rightOwner:'Private shareholders',
  rightGoods:'Buy it with wages', rightState:'Protects private ownership',
  intro:bullets(
    'Marx described two phases of common ownership',
    'Lenin called the first phase <b>socialism</b>. People receive goods according to their work'),
},[
  'In his 1875 Critique of the Gotha Programme, Marx called both phases communist society. Lenin popularized this use of socialism for the lower phase in The State and Revolution in 1917. Many socialists use the word more broadly.',
  'Society first sets aside resources for shared needs, including people who cannot work. Marx imagined certificates recording contributions. Later socialist governments used wages and money.',
  'A person can still own the shirt they wear. Common ownership concerns the mills and equipment.'
], 'gotha lenin property');

slide(phases,'What changes under communism?','comparison','higher',{
  ...lower,...higher, intro:bullets(
    'The mills still belong to everyone',
    'In Marx’s higher phase, people get what they <b>need</b>, regardless of how much they work')
},[
  'Look at the ownership column. The ownership is identical. Now look at the shirt. Suppose two people have done the same amount of work but one has growing children. Their households need different amounts of clothing.',
  'Marx wrote, “From each according to his ability, to each according to his needs!” With class divisions gone, a state enforcing one class’s power over another would no longer have a purpose. People would still need to coordinate production.'
], 'gotha engels lenin');

slide(phases,'Was the Soviet Union communist?','comparison','ussr',{
  ...phaseLabels,...higher, exhibit:lower.exhibit, intro:bullets(
    'A <b>Communist Party</b> led a state it called socialist',
    'Communism was its goal. No country has reached Marx’s stateless ideal'),
  leftName:'The Soviet Union',leftOwner:'Mainly the state',
  leftGoods:'Buy it with wages',
  leftState:'Party control of the economy'
},[
  'Historians often use communist to identify a ruling party. That makes sense when talking about Soviet politics. A different question is whether daily life matched the higher phase Marx described.',
  'The full name was the Union of Soviet Socialist Republics. Its 1977 constitution treated communism as a goal. Party rule and a society without a state are clearly different things.',
  'If time is short, skip to the reform argument. Otherwise, ask why the state gained power under a party that said it would eventually disappear.'
], 'ussr loc gotha lenin');

const cases='The Soviet Union and China';
const soviet = {
  exhibit:picture('dam','Construction of the Dnieper hydroelectric station in 1931'),
  rowNames:label('factory','Ownership')+label('cog','Production')+label('landmark','Political power'),
  leftName:'The Soviet Union', leftOwner:'Mainly the state',
  leftGoods:'Targets set by state planners', leftState:'One ruling party'
};
slide(cases,'State power under Stalin','comparison','soviet',{
  ...soviet, rightName:higher.rightName,rightOwner:higher.rightOwner,
  rightGoods:'Shared needs guide output',rightState:'No ruling class or coercive state',
  intro:bullets(
    'Lenin’s party took power in a largely rural Russia in 1917',
    'Under Stalin, party officials gained control over <b>jobs, food and investment</b>'),

},[
  'Marx often drew on industrial Britain. Russia had important industrial centres but a largely rural population. Marx and Engels had also considered a Russian route through village communes, conditional on revolution elsewhere.',
  'Lenin had argued for a disciplined vanguard of professional revolutionaries before 1917. The Bolsheviks seized power amid war. Under Stalin, forced industrialization, collectivization and repression deepened central control.',
  'The party controlled appointments to key posts through the nomenklatura system. This made officials dependent on the party. Compare this with the expectation that the state would wither away.'
], 'russia preface vanguard loc ussr');
slide(cases,'China’s market reforms','comparison','china',{
  ...soviet, exhibit:picture('china','Shanghai skyline'), rightName:'China after 1978',rightOwner:'The state and private firms',
  rightGoods:'Market demand and state policy',rightState:'One ruling party',
  intro:bullets(
    'After Mao’s collectivization, Deng Xiaoping opened China to <b>private firms and foreign investment</b>',
    'The Communist Party kept political control')
},[
  'Mao made peasant mobilization central to the revolution. The Great Leap Forward pushed collectivization to disastrous extremes. The later Cultural Revolution was a separate struggle over politics and authority.',
  'Reform began in the countryside. Households gained greater control of production. Foreign trade and stock markets later expanded. The state retained control of strategic industries.',
  'China calls this a socialist market economy. Some analysts call it state capitalism. Compare the rows. One-party rule can persist under very different systems of ownership and exchange.'
], 'mao great china prc loc');

const reform='Reform and ownership';
slide(reform,'Democratic socialism','ownership','workers',{
  ...cooperative,
  ...answer(
    'Bernstein saw a path through elections and unions',
    'Democratic socialists seek <b>worker or public control</b>',
    'A government could help weavers buy the mill and compete for customers')
},[
  'Return to the other answer to our original dispute. Instead of seizing the state, workers win elections. Think back to the cooperative we saw earlier. Its members could hire a manager, vote to replace the manager and decide what to do with the surplus.',
  'Democratic socialists differ over the balance between cooperatives, public ownership and planning. What unites them here is the aim of extending democratic control into the economy.',
  'Suppose the workers get a different offer. They could win a union contract, better pay and guaranteed healthcare while the shareholders keep the mill. Would that be enough?'
], 'social ed democracy');

slide(reform,'Social democracy','ownership','bargain',{
  ...factory,...privateMill,
  ...answer(
    'Shareholders <b>keep the mill</b>',
    'Unions negotiate better pay for workers',
    'Taxes fund healthcare and education for everyone')
},[
  'Notice which facts changed. In this version the original shareholders keep their shares. The union now negotiates with management. The mill still sells its cloth on the same market.',
  'In everyday politics these movements overlap. Both can campaign for universal healthcare. A useful way to distinguish their goals is to ask whether they would still want to change ownership once those reforms succeed.'
], 'democracy social spd');

slide(reform,'Is Sweden socialist?','ownership','sweden',{
  ...privateMill,
  question:label('heart-pulse','Healthcare funded by'),
  decision:'Taxpayers', exhibit:picture('sweden','Stockholm waterfront'),
  ...answer(
    'Sweden has a <b>mixed market economy</b>',
    'Strong unions and tax-funded healthcare coexist with private firms like Spotify',
    'Sharing healthcare costs leaves ownership of the mill unchanged')
},[
  'The mill is still our example. Imagine its employees getting medical treatment through the public system. They have more security if they fall ill. Their employer has exactly the same shareholders as before.',
  'Denmark and Norway also combine public services with private firms. The Nordic countries differ in how much the state owns. Large welfare budgets alone cannot tell you who controls production.'
], 'nordic welfare spotify social');

const germany='Germany’s market economy';
slide(germany,'The SPD and markets','ownership','spd',{
  ...privateMill, sale:'Firms compete on price', exhibit:picture('spinning','Spinning room at Magnolia Cotton Mills'), date:'1959',
  ...answer(
    'Germany’s <b>Social Democratic Party</b> backed competition to limit corporate power',
    'Public ownership remained an option if competition failed',
    '“As much competition as possible, as much planning as necessary.”'),
  citation:'SPD programme, Bad Godesberg, 1959'
},[
  'The SPD broadened its appeal beyond industrial workers. Its Bad Godesberg programme supported markets where competition was real, alongside bargaining rights and a fairer distribution of wealth.',
  'The German text on page 14 reads “Wettbewerb soweit wie möglich – Planung soweit wie nötig!” The English wording here is a translation.',
  'This brought the SPD closer to an idea West Germany’s economics minister, Ludwig Erhard, had already championed. He arrived there from a different direction.'
], 'spd democracy');

slide(germany,'The social market economy','ownership','erhard',{
  ...privateMill, sale:'Firms must compete',
  ...answer(
    'Ludwig Erhard wanted competition to lower prices',
    'Mills that fix prices together deny buyers those savings',
    'In the <b>Soziale Marktwirtschaft</b>, the state protects competition and provides a safety net'),
  exhibit:picture('erhard','Ludwig Erhard'),
  book:'<strong lang="de">Wohlstand für alle</strong><span>Prosperity for all</span><small>Ludwig Erhard, 1957</small>'
},[
  'The German term is Soziale Marktwirtschaft. Alfred Müller-Armack coined it. Ludwig Erhard made it central to postwar economic policy. He described the goal as Wohlstand für alle, prosperity for all.',
  'Ordoliberals such as Walter Eucken worried about both private cartels and state control over production. They wanted the state to protect the conditions for open competition. Germans call that Ordnungspolitik.',
  'Subsidiarity favours help close to the person where possible. Market conformity means arranging support in ways that preserve price incentives. What if prices fall and a family still can’t afford a shirt?'
], 'kas erhard');

const policyLeft = 'Social democracy';
const policyRight = 'Social market economy';
slide(germany,'Why is a shirt out of reach?','comparison','policy',{
  ...spools, intro:bullets(
    'A shirt can cost too much if pay is low or firms fix prices',
    'Germany tackles both problems with a mix of policies'),
  rowNames:label('search','Problem')+label('settings-2','Remedy')+label('equal','Unchanged'),
  leftName:policyLeft, rightName:policyRight,
  leftOwner:'Family income too low',rightOwner:'Mills fixing prices',
  leftGoods:'Wage bargaining or family benefits',rightGoods:'Break up cartels and let new firms compete',
  leftState:'The mill can stay private',rightState:'The mill can stay private'
},[
  'A family can face both problems. Breaking a cartel may make shirts cheaper. A household that has lost an income may still need help.',
  'Social democrats also oppose cartels. Supporters of the social market economy also support social protection. West Germany’s institutions reflect contributions from both traditions.',
  'The SPD came from the labour movement. Its emphasis on bargaining and redistribution helps explain why a social democrat might look first at income. Erhard’s starting point was economic liberalism and effective competition.'
], 'spd kas erhard democracy');

const matrix = [
  ['','Marxism','Socialism','Communism',policyLeft,policyRight],
  [label('lightbulb','Main idea'),'An explanation of capitalism','Social control of production','Marx’s higher phase','Markets with broad social rights','Erhard’s competitive order'],
  [label('factory','Ownership'),'Asks who holds power','Workers or the public','Everyone in common','Mostly private','Mostly private'],
  [label('shirt','Distribution'),'Explains markets and crises','Markets or planning','By need, without money','Markets and public services','Competitive prices'],
  [label('landmark','The state'),'Often protects the ruling class','Its role varies by model','It withers away','Regulates and redistributes','Stops cartels and provides a safety net'],
  [label('target','Central concern'),'Conflict between classes','Who controls production','Meeting everyone’s needs','Sharing gains and risks','Prosperity through competition']
];
slide('Comparison','Five views of ownership','matrix','all',{
  summary:`<table>${matrix.map((row,i)=>'<tr>'+row.map((cell,j)=>!i||!j?`<th scope="${i?'row':'col'}">${cell}</th>`:`<td>${cell}</td>`).join('')+'</tr>').join('')}</table>`,

},[
  'Start with the highlighted row. Marxism asks how ownership gives people power. Socialism puts production under social control. Marx’s higher phase of communism adds distribution by need in a classless society.',
  'The two columns on the right accept a large private sector. Think of the shirt. Is the family’s pay too low, or are the mills keeping prices high?',
  'Think back to the weaver. We can now distinguish ownership from changes to hours, wages or public services.'
], 'marx social democracy gotha lenin spd kas');

slide('Conclusion','Who gets the time back?', 'end','return',{
  ...factory,
  explanation:bullets(
    '<b>Shorter hours</b> give weavers time at home',
    '<b>Public healthcare</b> gives them security when they get sick',
    '<b>Owning the mill</b> gives them the final say when a faster loom arrives'),
  choice:'More cloth or more time off?'

},[
  'At the beginning we asked what would make it possible to leave at six instead of eight. Now imagine the weavers voting on a new loom. Do they make more cloth, or do they use the time they save to go home earlier?',
  'Marxism explains why ownership gives people power. Socialists want that power to rest with workers or the public. In Marx’s higher communism, classes and the state disappear.',
  'If the factory stays private, there are still big choices to make. Erhard wanted competition to spread prosperity. Social democrats wanted bargaining power and public services to spread it further. A country can use both.'
], 'marx social gotha kas spd');
