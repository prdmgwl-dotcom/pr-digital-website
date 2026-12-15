const defaultProcess = [
  "Understand Your Business Requirements",
  "Plan the Right Strategy",
  "Design & Development",
  "Launch, Support & Improvement",
];

const defaultFaqs = [
  {
    question: "How can I get started with PR Digital Marketing Agency?",
    answer:
      "Contact our team and share your business requirements. We will understand your goals and suggest a suitable solution.",
  },
  {
    question: "Do you provide customised solutions?",
    answer:
      "Yes. Our solutions are planned according to your business requirements, audience and project scope.",
  },
  {
    question: "How can I get a quotation?",
    answer:
      "Contact us with your project details. Our team will discuss the scope and provide a suitable quotation.",
  },
];

const makeService = (
  title,
  category,
  description,
  features,
  benefits,
  extraFaqs = [],
) => ({
  title,
  category,
  description,
  heroLabel: "PR DIGITAL MARKETING AGENCY",
  features,
  benefits,
  process: defaultProcess,
  faqs: [...extraFaqs, ...defaultFaqs],
});

const serviceData = {
  "seo-services": makeService(
    "SEO Services",
    "DIGITAL MARKETING",
    "Improve your website visibility, attract relevant organic traffic and build a stronger search presence with strategic SEO solutions.",
    [
      "On-Page SEO Optimisation",
      "Technical SEO Audit",
      "Keyword Research",
      "Content Optimisation",
      "Website Speed Optimisation",
      "SEO Performance Tracking",
    ],
    [
      "Improve organic search visibility",
      "Reach relevant potential customers",
      "Build long-term online presence",
      "Make data-informed SEO decisions",
    ],
  ),

  "local-seo": makeService(
    "Local SEO & Google Business",
    "DIGITAL MARKETING",
    "Strengthen your local presence and help nearby customers discover your business through local search optimisation.",
    [
      "Google Business Profile Optimisation",
      "Local Keyword Research",
      "Local Citations",
      "Business Information Management",
      "Review Strategy",
      "Local SEO Reporting",
    ],
    [
      "Improve local search visibility",
      "Help customers discover your business",
      "Build local brand credibility",
      "Strengthen your Google Business presence",
    ],
  ),

  "social-media-marketing": makeService(
    "Social Media Marketing",
    "DIGITAL MARKETING",
    "Build a recognisable brand, engage your audience and create a consistent social media presence with strategic content and campaigns.",
    [
      "Social Media Strategy",
      "Content Planning",
      "Creative Post Designing",
      "Reels & Campaign Planning",
      "Community Engagement",
      "Performance Reporting",
    ],
    [
      "Maintain consistent brand communication",
      "Improve audience engagement",
      "Build brand awareness",
      "Support business growth campaigns",
    ],
  ),

  "google-ads": makeService(
    "Google Ads / PPC",
    "DIGITAL MARKETING",
    "Reach customers actively searching for your products or services through carefully planned paid search campaigns.",
    [
      "Campaign Strategy",
      "Search Ads Setup",
      "Keyword & Audience Research",
      "Ad Copywriting",
      "Conversion Tracking",
      "Campaign Optimisation",
    ],
    [
      "Reach high-intent audiences",
      "Manage advertising budgets",
      "Track campaign performance",
      "Improve campaign efficiency",
    ],
  ),

  "meta-ads": makeService(
    "Meta Ads & Lead Generation",
    "DIGITAL MARKETING",
    "Create targeted Facebook and Instagram advertising campaigns designed to generate enquiries and support your business objectives.",
    [
      "Facebook & Instagram Ads",
      "Audience Research",
      "Lead Generation Campaigns",
      "Creative Ad Design",
      "Retargeting Strategy",
      "Campaign Reporting",
    ],
    [
      "Reach relevant audiences",
      "Generate business enquiries",
      "Build brand awareness",
      "Measure advertising performance",
    ],
  ),

  "content-marketing": makeService(
    "Content Marketing",
    "DIGITAL MARKETING",
    "Communicate your brand value through useful, engaging and search-friendly content created around your audience's needs.",
    [
      "Content Strategy",
      "Website Content",
      "SEO Blog Writing",
      "Social Media Captions",
      "Content Calendar",
      "Content Performance Review",
    ],
    [
      "Communicate brand expertise",
      "Support organic visibility",
      "Build audience trust",
      "Maintain consistent messaging",
    ],
  ),

  "ai-marketing": makeService(
    "AI Marketing & Automation",
    "DIGITAL MARKETING",
    "Use practical AI-powered workflows and automation to improve marketing efficiency and simplify repetitive business tasks.",
    [
      "AI Marketing Workflows",
      "Lead Management Automation",
      "Automated Follow-ups",
      "AI Content Assistance",
      "Workflow Integration",
      "Process Optimisation",
    ],
    [
      "Reduce repetitive manual work",
      "Improve workflow consistency",
      "Support faster marketing execution",
      "Organise lead management processes",
    ],
  ),

  "website-design": makeService(
    "Website Design",
    "WEBSITE & TECHNOLOGY",
    "Create a professional, modern and responsive website that communicates your brand identity and gives visitors a smooth experience.",
    [
      "Custom UI/UX Design",
      "Mobile Responsive Layout",
      "Landing Page Design",
      "Business Website Design",
      "User Experience Optimisation",
      "Contact & Enquiry Integration",
    ],
    [
      "Create a professional first impression",
      "Improve mobile user experience",
      "Present your services clearly",
      "Support customer enquiries",
    ],
  ),

  "wordpress-development": makeService(
    "WordPress Development",
    "WEBSITE & TECHNOLOGY",
    "Get a flexible WordPress website with a professional design, easy content management and features tailored to your business.",
    [
      "Custom WordPress Websites",
      "Theme Customisation",
      "Plugin Configuration",
      "Responsive Development",
      "Website Security Setup",
      "Performance Optimisation",
    ],
    [
      "Manage website content easily",
      "Use flexible website functionality",
      "Create responsive experiences",
      "Support future website expansion",
    ],
  ),

  "shopify-development": makeService(
    "Shopify & eCommerce",
    "WEBSITE & TECHNOLOGY",
    "Build an online store with professional storefront design, product organisation and a convenient shopping experience.",
    [
      "Shopify Store Development",
      "Theme Customisation",
      "Product & Collection Setup",
      "Payment Gateway Integration",
      "Shipping Configuration",
      "Store Optimisation",
    ],
    [
      "Present products professionally",
      "Simplify store management",
      "Improve shopping experience",
      "Support online sales operations",
    ],
  ),

  "custom-website-development": makeService(
    "Custom Website Development",
    "WEBSITE & TECHNOLOGY",
    "Develop business websites with tailored functionality, scalable structure and a user experience aligned with your requirements.",
    [
      "Custom Frontend Development",
      "Business Website Architecture",
      "Custom Features",
      "Third-Party Integrations",
      "Responsive Development",
      "Testing & Deployment",
    ],
    [
      "Build around specific business needs",
      "Support custom functionality",
      "Create a consistent user experience",
      "Plan for future improvements",
    ],
  ),

  "mobile-app-development": makeService(
    "Mobile App Development",
    "WEBSITE & TECHNOLOGY",
    "Plan and develop mobile application experiences that help businesses connect with customers and simplify digital services.",
    [
      "App UI/UX Planning",
      "Android App Development",
      "iOS App Planning",
      "API Integration",
      "App Testing",
      "Deployment Assistance",
    ],
    [
      "Create convenient mobile experiences",
      "Improve customer accessibility",
      "Support digital service delivery",
      "Plan scalable app functionality",
    ],
  ),

  "website-maintenance": makeService(
    "Website Maintenance",
    "WEBSITE & TECHNOLOGY",
    "Keep your website updated, secure and functioning smoothly through ongoing maintenance and technical support.",
    [
      "Website Updates",
      "Bug Fixing",
      "Backup Assistance",
      "Security Checks",
      "Speed Optimisation",
      "Technical Support",
    ],
    [
      "Maintain website reliability",
      "Keep content updated",
      "Address technical issues",
      "Support website performance",
    ],
  ),

  "branding-graphic-design": makeService(
    "Branding & Graphic Design",
    "CREATIVE & GROWTH",
    "Create a consistent brand identity through professional visual design, marketing creatives and communication materials.",
    [
      "Logo Design",
      "Brand Identity",
      "Social Media Creatives",
      "Marketing Brochures",
      "Business Presentations",
      "Brand Guidelines",
    ],
    [
      "Build consistent brand identity",
      "Improve visual communication",
      "Create memorable brand assets",
      "Maintain professional presentation",
    ],
  ),

  "video-editing": makeService(
    "Reels & Video Editing",
    "CREATIVE & GROWTH",
    "Transform your raw footage into engaging videos and short-form content designed for digital platforms.",
    [
      "Instagram Reels Editing",
      "Promotional Video Editing",
      "Motion Graphics",
      "Transitions & Effects",
      "Captions & Subtitles",
      "Platform-ready Exports",
    ],
    [
      "Present your brand through video",
      "Create engaging short-form content",
      "Maintain visual consistency",
      "Support social media campaigns",
    ],
  ),

  "marketing-packages": makeService(
    "Marketing Packages",
    "CREATIVE & GROWTH",
    "Choose a coordinated digital marketing solution based on your business goals, marketing requirements and growth plans.",
    [
      "Digital Marketing Planning",
      "Social Media Management",
      "SEO Services",
      "Paid Advertising",
      "Creative Design",
      "Performance Reporting",
    ],
    [
      "Coordinate multiple marketing activities",
      "Maintain consistent brand communication",
      "Plan marketing around business goals",
      "Review campaign performance",
    ],
  ),

  "school-management": makeService(
    "School Management Software",
    "SMART BUSINESS TECHNOLOGY",
    "Organise school administration, student records and academic workflows through a centralised digital management solution.",
    [
      "Student Admission Management",
      "Attendance Management",
      "Fee Management",
      "Examination & Results",
      "Parent Communication",
      "Reports & Administration",
    ],
    [
      "Organise school records",
      "Simplify administrative workflows",
      "Improve information accessibility",
      "Support parent communication",
    ],
  ),

  "gym-management": makeService(
    "Gym Management Software",
    "SMART BUSINESS TECHNOLOGY",
    "Manage memberships, attendance, subscriptions and daily gym operations with a centralised digital system.",
    [
      "Member Management",
      "Membership Plans",
      "Attendance Tracking",
      "Fee & Payment Records",
      "Trainer Management",
      "Business Reports",
    ],
    [
      "Organise member information",
      "Track membership activity",
      "Simplify daily administration",
      "Monitor business operations",
    ],
  ),

  "hospital-management": makeService(
    "Hospital Management Software",
    "SMART BUSINESS TECHNOLOGY",
    "Coordinate hospital administration and operational workflows through a structured digital management platform.",
    [
      "Patient Registration",
      "Appointment Management",
      "Department Management",
      "Billing Workflows",
      "Staff Administration",
      "Operational Reports",
    ],
    [
      "Organise administrative information",
      "Improve workflow coordination",
      "Support information accessibility",
      "Simplify operational management",
    ],
  ),

  "clinic-management": makeService(
    "Clinic Management Software",
    "SMART BUSINESS TECHNOLOGY",
    "Manage clinic appointments, patient records and administrative activities through a convenient digital solution.",
    [
      "Patient Records",
      "Appointment Scheduling",
      "Doctor Management",
      "Billing Records",
      "Follow-up Management",
      "Clinic Reports",
    ],
    [
      "Organise clinic operations",
      "Manage appointment schedules",
      "Maintain structured records",
      "Simplify administration",
    ],
  ),

  "college-management": makeService(
    "College Management Software",
    "SMART BUSINESS TECHNOLOGY",
    "Bring academic administration, student information and institutional workflows together in one organised system.",
    [
      "Student Information",
      "Admission Management",
      "Attendance & Timetable",
      "Examination Management",
      "Fee Administration",
      "Staff & Reports",
    ],
    [
      "Centralise academic information",
      "Organise administrative workflows",
      "Improve information access",
      "Support institutional operations",
    ],
  ),

  "erp-crm": makeService(
    "ERP & CRM Solutions",
    "SMART BUSINESS TECHNOLOGY",
    "Connect business operations and customer relationship workflows through software tailored to your organisation.",
    [
      "Customer Management",
      "Sales Pipeline",
      "Inventory Workflows",
      "Task Management",
      "Business Reports",
      "Custom Integrations",
    ],
    [
      "Organise business information",
      "Improve customer follow-ups",
      "Connect operational workflows",
      "Support informed decisions",
    ],
  ),

  "customer-portals": makeService(
    "Customer Portals",
    "SMART BUSINESS TECHNOLOGY",
    "Give customers a convenient digital space to access services, submit requests and manage relevant information.",
    [
      "Customer Login",
      "Profile Management",
      "Service Requests",
      "Document Access",
      "Notifications",
      "Account Dashboard",
    ],
    [
      "Improve customer accessibility",
      "Organise service requests",
      "Provide a consistent experience",
      "Simplify customer communication",
    ],
  ),

  "employee-management": makeService(
    "Employee Management Software",
    "SMART BUSINESS TECHNOLOGY",
    "Organise employee information, attendance and internal workflows through a structured management system.",
    [
      "Employee Records",
      "Attendance Management",
      "Leave Management",
      "Department Management",
      "Task Allocation",
      "Reports & Administration",
    ],
    [
      "Centralise employee information",
      "Organise internal processes",
      "Simplify attendance tracking",
      "Improve administrative coordination",
    ],
  ),

  "inventory-management": makeService(
    "Inventory Management Software",
    "SMART BUSINESS TECHNOLOGY",
    "Track stock, product movement and inventory operations through a centralised digital solution.",
    [
      "Product Management",
      "Stock Tracking",
      "Purchase Records",
      "Sales Records",
      "Low Stock Notifications",
      "Inventory Reports",
    ],
    [
      "Organise stock information",
      "Monitor inventory movement",
      "Improve stock visibility",
      "Support better planning",
    ],
  ),

  "booking-systems": makeService(
    "Online Booking Systems",
    "SMART BUSINESS TECHNOLOGY",
    "Make appointment and reservation management easier with a booking solution designed around your business workflow.",
    [
      "Online Booking Forms",
      "Appointment Scheduling",
      "Availability Management",
      "Booking Notifications",
      "Customer Records",
      "Booking Reports",
    ],
    [
      "Simplify appointment management",
      "Make booking information accessible",
      "Organise customer requests",
      "Improve booking workflows",
    ],
  ),

  "real-estate-portals": makeService(
    "Real Estate Portals",
    "SMART BUSINESS TECHNOLOGY",
    "Create property listing platforms with search, enquiry and property management features for real estate businesses.",
    [
      "Property Listings",
      "Property Search & Filters",
      "Enquiry Forms",
      "Agent Profiles",
      "Property Galleries",
      "Lead Management",
    ],
    [
      "Present property listings professionally",
      "Organise property enquiries",
      "Improve property discovery",
      "Support real estate lead management",
    ],
  ),

  "custom-software": makeService(
    "Custom Software Solutions",
    "SMART BUSINESS TECHNOLOGY",
    "Build software around your unique business processes with tailored features and practical digital workflows.",
    [
      "Business Requirement Analysis",
      "Custom Software Planning",
      "Dashboard Development",
      "Workflow Automation",
      "System Integrations",
      "Testing & Deployment",
    ],
    [
      "Build around your business processes",
      "Support specialised requirements",
      "Reduce repetitive workflows",
      "Plan for future expansion",
    ],
  ),
};
const serviceImages = {
  // DIGITAL MARKETING
  "seo-services": {
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "SEO analytics and search performance dashboard",
  },
  "local-seo": {
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Local business and digital presence",
  },
  "social-media-marketing": {
    image:
      "https://images.unsplash.com/photo-1611162616305-4b5e3f6c4c8b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Social media marketing and Instagram",
  },
  "google-ads": {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Google advertising analytics",
  },
  "meta-ads": {
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Digital advertising campaign",
  },
  "content-marketing": {
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Content marketing and writing",
  },
  "ai-marketing": {
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Artificial intelligence technology",
  },

  // WEBSITE & TECHNOLOGY
  "website-design": {
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Website design and development",
  },
  "wordpress-development": {
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "WordPress development",
  },
  "shopify-development": {
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Ecommerce and online shopping",
  },
  "custom-website-development": {
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Custom website development team",
  },
  "mobile-app-development": {
    image:
      "https://www.google.com/imgres?q=mobile%20development&imgurl=https%3A%2F%2Fwww.mindinventory.com%2Fblog%2Fwp-content%2Fuploads%2F2018%2F12%2Fbenefits-of-mobile-app-for-business.webp&imgrefurl=https%3A%2F%2Fwww.mindinventory.com%2Fblog%2Fbenefits-of-creating-mobile-app-for-business%2F&docid=enhbsXubbmk1OM&tbnid=oksz1wA3S6jbAM&vet=12ahUKEwjq_o_Yl9aYAxXXma8BHTUcPe8QnPAOegQIaBAA..i&w=1920&h=1080&hcb=2&ved=2ahUKEwjq_o_Yl9aYAxXXma8BHTUcPe8QnPAOegQIaBAA",
    imageAlt: "Mobile application development",
  },
  "website-maintenance": {
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Website infrastructure and maintenance",
  },

  // CREATIVE & GROWTH
  "branding-graphic-design": {
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Branding and graphic design",
  },
  "video-editing": {
    image:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Video production and editing",
  },
  "marketing-packages": {
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Marketing strategy and team collaboration",
  },

  // SMART BUSINESS TECHNOLOGY
  "school-management": {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "School management technology",
  },
  "gym-management": {
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Gym management and fitness",
  },
  "hospital-management": {
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Hospital management technology",
  },
  "clinic-management": {
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Clinic and healthcare technology",
  },
  "college-management": {
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "College campus",
  },
  "erp-crm": {
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Business management and CRM",
  },
  "customer-portals": {
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Customer portal technology",
  },
  "employee-management": {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Employee management and teamwork",
  },
  "inventory-management": {
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Inventory and warehouse management",
  },
  "booking-systems": {
    image:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Online booking and scheduling",
  },
  "real-estate-portals": {
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Real estate property portal",
  },
  "custom-software": {
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Custom software and technology",
  },
};

// Add images to the existing service objects
Object.entries(serviceData).forEach(([slug, service]) => {
  const imageData = serviceImages[slug];

  if (imageData) {
    Object.assign(service, imageData);
  }
});

export default serviceData;
