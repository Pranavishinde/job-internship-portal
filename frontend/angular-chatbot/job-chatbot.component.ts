import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface SkillRoleMap {
  skills: string[];
  jobRole: string;
  internshipRole: string;
  summary: string;
}

interface InterviewItem {
  question: string;
  answer: string;
}

interface AptitudeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  answered?: boolean;
  selectedIndex?: number;
}

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  time: string;
  quickReplies?: string[];
  question?: AptitudeQuestion;
}

@Component({
  selector: 'app-job-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './job-chatbot.component.html',
  styleUrls: ['./job-chatbot.component.css']
})
export class JobChatbotComponent {
  isOpen = false;
  userInput = '';
  messages: ChatMessage[] = [];
  currentQuestionIndex = 0;

  quickActions = [
    'Job Recommendation',
    'Aptitude Practice',
    'Interview Questions',
    'Resume Tips'
  ];

  // Static data keeps this example beginner-friendly and easy to edit.
  readonly skillMaps: SkillRoleMap[] = [
    {
      skills: ['Angular', 'Node.js', 'Express.js', 'MongoDB'],
      jobRole: 'Full Stack Developer',
      internshipRole: 'Full Stack Developer Intern',
      summary: 'You match both frontend and backend web development skills.'
    },
    {
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS'],
      jobRole: 'Frontend Developer',
      internshipRole: 'Frontend Developer Intern',
      summary: 'These skills align well with UI and component-based applications.'
    },
    {
      skills: ['Java', 'Spring Boot', 'SQL'],
      jobRole: 'Java Backend Developer',
      internshipRole: 'Java Developer Intern',
      summary: 'This is a strong backend combination for APIs and enterprise applications.'
    },
    {
      skills: ['Python', 'Django', 'Flask', 'SQL'],
      jobRole: 'Python Developer',
      internshipRole: 'Python Developer Intern',
      summary: 'These skills match backend development and automation roles.'
    },
    {
      skills: ['HTML', 'CSS', 'JavaScript'],
      jobRole: 'Web Developer',
      internshipRole: 'Web Development Intern',
      summary: 'This is a solid base for responsive websites and web pages.'
    }
  ];

  readonly interviewQuestions: Record<string, InterviewItem[]> = {
    java: [
      {
        question: 'What is JVM in Java?',
        answer: 'JVM stands for Java Virtual Machine. It runs Java bytecode and makes Java platform independent.'
      },
      {
        question: 'What is method overloading?',
        answer: 'Method overloading means using the same method name with different parameters in the same class.'
      },
      {
        question: 'What is the difference between JDK and JRE?',
        answer: 'JDK is used for development, while JRE is used to run Java applications.'
      }
    ],
    web: [
      {
        question: 'What is the difference between HTML, CSS, and JavaScript?',
        answer: 'HTML creates structure, CSS handles design, and JavaScript adds behavior.'
      },
      {
        question: 'Why are APIs used in web development?',
        answer: 'APIs let frontend and backend systems exchange data using standard requests.'
      },
      {
        question: 'Why is responsive design important?',
        answer: 'Responsive design helps the same page work properly on mobile, tablet, and desktop.'
      }
    ],
    hr: [
      {
        question: 'Tell me about yourself.',
        answer: 'Start with your education, mention your core skills and projects, and close with your career goal.'
      },
      {
        question: 'Why should we hire you?',
        answer: 'Connect your skills, learning attitude, and project experience to the company role.'
      },
      {
        question: 'What are your strengths and weaknesses?',
        answer: 'Mention one real strength with proof and one weakness with the steps you are taking to improve it.'
      }
    ]
  };

  readonly aptitudeQuestions: AptitudeQuestion[] = [
    {
      id: 'apt-1',
      question: 'What is 15% of 200?',
      options: ['25', '30', '35', '40'],
      correctIndex: 1,
      explanation: '15% of 200 is 0.15 x 200, so the answer is 30.'
    },
    {
      id: 'apt-2',
      question: 'If a train covers 60 km in 1.5 hours, what is its speed?',
      options: ['35 km/h', '40 km/h', '45 km/h', '50 km/h'],
      correctIndex: 1,
      explanation: 'Speed = distance / time, so 60 / 1.5 = 40 km/h.'
    },
    {
      id: 'apt-3',
      question: 'Which number comes next: 2, 4, 8, 16, ?',
      options: ['18', '24', '32', '36'],
      correctIndex: 2,
      explanation: 'Each number is multiplied by 2, so the next number is 32.'
    }
  ];

