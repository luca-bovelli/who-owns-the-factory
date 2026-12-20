'use strict';

// Each item is a complete stop in the talk. Identical elements in consecutive
// stops stay mounted. CSS moves the shared artwork and updates the diagrams.
const slides = [];
function slide(section, title, scene, state, parts, cues, refs) {
  slides.push({ section, title, scene, state, parts, cues, refs: refs.split(' ') });
}
const picture = (key, alt='') =>
  `<img draggable="false" src="assets/${key}.webp" data-credit="${key}" alt="${alt}">`;
const factory = {
  sun: '', works: picture('works','A factory with rows of tall chimneys')
};
const coverArt = {
  ...factory, stripe: '', portrait: picture('marx','Karl Marx')
};
const answer = (first, second) => ({
  explanation: `<p>${first}</p>${second ? '<p>'+second+'</p>' : ''}`
});
const shift = {
  exhibit:picture('looms','Weavers working at power looms in an 1835 engraving'),
  hours: `<div class="track">
    <div class="earned"></div><div class="surplus"></div>
    <div class="ticks"></div></div>
    <div class="scale">${Array.from({length:13},(_,i)=>'<span>'+i+'</span>').join('')}</div>`
};
const wages = {
  ...shift, firstHalf: '<b>6 hours</b>To cover the wage'
};
const work = 'Work and wages';

slide('Political economy','Who owns the factory?', 'cover','opening',{
  ...coverArt,
  opening: '<h1>Who owns<br>the factory<em>?</em></h1><p>Marxism, socialism, communism<br>and the modern market economy</p>'
},[
  'Imagine you work in a textile mill. Your union wins a shorter shift. Later, the government gives everyone healthcare. Eventually, you and your coworkers buy the mill together. Which of those changes made you an owner?',
  'Each of those changes could improve your life. They give you very different kinds of power. Let’s start with the one you would notice at the end of a long shift.'
], 'marx social');

slide(work,'The 12-hour day','mill','day',{
  ...shift, caption: 'Hours worked',
  ...answer(
    'In 1833, Britain limited teenagers’ shifts in many textile mills to <b>12 hours a day</b>. For many, this was a cut.',
    'Now suppose the weavers ask to go home two hours earlier, for the same pay.')
},[
  'Twelve hours was an upper limit for 13- to 18-year-olds in the mills the law covered. Younger children had shorter limits. Four inspectors covered some 4,000 mills. Many employers evaded the law.',
  'Picture the mill at the end of the tenth hour. The weaver wants to go home. The owner has orders to fill. Who gets to decide when the looms stop?'
], 'act hours');

const analysisSection='Work and wages';
slide(analysisSection,'The fight over hours','mill','conflict',{
  ...shift, caption: 'Hours worked', contested: 'Disputed hours',
  ...answer(
    'Two extra hours mean more cloth for the owner and less time at home for the weavers.',
    'Karl Marx saw <b>class struggle</b> here. The owners control the looms. The weavers depend on wages to live.')
},[
  'Marx called the owners of productive capital the bourgeoisie and the wage workers the proletariat. The looms, cotton and building are the means of production. Owning a shirt is different from owning the mill that makes it.',
  'When weaving moved from homes to expensive mills, control over work shifted. Marx argued that the way people produce goods shapes laws and politics. This is historical materialism.',
  'The dispute over hours is an example of class struggle. And when workers have little say over the work itself or what becomes of their cloth, Marx calls that alienation. Why does the owner care so much about those final hours?'
], 'manifesto property base alienation hours');

slide(analysisSection,'Wages and surplus value','mill','twelve',{
  ...wages, secondHalf:'<b>6 hours</b>Surplus value',
  ...answer(
    'Imagine a weaver creates enough value in <b>six hours</b> to cover a full day’s wage.',
    'The owner keeps the value the weaver adds over the next six hours. Marx called this <b>surplus value</b>.')
},[
  'This is a simplified example from Marx’s theory. Each hour adds the same amount of new value. The day’s wage buys the worker’s time for the whole shift, and the employer pays the agreed amount.',
  'We have already accounted for cotton and wear on the machinery. In Marx’s account, surplus value is the source of profit, rent and interest. It differs from the profit on a company’s accounts.',
  'Keep the wage and the hourly output the same. What happens if the workers win their demand for a ten-hour day?'
], 'value hours marx');

