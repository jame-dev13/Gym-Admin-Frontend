import { Avatar } from "@/components/avatar/Avatar";
import { CommandBtn } from "@/components/buttons/Buttons";
import { ListSkeleton } from "@/components/skeleton";
import { ReplyActionRow } from "@/features/comments/components/ReplyActionRow";
import { useGetCommentReplySlice } from "@/features/comments/hooks/api/useFetchCurrentComments";
import { formatCommentDate } from "@/features/comments/services/comment-presentation";
import type { ReplyResponse } from "@/features/comments/types";
import { MessageSquare, RefreshCw } from "lucide-react";
import { useCallback, useRef } from "react";

const REPLY_SLICE_SIZE = 4;

const DEFAULT_ERROR_MESSAGE = "The replies could not be loaded.";

export type CommentReplyListProps = {
  commentId: string;
};

type CommentReplyItemProps = {
  reply: ReplyResponse;
  commentId: string;
};

type ReplyErrorProps = {
  message?: string;
  onRetry: () => void;
};

const CommentReplyItem = ({ reply, commentId }: CommentReplyItemProps) => (
  <article
    aria-label={`Reply from ${reply.replyFrom}`}
    className="flex min-w-0 gap-3 rounded-lg border border-border/70 bg-surface p-3"
  >
    <Avatar name={reply.replyFrom} size="sm" />

    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <p
          className="truncate text-sm font-semibold capitalize text-text-primary"
          title={reply.replyFrom}
        >
          {reply.replyFrom}
        </p>

        <time dateTime={reply.createdAt} className="text-xs text-text-tertiary">
          {formatCommentDate(reply.createdAt)}
        </time>
      </div>

      <p className="whitespace-pre-line wrap-break-word text-sm leading-relaxed text-text-primary">
        {reply.replyText || "—"}
      </p>
    </div>

    {reply.isOwner && (
      <div className="inline-flex items-center p-2">
        <ReplyActionRow commentId={commentId} reply={reply} />
      </div>
    )}
  </article>
);

const ReplyError = ({ message, onRetry }: ReplyErrorProps) => (
  <div
    role="alert"
    className="flex flex-col items-start gap-3 rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger"
  >
    <p>{message ?? DEFAULT_ERROR_MESSAGE}</p>

    <CommandBtn
      Icon={RefreshCw}
      onClick={onRetry}
      aria-label="Retry loading replies"
    >
      Retry
    </CommandBtn>
  </div>
);

export const CommentReplyList = ({ commentId }: CommentReplyListProps) => {
  const {
    data,
    error,
    isPending,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetCommentReplySlice(commentId, {
    size: REPLY_SLICE_SIZE,
  });

  const isFetchingNextPageRef = useRef(false);

  const handleLoadMore = useCallback(() => {
    if (isFetchingNextPageRef.current) return;

    isFetchingNextPageRef.current = true;

    void fetchNextPage().finally(() => {
      isFetchingNextPageRef.current = false;
    });
  }, [fetchNextPage]);

  if (isPending) {
    return (
      <ListSkeleton
        items={2}
        linesPerItem={2}
        aria-label="Loading comment replies"
      />
    );
  }

  const replies = data?.pages.flatMap((page) => page.content) ?? [];
  const uniqueReplies = [
    ...new Map(replies.map((reply) => [reply.replyId, reply])).values(),
  ];

  if (error && uniqueReplies.length === 0) {
    return <ReplyError message={error.message} onRetry={() => void refetch()} />;
  }

  if (uniqueReplies.length === 0) {
    return <p className="text-sm text-text-tertiary">No replies yet.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      <ul aria-label="Replies" className="flex flex-col gap-3">
        {uniqueReplies.map((reply) => (
          <li key={reply.replyId}>
            <CommentReplyItem reply={reply} commentId={commentId} />
          </li>
        ))}
      </ul>

      {isFetchingNextPage && (
        <ListSkeleton
          items={2}
          linesPerItem={2}
          aria-label="Loading more comment replies"
        />
      )}

      {error && !isFetchingNextPage && (
        <ReplyError
          message={error.message}
          onRetry={
            isFetchNextPageError ? handleLoadMore : () => void refetch()
          }
        />
      )}

      {hasNextPage && !isFetchingNextPage && !error && (
        <div className="flex justify-center">
          <CommandBtn
            Icon={MessageSquare}
            onClick={handleLoadMore}
            disabled={isFetchingNextPage}
            aria-label="See more replies"
            title="See more replies"
          >
            See more replies
          </CommandBtn>
        </div>
      )}
    </div>
  );
};
