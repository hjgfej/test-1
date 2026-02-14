import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

interface SliderImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  link?: string;
}

const sliderImages: SliderImage[] = [
  {
    id: 1,
    src: '/allairdrop.jpeg',
    alt: 'Product showcase 1',
    title: 'Premium Quality Products',
    link: '/products/airdrops',
  },
  {
    id: 2,
    src: '/allairdrops.jpeg',
    alt: 'Product showcase 2',
    title: 'Trusted by Thousands',
  },
  {
    id: 3,
    src: '/allairdrops.jpeg',
    alt: 'Product showcase 3',
    title: 'Daily Essentials',
  },
  {
    id: 4,
    src: '/allairdrops.jpeg',
    alt: 'Product showcase 4',
    title: 'Excellence in Every Product',
  },
];

export function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const carouselApiRef = useRef<any>(null);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAutoplay) return;

    const timer = setInterval(() => {
      if (carouselApiRef.current) {
        carouselApiRef.current.scrollNext();
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [isAutoplay]);

  return (
    <section className="w-full px-0 mt-20 mb-0">
      <div className="w-full">
        <div className="relative w-full" style={{ aspectRatio: '16 / 6', maxHeight: '650px' }}>
          <Carousel
            className="w-full h-full"
            opts={{
              loop: true,
              align: 'start',
              duration: 0,
              skipSnaps: false,
            }}
            setApi={(api: any) => {
              carouselApiRef.current = api;
              if (!api) return;
              api.on('select', () => {
                setCurrent(api.selectedScrollSnap());
              });
              api.on('pointerDown', () => {
                setIsAutoplay(false);
              });
            }}
          >
            <CarouselContent>
              {sliderImages.map((image) => (
                <CarouselItem key={image.id}>
                  <div
                    className={`relative w-full h-full overflow-hidden ${
                      image.link ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
                    }`}
                    role={image.link ? 'link' : undefined}
                    tabIndex={image.link ? 0 : undefined}
                    aria-label={image.link ? `${image.title} - View category` : undefined}
                    onClick={() => {
                      if (image.link) {
                        navigate(image.link);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (!image.link) return;
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        navigate(image.link);
                      }
                    }}
                    onTouchEnd={(event) => {
                      if (image.link) {
                        event.preventDefault();
                        navigate(image.link);
                      }
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                      draggable={false}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Dot Indicators */}
          {/* <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex justify-center gap-2 z-20">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (carouselApiRef.current) {
                    carouselApiRef.current.scrollTo(index);
                    setIsAutoplay(false);
                  }
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current
                    ? 'bg-white w-6'
                    : 'bg-white/60 w-2 hover:bg-white/80'
                }`}
              />
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}
