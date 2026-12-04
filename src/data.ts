export type Question = { prompt: string; options: string[]; answer: string; hint: string; };
export type Subject = { id: string; name: string; nepali: string; icon: string; color: string; description: string; level: string; questions: Question[]; };
export const subjects: Subject[] = [
 { id:'math', name:'Maths Mountain', nepali:'गणित', icon:'🔢', color:'peach', description:'Count, calculate and spot amazing patterns.', level:'Numbers & shapes', questions:[
  {prompt:'What is 7 + 5?',options:['10','12','13','15'],answer:'12',hint:'Start at 7 and count five more.'},
  {prompt:'Which shape has 3 sides?',options:['Circle','Square','Triangle','Rectangle'],answer:'Triangle',hint:'Tri means three!'},
  {prompt:'What number comes after 29?',options:['28','30','31','39'],answer:'30',hint:'Count one step forward.'},
  {prompt:'You have 4 apples and get 3 more. How many?',options:['6','7','8','9'],answer:'7',hint:'Put the groups together: 4 + 3.'}]},
 { id:'science', name:'Science Safari', nepali:'विज्ञान', icon:'🔬', color:'mint', description:'Explore the world and ask big questions.', level:'Explore & discover', questions:[
  {prompt:'What do plants need to make their food?',options:['Sunlight','Plastic','Sand only','Moonlight'],answer:'Sunlight',hint:'Think about the energy plants get from the Sun.'},
  {prompt:'Which one is a solid?',options:['Water vapour','Air','Ice','Steam'],answer:'Ice',hint:'A solid keeps its shape.'},
  {prompt:'Which sense organ helps you hear?',options:['Eyes','Ears','Nose','Tongue'],answer:'Ears',hint:'Listen carefully!'},
  {prompt:'What is the closest star to Earth?',options:['Sirius','The Sun','Polaris','Moon'],answer:'The Sun',hint:'It gives Earth light and warmth.'}]},
 { id:'physics', name:'Physics Playground', nepali:'भौतिकशास्त्र', icon:'🚀', color:'lavender', description:'Discover motion, light, sound and energy.', level:'How things work', questions:[
  {prompt:'What makes a ball roll down a hill?',options:['Gravity','A magnet','Sound','Light'],answer:'Gravity',hint:'It pulls objects toward Earth.'},
  {prompt:'Which object is the best conductor of electricity?',options:['Rubber','Wood','Copper','Paper'],answer:'Copper',hint:'Many electrical wires use this metal.'},
  {prompt:'What do we use to see objects?',options:['Sound','Light','Heat','Wind'],answer:'Light',hint:'It travels from a source and reflects into our eyes.'},
  {prompt:'A push or a pull is called a…',options:['Force','Shadow','Cloud','Shape'],answer:'Force',hint:'It can change how something moves.'}]},
 { id:'nepali', name:'Nepali Garden', nepali:'नेपाली', icon:'📚', color:'rose', description:'Grow your vocabulary and love for stories.', level:'शब्द र भाषा', questions:[
  {prompt:'“पानी” को अर्थ के हो?',options:['Fire','Water','Earth','Sky'],answer:'Water',hint:'हामी तिर्खा लाग्दा यो पिउँछौँ।'},
  {prompt:'“दिन” को विपरीत शब्द कुन हो?',options:['बिहान','साँझ','रात','उज्यालो'],answer:'रात',hint:'सूर्य अस्ताएपछि आउने समय।'},
  {prompt:'कुन शब्द जनावरको नाम हो?',options:['घर','बाघ','रातो','दौड'],answer:'बाघ',hint:'यो जंगलमा बस्ने जनावर हो।'},
  {prompt:'“फूल” को बहुवचन कुन हो?',options:['फूलहरू','फूले','फूलको','फूलमा'],answer:'फूलहरू',hint:'धेरै जनाउन “हरू” थपिन्छ।'}]},
 { id:'english', name:'English Island', nepali:'अङ्ग्रेजी', icon:'🔤', color:'blue', description:'Play with letters, words and sentences.', level:'Words & reading', questions:[
  {prompt:'Choose the correct plural of “child”.',options:['Childs','Children','Childes','Childrens'],answer:'Children',hint:'This is an irregular plural word.'},
  {prompt:'Which word is an adjective?',options:['Quickly','Happiness','Blue','Run'],answer:'Blue',hint:'An adjective describes a noun.'},
  {prompt:'Complete: She ___ reading a book.',options:['am','are','is','be'],answer:'is',hint:'Use “is” with she, he or it.'},
  {prompt:'What is the opposite of “brave”?',options:['Courageous','Afraid','Strong','Kind'],answer:'Afraid',hint:'Think of someone who feels scared.'}]},
 { id:'biology', name:'Biology Jungle', nepali:'जीवविज्ञान', icon:'🦋', color:'green', description:'Meet plants, animals and living things.', level:'Life around us', questions:[
  {prompt:'Which animal is a mammal?',options:['Frog','Butterfly','Dolphin','Lizard'],answer:'Dolphin',hint:'Mammals breathe air and feed milk to their young.'},
  {prompt:'Which part of a plant absorbs water?',options:['Flower','Root','Fruit','Leaf'],answer:'Root',hint:'It grows under the soil.'},
  {prompt:'What do bees collect from flowers?',options:['Nectar','Pebbles','Leaves','Sand'],answer:'Nectar',hint:'They use it to make honey.'},
  {prompt:'Which of these animals lays eggs?',options:['Cat','Cow','Hen','Dog'],answer:'Hen',hint:'You may find its eggs in a nest.'}]}
];