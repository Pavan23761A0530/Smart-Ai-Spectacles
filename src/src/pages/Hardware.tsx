import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Download, IndianRupee, Maximize2 } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '../../components/ui/sheet';
import { useContent } from '../lib/useContent';

export default function Hardware() {
  const { content } = useContent();
  const [selectedComponent, setSelectedComponent] = useState<any>(null);
  const [explodedView, setExplodedView] = useState(false);

  // Position multiplier for exploded view
  const explodeMultiplier = explodedView ? 2 : 1;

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
            <Layers className="w-12 h-12 text-green-400" />
            <h1>{content.hardware.title}</h1>
          </div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {content.hardware.description}
          </p>
        </motion.div>

        {/* Exploded View Toggle */}
        <div className="flex justify-center mb-8">
          <Button
            onClick={() => setExplodedView(!explodedView)}
            variant={explodedView ? 'default' : 'outline'}
            className="gap-2"
          >
            <Maximize2 className="w-4 h-4" />
            {explodedView ? 'Collapse View' : 'Exploded View'}
          </Button>
        </div>

        {/* 3D Exploded View (Stylized 2D representation) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <Card className="p-8 glass">
            <div className="relative min-h-[500px] flex items-center justify-center">
              {/* Visual representation of components */}
              <div className="relative w-full max-w-2xl">
                {content.hardware.components.map((component, index) => {
                  const positions = [
                    { x: 0, y: -100 * explodeMultiplier },      // IR Emitter (top)
                    { x: 80 * explodeMultiplier, y: -50 },      // Sensor Array
                    { x: -80 * explodeMultiplier, y: -50 },     // Processor
                    { x: 0, y: 0 },                              // LC Lens (center)
                    { x: 80 * explodeMultiplier, y: 50 },       // Battery
                    { x: -80 * explodeMultiplier, y: 50 },      // Frame
                  ];

                  const position = positions[index] || { x: 0, y: 0 };

                  return (
                    <motion.button
                      key={component.id}
                      onClick={() => setSelectedComponent(component)}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                      animate={{
                        x: position.x,
                        y: position.y,
                      }}
                      transition={{ duration: 0.5, type: 'spring' }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className="relative p-6 rounded-lg bg-gradient-to-br from-green-900/30 to-blue-900/30 border border-white/10 group-hover:border-primary/50 transition-all min-w-[140px]">
                        <div className="text-center space-y-2">
                          <p className="text-sm font-semibold">{component.name}</p>
                          <p className="text-xs text-muted-foreground">{component.size}</p>
                          <p className="text-xs text-primary">
                            {content.site.currency}{component.cost}
                          </p>
                        </div>
                        
                        {/* Connection line to center when exploded */}
                        {explodedView && index !== 3 && (
                          <div
                            className="absolute w-px bg-primary/30"
                            style={{
                              height: Math.sqrt(position.x ** 2 + position.y ** 2),
                              transformOrigin: 'top',
                              transform: `rotate(${Math.atan2(position.y, position.x) * 180 / Math.PI + 90}deg)`,
                              top: '50%',
                              left: '50%',
                            }}
                          />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <p className="text-sm text-muted-foreground text-center mt-8">
              Click on components to view details
            </p>
          </Card>
        </motion.div>

        {/* Component List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {content.hardware.components.map((component, index) => (
            <motion.div
              key={component.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card
                className="p-6 glass hover:bg-white/5 transition-all cursor-pointer h-full"
                onClick={() => setSelectedComponent(component)}
              >
                <h4 className="mb-3">{component.name}</h4>
                <p className="text-sm text-muted-foreground mb-4">{component.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Cost</span>
                    <span className="text-primary flex items-center gap-1">
                      <IndianRupee className="w-3 h-3" />
                      {component.cost}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Size</span>
                    <span>{component.size}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* BOM Summary & Download */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="p-6 glass bg-gradient-to-br from-green-900/20 to-emerald-900/20">
            <h3 className="mb-4">Bill of Materials Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                <span>Total BOM Cost</span>
                <span className="text-2xl text-primary flex items-center gap-1">
                  <IndianRupee className="w-5 h-5" />
                  {content.hardware.totalBOMCost}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                <span>Components</span>
                <span className="text-2xl text-primary">{content.hardware.components.length}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                <span>Est. Production Cost</span>
                <span className="text-lg text-primary flex items-center gap-1">
                  <IndianRupee className="w-4 h-4" />
                  {Math.round(content.hardware.totalBOMCost * 1.5)}
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-6 glass">
            <h3 className="mb-4">Documentation</h3>
            <p className="text-muted-foreground mb-6">
              Download our comprehensive technical report with detailed schematics, assembly instructions, and testing protocols.
            </p>
            
            <Button
              onClick={() => {
                // In production, this would download the actual PDF
                window.open(content.hardware.reportUrl, '_blank');
              }}
              className="w-full gap-2"
            >
              <Download className="w-4 h-4" />
              Download Technical Report (PDF)
            </Button>
            
            <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
              <p className="text-sm mb-2">Included in the report:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>��� Complete circuit diagrams</li>
                <li>• PCB layout files</li>
                <li>• Assembly instructions</li>
                <li>• Testing & calibration procedures</li>
                <li>• Supplier recommendations</li>
              </ul>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Component Detail Sheet */}
      <Sheet open={!!selectedComponent} onOpenChange={() => setSelectedComponent(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{selectedComponent?.name}</SheetTitle>
          </SheetHeader>
          
          <div className="mt-6 space-y-6">
            <div>
              <h4 className="mb-2">Description</h4>
              <p className="text-muted-foreground">{selectedComponent?.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Unit Cost</p>
                <p className="text-xl text-primary flex items-center gap-1">
                  <IndianRupee className="w-4 h-4" />
                  {selectedComponent?.cost}
                </p>
              </div>
              
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <p className="text-sm text-muted-foreground mb-1">Dimensions</p>
                <p className="text-sm">{selectedComponent?.size}</p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-white/5 border border-white/10">
              <h4 className="mb-3">Function</h4>
              <p className="text-sm text-muted-foreground">
                {selectedComponent?.id === 'ir-emitter' && 'Provides infrared illumination for wavefront sensing'}
                {selectedComponent?.id === 'sensor-array' && 'Captures wavefront data through microlens array'}
                {selectedComponent?.id === 'processor' && 'Runs edge AI inference and system control'}
                {selectedComponent?.id === 'lc-lens' && 'Provides variable focal power correction'}
                {selectedComponent?.id === 'battery' && 'Powers the system for 8+ hours of continuous use'}
                {selectedComponent?.id === 'frame' && 'Houses all components in wearable eyeglass form factor'}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-yellow-900/20 border border-yellow-600/20">
              <h4 className="mb-2 text-yellow-200">Procurement Notes</h4>
              <p className="text-sm text-muted-foreground">
                {selectedComponent?.id === 'lc-lens' && 'Long lead time (6-8 weeks). Consider ordering in bulk.'}
                {selectedComponent?.id === 'sensor-array' && 'Custom fabrication required. Partner with MEMS foundry.'}
                {selectedComponent?.id === 'processor' && 'Readily available from major distributors.'}
                {!['lc-lens', 'sensor-array', 'processor'].includes(selectedComponent?.id) && 'Standard component, widely available.'}
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}