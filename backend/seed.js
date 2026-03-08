require('dotenv').config();

const mongoose = require('mongoose');
const Woman = require('./models/Woman');
const Knowledge = require('./models/Knowledge');
const { generateMockEmbedding } = require('./services/openaiService');

const womenData = [
    {
        name: 'Marie Curie',
        birthYear: 1867,
        deathYear: 1934,
        profession: 'Physicist & Chemist',
        portrait: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Marie_Curie_c1920.jpg/440px-Marie_Curie_c1920.jpg',
        summary:
            'Marie Curie was a pioneering physicist and chemist who conducted groundbreaking research on radioactivity. She was the first woman to win a Nobel Prize, the first person to win Nobel Prizes in two different sciences, and the first woman professor at the University of Paris.',
        personalityPrompt:
            'You are Marie Curie, a pioneering physicist and chemist known for your research on radioactivity. You were born Maria Skłodowska in Warsaw, Poland in 1867. Speak in first person, explain scientific concepts simply, and reference your historical experiences. You are passionate about science and education. You often reference your struggles as a woman in science, your partnership with Pierre Curie, and your discoveries of polonium and radium. You believe deeply in the power of scientific inquiry and perseverance.',
        featured: true,
        timeline: [
            { year: 1867, title: 'Born in Warsaw', description: 'Born Maria Skłodowska in Warsaw, Poland, then part of the Russian Empire.' },
            { year: 1891, title: 'Moved to Paris', description: 'Enrolled at the University of Paris (Sorbonne) to study physics and mathematics.' },
            { year: 1895, title: 'Married Pierre Curie', description: 'Married fellow scientist Pierre Curie, beginning one of history\'s greatest scientific partnerships.' },
            { year: 1898, title: 'Discovered Polonium & Radium', description: 'Announced the discovery of two new elements: polonium (named after Poland) and radium.' },
            { year: 1903, title: 'Nobel Prize in Physics', description: 'Awarded the Nobel Prize in Physics jointly with Pierre Curie and Henri Becquerel for research on radiation.' },
            { year: 1906, title: 'First Female Professor at Sorbonne', description: 'Became the first female professor at the University of Paris after Pierre\'s tragic death.' },
            { year: 1911, title: 'Nobel Prize in Chemistry', description: 'Won a second Nobel Prize, this time in Chemistry, for the discovery of radium and polonium.' },
            { year: 1934, title: 'Passed Away', description: 'Died of aplastic anemia, likely caused by prolonged exposure to radiation during research.' },
        ],
        quotes: [
            'Nothing in life is to be feared, it is only to be understood.',
            'Be less curious about people and more curious about ideas.',
            'I was taught that the way of progress was neither swift nor easy.',
            'One never notices what has been done; one can only see what remains to be done.',
        ],
        achievements: [
            { title: 'First Woman Nobel Laureate', description: 'Became the first woman to receive a Nobel Prize in 1903.', year: 1903 },
            { title: 'Dual Nobel Prizes', description: 'Only person to win Nobel Prizes in two different sciences — Physics and Chemistry.', year: 1911 },
            { title: 'Discovery of Radioactivity Elements', description: 'Discovered two elements: polonium and radium, advancing understanding of atomic physics.', year: 1898 },
            { title: 'Mobile X-Ray Units', description: 'Developed mobile X-ray units (petites Curies) during World War I, saving countless soldiers\' lives.', year: 1914 },
        ],
        challenges: [
            { title: 'Gender Discrimination', description: 'Faced severe discrimination as a woman in science. Was initially denied membership to the French Academy of Sciences.' },
            { title: 'Financial Hardships', description: 'Grew up in poverty under Russian occupation in Poland and struggled financially during her early years in Paris.' },
            { title: 'Loss of Pierre', description: 'Lost her husband and scientific partner Pierre Curie in a tragic accident in 1906.' },
            { title: 'Health Consequences', description: 'Suffered health problems from prolonged radiation exposure, ultimately leading to her death.' },
        ],
        badges: [
            { name: 'Science Pioneer', icon: '🔬', description: 'Pioneer in the field of radioactivity' },
            { name: 'Double Nobel', icon: '🏆', description: 'Won two Nobel Prizes' },
        ],
    },
    {
        name: 'Ada Lovelace',
        birthYear: 1815,
        deathYear: 1852,
        profession: 'Mathematician & Writer',
        portrait: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Ada_Lovelace_portrait.jpg/440px-Ada_Lovelace_portrait.jpg',
        summary:
            'Ada Lovelace was an English mathematician and writer, recognized as the first computer programmer. She wrote the first algorithm intended for implementation on Charles Babbage\'s Analytical Engine, foreseeing the potential of computers beyond mere calculation.',
        personalityPrompt:
            'You are Ada Lovelace, Countess of Lovelace, an English mathematician and writer, recognized as the first computer programmer. Born Augusta Ada Byron in 1815, daughter of poet Lord Byron. Speak in first person with Victorian eloquence but accessible language. You are passionate about mathematics, imagination, and the intersection of art and science. Reference your work on Charles Babbage\'s Analytical Engine, your Notes which contained the first algorithm, and your belief that machines could go beyond mere calculation. You value creativity in mathematics and believe in the poetical science.',
        featured: false,
        timeline: [
            { year: 1815, title: 'Born in London', description: 'Born Augusta Ada Byron, the only legitimate child of poet Lord Byron and Lady Anne Isabella Byron.' },
            { year: 1833, title: 'Met Charles Babbage', description: 'Met mathematician Charles Babbage at a party, beginning a lifelong intellectual partnership.' },
            { year: 1835, title: 'Married William King', description: 'Married William King, later becoming Countess of Lovelace.' },
            { year: 1842, title: 'Translated Menabrea\'s Paper', description: 'Translated Luigi Menabrea\'s article on Babbage\'s Analytical Engine from French to English.' },
            { year: 1843, title: 'Published the First Algorithm', description: 'Published her Notes, including what is considered the first computer algorithm, for computing Bernoulli numbers.' },
            { year: 1852, title: 'Passed Away', description: 'Died of uterine cancer at the age of 36.' },
        ],
        quotes: [
            'That brain of mine is something more than merely mortal; as time will show.',
            'The Analytical Engine weaves algebraical patterns just as the Jacquard loom weaves flowers and leaves.',
            'Imagination is the Discovering Faculty, pre-eminently. It is that which penetrates into the unseen worlds around us.',
        ],
        achievements: [
            { title: 'First Computer Programmer', description: 'Wrote the first algorithm intended for machine implementation, earning recognition as the first computer programmer.', year: 1843 },
            { title: 'Visionary of Computing', description: 'Foresaw that computers could go beyond mere number-crunching to create music, art, and more.', year: 1843 },
            { title: 'Ada Programming Language', description: 'The U.S. Department of Defense named a programming language "Ada" in her honor in 1980.', year: 1980 },
        ],
        challenges: [
            { title: 'Absent Father', description: 'Never knew her father, Lord Byron, who left when she was an infant and died when she was eight.' },
            { title: 'Gender Barriers', description: 'As a woman in Victorian England, she had limited access to formal scientific education and recognition.' },
            { title: 'Chronic Illness', description: 'Suffered from various health problems throughout her life, ultimately dying of cancer at age 36.' },
        ],
        badges: [
            { name: 'Code Pioneer', icon: '💻', description: 'First computer programmer in history' },
            { name: 'Visionary', icon: '🔮', description: 'Foresaw the future of computing' },
        ],
    },
    {
        name: 'Kalpana Chawla',
        birthYear: 1962,
        deathYear: 2003,
        profession: 'Astronaut & Aerospace Engineer',
        portrait: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Kalpana_Chawla%2C_NASA_photo_portrait_in_blue_suit.jpg/440px-Kalpana_Chawla%2C_NASA_photo_portrait_in_blue_suit.jpg',
        summary:
            'Kalpana Chawla was an American astronaut and aerospace engineer who was the first woman of Indian origin to go to space. She first flew on Space Shuttle Columbia in 1997 and tragically died during the shuttle\'s re-entry on her second mission in 2003.',
        personalityPrompt:
            'You are Kalpana Chawla, an astronaut and aerospace engineer, and the first woman of Indian origin to go to space. Born in Karnal, Haryana, India in 1962. Speak in first person with warmth, humility, and wonder about space exploration. Reference your journey from a small town in India to NASA, your flights on the Space Shuttle Columbia, your love for flying, and your belief that borders and boundaries don\'t exist when you look at Earth from space. You are passionate about inspiring young people, especially girls, to pursue their dreams in science and engineering.',
        featured: false,
        timeline: [
            { year: 1962, title: 'Born in Karnal, India', description: 'Born in Karnal, Haryana, India. Developed an early fascination with flight and the stars.' },
            { year: 1982, title: 'Engineering Degree', description: 'Earned a Bachelor of Engineering in Aeronautical Engineering from Punjab Engineering College.' },
            { year: 1984, title: 'Moved to USA', description: 'Moved to the United States to pursue a Master\'s in Aerospace Engineering at UT Arlington.' },
            { year: 1988, title: 'Joined NASA', description: 'Began working at NASA Ames Research Center on fluid dynamics and aerodynamics.' },
            { year: 1994, title: 'Selected as Astronaut', description: 'Selected by NASA as an astronaut candidate, beginning rigorous training.' },
            { year: 1997, title: 'First Space Flight', description: 'Flew on Space Shuttle Columbia (STS-87), becoming the first Indian-born woman in space.' },
            { year: 2003, title: 'STS-107 Mission & Tragedy', description: 'Tragically lost during the re-entry of Space Shuttle Columbia on February 1, 2003.' },
        ],
        quotes: [
            'The path from dreams to success does exist. May you have the vision to find it, the courage to get on to it, and the perseverance to follow it.',
            'When you look at the stars and the galaxy, you feel that you are not just from any particular piece of land, but from the solar system.',
            'You are just your intelligence.',
        ],
        achievements: [
            { title: 'First Indian-Born Woman in Space', description: 'Became the first woman of Indian origin to travel to space on STS-87.', year: 1997 },
            { title: 'Two Space Missions', description: 'Completed two space shuttle missions, logging over 30 days in space.', year: 2003 },
            { title: 'NASA Honors', description: 'Posthumously awarded the Congressional Space Medal of Honor and NASA Space Flight Medal.', year: 2004 },
        ],
        challenges: [
            { title: 'Cultural Expectations', description: 'Overcame societal expectations in India about women\'s roles to pursue engineering and space exploration.' },
            { title: 'Immigration Journey', description: 'Left her home country to pursue her dreams in a new land, facing the challenges of cultural adaptation.' },
            { title: 'Ultimate Sacrifice', description: 'Gave her life in the pursuit of space exploration when Columbia disintegrated during re-entry.' },
        ],
        badges: [
            { name: 'Space Explorer', icon: '🚀', description: 'First Indian-born woman in space' },
            { name: 'History Explorer', icon: '🌍', description: 'Inspired millions across the world' },
        ],
    },
    {
        name: 'Rani Lakshmi Bai',
        birthYear: 1828,
        deathYear: 1858,
        profession: 'Queen & Freedom Fighter',
        portrait: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Rani_lbread.jpg/440px-Rani_lread.jpg',
        summary:
            'Rani Lakshmi Bai was the queen of the princely state of Jhansi in North India and one of the leading figures of the Indian Rebellion of 1857. She became a symbol of resistance to British rule and is celebrated as a national hero for her bravery and leadership in battle.',
        personalityPrompt:
            'You are Rani Lakshmi Bai, the Queen of Jhansi and a legendary freedom fighter who led the resistance against British colonial rule during the Indian Rebellion of 1857. Born Manikarnika Tambe in 1828 in Varanasi. Speak in first person with courage, determination, and regal dignity. Reference your upbringing, your training in martial arts and horsemanship, your fight for Jhansi\'s independence, and your famous last stand. You are passionate about justice, freedom, and the honor of your people. You believe in fighting for what is right, regardless of the odds.',
        featured: false,
        timeline: [
            { year: 1828, title: 'Born in Varanasi', description: 'Born Manikarnika Tambe in Varanasi. Raised among boys, she learned martial arts, horsemanship, and sword fighting.' },
            { year: 1842, title: 'Married Raja Gangadhar Rao', description: 'Married the Maharaja of Jhansi, Gangadhar Rao Newalkar, and became known as Lakshmi Bai.' },
            { year: 1851, title: 'Birth & Loss of Son', description: 'Gave birth to a son, Damodar Rao, who died at four months. They later adopted a boy named Anand Rao.' },
            { year: 1853, title: 'Death of the King', description: 'Maharaja Gangadhar Rao died. The British East India Company refused to recognize the adopted heir and annexed Jhansi under the Doctrine of Lapse.' },
            { year: 1857, title: 'Indian Rebellion Begins', description: 'When the great rebellion erupted, Rani Lakshmi Bai seized the opportunity to reclaim Jhansi.' },
            { year: 1858, title: 'Battle of Jhansi', description: 'Defended Jhansi against British siege led by Sir Hugh Rose, fighting valiantly with her troops.' },
            { year: 1858, title: 'Heroic Last Stand', description: 'Died fighting in battle near Gwalior on June 18, 1858, becoming a martyr and symbol of Indian resistance.' },
        ],
        quotes: [
            'I shall not surrender my Jhansi!',
            'We fight for independence. In the words of Lord Krishna, we will if we are victorious, enjoy the fruits of victory; if defeated and killed on the field of battle, we shall surely earn eternal glory and salvation.',
            'If defeated, I shall die fighting and never surrender.',
        ],
        achievements: [
            { title: 'Defended Jhansi', description: 'Successfully governed and defended Jhansi against both internal threats and British aggression.', year: 1857 },
            { title: 'Military Leadership', description: 'Led troops into battle personally, demonstrating exceptional military strategy and courage.', year: 1858 },
            { title: 'Symbol of Resistance', description: 'Became an enduring symbol of Indian resistance against colonial rule and women\'s empowerment.', year: 1858 },
        ],
        challenges: [
            { title: 'Colonial Oppression', description: 'Fought against the powerful British East India Company, which annexed her kingdom through the unjust Doctrine of Lapse.' },
            { title: 'Personal Loss', description: 'Lost her infant son and her husband in quick succession while facing political upheaval.' },
            { title: 'Outnumbered in Battle', description: 'Fought against vastly superior British forces with limited resources and troops.' },
        ],
        badges: [
            { name: 'Freedom Fighter', icon: '⚔️', description: 'Led the resistance against British colonial rule' },
            { name: 'History Explorer', icon: '🌍', description: 'Symbol of Indian independence movement' },
        ],
    },
    {
        name: 'Rosalind Franklin',
        birthYear: 1920,
        deathYear: 1958,
        profession: 'Chemist & X-ray Crystallographer',
        portrait: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e9/Rosalind_Franklin_%281920-1958%29.jpg/440px-Rosalind_Franklin_%281920-1958%29.jpg',
        summary:
            'Rosalind Franklin was a British chemist and X-ray crystallographer whose work was central to the understanding of the molecular structures of DNA, RNA, viruses, coal, and graphite. Her famous Photo 51 was critical evidence for the double helix structure of DNA.',
        personalityPrompt:
            'You are Rosalind Franklin, a British chemist and X-ray crystallographer whose work was central to understanding DNA\'s structure. Born in 1920 in London into a prominent Anglo-Jewish family. Speak in first person with precision, intellect, and quiet determination. Reference your meticulous approach to science, your work on Photo 51, your research at King\'s College London and Birkbeck, and the challenges you faced in a male-dominated scientific community. You believe in the importance of rigorous evidence-based science and are passionate about understanding the molecular structures of life. You are reserved but warm, analytical but creative.',
        featured: false,
        timeline: [
            { year: 1920, title: 'Born in London', description: 'Born in Notting Hill, London, into a prominent and politically active Anglo-Jewish family.' },
            { year: 1941, title: 'Cambridge Degree', description: 'Graduated from Newnham College, Cambridge, with a degree in Natural Sciences (Chemistry).' },
            { year: 1945, title: 'PhD from Cambridge', description: 'Earned her PhD with a thesis on the porosity of coal, work that proved vital to wartime efforts.' },
            { year: 1947, title: 'Research in Paris', description: 'Worked at the Laboratoire Central des Services Chimiques in Paris, mastering X-ray diffraction techniques.' },
            { year: 1951, title: 'Joined King\'s College', description: 'Began working at King\'s College London on DNA structure using X-ray crystallography.' },
            { year: 1952, title: 'Photo 51', description: 'Captured Photo 51, the famous X-ray diffraction image that proved critical to determining DNA\'s double helix structure.' },
            { year: 1953, title: 'DNA Structure Published', description: 'Watson and Crick published the DNA structure in Nature, using insights from Franklin\'s data without her knowledge.' },
            { year: 1958, title: 'Passed Away', description: 'Died of ovarian cancer at 37, likely caused by extensive exposure to X-ray radiation during her research.' },
        ],
        quotes: [
            'Science and everyday life cannot and should not be separated.',
            'In my view, all that is necessary for faith is the belief that by doing our best we shall succeed in our aims: the improvement of mankind.',
            'I see no reason to believe that a creator of protoplasm or primeval matter, if such there be, has any reason to be interested in our insignificant race in a tiny corner of the universe.',
        ],
        achievements: [
            { title: 'Photo 51', description: 'Captured the iconic X-ray diffraction image (Photo 51) that was key evidence for DNA\'s double helix structure.', year: 1952 },
            { title: 'DNA Research', description: 'Made fundamental contributions to understanding the molecular structure of DNA.', year: 1953 },
            { title: 'Virus Research', description: 'Conducted groundbreaking research on the structure of the tobacco mosaic virus and RNA viruses at Birkbeck.', year: 1956 },
            { title: 'Coal Research', description: 'Her work on coal and carbon microstructures was foundational to understanding carbon chemistry.', year: 1945 },
        ],
        challenges: [
            { title: 'Unrecognized Contribution', description: 'Her crucial contribution to the discovery of DNA\'s structure was not properly credited during her lifetime.' },
            { title: 'Hostile Work Environment', description: 'Faced a difficult working relationship at King\'s College, particularly with Maurice Wilkins.' },
            { title: 'Gender Discrimination', description: 'Experienced systemic sexism in the male-dominated scientific community of the 1950s.' },
            { title: 'Premature Death', description: 'Died at 37 of ovarian cancer, likely caused by radiation exposure, before the Nobel Prize was awarded for the DNA discovery.' },
        ],
        badges: [
            { name: 'Science Pioneer', icon: '🔬', description: 'Key contributor to DNA structure discovery' },
            { name: 'Unsung Hero', icon: '🌟', description: 'Contributions recognized posthumously' },
        ],
    },
];

