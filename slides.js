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
const shift = {
  hours:studio('clock','A twelve-hour shift, divided into hours worked')+
    `<svg class="dial" viewBox="0 0 1000 1000" aria-hidden="true">
      <circle class="offHours" cx="500" cy="500" r="368"/>
      <g transform="rotate(-90 500 500)" fill="none" stroke-width="368">
        <circle class="earned" cx="500" cy="500" r="184" pathLength="12"/>
        <circle class="surplus" cx="500" cy="500" r="184" pathLength="12"/>
      </g>
      <g class="marks">${clockMarks}</g>
    </svg>
    <div class="movement"><div class="hand start"></div><div class="hand finish"></div></div>
    <div class="pin"></div>
    <div class="readout"><strong>12</strong><strong>10</strong><span>hours</span></div>`
};
const wages = {
  ...shift, firstHalf:'Day’s wage<b>6 h</b>'
};
const work = 'Work and wages';

slide('Political economy','Who owns the factory?', 'cover','opening',{
  ...factory,
  opening: '<h1>Who owns<br>the factory<span>?</span></h1><p>Marxism, socialism, communism<br>and the modern market economy</p>'
},[
  'Imagine a faster loom arrives at your mill. You could all finish earlier. Or two of you could lose your jobs. Who gets to choose?',
  'We’ll follow ten weavers through that decision. First we need to see why they wanted a shorter day and why the owner resisted.'
], 'marx social');

slide(work,'The 12-hour day','mill','day',{
  ...shift, firstHalf:'Full shift<b>12 h</b>',
  ...answer(
    '<b>Britain, 1833.</b> A 12-hour limit for teenagers in many textile mills',
    'Many had worked longer shifts',
    'Imagine ten weavers asking for <b>10 hours at the same daily pay</b>')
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
  'The two grey hours are the time the weavers want back. Marx called the owners of productive capital the bourgeoisie and the wage workers the proletariat. The looms, cotton and building are the means of production. Owning a shirt is different from owning the mill that makes it.',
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
    'The weavers win <b>two hours off</b> at the same daily pay',
    'Six hours still cover the wage, leaving <b>four</b> hours of surplus',
    'At the same pace, they also weave less cloth. The mill still has orders to fill')
},[
  'The dark half of the dial still covers the first six hours. The red sector shrinks from six hours to four. The two hours in grey now belong to the weavers.',
  'We just measured how the working day is divided in Marx’s theory. Now count actual metres of cloth. A machine can increase output per hour. That alone tells us neither how much new value the labour creates nor what the owner earns.'
], 'hours value');

// One folded bundle per ten metres. Both stacks stay mounted as the mills
// upgrade. The order stays fixed while the highlighted quantities change.
const market='Cloth production and sales';
const stack=Array.from({length:15},(_,i)=>
  `<i style="--level:${i}"></i>`).join('');
const mills={
  ...factory,rival:studio('rival','The rival mill with a pitched roof and one chimney'),
  ourMill:'Our mill',theirMill:'Rival mill',
  cloth:`<div class="stack" aria-hidden="true">${stack}</div>
    <div class="stack" aria-hidden="true">${stack}</div>
    <div class="demand"><span>Demand<b>120 m per mill</b></span></div>`,
  scaleKey:'1 bundle = 10 m'
};
slide(market,'The mill is 20 metres short','production','orders',{
  ...mills, ourOutput:'100 m', theirOutput:'120 m',
  ...answer(
    'Two mills each have orders for <b>120 metres a day</b>',
    'Our ten weavers each make one metre an hour. In ten hours they make <b>100 metres</b>',
    'If we can’t fill the order, buyers may switch mills')
},[
  'These are invented numbers for a daily order, separate from the historical law. Each folded bundle is ten metres. We used to make twelve bundles. Only our mill changed its shift, so the rival can still deliver twelve.',
  'Our wage bill is unchanged and we have less cloth to sell. We could hire two more weavers, turn down orders or buy equipment. We’ll follow the equipment option and spell out when it pays.'
], 'hours machinery');

slide(market,'Would faster looms pay off?','production','faster',{
  ...mills, ourOutput:'150 m <em>+50 m</em>', theirOutput:'120 m',
  ...answer(
    'New looms could raise output from 10 to <b>15 metres an hour</b>',
    'Of the <b>50 extra metres</b>, 20 fill the gap in our order. We need buyers for the other 30',
    'The owner buys the looms, expecting the extra sales to more than cover the cost')
},[
  'All five red bundles are new capacity. Two bring us up to the demand line and three go beyond it. We have yet to make or sell that extra cloth.',
  'The owner weighs the expected revenue against financing, maintenance, extra cotton and energy, and compares the alternatives. Suppose the new looms are cheap enough to lower cost per metre even after those expenses.',
  'The mill can now offer a lower price and still make money. Where might the extra orders come from?'
], 'machinery value');