slide(analysisSection,'The 10-hour day','mill','ten',{
  ...wages, secondHalf:'<b>4 hours</b>Surplus value',
  ...answer(
    'The weavers win a shorter day at the same wage. The owner now gets <b>four hours</b> of surplus instead of six.',
    'The owner still controls the mill. A faster loom could make up for the lost hours.')
},[
  'The first six hours stay exactly where they were. Only the red part shrinks. It loses a third of its length. This is why a change to the working day can be so contentious.',
  'The workers have gained time. The owner still decides what to do with the mill and could buy a machine that produces more cloth per hour.'
], 'hours value');

slide(analysisSection,'When mills make too much','mill','many',{
  exhibit:shift.exhibit,
  ...answer(
    'A faster loom cuts one mill’s costs. If every mill follows suit, the industry may make more cloth than it can sell. Marx called this <b>overproduction</b>.',
    'Larger firms can buy up failing mills. Marx thought these crises would concentrate ownership and push workers to organize.')
},[
  'A shortage of paying customers can coexist with plenty of people who still need clothes. Marx called this overproduction. A mill might cut jobs even though its workers are more productive than ever.',
  'This is much of what Marxism tries to explain. Who controls production? How do their decisions affect workers? Why can a growing economy be unstable?',
  'Marx expected workers eventually to overturn capitalism. Even before he wrote about it, some people had tried to organize work differently.'
], 'manifesto capital marx');

const change = 'Social ownership';
const ledger = (owner,sale,decision) => ({
  exhibit:picture('spinning','Workers and machinery in a cotton mill'), labels: '<span>Who owns the mill?</span><span>How is cloth sold?</span><span></span>',
  question:'Who sets pay?',
  owner, sale, decision
});
const cooperative = ledger('The workers','On the market','The members together');
const privateMill = ledger('Private shareholders','On the market','Managers and unions');

slide(change,'Who should own the mill?','ownership','cooperative',{
  ...cooperative,
  ...answer(
    '<b>Marx argued for common ownership.</b> If the weavers owned the mill, they could use faster looms to shorten their shifts.',
    '<b>Socialism</b> means workers or the public control the main resources used to produce goods. A cooperative is one way to do that.')
},[
  'Marxism explains how control over production gives owners power. Social ownership was Marx’s answer to that problem. Here is one possible form, a worker cooperative. The mill can still compete with other mills for customers. A market answers how cloth gets sold. Ownership answers who has the final say over the enterprise.',
  'One cooperative inside a capitalist economy does not make the entire economy socialist. The larger question is how widely that kind of control extends.'
], 'social property');

slide(change,'Socialism before Marx','ownership','owen',{
  ...cooperative, exhibit:picture('owen','Robert Owen’s proposed cooperative community'),
  ...answer(
    'In 1825, <b>Robert Owen</b> bought New Harmony, Indiana, to build a cooperative community. Karl Marx was six.',
    'Owen hoped others would follow his example. Marx doubted that owners would give up power voluntarily.')
},[
  'The illustration shows a plan for a cooperative community. The three lines below it still describe our example mill. Owen was trying to change life across a whole community. Charles Fourier and Henri de Saint-Simon also proposed alternatives to industrial capitalism.',
  'Marx and Engels shared their concern about poverty. They wanted to explain where workers might find the power to change who owned industry. Engels called their approach scientific socialism.',
  'Marx spent much more time examining capitalism than describing the daily decisions of a future society. Socialists who agreed with him could still disagree about how to get there.'
], 'harmony owen marx social');

// The two alternatives stay in the header throughout the comparison.
slide(change,'Revolution or reform?','debate','method',{
  revolution:picture('lenin','Vladimir Lenin')+'<strong>Revolution</strong>',
  reform:picture('bernstein','Eduard Bernstein')+'<strong>Reform</strong>',
  left:'<b>Vladimir Lenin</b> believed the state would defend the owners. Workers would have to overthrow it and build a new government.',
  right:'<b>Eduard Bernstein</b> saw workers winning shorter hours and the vote. He argued that unions and elected governments could gradually change who held power.'
},[
  'Both men sought socialism. Their immediate disagreement was over whether workers could use existing institutions to achieve it.',
  'Lenin thought owners would resist by force. Marx used the phrase dictatorship of the proletariat for a period of working-class rule. Lenin’s party would later claim to exercise that authority on workers’ behalf.',
  'Rosa Luxemburg also believed a revolution was necessary. She valued everyday reforms but doubted they could add up to socialism. Revolutionaries themselves disagreed over party power.',
  'Suppose the revolution succeeds. What did Lenin expect to happen next?'
], 'rosa ed lenin transition');

