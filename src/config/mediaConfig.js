// Centralized Media Configuration
// This file acts as a database for all your media assets.
// Each item is tagged with "partition" keys to assign it to specific Universes.

const BASE_URL = import.meta.env.BASE_URL;

export const mediaAssets = [
    // --- GENESIS: "How are you even real?" (candid*) ---
    { id: 'candid1', type: 'image', url: `${BASE_URL}assets/candid1.jpeg`, caption: '', tags: ['genesis'] },
    { id: 'candid2', type: 'image', url: `${BASE_URL}assets/candid2.png`, caption: '', tags: ['genesis'] },
    { id: 'candid3', type: 'video', url: `${BASE_URL}assets/candid3.webm`, caption: '', tags: ['genesis'] },
    { id: 'candid4', type: 'image', url: `${BASE_URL}assets/candid4.png`, caption: '', tags: ['genesis'] },
    { id: 'candid5', type: 'image', url: `${BASE_URL}assets/candid5.png`, caption: '', tags: ['genesis'] },
    { id: 'candid6', type: 'video', url: `${BASE_URL}assets/candid6.mp4`, caption: '', tags: ['genesis'] },
    { id: 'candid7', type: 'video', url: `${BASE_URL}assets/candid7.mp4`, caption: '', tags: ['genesis'] },
    { id: 'candid8', type: 'video', url: `${BASE_URL}assets/candid8.webm`, caption: '', tags: ['genesis'] },
    { id: 'candid9', type: 'image', url: `${BASE_URL}assets/candid9.jpeg`, caption: '', tags: ['genesis'] },
    { id: 'candid10', type: 'video', url: `${BASE_URL}assets/candid10.mp4`, caption: '', tags: ['genesis'] },
    { id: 'candid11', type: 'video', url: `${BASE_URL}assets/candid11.mp4`, caption: '', tags: ['genesis'] },
    { id: 'candid12', type: 'video', url: `${BASE_URL}assets/candid12.webm`, caption: '', tags: ['genesis'] },
    { id: 'candid13', type: 'image', url: `${BASE_URL}assets/candid13.jpeg`, caption: '', tags: ['genesis'] },
    { id: 'candid14', type: 'image', url: `${BASE_URL}assets/candid14.jpeg`, caption: '', tags: ['genesis'] },
    { id: 'candid15', type: 'image', url: `${BASE_URL}assets/candid15.jpeg`, caption: '', tags: ['genesis'] },
    { id: 'candid16', type: 'image', url: `${BASE_URL}assets/candid16.jpeg`, caption: '', tags: ['genesis'] },
    { id: 'candid17', type: 'image', url: `${BASE_URL}assets/candid17.jpeg`, caption: '', tags: ['genesis'] },
    { id: 'candid18', type: 'video', url: `${BASE_URL}assets/candid18.mp4`, caption: '', tags: ['genesis'] },

    // --- COSMOS: "Partners in crime" (us*) ---
    { id: 'us1', type: 'image', url: `${BASE_URL}assets/us1.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us2', type: 'image', url: `${BASE_URL}assets/us2.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us3', type: 'image', url: `${BASE_URL}assets/us3.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us4', type: 'video', url: `${BASE_URL}assets/us4.mp4`, caption: '', tags: ['cosmos'] },
    { id: 'us5', type: 'image', url: `${BASE_URL}assets/us5.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us6', type: 'image', url: `${BASE_URL}assets/us6.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us7', type: 'image', url: `${BASE_URL}assets/us7.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us8', type: 'image', url: `${BASE_URL}assets/us8.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us9', type: 'image', url: `${BASE_URL}assets/us9.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us10', type: 'image', url: `${BASE_URL}assets/us10.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us11', type: 'image', url: `${BASE_URL}assets/us11.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us12', type: 'image', url: `${BASE_URL}assets/us12.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us13', type: 'image', url: `${BASE_URL}assets/us13.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us14', type: 'image', url: `${BASE_URL}assets/us14.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us15', type: 'image', url: `${BASE_URL}assets/us15.jpeg`, caption: '', tags: ['cosmos'] },
    { id: 'us16', type: 'image', url: `${BASE_URL}assets/us16.jpeg`, caption: '', tags: ['cosmos'] },

    // --- ETERNITY: "POV: I fell for the silliest girl" (aest*) ---
    { id: 'aest1', type: 'video', url: `${BASE_URL}assets/aest1.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest2', type: 'image', url: `${BASE_URL}assets/aest2.jpeg`, caption: '', tags: ['eternity'] },
    { id: 'aest3', type: 'video', url: `${BASE_URL}assets/aest3.webm`, caption: '', tags: ['eternity'] },
    { id: 'aest4', type: 'video', url: `${BASE_URL}assets/aest4.webm`, caption: '', tags: ['eternity'] },
    { id: 'aest5', type: 'video', url: `${BASE_URL}assets/aest5.webm`, caption: '', tags: ['eternity'] },
    { id: 'aest6', type: 'video', url: `${BASE_URL}assets/aest6.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest7', type: 'video', url: `${BASE_URL}assets/aest7.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest8', type: 'video', url: `${BASE_URL}assets/aest8.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest9', type: 'video', url: `${BASE_URL}assets/aest9.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest10', type: 'video', url: `${BASE_URL}assets/aest10.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest11', type: 'video', url: `${BASE_URL}assets/aest11.webm`, caption: '', tags: ['eternity'] },
    { id: 'aest12', type: 'video', url: `${BASE_URL}assets/aest12.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest13', type: 'video', url: `${BASE_URL}assets/aest13.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest14', type: 'image', url: `${BASE_URL}assets/aest14.jpeg`, caption: '', tags: ['eternity'] },
    { id: 'aest15', type: 'image', url: `${BASE_URL}assets/aest15.jpeg`, caption: '', tags: ['eternity'] },
    { id: 'aest16', type: 'video', url: `${BASE_URL}assets/aest16.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest17', type: 'video', url: `${BASE_URL}assets/aest17.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest18', type: 'video', url: `${BASE_URL}assets/aest18.mp4`, caption: '', tags: ['eternity'] },
    { id: 'aest19', type: 'video', url: `${BASE_URL}assets/aest19.mp4`, caption: '', tags: ['eternity'] },

    // --- DREAMSCAPE: "Time paused for a second" (trad*) ---
    { id: 'trad1', type: 'image', url: `${BASE_URL}assets/trad1.jpeg`, caption: '', tags: ['dreamscape'] },
    { id: 'trad2', type: 'image', url: `${BASE_URL}assets/trad2.png`, caption: '', tags: ['dreamscape'] },
    { id: 'trad3', type: 'video', url: `${BASE_URL}assets/trad3.webm`, caption: '', tags: ['dreamscape'] },
    { id: 'trad4', type: 'video', url: `${BASE_URL}assets/trad4.mp4`, caption: '', tags: ['dreamscape'] },
    { id: 'trad5', type: 'video', url: `${BASE_URL}assets/trad5.mp4`, caption: '', tags: ['dreamscape'] },
    { id: 'trad6', type: 'video', url: `${BASE_URL}assets/trad6.mp4`, caption: '', tags: ['dreamscape'] },
    { id: 'trad7', type: 'video', url: `${BASE_URL}assets/trad7.mp4`, caption: '', tags: ['dreamscape'] },
    { id: 'trad8', type: 'video', url: `${BASE_URL}assets/trad8.webm`, caption: '', tags: ['dreamscape'] },
    { id: 'trad9', type: 'image', url: `${BASE_URL}assets/trad9.jpeg`, caption: '', tags: ['dreamscape'] },
    { id: 'trad10', type: 'image', url: `${BASE_URL}assets/trad10.jpeg`, caption: '', tags: ['dreamscape'] },
    { id: 'trad11', type: 'image', url: `${BASE_URL}assets/trad11.jpeg`, caption: '', tags: ['dreamscape'] },
];

export const getMediaForUniverse = (universeTag) => {
    return mediaAssets.filter(asset => asset.tags.includes(universeTag));
};
