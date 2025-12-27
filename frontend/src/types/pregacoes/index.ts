export interface Video {
    id: string;
    title: string;
    description: string;
    youtubeUrl: string;
    downloadUrl: string;
    thumbnailUrl: string;
    category: string;
    views: number;
    likes: number;
    duration: string;
    durationSeconds: number;
    commentsCount: number;
}

export interface Category {
    title: string;
    videos: Video[];
}

export interface Comment {
    id: string;
    user: string;
    avatarUrl: string;
    text: string;
    timestamp: string;
}
