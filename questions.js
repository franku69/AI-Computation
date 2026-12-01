(() => {
  'use strict';
  // Questions and answer choices are transcribed from the supplied Lecture 11 assessment DOCX.
  // Answer choices and keys follow the supplied instructor assessment.
  const deepFreeze = value => { if(value && typeof value === 'object') {Object.values(value).forEach(deepFreeze);Object.freeze(value);} return value; };
  const bank=deepFreeze([
  {
    "id": "q01",
    "type": "choice",
    "number": 1,
    "topic": "Foundations of Intelligence",
    "q": "Which of the following best describes intelligence?",
    "opts": [
      "The ability to memorize large amounts of information",
      "The ability to acquire information, reason, learn, and adapt to achieve goals",
      "The ability to perform calculations quickly",
      "The ability to follow instructions without making decisions"
    ],
    "a": 1,
    "sourcePage": 1,
    "feedback": "The ability to acquire information, reason, learn, and adapt to achieve goals"
  },
  {
    "id": "q02",
    "type": "choice",
    "number": 2,
    "topic": "Foundations of Intelligence",
    "q": "A warehouse robot detects an obstacle and determines an alternative route. Which capability allows it to choose another route?",
    "opts": [
      "Perception",
      "Memorization",
      "Reasoning",
      "Sensing"
    ],
    "a": 2,
    "sourcePage": 1,
    "feedback": "Reasoning"
  },
  {
    "id": "q03",
    "type": "choice",
    "number": 3,
    "topic": "Foundations of Intelligence",
    "q": "Why does an AI system's ability to answer questions correctly not necessarily prove that it is conscious?",
    "opts": [
      "Intelligence and subjective experience are different concepts.",
      "Consciousness depends entirely on processing speed.",
      "Machines cannot perform intelligent tasks.",
      "Correct answers always indicate consciousness."
    ],
    "a": 0,
    "sourcePage": 1,
    "feedback": "Intelligence and subjective experience are different concepts."
  },
  {
    "id": "q04",
    "type": "choice",
    "number": 4,
    "topic": "Foundations of Intelligence",
    "q": "A student improves their programming skills through repeated practice and feedback. Which biological concept best explains this improvement?",
    "opts": [
      "Neural inhibition",
      "Reflex action",
      "Signal transmission",
      "Synaptic plasticity"
    ],
    "a": 3,
    "sourcePage": 1,
    "feedback": "Synaptic plasticity"
  },
  {
    "id": "q05",
    "type": "choice",
    "number": 5,
    "topic": "Artificial Intelligence",
    "q": "Which of the following correctly represents the relationship between AI, machine learning, deep learning, and modern LLMs, from broadest to most specific?",
    "opts": [
      "Machine Learning → AI → LLMs → Deep Learning",
      "Deep Learning → AI → Machine Learning → LLMs",
      "AI → Machine Learning → Deep Learning → LLMs",
      "LLMs → Deep Learning → AI → Machine Learning"
    ],
    "a": 2,
    "sourcePage": 1,
    "feedback": "AI → Machine Learning → Deep Learning → LLMs"
  },
  {
    "id": "q06",
    "type": "choice",
    "number": 6,
    "topic": "Artificial Intelligence",
    "q": "A robot follows predefined rules to determine the safest route through a warehouse. Which AI approach is primarily being used?",
    "opts": [
      "Symbolic AI",
      "Reinforcement learning",
      "Generative AI",
      "Unsupervised learning"
    ],
    "a": 0,
    "sourcePage": 2,
    "feedback": "Symbolic AI"
  },
  {
    "id": "q07",
    "type": "choice",
    "number": 7,
    "topic": "Artificial Intelligence",
    "q": "What is the primary purpose of Alan Turing's imitation game, commonly known as the Turing Test?",
    "opts": [
      "To determine how much information a computer can store",
      "To measure the processing speed of a computer",
      "To prove that a machine possesses consciousness",
      "To evaluate whether a machine's conversational behavior can be distinguished from a human's"
    ],
    "a": 3,
    "sourcePage": 2,
    "feedback": "To evaluate whether a machine's conversational behavior can be distinguished from a human's"
  },
  {
    "id": "q08",
    "type": "choice",
    "number": 8,
    "topic": "Artificial Intelligence",
    "q": "What is the central argument of John Searle's Chinese Room thought experiment?",
    "opts": [
      "Machines cannot process human languages.",
      "Correct manipulation of symbols does not necessarily establish genuine understanding.",
      "Understanding a language requires memorizing every possible sentence.",
      "All machines that communicate effectively are conscious."
    ],
    "a": 1,
    "sourcePage": 2,
    "feedback": "Correct manipulation of symbols does not necessarily establish genuine understanding."
  },
  {
    "id": "q09",
    "type": "choice",
    "number": 9,
    "topic": "Perception and Knowledge Representation",
    "q": "A robot's camera captures an image, and its AI identifies a box in the image. Which statement correctly distinguishes sensing from perception?",
    "opts": [
      "Sensing makes decisions, while perception collects information.",
      "Sensing and perception are exactly the same.",
      "Sensing collects information, while perception interprets it.",
      "Sensing interprets information, while perception stores it."
    ],
    "a": 2,
    "sourcePage": 2,
    "feedback": "Sensing collects information, while perception interprets it."
  },
  {
    "id": "q10",
    "type": "choice",
    "number": 10,
    "topic": "Perception and Knowledge Representation",
    "q": "Which computer vision technique is most appropriate for highlighting the boundaries or outline of an object?",
    "opts": [
      "Edge enhancement",
      "Smoothing",
      "Region finding",
      "Template matching"
    ],
    "a": 0,
    "sourcePage": 2,
    "feedback": "Edge enhancement"
  },
  {
    "id": "q11",
    "type": "choice",
    "number": 11,
    "topic": "Perception and Knowledge Representation",
    "q": "An AI understands that the word “bank” in the sentence “I deposited money at the bank” refers to a financial institution rather than a riverbank. What allows the AI to distinguish between these meanings?",
    "opts": [
      "Syntax",
      "Image processing",
      "Token identification alone",
      "Context"
    ],
    "a": 3,
    "sourcePage": 2,
    "feedback": "Context"
  },
  {
    "id": "q12",
    "type": "choice",
    "number": 12,
    "topic": "Reasoning and Search Algorithms",
    "q": "Consider the following statements:\nAll humans are mortal.\nSocrates is a human.\nTherefore, Socrates is mortal.\nWhat type of reasoning is demonstrated?",
    "opts": [
      "Inductive reasoning",
      "Deductive reasoning",
      "Reinforcement learning",
      "Meta-reasoning"
    ],
    "a": 1,
    "sourcePage": 3,
    "feedback": "Deductive reasoning"
  },
  {
    "id": "q13",
    "type": "choice",
    "number": 13,
    "topic": "Reasoning and Search Algorithms",
    "q": "Which search algorithm explores nodes level by level and guarantees the shortest number of moves when all moves have equal costs?",
    "opts": [
      "Breadth-First Search (BFS)",
      "Depth-First Search (DFS)",
      "Greedy Best-First Search",
      "Genetic Algorithm"
    ],
    "a": 0,
    "sourcePage": 3,
    "feedback": "Breadth-First Search (BFS)"
  },
  {
    "id": "q14",
    "type": "choice",
    "number": 14,
    "topic": "Reasoning and Search Algorithms",
    "q": "Consider the following search tree:\nStarting from node A and exploring from left to right, what is the correct traversal order using Depth-First Search (DFS)?",
    "opts": [
      "A → B → C → D → E",
      "A → C → B → D → E",
      "A → D → E → B → C",
      "A → B → D → E → C"
    ],
    "a": 3,
    "sourcePage": 3,
    "feedback": "A → B → D → E → C",
    "reference": {
      "type": "image",
      "src": "assets/ai-search-tree.png",
      "title": "SEARCH TREE",
      "alt": "Search tree: A has children B and C. B has children D and E. Left-to-right order is B then C, D then E."
    }
  },
  {
    "id": "q15",
    "type": "choice",
    "number": 15,
    "topic": "Reasoning and Search Algorithms",
    "q": "What makes the A* search algorithm different from Greedy Best-First Search?",
    "opts": [
      "A* explores nodes randomly.",
      "A* considers both the accumulated cost and the estimated remaining cost.",
      "A* considers only the estimated remaining cost.",
      "A* always explores every node before making a decision."
    ],
    "a": 1,
    "sourcePage": 3,
    "feedback": "A* considers both the accumulated cost and the estimated remaining cost."
  },
  {
    "id": "q16",
    "type": "choice",
    "number": 16,
    "topic": "Learning and Adaptation",
    "q": "An email application is trained using thousands of emails already labeled as either “spam” or “not spam.” What type of machine learning is being used?",
    "opts": [
      "Unsupervised learning",
      "Reinforcement learning",
      "Supervised learning",
      "Imitation learning"
    ],
    "a": 2,
    "sourcePage": 4,
    "feedback": "Supervised learning"
  },
  {
    "id": "q17",
    "type": "choice",
    "number": 17,
    "topic": "Learning and Adaptation",
    "q": "A language model learns to predict the missing or next word in a sentence using targets obtained from the text itself. What learning approach does this demonstrate?",
    "opts": [
      "Self-supervised learning",
      "Reinforcement learning",
      "Unsupervised clustering",
      "Imitation learning"
    ],
    "a": 0,
    "sourcePage": 4,
    "feedback": "Self-supervised learning"
  },
  {
    "id": "q18",
    "type": "choice",
    "number": 18,
    "topic": "Learning and Adaptation",
    "q": "An AI learns to play a video game by receiving rewards for winning and penalties for losing. Which learning approach is being applied?",
    "opts": [
      "Supervised learning",
      "Reinforcement learning",
      "Unsupervised learning",
      "Symbolic reasoning"
    ],
    "a": 1,
    "sourcePage": 4,
    "feedback": "Reinforcement learning"
  },
  {
    "id": "q19",
    "type": "choice",
    "number": 19,
    "topic": "Learning and Adaptation",
    "q": "A machine learning model produces the following results:\nWhat problem is most likely occurring?",
    "opts": [
      "The model has achieved perfect generalization.",
      "The model has successfully learned all possible patterns.",
      "The model is performing equally well on familiar and unfamiliar data.",
      "The model is experiencing overfitting."
    ],
    "a": 3,
    "sourcePage": 4,
    "feedback": "The model is experiencing overfitting.",
    "reference": {
      "type": "image",
      "src": "assets/ai-model-accuracy.png",
      "title": "MODEL ACCURACY",
      "alt": "Training accuracy: 98%. Validation accuracy: 73%."
    }
  },
  {
    "id": "q20",
    "type": "choice",
    "number": 20,
    "topic": "Artificial Neural Networks",
    "q": "In an artificial neural network, what is the primary purpose of weights?",
    "opts": [
      "To determine the number of training examples",
      "To permanently store every input",
      "To determine how strongly each input influences the computation",
      "To prevent neurons from producing outputs"
    ],
    "a": 2,
    "sourcePage": 4,
    "feedback": "To determine how strongly each input influences the computation"
  },
  {
    "id": "q21",
    "type": "choice",
    "number": 21,
    "topic": "Artificial Neural Networks",
    "q": "An artificial neuron receives the following inputs and weights:\nUsing the weighted sum formula: z = x₁w₁ + x₂w₂\nWhat is the weighted sum before applying the activation function?",
    "opts": [
      "4",
      "5",
      "3.5",
      "6"
    ],
    "a": 0,
    "sourcePage": 5,
    "referenceLabel": "Given values",
    "referenceCode": "Input  Value  Weight\nx₁     2      0.5\nx₂     3      1",
    "feedback": "4"
  },
  {
    "id": "q22",
    "type": "choice",
    "number": 22,
    "topic": "Artificial Neural Networks",
    "q": "A neural network is designed to distinguish images of cats from dogs. What is the primary function of its hidden layers?",
    "opts": [
      "To display the final prediction to the user",
      "To process and transform features such as edges, textures, and shapes",
      "To store the original images without processing them",
      "To prevent the network from adjusting its weights"
    ],
    "a": 1,
    "sourcePage": 5,
    "feedback": "To process and transform features such as edges, textures, and shapes"
  },
  {
    "id": "q23",
    "type": "choice",
    "number": 23,
    "topic": "Large Language Models (LLMs)",
    "q": "What is a token in a large language model?",
    "opts": [
      "A complete sentence that the AI has memorized",
      "A physical component of a computer",
      "A learned numerical weight inside a neural network",
      "A unit of encoded text that may represent a word, word fragment, or punctuation"
    ],
    "a": 3,
    "sourcePage": 5,
    "feedback": "A unit of encoded text that may represent a word, word fragment, or punctuation"
  },
  {
    "id": "q24",
    "type": "choice",
    "number": 24,
    "topic": "Large Language Models (LLMs)",
    "q": "A user enters the following prompt into an AI chatbot:\n“What is the biggest animal of all time?”\nWhich sequence correctly describes how a modern language model processes and generates a response?",
    "opts": [
      "Transformer → Tokenization → Output → Embeddings",
      "Embeddings → Output → Tokenization → Transformer",
      "Tokenization → Token IDs → Embeddings → Transformer → Next-token prediction",
      "Next-token prediction → Transformer → Tokenization → Embeddings"
    ],
    "a": 2,
    "sourcePage": 5,
    "feedback": "Tokenization → Token IDs → Embeddings → Transformer → Next-token prediction"
  },
  {
    "id": "q25",
    "type": "choice",
    "number": 25,
    "topic": "Large Language Models (LLMs)",
    "q": "A hypothetical language model has a context window of 10,000 tokens. Its current context contains:\nAssuming all these tokens remain in the context window, how many tokens are available for generation?",
    "opts": [
      "2,000 tokens",
      "1,000 tokens",
      "5,000 tokens",
      "9,000 tokens"
    ],
    "a": 1,
    "sourcePage": 5,
    "referenceLabel": "Given values",
    "referenceCode": "Content                  Tokens\nConversation history     5,000\nUploaded document        3,000\nInstructions and prompt  1,000\nMaximum context window   10,000",
    "feedback": "1,000 tokens"
  },
  {
    "id": "q26",
    "type": "choice",
    "number": 26,
    "topic": "Large Language Models (LLMs)",
    "q": "What is the primary purpose of masked self-attention in a decoder-only Transformer?",
    "opts": [
      "To combine relevant information from the current and earlier allowed token positions",
      "To allow the model to see tokens that have not yet been generated",
      "To remove all previous information from the conversation",
      "To update model weights whenever a user submits a prompt"
    ],
    "a": 0,
    "sourcePage": 6,
    "feedback": "To combine relevant information from the current and earlier allowed token positions"
  },
  {
    "id": "q27",
    "type": "choice",
    "number": 27,
    "topic": "Large Language Models (LLMs)",
    "q": "Why can an LLM generate different responses when given the same prompt multiple times?",
    "opts": [
      "It completely retrains itself after every response.",
      "It permanently changes its neural network architecture.",
      "It always retrieves a different prewritten answer from a database.",
      "Its decoding process may sample different tokens based on probabilities and generation settings."
    ],
    "a": 3,
    "sourcePage": 6,
    "feedback": "Its decoding process may sample different tokens based on probabilities and generation settings."
  },
  {
    "id": "q28",
    "type": "choice",
    "number": 28,
    "topic": "Large Language Models (LLMs)",
    "q": "A university wants to develop an AI chatbot that answers questions about current examination schedules using official university announcements. Which approach is most appropriate?",
    "opts": [
      "Train an entire language model from scratch whenever the schedule changes.",
      "Increase the temperature of the language model.",
      "Use Retrieval-Augmented Generation (RAG) to retrieve relevant official announcements.",
      "Increase the number of hidden layers whenever new information becomes available."
    ],
    "a": 2,
    "sourcePage": 6,
    "feedback": "Use Retrieval-Augmented Generation (RAG) to retrieve relevant official announcements."
  },
  {
    "id": "q29",
    "type": "choice",
    "number": 29,
    "topic": "Limitations and Responsible AI",
    "q": "An AI chatbot provides a convincing answer containing a research article that does not actually exist. What type of AI failure does this demonstrate?",
    "opts": [
      "Hallucination",
      "Synaptic plasticity",
      "Tokenization",
      "Generalization"
    ],
    "a": 0,
    "sourcePage": 6,
    "feedback": "Hallucination"
  },
  {
    "id": "q30",
    "type": "choice",
    "number": 30,
    "topic": "Limitations and Responsible AI",
    "q": "An organization introduces AI to automate repetitive tasks. However, some employees may lose their jobs because of automation. Which is the most responsible response?",
    "opts": [
      "Replace all employees immediately to maximize efficiency.",
      "Provide reskilling opportunities, transition support, and appropriate human oversight.",
      "Allow AI to make every organizational decision independently.",
      "Ignore the consequences because automation increases productivity."
    ],
    "a": 1,
    "sourcePage": 6,
    "feedback": "Provide reskilling opportunities, transition support, and appropriate human oversight."
  }
]);
  const worldIds=deepFreeze([["q01", "q02", "q03", "q04", "q05", "q06", "q07"], ["q08", "q09", "q10", "q11", "q12", "q13"], ["q14", "q15", "q16", "q17", "q18", "q19"], ["q20", "q21", "q22", "q23", "q24", "q25"], ["q26", "q27", "q28", "q29", "q30"]]);
  const byId=new Map(bank.map(item=>[item.id,item]));
  function get(id){const item=byId.get(id);if(!item)throw new Error('Unknown question: '+id);return item;}
  function validate(){
    if(bank.length!==30||bank.some(q=>q.type!=='choice'))throw new Error('Lecture 11 requires 30 MCQs.');
    if(new Set(bank.map(q=>q.id)).size!==30)throw new Error('Duplicate question IDs.');
    for(const q of bank){
      if(!q.q||!q.topic||q.opts.length!==4||!Number.isInteger(q.a)||q.a<0||q.a>3)throw new Error(q.id+' has invalid choices.');
    }
    const assigned=worldIds.flat();
    if(assigned.length!==30||new Set(assigned).size!==30||assigned.some(id=>!byId.has(id)))throw new Error('Invalid world assignment.');
    if(worldIds.map(ids=>ids.length).join(',')!=='7,6,6,6,5')throw new Error('World question counts changed.');
    return true;
  }
  window.BitboundQuestions=Object.freeze({bank,worldIds,get,validate,source:"CS111_Lecture_11_30_Item_Assessment_Improved_Visuals_v2.docx",version:"cs111-lecture11-ai-computation-v1"});
})();
