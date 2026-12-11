const DECKS = [
{id:"water",emoji:"☕",name:"Water Cooler",desc:"Safe, light, 30-second office chat. Say these out loud as written.",cards:[
"What's the highlight of your week so far?",
"Any plans for the weekend, or keeping it open?",
"How was your weekend — anything worth repeating?",
"Are you a morning person, or is this coffee doing all the work?",
"What are you working on at the moment that you're actually enjoying?",
"Busy week or a calm one for you?",
"Have you taken any holiday yet this year, or still saving it up?",
"If you could block one afternoon this week for anything, what would you do with it?",
"What's your go-to lunch around here? I need new ideas.",
"Watched anything good lately? I've finished everything.",
"Are you reading anything at the moment?",
"What podcast are you into these days?",
"How do you usually get to the office — bike, car, train?",
"What's your commute like? Mine's been an adventure lately.",
"Any good coffee spots near here I should know about?",
"Is it just me, or is this week flying by?",
"What did you get up to last night — anything fun?",
"Got anything fun coming up this month?",
"How's your team doing with the latest reorg — I mean, the weather?",
"What's the best thing you've eaten this week?",
"Do you cook much, or is dinner more of a survival exercise?",
"Any trips planned, or dreaming about one?",
"Where did you go on your last holiday? Would you go back?",
"What's your ideal Friday evening after a long week?",
"Do you have any pets? I feel like I'd know if you did.",
"How long have you been at the company now?",
"What did you do before you joined here?",
"What's a small thing that made your day better recently?",
"Is your calendar as brutal as mine this week?",
"Do you prefer working from home or coming in? I keep changing my mind.",
"What's your home-office setup like — proper desk or kitchen-table chic?",
"Any shows you're saving up to binge?",
"Seen any good films lately, in the cinema or at home?",
"What music do you put on when you need to focus?",
"Are you a tea or coffee person? And how do you take it?",
"What's the strangest meeting you've had this week — no names needed?",
"Did you catch the game last night — or do you follow anything at all?",
"Do you play any sports, or watch more than play, like me?",
"What time do you usually wrap up? I'm trying to be better about it.",
"How do you spend your lunch breaks — walk, food, or emails, sadly?",
"What did you want to be when you were a kid? Did any of it survive?",
"What's your favourite season, honestly?",
"This weather — are you a fan, or counting the days until it changes?",
"Any weekend markets or spots around town you'd recommend?",
"What's one app you couldn't get through the workday without?",
"Are you more of a to-do-list person or a keep-it-in-your-head person?",
"What's your trick for the afternoon energy dip?",
"Do you take actual breaks, or just switch tabs like the rest of us?",
"Is your desk plant surviving? Mine is on life support.",
"What's the last thing you bought that turned out to be worth it?",
"Have you tried that new lunch place yet? Worth it?",
"Big plans for the summer, or playing it by ear?",
"What are the holidays looking like for you this year?",
"Are you a plan-every-detail traveller or a book-it-last-minute one?",
"What's the best work snack? I'm conducting serious research.",
"Do you have a favourite spot in the office, or is that a weird question?",
"How's your week looking — front-loaded or back-loaded?",
"What's one meeting you'd delete from your calendar forever if you could?",
"What's the first thing you do when you get home from work?",
"Any hobbies keeping you sane at the moment?",
"Learned anything new lately — work or otherwise?",
"Are you going to the office event next week? Talked into it or actually keen?",
"What's your unpopular opinion about office life?",
"Do you listen to anything on your commute, or enjoy the silence?",
"What would you do with a surprise day off tomorrow?",
"If lunch was on the company today, where would you take the team?",
"How do you celebrate finishing a big project — or do you just start the next one?",
"What's one tool or shortcut here that took you way too long to discover?",
"Which do you dread more: Monday morning or Sunday evening?",
"If you could work from anywhere for a month, where would you set up?"
]},
{id:"party",emoji:"🥂",name:"Company Party",desc:"Colleagues after hours. More personal, still HR-safe.",cards:[
"So what do you actually do when you're not doing this?",
"What's the story of how you ended up at this company?",
"If you weren't in this field at all, what do you think you'd be doing?",
"What's the best job you ever had before this one — and what made it great?",
"What was your very first job? Everyone has a good first-job story.",
"What's something about your role that people always get wrong?",
"Who here do you work with the most — and how did that start?",
"What's been your favourite project since you joined?",
"What's the funniest thing that's happened to you at work — here or anywhere?",
"Be honest: did you come for the party or the free food?",
"What's your move at parties — mingle, anchor one conversation, or guard the snacks?",
"Where are you from originally? I don't think I ever asked.",
"How did you end up living where you live now?",
"What do the people you live with think you actually do all day?",
"What's your favourite thing about the town or neighbourhood you live in?",
"What's a hobby you're into that would surprise people here?",
"What did you spend far too much money on recently, with zero regrets?",
"What's your karaoke song — hypothetically, of course?",
"Are you a dancer at these things, or more of a perimeter strategist?",
"What's the best concert or show you've ever been to?",
"What's your comfort film — the one you can always rewatch?",
"What were you like at school? I'm getting a specific vibe.",
"What did you study, and do you actually use any of it?",
"If you could instantly master any skill, what would you pick?",
"What's the most spontaneous thing you've done in the last year?",
"What's your favourite way to waste a Sunday?",
"Beach holiday, city trip, or mountains — what's your type?",
"What's the best trip you've ever taken?",
"Where's somewhere you've always wanted to go but haven't yet?",
"If the company sent you to any office in the world for a month, where would you go?",
"What's your hidden talent? Everyone has one, don't deny it.",
"What's a food you could eat every day and never get tired of?",
"Are you a cook, a baker, or a professional orderer?",
"What's your drink of choice when it's not an open bar?",
"What was your childhood dream job — and what's the closest you got?",
"Who was your first celebrity crush? No judgement, only judgement.",
"What's the last thing that made you laugh way too hard?",
"What's your most controversial food opinion?",
"Cats, dogs, both, or plants only?",
"Tell me about your pet — I can tell you want to.",
"What do you do to switch off after a rough week?",
"What's on your bucket list that you're actually going to do?",
"If you won the lottery tomorrow, would you be at work on Monday?",
"What would your out-of-office say if you could be completely honest?",
"What's a small luxury you'll always pay for?",
"What's the best piece of career advice you ever got?",
"Who's the best boss you ever had, and what made them good?",
"What's a skill from an old job that weirdly still helps you?",
"What's your favourite failure — the one that turned out to matter?",
"If you had to give a talk with zero preparation, what topic could you handle?",
"What's the nerdiest thing about you?",
"What game — board, video, or card — could you play all night?",
"What's your favourite family tradition, from childhood or now?",
"What's the best gift you've ever given someone?",
"Do you have a signature dish? What's the story behind it?",
"What's one thing you're really looking forward to this year?",
"What would you do with a whole month off, no obligations?",
"What's the best decision you've made in the last five years?",
"What's your favourite time of day, and what do you do with it?",
"What always cheers you up, without fail?",
"What's the most beautiful place you've ever been?",
"Would you rather live one year abroad or take one year off at home?",
"What's a trend you refuse to participate in?",
"What's the oldest thing you own and still use?",
"If they made a film about this company, who plays you?",
"What's your prediction: where is this industry in ten years?",
"What's one thing this company gets really right?",
"If you could add one perk to this job, what would it be?",
"What would you title this chapter of your life?",
"Right — best story from a previous company party. Go."
]},
{id:"dog",emoji:"🐕",name:"Dog Walk & Neighbours",desc:"Strangers outdoors, park benches, the same faces every morning.",cards:[
"How old is yours? They've got so much energy.",
"What's their name? There has to be a story behind it.",
"Is that a rescue, or did you have them from a puppy?",
"What breed is that? I've been trying to guess for two blocks.",
"How did you two find each other?",
"Is this the usual route, or are you exploring today?",
"Do they always greet everyone like this, or are we special?",
"What time do you usually walk? I feel like I've seen you around.",
"Any good vets around here you'd recommend?",
"Where do you take them when they need a proper run?",
"Do they get along with other dogs, or is it complicated?",
"What's the naughtiest thing yours has ever done?",
"Does yours also lose their mind at delivery vans, or just mine?",
"What do they absolutely refuse to do, no matter what?",
"Is yours food-motivated or praise-motivated? Mine can be bought instantly.",
"How do they handle the rain? Mine acts personally offended.",
"Puppy phase or senior years — which is harder, honestly?",
"Do you ever wonder what they think we do all day?",
"Have you lived around here long?",
"How long have you been in the neighbourhood? We're on year three.",
"What do you like most about living here?",
"Any good spots around here for coffee while they nap under the table?",
"Which restaurants around here actually welcome dogs?",
"Have you tried the new place on the corner yet?",
"Do you know what they're building over there? I keep guessing.",
"Is the market on this weekend, do you know?",
"Where does everyone around here escape to in summer?",
"This park at this hour is the best-kept secret, isn't it?",
"Do you know if there's a decent groomer nearby?",
"Have you done any training classes around here? Worth it?",
"Are you also counting down to spring, or do you like this season?",
"Beautiful morning, right? Days like this make the early alarm worth it.",
"Did you get caught in that rain yesterday? We got soaked.",
"Do they know the word walk? Ours has learned to spell it, I swear.",
"Does yours sleep on the bed? Be honest.",
"What's their favourite toy that they've completely destroyed?",
"If your dog could talk for one hour, what would you ask?",
"What would your dog say is your most annoying habit?",
"Do you think they actually like each other, or are they just being polite?",
"What's the longest walk you've ever done together?",
"Do you take them on holiday, or does someone spoil them at home?",
"Have you travelled with them? How did that go?",
"What's the best thing about coming home to a dog?",
"Were you always a dog person, or did someone convert you?",
"Did you grow up with pets?",
"What's one thing you wish you'd known before getting a dog?",
"Would you ever get a second one, or is one a full-time job?",
"How do they handle fireworks season? Ours needs a bunker.",
"What do they do that still makes you laugh every single time?",
"Is it just me, or do you start talking like your dog is answering?",
"They clearly run the household, right? Same here.",
"What's their morning routine? Ours has a whole ceremony.",
"Big dog energy in a small dog, or the other way around?",
"Do you two have a favourite bench or spot?",
"If they had a job, what would it be? Ours would be in security, badly.",
"What's the weirdest thing yours has ever eaten?",
"Do they watch TV? Ours has opinions about nature documentaries.",
"How does yours feel about cats? Ours is scared of one specific cat.",
"What made you pick this neighbourhood?",
"Honestly, hasn't the dog introduced you to more neighbours than anything else?"
]},
{id:"ice",emoji:"👋",name:"Icebreakers",desc:"Brand-new faces, anywhere. Zero-risk openers that go somewhere.",cards:[
"How do you know people here — or are you bravely flying solo too?",
"What brings you here today?",
"Is this your first time at one of these?",
"I'm terrible at openings, so I'll just ask: how's your evening going?",
"I don't think we've met — I'm the one who always stands near the food.",
"How's your day been, on a scale from Monday to Friday?",
"What's keeping you busy these days?",
"Are you local, or did you travel in for this?",
"How was getting here? The traffic had opinions today.",
"What's the best thing that's happened to you this week?",
"Working on anything exciting at the moment — work or otherwise?",
"What do you do — and more importantly, do you like it?",
"What would you be doing right now if you weren't here?",
"What's your connection to this place?",
"Have you tried the food yet? What should I not miss?",
"What's good here? You look like someone with reliable taste.",
"So what's your story? Give me the two-minute version.",
"What's something you're looking forward to right now?",
"Any recommendations for around here? I never know the good spots.",
"What's the last great thing you watched, read, or listened to?",
"I need a new show — what have you got?",
"What's your favourite thing to do around this city?",
"Where are you from? And what should everyone know about it?",
"How long have you lived here? What keeps you around?",
"If I visited your hometown for one day, what should I do?",
"What languages do you speak? I'm always jealous of collectors.",
"What did you do last weekend? I need ideas for the next one.",
"What's your ideal Saturday, start to finish?",
"Are you a planner or a wing-it person?",
"Early bird or night owl — and has it ever changed?",
"What's your current obsession? Everyone has one.",
"What hobby have you picked up as an adult?",
"What's something you've always wanted to try but haven't yet?",
"Learned anything interesting lately? I collect random facts.",
"What's the most interesting thing in your pockets or bag right now?",
"What was the highlight of your year so far?",
"Got any trips coming up?",
"What's the best place you've ever travelled to?",
"Mountains, sea, or city — where do you recharge?",
"If you could teleport anywhere for the next two hours, where are you going?",
"What's your favourite meal of the day, and what does the perfect version look like?",
"Sweet or savoury? This determines everything.",
"What's your coffee order? I judge no one, mostly.",
"What food could you talk about for ten straight minutes?",
"What's the best meal you've had this month?",
"Do you cook? What's your signature move?",
"What's a small thing that instantly improves your day?",
"What's your favourite season, and what's the first thing you do when it arrives?",
"Do you have any pets? Photos are mandatory if yes.",
"What sport or activity do you do — or watch religiously?",
"Have you ever run a race, done a big hike, anything like that?",
"What's the most beautiful place within an hour of here?",
"If you had a free afternoon tomorrow, no obligations — what would you do?",
"What's your favourite way to spend time offline?",
"What's the best purchase you've made this year?",
"iPhone or Android — and are you willing to defend it?",
"What was your first concert?",
"What music are you listening to lately? I need to escape my algorithm.",
"What's a film you can quote way too much of?",
"What's your favourite board game or party game?",
"Would you rather never queue again or never lose your keys again?",
"What's the best piece of trivia you know?",
"What's your most useless skill? I'll trade you mine.",
"If your friends described you in three words, what would they say?",
"Who's the most interesting person you've met this year?",
"What's the nicest thing a stranger has ever done for you?",
"What's a compliment you received that you still remember?",
"What are you weirdly good at?",
"What's one thing you could give a surprisingly passionate speech about?",
"Okay, important one: what's your go-to karaoke song?"
]},
{id:"casual",emoji:"🍻",name:"Casual Hangs",desc:"Acquaintances, low stakes, good energy. Keep it rolling.",cards:[
"What's your most re-told story? Tell it again.",
"What's the most embarrassing thing you'll admit to in public?",
"What's your best terrible joke?",
"What's the last photo you took that you actually love?",
"Show me the last thing that made you laugh in your camera roll.",
"What's the best money you've spent this year under fifty euros?",
"What's your guilty-pleasure show? We won't tell anyone.",
"What song do you secretly love that would ruin your image?",
"What's your most-played song this year, do you think?",
"What was your teenage music phase? Mine left permanent damage.",
"What did your teenage bedroom walls look like?",
"What's a fashion choice from your past that haunts you?",
"What's the worst haircut you've ever had? Photographic evidence?",
"What slang did you use growing up that nobody says anymore?",
"What was your first screen name or email address? Be brave.",
"What's the pettiest hill you'll die on?",
"What's your most irrational fear?",
"What's a totally normal thing you're weirdly bad at?",
"What's a skill you faked until it became real?",
"What's the laziest thing you've done that actually worked out?",
"What's your best life hack that sounds fake but isn't?",
"What's the best thing you've found second-hand or on sale?",
"What food do you refuse to share, even with people you love?",
"Pineapple on pizza: settle this once and for all.",
"What's the best sandwich, objectively?",
"What snack combination do you swear by that sounds disgusting?",
"What's your 3am airport meal of choice?",
"What restaurant do you miss that no longer exists?",
"What's the most overrated tourist attraction you've been to?",
"What's the most underrated city you've visited?",
"What's your best travel disaster story? The worse, the better.",
"What's the strangest place you've ever slept?",
"What's the longest you've gone without your phone, on purpose?",
"What app do you waste the most time on? Screen time doesn't lie.",
"What's the most niche YouTube rabbit hole you've fallen into?",
"What's your favourite meme of all time?",
"What's the strangest thing you've ever googled at 2am?",
"What's the best thing the internet has taught you to do?",
"What's your favourite word in any language?",
"What's the best nickname you've ever had — or given?",
"What game did you play way too much of at some point in life?",
"Arcade, board games, or video games — pick your fighter.",
"What's your favourite way to procrastinate?",
"What's your weirdest habit that you'll actually admit to?",
"What's something everyone loves that you just don't get?",
"What's something you loved as a kid that completely holds up?",
"What cartoon or show shaped your entire personality?",
"Who was your childhood hero?",
"What's the first film you remember seeing in a cinema?",
"What's the best live event you've ever been to — sport, music, anything?",
"If you had a walk-on song, what would it be?",
"What would the title of your autobiography be?",
"What would your villain origin story be?",
"What's your red flag? Everyone has at least one, be honest.",
"What's your green flag — the underrated good thing about you?",
"What's the best compliment you've ever received from a stranger?",
"What's your party trick? And can we see it?",
"Have you ever won anything? Raffles and arguments count.",
"What's the closest you've come to being famous?",
"What's your brush-with-celebrity story?"
]},
{id:"friend",emoji:"🤝",name:"Stranger to Friend",desc:"Warming up. For the second and third conversation — build the bridge.",cards:[
"What's been on your mind lately — the good kind of on your mind?",
"What are you most excited about in the next few months?",
"What's a goal you're working toward right now?",
"What does a really good day look like for you, hour by hour?",
"What part of your week do you protect at all costs?",
"What's something you've changed your mind about in the last few years?",
"What are you trying to get better at right now?",
"What's a habit you've built that you're actually proud of?",
"What's a habit you're still fighting with?",
"What's the best advice you've ever received — and did you follow it?",
"Who do you call when you have big news?",
"Who in your life makes you laugh the hardest?",
"What's your oldest friendship, and how has it survived?",
"How did you meet your closest friend?",
"What do your friends come to you for?",
"What's the best thing a friend has ever done for you?",
"What makes you feel instantly at home with someone?",
"What do you look for in people you become close to?",
"When do you feel most like yourself?",
"What's something you do that recharges you completely?",
"Where's your thinking spot — the place you go to sort your head out?",
"What's your relationship with your hometown now?",
"What's one way you're very much your parents — and one way you're not at all?",
"What's a family story that gets told at every gathering?",
"What tradition do you want to keep going, or start yourself?",
"What was the best period of your life so far, and what made it that?",
"What's a moment you'd love to relive, exactly as it was?",
"What's the hardest thing you've ever pulled off?",
"What achievement are you quietly proud of — the one you never bring up?",
"What's a risk you took that paid off?",
"What's the most out-of-character thing you've ever done?",
"What decision completely changed the direction of your life?",
"If you could email your 18-year-old self one paragraph, what's in it?",
"What would surprise your teenage self most about your life now?",
"What were you known for at school? Is any of it still true?",
"What's a compliment you'd like to receive more often?",
"What's something you wish people asked you about?",
"What could you talk about for an hour with zero preparation?",
"What's a passion of yours that took you by surprise?",
"When was the last time you did something for the very first time?",
"What's the most interesting thing you've learned this year?",
"What book or idea has actually changed how you live?",
"What's your favourite question to ask people? I'm stealing it.",
"What did you have to unlearn as an adult?",
"What's something difficult that turned out to be worth it?",
"What are you better at than you give yourself credit for?",
"What's your definition of a life well lived, so far?",
"What does success mean to you these days — has it changed?",
"If money were handled forever, how would you spend your weeks?",
"What would you attempt if you knew you couldn't fail?",
"What's still on your list — the thing you will do, someday, definitely?",
"If you could master one thing in the next year, what would it be?",
"Where do you hope to be living in ten years?",
"What's your dream project — the one you'd do for free?",
"What's the best gift you've ever received, and why did it land?",
"What small thing can someone do that instantly wins you over?",
"What's your love language for friendship — how do you show people you care?",
"What always makes you emotional, even when you expect it?",
"What's the last thing that genuinely moved you?",
"What's your favourite memory with your family?",
"What's the kindest thing anyone has ever said to you?",
"What are you grateful for lately, big or small?",
"What's a perfect evening for you — people, place, food, all of it?",
"If we planned something fun together next month, what should it be?",
"What's something we clearly have in common that we haven't talked about yet?",
"What's your first impression of me? Be honest, I can take it.",
"What did you think this conversation would be like — and is it?",
"What's a question you wish I'd asked you tonight?",
"What should I absolutely know about you that hasn't come up?",
"Same time next week? I mean it."
]},
{id:"deep",emoji:"🌊",name:"The Deep End",desc:"For people you trust. Real conversations, no small talk.",cards:[
"What are you most afraid of losing?",
"What's a fear you've actually overcome — and how?",
"What's something you believe that most people around you don't?",
"What belief did you hold strongly that turned out to be wrong?",
"What's the most important lesson a failure has taught you?",
"What's something you've forgiven that was hard to forgive?",
"What do you find hardest to say out loud?",
"What's a truth about yourself that took you years to accept?",
"When was the last time you cried, and was it a good cry?",
"What's a grief you carry that shaped who you are?",
"Who do you miss?",
"What would you tell someone going through what you went through?",
"What's the bravest thing you've ever done that nobody saw?",
"What part of your life needs more courage right now?",
"What are you avoiding at the moment, honestly?",
"What's a hard conversation you know you need to have?",
"What do you pretend to care about less than you do?",
"What do you pretend to care about more than you do?",
"When do you feel lonely, even around people?",
"What does home mean to you — place, people, or feeling?",
"What's something your younger self needed to hear?",
"What pattern in your life did you finally notice — and break?",
"What are you still healing from?",
"What's the most defining moment of your life so far?",
"If your life had chapters, what would this one be called — and what changed at its start?",
"What's the biggest sacrifice you've made, and was it worth it?",
"What do you owe the people who raised you — and what do you not?",
"How has your relationship with your parents changed as you've aged?",
"What do you hope people say about you when you're not in the room?",
"What do you want to be remembered for?",
"If this were your last year, what would you change tomorrow?",
"What would you do differently if nobody would ever judge you?",
"Where does your self-worth actually come from, on good days?",
"What's your inner critic's favourite line — and is it ever right?",
"When are you hardest on yourself?",
"What does your anger usually protect?",
"What restores you when you're completely drained?",
"When did you last feel truly at peace?",
"What's your relationship with your own ambition?",
"What are you chasing — and do you still want it, or just want to win it?",
"What would enough look like for you?",
"What are you holding onto that you should probably release?",
"What's a door you closed that you sometimes wonder about?",
"What almost happened in your life — the near-miss that still echoes?",
"If you could get one honest answer from anyone, living or gone, what's the question?",
"What do you know for certain?",
"What question about life do you most want answered?",
"What do you think happens after we die — and how does the answer shape your days?",
"What's sacred to you, whatever that word means for you?",
"What's your quiet rebellion — the rule you refuse to live by?",
"What's the most love you've ever felt in a single moment?",
"Who taught you how to love — for better or worse?",
"What's the hardest thing about being you that others don't see?",
"What's the best thing about being you that others don't see?",
"What compliment do you have trouble believing?",
"What's a way you've changed that you're proud of?",
"What's one thing you hope never changes about you?",
"What are you more sure of at this age than ever before?",
"What still makes you feel like a beginner?",
"What's the difference between the person you show and the person you are?",
"When did you last surprise yourself?",
"What's a promise you've made to yourself?",
"What would you do with one extra hour every day that no one could claim?",
"What is your time actually for, in the end?",
"What are you building that will outlast you?",
"When do you feel most alive?",
"What's the most beautiful thing you've ever witnessed?",
"What's bringing you joy right now, even in a heavy season?",
"What would you thank your body for, if you had to say it out loud?",
"If we only had one conversation left, what should we talk about?"
]},
{id:"hypo",emoji:"🎲",name:"Hypotheticals & Fun",desc:"Games, dilemmas, would-you-rathers. Guaranteed debates.",cards:[
"You get one superpower, but it's mildly inconvenient. What do you pick?",
"Would you rather always be ten minutes late or always forty minutes early?",
"Would you rather have unlimited flights or free food at any restaurant forever?",
"Would you rather know how every decision turns out, or be at peace with every decision?",
"Would you rather live without music or without films?",
"Would you rather speak every language or play every instrument?",
"Would you rather never wait in line again or never hit traffic again?",
"You can add one hour to the day, but it's the same hour for everyone. Which hour?",
"If animals could talk, which species would be the most annoying?",
"Which animal would be the most terrifying if it were the size of a horse?",
"You have to swap lives with someone you know for a week. Who survives you the worst?",
"You're a ghost for a day. Where do you go and who do you haunt, lovingly?",
"You can only eat one cuisine for the rest of your life. Choose wisely.",
"One condiment is banned worldwide tomorrow. Which one causes riots?",
"You win a lifetime supply of one grocery item. What do you pick strategically?",
"Aliens land and you're the welcoming committee. What's your opening line?",
"You must send one dish to represent Earth in a cosmic cook-off. What goes?",
"You get to make one thing free for everyone forever. What is it?",
"You can uninvent one thing. What disappears?",
"You can make one law that everyone must follow. What's your decree?",
"One minor crime becomes legal for a day. What does society do?",
"Everyone gets a warning label. What does yours say?",
"Your life gets a laugh track for a week. When does it trigger the most?",
"A film is made of your life, but it's a musical. What's the showstopper number about?",
"Your autobiography can only be six words. Go.",
"You can have dinner with any three people, living or dead, but you also have to cook. Who's coming and what do you make?",
"You get to witness any moment in history, safely, for ten minutes. Where and when?",
"You can ask history's greatest liar one question and get the truth. Who and what?",
"Time machine, one round trip: past or future — and how far?",
"You wake up in the year 1500 with only what's in your pockets right now. What's your plan?",
"You must survive a zombie film. Which three people from your life are on your team?",
"Desert island, three items, no boats or phones. What do you take?",
"You can be world-class at one thing, but it's chosen at random. Do you spin the wheel?",
"You get a do-over on one day of your life — but only to enjoy it, not change it. Which day?",
"Money's irrelevant for one year. What do you actually do?",
"You inherit a small business tomorrow. What do you hope it is?",
"You have to open a shop on this street. What are you selling?",
"You get one billboard, anywhere in the world, for a month. What does it say and where?",
"You can plant one idea gently into everyone's mind. What is it?",
"Everyone on Earth simultaneously hears one song. What should it be?",
"You get free entry to every museum, gig, or stadium — pick one category for life.",
"You can teleport, but only to places you've already been. How does life change?",
"You can pause time for one hour a day. Honestly, what do you use it for?",
"You can read minds, but only of people currently thinking about food. Useful?",
"Every time you sneeze you get ten euros. How rich are you by December?",
"You must wear one outfit for the rest of your life. Describe it.",
"Your pet can suddenly speak, but only to roast you. What's their opening line?",
"Which fictional world would you actually want to live in — considering plumbing?",
"Which fictional character would be your best friend in real life?",
"Which film villain was, honestly, kind of right?",
"You join a heist crew. What's your role — planner, driver, inside man, or distraction?",
"You have to compete in one Olympic event tomorrow. Which gives you the best odds of not embarrassing yourself?",
"A genie gives you three wishes but your worst enemy gets doubles. What do you wish?",
"You can know the full truth about one mystery in the universe. Which one?",
"Would you take a one-way trip to Mars if it guaranteed your name in history?",
"Would you rather explore deep space or the deep ocean?",
"You can live in any decade, any city, for five years. Where's your era?",
"You must give up one: cheese, coffee, or your phone's map app. Choose your suffering.",
"Would you rather have a rewind button or a pause button for your life?",
"Would you rather know the date you'll meet your next best friend, or the place?",
"Your memory gets one guaranteed permanent save slot. Which memory goes in?",
"You can gift one skill you have to someone you love. What and to whom?",
"Everyone you meet tomorrow tells you one honest thing. Are you excited or terrified?",
"You get the answer to one question about yourself from an all-knowing source. Do you ask?",
"Would you rather be able to fly at jogging speed or run at highway speed?",
"Would you rather your thoughts appeared as subtitles or your feelings as background music?",
"If you could taste colours, which colour do you suspect tastes best?",
"The moon gets an advertising billboard. What's acceptable to put on it, if anything?",
"You're world president for one hour. What executive order do you sign?",
"What's a question so good you'd want to be asked it right now? Ask me instead."
]},
{id:"travel",emoji:"✈️",name:"Food, Travel & Places",desc:"Universal crowd-pleasers. Everyone has answers here.",cards:[
"What's the best meal you've ever eaten — where were you, who were you with?",
"What's a dish you tried abroad that you still think about?",
"What food from your childhood tastes like home?",
"What's your comfort food after a terrible day?",
"What's the best street food you've ever had?",
"What cuisine do you think is criminally underrated?",
"What's the strangest thing you've ever eaten — and would you again?",
"What's your breakfast philosophy: sacred ritual or fuel stop?",
"Market, restaurant, or home cooking — where does food taste best to you?",
"What's the one restaurant you take everyone who visits you?",
"If you opened a restaurant tomorrow, what would it serve?",
"What dish do you order to judge a new restaurant?",
"What's your dessert island — the one sweet thing forever?",
"Coffee culture question: espresso at the bar, or a slow cup somewhere quiet?",
"What's the best coffee or tea you've had, and where?",
"What's a local specialty from your region that outsiders never get?",
"What food trend do you want gone by next year?",
"What's your travel style: itinerary in a spreadsheet, or land and see?",
"Window or aisle — and make your case.",
"What's your airport routine? Everyone has rituals.",
"What's the first thing you do when you arrive somewhere new?",
"What's your favourite city in the world, and what seals it?",
"What city surprised you most — better or worse than expected?",
"What place completely lived up to the hype?",
"Where have you been that felt like another planet?",
"What's the most memorable sunrise or sunset you've seen, and where?",
"Trains, planes, or road trips — what's the superior way to travel?",
"What's the best road trip you've ever taken?",
"What's your favourite travel memory with family?",
"Solo travel: love it, tolerate it, or never?",
"What's something you always pack that most people don't?",
"What's the best souvenir you've ever brought home?",
"What's your favourite museum or gallery anywhere?",
"Beach person or mountain person — and where's your proof?",
"What's the coldest or hottest place you've ever been?",
"Have you ever swum somewhere unforgettable — sea, lake, river, fjord?",
"What's the best view you've ever earned by walking there?",
"What's a hidden gem you almost don't want to share?",
"Where do locals go in your city that tourists never find?",
"If you had a free weekend and a full tank, where are you driving?",
"What's the next trip on your list — booked or dreamed?",
"What's your once-in-a-lifetime trip, if logistics didn't exist?",
"Which country's food alone justifies the airfare?",
"Where would you go purely for the music or nightlife?",
"Where would you go purely for the food, no sights required?",
"What festival or event somewhere in the world do you want to experience once?",
"Would you rather see ten countries in a month or one country for a month?",
"What language would you learn purely for travelling?",
"What's the friendliest place you've ever visited?",
"Where did you feel most out of your depth — and what happened?",
"What's your best getting-lost story?",
"What's the kindest thing a stranger did for you while travelling?",
"Have you ever changed plans completely on a trip? Best decision or disaster?",
"What place changed how you see your own home?",
"Could you live abroad? Where would you actually manage it?",
"If you had to leave your country tomorrow, where would you restart?",
"What's the most beautiful building you've ever stood inside?",
"Old towns or modern skylines — which pulls you in?",
"What's a place you loved that you'll probably never see again?",
"Describe the best single day of travel you've ever had, start to finish."
]},
{id:"tips",emoji:"📓",name:"Field Notes",desc:"Technique, not questions. The craft behind great conversations.",small:true,cards:[
"People's favourite subject is themselves. Ask, then actually listen — you'll be remembered as brilliant company without saying much at all.\n\n— after Dale Carnegie",
"Use their name early and once or twice more. It's the sweetest sound in any language to its owner.\n\n— after Dale Carnegie",
"Be impressed, not impressive. Trying to be interested beats trying to be interesting, every time.\n\n— after Dale Carnegie",
"Never answer a question with just a fact. Attach a hook: a detail, a story, an opinion — something they can grab onto.\n\n— after Debra Fine",
"Silence isn't your enemy; a dead-end answer is. Give more than one-word replies and ask more than yes/no questions.\n\n— after Debra Fine",
"The burden of conversation is shared. If they're quiet, it's not rejection — help them out with an easy, open question.\n\n— after Debra Fine",
"Exit gracefully: recap something they said, say what you enjoyed, and move on. How you leave is what they remember.\n\n— after Debra Fine",
"Comment on the third thing: the room, the food, the music, the dog. Shared surroundings are the easiest bridge between strangers.\n\n— after Leil Lowndes",
"Turn slowly and fully toward people when they speak. Big warm attention beats clever lines.\n\n— after Leil Lowndes",
"Wear a conversation piece — something visible that invites a question. Give people an excuse to approach you.\n\n— after Leil Lowndes",
"Echo their words. Repeat their key phrase back in your reply — it signals you heard them and hands them the next sentence.\n\n— after Leil Lowndes",
"Skip the script. 'How was your weekend?' gets a script back. 'What was the best part of your weekend?' gets a story.\n\n— after Kalina Silverman",
"One sincere question beats ten polite ones. Depth is a gift most people are quietly hoping someone will offer.\n\n— after Kalina Silverman",
"Closeness is built by taking turns going slightly deeper. Share a little, ask a little, escalate together — never alone.\n\n— after Arthur Aron's closeness study",
"Vulnerability is reciprocal. If you want a real answer, offer a real answer first.\n\n— after Arthur Aron's closeness study",
"Don't multitask a conversation. Be there or leave — half-presence is visible from across the room.\n\n— after Celeste Headlee",
"If you don't know, say you don't know. It makes everything else you say worth more.\n\n— after Celeste Headlee",
"Don't equate your experience with theirs. When someone shares a loss or a win, it's their moment — leave your matching story in your pocket.\n\n— after Celeste Headlee",
"Stay out of the weeds. Nobody needs the exact date or name — they need the point. Keep the story moving.\n\n— after Celeste Headlee",
"Listen to understand, not to reply. If you're rehearsing your next line, you've already left the conversation.\n\n— after Kate Murphy",
"Curiosity is the whole trick. Assume every person knows something fascinating you don't — your only job is to find it.\n\n— after Kate Murphy",
"The best follow-up is usually just: 'And how did that feel?' or 'What happened next?' Let them go deeper into their own story.\n\n— after Kate Murphy",
"Be a lamp, not a spotlight. Make people feel illuminated, not examined.\n\n— after David Brooks",
"Ask about meaning, not just facts. Not 'where did you grow up' but 'what was it like growing up there?'\n\n— after David Brooks",
"People are never boring — questions are. If a conversation stalls, change your question, not your partner.\n\n— after David Brooks",
"FORD never fails: Family, Occupation, Recreation, Dreams. Four doors, one of them is always open.",
"Compliment, then question: 'Great talk earlier — what got you into that field?' Praise opens, curiosity sustains.",
"Remember one detail per person and reference it next time. 'How was Portugal?' is worth a hundred icebreakers.",
"End conversations at their peak, not their death. Leave one story early and both of you will want the sequel.",
"You don't need to be the king of talking. Be the king of asking — the crown is the same."
]}
];