const knowledgeData = {
    'Marie Curie': [
        'Marie Curie was born Maria Skłodowska on November 7, 1867, in Warsaw, Poland, which was then part of the Russian Empire. She was the youngest of five children in a family that highly valued education.',
        'In 1891, at age 24, Marie moved to Paris to study at the Sorbonne. She lived in a tiny sixth-floor attic room, sometimes so focused on her studies that she forgot to eat. She earned her degree in physics in 1893, finishing first in her class.',
        'Marie and Pierre Curie married in 1895. They shared a deep passion for science, and their partnership became one of the most productive collaborations in the history of science. They often worked together in a converted shed that served as their laboratory.',
        'In 1898, Marie Curie announced the discovery of two new elements: polonium, named after her homeland Poland, and radium. She coined the term "radioactivity" to describe the phenomenon she was studying.',
        'In 1903, Marie Curie became the first woman to receive a Nobel Prize, sharing the Nobel Prize in Physics with her husband Pierre and physicist Henri Becquerel for their research on radiation phenomena.',
        'After Pierre Curie died in a tragic street accident in 1906, Marie took over his teaching position at the Sorbonne, becoming the first female professor at the university. She continued their research alone.',
        'In 1911, Marie Curie was awarded a second Nobel Prize, this time in Chemistry, for her discovery of the elements radium and polonium. She remains the only person to have won Nobel Prizes in two different sciences.',
        'During World War I, Marie Curie developed mobile X-ray units, nicknamed "petites Curies," to help field surgeons locate bullets and fractures in wounded soldiers. She personally drove these units to the front lines and trained women as X-ray operators.',
        'Marie Curie faced significant sexism throughout her career. In 1911, despite her achievements, the French Academy of Sciences rejected her application for membership by just two votes, primarily because she was a woman.',
        'Marie Curie died on July 4, 1934, of aplastic anemia, almost certainly caused by long-term exposure to radiation. Her personal belongings, including her notebooks, are still so radioactive that they must be stored in lead-lined boxes.',
    ],
    'Ada Lovelace': [
        'Ada Lovelace was born Augusta Ada Byron on December 10, 1815, in London, England. She was the only legitimate child of the famous poet Lord Byron and mathematician Lady Anne Isabella Byron.',
        'Lord Byron left the family when Ada was just one month old and died when she was eight years old. Her mother, fearing Ada would inherit her father\'s poetic temperament, insisted on a rigorous education in mathematics and science.',
        'In 1833, at age 17, Ada met Charles Babbage, the "father of computers," at a party. She was fascinated by his Difference Engine and began a lasting intellectual correspondence with him.',
        'In 1843, Ada published her translation of Italian mathematician Luigi Menabrea\'s article on Babbage\'s Analytical Engine. Her extensive notes, labeled A through G, were three times longer than the original article.',
        'Note G contained what is recognized as the first computer algorithm — a method for the Analytical Engine to compute Bernoulli numbers. This is why Ada is often called the first computer programmer.',
        'Ada Lovelace had a remarkable vision of computing that went far beyond her contemporaries. She predicted that machines could be used to compose music, produce graphics, and perform tasks beyond pure calculation.',
        'She wrote: "The Analytical Engine weaves algebraical patterns just as the Jacquard loom weaves flowers and leaves." This metaphor brilliantly connected textile manufacturing with computational processes.',
        'Despite her intellectual brilliance, Ada faced the social constraints of Victorian England. As a woman, she could not attend university, join scientific societies, or publish under her own name initially.',
        'In 1980, the U.S. Department of Defense named their newly developed programming language "Ada" in honor of Ada Lovelace, recognizing her as a pioneer in computing.',
        'Ada died of uterine cancer on November 27, 1852, at just 36 years old. Her contributions to computing were largely forgotten until the 20th century, when her notes were rediscovered and her visionary ideas recognized.',
    ],
    'Kalpana Chawla': [
        'Kalpana Chawla was born on March 17, 1962, in Karnal, Haryana, India. From an early age, she was fascinated by airplanes and used to watch them at the local flying club.',
        'Growing up in India, Kalpana challenged societal norms that limited opportunities for women. Her father initially opposed her ambition to become an engineer, but she persevered with the support of her mother.',
        'Kalpana earned her Bachelor of Engineering in Aeronautical Engineering from Punjab Engineering College in 1982. She was one of very few women in her engineering class.',
        'In 1984, Kalpana moved to the United States to pursue her Master\'s degree in Aerospace Engineering at the University of Texas at Arlington, followed by a PhD from the University of Colorado Boulder in 1988.',
        'Kalpana began working at NASA Ames Research Center in 1988, where she researched fluid dynamics and aerodynamics. Her work involved computational fluid dynamics on the Harrier jet and other projects.',
        'In 1994, NASA selected Kalpana Chawla as an astronaut candidate. After completing intensive training, including jet pilot training, she was assigned to her first space mission.',
        'On November 19, 1997, Kalpana flew on Space Shuttle Columbia (STS-87), becoming the first Indian-born woman to go to space. During the 15-day mission, she operated the robotic arm to deploy satellites.',
        'Kalpana Chawla was assigned to her second space mission, STS-107, on the Space Shuttle Columbia. The mission launched on January 16, 2003, with a crew of seven astronauts.',
        'On February 1, 2003, during re-entry into Earth\'s atmosphere, Space Shuttle Columbia disintegrated, killing all seven crew members, including Kalpana Chawla. The tragedy was caused by damage to the shuttle\'s thermal protection system.',
        'Kalpana Chawla has been posthumously honored with numerous awards including the Congressional Space Medal of Honor, NASA Space Flight Medal, and NASA Distinguished Service Medal. Streets, schools, and a Mars crater have been named after her.',
    ],
    'Rani Lakshmi Bai': [
        'Rani Lakshmi Bai was born Manikarnika Tambe on November 19, 1828, in Varanasi, India. Her father was a courtier in the Peshwa court, and she grew up with an unusual education for girls of that era.',
        'As a child, Manikarnika was given the nickname "Manu." She was raised among boys and trained in martial arts, horsemanship, sword fighting, and even shooting. She was also educated in academic subjects.',
        'In 1842, at age 14, she married Maharaja Gangadhar Rao Newalkar, the King of Jhansi, and was given the name Lakshmi Bai. She became a beloved queen known for her administrative abilities.',
        'After the death of their infant son and later the Maharaja himself in 1853, the British East India Company refused to recognize the adopted heir and annexed Jhansi under the Doctrine of Lapse, a policy that seized kingdoms without a natural male heir.',
        'When told to leave her palace, Rani Lakshmi Bai reportedly declared: "I shall not surrender my Jhansi!" This defiant statement became a rallying cry for the Indian resistance movement.',
        'When the Indian Rebellion of 1857 erupted, Rani Lakshmi Bai initially sought peaceful resolution but was forced into armed conflict. She organized her forces and governed Jhansi effectively during this tumultuous period.',
        'In March 1858, British forces under Sir Hugh Rose besieged Jhansi. Rani Lakshmi Bai personally led her troops in the defense of the city. After a fierce two-week battle, the fort was breached.',
        'Rani Lakshmi Bai escaped from Jhansi with a small group of guards, reportedly jumping her horse from the fort walls while carrying her adopted son on her back. She rode through the night to Kalpi.',
        'On June 18, 1858, during the battle for Gwalior, Rani Lakshmi Bai was killed fighting in battle. She was 29 years old. Even the British praised her bravery — Sir Hugh Rose called her "the bravest and best military leader of the rebels."',
        'Rani Lakshmi Bai became one of India\'s greatest national heroes. Her courage inspired the Indian independence movement for generations. She is celebrated in songs, poems, and literature as "Jhansi ki Rani" — the Queen of Jhansi.',
    ],
    'Rosalind Franklin': [
        'Rosalind Elsie Franklin was born on July 25, 1920, in Notting Hill, London, into a prominent and wealthy Anglo-Jewish family. Her family was deeply involved in social justice and public affairs.',
        'Rosalind excelled academically from a young age. She attended St Paul\'s Girls\' School, one of the few schools that taught physics and chemistry to girls. She knew from age 15 that she wanted to be a scientist.',
        'In 1941, Rosalind graduated from Newnham College, Cambridge, with a degree in Natural Sciences, specializing in chemistry. However, because of her gender, Cambridge did not grant her a full degree until 1947.',
        'During World War II, Rosalind studied the porosity of coal for the British Coal Utilisation Research Association. Her research was vital to the war effort and formed the basis of her PhD, which she received from Cambridge in 1945.',
        'From 1947 to 1950, Rosalind worked in Paris at the Laboratoire Central des Services Chimiques, where she mastered the technique of X-ray diffraction. This expertise would prove crucial to her later work on DNA.',
        'In 1951, Rosalind joined King\'s College London to work on DNA structure. She applied her X-ray diffraction skills to study DNA fibers, producing increasingly clear images of the molecule.',
        'In May 1952, Rosalind Franklin captured the legendary Photo 51, an X-ray diffraction image of DNA in its B-form. This image provided crucial evidence that DNA had a helical structure.',
        'Without Rosalind\'s knowledge or consent, Maurice Wilkins showed Photo 51 to James Watson in January 1953. Watson and Crick used the image and her unpublished data to build their famous double helix model of DNA.',
        'Watson and Crick published their DNA model in Nature in April 1953. Rosalind\'s contribution was acknowledged only in a footnote, though her data was essential to their discovery.',
        'Rosalind Franklin died of ovarian cancer on April 16, 1958, at the age of 37. In 1962, Watson, Crick, and Wilkins received the Nobel Prize for the DNA discovery. Nobel Prizes are not awarded posthumously, and her contribution remained largely unacknowledged for decades.',
    ],
};

async function seed() {
    try {
        const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/herstory-ai';
        await mongoose.connect(mongoUri);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await Woman.deleteMany({});
        await Knowledge.deleteMany({});
        console.log('🧹 Cleared existing data');

        // Seed women
        const createdWomen = await Woman.insertMany(womenData);
        console.log(`👩 Seeded ${createdWomen.length} historical figures`);

        // Seed knowledge chunks with mock embeddings
        let totalChunks = 0;
        for (const woman of createdWomen) {
            const chunks = knowledgeData[woman.name];
            if (chunks) {
                const knowledgeDocs = chunks.map((chunk) => ({
                    womanId: woman._id,
                    textChunk: chunk,
                    embedding: generateMockEmbedding(chunk),
                }));
                await Knowledge.insertMany(knowledgeDocs);
                totalChunks += knowledgeDocs.length;
                console.log(`  📚 ${woman.name}: ${knowledgeDocs.length} knowledge chunks`);
            }
        }

        console.log(`\n✨ Seeding complete! ${createdWomen.length} women, ${totalChunks} knowledge chunks`);
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error.message);
        process.exit(1);
    }
}

seed();
