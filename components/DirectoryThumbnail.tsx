import Image from 'next/image';
import { cn } from '@/lib/utils';

export function DirectoryThumbnail({
  src,
  large = false,
}: {
  src: string;
  large?: boolean;
}) {
  // 제작한 배너는 960px 가로 캔버스의 (746, 높이/2)에 심벌이 있다.
  // 이름은 옆에서 한 번만 읽히도록 카드에서는 심벌 부분만 보여 준다.
  const illustrated = src.endsWith('/thumbnail-illustration.webp');
  return (
    <div
      className={cn(
        'relative shrink-0 overflow-hidden rounded-xl',
        large ? 'size-16 sm:size-24' : 'size-14',
        !illustrated && 'bg-white ring-1 ring-slate-100',
        !illustrated && (large ? 'w-20 sm:w-36' : 'w-20'),
      )}
    >
      {illustrated ? (
        <Image
          src={src}
          alt=""
          width={960}
          height={src.includes('/sites/') ? 400 : 540}
          sizes={large ? '(min-width: 640px) 256px, 174px' : '152px'}
          className="absolute top-1/2 left-1/2 h-auto w-[270%] max-w-none -translate-x-[77.7%] -translate-y-1/2"
        />
      ) : (
        <Image
          src={src}
          fill
          sizes={large ? '(min-width: 640px) 144px, 80px' : '80px'}
          alt=""
          className="object-contain p-1"
        />
      )}
    </div>
  );
}