const phases='Socialism and communism';
const phaseLabels = { rowNames: '<span>Ownership</span><span>Getting a shirt</span><span>The state</span>' };
const lower = {
  exhibit:picture('speech','Lenin addressing a crowd in Moscow, 1920'),
  ...phaseLabels, leftName:'Socialism', leftOwner:'Society as a whole',
  leftGoods:'Your share depends on the work you contribute.',
  leftState:'Public authorities enforce the rules for sharing goods.'
};
const higher = {
  rightName:'Communism', rightOwner:'Society as a whole',
  rightGoods:'You get a shirt when you need one, without paying.',
  rightState:'Class divisions disappear. The state withers away.'
};
slide(phases,'Lenin’s definition of socialism','comparison','lower',{
  ...lower, rightName:'Capitalism',rightOwner:'Private shareholders',
  rightGoods:'You spend your wages in a shop.', rightState:'The law protects private ownership of the mill.',
  intro:'Marx described two phases of a society that owns its mills in common. Lenin called the first phase <b>socialism</b>. People would receive goods according to their work.',
},[
  'In his 1875 Critique of the Gotha Programme, Marx called both phases communist society. Lenin popularized this use of socialism for the lower phase in The State and Revolution in 1917. Many socialists use the word more broadly.',
  'Society first sets aside resources for shared needs, including people who cannot work. Marx imagined certificates recording contributions. Later socialist governments used wages and money.',
  'A person can still own the shirt they wear. Common ownership concerns the mills and equipment.'
], 'gotha lenin property');

slide(phases,'What changes under communism?','comparison','higher',{
  ...lower,...higher, intro:'The mills already belong to everyone. Marx imagined a time when people could take what they <b>need</b>, regardless of how much work they can do.'
},[
  'Look at the first row. The ownership is identical. Now look at the shirt. Suppose two people have done the same amount of work but one has growing children. Their households need different amounts of clothing.',
  'Marx wrote, “From each according to his ability, to each according to his needs!” With class divisions gone, a state enforcing one class’s power over another would no longer have a purpose. People would still need to coordinate production.'
], 'gotha engels lenin');

slide(phases,'Was the Soviet Union communist?','comparison','ussr',{
  ...phaseLabels,...higher, exhibit:lower.exhibit, intro:'A <b>Communist Party</b> ran a state it called socialist. Soviet leaders saw communism as a future goal. No country has reached Marx’s stateless ideal.',
  leftName:'The Soviet Union',leftOwner:'Mainly the state',
  leftGoods:'You spend your wages in a shop.',
  leftState:'The party directs the economy through the state.'
},[
  'Historians often use communist to identify a ruling party. That makes sense when talking about Soviet politics. A different question is whether daily life matched the higher phase Marx described.',
  'The full name was the Union of Soviet Socialist Republics. Its 1977 constitution treated communism as a goal. Party rule and a society without a state are clearly different things.',
  'If time is short, skip to the reform argument. Otherwise, ask why the state gained power under a party that said it would eventually disappear.'
], 'ussr loc gotha lenin');

