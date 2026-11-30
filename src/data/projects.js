import islanderProject from '../assets/Frame 1.png'
import sarahKeykProject from '../assets/Frame 96.png'
import herbandangel from '../assets/herbandangel1.png'
import botechkaProject from '../assets/Frame 97.png'

export const selectedProjects = [
    {
        id: 'Herb And Angel',
        title: 'Herb And Angel',
        category: 'Learning platform',
        image: herbandangel,
        alt: 'BeginHub learning platform homepage',
        purpose: 'An online certification platform for beginners to build knowledge and showcase their skills.',
        visitUrl: 'https://beginhub.vercel.app',
        sourceUrl: 'https://github.com/Jervinndev/beginhub',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Plan the certification flow and the information learners need to see.',
            'Create an array of objects for the courses, lessons, and certification details.',
            'Build the platform screens and connect each section to its content.',
            'Check the layout on mobile and desktop, then publish the finished site.',
        ],
    },
    {
        id: 'sarah-keyk',
        title: 'Sarah Keyk',
        category: 'Digital marketing',
        image: sarahKeykProject,
        alt: 'Sarah Keyk digital marketing website',
        purpose: 'A digital marketing showcase designed to improve brand visibility and engagement.',
        visitUrl: 'https://frabjous-bubblegum-845540.netlify.app/',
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
        category: 'Product showcase',
        image: botechkaProject,
        alt: 'BoteChka product showcase website',
        purpose: 'A web project for presenting the BoteChka brand and its online experience.',
        visitUrl: 'https://botechka.vercel.app',
        sourceUrl: 'https://github.com/Jervinndev/botechka',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Define the project content and the key experience for visitors.',
            'Create reusable objects for the content that appears across the page.',
            'Build and style the page to present the brand clearly.',
            'Test the final layout on different screen sizes and deploy it.',
        ],
    },
]
