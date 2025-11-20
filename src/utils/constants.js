export const COMPANY_INFO = {
  name: 'Universal MultiTrading Inc',
  parent: 'Fenix Group',
  founded: 2019,
  tagline: 'Innovating for a Better Tomorrow',
  vision: 'Universal MultiTrading Inc (a subsidiary of Fenix Group) aspires to be a leader in diverse industries, delivering excellence through innovation, ethical business practices, and customer satisfaction.',
  mission: [
    'To build and sustain industry-leading businesses that prioritize quality, customer trust, and long-term value.',
    'To contribute to the well-being of society by ensuring access to fundamental human needs such as food, healthcare, shelter, and education.',
    'To promote ethical business practices based on Islamic principles, ensuring fairness and transparency.',
    'To foster entrepreneurship and employment opportunities through our diverse ventures.',
    'To expand our reach across national and international markets while maintaining our commitment to quality and integrity.'
  ]
}

export const CORE_VALUES = [
  {
    title: 'Integrity',
    description: 'Conducting business with honesty, fairness, and transparency.',
    icon: '⚖️'
  },
  {
    title: 'Trust & Reliability',
    description: 'Building long-term relationships based on mutual respect and dependability.',
    icon: '🤝'
  },
  {
    title: 'Social Responsibility',
    description: 'Giving back to the community by supporting underprivileged individuals.',
    icon: '🌍'
  },
  {
    title: 'Excellence in Quality',
    description: 'Striving for the highest standards in products and services.',
    icon: '⭐'
  },
  {
    title: 'Sustainability & Innovation',
    description: 'Adopting modern, eco-friendly, and efficient business practices.',
    icon: '💡'
  }
]

export const VENTURES = [
  {
    id: 1,
    name: 'Universe & Developers',
    description: 'Specializing in residential and commercial construction, we focus on building high-quality apartments, villas, and plotted site developments, ensuring sustainability and modern infrastructure.',
    image: '/images/fenix-builders.jpeg',
    category: 'construction'
  },
  {
    id: 2,
    name: 'Universe Exports & Imports',
    description: 'Currently exporting premium quality rice to Saudi Arabia, we are expanding our reach to other international markets and exploring new product categories for global trade.',
    image: '/images/fenix-exports.jpeg',
    category: 'trade'
  },
  {
    id: 3,
    name: 'Universe Interior Solutions',
    description: 'A complete end-to-end interior design and execution service provider for residential and commercial spaces, working closely with architects to deliver modern and functional designs.',
    image: '/images/fenix-interior.jpeg',
    category: 'design'
  },
  {
    id: 4,
    name: 'Universe Multi Trading',
    description: 'Engaged in TMT Steel Trading, with a vision to diversify into various commodities and trading opportunities to cater to evolving market needs.',
    image: '/images/fenix-multitrading.jpeg',
    category: 'trade'
  },
  {
    id: 5,
    name: 'Universe Travel Solutions',
    description: 'A premium transportation service designed for large events, weddings, and VIP movements, offering tailored concierge services for seamless experiences.',
    image: '/images/fenix-travel.jpeg',
    category: 'services'
  },
  {
    id: 6,
    name: 'Universe Foundation',
    description: 'Committed to social welfare, providing free medicines to those in need, offering scholarships, and working toward fulfilling fundamental human needs—food, clothing, shelter, and healthcare.',
    image: '/images/fenix-foundation.jpeg',
    category: 'non-profit'
  },
  {
    id: 7,
    name: 'Le Acqua',
    description: 'A trusted packaged drinking water brand that ensures safe and clean drinking water for individuals and businesses.',
    image: '/images/le-aqua.jpeg',
    category: 'consumer-goods'
  },
  {
    id: 8,
    name: 'Med-X Pharma',
    description: 'A wholesale and retail pharmacy chain, making quality medicines and healthcare products accessible and affordable to the public.',
    image: '/images/med-x-pharma.jpeg',
    category: 'healthcare'
  },
  {
    id: 9,
    name: 'Autofix Car Care & Services',
    description: 'A one-stop destination for car repairs, detailing, and painting, delivering high-quality automobile maintenance service.',
    image: '/images/autofix-car-care.jpeg',
    category: 'automotive'
  }
]

export const CONTACT_INFO = {
  phones: ['+91 96631 07119', '9972437119'],
  email: 'multiuniversalinc@gmail.com',
  email: 'universalventuresglobal@gmail.com',
  address: {
    line1: 'World Trade Centre',
    line2: 'Brigade Gateway campus,',
    line3: 'Rajajinagar Extn, Bangalore 560055'
  },
  social: {
    website: 'https://fenixgroupindia.com',
    email: 'multiuniversalinc@gmail.com'
  }
}

export const FUTURE_PLANS = [
  {
    category: 'Education',
    description: 'Launching Institutions (schools and colleges) and a skill-based learning university'
  },
  {
    category: 'Hospitality', 
    description: 'Establishing chain of Hotels'
  },
  {
    category: 'Natural Resources',
    description: 'Entering the quarry and granite industry'
  },
  {
    category: 'Renewable Energy',
    description: 'Investing in solar and wind power generation'
  }
]

// Export individual getter functions
export const getCompanyInfo = () => COMPANY_INFO
export const getCoreValues = () => CORE_VALUES
export const getVentures = () => VENTURES
export const getContactInfo = () => CONTACT_INFO
export const getFuturePlans = () => FUTURE_PLANS