// Edit text between double quotes. All content here is public.
// Each section lists the names of items to show, in order.
// To share an item across CVs, use the same name in each list.

const person = {
  "name": "Sweety",
  "location": "United Kingdom",
  "headline": "Software developer · UK",
  "intro": "I build software for education and public services. My research interest is how AI can make NHS appointment reminders clearer for patients.",
  "question": "Can large language models make NHS appointment reminders easier to understand without changing what patients need to do?"
};

const profiles = {
  "academic": {
    "title": "Academic",
    "card": "Teaching, peer review and my proposed PhD research in digital healthcare.",
    "summary": "My proposed PhD brings together my experience teaching computer science, reviewing research and developing software for education and public services.",
    "sections": {
      "Proposed doctoral research": [
        "question",
        "comparison",
        "accuracy"
      ],
      "Teaching and peer review": [
        "professor",
        "lecturer",
        "review"
      ],
      "Education and research training": [
        "education",
        "health"
      ],
      "Technical writing": [
        "book"
      ],
      "Relevant software experience": [
        "dwp",
        "edt",
        "reminders"
      ]
    }
  },
  "developer": {
    "title": "Software developer",
    "card": "C#, .NET and Azure applications for education and public services.",
    "summary": "I have over ten years of experience developing software in the UK. I build web applications, connect services through APIs and investigate problems in production. My main tools are C#, .NET, Blazor, SQL Server and Azure.",
    "sections": {
      "Software development": [
        "dwp",
        "edt",
        "college"
      ],
      "Selected development projects": [
        "email",
        "chatbot",
        "integration",
        "documents"
      ],
      "Education and credentials": [
        "education",
        "azure",
        "book"
      ]
    }
  },
  "leadership": {
    "title": "Technical leadership",
    "card": "Introducing team tools, working with programme staff and supporting releases.",
    "summary": "I combine hands-on development with technical guidance. I have introduced shared tools for a development team, worked directly with programme staff and taught undergraduate computer science.",
    "sections": {
      "Technical leadership in practice": [
        "tools",
        "communication",
        "releases"
      ],
      "Experience": [
        "dwp",
        "edt",
        "college",
        "professor"
      ],
      "Education and credentials": [
        "education",
        "azure"
      ]
    }
  }
};

const jobs = {
  "dwp": {
    "dates": "Oct 2026 to present",
    "title": "Software Developer",
    "organisation": "Department for Work and Pensions",
    "text": "I joined the UK Civil Service in October 2026 following a transfer from Education Development Trust."
  },
  "edt": {
    "dates": "Feb 2021 to Sep 2026",
    "title": "Software and Systems Developer",
    "organisation": "Education Development Trust",
    "text": "I developed and supported applications in C#, .NET, Blazor and Azure. I worked with programme teams to translate their requirements into features, demonstrate changes and resolve production issues."
  },
  "college": {
    "dates": "Jul 2016 to Mar 2021",
    "title": "System Developer",
    "organisation": "Gateshead College",
    "text": "I built web applications for student placements, career planning, safeguarding and data breach reporting. I also wrote SQL queries and data processing routines for management reports."
  },
  "professor": {
    "dates": "Nov 2010 to Jan 2016",
    "title": "Assistant Professor",
    "organisation": "Maharaja Surajmal Institute",
    "text": "I taught undergraduate programming, databases, software engineering, computer architecture and testing. I supervised practical assignments and organised technical workshops."
  },
  "lecturer": {
    "dates": "Aug 2009 to Nov 2010",
    "title": "Lecturer",
    "organisation": "Sri Guru Tegh Bahadur Institute of Management and Information Technology",
    "text": "I prepared lectures and lab exercises, helped students work through programming problems and assessed their progress."
  },
  "testing": {
    "dates": "Aug 2008 to Jul 2009",
    "title": "Software Test Engineer",
    "organisation": "Baluja Labs",
    "text": "I tested education and e-commerce applications and investigated defects using SQL and UNIX."
  },
  "trainee": {
    "dates": "Jan to Jun 2008",
    "title": "Web Developer Trainee",
    "organisation": "Indian Agricultural Statistics Research Institute",
    "text": "I developed database-driven web features in ASP.NET, C# and JavaScript."
  }
};

