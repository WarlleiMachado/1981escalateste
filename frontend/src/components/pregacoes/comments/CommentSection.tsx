import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/pregacoes/AuthContext';
import { getCommentsByVideoId } from '@/lib/pregacoes/mockData';
import { Comment as CommentType } from '@/types/pregacoes';
import Comment from './Comment';
import CommentInput from './CommentInput';

const CommentSection = ({ videoId }: { videoId: string }) => {
    const [comments, setComments] = useState<CommentType[]>([]);
    const { user } = useAuth(); // Needed to create optimistic comment

    useEffect(() => {
        setComments(getCommentsByVideoId(videoId));
    }, [videoId]);

    const handleAddComment = (text: string) => {
        const newComment: CommentType = {
            id: crypto.randomUUID(),
            user: user?.email.split('@')[0] || 'Visitante',
            avatarUrl: user?.avatarUrl || '',
            text: text,
            timestamp: new Date().toISOString(),
        };
        setComments(prev => [newComment, ...prev]);
    };

    return (
        <div className="mt-8 lg:mt-12">
            <h2 className="text-xl font-bold text-foreground mb-6">
                Comentários ({comments.length})
            </h2>
            <CommentInput onSubmit={handleAddComment} />
            <div className="mt-8 space-y-6">
                {comments.map(comment => (
                    <Comment key={comment.id} comment={comment} />
                ))}
            </div>
        </div>
    );
};
export default CommentSection;
