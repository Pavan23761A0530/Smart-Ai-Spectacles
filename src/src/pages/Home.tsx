import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Eye, Cpu, Zap, Layers, BarChart3 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import Scene from '../components/3d/Scene';
import EvoLensModel from '../components/3d/EvoLensModel';
import { useContent } from '../lib/useContent';
import { Link } from 'react-router-dom';

export default function Home() {
  const { content } = useContent();
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const videoUrl = content.site.demoVideoUrl?.trim();

  const isYouTube = (url: string) => /youtube\.com|youtu\.be/.test(url);
  const isVimeo = (url: string) => /vimeo\.com/.test(url);
  const toYouTubeEmbed = (url: string) => {
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1].split(/[?&]/)[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    try {
      const u = new URL(url);
      const v = u.searchParams.get('v');
      return v ? `https://www.youtube.com/embed/${v}` : url;
    } catch {
      return url;
    }
  };
  const toVimeoEmbed = (url: string) => {
    const id = url.split('vimeo.com/')[1]?.split(/[?&]/)[0];
    return id ? `https://player.vimeo.com/video/${id}` : url;
  };

  const subsystems = [
    { icon: Eye, title: 'Eye Scanning', path: '/eye-scanning', color: 'text-blue-400' },
    { icon: Cpu, title: 'Edge AI', path: '/edge-ai', color: 'text-purple-400' },
    { icon: Zap, title: 'LC Lens', path: '/lc-lens', color: 'text-cyan-400' },
    { icon: Layers, title: 'Hardware', path: '/hardware', color: 'text-green-400' },
    { icon: BarChart3, title: 'Dashboard', path: '/dashboard', color: 'text-yellow-400' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-background z-0" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl">
                {content.hero.heading}
              </h1>
              <p className="text-xl sm:text-2xl text-primary">
                {content.hero.subheading}
              </p>
              <p className="text-lg text-muted-foreground max-w-xl">
                {content.hero.description}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  size="lg"
                  onClick={() => setVideoModalOpen(true)}
                  className="gap-2"
                  aria-label="Watch prototype demo"
                >
                  <Play className="w-5 h-5" />
                  {content.hero.ctaPrimary}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="gap-2"
                >
                  <Link to="/eye-scanning">
                    <Eye className="w-5 h-5" />
                    {content.hero.ctaSecondary}
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Right: 3D Model */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-[400px] lg:h-[600px]"
            >
              <Scene cameraPosition={[0, 0, 8]} autoRotate>
                <EvoLensModel />
              </Scene>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Placeholder Section */}
      <section className="py-20 bg-gradient-to-b from-background to-blue-900/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2>Demo Video</h2>
              <p className="text-muted-foreground">
                Watch our prototype in action
              </p>
            </div>
            
            <div className="glass rounded-lg p-8 flex flex-col items-center justify-center min-h-[400px] gap-4">
              {videoUrl ? (
                isYouTube(videoUrl) || isVimeo(videoUrl) ? (
                  <div className="video-wrapper w-full">
                    <iframe
                      src={isYouTube(videoUrl) ? toYouTubeEmbed(videoUrl) : toVimeoEmbed(videoUrl)}
                      title="Demo Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="video-wrapper w-full">
                    <video controls playsInline poster="/images/demo-poster.jpg">
                      <source src={videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )
              ) : (
                <>
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                    <Play className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-center">Demo Video — Upload/Embed Here</h3>
                  <p className="text-muted-foreground text-center max-w-md">
                    This placeholder will display your 4K demo video. Update the video URL in the content.json file.
                  </p>
                  <p className="text-sm text-muted-foreground/60 text-center">
                    Supports: Direct MP4, YouTube embed (unlisted), or Vimeo
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subsystems Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2>Explore Our Technology</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover the innovative subsystems that power Evo-Lens
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {subsystems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={item.path}>
                  <div className="glass rounded-lg p-6 hover:bg-white/5 transition-all group cursor-pointer h-full">
                    <item.icon className={`w-12 h-12 ${item.color} mb-4 group-hover:scale-110 transition-transform`} />
                    <h3 className="mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      Learn more about {item.title.toLowerCase()}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <Dialog open={videoModalOpen} onOpenChange={setVideoModalOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Evo-Lens Prototype Demo</DialogTitle>
          </DialogHeader>
          <div className="video-wrapper">
            {videoUrl ? (
              isYouTube(videoUrl) || isVimeo(videoUrl) ? (
                <iframe
                  src={isYouTube(videoUrl) ? toYouTubeEmbed(videoUrl) : toVimeoEmbed(videoUrl)}
                  title="Demo Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video controls autoPlay muted playsInline>
                  <source src={videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )
            ) : (
              <div className="flex items-center justify-center min-h-[400px] bg-black/20 rounded-lg">
                <div className="text-center space-y-4">
                  <Play className="w-16 h-16 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Demo video will appear here once uploaded</p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
