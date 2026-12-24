import { useCallback, useState } from "react";
import { useDropzone, type Accept, type FileRejection } from "react-dropzone";
import { FileText, UploadCloud, X } from "lucide-react";

export interface FileDropzoneProps {
  accept?: Accept;
  maxSize?: number;
  multiple?: boolean;
  files?: File[];
  onFilesChange?: (files: File[]) => void;
  onReject?: (rejections: FileRejection[]) => void;
  hint?: string;
  className?: string;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export function FileDropzone({
  accept,
  maxSize,
  multiple = true,
  files: controlledFiles,
  onFilesChange,
  onReject,
  hint,
  className = "",
}: FileDropzoneProps) {
  const [innerFiles, setInnerFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const files = controlledFiles ?? innerFiles;

  const updateFiles = useCallback(
    (next: File[]) => {
      if (controlledFiles === undefined) setInnerFiles(next);
      onFilesChange?.(next);
    },
    [controlledFiles, onFilesChange],
  );

  const onDrop = useCallback(
    (accepted: File[], rejections: FileRejection[]) => {
      const fresh = accepted.filter(
        (file) => !files.some((existing) => existing.name === file.name && existing.size === file.size),
      );
      if (fresh.length > 0) {
        updateFiles(multiple ? [...files, ...fresh] : fresh.slice(0, 1));
      }
      const messages = rejections.map((rejection) => {
        const code = rejection.errors[0]?.code;
        if (code === "file-too-large") {
          return `${rejection.file.name} 超过 ${maxSize ? formatSize(maxSize) : "大小"} 限制`;
        }
        if (code === "file-invalid-type") return `${rejection.file.name} 的类型不受支持`;
        if (code === "too-many-files") return "一次只能添加一个文件";
        return `${rejection.file.name} 无法添加`;
      });
      setErrors(messages);
      if (rejections.length > 0) onReject?.(rejections);
    },
    [files, multiple, maxSize, onReject, updateFiles],
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple,
  });

  const removeFile = (index: number) => {
    updateFiles(files.filter((_, current) => current !== index));
    setErrors([]);
  };

  return (
    <div className={["at-dropzone-wrap", className].filter(Boolean).join(" ")}>
      <div
        {...getRootProps({
          className: [
            "at-dropzone",
            isDragActive ? "at-dropzone--active" : "",
            isDragReject ? "at-dropzone--reject" : "",
          ]
            .filter(Boolean)
            .join(" "),
        })}
      >
        <input {...getInputProps()} />
        <span className="at-dropzone-icon" aria-hidden="true">
          <UploadCloud size={22} />
        </span>
        <p className="at-dropzone-title">
          {isDragActive ? "松开鼠标即可添加" : "拖拽文件到这里，或点击选择"}
        </p>
        {hint ? <p className="at-dropzone-hint">{hint}</p> : null}
      </div>
      {errors.length > 0 ? (
        <ul className="at-dropzone-errors" role="alert">
          {errors.map((message, index) => (
            <li key={index}>{message}</li>
          ))}
        </ul>
      ) : null}
      {files.length > 0 ? (
        <ul className="at-file-list" aria-label="已添加文件">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="at-file-item">
              <FileText size={16} aria-hidden="true" />
              <span className="at-file-name" title={file.name}>
                {file.name}
              </span>
              <span className="at-file-size">{formatSize(file.size)}</span>
              <button
                type="button"
                className="at-file-remove"
                onClick={() => removeFile(index)}
                aria-label={`移除 ${file.name}`}
              >
                <X size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
