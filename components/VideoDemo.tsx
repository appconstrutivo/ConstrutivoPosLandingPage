'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

interface VideoPlayerProps {
  videoUrl: string;
  label: string;
  delay?: number;
}

function VideoPlayer({ videoUrl, label, delay = 0 }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="max-w-5xl mx-auto"
    >
      <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video">
        {playing ? (
          <ReactPlayer
            url={videoUrl}
            playing={playing}
            controls
            width="100%"
            height="100%"
            className="absolute inset-0"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
            <button
              onClick={() => setPlaying(true)}
              className="relative z-10 bg-primary hover:bg-primary-dark text-white rounded-full p-6 shadow-2xl transition-all transform hover:scale-110"
              aria-label="Play video"
            >
              <Play className="w-16 h-16 fill-current" />
            </button>
            <div className="absolute bottom-4 left-4 right-4 text-white text-center">
              <p className="text-sm opacity-75">
                {label}
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function VideoDemo() {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

  // URLs dos vídeos
  const videoUrl1 = 'https://www.youtube.com/watch?v=NuuGDfFr0JE';
  const videoUrl2 = 'https://www.youtube.com/watch?v=_mAdqHpQsK0';

  return (
    <section id="video-demo" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.videoDemo.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.videoDemo.subtitle}
          </p>
        </motion.div>

        <div className="space-y-12">
          <VideoPlayer
            videoUrl={videoUrl1}
            label="Vídeo demonstrativo do Construtivo Pós"
            delay={0.2}
          />
          <VideoPlayer
            videoUrl={videoUrl2}
            label="Vídeo demonstrativo do Construtivo Pós"
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}