const items = {
  "email": {
    "title": "Personalised email platform",
    "text": "I built a tool that let staff personalise an email template, check a preview and choose an authorised sender before sending messages in bulk. I added attachment scanning and compression and wrote the user guide."
  },
  "reminders": {
    "title": "Reminders and follow-up",
    "text": "Different contracts required different follow-up dates. I built configurable reminders and a workflow that alerted staff when files were due to expire and prompted managers to verify updates."
  },
  "chatbot": {
    "title": "Support chatbot and Jira integration",
    "text": "I developed a chatbot to answer questions about internal systems and used APIs to automate Jira ticket creation."
  },
  "documents": {
    "title": "Secure document handling",
    "text": "I used Azure Blob Storage, Microsoft Defender and role-based access controls to manage file uploads, scanning and downloads."
  },
  "integration": {
    "title": "Data integration",
    "text": "I connected applications to Companies House and Department for Education data feeds and used Azure Functions and Service Bus to process work in the background."
  },
  "tools": {
    "title": "Introducing shared tools",
    "text": "I proposed and configured Jira, Confluence and Jira Service Management so the team could track development, handle support requests and maintain technical documentation in one place."
  },
  "communication": {
    "title": "Working with programme teams",
    "text": "I investigated reported problems with staff, developed changes and demonstrated how to use them. For the bulk email platform I also wrote guidance to support day-to-day use."
  },
  "releases": {
    "title": "Release and access controls",
    "text": "I prepared release documentation, supported technical audits and implemented role-based access controls for applications and reports."
  },
  "comparison": {
    "title": "Comparing three versions",
    "text": "I would compare an original reminder with two rewrites, one produced by a human editor and one by a language model. I would ask readers to identify the time and place, explain any preparation and describe how to rearrange the appointment."
  },
  "accuracy": {
    "title": "Checking meaning",
    "text": "A shorter reminder might leave out when to stop eating before an appointment. I would check every rewrite for missing or altered instructions and compare understanding across different levels of health literacy."
  },
  "review": {
    "dates": "December 2026",
    "title": "Cybersecurity peer review",
    "text": "I reviewed six cybersecurity papers, looking at originality, experimental design and whether the evidence supported the conclusions. I provided written feedback on methods and clarity. My reviewing includes the 6th IEEE International Conference on AI in Cybersecurity (ICAIC 2027)."
  },
  "book": {
    "title": "Cross-platform development with .NET MAUI",
    "text": "I wrote a practical book on building cross-platform applications with .NET MAUI.",
    "link": "https://www.amazon.co.uk/dp/B0DVMHP7LS",
    "label": "Amazon UK"
  },
  "health": {
    "dates": "December 2026",
    "title": "Machine Learning for Healthcare",
    "text": "University of Aberdeen via FutureLearn. I used R and RStudio to explore health data and evaluate predictive models.",
    "link": "https://www.futurelearn.com/certificates/guykrek",
    "label": "View certificate"
  },
  "azure": {
    "dates": "October 2026",
    "title": "Microsoft Certified Azure Fundamentals",
    "text": "Microsoft · AZ-900"
  },
  "neuro": {
    "dates": "January 2025",
    "title": "Introduction to Neuroscience and Self-Regulation in Early Years",
    "text": "Dumfries and Galloway College"
  },
  "education": {
    "title": "Computer applications",
    "text": "Master of Computer Applications and Bachelor of Computer Applications, both First Division with Distinction, Guru Gobind Singh Indraprastha University."
  }
};

const collections = {
  "projects": [
    "email",
    "reminders",
    "chatbot",
    "documents",
    "integration"
  ],
  "certifications": [
    "education",
    "health",
    "azure",
    "neuro"
  ],
  "publications": [
    "book",
    "review"
  ],
  "research": [
    "comparison",
    "accuracy",
    "reminders"
  ]
};
