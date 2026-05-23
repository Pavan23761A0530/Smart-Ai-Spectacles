import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Grid3x3, Activity } from 'lucide-react';
import { Switch } from '../../components/ui/switch';
import { Slider } from '../../components/ui/slider';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import Scene from '../components/3d/Scene';
import WavefrontSimulation from '../components/3d/WavefrontSimulation';
import { useContent } from '../lib/useContent';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function EyeScanning() {
  const { content } = useContent();
  const [showIRBeam, setShowIRBeam] = useState(true);
  const [showSpots, setShowSpots] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [snr, setSnr] = useState(content.eyeScanning.defaultSnr);

  // Generate chart data based on SNR
  const chartData = Array.from({ length: 20 }, (_, i) => ({
    snr: i * 5,
    accuracy: Math.min(99, 60 + (i * 5) * 0.35 + Math.random() * 5),
  }));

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
            <Eye className="w-12 h-12 text-blue-400" />
            <h1>{content.eyeScanning.title}</h1>
          </div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {content.eyeScanning.description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: 3D Simulation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <Card className="p-6 glass">
              <h3 className="mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Interactive Wavefront Simulation
              </h3>
              
              <div className="h-[400px] rounded-lg overflow-hidden bg-black/20 mb-6">
                <Scene cameraPosition={[3, 1, 2]} enableZoom={false}>
                  <WavefrontSimulation
                    showIRBeam={showIRBeam}
                    showSpots={showSpots}
                    snr={snr}
                  />
                </Scene>
              </div>

              {/* Controls */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-red-400" />
                    <span>IR Beam</span>
                  </div>
                  <Switch checked={showIRBeam} onCheckedChange={setShowIRBeam} />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2">
                    <Grid3x3 className="w-4 h-4 text-green-400" />
                    <span>Shack-Hartmann Spots</span>
                  </div>
                  <Switch checked={showSpots} onCheckedChange={setShowSpots} />
                </div>

                <div className="space-y-2">
                  <label className="text-sm flex items-center justify-between">
                    <span>Signal-to-Noise Ratio (SNR)</span>
                    <span className="text-primary">{snr}%</span>
                  </label>
                  <Slider
                    value={[snr]}
                    onValueChange={(val) => setSnr(val[0])}
                    min={content.eyeScanning.snrRange[0]}
                    max={content.eyeScanning.snrRange[1]}
                    step={1}
                    className="w-full"
                  />
                </div>

                <Button
                  onClick={() => setShowHeatmap(!showHeatmap)}
                  variant={showHeatmap ? 'default' : 'outline'}
                  className="w-full"
                >
                  {showHeatmap ? 'Hide' : 'Show'} Zernike Heatmap
                </Button>
              </div>

              {showHeatmap && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 p-4 rounded-lg bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-white/10"
                >
                  <h4 className="mb-3">Zernike Heatmap</h4>
                  <div className="aspect-square bg-gradient-radial from-red-500 via-yellow-500 to-blue-500 rounded-lg opacity-70" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Aberration map showing defocus, astigmatism, and higher-order terms
                  </p>
                </motion.div>
              )}
            </Card>
          </motion.div>

          {/* Right: Info & Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <Card className="p-6 glass">
              <h3 className="mb-4">Key Features</h3>
              <ul className="space-y-3">
                {content.eyeScanning.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 glass">
              <h3 className="mb-4">Spot Accuracy vs Noise</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Measurement accuracy improves with signal-to-noise ratio
              </p>
              
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="snr"
                    label={{ value: 'SNR (%)', position: 'insideBottom', offset: -5 }}
                    stroke="rgba(255,255,255,0.5)"
                  />
                  <YAxis
                    label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }}
                    stroke="rgba(255,255,255,0.5)"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 15, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#4a90e2"
                    strokeWidth={2}
                    dot={{ fill: '#4a90e2', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6 glass bg-gradient-to-br from-blue-900/20 to-purple-900/20">
              <h4 className="mb-2">Technical Specifications</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Wavelength</p>
                  <p>850 nm (IR)</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Sampling Rate</p>
                  <p>60 Hz</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Spot Accuracy</p>
                  <p>±0.5 μm</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Grid Size</p>
                  <p>8×8 lenslets</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}