/* ---------------- App logic ---------------- */
const $ = id => document.getElementById(id);

/* Storage that survives claude.ai artifact sandboxes (falls back to memory) */
const mem = {};
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v===null ? (k in mem ? mem[k] : d) : JSON.parse(v);}catch(e){ return k in mem ? mem[k] : d; } },
  set(k, v){ mem[k]=v; try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const favKey = (d,c) => d+":"+c;
let favs = store.get("ij_favs", []);

let sess = null; // {kind, name, emoji, small, items:[{d,c}], pos, persist}

function deckSession(di){
  const deck = DECKS[di];
  let order = store.get("ij_order_"+deck.id, null);
  let pos   = store.get("ij_pos_"+deck.id, 0);
  if(!order || order.length !== deck.cards.length){
    order = shuffle([...deck.cards.keys()]); pos = 0;
    store.set("ij_order_"+deck.id, order); store.set("ij_pos_"+deck.id, 0);
  }
  return { kind:"deck", di, name:deck.name, emoji:deck.emoji, small:!!deck.small,
           items:order.map(c=>({d:di,c})), pos, persist:true };
}
function quickSession(){
  const items=[];
  DECKS.forEach((deck,di)=>{ if(deck.id!=="tips") deck.cards.forEach((_,c)=>items.push({d:di,c})); });
  return { kind:"quick", name:"Quick one", emoji:"⚡", small:false, items:shuffle(items), pos:0, persist:false };
}
function favSession(){
  const items = favs.map(k=>{ const [d,c]=k.split(":").map(Number); return {d,c}; });
  return { kind:"favs", name:"Favourites", emoji:"♥", small:false, items, pos:0, persist:false };
}
function savePos(){ if(sess && sess.persist){ store.set("ij_pos_"+DECKS[sess.di].id, sess.pos); } }

/* ---------- Home ---------- */
function renderHome(){
  const list = $("decklist"); list.innerHTML = "";
  const favRow = document.createElement("button");
  favRow.className = "deckrow";
  favRow.innerHTML = '<div class="tile fav-tile">♥</div>' +
    '<div class="deckmeta"><div class="deckname">Favourites</div><div class="deckdesc">Cards you saved with the heart</div></div>' +
    '<div class="deckcount">'+favs.length+'</div>';
  favRow.onclick = ()=>openSession(favSession());
  list.appendChild(favRow);
  DECKS.forEach((deck,di)=>{
    const b = document.createElement("button");
    b.className = "deckrow";
    b.innerHTML = '<div class="tile">'+deck.emoji+'</div>' +
      '<div class="deckmeta"><div class="deckname">'+deck.name+'</div><div class="deckdesc">'+deck.desc+'</div></div>' +
      '<div class="deckcount">'+deck.cards.length+'</div>';
    b.onclick = ()=>openSession(deckSession(di));
    list.appendChild(b);
  });
}

/* ---------- Deck view ---------- */
function openSession(s){
  sess = s;
  if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
  $("topname").textContent = s.emoji+"  "+s.name;
  $("home").classList.add("hidden");
  $("deckview").classList.remove("hidden");
  renderStack();
}
function closeSession(){
  savePos(); sess=null;
  $("deckview").classList.add("hidden");
  $("home").classList.remove("hidden");
  renderHome();
}
function cardEl(item, layer, small){
  const deck = DECKS[item.d];
  const el = document.createElement("div");
  el.className = "card"+(layer>0?" under":"")+((small||deck.small)?" small-q":"");
  el.innerHTML = '<div class="frame"></div><div class="stamp">'+deck.emoji+'</div>' +
    '<div class="cat">'+deck.name+'</div>';
  const q = document.createElement("div");
  q.className = "q serif"; q.textContent = deck.cards[item.c];
  el.appendChild(q);
  setUnder(el, layer);
  return el;
}
function setUnder(el, layer){
  el.style.zIndex = 10-layer;
  el.style.transform = "translateY("+(layer*12)+"px) scale("+(1-layer*.04)+")";
  el.style.opacity = layer>1 ? .55 : 1;
}
function renderStack(){
  const stage = $("stage"); stage.innerHTML = "";
  $("topcount").textContent = sess.items.length ? Math.min(sess.pos+1, sess.items.length)+" of "+sess.items.length : "";
  if(!sess.items.length || sess.pos >= sess.items.length){
    const e = document.createElement("div"); e.className="empty";
    if(sess.kind==="favs" && !sess.items.length){
      e.innerHTML = '<div class="big">♥</div><p class="serif empty-title">Nothing saved yet.</p><p class="empty-note">Tap the heart on any card to keep it here.</p>';
    } else {
      e.innerHTML = '<div class="big">🎉</div><p class="serif empty-title">Deck complete.</p>';
      const b = document.createElement("button"); b.textContent = "Shuffle & go again";
      b.onclick = reshuffle; e.appendChild(b);
    }
    stage.appendChild(e); updateFav(); return;
  }
  for(let l=Math.min(2, sess.items.length-1-sess.pos); l>=0; l--){
    stage.appendChild(cardEl(sess.items[sess.pos+l], l));
  }
  attachDrag(stage.lastChild);
  updateFav();
}
function updateFav(){
  const btn = $("favbtn");
  const item = sess.items[sess.pos];
  btn.classList.toggle("on", !!item && favs.includes(favKey(item.d,item.c)));
  btn.style.visibility = item ? "visible" : "hidden";
}
function advance(dir){
  const stage = $("stage");
  const top = stage.lastChild;
  if(!top || !top.classList.contains("card")) return;
  top.style.transition = "transform .32s ease, opacity .32s ease";
  top.style.transform = "translate("+(dir*window.innerWidth*1.1)+"px, -40px) rotate("+(dir*18)+"deg)";
  top.style.opacity = 0;
  sess.pos++; savePos();
  setTimeout(renderStack, 200);
}
function goBack(){
  if(sess.pos<=0){ toast("Start of the deck"); return; }
  sess.pos--; savePos(); renderStack();
}
function reshuffle(){
  if(sess.kind==="deck"){
    const deck = DECKS[sess.di];
    const order = shuffle([...deck.cards.keys()]);
    store.set("ij_order_"+deck.id, order); store.set("ij_pos_"+deck.id, 0);
    sess = deckSession(sess.di);
  } else if(sess.kind==="quick"){ sess = quickSession(); }
  else { sess = favSession(); }
  renderStack(); toast("Reshuffled");
}
function toggleFav(){
  const item = sess.items[sess.pos]; if(!item) return;
  const k = favKey(item.d,item.c);
  const i = favs.indexOf(k);
  if(i>=0){ favs.splice(i,1); toast("Removed from favourites"); }
  else { favs.push(k); toast("Saved to favourites"); }
  store.set("ij_favs", favs); updateFav();
}
let toastTimer;
function toast(msg){
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>t.classList.remove("show"), 1400);
}

