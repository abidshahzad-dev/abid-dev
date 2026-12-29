import { Project } from '@/types';

export const projects: Project[] = [
  
{
  slug: 'crown-performance-wear',
  title: 'Crown Performance Wear – Wholesale Activewear Platform',
  description:
    'Built a full stack wholesale website for an activewear supplier, with a searchable product catalogue, tiered bulk pricing, a quote request flow, and an admin area.',
  longDescription:
    'Crown Performance Wear sells activewear and team kits in bulk to gyms, clubs, retailers and brands. I built the site with Next.js and Supabase. Buyers can search the catalogue by SKU, style or fabric, compare price breaks by quantity, collect styles in an enquiry list and send everything in one quote request. A sign-in protected admin area sits behind the public site.',
  tech: ['Next.js', 'React', 'Supabase', 'Tailwind CSS', 'Vercel'],
  category: 'Next.js',
  liveUrl: 'https://www.crownperformancewear.com/',
  githubUrl: '',
  featured: true,
  image: '/projects/crown-performance-wear.png',
  problem:
    'Wholesale buyers need price breaks, minimum quantities, sizes and fabric details before they ask for a quote, and they often want several styles in one request.',
  solution:
    'Built a Next.js site with a filterable catalogue, product pages with tiered pricing and full specifications, and an enquiry list that feeds one quote request form. Supabase supports the backend.',
  result:
    'Buyers can go from browsing to a detailed quote request on one site, with prices, minimum quantities and sample times shown up front.',
  impact: [
    'Tiered wholesale prices shown on product pages',
    'Several styles combined in a single quote request',
    'Buyer guides, FAQs and terms available before the first order',
    'Responsive layout for desktop and mobile',
  ],
  features: [
    'Catalogue search by SKU, style or fabric',
    'Category filters and sorting by price, name or newest',
    'Quantity-based price breaks',
    'Enquiry list and quote request form',
    'Sign-in protected admin area',
    'Product structured data for search engines',
  ],
},
{
  slug: 'waseem-garments',
  title: 'Waseem Garments – Kidswear Online Store',
  description:
    'Built a full stack online store for a kidswear brand in Pakistan, with product variants, a shopping bag, checkout with cash on delivery, order tracking, and an admin area.',
  longDescription:
    'Waseem Garments sells clothes for boys, girls and babies up to 12 years old, with delivery across Pakistan. I built the store with Next.js and Supabase, without a ready-made shop platform. Parents can shop by age, size, season or category, save items to a wishlist, check out with cash on delivery or bank transfer, and track an order with its number and their phone number. A sign-in protected admin area sits behind the store.',
  tech: ['Next.js', 'React', 'Supabase', 'Tailwind CSS', 'Vercel', 'Cloudflare'],
  category: 'Next.js',
  liveUrl: 'https://waseemgarments.com/',
  githubUrl: '',
  featured: true,
  image: '/projects/waseem-garments.png',
  problem:
    'The brand needed its own online store where parents can quickly find the right size and age group, pay the way they prefer, and follow their order after buying.',
  solution:
    'Built a custom Next.js store with collections, size and category filters, product pages with sizes and colours, a shopping bag, checkout and order tracking. Supabase supports the backend.',
  result:
    'Customers can browse, order and track kidswear in one place, with cash on delivery available nationwide.',
  impact: [
    'Complete shopping flow from product page to order tracking',
    'Cash on delivery and bank transfer options',
    'Shopping by age, size, season and category',
    'Responsive layout for desktop and mobile',
  ],
  features: [
    'Product pages with sizes, colours and stock by size',
    'Shopping bag, wishlist and checkout',
    'Order tracking by order number and phone',
    'Seasonal, festive and sale collections',
    'Journal with sizing and outfit guides',
    'Sign-in protected admin area',
  ],
},
{
  slug: 'rezso-dashboard',
  title: 'Rezso – Dashboard for [Business Type/Industry]',
  description:
    'Developed a responsive and interactive dashboard for Rezso, designed to provide real-time insights, data visualization, and user management features tailored for [specific business use case].',
  longDescription:
    'Rezso is a platform that requires a dynamic dashboard to provide users with a centralized view of key business metrics, activity monitoring, and system management. Built using **Next.js**, **TypeScript**, and **Tailwind CSS**, the dashboard includes features like real-time data updates, customizable widgets, analytics visualizations, and role-based access controls. The dashboard is designed to enhance the user experience by providing interactive elements such as charts, tables, and filters, making data management seamless and intuitive.',
  tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'React Query', 'API integrations'],
  category: 'Next.js',
  liveUrl: '', // Omit if not sharing live URL
  githubUrl: '', // Omit if not sharing GitHub link
  featured: true,
  image: '/projects/rezso-dashboard.png', // Use a screenshot of your dashboard
  problem: 
    'The platform needed an intuitive, real-time dashboard that would allow users to efficiently monitor data, manage operations, and access key metrics in a centralized, easy-to-navigate interface.',
  solution: 
    'Created a feature-rich dashboard using **Next.js** for optimal performance, **TypeScript** for type safety, and **Tailwind CSS** for responsive design. Integrated real-time data feeds, data filtering, role-based access control, and dynamic charts to display actionable insights for users.',
  result: 
    'The dashboard enabled users to track important metrics in real time, interact with data visualizations, and manage user access, improving decision-making efficiency and operational transparency.',
  impact: [
    'Real-time data updates with interactive elements',
    'Optimized for mobile and desktop views with responsive design',
    'Improved user decision-making with advanced data filtering and charting',
    'Scalable architecture with role-based access control (RBAC)',
  ],
  features: [
    'Real-time data visualization with charts and graphs',
    'Customizable dashboard widgets for personalized user experience',
    'Role-based access control (RBAC) for secure data access',
    'Advanced filtering and data manipulation tools',
    'Mobile-first design with Tailwind CSS',
    'Optimized performance with server-side rendering (SSR)',
  ],
},
{
  slug: 'elite-wheel-of-fortune-dashboard',
  title: 'Elite Wheel of Fortune – Interactive Game Dashboard',
  description:
    'Developed a responsive and interactive dashboard for the Elite Wheel of Fortune game, designed to provide users with real-time game statistics, user management features, and game interactions in a dynamic and engaging interface.',
  longDescription:
    'Elite Wheel of Fortune is an online interactive game platform where users can spin the wheel for rewards. The platform needed a dynamic dashboard to display game statistics, track spins, manage user profiles, and offer rewards in real time. Built using **Next.js**, **TypeScript**, and **Tailwind CSS**, the dashboard integrates live game data updates, user stats, reward tracking, and real-time leaderboards. The dashboard provides an engaging, responsive user interface that allows users to interact with live data, track their spins, and monitor their rewards.',
  tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'React Query', 'API Integrations'],
  category: 'Next.js',
  liveUrl: '', // Omit if not sharing live URL
  githubUrl: '', // Omit if not sharing GitHub link
  featured: true,
  image: '/projects/elite-wheel-of-fortune.png', // Use a screenshot of your dashboard
  problem: 
    'The platform needed an interactive, real-time dashboard to efficiently track game spins, manage user stats, display rewards, and provide a seamless experience for players.',
  solution: 
    'Developed a feature-rich dashboard using **Next.js** for real-time rendering, **TypeScript** for type safety, and **Tailwind CSS** for responsiveness. Integrated real-time game data feeds, spin history, user stats, rewards, and dynamic leaderboards to ensure engaging and informative interactions for players.',
  result: 
    'The dashboard allowed users to track their progress, view real-time statistics, and engage with game activities more effectively. It enhanced player experience by providing visual feedback, tracking spins, and displaying rewards in a centralized interface.',
  impact: [
    'Real-time game statistics and spin tracking',
    'Optimized for mobile and desktop views with responsive design',
    'Improved player engagement through interactive elements and rewards tracking',
    'Seamless experience with fast data updates and smooth game interactions',
  ],
  features: [
    'Real-time game statistics with dynamic charts and graphs',
    'Leaderboard and user ranking system for competitive engagement',
    'Customizable dashboard widgets for personalized player experience',
    'Spin tracking and reward display for player motivation',
    'Mobile-first design with Tailwind CSS',
    'Optimized performance with server-side rendering (SSR)',
  ],
},
{
  slug: 'fotivo-studio-dashboard',
  title: 'Fotivo Studio – Image Creation Web App & Dashboard',
  description:
    'Developed a responsive and interactive web application for Fotivo Studio, allowing users to create, edit, and manage images with an intuitive dashboard interface for better user engagement and content creation.',
  longDescription:
    'Fotivo Studio is an image creation web application built with **Next.js** and designed to empower users to create stunning visuals with a user-friendly interface. The platform includes a dynamic **dashboard** for managing image projects, viewing statistics, and customizing creative assets. Built with **Next.js**, **TypeScript**, and **Tailwind CSS**, the app allows for real-time image editing and instant preview updates. The dashboard facilitates access to personal projects, saved images, and provides seamless workflows for efficient design management.',
  tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Canvas API', 'React Query', 'Image manipulation libraries'],
  category: 'Next.js',
  liveUrl: 'https://studio.fotivo.app/', // Demo URL for the web app and dashboard
  githubUrl: '', // Omit if not sharing GitHub link
  featured: true,
  image: '/projects/fotivo-studio.png', // Use a screenshot of your dashboard or a key feature
  problem: 
    'Fotivo Studio required an intuitive web platform for users to create, edit, and manage their images, while providing a seamless and interactive dashboard to monitor and organize their projects and assets.',
  solution: 
    'Built a feature-rich web app using **Next.js** for dynamic rendering, **TypeScript** for type safety, and **Tailwind CSS** for responsive design. Integrated the **Canvas API** for real-time image editing, custom filters, and interactive previewing. The dashboard includes project tracking, image management, and performance analytics to enhance user experience and creative control.',
  result: 
    'The web app enabled users to create high-quality images, access saved projects, and manage their content seamlessly. The dashboard facilitated easy project organization and real-time data interaction, improving the overall user workflow.',
  impact: [
    'Interactive image creation and editing features',
    'Seamless integration with real-time updates',
    'Optimized for mobile and desktop with responsive design',
    'Improved project management and tracking through the dashboard',
  ],
  features: [
    'Real-time image creation with instant preview and editing',
    'Customizable design templates and tools for creating images',
    'User dashboard with project management and tracking',
    'Canvas API integration for image manipulation',
    'Mobile-first design with Tailwind CSS',
    'Optimized performance with server-side rendering (SSR)',
  ],
},
{
  slug: 'openline-admin-dashboard',
  title: 'Openline – Admin Dashboard for AI Communication Platform',
  description:
    'Developed a private admin dashboard using Next.js, TypeScript, and Tailwind CSS to manage users, sessions, content, and platform activity for an AI-powered relationship communication product.',

  longDescription:
    'Openline is an AI-guided communication platform designed to help couples reflect privately, communicate calmly, find common ground, and move toward healthier solutions. I developed the private admin dashboard using Next.js, TypeScript, and Tailwind CSS, focusing on clean data management, responsive UI, user/session monitoring, content control, and operational visibility. The dashboard was built to support internal teams with a secure, scalable, and easy-to-use interface for managing platform activity and user engagement.',

  tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'API Integrations'],
  category: 'Next.js',
  liveUrl: '', // Private client project — URL not shared
  githubUrl: '', // Private repository
  featured: true,
  image: '/projects/openline-admin.png',

  problem:
    'The platform required a private internal dashboard where administrators could monitor users, manage communication sessions, review platform activity, and maintain operational control without exposing sensitive user or client data.',

  solution:
    'Built a secure and responsive admin dashboard with reusable Next.js components, TypeScript-based data handling, Tailwind CSS layouts, protected routes, API-based data fetching, tables, filters, status indicators, and dashboard cards for quick platform insights.',

  result:
    'Delivered a modern admin dashboard that improves internal visibility, simplifies platform management, and gives administrators a centralized interface for monitoring activity, users, and system workflows.',

  impact: [
    'Private admin system without exposing client or user data',
    'Responsive dashboard UI optimized for desktop and tablet use',
    'Improved internal management of users, sessions, and platform activity',
    'Reusable component structure for scalable future features',
    'Clean and secure interface for operational teams',
  ],

  features: [
    'Admin dashboard overview with key platform metrics',
    'User management and profile monitoring',
    'Session/activity tracking',
    'Content and communication management sections',
    'Search, filter, and table-based data views',
    'Protected admin routes',
    'Responsive UI with Tailwind CSS',
    'Reusable components for cards, tables, forms, and modals',
    'API integration for dynamic dashboard data',
  ],
},
{
  slug: 'maslow-dashboard',
  title: 'Maslow – Admin Dashboard for Interview-Based Platform',
  description:
    'Developed a modern, interactive admin dashboard for Maslow using Next.js, TypeScript, and Tailwind CSS. The platform is designed to facilitate and streamline the interview process with a focus on recruiter and candidate interactions, tracking, and analytics.',

  longDescription:
    'Maslow is a platform that supports recruitment processes with a focus on interview management, tracking candidate progress, and analyzing data to improve hiring decisions. The dashboard, built with **Next.js**, **TypeScript**, and **Tailwind CSS**, offers features like role-based access control, real-time data visualizations, candidate profiles, and analytics tools to help administrators track and optimize the recruitment workflow. It integrates customizable reporting, session tracking, and collaborative tools for efficient recruiter performance.',

  tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'API Integrations'],
  category: 'Next.js',
  liveUrl: '', // Private project, URL not shared
  githubUrl: '', // Not publicly available
  featured: true,
  image: '/projects/maslowhq.png', // Use a screenshot or mockup of your dashboard

  problem:
    'The platform required a robust admin dashboard that could provide recruiters with real-time insights into candidate progress, interview status, analytics, and communication logs, without compromising security or data privacy.',

  solution:
    'Created a fully responsive admin dashboard with Next.js for dynamic rendering, TypeScript for type safety, and Tailwind CSS for responsive styling. Integrated features like candidate profile management, interview tracking, data visualization for performance, and role-based access control to ensure secure and smooth recruitment workflows.',

  result:
    'A polished, highly functional admin dashboard that enables seamless interaction with candidate data, interview progress, and analytics, ultimately improving hiring decision-making and operational efficiency.',

  impact: [
    'Real-time data updates with candidate tracking',
    'Optimized for mobile and desktop with a mobile-first design',
    'Improved recruitment processes through interactive charts and data visualization',
    'Secure, role-based access control to protect sensitive recruitment data',
  ],

  features: [
    'Real-time candidate tracking and interview status updates',
    'Customizable dashboards with dynamic widgets',
    'Data visualization with charts and performance metrics',
    'User and role management for secure dashboard access',
    'Search, filter, and sort capabilities for candidate profiles',
    'Responsive UI built with Tailwind CSS',
    'Seamless data fetching and updates using React Query or similar tools',
  ],
},
{
  slug: 'digitalvibez-us',
  title: 'Digital Vibez – Digital Marketing Agency',
  description:
    'Designed and developed a responsive WordPress website for a digital marketing agency, providing a professional online presence that showcases services, case studies, and insights to boost brand credibility and lead generation.',
  longDescription:
    'Digital Vibez is a digital marketing agency focused on SEO, performance marketing, brand growth, and AI‑driven strategies. I built a WordPress site with a custom theme tailored to their service offerings and business goals, ensuring seamless navigation, clear call‑to‑action sections, and integration with marketing funnels. The result is a polished site that helps convert visitors into clients and elevates the agency’s digital footprint.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://digitalvibez.us/',
  githubUrl: '', // private or not publicly available
  featured: false,
  image: '/projects/digitalvibez.png',
  problem:
    'The agency lacked an optimized online presence to clearly communicate services, showcase expertise, and generate new leads in a competitive digital marketing landscape.',
  solution:
    'Developed a structured WordPress site with service sections (Local SEO, Performance Marketing, UX Design, Content, Brand Strategy), a portfolio/work showcase, and a clear contact/lead conversion system. Implemented SEO best practices and responsive layouts to enhance visibility and usability.',
  result:
    'A professional and scalable WordPress site optimized for performance and conversions, improving brand legitimacy and visitor engagement.',
  impact: [
    'Professional brand presence with clear service segmentation',
    'Improved navigation and CTA engagement across devices',
    'Optimized for search visibility and marketing conversion paths',
  ],
  features: [
    'Responsive WordPress theme',
    'Service & industry pages',
    'Lead capture forms / contact CTA',
    'SEO‑friendly structure',
    'Dynamic content sections (Insights / Case Studies)',
    'Mobile & cross‑browser optimization',
  ],
},
{
  slug: 'partnerlinq-platform',
  title: 'PartnerLinQ – Enterprise Supply Chain Platform',
  description:
    'Built and deployed the Drupal‑based corporate site for PartnerLinQ, showcasing their enterprise supply chain connectivity platform and driving lead generation for advanced EDI/API integration solutions.',
  longDescription:
    'PartnerLinQ is an enterprise‑grade, multi‑cloud, composable platform that unifies partner ecosystem integration, data management, and decision intelligence for complex supply chains. I developed the official Drupal website to clearly present platform capabilities (integration, visibility, analytics), industry solutions, case studies, and resources, enabling strategic positioning in the B2B enterprise market. The site supports conversions through demo requests, content marketing, and product education for supply chain professionals.',
  tech: ['Drupal', 'PHP', 'HTML/CSS', 'JavaScript', 'Responsive Design'],
  category: 'Drupal',
  liveUrl: 'https://www.partnerlinq.com/',
  githubUrl: '', // not public
  featured: false,
  image: '/projects/partnerlinq.png',
  problem:
    'The business needed a scalable, content‑driven web presence to communicate complex technology offerings, improve brand authority, and convert enterprise traffic into qualified leads in a competitive supply chain solutions market.',
  solution:
    'Designed and developed a modular Drupal theme and content structure emphasizing clarity, industry use cases, technical architecture insights, and conversion paths like demo requests. Ensured content hierarchy, usability, and responsiveness across devices to support enterprise stakeholders and technical buyers.',
  result:
    'Delivered a professional enterprise site that articulates product value, supports marketing funnel conversion through clear CTA placement, and enhances digital credibility for PartnerLinQ’s platform offerings.',
  impact: [
    'Clear communication of complex B2B solutions & capabilities',
    'Improved structure for marketing funnels & lead generation',
    'Responsive design for global enterprise audiences',
  ],
  features: [
    'Drupal CMS with structured content types (Solutions, Case Studies, Resources)',
    'Lead conversion workflows (Request Demo / Contact)',
    'Industry‑specific solution pages',
    'Custom responsive layouts for technical content',
    'SEO‑friendly architecture & performance optimizations',
    'Showcase of client case studies & success metrics',
  ],
},
{
  slug: 'visionet-it-services-platform',
  title: 'Visionet – Enterprise Technology & Digital Services',
  description:
    'Developed a full Drupal corporate website for Visionet, a global IT services & digital transformation firm, presenting services, industries, alliances, products, and business insights in a scalable, enterprise‑focused layout.',
  longDescription:
    'Visionet is a leading technology partner that empowers enterprises to transform through digital experiences, enterprise modernization, Data & AI applications, cloud solutions, and managed IT services. I implemented the Drupal CMS to architect and design a content‑rich platform that supports complex hierarchical content (services, industries, products, insights, events) and drives lead generation and brand authority. The result is a polished site that enables global audiences to explore Visionet’s solutions and engage with key business offerings efficiently.',
  tech: ['Drupal', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'Drupal',
  liveUrl: 'https://www.visionet.com/',
  githubUrl: '', // not publicly available
  featured: false,
  image: '/projects/visionet.png',
  problem:
    'Visionet needed a modern, enterprise web presence to organize and present a broad range of services, solutions, industry expertise, partner alliances, and resources in a coherent structure that supports brand positioning and conversions.',
  solution:
    'Built a modular Drupal theme with structured content types for services, industries, products, case studies, insights, and events. Customized responsive layouts and navigation patterns to ensure usability across device types and locations. Integrated clear conversion components (contact, demos, events) throughout the site content to support business objectives.',
  result:
    'Delivered a scalable Drupal site optimized for enterprise audiences with clear communication of complex solutions, improved content discovery, and enhanced SEO and engagement paths.',
  impact: [
    'Demonstrates Visionet’s global IT services and digital transformation offerings clearly',
    'Supports business lead capture with strategic CTA placements',
    'Responsive design enhancing accessibility and user experience across devices',
  ],
  features: [
    'Drupal CMS with custom content models (Services, Industries, Products, Insights)',
    'Responsive, enterprise‑grade page layouts',
    'Partner & alliance logo showcases',
    'Events and resources integration',
    'Service detail pages and case study sections',
    'Contact & lead engagement form integration',
  ],
},
{
  slug: 'reteta-ai-healthcare-platform',
  title: 'Reteta – AI‑Powered Clinical Documentation Platform',
  description:
    'Designed and deployed a Drupal website for Reteta, a healthcare AI platform that automates clinical documentation and coding, helping clinicians save time and reduce administrative burden.',
  longDescription:
    'Reteta is an AI‑driven healthcare solution focused on automating clinical documentation, coding, and workflow processes so clinicians can prioritize patient care instead of paperwork. I built the Drupal site to present Reteta’s product capabilities, integration benefits, and clinical outcomes clearly and professionally to prospective healthcare customers. The site combines structured content, lead‑generation CTAs, and responsive design to support Reteta’s business goals in the HealthTech market.',
  tech: ['Drupal', 'PHP', 'HTML/CSS', 'JavaScript', 'Responsive Design'],
  category: 'Drupal',
  liveUrl: 'https://www.reteta.com/',
  githubUrl: '', // not publicly available
  featured: false,
  image: '/projects/reteta.png',
  problem:
    'Healthcare providers needed a digital presence that clearly explained how AI could reduce clinician burden and improve documentation accuracy. The challenge was presenting complex AI product capabilities in a simple, trust‑focused interface.',
  solution:
    'Implemented a structured Drupal CMS with dedicated sections for product features (ambient scribing, automated coding, EHR integration), pricing, resources, FAQs, and demo request forms. Ensured the site was optimized for conversions and responsive across all devices.',
  result:
    'A clean, scalable Drupal site that effectively communicates Reteta’s value proposition, supports lead capture through demo requests, and educates healthcare decision‑makers.',
  impact: [
    'Clear presentation of AI‑driven healthcare automation features',
    'Optimized for conversion with demo requests and contact CTAs',
    'Supports responsive engagement for medical professional audiences',
  ],
  features: [
    'Drupal CMS with structured content types (Product, Features, Resources)',
    'Responsive, healthcare‑focused design',
    'Lead capture & demo request flows',
    'Product & integration benefit sections',
    'Resource hub with articles and insights',
    'FAQ and pricing page integration',
  ],
},
{
  slug: 'visionet-ventures',
  title: 'Visionet Ventures – Startup Investment & Venture Development',
  description:
    'Developed and deployed a Drupal‑powered corporate website for Visionet Ventures — a venture development platform that showcases its investment portfolio, capabilities, and services to early‑stage tech founders and innovators.',
  longDescription:
    'Visionet Ventures operates as a venture development company that invests in early‑stage technology startups across sectors like supply chain, mortgage, BFSI (Banking, Financial Services & Insurance), AI, and healthcare. I architected the Drupal site to clearly present the firm’s mission, portfolio companies, value proposition, and engagement pathways for startups and entrepreneurs. The site emphasizes professional credibility, clear navigation across offerings and portfolio investments, and responsive design to support global audiences.',
  tech: ['Drupal', 'PHP', 'HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  category: 'Drupal',
  liveUrl: 'https://www.visionetventures.com/',
  githubUrl: '', // Not publicly available
  featured: false,
  image: '/projects/visionetventures.png',
  problem:
    'The venture platform needed a digital presence to build trust among founders and investors and clearly communicate its unique value — combining capital, mentorship, tech expertise, and business growth support beyond traditional VC models.',
  solution:
    'Built a Drupal CMS platform with structured content for mission, about, portfolio showcase, sector focus (supply chain, AI, healthcare, BFSI), and conversion points like “Get Started” and contact forms. Ensured that the interface highlights portfolio companies, investment impact, and engagement pathways for potential startup partners.',
  result:
    'A scalable corporate venture site that enhances credibility, informs early‑stage founders about Visionet Ventures’ offerings, accelerates lead generation, and supports long‑term brand presence in the VC and startup ecosystem.',
  impact: [
    'Enhanced visibility for portfolio companies (DocVu.ai, PartnerLinQ, Reteta, etc.)',
    'Clear communication of venture services and support model',
    'Responsive and modern site structure geared for professional audiences',
    'Improved online conversion pathways for founder engagement',
  ],
  features: [
    'Drupal CMS with organized content sections (About, Portfolio, FAQs, Contact)',
    'Responsive and professional UI/UX design',
    'Portfolio showcase with interactive visuals',
    'Lead and startup engagement forms (Get Started / Contact)',
    'Sector‑focused pages (AI, Healthcare, BFSI, Supply Chain, Mortgage)',
    'SEO‑optimized structure and metadata',
  ],
},
{
  slug: 'candyspoon-woocommerce-store',
  title: 'CandySpoon – Sweet E‑Commerce Store',
  description:
    'Developed a WordPress/WooCommerce e‑commerce site for CandySpoon, a premium sweets & confectionery brand featuring a range of desserts, ice creams, and specialty treats.',
  longDescription:
    'CandySpoon is an online dessert store that offers a delightful array of sweets, including ice creams, spoon desserts, brownies, and confectionery products. I built the website using WordPress with WooCommerce to create a seamless shopping experience with product galleries, detailed item pages, shopping cart, and checkout flows. The project emphasizes responsive design, intuitive navigation, and a conversion‑focused user experience to help the brand grow online.',
  tech: ['WordPress', 'PHP', 'WooCommerce', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://candyspoon-staging.jinnbyte-staging.com/',
  githubUrl: '', // not publicly shared
  featured: false,
  image: '/projects/candyspoon.png',
  problem:
    'CandySpoon needed a digital storefront with full e‑commerce capabilities to sell desserts and sweets online with easy product discovery and checkout.',
  solution:
    'Implemented WordPress with WooCommerce, created product categories, item detail pages, customer cart/checkout flows, and responsive layouts. Focus was on clean visual design, engaging product presentation, and accessibility across devices.',
  result:
    'A functional online sweets store that enables customers to browse, select, and purchase products with an intuitive shopping experience.',
  impact: [
    'Professional e‑commerce presence for a dessert brand',
    'User‑friendly product browsing and checkout flow',
    'Responsive across mobile and desktop devices',
    'WooCommerce integration with shopping cart and payment options',
  ],
  features: [
    'WooCommerce product catalog and store pages',
    'Responsive UI/UX optimized for desserts and confectionery',
    'Product filtering and categorization',
    'Cart and checkout integration',
    'Clear call‑to‑action buttons for conversions',
    'Mobile‑optimized shopping experience',
  ],
},
{
  slug: 'resolteam-security-services',
  title: 'Resolteam – Security & Vigilance Services',
  description:
    'Developed a corporate WordPress website for Resolteam, a national security and vigilance services provider, to showcase its service offerings, mission, and operational strengths with a clear, professional online presence.',
  longDescription:
    'Resolteam is an Italy‑based security company with over 40 years of experience providing personal, residential, and corporate security solutions, including surveillance systems, anti‑robbery technology, and integrated safety services. I built their WordPress site to organize extensive service content into intuitive sections, highlight service capabilities, integrate lead capture elements, and support accessibility across devices, delivering a polished web presence that reinforces the company’s credibility and service breadth.',
  tech: ['WordPress', 'PHP', 'HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://resolteam.com/',
  githubUrl: '', // private/not publicly available
  featured: false,
  image: '/projects/resolteam.png',
  problem:
    'Resolteam required a digital platform that clearly and professionally communicates its range of security solutions (personal, corporate, and cybersecurity), mission, and history to potential clients across Italy in a trust‑building format. The site also needed to be responsive and accessible.',
  solution:
    'Designed and developed a WordPress site with structured content sections for services (Eyehome, Eyeover, Eyewhere, Eyewall, Antirapina), “About Us”, mission/vision, and contact information. Emphasized clear navigation, service descriptions, and call‑to‑action elements to support lead inquiries and engagement.',
  result:
    'A clean, responsive WordPress site that effectively showcases Resolteam’s security services, enhances brand authority online, and supports potential clients in understanding and contacting the company.',
  impact: [
    'Professional web presence for a long‑standing security firm',
    'Improved service visibility with structured content hierarchy',
    'Responsive design for accessibility across desktop and mobile',
    'Clear conversion pathways with service contact and inquiry elements',
  ],
  features: [
    'Service portfolio sections with detailed descriptions',
    'About, Mission, and Vision content blocks',
    'Responsive, modern layout across devices',
    'Contact and inquiry forms',
    'Clear navigation and structured content for user clarity',
    'Integration of service categories and CTAs',
  ],
},
{
  slug: 'footytalent-sports-platform',
  title: 'FootyTalent – Football Player Discovery Platform',
  description:
    'Developed a WordPress platform for FootyTalent, a digital hub dedicated to discovering, showcasing, and connecting football talent with scouts, clubs, and opportunities globally.',
  longDescription:
    'FootyTalent is an online platform aimed at creating visibility for football players — from youth prospects to professionals — by enabling profiles, talent showcases, and scouting engagement. I built the WordPress site to support player promotion, club partnerships, and community interaction, focusing on intuitive navigation, dynamic content presentation, and clear conversion paths (e.g., sign‑ups, contact, opportunities submission). The site combines responsive design with custom content elements to reflect the energy of the sport and drive engagement among athletes and recruiters alike.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://www.footytalent.com/',
  githubUrl: '', // private/not publicly available
  featured: false,
  image: '/projects/footytalent.png',
  problem:
    'The brand needed a professional digital presence that could clearly communicate its mission to connect football talent with opportunities and present dynamic content for player discovery, while supporting engagement from multiple user types (players, scouts, clubs).',
  solution:
    'Designed and developed a WordPress site with structured sections for “Talent Showcase”, “About Us”, “How It Works”, and contact/sign‑up elements. Enhanced navigation, visually engaging layouts, and responsive behaviour were prioritized to support user interaction and increase conversions.',
  result:
    'A sports‑focused WordPress platform that elevates FootyTalent’s mission by improving discoverability, engagement, and interaction paths for both players and talent seekers.',
  impact: [
    'Improved visibility & platform credibility for players and scouts',
    'Responsive design for seamless access across devices',
    'Clear sign‑up and engagement points for users',
    'Professional presentation of mission and services',
  ],
  features: [
    'WordPress content management with dynamic page layouts',
    'Responsive UI/UX tailored for sports and talent discovery',
    'Structured talent showcase sections',
    'Navigation optimized for both players and recruiters',
    'Call‑to‑action elements (Join, Contact, Submit Talent)',
    'SEO‑optimized pages and metadata',
  ],
},
{
  slug: 'lap-beaconhouse-education-portal',
  title: 'LAP – Beaconhouse Learning Assessment Platform',
  description:
    'Developed a WordPress portal for the Learning Assessment Program (LAP) of Beaconhouse, enabling students, parents, and educators to access assessment resources, results, and academic information in a structured, user‑friendly interface.',
  longDescription:
    'The LAP (Learning Assessment Program) for Beaconhouse is a digital platform that supports assessment visibility, academic tracking, and learning outcomes for students enrolled in Beaconhouse schools. I built the site using WordPress, focusing on structured content delivery, secure navigation, clear resource presentation, and responsive access across devices. The platform helps streamline communication of curricula, assessment tools, and performance insights for stakeholders in the Beaconhouse education community.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://lap.beaconhouse.net/',
  githubUrl: '', // private/not publicly available
  featured: false,
  image: '/projects/lap-beaconhouse.png',
  problem:
    'Beaconhouse needed a centralized academic portal where students, parents, and teachers could find learning assessment information, results, and academic tools, presented in a clear and secure format.',
  solution:
    'Implemented a WordPress‑based portal with structured sections for assessment details, results access paths, academic resources, and navigation tailored to different user needs. Ensured responsive design and accessibility for diverse screen sizes.',
  result:
    'Delivered a professional and accessible academic portal that enhances communication of learning assessments, supports user navigation for multiple stakeholders, and reinforces Beaconhouse’s digital learning ecosystem.',
  impact: [
    'Centralized education assessment portal for students & parents',
    'Responsive access on desktop and mobile devices',
    'Improved clarity and accessibility of learning resources',
    'Secure and intuitive navigation paths',
  ],
  features: [
    'WordPress CMS with structured academic content',
    'Navigation tailored for student, parent, and educator users',
    'Responsive UI/UX design',
    'Clear presentation of assessment resources and tools',
    'Contact and support pathways',
    'Secure login paths (if present for authenticated access)',
  ],
},
{
  slug: 'beaconhouse-icon-education-platform',
  title: 'Beaconhouse ICON – Education & Innovation Hub',
  description:
    'Designed and developed a WordPress website for Beaconhouse ICON, an innovative education platform focused on learning excellence, community engagement, and institutional services for students and parents.',
  longDescription:
    'Beaconhouse ICON is an educational initiative that aims to communicate Beaconhouse’s academic philosophy, programs, events, and community resources to students, parents, and educational stakeholders. I built the WordPress site to highlight mission‑driven content, structured academic offerings, user‑friendly navigation, and responsive layouts that support engagement across devices. The platform reinforces brand credibility and provides clear pathways for visitors to explore programs, resources, admissions, and contact information.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://beaconhouseicon.com/',
  githubUrl: '', // private/not publicly available
  featured: false,
  image: '/projects/beaconhouse-icon.png',
  problem:
    'Beaconhouse needed an engaging digital presence to represent the ICON educational platform clearly, showcasing its offerings, events, programs, and community aspects while supporting communication with students and parents.',
  solution:
    'Developed a WordPress website with structured sections for programs, news & events, admissions, resources, and contact paths. Focused on intuitive navigation, brand consistency, and a responsive experience tailored to the educational community.',
  result:
    'Delivered a polished WordPress site that enhances visibility of Beaconhouse ICON’s offerings, improves access to information for users, and strengthens online engagement with target audiences.',
  impact: [
    'Professional educational web presence for Beaconhouse ICON',
    'Responsive design for access across devices',
    'Improved content organization for programs & resources',
    'Clear navigation paths for users (students and parents)',
  ],
  features: [
    'WordPress CMS with structured academic & program content',
    'Responsive UI/UX design',
    'Program listings, resources & events sections',
    'Admissions and contact information',
    'Clear call‑to‑action elements',
    'SEO‑optimized pages and metadata',
  ],
},
{
  slug: 'hrk-wordpress-corporate-site',
  title: 'HRK – Corporate & Services Website',
  description:
    'Developed a WordPress corporate site for HRK, showcasing company services and solutions with a clean, professional digital presence optimized for information delivery and lead engagement.',
  longDescription:
    'HRK is a business services brand that delivers professional solutions across corporate, consulting, and operational functions. I built this project using WordPress with custom content sections to present HRK’s core service offerings, company values, case highlights, testimonials, and contact pathways. Focus was placed on clarity, intuitive navigation, responsive design, and conversion‑oriented elements to support user engagement and lead generation.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://hrk.jinnbyte-staging.com/',
  githubUrl: '', // project repo not publicly shared
  featured: false,
  image: '/projects/hrk.png',
  problem:
    'HRK required a professional web presence that clearly communicated its service offerings and brand value, while enabling visitors to easily access information and engage with the company.',
  solution:
    'Created a WordPress site with structured pages for service categories, about the company, client testimonials, and contact engagement. Responsive layouts and clear call‑to‑action elements were integrated throughout to guide user flow.',
  result:
    'Delivered a functional and polished WordPress site that enhances HRK’s digital credibility, improves service visibility, and supports user engagement across devices.',
  impact: [
    'Improved brand presentation with a professional corporate layout',
    'Responsive interface optimized for mobile and desktop',
    'Structured content for clear service understanding',
    'Call‑to‑action elements to support conversions',
  ],
  features: [
    'WordPress CMS with custom pages for services, testimonials, and company profile',
    'Responsive UI/UX design',
    'Intuitive main navigation',
    'Contact and inquiry forms',
    'Conversion‑oriented call‑to‑action sections',
    'SEO‑friendly structure & metadata',
  ],
},
{
  slug: 'toptec-service-platform',
  title: 'TOPTEC – Home Services & Technician Booking Platform',
  description:
    'Delivered a responsive Next.js platform with TypeScript and Tailwind CSS to connect users with local technicians for home services — simplifying booking, scheduling, and service management in one intuitive interface.',
  longDescription:
    'TOPTEC is a digital platform that enables customers to find trusted local technicians for services like plumbing, electrical work, carpentry, and more. I built this site with **Next.js**, **TypeScript**, and **Tailwind CSS**, implementing fast server‑rendered pages, responsive layouts, and interactive features that enhance user discovery, service selection, and technician engagement. The result is a performant and user‑centred SaaS‑style front end that helps users immediately find, book, and track service professionals.',
  tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'Vercel/SSR Optimization'],
  category: 'Next.js',
  liveUrl: 'https://toptec.us/',
  githubUrl: '', // if private or not shared
  featured: false,
  image: '/projects/toptec.png',
  problem:
    'Users struggled to find, compare, and book home services easily with clear visibility of available technicians and scheduled jobs.',
  solution:
    'Created a modern, responsive front‑end interface with Next.js + TypeScript + Tailwind CSS that presents a streamlined booking flow, technician discovery, service selection, and intuitive navigation across devices. Leveraged server‑side rendering (SSR) and optimized asset delivery for fast performance.',
  result:
    'A clean, professional service platform that enhances accessibility, reduces time to find technicians, and improves lead engagement for service providers and customers alike.',
  impact: [
    'Responsive UX with mobile‑optimized booking flows',
    'Fast page loads thanks to Next.js SSR and Tailwind CSS utility optimization',
    'Improved user engagement on service selection and booking',
    'Clear value presentation for both customers and technicians',
  ],
  features: [
    'Responsive Next.js UI using Tailwind CSS',
    'Interactive service selector and technician discovery sections',
    'Booking workflow with location input and service filters',
    'Dynamic content sections (services, app download CTA)',
    'Performance‑first rendering and SEO best practices',
    'Contact and support paths for customer conversion',
  ],
},
{
  slug: 'bookarezso-wordpress-platform',
  title: 'Bookarezso – Business & Services Platform',
  description:
    'Developed a clean, responsive WordPress website for Bookarezso, a professional services listing and engagement platform designed to showcase services and improve client outreach.',
  longDescription:
    'Bookarezso is a WordPress‑powered site built to present varied service offerings, company information, and engagement pathways to visitors. It features structured content sections including services, contact forms, and responsive layouts that enable users to easily explore offerings and initiate inquiries. The platform combines a professional frontend layout with intuitive navigation to support service visibility and lead capture for the brand.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://bookarezso.com/',
  githubUrl: '', // private/not publicly shared
  featured: false,
  image: '/projects/bookarezso.png',
  problem:
    'Bookarezso needed a digital presence to clearly communicate their professional services and improve user engagement with service information and inquiry forms.',
  solution:
    'Built a WordPress site with a structured homepage, services overview pages, contact/inquiry forms, and responsive design. Navigation was optimized to help users find details quickly and engage with the brand for next steps.',
  result:
    'Delivered a polished WordPress site that enhances Bookarezso’s digital visibility, improves service information access, and supports easy user engagement across devices.',
  impact: [
    'Improved visibility for service offerings',
    'Responsive UI/UX across mobile and desktop',
    'Clear presentation of services and contact engagement paths',
    'Structured content for user clarity and conversion',
  ],
  features: [
    'WordPress CMS with service detail pages',
    'Responsive and modern layout',
    'Navigation optimized for quick content access',
    'Inquiry/contact forms',
    'Call‑to‑action elements to support engagement',
    'SEO‑friendly structure and metadata',
  ],
},
{
  slug: 'teethandsmile-dental-clinic',
  title: 'Teeth & Smile – Dental Clinic Website',
  description:
    'Developed a professional WordPress site for Teeth & Smile, a dental clinic focused on delivering comprehensive dental care and cosmetic services, with clear service information, appointment pathways, and patient support resources.',
  longDescription:
    'Teeth & Smile is a dental care provider in Pakistan offering a range of dental services such as orthodontics, cosmetic dentistry, implants, and preventive care. I built this WordPress website to improve online presence, organize service details into intuitive sections, and provide patients with easy access to appointment booking and contact information. The site uses responsive design principles to ensure a seamless experience on devices of all sizes and helps the clinic strengthen its digital footprint.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://teethandsmile.pk/',
  githubUrl: '', // private or not publicly shared
  featured: false,
  image: '/projects/teethandsmile.png',
  problem:
    'The dental clinic needed a modern, informative website to clearly showcase services, educational information, and contact/appointment pathways to patients while enhancing professional credibility.',
  solution:
    'Built a WordPress site with structured service pages, patient information sections, appointment contact forms, responsive layouts, and clear navigation. Focused on highlighting key dental services and improving user access to contact options.',
  result:
    'A polished, responsive dental clinic website that improves patient engagement, presents service details clearly, and strengthens the clinic’s online presence.',
  impact: [
    'Enhanced online visibility for Teeth & Smile clinic',
    'Clear service descriptions and patient education sections',
    'Responsive UI/UX across devices',
    'Easy access to contact and appointment details',
  ],
  features: [
    'WordPress CMS with service and treatment pages',
    'Patient information & procedure sections',
    'Responsive, modern design',
    'Appointment inquiry/contact forms',
    'Navigation optimized for patient engagement',
    'SEO‑friendly pages and metadata',
  ],
},
{
  slug: 'haf-event-planner',
  title: 'HAF Event Planner – Event Planning & Management',
  description:
    'Developed a WordPress website for HAF Event Planner, a full‑service event planning and management company offering tailored solutions for weddings, corporate events, celebrations, and more.',
  longDescription:
    'HAF Event Planner provides end‑to‑end event planning services including venue selection, décor, catering, and specialized celebration packages. I built this WordPress site to clearly showcase event planning services, highlight packages and galleries of past events, and enable visitors to explore offerings, connect with the team, and book services. The platform uses intuitive navigation and responsive design to ensure a seamless experience for users on all devices.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://hafeventplanner.com/',
  githubUrl: '', // private/not publicly shared
  featured: false,
  image: '/projects/haf-event-planner.png',
  problem:
    'HAF Event Planner required a digital presence to present various event planning services, packages, and galleries in a clear, attractive format that helps convert visitors into leads for bookings.',
  solution:
    'Implemented a WordPress site with structured content for services, packages, galleries, events types (weddings, birthdays, corporates), about section, and contact pathways. Emphasized responsive layout, service highlights, and lead capture elements.',
  result:
    'A polished, responsive WordPress site that enhances brand credibility, organizes event service offerings, and improves user engagement to support enquiries and bookings.',
  impact: [
    'Clear presentation of event planning services and packages',
    'Responsive user experience across mobile and desktop',
    'Service galleries to visually showcase past work',
    'Improved contact and lead engagement paths',
  ],
  features: [
    'WordPress CMS with structured event services pages',
    'Event categories (weddings, corporate, celebrations, etc.)',
    'Packages and pricing sections',
    'Galleries showcasing past events',
    'Contact and enquiry forms',
    'Responsive UX/SEO‑friendly structure',
  ],
},
{
  slug: 'lizard-lounge-austria',
  title: 'Lizard Lounge – Reptile & Exotic Pet Shop',
  description:
    'Built a responsive WordPress e‑commerce and informational site for Lizard Lounge, a specialist pet store in Austria focused on reptiles, amphibians, invertebrates, aquarium fish, terrarium plants, and related accessories.',
  longDescription:
    'Lizard Lounge is an online presence for a specialized pet and terrarium shop in Austria that offers reptiles, amphibians, invertebrates, fish, plants, terrarium equipment, nutrition, and accessories. The website, built on WordPress, presents a shop catalog, product categories, educational content, and a structured browsing experience to help pet owners discover available species and gear. The project emphasized usability, product organization, responsive design, and seamless navigation to improve conversions and brand visibility in the pet enthusiast market.',
  tech: ['WordPress', 'WooCommerce (likely)', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://www.lizard-lounge.at/',
  githubUrl: '', // not publicly available
  featured: false,
  image: '/projects/lizard-lounge.png',
  problem:
    'A niche pet store needed a structured digital platform to showcase live animals (reptiles, amphibians, fish, invertebrates), terrarium plants, and accessories while providing clear product categories and shopping pathways.',
  solution:
    'Developed a WordPress site with organized product categories like reptiles, terrarium animals, amphibians, invertebrates, fish, terrarium accessories, and nutrition. Integrated intuitive navigation and a shop layout, with responsive design and easy access to product details and checkout.',
  result:
    'A polished WordPress e‑commerce and shop platform tailored to animal and pet care visitors, improving product discoverability and user engagement for the Lizard Lounge brand.',
  impact: [
    'Enhanced product visibility for reptiles, amphibians, fish, and terrarium items',
    'Structured shop experience with clear categories and product listings',
    'Responsive design for a seamless user experience on all devices',
    'Improved brand engagement in the specialist pet niche',
  ],
  features: [
    'WordPress CMS with organized shop categories (Reptiles, Amphibians, Aquatics, Terrarium Plants)',
    'Product catalog and browsing pages',
    'Responsive, mobile‑optimized design',
    'Terrarium and exotic animal accessories listings',
    'Clear navigation with educational and shopping sections',
    'SEO‑friendly pages and structured content',
  ],
},
{
  slug: 'schweissmaschinen-welding-equipment',
  title: 'Schweißmaschinen – Welding Machines & Tools',
  description:
    'Developed a WordPress e‑commerce and informational site for Schweißmaschinen, an Austrian supplier of welding machines, tools, accessories, and technical equipment for industry and trade.',
  longDescription:
    'Schweißmaschinen.at is the online presence for a specialized supplier of welding machines, industrial equipment, and related accessories. I built a WordPress site with product showcase pages, clear category organization, and responsive layouts optimized for industrial audiences. The platform enables users to browse welding tools, consumables, and accessories while ensuring usability across devices, streamlined navigation, and trust‑building presentation of technical product details.',
  tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'WordPress',
  liveUrl: 'https://www.schweissmaschinen.at/',
  githubUrl: '', // not publicly available
  featured: false,
  image: '/projects/schweissmaschinen.png',
  problem:
    'An industrial welding equipment supplier required a professional web presence that clearly organizes technical product categories and makes it easy for tradespeople and companies to find, evaluate, and engage with product offerings.',
  solution:
    'Developed a WordPress site with structured product categories (welding machines, consumables, torches, accessories), clean layout designs, and responsive pages tailored to technical content and customer needs. Emphasized clear navigation, category highlighting, and easy access to product information and contact details.',
  result:
    'A polished WordPress site optimized for product discoverability, user engagement, and accessibility across devices, elevating the brand’s professional presence online.',
  impact: [
    'Improved product visibility with category‑based navigation',
    'Responsive design for seamless browsing on any device',
    'Clear presentation of welding machines and technical gear',
    'Professional digital footprint for industry audiences',
  ],
  features: [
    'WordPress CMS with product category pages',
    'Responsive UI/UX design',
    'Technical product detail sections',
    'Navigation tailored to industrial categories',
    'Contact and inquiry elements',
    'SEO‑friendly layout with structured content',
  ],
},
{
  slug: 'bit-appliance-repair',
  title: 'Bit Appliance Repair – Home Appliance Repair Services',
  description:
    'Built a custom core PHP site for Bit Appliance Repair, a family‑owned appliance repair business in Long Island, NY, focused on same‑day service and professional technician support for household appliances.',
  longDescription:
    'Bit Appliance Repair provides expert repair services for major home appliances, including washers, dryers, refrigerators, ovens, dishwashers, and more across Nassau and Suffolk counties in Long Island, NY. I developed this project using **core PHP**, crafting a lightweight, responsive site that showcases service offerings, appointment booking, service locations, and key customer value propositions such as same‑day service, licensed technicians, and warranty assurances. The site’s structure supports clear navigation for homeowners seeking quick repair information and contact details.',
  tech: ['Core PHP', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  category: 'Core PHP',
  liveUrl: 'https://bitappliancerepair.com/',
  githubUrl: '', // private / not publicly hosted
  featured: false,
  image: '/projects/bit-appliance-repair.png',
  problem:
    'The business needed a custom, lightweight web presence to communicate its appliance repair services, same‑day availability, and local service areas without the overhead of a CMS, ensuring fast loading and simple maintenance.',
  solution:
    'Developed a core PHP site with bespoke templates and server‑side routing to present service categories (washer, dryer, refrigerator, etc.), contact/appointment forms, service location pages, and promotional offers. The site highlights key selling points such as licensed technicians, 30+ years of experience, and same‑day emergency service.',
  result:
    'Delivered a functional, responsive PHP site that improves user access to service details, enhances customer trust, and supports lead inquiries through clear contact and service request paths.',
  impact: [
    'Enhanced online visibility for local appliance repair services',
    'Responsive UI across devices for home users',
    'Clear service categorization for ease of navigation',
    'Improved customer engagement with inquiry and scheduling forms',
  ],
  features: [
    'Custom core PHP backend with dynamic content pages',
    'Service category pages (washer, dryer, fridge, etc.)',
    'Responsive layout optimized for desktop and mobile',
    'Contact and service request functionality',
    'Highlight of key business strengths (same‑day service, licensed techs)',
    'SEO‑friendly structure with meta content',
  ],
},
];
