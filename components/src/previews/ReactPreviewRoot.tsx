import type { ComponentType } from "react";
import { DISPLAY_PREVIEWS } from "./displayPreviews";
import { INPUT_PREVIEWS } from "./inputPreviews";
import { FEEDBACK_PREVIEWS } from "./feedbackPreviews";

const PREVIEWS: Record<string, ComponentType<{ id: string }>> = {
  ...FEEDBACK_PREVIEWS,
  ...INPUT_PREVIEWS,
  ...DISPLAY_PREVIEWS,
};

export function ReactPreviewRoot({ id }: { id: string }) {
  const Preview = PREVIEWS[id];
  if (!Preview) {
    return <div className="pv-wrap pv-missing">未知预览：{id}</div>;
  }
  return <Preview id={id} />;
}
