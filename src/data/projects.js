import islanderProject from '../assets/Screenshot 2026-05-01 201959.png'
import sarahKeykProject from '../assets/Screenshot 2026-05-18 191618.png'
import beginHubProject from '../assets/Screenshot 2026-06-10 220301.png'
import botechkaProject from '../assets/screencapture-botechka-vercel-app-2026-11-26-13_48_33.png'

export const selectedProjects = [
    {
        id: 'beginhub',
        title: 'BeginHub',
        category: 'Learning platform',
        image: beginHubProject,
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
        visitUrl: 'https://botikangwapo.github.io/SarahKeyk',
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
