'use strict';

// Each item is a complete stop in the talk. Identical elements in consecutive
// stops stay mounted. CSS moves the shared artwork and updates the diagrams.
const slides = [];
function slide(section, title, scene, state, parts, cues, refs) {
  slides.push({ section, title, scene, state, parts, cues, refs: refs.split(' ') });
}
const picture = (key, alt='') =>
  `<img draggable="false" src="assets/${key}.webp" data-credit="${key}" alt="${alt}">`;
const studio = (key,alt='') => `<img draggable="false" src="assets/${key}.webp?v=13" alt="${alt}">`;
const factory = {model:studio('mill','A scale model of the textile mill')};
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
const work = 'Marxism';
function section(title,state,subtitle,art,alt,cues,refs) {
  slide(title,title,'section',state,{exhibit:picture(art,alt),subtitle},cues,refs);
}

slide('Political economy','Who owns the factory?', 'cover','opening',{
  ...factory,
  opening: '<h1>Who owns<br>the factory<span>?</span></h1><p>Marxism, socialism and communism</p>'
},[
  'Imagine a faster loom arrives at your mill. You could all finish earlier. Or two of you could lose your jobs. Who gets to choose?',
  'We’ll follow ten weavers through that decision. Socialists asked who should own the factory. Marx also asked how people would share its output under communism. We’ll start with what the weavers can change while the mill is still private.'
], 'marx social');

section(work,'marxism','Ideological backbone','marx','Karl Marx in 1875',[
  'Marxism is a way of explaining how capitalism works and why people fight over its rules. Start with the difference between owning a loom and needing a job at one.'
], 'marx manifesto');

slide(work,'Historical materialism','ownership','material',{
  ...factory,
  labels:label('factory','Means of production')+label('landmark','Bourgeoisie'),
  question:label('users-round','Proletariat'),
  owner:'Mills and looms',sale:'Capital owners',decision:'Wage workers',
  ...answer(
    'A weaver with a loom at home can set the pace of work',
    'Most weavers can’t afford factory looms. Mill owners hire the weavers and set their hours',
    'Marx argued that <b>how people produce goods</b> shapes power, politics and law')
},[
  'In our example, ownership of expensive machinery shifts bargaining power. Marx called the owners of capital the bourgeoisie and workers who depend on selling their labour the proletariat. The means of production are the things they use to produce goods.',
  'Historical materialism asks how changes in production help explain changes in institutions. For example, once thousands of people work shifts in mills, the length of a shift can become a matter for Parliament.'
], 'base manifesto property act');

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

slide(work,'The last two hours','mill','conflict',{
  ...shift, firstHalf:'Undisputed<b>10 h</b>', secondHalf:'In dispute<b>2 h</b>',
  ...answer(
    '<b>Owners</b> want two more hours of output from their looms',
    '<b>Weavers</b> depend on wages and want those hours at home',
    'The weavers can’t stop the looms early without risking <b>their pay or jobs</b>')
},[
  'The same two hours are at stake for everyone on the shift. What turns this into a dispute between whole groups of people?'
], 'hours manifesto');

slide(work,'Class struggle','mill','struggle',{
  ...shift, firstHalf:'Undisputed<b>10 h</b>', secondHalf:'In dispute<b>2 h</b>',
  ...answer(
    'The owners control the looms. The weavers need wages',
    'The weavers can <b>act together</b> to demand shorter hours',
    'Marx saw conflicts between classes as a force for historical change')
},[
  'The dispute follows from the positions each group occupies. Even a considerate owner has an interest in output, while workers have a shared interest in time away from the mill.',
  'Why do those last two hours matter so much to the owner? Hold the daily wage fixed and look at the value a weaver adds over a shift.'
], 'manifesto hours');

slide(work,'Surplus value','mill','twelve',{
  ...wages, secondHalf:'Surplus value<b>6 h</b>',
  ...answer(
    'Suppose <b>six hours</b> of weaving cover the day’s wage',
    'The weaver adds value for another six hours',
    'The owner keeps the <b>value above the wage</b>. In Marx’s theory, this is the source of profit')
},[
  'This is a simplified example from Marx’s theory. Each hour adds the same amount of new value. The day’s wage buys the worker’s time for the whole shift, and the employer pays the agreed amount.',
  'We have already accounted for cotton and wear on the machinery. In Marx’s account, surplus value is the source of profit, rent and interest. It differs from the profit on a company’s accounts.',
  'Keep the wage and the hourly output the same. What happens if the workers win their demand for a ten-hour day?'
], 'value hours marx');

