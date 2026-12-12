import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  type Dispatch,
  type SetStateAction,
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';
import { useDropzone, type DropzoneState, type FileRejection, type DropzoneOptions } from 'react-dropzone';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { Trash2 as RemoveIcon } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';

type DirectionOptions = 'rtl' | 'ltr' | undefined;

type FileUploaderContextType = {
  dropzoneState: DropzoneState;
  isLOF: boolean;
  isFileTooBig: boolean;
  removeFileFromSet: (index: number) => void;
  activeIndex: number;
  setActiveIndex: Dispatch<SetStateAction<number>>;
  orientation: 'horizontal' | 'vertical';
  direction: DirectionOptions;
};

const FileUploaderContext = createContext<FileUploaderContextType | null>(null);

export const useFileUpload = () => {
  const context = useContext(FileUploaderContext);
  if (!context) {
    throw new Error('useFileUpload must be used within a FileUploaderProvider');
  }
  return context;
};

type FileUploaderProps = {
  value: File | null;
  reSelect?: boolean;
  onValueChange: (value: File | null) => void;
  maxImageSize: number;
  dropzoneOptions: DropzoneOptions;
  orientation?: 'horizontal' | 'vertical';
};

/**
 * File upload Docs: {@link: https://localhost:3000/docs/file-upload}
 */

export const FileUploader = forwardRef<HTMLDivElement, FileUploaderProps & React.HTMLAttributes<HTMLDivElement>>(
  (
    {
      className,
      dropzoneOptions,
      value,
      onValueChange,
      reSelect = false,
      orientation = 'vertical',
      children,
      maxImageSize,
      dir,
      ...props
    },
    ref,
  ) => {
    const { t } = useTranslation();
    const [isFileTooBig, setIsFileTooBig] = useState(false);
    const [isLOF, _] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const {
      accept = {
        'image/*': ['.jpg', '.jpeg', '.png', '.gif'],
      },
      maxFiles = 1,
      maxSize = maxImageSize,
      multiple = false,
    } = dropzoneOptions;

    const reSelectAll = maxFiles === 1 ? true : reSelect;
    const direction: DirectionOptions = dir === 'rtl' ? 'rtl' : 'ltr';

    const removeFileFromSet = useCallback(() => {
      onValueChange(null);
    }, [value, onValueChange]);

    const onDrop = useCallback(
      (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
        const files = acceptedFiles;

        if (!files) {
          toast.error(t('upload.fileError'));
          return;
        }

        onValueChange(files[0]);

        if (rejectedFiles.length > 0) {
          for (let i = 0; i < rejectedFiles.length; i++) {
            if (rejectedFiles[i].errors[0]?.code === 'file-too-large') {
              toast.error(t('upload.fileTooLarge', { maxSize: maxSize / 1024 / 1024 }));
              break;
            }
            if (rejectedFiles[i].errors[0]?.message) {
              toast.error(rejectedFiles[i].errors[0].message);
              break;
            }
          }
        }
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [reSelectAll, value, t],
    );

    const opts = dropzoneOptions ? dropzoneOptions : { accept, maxFiles, maxSize, multiple };

    const dropzoneState = useDropzone({
      ...opts,
      onDrop,
      onDropRejected: () => setIsFileTooBig(true),
      onDropAccepted: () => setIsFileTooBig(false),
    });

    return (
      <FileUploaderContext.Provider
        value={{
          dropzoneState,
          isLOF,
          isFileTooBig,
          removeFileFromSet,
          activeIndex,
          setActiveIndex,
          orientation,
          direction,
        }}
      >
        <div
          ref={ref}
          tabIndex={0}
          // onKeyDownCapture={handleKeyDown}
          className={cn('grid w-full overflow-hidden focus:outline-none', className, {
            'gap-2': value,
          })}
          dir={dir}
          {...props}
        >
          {children}
        </div>
      </FileUploaderContext.Provider>
    );
  },
);

FileUploader.displayName = 'FileUploader';

export const FileUploaderContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => {
    const { orientation } = useFileUpload();
    const containerRef = useRef<HTMLDivElement>(null);

    return (
      <div className={cn('w-full px-1')} ref={containerRef} aria-description='content file holder'>
        <div
          {...props}
          ref={ref}
          className={cn(
            'flex gap-1 rounded-xl',
            orientation === 'horizontal' ? 'flex-row flex-wrap' : 'flex-col',
            className,
          )}
        >
          {children}
        </div>
      </div>
    );
  },
);

FileUploaderContent.displayName = 'FileUploaderContent';

export const FileUploaderItem = forwardRef<HTMLDivElement, { index: number } & React.HTMLAttributes<HTMLDivElement>>(
  ({ className, index, children, ...props }, ref) => {
    const { removeFileFromSet, activeIndex, direction } = useFileUpload();
    const { t } = useTranslation();
    const isSelected = index === activeIndex;
    return (
      <div
        ref={ref}
        className={cn(
          buttonVariants({ variant: 'ghost' }),
          'relative h-6 cursor-pointer justify-between p-1',
          className,
          isSelected ? 'bg-muted' : '',
        )}
        {...props}
      >
        <div className='flex h-full w-full items-center gap-1.5 leading-none font-medium tracking-tight'>
          {children}
        </div>
        <button
          type='button'
          className={cn('absolute', direction === 'rtl' ? 'top-1 left-1' : 'top-1 right-1')}
          onClick={() => removeFileFromSet(index)}
        >
          <span className='sr-only'>{t('upload.removeItem', { index })}</span>
          <RemoveIcon className='hover:stroke-destructive h-4 w-4 duration-200 ease-in-out' />
        </button>
      </div>
    );
  },
);

FileUploaderItem.displayName = 'FileUploaderItem';

export const FileInput = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    const { dropzoneState, isFileTooBig, isLOF } = useFileUpload();
    const rootProps = isLOF ? {} : dropzoneState.getRootProps();
    return (
      <div
        ref={ref}
        {...props}
        className={`relative w-full ${isLOF ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
      >
        <div
          className={cn(
            `w-full rounded-lg duration-300 ease-in-out ${
              dropzoneState.isDragAccept
                ? 'border-green-500'
                : dropzoneState.isDragReject || isFileTooBig
                  ? 'border-red-500'
                  : 'border-gray-300'
            }`,
            className,
          )}
          {...rootProps}
        >
          {children}
        </div>
        <Input
          ref={dropzoneState.inputRef}
          disabled={isLOF}
          {...dropzoneState.getInputProps()}
          className={`${isLOF ? 'cursor-not-allowed' : ''}`}
        />
      </div>
    );
  },
);

FileInput.displayName = 'FileInput';