slide(market,'The rival matches our price','production','many',{
  ...mills, ourOutput:'150 m', theirOutput:'150 m <em>+30 m</em>',
  ...answer(
    'Lower costs let us <b>charge less</b> per metre',
    'We could sell the extra 30 metres to customers who used to buy from the rival',
    'To keep them, the rival buys the same looms. Both mills can now make <b>150 metres a day</b>')
},[
  'The rival started at 120 metres. Its three new bundles bring it to the same 150 as us. Buyers can switch because the cloth is interchangeable. If the rival matches our price, we lose that advantage.',
  'Suppose it also runs ten weavers for ten hours. Each mill can now make 150 metres. Both could gain sales if lower prices attract enough new demand. What happens if they don’t?'
], 'machinery manifesto');

slide(market,'60 metres of unsold cloth','production','unsold',{
  ...mills, ourOutput:'120 m sold <em>30 m unsold</em>', theirOutput:'120 m sold <em>30 m unsold</em>',
  ...answer(
    'Both owners expect sales to rise at the lower price. Each mill makes <b>150 metres</b>',
    'Buyers still order only 120 metres from each',
    'Marx called this <b>overproduction</b>. The mills made more than they can sell at a profit')
},[
  'Now both mills have actually made the cloth. The three bundles above each demand line remain unsold. At the price the owners planned on, customers buy 240 metres. If demand had grown to 300, there would be no unsold cloth.',
  'Marx meant production beyond what can be sold profitably. People might still need shirts. Imagine a further price cut would lose money, there are no new buyers, and storage costs money. Both mills decide to make only what they can sell tomorrow.',
  'Repeated losses could force weaker mills to close or sell to larger firms. Marx expected concentrated ownership and shared working conditions to encourage workers to organize. We can examine who makes the next decision even if both firms survive.'
], 'manifesto capital machinery');

const change = 'Social ownership';
const ledger = (owner,sale,decision) => ({
  labels: label('factory','Mill ownership')+label('store','Cloth sales'),
  question:label('handshake','Pay set by'),
  owner, sale, decision
});
const cooperative = {...factory,...ledger('The workers','On the market','Cooperative members')};
const privateMill = ledger('Private shareholders','On the market','Managers and unions');

const schedules={
  ...factory,
  labels:label('shirt','Daily order')+label('users-round','Cut two jobs'),
  question:label('clock-3','Share the work'),
  owner:'120 metres', sale:'8 people × 10 hours', decision:'10 people × 8 hours'
};
slide(change,'Fewer jobs or shorter shifts?','ownership','jobs',{
  ...schedules,
  ...answer(
    'To avoid another pile of unsold cloth, our mill cuts output to <b>120 metres</b>',
    'Each weaver now makes 1.5 metres an hour. The order takes <b>80 hours of work</b>',
    'We can drop two jobs or shorten everyone’s shift by two hours')
},[
  'Look at our mill alone. Ten workers on ten-hour shifts give us 100 hours of labour. At 1.5 metres per worker per hour, 120 metres needs only 80 hours. We assume each person runs one loom independently.',
  'Both schedules below deliver exactly the same order. They are two possible choices. We could also retrain people or use spare time for maintenance. Who gets to choose between them?'
], 'machinery hours');

const authority={
  ...factory, labels:label('factory','Mill ownership')+label('shirt','Daily order'),
  question:label('vote','Final say on shifts'), sale:'120 metres'
};
slide(change,'Who decides whose job goes?','ownership','control',{
  ...authority, owner:'Private owner',decision:'The owner',
  ...answer(
    'Suppose both schedules are affordable and each weaver keeps the same daily pay',
    'The owner prefers to save two wages. The weavers would rather share the work',
    'Their agreement limits hours but gives them <b>no vote on layoffs</b>. The owner decides')
},[
  'Assume the daily wage is guaranteed for each person kept on, both schedules are affordable, and no law or union agreement requires a vote. The owner controls hiring and staffing. The people who stand to lose their livelihood can argue their case, but the owner has the final say.',
  'A private owner could still keep everyone. A union could also bargain for a veto. The issue is who holds that authority as a matter of right. Socialists add a judgement here. Workers whose livelihoods depend on a decision should share power over it. How could they secure that power?'
], 'social property hours');

