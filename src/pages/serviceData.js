const commonProcess = [
  {
    title: "Understanding Your Goals",
    description:
      "We understand your business, audience and project requirements.",
  },
  {
    title: "Strategy & Planning",
    description:
      "We prepare a practical strategy according to your objectives.",
  },
  {
    title: "Execution & Development",
    description: "Our team works on implementation with attention to quality.",
  },
  {
    title: "Review & Support",
    description: "We review the work, make improvements and provide support.",
  },
];

const createService = ({
  category,
  title,
  highlight,
  description,
  image,
  features,
  benefits,
  faqs,
}) => ({
  category,
  title,
  highlight,
  description,
  image,
  features: features.map(([title, description]) => ({
    title,
    description,
  })),
  benefits,
  process: commonProcess,
  faqs: faqs.map(([question, answer]) => ({
    question,
    answer,
  })),
});

const serviceData = {
  // 1. SEO SERVICES
  "seo-services": createService({
    category: "SEO & DIGITAL MARKETING",
    title: "Grow Your Google",
    highlight: "Rankings with SEO.",
    description:
      "Improve your search visibility, reach relevant customers and build long-term organic growth with strategic SEO services.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Technical SEO",
        "Improve website structure, crawlability, indexing and technical performance.",
      ],
      [
        "On-Page SEO",
        "Optimize website pages, headings, content and internal linking.",
      ],
      [
        "Keyword Research",
        "Identify relevant search terms for your products and services.",
      ],
      [
        "Content SEO",
        "Build useful, search-focused content for your target audience.",
      ],
      [
        "SEO Audits",
        "Identify website SEO issues and create an improvement plan.",
      ],
      [
        "Link Building",
        "Develop a relevant backlink strategy to strengthen website authority.",
      ],
    ],
    benefits: [
      "Better search visibility",
      "Relevant organic traffic",
      "Technical website improvements",
      "Content strategy",
      "Keyword-focused optimization",
      "Transparent progress reporting",
    ],
    faqs: [
      [
        "What is SEO?",
        "SEO is the process of improving a website's visibility in organic search engine results.",
      ],
      [
        "How long does SEO take?",
        "SEO timelines depend on competition, website condition, industry and the work required. Meaningful improvements generally take time.",
      ],
      [
        "Do you provide Local SEO?",
        "Yes. Local SEO includes location-focused optimization and Google Business Profile support.",
      ],
    ],
  }),

  // 2. LOCAL SEO
  "local-seo": createService({
    category: "LOCAL SEO & GOOGLE BUSINESS",
    title: "Get Discovered",
    highlight: "by Nearby Customers.",
    description:
      "Improve your local visibility on Google Search and Maps. Help nearby customers discover your business, services and location.",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Google Business Profile",
        "Optimize your business profile with accurate information and relevant categories.",
      ],
      [
        "Google Maps Optimization",
        "Improve your local presence and business discoverability on Google Maps.",
      ],
      [
        "Local Keyword Research",
        "Find location-based search terms relevant to your business.",
      ],
      [
        "Business Listings",
        "Maintain consistent business information across relevant directories.",
      ],
      [
        "Review Management",
        "Build a professional process for customer reviews and responses.",
      ],
      [
        "Local SEO Reporting",
        "Monitor local visibility, profile activity and optimization progress.",
      ],
    ],
    benefits: [
      "Better local search visibility",
      "Improved Google Maps presence",
      "More relevant local enquiries",
      "Consistent business information",
      "Stronger local brand presence",
      "Improved customer discovery",
    ],
    faqs: [
      [
        "What is Local SEO?",
        "Local SEO helps businesses improve visibility in location-based Google searches.",
      ],
      [
        "Do you optimize Google Business Profile?",
        "Yes. We provide profile optimization, category selection, business information and content support.",
      ],
      [
        "Can Local SEO help my shop?",
        "Yes. Local SEO can help customers discover shops, offices and service businesses in their area.",
      ],
    ],
  }),

  // 3. SOCIAL MEDIA MARKETING
  "social-media-marketing": createService({
    category: "SOCIAL MEDIA MARKETING",
    title: "Build Your Brand",
    highlight: "Across Social Media.",
    description:
      "Strengthen your online presence through creative content, consistent communication and strategic social media campaigns.",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Social Media Strategy",
        "Plan content and campaigns around your business goals.",
      ],
      [
        "Instagram Marketing",
        "Develop an engaging Instagram presence for your brand.",
      ],
      [
        "Facebook Marketing",
        "Build brand communication and audience engagement on Facebook.",
      ],
      [
        "Creative Designing",
        "Create branded posts, promotional creatives and visual content.",
      ],
      [
        "Reels & Video Content",
        "Develop short-form video content for social platforms.",
      ],
      [
        "Page Management",
        "Support regular publishing and social media page management.",
      ],
    ],
    benefits: [
      "Consistent brand identity",
      "Creative content planning",
      "Audience engagement",
      "Platform-focused strategy",
      "Campaign coordination",
      "Performance monitoring",
    ],
    faqs: [
      [
        "Which platforms do you manage?",
        "Our social media services can include Instagram and Facebook, depending on your requirements.",
      ],
      [
        "Do you create social media posts?",
        "Yes. Creative designing and content planning can be included in your selected service.",
      ],
      [
        "Can social media help my business?",
        "A planned social media presence can help improve brand awareness, communication and customer engagement.",
      ],
    ],
  }),

  // 4. GOOGLE ADS
  "google-ads": createService({
    category: "GOOGLE ADS & PPC",
    title: "Reach More Customers",
    highlight: "with Google Ads.",
    description:
      "Promote your products and services through targeted Google advertising campaigns designed around your audience, budget and business objectives.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Google Search Ads",
        "Reach users searching for relevant products and services.",
      ],
      [
        "Display Advertising",
        "Build brand awareness through relevant display placements.",
      ],
      [
        "YouTube Ads",
        "Promote your business through video advertising campaigns.",
      ],
      [
        "Keyword Planning",
        "Identify relevant search keywords for advertising campaigns.",
      ],
      [
        "Campaign Setup",
        "Configure campaign structure, targeting and advertising settings.",
      ],
      [
        "Performance Monitoring",
        "Review campaign performance and identify improvement opportunities.",
      ],
    ],
    benefits: [
      "Relevant audience targeting",
      "Campaign budget planning",
      "Search-based customer reach",
      "Performance monitoring",
      "Conversion-focused strategy",
      "Campaign optimization",
    ],
    faqs: [
      [
        "What are Google Ads?",
        "Google Ads is an advertising platform that helps businesses promote their products and services across Google properties.",
      ],
      [
        "Can I choose my advertising budget?",
        "Yes. Campaign budgets are planned according to your business goals and approved advertising spend.",
      ],
      [
        "Are leads guaranteed?",
        "No advertising campaign can guarantee a fixed number of leads. Results depend on audience, offer, competition and budget.",
      ],
    ],
  }),

  // 5. META ADS
  "meta-ads": createService({
    category: "META ADS & LEAD GENERATION",
    title: "Generate More Leads",
    highlight: "with Meta Advertising.",
    description:
      "Reach potential customers through Facebook and Instagram advertising with audience-focused campaigns and creative strategies.",
    image:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Facebook Ads",
        "Promote your business through targeted Facebook advertising.",
      ],
      [
        "Instagram Ads",
        "Connect with relevant audiences through Instagram placements.",
      ],
      [
        "Lead Generation Ads",
        "Create campaigns designed to collect relevant customer enquiries.",
      ],
      [
        "Audience Targeting",
        "Plan audiences based on relevant interests and business requirements.",
      ],
      [
        "Ad Creative & Copy",
        "Prepare advertising creatives and persuasive campaign messaging.",
      ],
      [
        "Campaign Optimization",
        "Monitor campaign performance and identify improvement opportunities.",
      ],
    ],
    benefits: [
      "Audience-focused campaigns",
      "More brand exposure",
      "Lead generation opportunities",
      "Creative advertising strategy",
      "Campaign performance tracking",
      "Budget-conscious planning",
    ],
    faqs: [
      [
        "What are Meta Ads?",
        "Meta Ads help businesses advertise across Facebook, Instagram and other supported placements.",
      ],
      [
        "Can Meta Ads generate leads?",
        "Yes. Lead generation campaigns can help businesses collect enquiries from relevant audiences.",
      ],
      [
        "Is the advertising budget included?",
        "Advertising spend is separate from agency service charges and is planned with your approval.",
      ],
    ],
  }),

  // 6. CONTENT MARKETING
  "content-marketing": createService({
    category: "CONTENT MARKETING",
    title: "Content That Builds",
    highlight: "Trust & Engagement.",
    description:
      "Create valuable and relevant content that communicates your brand message, educates your audience and supports your digital growth.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Blog Writing",
        "Create informative blogs around your industry and audience.",
      ],
      ["Website Content", "Develop clear and engaging website page content."],
      [
        "SEO Content",
        "Prepare search-focused content around relevant keywords.",
      ],
      [
        "Social Media Captions",
        "Write engaging captions for social media campaigns.",
      ],
      [
        "Content Calendar",
        "Plan a consistent schedule for publishing content.",
      ],
      [
        "Brand Storytelling",
        "Communicate your business identity through meaningful content.",
      ],
    ],
    benefits: [
      "Stronger brand communication",
      "Useful audience information",
      "Consistent content publishing",
      "SEO content opportunities",
      "Improved audience engagement",
      "Clear brand messaging",
    ],
    faqs: [
      [
        "What is content marketing?",
        "Content marketing involves creating and sharing useful content to attract and engage a relevant audience.",
      ],
      [
        "Do you write SEO blogs?",
        "Yes. We create informative blog content with relevant search-focused optimization.",
      ],
      [
        "Can you manage a content calendar?",
        "Yes. Content planning and publishing schedules can be included in your selected service.",
      ],
    ],
  }),

  // 7. AI MARKETING
  "ai-marketing": createService({
    category: "AI MARKETING & AUTOMATION",
    title: "Work Smarter",
    highlight: "with AI Solutions.",
    description:
      "Use practical AI-powered tools and automation workflows to improve business productivity, marketing operations and customer communication.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "AI Content Workflows",
        "Use AI-assisted processes for content planning and creation.",
      ],
      [
        "Marketing Automation",
        "Streamline suitable repetitive marketing activities.",
      ],
      [
        "AI Chatbot Solutions",
        "Plan chatbot experiences for customer communication.",
      ],
      ["Lead Management", "Organize enquiry handling and follow-up workflows."],
      [
        "Business Process Automation",
        "Identify repetitive tasks that can be simplified with automation.",
      ],
      [
        "AI Strategy Consulting",
        "Explore practical AI opportunities for your business.",
      ],
    ],
    benefits: [
      "More efficient workflows",
      "Reduced repetitive tasks",
      "Faster content planning",
      "Organized customer communication",
      "Practical AI adoption",
      "Improved operational productivity",
    ],
    faqs: [
      [
        "What is AI marketing?",
        "AI marketing uses artificial intelligence tools to support marketing activities, analysis and workflows.",
      ],
      [
        "Can AI automate business tasks?",
        "Suitable repetitive tasks can be streamlined through planned automation workflows.",
      ],
      [
        "Do I need technical knowledge?",
        "No. We can help plan and implement solutions according to your business requirements.",
      ],
    ],
  }),

  // 8. WEBSITE DESIGN
  "website-design": createService({
    category: "WEBSITE DESIGN",
    title: "Make a Powerful",
    highlight: "First Impression Online.",
    description:
      "Get a modern, attractive and responsive website that represents your brand and creates a professional digital experience.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Business Website Design",
        "Design professional websites for businesses and service providers.",
      ],
      [
        "UI & UX Design",
        "Create user-friendly layouts and intuitive navigation.",
      ],
      [
        "Responsive Layouts",
        "Build designs that adapt to mobile, tablet and desktop screens.",
      ],
      [
        "Landing Page Design",
        "Create focused pages for products, services and campaigns.",
      ],
      [
        "Website Redesign",
        "Refresh outdated websites with modern design approaches.",
      ],
      [
        "Conversion-Focused Design",
        "Organize content and enquiry options for better user journeys.",
      ],
    ],
    benefits: [
      "Professional online presence",
      "Modern visual identity",
      "Mobile-friendly experience",
      "Clear website navigation",
      "User-focused layouts",
      "Better enquiry opportunities",
    ],
    faqs: [
      [
        "Will my website be mobile-friendly?",
        "Yes. Responsive design supports mobile, tablet and desktop screen sizes.",
      ],
      [
        "Can you redesign my existing website?",
        "Yes. We can review your existing website and plan a suitable redesign.",
      ],
      [
        "Will my website have enquiry options?",
        "Contact forms, WhatsApp links and other enquiry options can be included as required.",
      ],
    ],
  }),

  // 9. WEBSITE DEVELOPMENT
  "website-development": createService({
    category: "WEBSITE & TECHNOLOGY",
    title: "Professional Website",
    highlight: "Development Services.",
    description:
      "Build a modern, responsive and user-friendly website that represents your brand and helps convert visitors into enquiries.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Business Websites",
        "Professional websites designed around your business identity.",
      ],
      ["WordPress Development", "Flexible and manageable WordPress websites."],
      [
        "Shopify Development",
        "Online stores with product pages and eCommerce functionality.",
      ],
      [
        "Responsive Design",
        "Layouts designed for mobile, tablet and desktop screens.",
      ],
      [
        "Landing Pages",
        "Focused landing pages for campaigns and lead generation.",
      ],
      [
        "Website Maintenance",
        "Ongoing updates, improvements and technical assistance.",
      ],
    ],
    benefits: [
      "Professional brand presence",
      "Mobile-friendly layouts",
      "User-focused navigation",
      "SEO-friendly structure",
      "Clear enquiry options",
      "Ongoing technical support",
    ],
    faqs: [
      [
        "Will my website work on mobile?",
        "Yes. We design responsive layouts for mobile, tablet and desktop devices.",
      ],
      [
        "Can you develop an eCommerce website?",
        "Yes. We provide eCommerce development solutions, including Shopify-based stores.",
      ],
      [
        "Can I update website content myself?",
        "The ability to update content depends on the platform and functionality selected for your website.",
      ],
    ],
  }),

  // 10. WORDPRESS
  "wordpress-development": createService({
    category: "WORDPRESS DEVELOPMENT",
    title: "Build Your Website",
    highlight: "with WordPress.",
    description:
      "Get a flexible WordPress website with professional design, useful functionality and a manageable content experience.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Business WordPress Websites",
        "Develop professional websites for business requirements.",
      ],
      [
        "Custom WordPress Themes",
        "Create layouts aligned with your brand identity.",
      ],
      [
        "Plugin Integration",
        "Integrate suitable plugins for required functionality.",
      ],
      ["WooCommerce", "Build online stores with WooCommerce functionality."],
      [
        "WordPress SEO Setup",
        "Prepare SEO-friendly website structure and page settings.",
      ],
      [
        "Maintenance & Updates",
        "Support website updates and technical maintenance.",
      ],
    ],
    benefits: [
      "Flexible content management",
      "Customizable website design",
      "Scalable functionality",
      "eCommerce possibilities",
      "SEO-friendly structure",
      "Manageable website content",
    ],
    faqs: [
      [
        "What is WordPress?",
        "WordPress is a content management platform used to create and manage websites.",
      ],
      [
        "Can I manage the website myself?",
        "Yes. WordPress provides an administrative dashboard for managing supported website content.",
      ],
      [
        "Can WordPress support online stores?",
        "Yes. WooCommerce can be used to build eCommerce websites.",
      ],
    ],
  }),

  // 11. SHOPIFY
  "shopify-ecommerce": createService({
    category: "SHOPIFY & ECOMMERCE",
    title: "Launch Your Online Store",
    highlight: "with Shopify.",
    description:
      "Build a professional eCommerce experience with Shopify, product management, store customization and useful shopping features.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Shopify Store Setup",
        "Set up your online store according to your business requirements.",
      ],
      ["Theme Customization", "Customize store layouts and visual elements."],
      [
        "Product Management",
        "Organize products, collections and product information.",
      ],
      [
        "Payment Gateway Integration",
        "Configure supported payment gateway options.",
      ],
      [
        "Shipping Configuration",
        "Set up shipping options according to your business needs.",
      ],
      [
        "Store Optimization",
        "Improve store usability and shopping experience.",
      ],
    ],
    benefits: [
      "Professional online storefront",
      "Organized product catalog",
      "Convenient shopping experience",
      "Flexible store customization",
      "Payment integration options",
      "Scalable eCommerce platform",
    ],
    faqs: [
      [
        "What is Shopify?",
        "Shopify is an eCommerce platform that helps businesses create and manage online stores.",
      ],
      [
        "Can you customize Shopify themes?",
        "Yes. We provide Shopify theme customization according to project requirements.",
      ],
      [
        "Can I manage products myself?",
        "Yes. Shopify provides store management tools for supported product and order operations.",
      ],
    ],
  }),

  // 12. CUSTOM WEBSITE
  "custom-website-development": createService({
    category: "CUSTOM WEBSITE DEVELOPMENT",
    title: "Build Beyond Templates",
    highlight: "with Custom Websites.",
    description:
      "Develop tailored website solutions with custom functionality, modern interfaces and features planned around your business workflows.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Custom Website Development",
        "Build website functionality around your business requirements.",
      ],
      ["React Development", "Create modern interactive web experiences."],
      [
        "Custom UI Development",
        "Design interfaces aligned with your product and brand.",
      ],
      ["API Integration", "Connect websites with required external services."],
      [
        "Database Integration",
        "Plan suitable data storage and application workflows.",
      ],
      [
        "Website Deployment",
        "Prepare and deploy the website on a suitable hosting platform.",
      ],
    ],
    benefits: [
      "Requirement-based functionality",
      "Custom user experience",
      "Flexible architecture",
      "Integration possibilities",
      "Scalable development",
      "Tailored business workflows",
    ],
    faqs: [
      [
        "What is custom website development?",
        "It involves building website functionality and experiences according to specific project requirements.",
      ],
      [
        "Can you build React websites?",
        "Yes. React-based website development is available according to project scope.",
      ],
      [
        "Can you integrate APIs?",
        "Yes. Suitable third-party APIs can be integrated based on technical requirements.",
      ],
    ],
  }),

  // 13. MOBILE APP
  "mobile-app-development": createService({
    category: "APP DEVELOPMENT",
    title: "Turn Your Ideas",
    highlight: "Into Powerful Apps.",
    description:
      "Create practical mobile and web applications that help your business serve customers and manage digital operations.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Android Applications",
        "Develop Android applications around your business requirements.",
      ],
      [
        "Business Applications",
        "Create digital tools for business workflows and customer services.",
      ],
      [
        "Web Applications",
        "Build browser-based applications for business use cases.",
      ],
      ["UI & UX Design", "Plan clear application screens and user journeys."],
      [
        "API Integration",
        "Connect applications with required external services and systems.",
      ],
      [
        "Application Support",
        "Provide maintenance and improvement support as agreed.",
      ],
    ],
    benefits: [
      "Business-focused functionality",
      "User-friendly interfaces",
      "Scalable project planning",
      "Modern application design",
      "Integration possibilities",
      "Maintenance support",
    ],
    faqs: [
      [
        "Can you develop an Android app?",
        "Yes. Android application development is available based on your project requirements.",
      ],
      [
        "Can you build a business management app?",
        "Yes. We can plan custom business applications around your workflows.",
      ],
      [
        "How much does app development cost?",
        "The cost depends on features, design, integrations, complexity and project scope.",
      ],
    ],
  }),

  // 14. WEBSITE MAINTENANCE
  "website-maintenance": createService({
    category: "WEBSITE MAINTENANCE",
    title: "Keep Your Website",
    highlight: "Secure & Updated.",
    description:
      "Maintain your website with regular updates, technical checks, performance improvements and ongoing support.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85",
    features: [
      ["Website Updates", "Support routine website and content updates."],
      [
        "Security Checks",
        "Review basic website security and maintenance requirements.",
      ],
      ["Backup Support", "Plan suitable website backup processes."],
      ["Bug Fixes", "Identify and resolve supported website issues."],
      [
        "Performance Checks",
        "Review website loading and technical performance.",
      ],
      [
        "Technical Support",
        "Provide assistance for agreed website maintenance tasks.",
      ],
    ],
    benefits: [
      "Updated website content",
      "Better maintenance practices",
      "Reduced technical issues",
      "Regular website monitoring",
      "Improved website reliability",
      "Ongoing technical assistance",
    ],
    faqs: [
      [
        "Why does a website need maintenance?",
        "Regular maintenance helps keep website software, content and functionality updated.",
      ],
      [
        "Can you maintain an existing website?",
        "Yes. We can review an existing website and discuss the required maintenance scope.",
      ],
      [
        "Do you provide emergency support?",
        "Support availability and response arrangements depend on the selected maintenance plan.",
      ],
    ],
  }),

  // 15. BRANDING
  "branding-graphic-design": createService({
    category: "BRANDING & GRAPHIC DESIGN",
    title: "Create a Brand",
    highlight: "People Remember.",
    description:
      "Build a consistent visual identity with creative design solutions that communicate your brand personality across digital platforms.",
    image:
      "https://images.unsplash.com/photo-1634942536790-2536e7e7c9e3?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Logo Design",
        "Create a distinctive visual identity for your business.",
      ],
      [
        "Brand Identity",
        "Develop consistent colors, typography and visual elements.",
      ],
      [
        "Social Media Creatives",
        "Design branded graphics for digital platforms.",
      ],
      [
        "Marketing Materials",
        "Create promotional designs for campaigns and communication.",
      ],
      [
        "Business Stationery",
        "Design professional business cards and stationery.",
      ],
      [
        "Brand Guidelines",
        "Prepare guidelines for consistent brand presentation.",
      ],
    ],
    benefits: [
      "Consistent brand identity",
      "Professional visual presence",
      "Recognizable brand elements",
      "Creative marketing material",
      "Improved brand communication",
      "Platform-ready designs",
    ],
    faqs: [
      [
        "Why is branding important?",
        "Branding helps communicate your business identity and create a consistent impression.",
      ],
      [
        "Can you design a logo?",
        "Yes. Logo design and supporting brand identity services are available.",
      ],
      [
        "Do you design social media posts?",
        "Yes. We create social media creatives according to brand requirements.",
      ],
    ],
  }),

  // 16. REELS & VIDEO EDITING
  "reels-video-editing": createService({
    category: "REELS & VIDEO EDITING",
    title: "Make Your Content",
    highlight: "Stand Out on Video.",
    description:
      "Create engaging short-form videos and professional edits for social media, promotional campaigns and brand communication.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Instagram Reels Editing",
        "Edit short videos for Instagram and other social platforms.",
      ],
      [
        "Promotional Videos",
        "Create videos to communicate products, services and offers.",
      ],
      ["Video Transitions", "Use suitable transitions and visual effects."],
      [
        "Captions & Subtitles",
        "Add readable captions and subtitles to videos.",
      ],
      ["Motion Graphics", "Include suitable animated elements and text."],
      [
        "Brand Video Editing",
        "Prepare videos that reflect your brand identity.",
      ],
    ],
    benefits: [
      "Professional video presentation",
      "Consistent brand style",
      "Social-ready video formats",
      "Clear visual storytelling",
      "Engaging content formats",
      "Campaign-focused videos",
    ],
    faqs: [
      [
        "Do you edit Instagram Reels?",
        "Yes. We provide short-form video editing for Instagram Reels and supported platforms.",
      ],
      [
        "Can you add subtitles?",
        "Yes. Captions and subtitles can be included in video editing.",
      ],
      [
        "Can you edit promotional videos?",
        "Yes. Promotional and brand videos can be edited according to project requirements.",
      ],
    ],
  }),

  // 17. MARKETING PACKAGES
  "marketing-packages": createService({
    category: "DIGITAL MARKETING PACKAGES",
    title: "One Strategy",
    highlight: "For Complete Growth.",
    description:
      "Bring your digital marketing activities together with service packages planned around your business goals and marketing requirements.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
    features: [
      [
        "Social Media Management",
        "Plan social media content and publishing activities.",
      ],
      [
        "SEO Services",
        "Improve organic search visibility through SEO activities.",
      ],
      ["Paid Advertising", "Plan Google and Meta advertising campaigns."],
      ["Creative Designing", "Create branded promotional graphics."],
      ["Content Planning", "Prepare content ideas and publishing schedules."],
      ["Performance Reporting", "Review campaign activities and progress."],
    ],
    benefits: [
      "Coordinated marketing activities",
      "Consistent brand communication",
      "Organized campaign planning",
      "Multiple service options",
      "Performance monitoring",
      "Flexible service scope",
    ],
    faqs: [
      [
        "What is included in a marketing package?",
        "Package inclusions depend on the selected services and agreed scope.",
      ],
      [
        "Can I choose individual services?",
        "Yes. Services can be discussed and selected according to your business requirements.",
      ],
      [
        "Are advertising costs included?",
        "Advertising spend is generally separate from agency service charges and requires approval.",
      ],
    ],
  }),

  // 18. SMART SOFTWARE SOLUTIONS
  "school-management": createService({
    category: "SCHOOL MANAGEMENT SOFTWARE",
    title: "Manage Your School",
    highlight: "with Smart Technology.",
    description:
      "Simplify school administration, student records, attendance, fees and academic management with a digital school management solution.",
    features: [
      ["Student Management", "Manage student profiles and academic records."],
      ["Attendance Management", "Organize student attendance records."],
      ["Fee Management", "Manage fee records and payment information."],
      ["Examination Management", "Organize examination and result records."],
      ["Staff Management", "Manage teacher and staff information."],
      [
        "Reports & Analytics",
        "Generate useful academic and administrative reports.",
      ],
    ].map(([title, description]) => [title, description]),
    benefits: [
      "Organized school records",
      "Simplified administration",
      "Better data management",
      "Digital fee records",
      "Academic reporting",
      "Centralized information",
    ],
    faqs: [
      [
        "What is school management software?",
        "It helps schools manage students, attendance, fees and academic administration.",
      ],
      [
        "Can it manage student records?",
        "Yes. Student information and academic records can be managed digitally.",
      ],
      [
        "Can it be customized?",
        "Features can be planned according to school requirements.",
      ],
    ],
  }),

  "gym-management": createService({
    category: "GYM MANAGEMENT SOFTWARE",
    title: "Manage Your Gym",
    highlight: "More Efficiently.",
    description:
      "Organize gym memberships, subscriptions, trainers, attendance and member records through a digital management solution.",
    features: [
      ["Member Management", "Maintain member profiles and membership details."],
      ["Membership Plans", "Manage subscription plans and renewals."],
      ["Attendance Tracking", "Maintain member attendance records."],
      ["Payment Management", "Organize membership payment information."],
      ["Trainer Management", "Manage trainer profiles and assignments."],
      ["Reports", "Review membership and business activity."],
    ],
    benefits: [
      "Organized member records",
      "Simplified renewals",
      "Better payment tracking",
      "Trainer coordination",
      "Attendance records",
      "Business reporting",
    ],
    faqs: [
      [
        "What does gym software manage?",
        "It can manage memberships, attendance, trainers and payment records.",
      ],
      [
        "Can it track memberships?",
        "Yes. Membership plans and renewal information can be managed.",
      ],
      [
        "Can features be customized?",
        "Yes. Features can be planned around your gym's workflow.",
      ],
    ],
  }),

  "hospital-management": createService({
    category: "HOSPITAL MANAGEMENT SOFTWARE",
    title: "Modernize Hospital",
    highlight: "Management & Operations.",
    description:
      "Organize hospital administration, patient records, appointments, billing and operational workflows with digital systems.",
    features: [
      ["Patient Records", "Organize patient information and records."],
      ["Appointment Management", "Manage appointment schedules."],
      ["Billing Management", "Organize billing and payment records."],
      ["Department Management", "Support administrative department workflows."],
      ["Staff Management", "Manage hospital staff information."],
      ["Reports", "Generate operational and administrative reports."],
    ],
    benefits: [
      "Organized patient information",
      "Simplified administration",
      "Appointment coordination",
      "Billing organization",
      "Staff management",
      "Operational reporting",
    ],
    faqs: [
      [
        "What is hospital management software?",
        "It helps organize hospital administration and operational workflows.",
      ],
      [
        "Can it manage appointments?",
        "Yes. Appointment scheduling features can be included.",
      ],
      [
        "Can it be customized?",
        "The system can be planned according to hospital requirements.",
      ],
    ],
  }),

  "clinic-management": createService({
    category: "CLINIC MANAGEMENT SOFTWARE",
    title: "Simplify Clinic",
    highlight: "Management.",
    description:
      "Manage clinic appointments, patient records, billing and daily administrative activities through a digital solution.",
    features: [
      ["Patient Management", "Organize patient profiles and records."],
      ["Appointment Scheduling", "Manage patient appointments."],
      ["Doctor Management", "Organize doctor profiles and schedules."],
      ["Billing Records", "Manage clinic billing information."],
      ["Visit History", "Maintain patient visit records."],
      ["Reports", "Review clinic activity and reports."],
    ],
    benefits: [
      "Organized patient records",
      "Appointment coordination",
      "Simplified billing",
      "Better administration",
      "Digital visit history",
      "Useful reporting",
    ],
    faqs: [
      [
        "What is clinic management software?",
        "It helps clinics manage patient records, appointments and administration.",
      ],
      [
        "Can it manage doctor schedules?",
        "Yes. Doctor schedules can be organized according to requirements.",
      ],
      [
        "Can it support multiple users?",
        "User access can be planned according to the clinic's workflow.",
      ],
    ],
  }),

  "college-management": createService({
    category: "COLLEGE MANAGEMENT SOFTWARE",
    title: "Digitize Your College",
    highlight: "Administration.",
    description:
      "Organize admissions, student records, attendance, examinations and college administration through digital workflows.",
    features: [
      ["Admission Management", "Organize admission information and records."],
      [
        "Student Records",
        "Maintain student profiles and academic information.",
      ],
      ["Attendance", "Manage student attendance."],
      [
        "Examination Management",
        "Organize examination and result information.",
      ],
      ["Fee Management", "Maintain fee and payment records."],
      ["Staff Management", "Manage faculty and staff information."],
    ],
    benefits: [
      "Organized admissions",
      "Centralized student records",
      "Academic coordination",
      "Fee tracking",
      "Staff management",
      "Administrative reporting",
    ],
    faqs: [
      [
        "What is college management software?",
        "It helps colleges organize academic and administrative activities.",
      ],
      [
        "Can it manage admissions?",
        "Yes. Admission records and related workflows can be included.",
      ],
      [
        "Can modules be customized?",
        "Modules can be planned according to institutional needs.",
      ],
    ],
  }),

  "erp-crm": createService({
    category: "ERP & CRM SOFTWARE",
    title: "Connect Your Business",
    highlight: "with ERP & CRM.",
    description:
      "Bring business operations and customer management together with organized digital systems.",
    features: [
      ["Customer Management", "Maintain customer profiles and interactions."],
      ["Sales Management", "Organize sales activities and opportunities."],
      ["Lead Management", "Track enquiries and follow-ups."],
      ["Business Operations", "Organize selected business workflows."],
      ["Reports & Analytics", "Review business activity and performance."],
      ["Workflow Integration", "Connect suitable business processes."],
    ],
    benefits: [
      "Centralized information",
      "Organized customer records",
      "Sales visibility",
      "Workflow coordination",
      "Business reporting",
      "Improved process management",
    ],
    faqs: [
      [
        "What is ERP software?",
        "ERP software helps organize connected business processes.",
      ],
      [
        "What is CRM software?",
        "CRM software helps manage customer information and sales interactions.",
      ],
      [
        "Can ERP and CRM be customized?",
        "Yes. Solutions can be planned according to business requirements.",
      ],
    ],
  }),

  "customer-portals": createService({
    category: "CUSTOMER PORTAL DEVELOPMENT",
    title: "Improve Customer",
    highlight: "Experience Online.",
    description:
      "Create customer portals where users can access information, submit requests and interact with your business.",
    features: [
      ["Customer Login", "Provide secure customer account access."],
      ["Profile Management", "Allow customers to manage their information."],
      ["Request Management", "Organize customer requests and enquiries."],
      ["Document Access", "Provide access to relevant customer documents."],
      ["Notifications", "Plan customer updates and notifications."],
      ["Dashboard", "Display relevant customer information."],
    ],
    benefits: [
      "Convenient customer access",
      "Organized requests",
      "Centralized information",
      "Better communication",
      "Digital self-service",
      "Professional user experience",
    ],
    faqs: [
      [
        "What is a customer portal?",
        "It is an online platform where customers can access services and information.",
      ],
      [
        "Can customers log in securely?",
        "Customer login and access controls can be included in the solution.",
      ],
      [
        "Can portal features be customized?",
        "Yes. Features can be designed around your business workflow.",
      ],
    ],
  }),

  "employee-management": createService({
    category: "EMPLOYEE MANAGEMENT SOFTWARE",
    title: "Manage Your Team",
    highlight: "with Digital Systems.",
    description:
      "Organize employee records, attendance, leave requests and HR workflows through an employee management system.",
    features: [
      ["Employee Records", "Maintain employee profiles and information."],
      ["Attendance Management", "Organize employee attendance records."],
      ["Leave Management", "Manage leave requests and records."],
      ["Department Management", "Organize department and team information."],
      ["Task Management", "Coordinate assigned work and tasks."],
      ["HR Reports", "Generate employee-related reports."],
    ],
    benefits: [
      "Centralized employee records",
      "Organized attendance",
      "Simplified leave management",
      "Better team coordination",
      "HR reporting",
      "Structured workflows",
    ],
    faqs: [
      [
        "What is employee management software?",
        "It helps businesses organize employee information and HR activities.",
      ],
      [
        "Can it track attendance?",
        "Yes. Attendance management can be included.",
      ],
      [
        "Can it manage leave requests?",
        "Yes. Leave workflows can be planned according to company policies.",
      ],
    ],
  }),

  "inventory-management": createService({
    category: "INVENTORY MANAGEMENT SOFTWARE",
    title: "Take Control of",
    highlight: "Your Inventory.",
    description:
      "Organize stock, products, inventory movements and reporting with a digital inventory management solution.",
    features: [
      ["Stock Management", "Maintain stock information and quantities."],
      ["Product Management", "Organize product details and categories."],
      ["Purchase Records", "Maintain purchase and supplier information."],
      ["Sales Records", "Track inventory-related sales information."],
      ["Stock Alerts", "Plan notifications for selected stock levels."],
      ["Inventory Reports", "Review stock movement and inventory reports."],
    ],
    benefits: [
      "Better stock visibility",
      "Organized product records",
      "Purchase tracking",
      "Stock movement history",
      "Inventory reporting",
      "Improved coordination",
    ],
    faqs: [
      [
        "What is inventory management software?",
        "It helps businesses organize products, stock and inventory movements.",
      ],
      [
        "Can it track stock levels?",
        "Yes. Stock quantities and selected stock alerts can be included.",
      ],
      [
        "Can it support multiple products?",
        "Yes. Product catalogs can be organized according to business requirements.",
      ],
    ],
  }),

  "booking-systems": createService({
    category: "ONLINE BOOKING SYSTEMS",
    title: "Make Booking",
    highlight: "Simple & Convenient.",
    description:
      "Build online booking systems that help customers view availability, submit bookings and manage reservations.",
    features: [
      ["Online Booking", "Allow customers to submit booking requests."],
      ["Availability Management", "Organize available dates and time slots."],
      ["Booking Dashboard", "Manage incoming booking information."],
      ["Customer Records", "Maintain customer booking details."],
      ["Notifications", "Plan booking confirmations and updates."],
      [
        "Payment Integration",
        "Integrate suitable payment options when required.",
      ],
    ],
    benefits: [
      "Convenient booking experience",
      "Organized reservations",
      "Availability management",
      "Centralized booking records",
      "Customer communication",
      "Flexible functionality",
    ],
    faqs: [
      [
        "What is an online booking system?",
        "It allows customers to request or manage bookings through a website.",
      ],
      [
        "Can customers select time slots?",
        "Yes. Availability and time-slot selection can be included.",
      ],
      [
        "Can online payments be integrated?",
        "Suitable payment gateway integration can be planned.",
      ],
    ],
  }),

  "real-estate-portals": createService({
    category: "REAL ESTATE PORTAL DEVELOPMENT",
    title: "Build Your Real Estate",
    highlight: "Digital Platform.",
    description:
      "Create property portals to showcase listings, organize enquiries and help buyers discover real estate opportunities.",
    features: [
      ["Property Listings", "Display property information and images."],
      ["Property Search", "Allow users to explore relevant listings."],
      ["Lead Management", "Organize property enquiries."],
      ["Agent Profiles", "Display agent and business information."],
      ["Property Categories", "Organize listings by relevant categories."],
      ["Admin Dashboard", "Manage portal content and listings."],
    ],
    benefits: [
      "Organized property listings",
      "Better property discovery",
      "Centralized enquiries",
      "Professional online presence",
      "Listing management",
      "Scalable portal features",
    ],
    faqs: [
      [
        "What is a real estate portal?",
        "It is an online platform for displaying and discovering property listings.",
      ],
      [
        "Can users search properties?",
        "Yes. Property search and filtering can be included.",
      ],
      [
        "Can agents manage listings?",
        "Agent access and listing management can be planned according to requirements.",
      ],
    ],
  }),

  "custom-software": createService({
    category: "CUSTOM SOFTWARE DEVELOPMENT",
    title: "Software Built",
    highlight: "Around Your Business.",
    description:
      "Develop tailored software solutions to simplify business processes, organize information and support your unique workflows.",
    features: [
      [
        "Requirement Analysis",
        "Understand your business processes and software requirements.",
      ],
      [
        "Custom Dashboard",
        "Create dashboards for relevant business information.",
      ],
      ["Workflow Development", "Build features around your operational needs."],
      ["Database Integration", "Organize application data and records."],
      ["API Integration", "Connect suitable third-party services."],
      [
        "Ongoing Improvements",
        "Plan future enhancements and technical support.",
      ],
    ],
    benefits: [
      "Requirement-based solutions",
      "Custom functionality",
      "Organized workflows",
      "Integration possibilities",
      "Scalable architecture",
      "Business-focused development",
    ],
    faqs: [
      [
        "What is custom software development?",
        "It involves creating software according to specific business requirements.",
      ],
      [
        "Can software be built for my industry?",
        "Yes. Requirements can be assessed and software planned for your industry.",
      ],
      [
        "Can the software be expanded later?",
        "Future improvements can be planned according to the system architecture.",
      ],
    ],
  }),
};

export default serviceData;
