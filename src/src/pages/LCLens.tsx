import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Eye, Activity } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Slider } from '../../components/ui/slider';
import Scene from '../components/3d/Scene';
import LCLensModel from '../components/3d/LCLensModel';
import { useContent } from '../lib/useContent';

export default function LCLens() {
  const { content } = useContent();
  const [voltage, setVoltage] = useState(content.lcLens.defaultVoltage);
  const [showComparison, setShowComparison] = useState(false);

  // Calculate diopter from voltage (linear mapping for demo)
  const diopter = (
    ((voltage - content.lcLens.voltageRange[0]) /
      (content.lcLens.voltageRange[1] - content.lcLens.voltageRange[0])) *
      (content.lcLens.diopterRange[1] - content.lcLens.diopterRange[0]) +
    content.lcLens.diopterRange[0]
  ).toFixed(2);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4 mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="w-12 h-12 text-cyan-400" />
            <h1>{content.lcLens.title}</h1>
          </div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {content.lcLens.description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: 3D Model */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <Card className="p-6 glass">
              <h3 className="mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-cyan-400" />
                Interactive LC Lens Model
              </h3>
              
              <div className="h-[400px] rounded-lg overflow-hidden bg-black/20 mb-6">
                <Scene cameraPosition={[0, 0, 4]} autoRotate>
                  <LCLensModel voltage={voltage} />
                </Scene>
              </div>

              {/* Voltage Control */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm flex items-center justify-between">
                    <span>Applied Voltage</span>
                    <span className="text-primary">{voltage.toFixed(1)} V</span>
                  </label>
                  <Slider
                    value={[voltage]}
                    onValueChange={(val) => setVoltage(val[0])}
                    min={content.lcLens.voltageRange[0]}
                    max={content.lcLens.voltageRange[1]}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-white/10 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Diopter</p>
                    <p className="text-2xl text-primary">{diopter} D</p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-white/10 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Response</p>
                    <p className="text-2xl text-primary">{content.lcLens.responseTime}ms</p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-white/10 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <div className="flex items-center justify-center gap-2 mt-1">
                      <Activity className="w-4 h-4 text-green-400 animate-pulse" />
                      <p className="text-sm">Active</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 p-4 rounded-lg bg-white/5 border border-white/10">
                  <h4 className="text-sm">Quick Presets</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setVoltage(2)}
                      className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-sm"
                    >
                      Myopia (-3D)
                    </button>
                    <button
                      onClick={() => setVoltage(5)}
                      className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-sm"
                    >
                      Normal (0D)
                    </button>
                    <button
                      onClick={() => setVoltage(8)}
                      className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-sm"
                    >
                      Hyperopia (+3D)
                    </button>
                    <button
                      onClick={() => setVoltage(9.5)}
                      className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-sm"
                    >
                      Max (+5D)
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right: Info & Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <Card className="p-6 glass">
              <h3 className="mb-4">How It Works</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <h4 className="mb-2">1. Liquid Crystal Alignment</h4>
                  <p className="text-sm text-muted-foreground">
                    LC molecules rotate in response to applied electric field, changing the refractive index
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <h4 className="mb-2">2. Variable Focal Power</h4>
                  <p className="text-sm text-muted-foreground">
                    Spatially varying voltage creates a gradient refractive index profile, acting as a tunable lens
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <h4 className="mb-2">3. Real-time Adaptation</h4>
                  <p className="text-sm text-muted-foreground">
                    DAC updates voltage pattern in &lt;10ms based on AI-computed correction
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 glass">
              <h3 className="mb-4">LC Molecule Orientation</h3>
              <div className="relative h-48 bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-lg border border-white/10 overflow-hidden">
                <motion.div
                  className="absolute inset-0 flex items-center justify-center gap-2"
                  style={{
                    transform: `rotateZ(${(voltage / 10) * 90}deg)`,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-16 bg-gradient-to-t from-cyan-400 to-blue-600 rounded-full"
                      style={{
                        opacity: 0.7,
                      }}
                    />
                  ))}
                </motion.div>
                
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg glass">
                  <p className="text-xs text-muted-foreground text-center">
                    Rotation angle: {((voltage / 10) * 90).toFixed(1)}°
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 glass">
              <div className="flex items-center justify-between mb-4">
                <h3>Before/After Comparison</h3>
                <button
                  onClick={() => setShowComparison(!showComparison)}
                  className="text-sm text-primary hover:underline"
                >
                  {showComparison ? 'Hide' : 'Show'}
                </button>
              </div>
              
              {showComparison && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground text-center">Before Correction</p>
                    <div className="aspect-square bg-gradient-to-br from-red-900/30 to-orange-900/30 rounded-lg flex items-center justify-center border border-white/10">
                      <p className="text-4xl opacity-30 blur-sm">Abc</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground text-center">After Correction</p>
                    <div className="aspect-square bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-lg flex items-center justify-center border border-white/10">
                      <p className="text-4xl">Abc</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </Card>

            <Card className="p-6 glass bg-gradient-to-br from-cyan-900/20 to-blue-900/20">
              <h4 className="mb-3">Technical Specifications</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Focal Range</p>
                  <p>-5D to +5D</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Aperture</p>
                  <p>20mm diameter</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Response Time</p>
                  <p>&lt;50ms</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Power Draw</p>
                  <p>15mW @ 5V</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Transmission</p>
                  <p>&gt;85% visible</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Durability</p>
                  <p>10M+ cycles</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}