const cases='The Soviet Union and China';
const soviet = {
  exhibit:picture('dam','Construction of the Dnieper hydroelectric station in 1931'),
  rowNames:'<span>Ownership</span><span>Production</span><span>Political power</span>',
  leftName:'The Soviet Union', leftOwner:'Mainly the state',
  leftGoods:'State planners set production targets.', leftState:'One ruling party'
};
slide(cases,'Soviet state power under Stalin','comparison','soviet',{
  ...soviet, rightName:higher.rightName,rightOwner:higher.rightOwner,
  rightGoods:'People organize production around shared needs.',rightState:'No ruling class or coercive state',
  intro:'Lenin’s party took power in 1917 in a largely rural Russia. Under Stalin, party officials controlled jobs, food and investment. The state grew <b>more powerful</b>.',

},[
  'Marx often drew on industrial Britain. Russia had important industrial centres but a largely rural population. Marx and Engels had also considered a Russian route through village communes, conditional on revolution elsewhere.',
  'Lenin had argued for a disciplined vanguard of professional revolutionaries before 1917. The Bolsheviks seized power amid war. Under Stalin, forced industrialization, collectivization and repression deepened central control.',
  'The party controlled appointments to key posts through the nomenklatura system. This made officials dependent on the party. Compare this with the expectation that the state would wither away.'
], 'russia preface vanguard loc ussr');
slide(cases,'China’s market reforms','comparison','china',{
  ...soviet, exhibit:picture('china','Shanghai skyline'), rightName:'China after 1978',rightOwner:'The state and private firms',
  rightGoods:'Firms respond to buyers as well as state policy.',rightState:'One ruling party',
  intro:'After Mao’s collectivization, reforms under Deng Xiaoping allowed private firms and foreign investment. The Communist Party kept political control.'
},[
  'Mao made peasant mobilization central to the revolution. The Great Leap Forward pushed collectivization to disastrous extremes. The later Cultural Revolution was a separate struggle over politics and authority.',
  'Reform began in the countryside. Households gained greater control of production. Foreign trade and stock markets later expanded. The state retained control of strategic industries.',
  'China calls this a socialist market economy. Some analysts call it state capitalism. Compare the rows. One-party rule can persist under very different systems of ownership and exchange.'
], 'mao great china prc loc');

const reform='Reform and ownership';
slide(reform,'Democratic socialism','ownership','workers',{
  ...cooperative,
  ...answer(
    'Bernstein’s alternative was to win power through elections and unions. Democratic socialists would use it to put firms under <b>worker or public control</b>.',
    'A government could help weavers buy the mill together. They could still compete for customers.')
},[
  'Return to the other answer to our original dispute. Instead of seizing the state, workers win elections. Think back to the cooperative we saw earlier. Its members could hire a manager, vote to replace the manager and decide what to do with the surplus.',
  'Democratic socialists differ over the balance between cooperatives, public ownership and planning. What unites them here is the aim of extending democratic control into the economy.',
  'Suppose the workers get a different offer. They could win a union contract, better pay and guaranteed healthcare while the shareholders keep the mill. Would that be enough?'
], 'social ed democracy');

slide(reform,'Social democracy','ownership','bargain',{
  ...privateMill,
  ...answer(
    'Social democrats accept <b>private ownership</b>. Workers can bargain for better pay while shareholders keep the mill.',
    'Taxes can fund healthcare and education for everyone. Does that make a country socialist?')
},[
  'Notice which lines changed. In this version the original shareholders keep their shares. The union now negotiates with management. The mill still sells its cloth on the same market.',
  'In everyday politics these movements overlap. Both can campaign for universal healthcare. A useful way to distinguish their goals is to ask whether they would still want to change ownership once those reforms succeed.'
], 'democracy social spd');

slide(reform,'Is Sweden socialist?','ownership','sweden',{
  ...privateMill,
  question:'Who funds healthcare?',
  decision:'Taxpayers', exhibit:picture('sweden','Stockholm waterfront'),
  ...answer(
    'Sweden combines tax-funded healthcare and strong unions with private firms such as Spotify.',
    'It has a <b>mixed market economy</b>. Sharing healthcare costs leaves the ownership of firms unchanged.')
},[
  'The mill is still our example. Imagine its employees getting medical treatment through the public system. They have more security if they fall ill. Their employer has exactly the same shareholders as before.',
  'Denmark and Norway also combine public services with private firms. The Nordic countries differ in how much the state owns. Large welfare budgets alone cannot tell you who controls production.'
], 'nordic welfare spotify social');

