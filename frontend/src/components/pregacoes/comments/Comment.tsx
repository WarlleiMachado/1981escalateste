import { Comment as CommentType } from '@/types/pregacoes';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Comment = ({ comment }: { comment: CommentType }) => {
    const timeAgo = formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true, locale: ptBR });
    return (
        <div className="flex space-x-3 sm:space-x-4">
            <img src={comment.avatarUrl} alt={comment.user} className="w-10 h-10 rounded-full bg-muted" />
            <div className="flex-1">
                <div className="flex items-baseline space-x-2">
                    <p className="font-semibold text-sm text-foreground">{comment.user}</p>
                    <span className="text-xs font-normal text-muted-foreground">{timeAgo}</span>
                </div>
                <p className="mt-1 text-sm text-foreground">{comment.text}</p>
            </div>
        </div>
    );
};
export default Comment;
