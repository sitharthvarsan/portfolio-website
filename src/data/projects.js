// Logo filename map — keys are case-insensitive, values are exact on-disk names
// (case-sensitive on Linux hosts). Logos live in /assets/certificate/image/logo/.
export const TECH_LOGOS = {
  python: 'Python',
  tensorflow: 'Tensorflow',
  logisticregression: 'Logisticregression',
  sbert: 'Sbert',
  bert: 'Bert',
  kmean: 'kmean',
  randomforest: 'Randomforest',
  paddleocr: 'PaddleOCR',
  xgboost: 'Xgboost',
  neuralnetwork: 'Neuralnetwork',
  scikitlearn: 'scikitlearn',
};

export const logoSrc = (tech) =>
  `/assets/certificate/image/logo/${TECH_LOGOS[tech.toLowerCase()] || tech}.png`;

export const projects = [
  {
    id: 'brain',
    title: 'Harmful Brain Activity Classification',
    blurb: 'Real-time EEG classification with CNNs and transfer learning.',
    tags: ['Deep Learning', 'Healthcare'],
    tech: ['Python', 'Tensorflow', 'Logisticregression'],
    image: '/assets/certificate/image/brain.png',
    github:
      'https://github.com/sitharthvarsan/Harmful-Brain-Activity-Classification-with-KerasCV-and-Keras',
    caseStudy: {
      problem:
        'Neurologists need to spot harmful brain-activity patterns in continuous EEG recordings, where manual review is slow and inconsistent.',
      approach:
        'Built a KerasCV / CNN pipeline with transfer learning over spectrogram representations of EEG signals, with careful preprocessing and augmentation.',
      result:
        'A model that flags abnormal patterns in near real time, reducing the manual screening burden.',
      stack: ['KerasCV', 'TensorFlow', 'CNNs', 'Transfer Learning'],
    },
  },
  {
    id: 'tweets',
    title: 'Disaster Tweet Classification',
    blurb: 'NLP pipeline comparing SBERT, Word2Vec and TF-IDF embeddings.',
    tags: ['NLP', 'Machine Learning'],
    tech: ['Python', 'Sbert', 'Bert'],
    image: '/assets/certificate/image/twitter.png',
    github: 'https://github.com/sitharthvarsan/Disaster-Tweets-Classification-using-NLP',
    caseStudy: {
      problem:
        'During emergencies, separating genuine disaster tweets from noise helps responders prioritise.',
      approach:
        'Compared TF-IDF, Word2Vec and SBERT sentence embeddings as features for a Logistic Regression classifier, evaluating trade-offs between accuracy and cost.',
      result:
        'A clear read on which embedding strategy best balances signal quality and inference cost for short-text classification.',
      stack: ['SBERT', 'Word2Vec', 'TF-IDF', 'Logistic Regression'],
    },
  },
  {
    id: 'ddos',
    title: 'DDoS Detection with ML',
    blurb: 'Network-traffic anomaly detection for real-time threat mitigation.',
    tags: ['Machine Learning', 'Security'],
    tech: ['Python', 'kmean', 'Randomforest'],
    image: '/assets/certificate/image/DDOS.png',
    github: 'https://github.com/sitharthvarsan/DDOS-Detection-using-Machine-Learning',
    caseStudy: {
      problem:
        'DDoS attacks must be identified fast enough to mitigate them before services degrade.',
      approach:
        'Combined Random Forest classification with K-Means clustering and deep-learning models over network-traffic features to flag anomalous flows.',
      result:
        'A detection approach suited to real-time traffic, surfacing suspicious patterns for mitigation.',
      stack: ['Random Forest', 'K-Means', 'Deep Learning'],
    },
  },
  {
    id: 'yolo',
    title: 'Video to Annotated Output (YOLOv8)',
    blurb: 'Automated object-detection pipeline from raw video to annotations.',
    tags: ['Computer Vision'],
    tech: ['python'],
    image: '/assets/certificate/image/computer-vision.png',
    github:
      'https://github.com/sitharthvarsan/Problem-Solution-From-Raw-Video-to-Annotated-Output-YOLOv8-Detection-Pipeline-',
    caseStudy: {
      problem:
        'Turning raw video into labelled, annotated output by hand is tedious and does not scale.',
      approach:
        'Built an end-to-end YOLOv8 detection pipeline that ingests raw video and emits annotated frames automatically.',
      result:
        'A repeatable automation that removes manual annotation steps from the workflow.',
      stack: ['YOLOv8', 'OpenCV', 'Python'],
    },
  },
  {
    id: 'lpr',
    title: 'License Plate Recognition',
    blurb: 'OCR pipeline with PaddleOCR + YOLOv8 and image preprocessing.',
    tags: ['Computer Vision'],
    tech: ['Python', 'PaddleOCR'],
    image: '/assets/certificate/image/lpr.png',
    github: 'https://github.com/sitharthvarsan/LICENCE-PLATE-RECOGNITION-USING-IVP',
    caseStudy: {
      problem:
        'Reading plates reliably means handling blur, angle and lighting before OCR can succeed.',
      approach:
        'Paired YOLOv8 plate detection with PaddleOCR and an image-preprocessing stage, comparing OCR pipelines head to head.',
      result:
        'Reached ~83% recognition accuracy across the evaluated pipelines.',
      stack: ['PaddleOCR', 'YOLOv8', 'Image Processing'],
    },
  },
  {
    id: 'heart',
    title: 'Coronary Heart Disease Prediction',
    blurb: 'Risk assessment from patient data with gradient boosting and NNs.',
    tags: ['Machine Learning', 'Healthcare'],
    tech: ['Python', 'Xgboost', 'Neuralnetwork'],
    image: '/assets/certificate/image/heart-disease.png',
    github: 'https://github.com/sitharthvarsan/Heart-Disease-Prediction',
    caseStudy: {
      problem:
        'Early risk assessment for coronary heart disease supports timely clinical decisions.',
      approach:
        'Engineered features from patient health data and compared XGBoost, Random Forest and Neural Networks to optimise predictive performance.',
      result:
        'A tuned ensemble/NN approach that estimates heart-disease risk from routine health indicators.',
      stack: ['XGBoost', 'Random Forest', 'Neural Networks'],
    },
  },
];

// Unique tag list for the filter chips, in a sensible display order.
export const projectTags = [
  'Machine Learning',
  'Deep Learning',
  'NLP',
  'Computer Vision',
  'Healthcare',
  'Security',
];
