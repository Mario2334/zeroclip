export const mockClipboardItems = [
    {
        id: '1',
        type: 'text',
        content: 'https://www.google.com - Search Engine',
        preview: 'https://www.google.com - Search Engine',
        timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(), // 2 mins ago
        source: 'mobile',
        metadata: {
            isUrl: true,
        }
    },
    {
        id: '2',
        type: 'code',
        content: '{\n  "name": "ZeroClip",\n  "version": "1.0.0"\n}',
        preview: '{\n  "name": "ZeroClip",\n  "version": "1.0.0"\n}',
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
        source: 'desktop',
        metadata: {
            language: 'json'
        }
    },
    {
        id: '3',
        type: 'image',
        content: 'screenshot_2023.png', // Placeholder for actual image data
        preview: null, // Would be a blob URL in real app
        timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
        source: 'desktop',
        metadata: {
            width: 1920,
            height: 1080,
            size: '2.4 MB'
        }
    },
    {
        id: '4',
        type: 'file',
        content: 'Contract_Final_v2.pdf',
        preview: 'Contract_Final_v2.pdf',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        source: 'laptop',
        metadata: {
            fileType: 'pdf',
            size: '1.2 MB'
        }
    },
    {
        id: '5',
        type: 'text',
        content: 'Bonjour, comment allez-vous?',
        preview: 'Bonjour, comment allez-vous?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
        source: 'mobile',
        metadata: {
            language: 'fr'
        }
    },
    {
        id: '6',
        type: 'color',
        content: '#0A84FF',
        preview: '#0A84FF',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(), // 1 day 1 hr ago
        source: 'desktop',
        metadata: {
            hex: '#0A84FF'
        }
    }
];

export const mockSettings = {
    launchAtLogin: true,
    globalShortcut: 'Cmd+Shift+V',
    syncEnabled: true,
    lastSynced: new Date().toISOString()
};
