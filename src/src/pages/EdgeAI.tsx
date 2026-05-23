import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowRight, Download, Info } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { useContent } from '../lib/useContent';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function EdgeAI() {
  const { content } = useContent();
  const [selectedBlock, setSelectedBlock] = useState<any>(null);

  // Sample Zernike coefficients
  const zernikeCoefficients = {
    Z_0_0: 1.000,
    Z_2_minus2: -0.125,
    Z_2_0: 0.340,
    Z_2_2: -0.089,
    Z_3_minus3: 0.012,
    Z_3_minus1: -0.034,
    Z_3_1: 0.056,
    Z_3_3: -0.008,
    Z_4_0: 0.078,
  };

  // Latency chart data
  const latencyData = content.edgeAI.pipeline.map((block) => ({
    name: block.name,
    latency: block.latency,
  }));

  // Sample time series data
  const timeSeriesData = Array.from({ length: 20 }, (_, i) => ({
    time: i * 50,
    latency: 45 + Math.random() * 10,
  }));

  const downloadJSON = () => {
    const dataStr = JSON.stringify(zernikeCoefficients, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = 'zernike-coefficients.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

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
            <Cpu className="w-12 h-12 text-purple-400" />
            <h1>{content.edgeAI.title}</h1>
          </div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {content.edgeAI.description}
          </p>
        </motion.div>

        {/* Pipeline Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <Card className="p-8 glass">
            <h3 className="mb-6 text-center">Processing Pipeline</h3>
            
            <div className="flex flex-col lg:flex-row items-center justify-center gap-4 flex-wrap">
              {content.edgeAI.pipeline.map((block, index) => (
                <motion.div
                  key={block.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <button
                    onClick={() => setSelectedBlock(block)}
                    className="group relative p-6 rounded-lg bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/10 hover:border-primary/50 transition-all hover:scale-105 cursor-pointer min-w-[160px]"
                  >
                    <div className="text-center space-y-2">
                      <p className="font-semibold">{block.name}</p>
                      <p className="text-xs text-muted-foreground">{block.latency}ms</p>
                      <Info className="w-4 h-4 text-primary mx-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                  
                  {index < content.edgeAI.pipeline.length - 1 && (
                    <ArrowRight className="w-6 h-6 text-muted-foreground hidden lg:block flex-shrink-0" />
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
              <p className="text-sm text-muted-foreground">Total Processing Latency</p>
              <p className="text-2xl text-primary mt-1">&lt; {content.edgeAI.totalLatency}ms</p>
            </div>
          </Card>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Latency Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 glass h-full">
              <h3 className="mb-4">Latency Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={latencyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="name"
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    stroke="rgba(255,255,255,0.5)"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft' }}
                    stroke="rgba(255,255,255,0.5)"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 15, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="latency" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Real-time Latency */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="p-6 glass h-full">
              <h3 className="mb-4">Processing Latency Over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timeSeriesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="time"
                    label={{ value: 'Time (ms)', position: 'insideBottom', offset: -5 }}
                    stroke="rgba(255,255,255,0.5)"
                  />
                  <YAxis
                    domain={[0, 100]}
                    label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft' }}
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
                    dataKey="latency"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>

        {/* Zernike Coefficients */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6 glass">
            <div className="flex items-center justify-between mb-4">
              <h3>Sample Zernike Coefficients</h3>
              <Button onClick={downloadJSON} variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Download JSON
              </Button>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(zernikeCoefficients).map(([key, value]) => (
                <div
                  key={key}
                  className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <p className="text-sm text-muted-foreground font-mono">{key}</p>
                  <p className="text-lg text-primary">{value.toFixed(3)}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              These coefficients represent the decomposition of the wavefront aberration into Zernike polynomial terms,
              which are then fed into the regression model for lens correction prediction.
            </p>
          </Card>
        </motion.div>
      </div>

      {/* Block Detail Modal */}
      <Dialog open={!!selectedBlock} onOpenChange={() => setSelectedBlock(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedBlock?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">{selectedBlock?.description}</p>
            
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-sm text-muted-foreground">Processing Time</p>
              <p className="text-2xl text-primary">{selectedBlock?.latency}ms</p>
            </div>

            {selectedBlock?.id === 'regression' && (
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="mb-2">Neural Network Architecture</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Input: 9 Zernike coefficients</li>
                  <li>• Hidden layers: [32, 64, 32] neurons</li>
                  <li>• Output: Voltage map (64×64)</li>
                  <li>• Activation: ReLU</li>
                  <li>• Quantized to INT8 for edge inference</li>
                </ul>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}