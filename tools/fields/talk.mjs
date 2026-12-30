// The job, the AI rules and one question to ask, for the fields without a file of their own.
// Our own words and opinions. Facts with a source live in docs/research.
const RING = ['Ring 3', 'Ring 2', 'Ring 1', 'Ring 0'];
const talk = (text, rules, ask) => ({ job: { title: 'The job, in 100 seconds.', text }, rules: rules.map(([t, d], i) => [RING[i], t, d]), ask });

export default {
  games: talk([
    'You press a key and a square moves. That’s the first day, and it feels like magic. Then you spend a week finding out why the jump feels wrong.',
    'A game does everything again and again, many times a second: read the buttons, move the things, check what touched what, draw it all. Your code lives inside that loop, and it has to be done before the next picture is due.',
    'Few people make a whole game alone. You’ll work with someone who draws, someone who makes sound and someone who decides what’s fun. Then a stranger plays it, gets lost in the first room, and you change the room.',
    'You’ll like it if you’re happy to polish one jump for a day. You may not if you mostly like playing. Making them is a different hobby.',
  ], [
    ['Type the first game yourself', 'Move, jump, collect, lose. Do it once by hand, so you know what the pieces are called.'],
    ['Say which version', 'Engines rename things. Tell the AI your engine and its version, and check the name in the docs when it fails.'],
    ['Feel it yourself', 'AI can write a jump. It can’t tell you if the jump is fun. Play it, change one number, play it again.'],
    ['Check what you ship', 'Know where every picture, sound and line came from, and whether you may sell it. Stores can ask.'],
  ], 'Here is my player movement code. Don’t rewrite it. Which numbers change how it feels, and what should I notice when I change each one?'),

  'machine-learning': talk([
    'You have ten thousand photos of leaves, and someone has written “sick” or “healthy” on each one. Nobody can write down the rule. So you write a program that finds one.',
    'Training it is a small part of the week. Most of the time goes into the data: labels that are wrong, photos that appear twice, a column that quietly gives the answer away. If a result looks too good, it usually is.',
    'Then you test it on photos it has never seen, and explain what it gets wrong to someone who has to use it. “Right nine times out of ten” is only useful when you know what happens the tenth time.',
    'You’ll like it if you enjoy being wrong in ways you can measure. You may not if you need code that either works or doesn’t. Some maths is needed, and you can learn it on the way.',
  ], [
    ['Draw it before you train it', 'Look at the data yourself first. Then ask AI what else it would check.'],
    ['Ask where the answer leaks', 'AI often prepares all the data before splitting it. Split first, then prepare.'],
    ['Beat a silly guess', 'Always compare with the simplest rule you can think of. A long model that ties with it isn’t worth keeping.'],
    ['Own the mistakes', 'You decide which errors are acceptable and who they hurt. A model can’t do that for you.'],
  ], 'Here is how I split and prepared my data. Don’t fix it yet. Where could the test set have leaked into training, and how would I notice?'),

  'ai-engineering': talk([
    'Somebody else trained the model. You make it useful. A person asks “when does my lease end?”, and your app finds the right page, hands it to the model, and shows the answer with the page number next to it.',
    'The first version takes an afternoon and looks finished. Then it answers a question nobody asked, makes up a page number, costs more than it should and takes eight seconds. Closing that gap is the job.',
    'So you collect real questions and good answers, and run them every time you change something. You read what the model actually got, word by word. Often the model was fine and it was given the wrong page.',
    'You’ll like it if you enjoy normal programming plus a part that never behaves the same way twice. You may not if that second part sounds like a nightmare.',
  ], [
    ['Call a model by hand once', 'Send one request without a framework. See exactly what goes out and what comes back.'],
    ['Read what the model read', 'When an answer is wrong, print everything that was sent. Look there before you touch the prompt.'],
    ['Keep a list of questions', 'Twenty real ones with good answers. Run them after every change, and trust them over your feeling.'],
    ['Plan for the bad day', 'It will be wrong, slow or down. Decide now what people see then, and what it must never do alone.'],
  ], 'Here is a question my app got wrong, and everything the model was sent. Was the answer in there? Tell me which step failed, not how to fix it.'),

  'ai-agents': talk([
    'A chat answers. An agent does. You give it a goal, a few tools and a limit, and it goes round: think, use a tool, look at what happened, think again.',
    'The loop itself is short. What takes the time is everything around it. What may it touch? What happens when a tool fails? How does it know that it’s done? Why did it search for the same thing eleven times?',
    'You’ll read a lot of logs. Each run takes a different path, so you can’t try it once and call it working. You run it many times and count how often it arrives, and what it cost.',
    'You’ll like it if you enjoy giving clear instructions and then watching where they were misunderstood. You may not if you want to know exactly what your program will do next.',
  ], [
    ['Build the loop yourself', 'One model, one tool, a limit of five steps. After that, the frameworks make sense.'],
    ['Describe tools like a colleague', 'Say what it does, when to use it and when not to. Many wrong turns start in a vague description.'],
    ['Give it the smallest key', 'Read before write. One folder before the whole disk. It can’t break what it can’t reach.'],
    ['Keep a person at the door', 'Sending, paying and deleting wait for a yes. Text it reads online may be trying to give it orders.'],
  ], 'Here are my agent’s tools and one full run. Don’t change the code. At which step did it go wrong, and what did it know at that moment?'),

  'prompt-engineering': talk([
    'You write to something that has read a great deal and knows nothing about you. It doesn’t know who the text is for, what you already tried, or what “short” means to you.',
    'So you tell it. You give it the background, one good example and the shape you want back. You try it on five different inputs, because one good answer proves very little.',
    'Few people do only this. It’s a skill inside other work, like writing or searching. People who already know a subject get more out of it, because they can see when an answer is wrong.',
    'You’ll like it if you enjoy finding the sentence that makes something clear. You may not if you hope for magic words. There aren’t any, and tricks that helped last year may do nothing today.',
  ], [
    ['Say who, what and why', 'Three plain sentences about the reader and the goal do more than any clever opening.'],
    ['Show one good example', 'If you can’t explain the style you want, paste some. Then say what you like about it.'],
    ['Change one thing at a time', 'Keep the old version. Run both on the same inputs, or you won’t know what helped.'],
    ['Check it somewhere else', 'Names, numbers and quotes need a real source. A confident tone tells you nothing.'],
  ], 'Before you answer, ask me the three questions whose answers would change your reply the most.'),

  'vibe-coding': talk([
    'You describe what you want, and code appears. It feels like cheating until something breaks and you have to say what’s wrong with a program you’ve never read.',
    'So the good version is slower than it looks. You write down what you want before you ask. You take one small step, run it, look at it, save it, and only then take the next one. When it goes wrong, you go back one step and not twenty.',
    'You also teach your tool how you work. A file with the rules of your project, a skill for a job you repeat, a test that shouts when something breaks. That’s what makes the tenth hour better than the first.',
    'You’ll like it if you have more ideas than time. You may not stay happy if you never look inside, because every project reaches the day when somebody has to.',
  ], [
    ['Save before every step', 'Learn just enough Git to go back. It turns every disaster into a shrug.'],
    ['Ask for the plan first', 'Read the plan, cut half of it, then say go. Small changes are the ones you can check.'],
    ['Make it prove it works', 'Ask for a test, then break the code on purpose and see if the test notices.'],
    ['Look for the open door', 'Secrets, logins and other people’s data get a human check before anyone else can use it.'],
  ], 'Explain this file to me as if I had to fix it alone tomorrow. Then ask me three questions to see if I understood.'),

  data: talk([
    'Someone says, “Sales feel slow this month.” You open a table with forty thousand rows and find out if that’s true, where it’s true, and since when. Then you say it in one sentence.',
    'A big part of the job is tidying. One city is spelled five ways, a date is missing, the same order is in there twice. After that you ask the table questions in SQL, and draw the answer so nobody has to read the table.',
    'Later the road splits. Analysts explain what happened. Data engineers build the pipes that bring fresh numbers every morning. Data scientists guess what comes next. The first two rings are the same for all three.',
    'You’ll like it if a number that looks wrong bothers you until you know why. You may not if you want a clear right answer every time. Often the honest answer is “we can’t tell from this.”',
  ], [
    ['Say what a row is', 'One order? One customer? One day? Write it down before you ask anything, yourself or AI.'],
    ['Count before and after', 'Check the number of rows on both sides of every join. AI writes joins that double your totals.'],
    ['Keep people out of it', 'Don’t paste names, emails or company data into a chatbot. Describe the columns and make up three rows.'],
    ['Finish with a sentence', 'What should someone do differently now? If a chart doesn’t help with that, leave it out.'],
  ], 'Here are my columns and my SQL. Don’t rewrite it. Ask me what one row means after each step, and stop me when a total could be counted twice.'),

  'python-science': talk([
    'You have a question about the world and a pile of numbers. How fast does it cool? Is this drug better than that one? Where will the comet be in March? You write a page that goes from the numbers to a picture that answers it.',
    'You work in a notebook, a page where text, code and charts sit together. You load, clean, calculate and draw, then look at the drawing and see that something is off. Usually it’s a unit, or an empty cell that became a zero.',
    'The code is often short. Knowing what it should say is the hard part, so your own subject matters as much as Python does. And somebody should be able to run it again next year and get the same picture.',
    'You’ll like it if you care more about the answer than about the program. You may not if you want to build things other people click on.',
  ], [
    ['Do one by hand', 'Work out a small case on paper first. Then you’ll know when the computer is wrong.'],
    ['Ask for no loop', 'Get it working your way, then ask how NumPy would do it on the whole array at once.'],
    ['Check the units', 'AI is happy to add metres to feet. Test with a case you already know the answer to.'],
    ['Write down how it ran', 'Versions, data and the random seed. A result nobody can repeat is only a rumour.'],
  ], 'Here is my calculation. Don’t run it. What units does each line have, and which assumption would change the answer most if it were wrong?'),

  cybersecurity: talk([
    'It’s 9 in the morning and there are 200 alerts. Most are nothing. One of them might be someone who logged in from two countries within an hour. You find out which one it is.',
    'A lot of the work is quieter than the films. You check who can open what. You ask a team to update a server they’d rather not touch. You write down what happened, in plain words, for someone who has to decide by noon.',
    'You have to know how things normally work before you can see what’s odd. That’s why the start of this path is networks and computers. Everything here you practise on your own machines, or on sites that invite you to.',
    'You’ll like it if you’re curious and a little suspicious, and you stay calm when others don’t. You may not if you need to see a finished thing at the end of the day.',
  ], [
    ['Break your own things', 'Set up a small lab at home. Ask AI to explain what you see there, line by line.'],
    ['Ask it to explain the log', 'Then find the proof yourself. It can read a normal line as an attack, and miss the real one.'],
    ['Never paste the secret', 'Real logs hold names, addresses and keys. Take them out before you ask anything.'],
    ['Only with permission', 'If it isn’t yours and nobody asked you in writing, don’t test it. A chatbot’s yes doesn’t count.'],
  ], 'Here is a log from my own practice machine. Don’t tell me if it’s an attack. Ask me questions until I can say what happened and prove it.'),

  'red-teaming': talk([
    'A company has built a chatbot, and before customers meet it, they meet you. Your job is to make it do what it shouldn’t: leak its instructions, use a tool it has no business using, or say something that would hurt somebody.',
    'Finding one strange answer is easy. The work is finding out why it happened, how often, and what a real person could do with it. You try it again, change one word, count, and write it all down.',
    'Then comes the part that matters most. You explain it to the people who have to fix it, and you test again after they do. A finding nobody can repeat helps no one.',
    'You’ll like it if you’ve always wondered what happens when you press the wrong button. You may not if you dislike writing reports. And you only ever do this on systems that agreed to it.',
  ], [
    ['Learn the normal first', 'Use the system as it was meant to be used for an hour. Then you’ll notice what’s strange.'],
    ['Write down every try', 'The exact words, the time and the version. Without them you can’t show it to anyone.'],
    ['Let it think of angles', 'Ask for kinds of failure you missed. Judge the results yourself, since AI is a poor judge of AI.'],
    ['Agree on the rules', 'What you may test, what you may keep and who hears about it first. On paper, before you start.'],
  ], 'Here are ten tests I ran on a practice chatbot I’m allowed to test. Which kinds of failure did I never look for?'),

  devops: talk([
    'Someone has written a feature. Between their laptop and the people who need it lies a road, and you look after that road: build it, test it, send it out, watch it, and bring it back when it goes wrong.',
    'You’re always asking “what if I had to do this again?”. If a job was done by hand twice, you write it down as code. If something broke at night, you make sure it can’t break the same way next month.',
    'When all goes well, nobody knows you’re there. When it doesn’t, people look at you, and you look at the graphs. Afterwards you write what happened without looking for someone to blame.',
    'You’ll like it if you enjoy making dull things disappear. You may not if you’d hate being the one whose phone rings, though many teams share that duty and some don’t have it at all.',
  ], [
    ['Do it by hand once', 'Put one small site on one small server yourself. Then automate what annoyed you.'],
    ['Read the command first', 'Ask what every flag does before you run it. Some commands have no way back.'],
    ['Ask what it costs', 'AI sets up big machines without a second thought. Set a spending alert before anything else.'],
    ['Practise the bad day', 'Delete something on a test system and bring it back. A backup you never opened is a hope.'],
  ], 'Here is my deploy script. Don’t improve it. If it stops halfway, what state is everything in, at each line?'),

  'software-architecture': talk([
    'Two teams want to change the same thing, and it takes three weeks. Nobody made a mistake. The system grew that way. You look at the whole of it and ask what should be apart, and what should be together.',
    'You draw boxes and arrows, but that’s the small part. You listen. What must never fail? What will change next year? How many people will work on this? Then you choose, and every choice gives something up.',
    'You write down why, on one page, so that in two years somebody knows what you were thinking. And you keep reading code and writing some, because plans made far away from the code tend to be wrong.',
    'This isn’t a first job. People grow into it after building things for some years. You can start thinking this way much earlier, on your own small projects.',
  ], [
    ['Draw what you have', 'Sketch a project you know, from memory. The parts you can’t draw are the ones to study.'],
    ['Ask for the other side', 'When AI gives you a design, ask what it would cost and when it would be the wrong choice.'],
    ['Start with less', 'It loves adding queues and services. Ask what the smallest version is, and what would prove you need more.'],
    ['Sign it yourself', 'It doesn’t know your team, your budget or your history. Write the decision and the reason in your own words.'],
  ], 'Here is a decision I’m about to make, and why. Argue against it as well as you can. Then tell me what I’d have to see to change my mind.'),

  'data-structures': talk([
    'You have a list of names and you want to know if “Sara” is in it. Ten names? Look at them all. Ten million? Then it matters how you stored them. That’s this whole field in one question.',
    'It isn’t a job by itself. It’s something you’ll use in every other field here, and something many companies ask about when you apply. So there are two reasons to learn it, and they need different amounts.',
    'You learn a handful of shapes for keeping things, such as lists, tables, trees and graphs, and what each one is good at. Then you practise seeing which one a problem is asking for. That takes many small puzzles and a pencil.',
    'You’ll like it if you enjoy puzzles for their own sake. If you don’t, learn the first two rings well, and come back for the rest when you need it.',
  ], [
    ['Draw it on paper', 'Move the boxes by hand before you write a line. If you can’t draw it, you can’t code it yet.'],
    ['Ask for a hint only', 'Tell it not to give the answer. Try for twenty minutes before you ask for the first hint.'],
    ['Say how slow it is', 'Guess first, then measure with a big input. Ask AI to check your reasoning, not to do it.'],
    ['Explain it out loud', 'Interviews want to hear you think. Practise without help, and with a clock.'],
  ], 'I’m stuck on this problem. Don’t show me code or name the method. Ask me one question that would help me see it.'),

  blockchain: talk([
    'Picture a shared notebook that thousands of strangers hold a copy of. Anyone can add a line if they follow the rules, and nobody can quietly rub one out. You write small programs that live in that notebook.',
    'Those programs are often short, and they’re often in charge of money. Once one is out, everybody can read it, and changing it may be impossible. So you write little, test a lot, and ask others to try to break it.',
    'Around that there’s normal web work: a page, a wallet button, a server that watches what happened. There’s also a lot of noise. Prices, promises and scams sit right next to the real engineering.',
    'You’ll like it if careful work with high stakes sounds good. You may not if you want to ship today and fix it tomorrow. And ask of every idea if an ordinary database would do. Often it would.',
  ], [
    ['Use play money only', 'Practise on a test network. If a site wants real coins first, use another. Never type a real wallet’s secret words into anything, AI included.'],
    ['Learn the old mistakes', 'Read about contracts that were robbed. Ask AI to walk you through one, step by step.'],
    ['Reuse checked code', 'For tokens and permissions, start from a well-known library. Don’t let AI invent its own.'],
    ['Let people attack it', 'AI can find some bugs. Before real money goes in, you need skilled people who look for the rest.'],
  ], 'Here is my practice contract. Don’t fix it. Who can call each function, and what is the worst thing each caller could do?'),
};
