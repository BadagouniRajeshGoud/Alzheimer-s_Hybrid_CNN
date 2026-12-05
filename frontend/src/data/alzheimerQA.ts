export interface QAItem {
  question: string;
  answer: string;
  keywords: string[];
}

export const alzheimerQA: QAItem[] = [
  {
    question: "What is Alzheimer's disease?",
    answer: "Alzheimer's disease is a progressive neurological disorder that causes brain cells to degenerate and die. It's the most common cause of dementia — a continuous decline in thinking, behavioral and social skills that affects a person's ability to function independently.",
    keywords: ["what", "alzheimer", "disease", "definition", "explain"]
  },
  {
    question: "What are the early symptoms of Alzheimer's?",
    answer: "Early symptoms include: memory loss that disrupts daily life, challenges in planning or solving problems, difficulty completing familiar tasks, confusion with time or place, trouble understanding visual images, new problems with words in speaking or writing, misplacing things and losing the ability to retrace steps, decreased or poor judgment, withdrawal from work or social activities, and changes in mood and personality.",
    keywords: ["early", "symptoms", "signs", "first", "beginning", "start"]
  },
  {
    question: "How is Alzheimer's diagnosed?",
    answer: "Alzheimer's is diagnosed through a comprehensive assessment including: medical history review, physical and neurological examinations, cognitive and memory tests (like Mini-Mental State Exam), brain imaging (MRI, CT, PET scans) to detect brain changes, and sometimes cerebrospinal fluid analysis or genetic testing. Our AI system uses MRI scans to assist in detection.",
    keywords: ["diagnose", "diagnosis", "detect", "test", "how", "find"]
  },
  {
    question: "What is the role of MRI in Alzheimer's detection?",
    answer: "MRI (Magnetic Resonance Imaging) plays a crucial role in Alzheimer's detection by providing detailed images of brain structure. It can detect brain atrophy (shrinkage), particularly in the hippocampus and temporal lobes, which are early signs of Alzheimer's. Our CNN + SVM model analyzes these MRI patterns to classify cognitive impairment levels.",
    keywords: ["mri", "imaging", "scan", "brain", "role", "magnetic"]
  },
  {
    question: "What is the difference between mild and moderate impairment?",
    answer: "Mild Cognitive Impairment (MCI) involves noticeable cognitive changes that don't significantly interfere with daily life - like forgetting appointments or losing train of thought. Moderate impairment shows more pronounced symptoms: confusion about events, difficulty with daily tasks, personality changes, and needing assistance with some activities. Our model distinguishes between No Impairment, Very Mild, Mild, and Moderate stages.",
    keywords: ["mild", "moderate", "difference", "stages", "levels", "compare"]
  },
  {
    question: "Is Alzheimer's hereditary?",
    answer: "Genetics can play a role in Alzheimer's risk. Early-onset Alzheimer's (before age 65) has a stronger genetic link, with mutations in APP, PSEN1, or PSEN2 genes. Late-onset Alzheimer's is influenced by the APOE-e4 gene variant, which increases risk but doesn't guarantee development. However, many people with these genes never develop Alzheimer's, and many without them do.",
    keywords: ["hereditary", "genetic", "inherit", "family", "genes", "passed"]
  },
  {
    question: "What are the treatment options for Alzheimer's?",
    answer: "Current treatments focus on managing symptoms: Cholinesterase inhibitors (Donepezil, Rivastigmine, Galantamine) for mild to moderate stages. Memantine for moderate to severe stages. Newer treatments like Aducanumab target amyloid plaques. Non-drug approaches include cognitive stimulation therapy, physical exercise, and lifestyle modifications. Early detection through systems like ours can help begin treatment sooner.",
    keywords: ["treatment", "cure", "medicine", "therapy", "medication", "drug"]
  },
  {
    question: "Can Alzheimer's be prevented?",
    answer: "While there's no guaranteed prevention, research suggests reducing risk through: regular physical exercise, heart-healthy diet (Mediterranean diet), mental stimulation and learning, quality sleep, social engagement, managing cardiovascular risk factors (blood pressure, diabetes, cholesterol), and avoiding head injuries. Early detection through screening can help with timely intervention.",
    keywords: ["prevent", "prevention", "avoid", "reduce", "risk", "stop"]
  },
  {
    question: "How does your AI system work?",
    answer: "Our system uses a hybrid CNN (Convolutional Neural Network) + SVM (Support Vector Machine) approach. The CNN extracts complex features from MRI brain scans, learning patterns associated with different cognitive states. The SVM then classifies these features into four categories: No Impairment, Very Mild, Mild, or Moderate Impairment. This combination provides robust and accurate predictions.",
    keywords: ["ai", "system", "work", "model", "cnn", "svm", "how", "machine"]
  },
  {
    question: "What is a CNN in machine learning?",
    answer: "A Convolutional Neural Network (CNN) is a deep learning algorithm specifically designed for image analysis. It uses convolutional layers to automatically detect features like edges, textures, and complex patterns in images. For MRI analysis, the CNN learns to identify brain structural changes associated with Alzheimer's without needing manual feature extraction.",
    keywords: ["cnn", "convolutional", "neural", "network", "deep", "learning"]
  },
  {
    question: "What is an SVM classifier?",
    answer: "Support Vector Machine (SVM) is a supervised machine learning algorithm used for classification. It finds the optimal hyperplane that separates different classes in high-dimensional space. In our system, SVM takes the features extracted by CNN and classifies them into impairment categories. SVMs are known for their effectiveness in high-dimensional spaces and robustness against overfitting.",
    keywords: ["svm", "support", "vector", "machine", "classifier", "algorithm"]
  },
  {
    question: "How accurate is this AI detection system?",
    answer: "Our CNN + SVM hybrid model has been trained on validated MRI datasets and shows promising accuracy in distinguishing between different levels of cognitive impairment. The confidence score shown with each prediction indicates the model's certainty. However, this is a research tool and should not replace professional medical diagnosis.",
    keywords: ["accurate", "accuracy", "reliable", "performance", "precision", "correct"]
  },
  {
    question: "What MRI images should I upload?",
    answer: "For best results, upload: structural brain MRI scans (T1-weighted preferred), clear axial or sagittal views, images in JPG or PNG format, scans that show the full brain structure. Avoid uploading: blurry or low-quality images, partial brain scans, heavily processed or annotated images. The model works best with standard clinical MRI formats.",
    keywords: ["upload", "image", "format", "mri", "scan", "type", "quality"]
  },
  {
    question: "What does confidence score mean?",
    answer: "The confidence score (0-100%) indicates how certain the AI model is about its prediction. Higher scores (>80%) suggest the model is very confident in its classification. Lower scores indicate more uncertainty, which could mean the image is ambiguous, unusual, or doesn't clearly match patterns the model learned. Always consult a doctor regardless of confidence level.",
    keywords: ["confidence", "score", "percentage", "certainty", "sure", "mean"]
  },
  {
    question: "When should I see a doctor about Alzheimer's?",
    answer: "Consult a doctor if you notice: persistent memory problems affecting daily life, difficulty with familiar tasks, confusion about time or place, trouble with words, poor judgment, mood or personality changes, or if our AI system detects any level of impairment. Early medical evaluation is crucial - don't wait for symptoms to worsen.",
    keywords: ["doctor", "consult", "when", "see", "medical", "professional", "visit"]
  },
  {
    question: "What is the hippocampus?",
    answer: "The hippocampus is a curved structure deep in the brain's temporal lobe, crucial for forming new memories and spatial navigation. In Alzheimer's disease, the hippocampus is one of the first regions affected, which is why memory loss is an early symptom. MRI scans can detect hippocampal atrophy (shrinkage), which our AI model analyzes.",
    keywords: ["hippocampus", "brain", "memory", "structure", "region", "temporal"]
  },
  {
    question: "What causes brain atrophy in Alzheimer's?",
    answer: "Brain atrophy in Alzheimer's is caused by: accumulation of amyloid-beta plaques between neurons, formation of tau protein tangles inside neurons, chronic inflammation in the brain, synaptic loss and neuronal death. These processes lead to progressive shrinkage of brain tissue, particularly in areas controlling memory and cognition.",
    keywords: ["atrophy", "shrink", "cause", "brain", "tissue", "loss", "why"]
  },
  {
    question: "What are amyloid plaques?",
    answer: "Amyloid plaques are abnormal clusters of protein fragments (beta-amyloid) that build up between nerve cells in the brain. These sticky plaques disrupt cell-to-cell communication and trigger immune responses that may damage neurons. While some plaque formation occurs with normal aging, excessive accumulation is a hallmark of Alzheimer's disease.",
    keywords: ["amyloid", "plaque", "protein", "beta", "buildup", "deposits"]
  },
  {
    question: "What are tau tangles?",
    answer: "Tau tangles (neurofibrillary tangles) are twisted fibers of tau protein that accumulate inside brain cells. Normally, tau helps stabilize internal structures called microtubules. In Alzheimer's, tau proteins become abnormal, detach from microtubules, and stick together forming tangles. This disrupts the cell's transport system and leads to cell death.",
    keywords: ["tau", "tangle", "protein", "neurofibrillary", "fiber", "inside"]
  },
  {
    question: "What is dementia?",
    answer: "Dementia is an umbrella term for symptoms affecting memory, thinking, and social abilities severely enough to interfere with daily life. It's not a specific disease but a group of symptoms caused by various conditions. Alzheimer's disease is the most common cause (60-80% of cases). Other types include vascular dementia, Lewy body dementia, and frontotemporal dementia.",
    keywords: ["dementia", "what", "definition", "types", "cognitive", "decline"]
  },
  {
    question: "How does Alzheimer's differ from normal aging?",
    answer: "Normal aging may include: occasionally forgetting names but remembering later, sometimes misplacing items, taking longer to recall information. Alzheimer's shows: persistent memory loss affecting daily life, forgetting recently learned information, inability to retrace steps, getting lost in familiar places, personality changes, difficulty with basic tasks. Key difference: Alzheimer's symptoms progressively worsen and interfere with independence.",
    keywords: ["normal", "aging", "difference", "age", "old", "memory", "forget"]
  },
  {
    question: "What is Very Mild Impairment?",
    answer: "Very Mild Impairment (or Very Mild Cognitive Decline) represents the earliest detectable stage of cognitive decline. Symptoms are subtle: slight memory lapses, minor word-finding difficulties, losing track of conversations occasionally. These changes are often only noticeable to the individual or close family members and don't significantly impact daily functioning.",
    keywords: ["very", "mild", "early", "stage", "slight", "subtle", "beginning"]
  },
  {
    question: "What is No Impairment classification?",
    answer: "A 'No Impairment' classification means the AI model did not detect significant patterns associated with cognitive decline in the MRI scan. The brain structure appears normal for typical age-related changes. However, this doesn't guarantee absence of early-stage disease - it indicates the scan didn't show characteristic changes our model was trained to detect.",
    keywords: ["no", "impairment", "normal", "healthy", "negative", "clear"]
  },
  {
    question: "Can stress cause memory problems?",
    answer: "Yes, stress can significantly impact memory and cognition. Chronic stress elevates cortisol levels, which can impair hippocampal function and memory formation. Stress-related memory issues are usually temporary and reversible, unlike Alzheimer's. Other reversible causes include: depression, sleep deprivation, medication side effects, vitamin deficiencies, and thyroid problems.",
    keywords: ["stress", "anxiety", "memory", "temporary", "reversible", "cause"]
  },
  {
    question: "What lifestyle changes help brain health?",
    answer: "Brain-healthy lifestyle includes: regular aerobic exercise (150 min/week), Mediterranean or MIND diet rich in vegetables, fish, and healthy fats, quality sleep (7-8 hours), mental stimulation (learning, puzzles, reading), social engagement, stress management through meditation or relaxation, limiting alcohol, not smoking, and managing chronic conditions like diabetes and hypertension.",
    keywords: ["lifestyle", "healthy", "brain", "exercise", "diet", "sleep", "change"]
  },
  {
    question: "What is the MIND diet?",
    answer: "The MIND diet (Mediterranean-DASH Intervention for Neurodegenerative Delay) combines Mediterranean and DASH diets for brain health. It emphasizes: green leafy vegetables, other vegetables, berries, nuts, whole grains, fish, poultry, olive oil, and wine in moderation. It limits: red meat, butter/margarine, cheese, pastries/sweets, and fried/fast food. Studies show it may reduce Alzheimer's risk by up to 53%.",
    keywords: ["mind", "diet", "food", "eat", "nutrition", "mediterranean"]
  },
  {
    question: "How does exercise help prevent Alzheimer's?",
    answer: "Exercise benefits the brain through: increased blood flow delivering oxygen and nutrients, promotion of new brain cell growth (neurogenesis), enhanced synaptic plasticity, reduced inflammation, lower risk of cardiovascular disease, improved sleep quality, stress reduction, and potential reduction of amyloid plaque buildup. Both aerobic exercise and strength training are beneficial.",
    keywords: ["exercise", "physical", "activity", "workout", "fitness", "help"]
  },
  {
    question: "What is cognitive reserve?",
    answer: "Cognitive reserve is the brain's ability to improvise and find alternate ways of completing tasks, developed through lifetime mental activities. Higher cognitive reserve (from education, complex occupation, social/mental stimulation) may help resist brain damage and delay symptom onset. Building cognitive reserve through learning and mental challenges can be protective.",
    keywords: ["cognitive", "reserve", "brain", "mental", "capacity", "resilience"]
  },
  {
    question: "Can young people get Alzheimer's?",
    answer: "Yes, early-onset Alzheimer's can occur before age 65, sometimes as early as the 30s or 40s. It represents about 5% of all cases and often has stronger genetic components. Symptoms are similar to late-onset but may progress faster. Diagnosis can be challenging as doctors may not initially consider Alzheimer's in younger patients.",
    keywords: ["young", "early", "onset", "age", "30", "40", "younger"]
  },
  {
    question: "What support is available for Alzheimer's patients?",
    answer: "Support options include: memory care facilities and adult day programs, support groups (Alzheimer's Association, local chapters), home health aides and respite care, occupational and speech therapy, cognitive behavioral therapy, legal and financial planning assistance, caregiver support programs, online resources and helplines (24/7 Alzheimer's Association helpline: 1-800-272-3900).",
    keywords: ["support", "help", "care", "resources", "assistance", "caregiver"]
  },
  {
    question: "How can I help a loved one with Alzheimer's?",
    answer: "Supporting a loved one involves: learning about the disease progression, being patient and maintaining routine, using simple communication (short sentences, one instruction at a time), creating a safe home environment, engaging them in meaningful activities, taking care of your own health (caregiver burnout is real), joining support groups, and planning for future care needs early.",
    keywords: ["help", "loved", "family", "care", "support", "patient", "someone"]
  },
  {
    question: "What are the stages of Alzheimer's?",
    answer: "Alzheimer's progresses through stages: 1) Preclinical (no symptoms, brain changes beginning), 2) Mild Cognitive Impairment (subtle memory problems), 3) Mild Alzheimer's (memory loss, confusion, getting lost), 4) Moderate Alzheimer's (increased confusion, difficulty recognizing family, behavioral changes), 5) Severe Alzheimer's (loss of communication, total dependence, physical decline). Duration varies from 4-20 years.",
    keywords: ["stages", "progression", "phase", "advance", "develop", "timeline"]
  },
  {
    question: "Is Alzheimer's fatal?",
    answer: "Alzheimer's is ultimately a terminal disease. It's the 6th leading cause of death in the United States. Death typically occurs 4-8 years after diagnosis, though some live up to 20 years. The disease itself destroys brain cells controlling vital functions. Most deaths result from complications like pneumonia (due to aspiration), infections, or malnutrition in late stages.",
    keywords: ["fatal", "death", "die", "terminal", "life", "expectancy", "deadly"]
  },
  {
    question: "What research is being done on Alzheimer's?",
    answer: "Current research focuses on: anti-amyloid therapies (removing plaques), tau-targeting treatments, anti-inflammatory approaches, gene therapy, lifestyle intervention studies, early detection biomarkers, blood tests for diagnosis, vaccine development, and AI/machine learning for early detection (like our system). Clinical trials are ongoing for many promising treatments.",
    keywords: ["research", "study", "trial", "new", "future", "development", "cure"]
  },
  {
    question: "What is Aducanumab?",
    answer: "Aducanumab (Aduhelm) is an FDA-approved monoclonal antibody that targets and helps remove amyloid plaques from the brain. It was the first drug approved to address an underlying cause of Alzheimer's rather than just symptoms. Its approval was controversial due to mixed clinical trial results, and it requires regular IV infusions and monitoring for brain swelling.",
    keywords: ["aducanumab", "aduhelm", "drug", "medication", "treatment", "new", "fda"]
  },
  {
    question: "How much does Alzheimer's care cost?",
    answer: "Alzheimer's care is expensive: average lifetime cost per patient is $350,000+. Annual costs range from $30,000 for mild cases to $100,000+ for severe cases requiring 24-hour care. Costs include: medical care, medications, home modifications, professional caregiving, and residential care ($5,000-15,000/month for memory care). Medicare covers some costs; Medicaid may help once assets are depleted.",
    keywords: ["cost", "expensive", "money", "price", "afford", "insurance", "pay"]
  },
  {
    question: "What is sundowning?",
    answer: "Sundowning (sundowner's syndrome) is a common Alzheimer's symptom where confusion, agitation, and anxiety worsen in late afternoon and evening. Causes may include fatigue, low lighting, internal body clock disruption, and inability to separate dreams from reality. Management includes: maintaining routines, bright lighting in afternoon, limiting caffeine and daytime naps, and calming evening activities.",
    keywords: ["sundowning", "evening", "afternoon", "agitation", "confusion", "night"]
  },
  {
    question: "What is wandering in Alzheimer's?",
    answer: "Wandering is a dangerous behavior where Alzheimer's patients walk aimlessly, often without awareness of their actions or destination. Up to 60% of dementia patients wander. Triggers include: disorientation, searching for something/someone, restlessness, or following past routines. Safety measures include: door alarms, GPS tracking devices, Medic Alert + Safe Return registration, and supervised environments.",
    keywords: ["wandering", "lost", "walk", "wander", "missing", "safety", "danger"]
  },
  {
    question: "Can Alzheimer's be detected before symptoms appear?",
    answer: "Yes, research shows brain changes begin 15-20 years before symptoms. Early detection methods include: PET scans showing amyloid/tau buildup, MRI detecting subtle brain changes, cerebrospinal fluid biomarkers, and emerging blood tests. Our AI system aims to detect early patterns in MRI scans. Early detection enables lifestyle interventions and clinical trial participation.",
    keywords: ["early", "detect", "before", "symptoms", "preclinical", "advance", "predict"]
  },
  {
    question: "What should I do if the AI detects impairment?",
    answer: "If our system detects any level of impairment: 1) Don't panic - this is a screening tool, not a diagnosis, 2) Schedule an appointment with your doctor or neurologist, 3) Bring the prediction results to your appointment, 4) Request comprehensive cognitive testing, 5) Consider getting a second opinion, 6) Remember that many factors can affect results, and professional evaluation is essential.",
    keywords: ["detect", "positive", "impairment", "result", "next", "do", "steps"]
  },
  {
    question: "Is this AI system FDA approved?",
    answer: "This AI detection system is a research and educational tool, not an FDA-approved medical device. It should not be used as a sole basis for medical decisions. The system is designed to assist and raise awareness about early detection possibilities. Always consult qualified healthcare professionals for medical diagnosis and treatment decisions.",
    keywords: ["fda", "approved", "medical", "device", "certified", "legal", "official"]
  },
  {
    question: "What dataset was used to train this model?",
    answer: "Our model was trained on validated MRI datasets containing brain scans classified into cognitive impairment categories. Training involved thousands of labeled images to learn patterns associated with healthy brains and various impairment levels. The CNN learned feature extraction from images, while SVM was trained for final classification. Specific dataset details are documented in our research paper.",
    keywords: ["dataset", "train", "data", "learn", "images", "source", "how"]
  },
  {
    question: "Can medications cause memory problems?",
    answer: "Yes, several medications can cause memory issues: anticholinergics (allergy meds, sleep aids), benzodiazepines (anxiety medications), some blood pressure medications, antidepressants, anticonvulsants, opioid painkillers, and sleep medications. These effects are usually reversible when medication is changed. Always consult your doctor before stopping medications - but mention memory concerns.",
    keywords: ["medication", "drug", "medicine", "cause", "memory", "side", "effect"]
  },
  {
    question: "What is vascular dementia?",
    answer: "Vascular dementia is the second most common dementia type, caused by reduced blood flow to the brain from strokes or blood vessel damage. Unlike Alzheimer's, symptoms may appear suddenly after stroke or progress stepwise. Risk factors include: high blood pressure, diabetes, high cholesterol, smoking. Some people have mixed dementia (Alzheimer's + vascular).",
    keywords: ["vascular", "dementia", "stroke", "blood", "vessel", "type", "other"]
  },
  {
    question: "What is Lewy body dementia?",
    answer: "Lewy body dementia is caused by abnormal protein deposits (Lewy bodies) in the brain. It shares features with both Alzheimer's and Parkinson's disease. Distinctive symptoms include: visual hallucinations, fluctuating attention, REM sleep behavior disorder, and movement problems. It's often misdiagnosed. Actor Robin Williams had Lewy body dementia.",
    keywords: ["lewy", "body", "dementia", "type", "protein", "parkinson", "hallucination"]
  },
  {
    question: "What is frontotemporal dementia?",
    answer: "Frontotemporal dementia (FTD) primarily affects the frontal and temporal lobes, causing personality, behavior, and language changes rather than memory problems initially. It typically starts earlier (45-65 years). Variants include behavioral variant FTD, semantic dementia, and progressive aphasia. Famous people with FTD include Bruce Willis.",
    keywords: ["frontotemporal", "ftd", "behavior", "personality", "language", "frontal"]
  },
  {
    question: "What is mild cognitive impairment (MCI)?",
    answer: "Mild Cognitive Impairment (MCI) is a stage between normal aging and dementia. People with MCI have noticeable cognitive decline but can still perform daily activities. About 10-15% of MCI cases progress to Alzheimer's annually, but some remain stable or even improve. MCI can affect memory (amnestic MCI) or other cognitive domains. Early intervention may help slow progression.",
    keywords: ["mci", "mild", "cognitive", "impairment", "between", "stage", "decline"]
  },
  {
    question: "Hello / Hi / How are you?",
    answer: "Hello! I'm the AlzDetect Q&A assistant, here to help answer your questions about Alzheimer's disease, our AI detection system, and brain health. How can I assist you today? Feel free to ask anything about symptoms, diagnosis, treatment, or how our MRI analysis works.",
    keywords: ["hello", "hi", "hey", "how", "are", "you", "help", "good", "morning", "evening"]
  },
  {
    question: "Thank you / Thanks",
    answer: "You're welcome! I'm glad I could help. If you have any more questions about Alzheimer's disease, brain health, or our AI detection system, feel free to ask. Take care, and remember - early awareness and healthy lifestyle choices can make a difference. Stay informed and stay healthy!",
    keywords: ["thank", "thanks", "appreciate", "helpful", "great", "awesome"]
  }
];

