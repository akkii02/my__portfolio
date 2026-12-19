import wallet from '../components/assets/wallet.svg';
import calling from '../components/assets/calling.svg';
import tender from '../components/assets/tender.svg';
import spam from '../components/assets/spam.svg';
import chatbot from '../components/assets/chatbot.svg';
import crypto from '../components/assets/crypto.svg';

export const projects = [
  {
    name: 'Closed-Loop Digital Wallet',
    company: 'Vidya Online Services',
    artwork: wallet,
    description: 'A web and mobile wallet for payments, transfers and balance top-ups on campuses and in malls.',
    details: [
      'Built a React web app and a React Native companion app with live balances and full transaction history.',
      'Connected payment flows to REST APIs using JWT authentication and role-based permissions.'
    ],
    technologies: ['React', 'React Native', 'Node.js', 'Express', 'MongoDB', 'JWT']
  },
  {
    name: 'TokBox AI Calling Agent',
    company: 'Provaantech Pvt Ltd',
    artwork: calling,
    description: 'An AI voice assistant that handles more than 1,000 simultaneous calls using Twilio and Plivo.',
    details: [
      'Built a responsive React interface for the calling assistant and integrated Twilio and Plivo for live voice calls.',
      'Optimized the Node.js backend to manage over 1,000 calls at the same time.'
    ],
    technologies: ['Node.js', 'Twilio', 'Plivo', 'React']
  },
  {
    name: 'AI Tender Evaluation',
    company: 'Vidya Online Services',
    artwork: tender,
    description: 'Two AI agents automate tender review. One finds evidence in the files and the other checks it against the original pages.',
    details: [
      'Built a pipeline that reads scanned pages with Azure Document Intelligence and PaddleOCR, then indexes the text in Qdrant for semantic search.',
      'Connected the extraction and verification steps so the second agent can compare each finding with the source text.',
      'Added fallback routing across three model providers and a dashboard for tracking token use and cost.'
    ],
    technologies: ['React', 'Node.js', 'TypeScript', 'Fastify', 'PostgreSQL', 'Qdrant', 'RAG']
  },
  {
    name: 'SMS Spam Detection',
    artwork: spam,
    description: 'A Flutter app that uses a machine learning model trained in Python to flag spam messages.',
    details: [
      'Used pandas to load labeled messages and scikit-learn to turn each message into word counts.',
      'Trained a Multinomial Naive Bayes classifier on 80% of the messages and evaluated it on the remaining 20%.',
      'Exposed the trained model through a Flask API so the app can classify new messages.'
    ],
    technologies: ['Python', 'scikit-learn', 'pandas', 'Flask', 'Flutter'],
    github: 'https://github.com/akkii02/Sms-Spam-Detection-App'
  },
  {
    name: 'Automotive AI Chatbot',
    company: 'Provaantech Pvt Ltd',
    artwork: chatbot,
    description: 'An AI chatbot that answers automotive support questions and helps the sales team find potential customers.',
    details: [
      'Built a retrieval pipeline that looks up relevant reference material before OpenAI generates a response.',
      'Integrated ElevenLabs to turn the chatbot’s replies into speech.'
    ],
    technologies: ['OpenAI', 'ElevenLabs', 'RAG']
  },
  {
    name: 'CryptoScan Pro',
    artwork: crypto,
    description: 'A live cryptocurrency dashboard for comparing prices and setting automatic price alerts.',
    details: [
      'Streamed prices over WebSockets so the dashboard can update in under a second.',
      'Built custom alerts that notify users when prices reach their chosen thresholds.'
    ],
    technologies: ['React', 'WebSockets', 'MongoDB', 'Node.js', 'Docker'],
    github: 'https://github.com/akkii02/cryptopro',
    deploy: 'https://cryptopro-six.vercel.app/'
  },
  {
    name: 'Prohirex Hiring Platform',
    company: 'Provaantech Pvt Ltd',
    description: 'A recruiting platform with separate dashboards for employers and job seekers.',
    details: [
      'Built job search and application tracking so candidates can follow their applications in one place.',
      'Created an employer dashboard for managing the hiring process.'
    ],
    technologies: ['MongoDB', 'Express', 'React', 'Node.js']
  },
  {
    name: 'Hotel Booking App',
    description: 'A responsive hotel reservation app with Firebase authentication.',
    details: [
      'Built account sign-in with Firebase and a responsive booking interface with Tailwind CSS.',
      'Implemented the flows for creating, viewing, editing and deleting reservations.'
    ],
    technologies: ['React', 'Node.js', 'Firebase', 'Tailwind CSS']
  },
  {
    name: 'Hackathon Web App',
    description: 'A dashboard that lets organizers create, view and manage hackathons.',
    details: [
      'Built a React dashboard so organizers can review their events in one place.',
      'Connected the event creation and management workflows to a Node.js backend.'
    ],
    technologies: ['React', 'Node.js'],
    github: 'https://github.com/akkii02/hackathon_app',
    deploy: 'https://hackathon-app-nine.vercel.app/'
  },
  {
    name: 'Mail Box Client',
    description: 'A webmail client for reading and sending messages from one inbox.',
    details: [
      'Implemented sign-in to keep each user’s inbox private.',
      'Built the inbox and message composer so users can read incoming mail and write new messages.'
    ],
    technologies: ['React', 'Node.js'],
    github: 'https://github.com/akkii02/mail-box-client',
    deploy: 'https://65efe544d8cf5062e04af85d--mellifluous-caramel-f17055.netlify.app/'
  }
];
