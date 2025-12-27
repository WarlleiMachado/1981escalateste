import { faker } from '@faker-js/faker';
import type { Video, Category, Comment } from '@/types/pregacoes';
import { toast } from 'sonner';

const YOUTUBE_VIDEO_IDS = [
    'LXb3EKWsInQ', '2L2p9fldkZ0', 'rokGy0huYEA', '3JZ_D3ELwOQ', '39yYg2p4N5c', '6JnGBs88sL0', 'mWRsgZuwf_8'
];

export let mockCategories = ['Bíblico', 'Natureza', 'Pessoas', 'Efeito', 'Abstrato', 'Sentimento', 'Cenário'];

const createRandomVideo = (category: string): Video => {
    const videoId = faker.helpers.arrayElement(YOUTUBE_VIDEO_IDS);
    const durationMinutes = faker.number.int({ min: 2, max: 15 });
    const durationSecondsPart = faker.number.int({ min: 10, max: 59 });
    return {
        id: faker.string.uuid(),
        title: faker.lorem.words({ min: 3, max: 6 }),
        description: faker.lorem.paragraphs({ min: 2, max: 4 }),
        youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
        downloadUrl: 'https://example.com/download', // Placeholder
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        category,
        views: faker.number.int({ min: 1000, max: 1000000 }),
        likes: faker.number.int({ min: 100, max: 50000 }),
        duration: `${durationMinutes}:${durationSecondsPart}`,
        durationSeconds: durationMinutes * 60 + durationSecondsPart,
        commentsCount: faker.number.int({ min: 5, max: 150 }),
    };
};

let mockData: Category[] | null = null;
let isDataDirty = true; // Flag to rebuild data if categories change

const initializeMockData = () => {
    if (!mockData || isDataDirty) {
        faker.seed(123);
        mockData = mockCategories.map(categoryTitle => ({
            title: categoryTitle,
            videos: Array.from({ length: 10 }, () => createRandomVideo(categoryTitle)),
        }));
        isDataDirty = false;
    }
};

export const getMockData = (): Category[] => {
    initializeMockData();
    return mockData!;
};

export const getFeaturedVideo = (): Video => {
    const allVideos = getMockData().flatMap(c => c.videos);
    return faker.helpers.arrayElement(allVideos);
}

export const getVideoById = (id: string): Video | undefined => {
    const allVideos = getMockData().flatMap(c => c.videos);
    return allVideos.find(video => video.id === id);
}

export const getCommentsByVideoId = (videoId: string): Comment[] => {
    faker.seed(videoId.charCodeAt(0)); // Seed faker for consistent comments per video
    return Array.from({ length: faker.number.int({ min: 3, max: 10 }) }, () => ({
        id: faker.string.uuid(),
        user: faker.person.fullName(),
        avatarUrl: faker.image.avatar(),
        text: faker.lorem.sentence(),
        timestamp: faker.date.recent({ days: 30 }).toISOString(),
    }));
}

export const addMockCategory = (name: string): boolean => {
    if (mockCategories.includes(name)) {
        toast.error(`A categoria "${name}" já existe.`);
        return false;
    }
    mockCategories.push(name);
    isDataDirty = true;
    toast.success(`Categoria "${name}" adicionada.`);
    return true;
};

export const editMockCategory = (oldName: string, newName: string): boolean => {
    if (mockCategories.includes(newName)) {
        toast.error(`A categoria "${newName}" já existe.`);
        return false;
    }
    const index = mockCategories.indexOf(oldName);
    if (index > -1) {
        mockCategories[index] = newName;
        isDataDirty = true;
        toast.success(`Categoria "${oldName}" atualizada para "${newName}".`);
        return true;
    }
    return false;
};

export const deleteMockCategory = (name: string): boolean => {
    const index = mockCategories.indexOf(name);
    if (index > -1) {
        mockCategories.splice(index, 1);
        isDataDirty = true;
        toast.success(`Categoria "${name}" removida.`);
        return true;
    }
    return false;
};

export const addMockVideo = (video: Omit<Video, 'id' | 'views' | 'likes' | 'duration' | 'durationSeconds' | 'commentsCount'>) => {
    initializeMockData();
    const newVideo: Video = {
        ...video,
        id: faker.string.uuid(),
        views: 0,
        likes: 0,
        duration: '0:00',
        durationSeconds: 0,
        commentsCount: 0,
    };

    const categoryIndex = mockData!.findIndex(c => c.title === newVideo.category);
    if (categoryIndex > -1) {
        mockData![categoryIndex].videos.unshift(newVideo);
    } else {
        // If category doesn't exist, create it
        if (!mockCategories.includes(newVideo.category)) {
            mockCategories.push(newVideo.category);
        }
        isDataDirty = true;
        initializeMockData(); // re-init to add the new category structure
        const newCategoryIndex = mockData!.findIndex(c => c.title === newVideo.category);
        mockData![newCategoryIndex].videos.unshift(newVideo);
    }
    return newVideo;
};

export const getAnalyticsMockData = () => {
    const allVideos = getMockData().flatMap(c => c.videos);

    // Weekly Trend Data
    const weeklyViews = Array.from({ length: 7 }, (_, i) => {
        const day = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][i];
        const views = faker.number.int({ min: 5000, max: 25000 });
        return { day, views };
    });
    const lastWeekTotal = weeklyViews.slice(0, 6).reduce((sum, day) => sum + day.views, 0);
    const thisWeekTotal = weeklyViews.reduce((sum, day) => sum + day.views, 0);
    const weeklyChange = ((thisWeekTotal - lastWeekTotal) / lastWeekTotal) * 100;

    // Total Watch Time
    const totalWatchTimeSeconds = allVideos.reduce((sum, video) => sum + (video.views * (video.durationSeconds / 3)), 0); // Assume avg watch time is 1/3 of duration

    // Category Data
    const categoryData = getMockData().map(category => ({
        name: category.title,
        views: category.videos.reduce((sum, video) => sum + video.views, 0),
    })).sort((a, b) => b.views - a.views);

    const favoriteCategory = categoryData.length > 0 ? categoryData[0].name : 'Nenhuma';

    // Engagement Rate (a mock calculation)
    const totalViews = allVideos.reduce((sum, v) => sum + v.views, 0);
    const totalLikes = allVideos.reduce((sum, v) => sum + v.likes, 0);
    const totalComments = allVideos.reduce((sum, v) => sum + v.commentsCount, 0);
    const engagementRate = totalViews > 0 ? ((totalLikes + totalComments) / totalViews) * 100 : 0;

    return {
        totalWatchTime: totalWatchTimeSeconds / 60, // in minutes
        watchTimeChange: faker.number.float({ min: -15, max: 25 }),
        favoriteCategory,
        currentStreak: faker.number.int({ min: 0, max: 15 }),
        engagementRate,
        engagementRateChange: faker.number.float({ min: -5, max: 5 }),
        totalLikes,
        totalComments,
        weeklyTrend: weeklyViews,
        weeklyChange,
        categoryDistribution: categoryData,
    };
}