export const findBestMatch = (query: string): string => {
  const normalizedQuery = query.toLowerCase().trim();
  
  // Check for exact greeting patterns
  const greetings = ["hi", "hello", "hey", "good morning", "good evening", "how are you"];
  if (greetings.some(g => normalizedQuery.includes(g))) {
    return alzheimerQA[alzheimerQA.length - 2].answer;
  }
  
  // Check for thank you patterns
  if (normalizedQuery.includes("thank") || normalizedQuery.includes("thanks")) {
    return alzheimerQA[alzheimerQA.length - 1].answer;
  }

  // Score each Q&A based on keyword matches
  let bestMatch: QAItem | null = null;
  let highestScore = 0;

  for (const qa of alzheimerQA) {
    let score = 0;
    
    // Check question similarity
    if (normalizedQuery.includes(qa.question.toLowerCase())) {
      score += 10;
    }
    
    // Check keyword matches
    for (const keyword of qa.keywords) {
      if (normalizedQuery.includes(keyword.toLowerCase())) {
        score += 2;
      }
    }
    
    // Check for word overlap with question
    const queryWords = normalizedQuery.split(/\s+/);
    const questionWords = qa.question.toLowerCase().split(/\s+/);
    for (const word of queryWords) {
      if (word.length > 2 && questionWords.includes(word)) {
        score += 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = qa;
    }
  }

  if (bestMatch && highestScore >= 2) {
    return bestMatch.answer;
  }

  return "I'm not sure I understand your question. Could you try rephrasing it? I can help with questions about Alzheimer's disease, its symptoms, diagnosis, treatment options, our AI detection system, MRI analysis, and brain health in general.";
};