  constructor() {
    this.addBotMessage(
      'Hello. I can recommend job roles, start aptitude practice, share interview questions, give resume tips, and answer portal FAQs.',
      ['Job Recommendation', 'Aptitude Practice', 'Interview Questions', 'Resume Tips']
    );
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  handleQuickAction(action: string): void {
    if (action === 'Aptitude Practice') {
      this.startAptitudePractice();
      return;
    }

    this.sendMessage(action);
  }

  sendMessage(preFilledText?: string): void {
    const message = (preFilledText ?? this.userInput).trim();

    if (!message) {
      return;
    }

    this.addUserMessage(message);
    this.userInput = '';
    this.handleBotReply(message);
  }

  clearChat(): void {
    this.messages = [];
    this.currentQuestionIndex = 0;
    this.addBotMessage(
      'Chat cleared. Ask about job roles, aptitude practice, interviews, resumes, or portal help.',
      ['Job Recommendation', 'Aptitude Practice', 'Interview Questions', 'Resume Tips']
    );
  }

  submitAptitudeAnswer(message: ChatMessage, optionIndex: number): void {
    if (!message.question || message.question.answered) {
      return;
    }

    message.question.answered = true;
    message.question.selectedIndex = optionIndex;

    const selectedOption = message.question.options[optionIndex];
    this.addUserMessage(`${String.fromCharCode(65 + optionIndex)}. ${selectedOption}`);

    if (optionIndex === message.question.correctIndex) {
      this.addBotMessage(
        `Correct.\nExplanation: ${message.question.explanation}`,
        ['Next Aptitude Question', 'Interview Questions', 'Resume Tips']
      );
    } else {
      const correctOption = message.question.options[message.question.correctIndex];
      this.addBotMessage(
        `Incorrect.\nCorrect answer: ${String.fromCharCode(65 + message.question.correctIndex)}. ${correctOption}\nExplanation: ${message.question.explanation}`,
        ['Next Aptitude Question', 'Interview Questions', 'Resume Tips']
      );
    }
  }

  private handleBotReply(message: string): void {
    const lowerMessage = message.toLowerCase();

    if (message === 'Next Aptitude Question' || lowerMessage.includes('aptitude')) {
      this.startAptitudePractice();
      return;
    }

    if (lowerMessage.includes('interview')) {
      this.showInterviewQuestions(message);
      return;
    }

    if (lowerMessage.includes('resume')) {
      this.showResumeTips(message);
      return;
    }

    if (
      lowerMessage.includes('improve coding') ||
      lowerMessage.includes('improve angular') ||
      lowerMessage.includes('improve java') ||
      lowerMessage.includes('improve python')
    ) {
      this.showSkillGuidance(message);
      return;
    }

    if (
      lowerMessage.includes('job recommendation') ||
      lowerMessage.includes('i know') ||
      lowerMessage.includes('my skills') ||
      this.extractSkills(message).length >= 2
    ) {
      this.showJobRecommendation(message);
      return;
    }

    this.showFaqAnswer(message);
  }

  private showJobRecommendation(message: string): void {
    const skills = this.extractSkills(message);

    if (!skills.length) {
      this.addBotMessage(
        'Share your skills and I will suggest job roles and internship roles.\nExample: I know Angular and Node.js',
        ['I know Angular and Node.js', 'I know Java and SQL', 'I know Python and Django']
      );
      return;
    }

    const matches = this.skillMaps
      .map((item) => ({
        ...item,
        matchedSkills: item.skills.filter((skill) => skills.includes(skill))
      }))
      .filter((item) => item.matchedSkills.length > 0)
      .sort((left, right) => right.matchedSkills.length - left.matchedSkills.length);

    if (!matches.length) {
      this.addBotMessage(
        `I detected these skills: ${skills.join(', ')}.\nRecommended roles: Software Developer Intern, Web Developer Intern, or Junior Developer.`
      );
      return;
    }

    const topMatch = matches[0];
    this.addBotMessage(
      `Recommended Job Role: ${topMatch.jobRole}\nRecommended Internship Role: ${topMatch.internshipRole}\nMatched Skills: ${topMatch.matchedSkills.join(', ')}\nWhy: ${topMatch.summary}`,
      ['Interview Questions', 'Resume Tips', 'Aptitude Practice']
    );
  }

  private showInterviewQuestions(message: string): void {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage === 'interview questions' || lowerMessage === 'interview') {
      this.addBotMessage(
        'Choose an interview set and I will show questions with answers.',
        ['Java Interview Questions', 'Web Development Interview Questions', 'HR Interview Questions']
      );
      return;
    }

    let topic: 'java' | 'web' | 'hr' = 'web';

    if (lowerMessage.includes('java')) {
      topic = 'java';
    } else if (lowerMessage.includes('hr')) {
      topic = 'hr';
    }

    const list = this.interviewQuestions[topic];
    const title =
      topic === 'java'
        ? 'Java Interview Questions'
        : topic === 'hr'
          ? 'HR Interview Questions'
          : 'Web Development Interview Questions';

    const response = list
      .map(
        (item, index) =>
          `Q${index + 1}: ${item.question}\nA: ${item.answer}`
      )
      .join('\n\n');

    this.addBotMessage(`${title}\n\n${response}`, ['Job Recommendation', 'Resume Tips']);
  }

  private startAptitudePractice(): void {
    const question = { ...this.aptitudeQuestions[this.currentQuestionIndex], answered: false };
    this.currentQuestionIndex = (this.currentQuestionIndex + 1) % this.aptitudeQuestions.length;

    this.messages.push({
      sender: 'bot',
      text: 'Let us start aptitude practice. Choose one option below.',
      time: this.getTimeLabel(),
      question
    });
  }