slide(change,'A worker-owned mill','ownership','cooperative',{
  ...authority,owner:'The weavers',decision:'All ten weavers',
  ...answer(
    'Suppose the weavers believe everyone whose job is at stake deserves <b>a vote</b>',
    'If they buy the mill together, they can give each member one vote on the two schedules',
    'They vote for eight-hour shifts. All ten keep their jobs and accept a smaller profit to share')
},[
  'Compare a second version of the same decision. Suppose the owner was willing to sell and the workers could finance a purchase before anyone was dismissed. Keep the same machines, customers, order and wage per person. The cooperative still faces exactly the same limit on sales. Its members accept a smaller surplus after wages in exchange for keeping all ten employed. They could also vote differently.',
  'That separates two questions. Customers determine how much cloth they will buy at a price. Ownership helps determine who can decide how to make it. A cooperative is one way of giving workers lasting control. The case for it depends on a view about how power should be shared.',
  'Marx argued for common ownership across society. A single worker-owned firm can operate inside capitalism. The idea of cooperative ownership was already being tried when Marx was a child.'
], 'social property');

slide(change,'Socialism before Marx','ownership','owen',{
  date:'1825', exhibit:picture('owen','Robert Owen’s proposed cooperative community'),
  ...answer(
    'Robert Owen bought New Harmony, Indiana, to build a cooperative community. Marx was six',
    'Socialists wanted workers or the public to control production across the economy',
    'Owen hoped others would follow his example. Marx doubted owners would give up power voluntarily')
},[
  'The illustration shows a plan for a cooperative community. Owen was trying to change life across a whole community. Charles Fourier and Henri de Saint-Simon also proposed alternatives to industrial capitalism.',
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
// Follow the same decision from ownership to distribution. The two
// households and the first bundle in each stay in place as the rule changes.
slide(phases,'Who takes over the mills?','history','lower',{
  exhibit:picture('speech','Lenin addressing a crowd in Moscow, 1920'),
  ...answer(
    'Our cooperative needed an owner willing to sell',
    'Lenin wanted a <b>workers’ state</b> to take control of industry, even if owners refused',
    'Once the mills belong to everyone, how should people share the cloth?'),
  passage:'“The means of production belong to the whole of society.”<small>Vladimir Lenin, <i>The State and Revolution</i>, 1917</small>'
},[
  'Go back to the ten weavers. Buying one mill together depended on a willing seller and enough money. Lenin expected owners to resist a transfer across the whole economy. He argued that workers would have to seize political power first.',
  'His proposed workers’ state would prevent a return to private control and organize production. In his account, society as a whole would own the mills. A person could still own a coat.',
  'Having settled who owns the looms in theory, we still need a rule for dividing what comes off them. Marx described two phases. Lenin gave the first one a familiar name.'
], 'lenin transition property gotha');

const households={
  single:studio('weaver','One weaver living alone'),
  family:studio('family','A second weaver with two children'),
  shares:'<div class="share"><i></i></div><div class="share"><i></i><i></i></div>',
  singleLabel:'One adult',familyLabel:'One adult, two children'
};
slide(phases,'Lenin’s idea of socialism','allocation','contribution',{
  ...households,
  ...answer(
    'Marx described two phases of common ownership. Lenin called the first <b>socialism</b>',
    'After setting aside goods for shared needs, society divides the rest according to <b>work contributed</b>',
    'Two weavers do equal work and get equal shares. One has two children to clothe'),
  singleAmount:'1 bundle',familyAmount:'1 bundle'
},[
  'In the Critique of the Gotha Programme, Marx called both phases communist society. Lenin popularized this narrower use of socialism. Elsewhere in the talk, socialism refers more broadly to social control of production.',
  'Marx imagined certificates recording contributions. Society first reserves resources for schools, healthcare and people unable to work. A state still enforces the distribution rule. In our example the weavers use equal claims to obtain cloth.',
  'Marx himself pointed out that workers with equal claims can have different numbers of children. Suppose the first household needs one bundle and the second needs two. The amounts illustrate that problem. They are not a historical ration.'
], 'gotha lenin');

slide(phases,'Marx’s idea of communism','allocation','higher',{
  ...households,
  ...answer(
    'In the higher phase, the mills still belong to everyone. Now there’s enough cloth for all',
    'Each household takes what it <b>needs</b>. The family gets another bundle without working longer',
    'With no class left to rule over another, Marx expected the state to <b>wither away</b>'),
  singleAmount:'1 bundle',familyAmount:'2 bundles'
},[
  'Keep the work and the households fixed. Once there is enough cloth, entitlement no longer depends on hours worked. The extra bundle is an illustration of need. It is not a fixed allowance for children.',
  'Marx wrote, “From each according to his ability, to each according to his needs!” The higher phase assumes much more than a change in the supply of cloth. It assumes abundance and the end of class divisions.',
  'In Marx and Engels’s account the state enforces the rule of one class over another. Without classes that function would disappear. People would still need to coordinate work. What, then, did a country ruled by a Communist Party claim to have achieved?'
], 'gotha engels lenin');

slide(phases,'Was the Soviet Union communist?','history','ussr',{
  documentCover:studio('constitution','Cover of the 1977 Constitution of the Union of Soviet Socialist Republics'),
  ...answer(
    'The <b>Communist Party</b> ruled a state it called socialist',
    'The state owned most industry. People earned wages and bought goods',
    'Communism was a <b>goal</b>. No country has reached Marx’s classless, stateless society'),
  passage:'“Developed socialist society is a natural, logical stage on the road to communism.”<small>Constitution of the USSR, 1977, preamble, p. 11</small>'
},[
  'Historians often use communist to describe the party in power. The party’s name tells us its political allegiance. The constitution tells us what stage it claimed the country had reached.',
  'Read the cover. The second S in USSR stands for Socialist. Article 6 names the Communist Party as the leading force, and article 14 links distribution to work. The state still had a central role.',
  'For the shorter talk, return to reform here. For the historical cases, go back to the mills. When the old owners lost power, did the weavers gain it?'
], 'ussr loc gotha lenin');

const cases='The Soviet Union and China';
slide(cases,'Who ran the Soviet mills?','history','soviet',{
  exhibit:picture('dam','Construction of the Dnieper hydroelectric station in 1931'),
  ...answer(
    'Lenin’s party seized power in 1917 in a largely rural Russia',
    'In 1928, Stalin’s first Five-Year Plan made rapid industrial growth a priority',
    '<b>State planners</b> gave factory managers production targets. The weavers had no vote on those targets'),
  caption:'Construction of the Dnieper hydroelectric station, 1931'
},[
  'Marx often drew on industrial Britain. Russia had important industrial centres but a largely rural population. Lenin had argued for a disciplined vanguard of professional revolutionaries before 1917.',
  'Under Stalin, forced industrialization, collectivization and repression concentrated power. The party controlled appointments through the nomenklatura system. Managers had to meet quotas and unions were pressed into raising productivity.',
  'Back in our mill, the private owner is gone. Unlike the cooperative, the weavers do not elect the people who set the plan. State ownership and worker control can come apart. Could a Communist Party also stay in power while letting private owners return?'
], 'russia preface vanguard loc ussr');

slide(cases,'Private firms under Communist Party rule','history','china',{
  exhibit:picture('china','Shanghai skyline as seen from Huangpu Park in 2016'),
  ...answer(
    'In China, Mao’s government collectivized farming and brought industry under state control',
    'From 1978, reforms under Deng Xiaoping opened the economy to <b>private firms and foreign investment</b>',
    'A private mill could sell cloth to customers while the Communist Party kept political power'),
  caption:'Shanghai, 2016'
},[
  'Mao made peasant mobilization central to the revolution. The Great Leap Forward pushed collectivization to disastrous extremes. The later Cultural Revolution was a separate struggle over politics and authority.',
  'Reform began in the countryside and expanded over decades. Households gained greater control of production. Foreign trade and stock markets grew. The state retained control of strategic industries. China calls this a socialist market economy.',
  'Knowing which party governs leaves open who owns the mill, who sets output and whether weavers have a vote. Return to Bernstein’s alternative. What power could the weavers win through elections and bargaining?'
], 'mao great china prc');

const reform='Reform and ownership';
slide(reform,'Democratic socialism','ownership','workers',{
  ...cooperative,
  ...answer(
    'Bernstein saw a path through elections and unions',
    'Democratic socialists seek <b>worker or public control</b>',
    'A government could help weavers buy the mill and compete for customers')
},[
  'Return to the reform side of the debate. Our cooperative depended on the owner agreeing to sell and ten weavers finding enough money. An elected government could give workers a right to bid when a mill goes up for sale and offer loans to finance the purchase.',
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
    '<b>Owning the mill together</b> gives them a vote on how to divide the remaining work'),
  choice:'Eight jobs or ten shorter shifts?'

},[
  'Remember the 120-metre order. The machines can tell us it takes 80 hours of work. They cannot tell us whether two people lose their jobs or ten people get two hours back. That choice depends on who has the power to decide and what they value.',
  'Marxism explains why ownership gives people power. Socialists want that power to rest with workers or the public. In Marx’s higher communism, classes and the state disappear.',
  'If the factory stays private, there are still big choices to make. Erhard wanted competition to spread prosperity. Social democrats wanted bargaining power and public services to spread it further. A country can use both.'
], 'marx social gotha kas spd');
