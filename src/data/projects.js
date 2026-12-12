import islanderProject from '../assets/halaman1.png'
import sarahKeykProject from '../assets/sarah1.png'
import herbandangel from '../assets/herbfinal.png'
import botechkaProject from '../assets/botechkafinal.png'
import OinkTrack from '../assets/OinkTrack1.png'

export const selectedProjects = [
    {
        id: 'Herb And Angel MotorShop',
        title: 'Herb And Angel MotorShop',
        category: 'Management system',
        image: herbandangel,
        alt: 'Herb and Angel Motorshop web-based management system',
        purpose: 'A web-based management system for inventory, sales transactions, and customer credit records.',
        modalDescription: 'A web-based management system for Herb and Angel Motorshop that centralizes inventory, sales transactions, and customer credit records. It replaces handwritten processes with a faster and more accurate browser-based system for the cashier and owner.',
        visitUrl: 'https://localhost:5173/',
        sourceUrl: 'https://github.com/Jervinndev/beginhub',
        techStack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Xampp'],
        steps: [
            'Identify the manual sales, inventory, and customer credit processes used by the motorshop.',
            'Design a centralized platform for sales transactions, stock records, and customer balances.',
            'Develop browser-based modules for automated sales processing and inventory management.',
            'Test cashier and owner workflows to provide accurate, real-time business information.',
        ],
    },
    {
        id: 'sarah-keyk',
        title: 'Sarah Keyk',
        category: 'Digital marketing',
        image: sarahKeykProject,
        alt: 'Sarah Keyk digital marketing website',
        purpose: 'A digital marketing showcase designed to improve brand visibility and engagement.',
        modalDescription: 'My first static e-commerce project, to sir Daluyon. It is a digital marketing showcase for Sarah Keyk, a brand that sells handmade accessories. In this website highlights the brand’s products and story while providing an engaging online experience for visitors.',
        visitUrl: 'https://sarahkeyks.netlify.app/',
        sourceUrl: 'https://github.com/Jervinndev/SarahKeyk',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Identify the brand message and the content to highlight.',
            'Arrange the page sections and marketing content in a clear order.',
            'Build a visual layout that makes the brand and its offerings easy to explore.',
            'Check responsive behavior and publish the finished showcase.',
        ],
    },
    {
        id: 'islander',
        title: 'Halamanerong Islander',
        category: 'Brand experience',
        image: islanderProject,
        alt: 'Halamanerong Islander project homepage',
        purpose: 'A digital platform that presents artisanal plant collections and helps grow the brand online.',
        visitUrl: 'https://www.figma.com/proto/SykI9tZML9DyfVwV8d8D4V/Halamanerong-Islander?node-id=3-61&t=vCeAfQDSeC8Qt573-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A61',
        sourceUrl: 'https://github.com/Jervinndev/SarahKeyk',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Organize the plant collection and decide how visitors will browse it.',
            'Create reusable content objects for the plant details and categories.',
            'Design the collection pages around the brand and its products.',
            'Test the browsing experience on different screen sizes and publish.',
        ],
    },
]

export const otherProjects = [
    {
        id: 'botechka',
        title: 'BoteChka',
        category: 'Management system',
        image: botechkaProject,
        alt: 'BoteChka product showcase website',
        purpose: 'A medicine management system with inventory analytics for Botika ng Bayan.',
        modalDescription: 'BoteChka is a centralized medicine management system for the Botika ng Bayan in Barangay Calumpang, Binangonan, Rizal. It manages medicine records, requests, stock movements, beneficiaries, and dispensing transactions while providing inventory analytics for expiration tracking, restocking, and dispensing trends.',
        visitUrl: 'https://botechka.vercel.app',
        sourceUrl: 'https://github.com/Jervinndev/botechka',
        techStack: ['Vue.js', 'Vite', 'JavaScript', 'Tailwind CSS', 'Supabase'],
        steps: [
            'Identify the facility’s manual inventory, medicine request, and dispensing processes.',
            'Centralize medicine, beneficiary, stock movement, and dispensing records.',
            'Develop inventory analytics for stock status, expiration dates, and dispensing trends.',
            'Test the system to improve accuracy, restocking decisions, and medicine availability.',
        ],
    },
    {
        id: 'OinkTrack',
        title: 'OinkTrack',
        category: 'Mobile system',
        image: OinkTrack,
        alt: 'OinkTrack product showcase website',
        purpose: 'A mobile application for tracking your personal expenses and checking your spending habits over time.',
        modalDescription: 'OinkTrack is a mobile application designed for tracking personal expenses. It allows users to log their daily expenditures, categorize them, and visualize spending patterns over time. The app aims to help users manage their finances more effectively by providing insights into their spending habits.',
        visitUrl: 'https://oink-track.vercel.app/',
        sourceUrl: 'https://github.com/Jervinndev/oinktrack',
        techStack: ['React native', 'TypeScript', 'Expo Go', 'Tailwind CSS', 'Sqlite'],
        steps: [
            'Identify the manual expense tracking methods used by individuals.',
            'Centralize expense records and categorize them.',
            'Develop analytics for visualizing spending patterns and identifying trends.',
            'Test the system to improve accuracy and user experience.',
        ],
    },
]