/* ---------- Swipe physics ---------- */
function attachDrag(el){
  if(!el || !el.classList.contains("card")) return;
  let x0=0, y0=0, dx=0, dy=0, t0=0, dragging=false;
  el.addEventListener("pointerdown", e=>{
    dragging=true; x0=e.clientX; y0=e.clientY; t0=Date.now();
    el.setPointerCapture(e.pointerId); el.style.transition="none";
  });
  el.addEventListener("pointermove", e=>{
    if(!dragging) return;
    dx=e.clientX-x0; dy=e.clientY-y0;
    el.style.transform = "translate("+dx+"px,"+(dy*.35)+"px) rotate("+(dx*.055)+"deg)";
  });
  const release = ()=>{
    if(!dragging) return; dragging=false;
    const v = Math.abs(dx)/Math.max(Date.now()-t0,1);
    if(Math.abs(dx)>90 || v>0.55){ advance(dx>=0?1:-1); }
    else { el.style.transition="transform .28s cubic-bezier(.2,.9,.3,1.2)"; el.style.transform="translate(0,0) rotate(0)"; }
    dx=dy=0;
  };
  el.addEventListener("pointerup", release);
  el.addEventListener("pointercancel", release);
}

/* ---------- Wiring ---------- */
$("quickbtn").onclick = ()=>openSession(quickSession());
$("backbtn").onclick = closeSession;
$("shufflebtn").onclick = reshuffle;
$("undobtn").onclick = goBack;
$("nextbtn").onclick = ()=>advance(1);
$("favbtn").onclick = toggleFav;
document.addEventListener("keydown", e=>{
  if(!sess || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if(k==="arrowright"||k===" ") advance(1);
  else if(k==="arrowleft") goBack();
  else if(k==="escape") closeSession();
  else if(k==="f") toggleFav();
  else if(k==="r") reshuffle();
  else return;
  e.preventDefault(); // keep space from also clicking a focused button
});
renderHome();

if("serviceWorker" in navigator && (location.protocol==="https:" || ["localhost","127.0.0.1"].includes(location.hostname))){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