const germany='Germany’s market economy';
slide(germany,'The SPD embraces markets','ownership','spd',{
  ...privateMill, sale:'Firms compete on price', exhibit:picture('looms','A textile mill'), date:'1959',
  ...answer(
    'In 1959, Germany’s Social Democratic Party (SPD) endorsed competition as a way to limit corporate power. Where it failed, public ownership remained an option.',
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
    'Ludwig Erhard believed competition would make goods cheaper. If mills fixed prices together, customers would lose that benefit.',
    'In his <b>social market economy</b> (Soziale Marktwirtschaft), the state enforces competition and provides a safety net.'),
  exhibit:picture('erhard','Ludwig Erhard'),
  book:'<strong lang="de">Wohlstand<br>für alle</strong><span>Prosperity for all</span><small>Ludwig Erhard, 1957</small>'
},[
  'The German term is Soziale Marktwirtschaft. Alfred Müller-Armack coined it. Ludwig Erhard made it central to postwar economic policy. He described the goal as Wohlstand für alle, prosperity for all.',
  'Ordoliberals such as Walter Eucken worried about both private cartels and state control over production. They wanted the state to protect the conditions for open competition. Germans call that Ordnungspolitik.',
  'Subsidiarity favours help close to the person where possible. Market conformity means arranging support in ways that preserve price incentives. What if prices fall and a family still can’t afford a shirt?'
], 'kas erhard');

const policyLeft = 'Social democracy';
const policyRight = 'Social market economy';
slide(germany,'What if a shirt is still too expensive?','comparison','policy',{
  exhibit:picture('mechanic','A worker adjusting a steam pump'), intro:'A shirt can cost too much because mills keep prices high or because a family earns too little. Germany tackles both problems.',
  rowNames:'<span>First question</span><span>What could help?</span><span>What stays the same?</span>',
  leftName:policyLeft, rightName:policyRight,
  leftOwner:'Is the family earning enough?',rightOwner:'Are the mills fixing prices?',
  leftGoods:'Strengthen wage bargaining or increase family benefits.',rightGoods:'Break up cartels and let new firms compete.',
  leftState:'The mill can stay private.',rightState:'The mill can stay private.'
},[
  'A family can face both problems. Breaking a cartel may make shirts cheaper. A household that has lost an income may still need help.',
  'Social democrats also oppose cartels. Supporters of the social market economy also support social protection. West Germany’s institutions reflect contributions from both traditions.',
  'The SPD came from the labour movement. Its emphasis on bargaining and redistribution helps explain why a social democrat might look first at income. Erhard’s starting point was economic liberalism and effective competition.'
], 'spd kas erhard democracy');

const matrix = [
  ['','Marxism','Socialism','Communism',policyLeft,policyRight],
  ['Main idea','An explanation of capitalism','Social control of production','Marx’s higher phase','Markets with broad social rights','Erhard’s competitive order'],
  ['Ownership','Asks who holds power','Workers or the public','Everyone in common','Mostly private','Mostly private'],
  ['Distribution','Explains markets and crises','Markets or planning','By need, without money','Markets and public services','Competitive prices'],
  ['The state','Often protects the ruling class','Its role varies by model','It withers away','Regulates and redistributes','Stops cartels and provides a safety net'],
  ['Central concern','Conflict between classes','Who controls production','Meeting everyone’s needs','Sharing gains and risks','Prosperity through competition']
];
slide('Comparison','Five views of ownership','matrix','all',{
  summary:`<table>${matrix.map((row,i)=>'<tr>'+row.map((cell,j)=>!i||!j?`<th scope="${i?'row':'col'}">${cell}</th>`:`<td>${cell}</td>`).join('')+'</tr>').join('')}</table>`,

},[
  'Start with the highlighted row. Marxism asks how ownership gives people power. Socialism puts production under social control. Marx’s higher phase of communism adds distribution by need in a classless society.',
  'The two columns on the right accept a large private sector. Think of the shirt. Is the family’s pay too low, or are the mills keeping prices high?',
  'Think back to the weaver. We can now distinguish ownership from changes to hours, wages or public services.'
], 'marx social democracy gotha lenin spd kas');

slide('Conclusion','Who decides what happens next?', 'end','return',{
  ...factory,
  explanation:'<p>A shorter shift gives the weavers time. Public healthcare gives them security when they get sick.</p><p>Owning the mill gives them <b>the final say</b>. With a faster loom, would they make more cloth or go home earlier?</p>'

},[
  'At the beginning we asked what would make it possible to leave at six instead of eight. Now imagine the weavers voting on a new loom. Do they make more cloth, or do they use the time they save to go home earlier?',
  'Marxism explains why ownership gives people power. Socialists want that power to rest with workers or the public. In Marx’s higher communism, classes and the state disappear.',
  'If the factory stays private, there are still big choices to make. Erhard wanted competition to spread prosperity. Social democrats wanted bargaining power and public services to spread it further. A country can use both.'
], 'marx social gotha kas spd');
