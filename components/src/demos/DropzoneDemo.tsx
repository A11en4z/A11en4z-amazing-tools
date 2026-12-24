import { useState } from "react";
import type { Accept } from "react-dropzone";
import { FileDropzone } from "../components";

const accept: Accept = {
  "image/*": [".png", ".jpg", ".jpeg", ".webp"],
  "application/pdf": [".pdf"],
};

const sampleContent = "Amazing Tools sample file. ".repeat(180);

export function DropzoneDemo() {
  const [files, setFiles] = useState<File[]>(() => [
    new File([sampleContent], "品牌视觉规范.pdf", { type: "application/pdf" }),
  ]);

  const addSample = () => {
    setFiles((current) => [
      ...current,
      new File([sampleContent], `组件截图-${current.length + 1}.png`, { type: "image/png" }),
    ]);
  };

  return (
    <div className="demo-dropzone">
      <FileDropzone
        accept={accept}
        maxSize={5 * 1024 * 1024}
        hint="支持 PNG、JPG、WEBP、PDF，单个文件不超过 5 MB"
        files={files}
        onFilesChange={setFiles}
      />
      <div className="demo-row demo-row--center">
        <button type="button" className="at-btn at-btn--sm" onClick={addSample}>
          添加示例图片
        </button>
        <button
          type="button"
          className="at-btn at-btn--sm"
          onClick={() => setFiles([])}
          disabled={files.length === 0}
        >
          清空列表
        </button>
      </div>
      <p className="demo-caption demo-caption--center">
        点击上传区域会打开系统文件选择框，也可以把文件直接拖进来
      </p>
    </div>
  );
}
