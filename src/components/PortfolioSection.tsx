import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Youtube } from "lucide-react";

// YouTube / Long-form videos (16:9)
import beetleImg from "@/assets/portfolio/beetle.png";
import marketingImg from "@/assets/portfolio/marketing.png";
import tshImg from "@/assets/portfolio/tsh.png";

// Reels / Short-form videos (9:16)
import uvRaysImg from "@/assets/portfolio/uv-rays.png";
import uviewImg from "@/assets/portfolio/uview.png";
import emotionalImg from "@/assets/portfolio/emotional.png";
import heartImg from "@/assets/portfolio/heart.png";
import policeImg from "@/assets/portfolio/police.png";
import cprImg from "@/assets/portfolio/cpr.png";

const youtubeVideos = [
  {
    id: 1,
    title: "Why Did The Beetle Work?",
    thumbnail: beetleImg,
    youtubeId: "IRgGj0gt2Vg",
  },
  {
    id: 2,
    title: "Marketing Distribution",
    thumbnail: marketingImg,
    youtubeId: "etRESRkFtUM",
  },
  {
    id: 3,
    title: "TSH Medical Guide",
    thumbnail: tshImg,
    youtubeId: "Bf_3YKk5q5Q",
  },
];

const reelsVideos = [
  { id: 1, title: "UV Rays Explained", thumbnail: uvRaysImg, youtubeId: "JQG4Kc8DMbg" },
  { id: 2, title: "UView Inspections", thumbnail: uviewImg, youtubeId: "pz08XHPVs7w" },
  { id: 3, title: "Emotional Experience", thumbnail: emotionalImg, youtubeId: "FN-bcNxyyFo" },
  { id: 4, title: "Heart Association", thumbnail: heartImg, youtubeId: "xZlaOYY0lSA" },
  { id: 5, title: "Police Sergeant", thumbnail: policeImg, youtubeId: "uOBwjxHbqFA" },
  { id: 6, title: "CPR Training", thumbnail: cprImg, youtubeId: "xZlaOYY0lSA" },
];

const PortfolioSection = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const handlePlayVideo = (youtubeId: string) => {
    if (youtubeId) {
      setActiveVideo(youtubeId);
    }
  };

  return (
    <section id="portfolio" className="py-16">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-4">PORTFOLIO</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Recent <span className="italic text-gold">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A showcase of my best video editing projects across various formats and platforms.
          </p>
        </motion.div>

        {/* YouTube Videos Section (16:9) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-red-500">
              <Youtube size={24} />
            </div>
            <div>
              <h3 className="font-display text-2xl text-foreground">YouTube Videos</h3>
              <p className="text-muted-foreground text-sm">Long-form content (16:9)</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {youtubeVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group relative rounded-xl overflow-hidden aspect-video cursor-pointer glass-card"
                onClick={() => handlePlayVideo(video.youtubeId)}
              >
                {activeVideo === video.youtubeId && video.youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary/80 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                        <Play size={28} fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h4 className="font-display text-lg text-foreground">{video.title}</h4>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Reels / Short-form Section (9:16) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-pink-500">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.2-.04-.28-.02-.12.02-1.96 1.25-5.54 3.67-.52.36-.99.54-1.42.53-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.25.38-.51 1.05-.78 4.12-1.79 6.87-2.97 8.26-3.54 3.93-1.62 4.75-1.9 5.28-1.91.12 0 .37.03.54.17.14.12.18.28.2.45-.01.06.01.24 0 .38z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-display text-2xl text-foreground">Reels & Shorts</h3>
              <p className="text-muted-foreground text-sm">Short-form content (9:16)</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {reelsVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group relative rounded-xl overflow-hidden aspect-[9/16] cursor-pointer glass-card"
                onClick={() => video.youtubeId && handlePlayVideo(video.youtubeId)}
              >
                {activeVideo === video.youtubeId && video.youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/80 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                        <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h4 className="font-display text-sm text-foreground line-clamp-2">{video.title}</h4>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default PortfolioSection;