slide(work,'The 10-hour day','mill','ten',{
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
// Trace the front and right faces at the boundary between bundles 12 and 13.
const orderLine=`<svg viewBox="0 0 170 1" aria-hidden="true">
  <path d="M0 -3H31 M139 4H170"/>
  <path class="edge" d="M31 -3L117 17L139 4"/>
</svg>`;
const mills={
  ...factory,rival:studio('rival','The rival mill with a pitched roof and one chimney'),
  ourMill:'Our mill',theirMill:'Rival mill',
  cloth:`<div class="stack" aria-hidden="true">${stack}</div>
    <div class="stack" aria-hidden="true">${stack}</div>
    <div class="demand">${orderLine}<span>Demand<b>120 m per mill</b></span>${orderLine}</div>`,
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
    'New looms raise <b>productivity</b> from 10 to 15 metres an hour',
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
    'Each mill has <b>30 metres left over</b>. Selling at a lower price would mean taking a loss')
},[
  'Now both mills have actually made the cloth. The three bundles above each demand line remain unsold. At the price the owners planned on, customers buy 240 metres. If demand had grown to 300, there would be no unsold cloth.',
  'Each owner had a reason to invest. Why did two apparently sound decisions leave six bundles unsold?'
], 'manifesto machinery');

slide(market,'Overproduction','production','glut',{
  ...mills, ourOutput:'120 m sold <em>30 m unsold</em>', theirOutput:'120 m sold <em>30 m unsold</em>',
  ...answer(
    'The mills made <b>more than they could sell at a profit</b>, even if people still needed clothes',
    'Each owner counted on winning the same customers',
    'Storing cloth costs money. Both mills cut tomorrow’s output to match orders')
},[
  'For Marx, competition could repeatedly drive production beyond what buyers could afford. In this example, a further price cut would lose money and the owners expect orders to stay flat.',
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

slide(change,'Alienation','ownership','alienation',{
  ...authority,owner:'Private owner',decision:'The owner',
  ...answer(
    'The weavers make the cloth. The owner controls the work and decides what happens to the product',
    'Marx called this separation from <b>one’s own work</b> alienation',
    'What would change if the weavers owned the mill together?')
},[
  'Alienation has several dimensions in Marx’s early writing. Here we focus on the worker’s loss of control over the activity and its product. A cooperative lets us change one condition and see what follows.'
], 'alienation social');

slide(change,'A worker-owned mill','ownership','cooperative',{
  ...authority,owner:'The weavers',decision:'All ten weavers',
  ...answer(
    'The weavers want <b>a vote</b> on decisions that could cost them their jobs',
    'They buy the mill as a <b>cooperative</b>. Each member has one vote on the two schedules',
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
    'One cooperative can exist under capitalism. <b>Socialism</b> extends worker or public control across the economy',
    'Owen hoped others would follow his example. Marx doubted owners would give up power voluntarily')
},[
  'The illustration shows a plan for a cooperative community. Owen was trying to change life across a whole community. Charles Fourier and Henri de Saint-Simon also proposed alternatives to industrial capitalism.',
  'Marx and Engels shared their concern about poverty. They wanted to explain where workers might find the power to change who owned industry. Engels called their approach scientific socialism.',
  'The weavers now own one mill. Marx imagined something more extensive. Suppose society as a whole owned the means of production. What would work and life look like then?'
], 'harmony owen marx social');

const phases='Communism';
section(phases,'communism','Marx’s ideal','works','Industrial mills in Pittsburgh',[
  'First picture the goal Marx described. Then we can ask what might stand in the way of reaching it.'
], 'gotha property engels');

slide(phases,'A classless society','ownership','common',{
  ...factory,
  labels:label('factory','Mill ownership')+label('users-round','Production'),
  question:label('shirt','Distribution'),
  owner:'Everyone',sale:'A shared plan',decision:'According to need',
  ...answer(
    'Society owns the mills in common. People still own personal things like clothes',
    'With no separate class of owners, Marx expected <b>class divisions</b> to disappear',
    'The state would <b>wither away</b> as a means of class rule. People would still coordinate production')
},[
  'In the higher phase Marx imagined, people collectively organize production for use. They do not have to sell their labour to a separate class of owners.',
  'Marx and Engels distinguished the coercive state from the continuing task of administering shared affairs. How would a household get cloth in this society?'
], 'gotha property engels lenin');

const households={
  households:studio('households','One weaver living alone and a second weaver with two children')+
    studio('extra-bundle'),
  singleLabel:'One adult',familyLabel:'One adult, two children'
};
slide(phases,'Distribution by need','allocation','higher',{
  ...households,
  ...answer(
    'In Marx’s <b>higher phase</b>, the mills make enough cloth for everyone',
    'Two weavers do the same work. One lives alone. The other has two children to clothe',
    'The family takes <b>two bundles</b> and the other weaver takes one. Neither has to pay'),
  singleAmount:'1 bundle',familyAmount:'2 bundles'
},[
  'The amounts illustrate need. They are not a fixed allowance for children. Production for common use replaces exchange through money in this model.',
  'Marx wrote, “From each according to his ability, to each according to his needs!” The higher phase assumes much more than a change in the supply of cloth. It assumes abundance and the end of class divisions.',
  'Could this rule work as soon as the mills change hands? A change in ownership alone cannot make more cloth available. Marx described a lower phase that still carries the limits of the old society.'
], 'gotha engels lenin');

slide(phases,'Socialism','allocation','contribution',{
  ...households,
  ...answer(
    'What if society owns the mills but cloth is still scarce?',
    'In Marx’s <b>lower phase</b>, equal work earns equal shares after common needs are covered',
    'The family gets one bundle despite needing two. Lenin called this phase <b>socialism</b>'),
  singleAmount:'1 bundle',familyAmount:'1 bundle'
},[
  'In the Critique of the Gotha Programme, Marx called both phases communist society. Lenin popularized this narrower use of socialism. Elsewhere in the talk, socialism refers more broadly to social control of production.',
  'Marx imagined certificates recording contributions. Society first reserves resources for schools, healthcare and people unable to work. A state still enforces the distribution rule. In our example the weavers use equal claims to obtain cloth.',
  'The two weavers receive the same claim, despite their different needs. Both phases assume common ownership. That leaves a political question. How could workers obtain that power in the first place?'
], 'gotha lenin');

const paths='Paths to communism';
section(paths,'paths','Revolution and reform','crowd','Industrial workers around 1900',[
  'Marx described what common ownership might make possible. How could workers actually gain control of industry? Socialists disagreed about the means, and some also revised the goal.'
], 'ed rosa transition lenin');

// The two alternatives stay in the header throughout the comparison.
slide(paths,'How could workers take control?','debate','method',{
  revolution:picture('lenin','Vladimir Lenin')+'<span><strong>Revolution</strong><small>Vladimir Lenin</small></span>'+icon('arrow-up-right'),
  reform:picture('bernstein','Eduard Bernstein')+'<span><strong>Reform</strong><small>Eduard Bernstein</small></span>'+icon('arrow-up-right'),
  left:bullets('The state protects the owners’ interests','Workers must <b>overthrow it</b> and form a new government'),
  right:bullets('Workers won shorter hours and the vote','Unions and elected governments can <b>shift power gradually</b>')
},[
  'Both men sought socialism. Lenin saw it as a stage on the way to communism. Bernstein questioned the need for a fixed final goal. Could existing democratic institutions transfer power to workers?',
  'Lenin thought owners would resist by force. Marx used the phrase dictatorship of the proletariat for a period of working-class rule. Lenin’s party would later claim to exercise that authority on workers’ behalf.',
  'Rosa Luxemburg also believed a revolution was necessary. She valued everyday reforms but doubted they could add up to socialism. Revolutionaries themselves disagreed over party power.',
  'Start with Lenin. What happens if owners refuse to sell?'
], 'rosa ed lenin transition');

slide(paths,'Revolution','history','lower',{
  exhibit:picture('speech','Lenin addressing a crowd in Moscow, 1920'),
  ...answer(
    'Lenin expected owners to resist any attempt to take their mills',
    'A <b>vanguard party</b> of revolutionaries would lead workers in overthrowing the government',
    'A <b>workers’ state</b> would take control of industry. Marx called this period of working-class rule the <b>dictatorship of the proletariat</b>'),
  passage:'“The means of production belong to the whole of society.”<small>Vladimir Lenin, <i>The State and Revolution</i>, 1917</small>'
},[
  'Go back to the ten weavers. Buying one mill together depended on a willing seller and enough money. Lenin expected owners to resist a transfer across the whole economy. He argued that workers would have to seize political power first.',
  'His proposed workers’ state would prevent a return to private control and organize production. In his account, society as a whole would own the mills. A person could still own a coat.',
  'Lenin argued for a transitional period of working-class rule, which Marx called the dictatorship of the proletariat. If the state is supposed to disappear eventually, what did the Soviet Union claim to have achieved?'
], 'lenin transition property gotha vanguard');

slide(paths,'Was the Soviet Union communist?','history','ussr',{
  documentCover:studio('constitution','Cover of the 1977 Constitution of the Union of Soviet Socialist Republics'),
  ...answer(
    'The <b>Communist Party</b> ruled a state it called socialist',
    'The state owned most industry. People earned wages and bought goods',
    'Communism was a <b>goal</b>. No country has reached Marx’s classless, stateless society'),
  passage:'“Developed socialist society is a natural, logical stage on the road to communism.”<small>Constitution of the USSR, 1977, preamble, p. 11</small>'
},[
  'Historians often use communist to describe the party in power. The party’s name tells us its political allegiance. The constitution tells us what stage it claimed the country had reached.',
  'Read the cover. The second S in USSR stands for Socialist. Article 6 names the Communist Party as the leading force, and article 14 links distribution to work. The state still had a central role.',
  'For the shorter talk, return to reform here. Otherwise, go back to the mills. When the old owners lost power, did the weavers gain it?'
], 'ussr loc gotha lenin');

slide(paths,'Who ran the Soviet mills?','history','soviet',{
  exhibit:picture('dam','Construction of the Dnieper hydroelectric station in 1931'),
  ...answer(
    'Lenin’s party seized power in 1917 in a largely rural Russia',
    'In 1928, Stalin’s first Five-Year Plan made rapid industrial growth a priority',
    '<b>State planners</b> gave factory managers production targets. The weavers had no vote on those targets'),
  caption:'Construction of the Dnieper hydroelectric station, 1931'
},[
  'Marx often drew on industrial Britain. Russia had important industrial centres but a largely rural population. Lenin had argued for a disciplined vanguard of professional revolutionaries before 1917.',
  'Under Stalin, forced industrialization, collectivization and repression concentrated power. The party controlled appointments through the nomenklatura system. Managers had to meet quotas and unions were pressed into raising productivity.',
  'Back in our mill, the private owner is gone. Unlike the cooperative, the weavers do not elect the people who set the plan. State ownership and worker control can come apart. Now return to the other proposal. Could elections and collective bargaining give weavers more power over their own work?'
], 'russia preface vanguard loc ussr');

const reform='Reform and ownership';
slide(reform,'Democratic socialism','ownership','workers',{
  ...cooperative,
  ...answer(
    'Bernstein favoured <b>gradual reform</b> and questioned the need for a fixed end goal',
    'Democratic socialists use elections and unions to win <b>worker or public control</b>',
    'A government could help weavers buy the mill and compete for customers')
},[
  'Return to the reform side of the debate. Our cooperative depended on the owner agreeing to sell and ten weavers finding enough money. An elected government could give workers a right to bid when a mill goes up for sale and offer loans to finance the purchase.',
  'Democratic socialists differ over the balance between cooperatives, public ownership and planning. What unites them here is the aim of extending democratic control into the economy.',
  'Suppose the workers get a different offer. They could win a union contract, better pay and guaranteed healthcare while the shareholders keep the mill. Would that be enough?'
], 'social ed democracy');

slide(reform,'Social democracy','ownership','bargain',{
  ...factory,...privateMill,
  ...answer(
    'Modern social democrats accept <b>private ownership</b>. Shareholders keep the mill',
    'Unions negotiate better pay for workers',
    'Taxes fund healthcare and education for everyone')
},[
  'Notice which facts changed. In this version the original shareholders keep their shares. The union now negotiates with management. The mill still sells its cloth on the same market.',
  'Both movements can support better pay and public services. What separates them here is whether they want to change who owns the mill. That is the broad meaning of socialism. Now return to Lenin’s more specific use of that word. If we take common ownership as given, what still separates socialism from communism?'
], 'democracy social');

// The columns use Lenin’s narrower terminology throughout.
const comparison=[
  ['Mill ownership','Society owns the mills','Society owns the mills'],
  ['Output','Some goods are still scarce','Enough to meet everyone’s needs'],
  ['Individual share','Based on work contributed','Based on need'],
  ['Same family','One bundle for the weaver’s work','Two bundles to clothe the family'],
  ['Access to goods','Labour certificates record claims','No money or certificates required'],
  ['Work','A way to earn a share of goods','A fulfilling activity in itself'],
  ['Class divisions','Owners lose power. Inequalities remain','Class divisions disappear'],
  ['State power','The state enforces distribution rules','The state withers away']
];
slide('Comparison','Socialism and communism','finale','all',{
  comparison:`<table aria-label="Marx’s two phases in Lenin’s terms">
    <thead><tr><td></td>
      <th scope="col"><h2>Socialism</h2><span>Lower phase</span>${studio('family-one')}</th>
      <th scope="col"><h2>Communism</h2><span>Higher phase</span>${studio('family-two')}</th>
    </tr></thead>
    <tbody>${comparison.map(([key,a,b])=>
      `<tr><th scope="row">${key}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody>
  </table>`
},[
  'Socialism here means what Lenin called the lower phase of communist society. Other socialist traditions use the term more broadly. Marx described labour certificates as one way of allocating individual goods after common expenses.',
  'The family does the same work in both columns. Does the weaver get cloth in proportion to hours worked, or enough to clothe the whole household?',
  'Both phases give society ownership of the mills. What changes is the rule for sharing what they make, and whether a state is still needed to enforce it.'
], 'gotha lenin engels social');