  private showResumeTips(message: string): void {
    const lowerMessage = message.toLowerCase();
    const suggestions: string[] = [];

    if (lowerMessage.includes('resume:')) {
      if (!lowerMessage.includes('objective') && !lowerMessage.includes('summary')) {
        suggestions.push('Add a short objective or summary at the top.');
      }

      if (!lowerMessage.includes('skill')) {
        suggestions.push('Add a separate skills section.');
      }

      if (!lowerMessage.includes('project')) {
        suggestions.push('Add 2 to 3 projects with technologies and your contribution.');
      }
    }

    const baseTips = [
      'Keep your resume to one page for fresher roles.',
      'Add skills, projects, and a short objective.',
      'Use clean headings and consistent spacing.',
      'Include measurable results where possible.'
    ];

    const responseLines = ['Resume Improvement Tips', '', ...baseTips.map((tip) => `- ${tip}`)];

    if (suggestions.length) {
      responseLines.push('', 'Suggestions for your resume text:', ...suggestions.map((item) => `- ${item}`));
    }

    this.addBotMessage(responseLines.join('\n'), ['Job Recommendation', 'Interview Questions']);
  }

  private showSkillGuidance(message: string): void {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('angular')) {
      this.addBotMessage(
        'How to improve Angular skills\n\nLearning platforms: Angular documentation, freeCodeCamp, YouTube practice tutorials\n\nPractice strategies:\n- Build reusable components\n- Practice routing, services, and forms\n- Build one dashboard project using APIs\n\nProject ideas: Admin dashboard, student portal, inventory manager'
      );
      return;
    }

    if (lowerMessage.includes('java')) {
      this.addBotMessage(
        'How to improve Java skills\n\nLearning platforms: GeeksforGeeks, JavaTPoint, Spring guides\n\nPractice strategies:\n- Revise OOP, collections, and exception handling\n- Practice Java coding questions daily\n- Build CRUD APIs using Spring Boot and SQL\n\nProject ideas: Library system, course API, employee management system'
      );
      return;
    }

    if (lowerMessage.includes('python')) {
      this.addBotMessage(
        'How to improve Python skills\n\nLearning platforms: Python documentation, HackerRank, freeCodeCamp\n\nPractice strategies:\n- Practice dictionaries, functions, and file handling\n- Build Flask or Django projects\n- Learn APIs and database basics\n\nProject ideas: Expense tracker, blog API, automation script'
      );
      return;
    }

    this.addBotMessage(
      'How to improve coding\n\nLearning platforms: LeetCode, HackerRank, GeeksforGeeks\n\nPractice strategies:\n- Solve 2 or 3 DSA problems daily\n- Revise arrays, strings, recursion, and sorting\n- Build small projects to apply your coding skills\n\nProject ideas: To-do app, quiz app, job portal dashboard',
      ['Job Recommendation', 'Interview Questions', 'Resume Tips']
    );
  }

  private showFaqAnswer(message: string): void {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('apply')) {
      this.addBotMessage('To apply, log in as a student, open a job or internship, and click Apply.');
      return;
    }

    if (lowerMessage.includes('upload resume')) {
      this.addBotMessage('Open the student dashboard or profile page and use the resume upload section.');
      return;
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('faq')) {
      this.addBotMessage(
        'I can help with job recommendations, aptitude practice, interview questions, resume tips, skill improvement guidance, and portal navigation.',
        ['Job Recommendation', 'Aptitude Practice', 'Interview Questions', 'Resume Tips']
      );
      return;
    }

    this.addBotMessage(
      'Try asking about skills, interviews, aptitude, resume tips, or portal help.',
      ['Job Recommendation', 'Aptitude Practice', 'Interview Questions', 'Resume Tips']
    );
  }

  private extractSkills(message: string): string[] {
    const lowerMessage = message.toLowerCase();
    const skillMap: Record<string, string> = {
      angular: 'Angular',
      node: 'Node.js',
      'node.js': 'Node.js',
      express: 'Express.js',
      mongodb: 'MongoDB',
      java: 'Java',
      spring: 'Spring Boot',
      python: 'Python',
      django: 'Django',
      flask: 'Flask',
      html: 'HTML',
      css: 'CSS',
      javascript: 'JavaScript',
      typescript: 'TypeScript',
      sql: 'SQL'
    };

    return Object.entries(skillMap)
      .filter(([keyword]) => lowerMessage.includes(keyword))
      .map(([, label]) => label)
      .filter((value, index, array) => array.indexOf(value) === index);
  }

  private addUserMessage(text: string): void {
    this.messages.push({
      sender: 'user',
      text,
      time: this.getTimeLabel()
    });
  }

  private addBotMessage(text: string, quickReplies: string[] = []): void {
    this.messages.push({
      sender: 'bot',
      text,
      time: this.getTimeLabel(),
      quickReplies
    });
  }

  getOptionLabel(index: number): string {
    return String.fromCharCode(65 + index);
  }

  private getTimeLabel(): string {
    return new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
