import { TextArea } from "@/components/text-area/TextArea";
import type { FC } from "react";

type CommentTextAreaProps = {
  id?: string;
  rows?: number;
};

export const CommentTextArea: FC<CommentTextAreaProps> = ({
  id = "create-comment-area",
  rows = 1,
}) => {
  return (
    <TextArea
      id={id}
      textAreaName={"comment"}
      label={"Comment"}
      rows={rows}
      full={false}
    />
  );
};
