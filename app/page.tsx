import Image from './components/image';
import CustomCursor from './components/custom-cursor';
import CursorLabel from './components/label-cursor';
const images = [
  { name: 'image-1', src: '/imgs/img-1.png' },
  { name: 'image-2', src: '/imgs/img-2.png' },
  { name: 'image-3', src: '/imgs/img-3.png' },
  { name: 'image-4', src: '/imgs/img-4.png' },
  { name: 'image-5', src: '/imgs/img-5.png' },
  { name: 'image-6', src: '/imgs/img-6.png' },
  { name: 'image-7', src: '/imgs/img-7.png' },
  { name: 'image-8', src: '/imgs/img-8.png' },
  { name: 'image-9', src: '/imgs/img-9.png' },
  { name: 'image-10', src: '/imgs/img-10.png' },
];
export default function Page() {
  return (
    <div>
      <div className='grid min-h-[fit-content] grid-cols-3 gap-4'>
        {images.map(image => (
          <div key={image.name} className='aspect-square overflow-hidden'>
            <Image
              className='h-full w-full object-cover'
              name={image.name}
              src={image.src}
            />
          </div>
        ))}
      </div>
	  {/* <CustomCursor /> */}
	  <CursorLabel />
    </div>
  );
}
