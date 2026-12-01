import { CommandBtn } from "@/components/buttons/Buttons";
import { useOptionalCommentVariantContext } from "@/features/comments/context/useCommentVariantContext";
import type { CommentRow } from "@/features/comments/types";
import { MessageCirclePlus } from "lucide-react";
import type { FC } from "react";

type MakeReplyBtnProps = {
  comment: CommentRow;
};

export const MakeReplyBtn: FC<MakeReplyBtnProps> = ({ comment }) => {
  const variantContext = useOptionalCommentVariantContext();

  const handleOpenReplyBar = () => {
    variantContext?.toggleToReply(comment.commentId);
  };

  return (
    <CommandBtn
      onClick={handleOpenReplyBar}
      Icon={MessageCirclePlus}
      disabled={!variantContext || !comment}
      title={"Open comment reply bar."}
      aria-label={"Open comment reply bar."}
      iconOnly
    >
      {""}
    </CommandBtn>
  );
};
