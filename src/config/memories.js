// MEMORY CONFIGURATION
// Add your own photos and videos here.
// 
// 1. URLs: You can use external links (e.g., from Unsplash, or direct video links).
// 2. Local Files: Place your files in the `public/assets` folder (create it if it doesn't exist).
//    Then reference them like: `${BASE_URL}assets/my-photo.jpg`

const BASE_URL = import.meta.env.BASE_URL;

export const memories = [
    {
        id: 1,
        type: 'image',
        url: `${BASE_URL}assets/image1.jpeg`,
        caption: 'The day we met.',
        date: '2023-05-15',
        position: [0, 0, 0] // Position is calculated automatically
    },
    {
        id: 2,
        type: 'image',
        url: `${BASE_URL}assets/image2.jpeg`,
        caption: 'Sunset at the beach.',
        date: '2023-07-20',
        position: [0, 0, 0]
    },
    {
        id: 3,
        type: 'video',
        url: `${BASE_URL}assets/video1.mp4`,
        caption: 'Our roadtrip!',
        date: '2023-09-10',
        position: [0, 0, 0]
    },
    {
        id: 4,
        type: 'image',
        url: `${BASE_URL}assets/image3.jpeg`,
        caption: 'Vintage memories.',
        date: '2023-11-05',
        position: [0, 0, 0]
    },
    {
        id: 5,
        type: 'image',
        url: `${BASE_URL}assets/image4.jpeg`,
        caption: 'New Year Celebration',
        date: '2024-01-01',
        position: [0, 0, 0]
    },
    {
        id: 6,
        type: 'image',
        url: `${BASE_URL}assets/image5.jpeg`,
        caption: 'Birthday bash!',
        date: '2024-03-15',
        position: [0, 0, 0]
    },
    {
        id: 7,
        type: 'image',
        url: `${BASE_URL}assets/image6.jpeg`,
        caption: 'Nature walk',
        date: '2024-04-20',
        position: [0, 0, 0]
    },
    {
        id: 8,
        type: 'image',
        url: `${BASE_URL}assets/image7.jpeg`,
        caption: 'Just you.',
        date: '2024-05-10',
        position: [0, 0, 0]
    }
];

export const orbitConfig = {
    radius: 8,
    speed: 0.1,
    tiltVertical: 0.2,
    tiltHorizontal: 0.1,
};
