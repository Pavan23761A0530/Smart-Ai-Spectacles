import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Download, RefreshCw, Activity } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Slider } from '../../components/ui/slider';
import { Switch } from '../../components/ui/switch';
import { useContent } from '../lib/useContent';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import PowerBIReport from '../components/PowerBIReport';

export default function Dashboard() {
  const { content } = useContent();
  const [dataRange, setDataRange] = useState(100);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Generate simulated telemetry data
  const generateData = () => {
    const latencyData = Array.from({ length: dataRange }, (_, i) => ({
      time: i,
      latency: 35 + Math.random() * 20 + Math.sin(i / 10) * 5,
      target: 50,
    }));

    const diopterData = Array.from({ length: 20 }, (_, i) => {
      const diopter = -5 + i * 0.5;
      return {
        diopter: diopter.toFixed(1),
        count: Math.floor(Math.random() * 100 + 50 - Math.abs(diopter) * 10),
      };
    });

    const batteryData = Array.from({ length: 48 }, (_, i) => ({
      hour: i * 0.5,
      battery: Math.max(0, 100 - i * 2 - Math.random() * 5),
      temperature: 25 + Math.random() * 5 + Math.sin(i / 6) * 3,
    }));

    const errorData = Array.from({ length: 50 }, (_, i) => ({
      distance: i * 0.1,
      error: Math.abs(Math.random() * 2 - 1) * (1 + i * 0.05),
      optimal: 0.5,
    }));

    return { latencyData, diopterData, batteryData, errorData };
  };

  const [data, setData] = useState(generateData());

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setData(generateData());
        setRefreshKey((k) => k + 1);
      }, content.dashboard.refreshInterval);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, content.dashboard.refreshInterval]);

  const handleRefresh = () => {
    setData(generateData());
    setRefreshKey((k) => k + 1);
  };

  const exportCSV = (dataSet: any[], filename: string) => {
    const headers = Object.keys(dataSet[0]).join(',');
    const rows = dataSet.map((row) => Object.values(row).join(',')).join('\n');
    const csv = `${headers}\n${rows}`;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 mb-8"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-12 h-12 text-yellow-400" />
              <h1>{content.dashboard.title}</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 p-3 rounded-lg glass">
                <Activity className={`w-4 h-4 ${autoRefresh ? 'text-green-400 animate-pulse' : 'text-muted-foreground'}`} />
                <span className="text-sm">Auto-refresh</span>
                <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
              </div>

              <Button onClick={handleRefresh} variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
            </div>
          </div>
          
          <p className="text-muted-foreground max-w-3xl">
            {content.dashboard.description}
          </p>
        </motion.div>

        {/* Data Range Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="p-6 glass">
            <div className="space-y-4">
              <label className="text-sm flex items-center justify-between">
                <span>Data Points to Display</span>
                <span className="text-primary">{dataRange}</span>
              </label>
              <Slider
                value={[dataRange]}
                onValueChange={(val) => {
                  setDataRange(val[0]);
                  setData(generateData());
                }}
                min={20}
                max={200}
                step={10}
              />
            </div>
          </Card>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Processing Latency */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            key={`latency-${refreshKey}`}
          >
            <Card className="p-6 glass">
              <div className="flex items-center justify-between mb-4">
                <h3>Processing Latency Histogram</h3>
                <Button
                  onClick={() => exportCSV(data.latencyData, 'latency-data.csv')}
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  CSV
                </Button>
              </div>
              
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.latencyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="time"
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Sample #', position: 'insideBottom', offset: -5 }}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 15, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="latency" stroke="#f59e0b" strokeWidth={2} dot={false} name="Actual" />
                  <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Diopter Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            key={`diopter-${refreshKey}`}
          >
            <Card className="p-6 glass">
              <div className="flex items-center justify-between mb-4">
                <h3>Diopter Distribution Demo</h3>
                <Button
                  onClick={() => exportCSV(data.diopterData, 'diopter-distribution.csv')}
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  CSV
                </Button>
              </div>
              
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.diopterData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="diopter"
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Diopter (D)', position: 'insideBottom', offset: -5 }}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Count', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 15, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="count" fill="#4a90e2" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Battery Usage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            key={`battery-${refreshKey}`}
          >
            <Card className="p-6 glass">
              <div className="flex items-center justify-between mb-4">
                <h3>Battery Usage Timeline</h3>
                <Button
                  onClick={() => exportCSV(data.batteryData, 'battery-usage.csv')}
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  CSV
                </Button>
              </div>
              
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data.batteryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="hour"
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Time (hours)', position: 'insideBottom', offset: -5 }}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Battery (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 15, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="battery"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.3}
                    name="Battery Level"
                  />
                </AreaChart>
              </ResponsiveContainer>

              <div className="mt-4 p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Avg. Temperature</p>
                    <p className="text-lg text-primary">
                      {(data.batteryData.reduce((sum, d) => sum + d.temperature, 0) / data.batteryData.length).toFixed(1)}°C
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Est. Runtime</p>
                    <p className="text-lg text-primary">8.2 hours</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Error vs Distance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            key={`error-${refreshKey}`}
          >
            <Card className="p-6 glass">
              <div className="flex items-center justify-between mb-4">
                <h3>Error vs Distance Chart</h3>
                <Button
                  onClick={() => exportCSV(data.errorData, 'error-vs-distance.csv')}
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  CSV
                </Button>
              </div>
              
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    type="number"
                    dataKey="distance"
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Distance (m)', position: 'insideBottom', offset: -5 }}
                  />
                  <YAxis
                    type="number"
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Error (D)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 15, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                    cursor={{ strokeDasharray: '3 3' }}
                  />
                  <Legend />
                  <Scatter name="Measurement Error" data={data.errorData} fill="#8b5cf6" />
                  <Line
                    type="monotone"
                    dataKey="optimal"
                    data={data.errorData}
                    stroke="#10b981"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="Optimal"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>

        <>
          {/* Power BI Report Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8"
          >
            <Card className="p-6 glass">
              <div className="flex items-center justify-between mb-4">
                <h3>Power BI Analytics Dashboard</h3>
                <Button
                  onClick={() => exportCSV(data.latencyData, 'latency-data.csv')}
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export Data
                </Button>
              </div>
                      
              <div className="mt-6">
                <PowerBIReport 
                  reportUrl={content.dashboard.powerBI.reportUrl || "/powerbi/index.html"} 
                  height="700px"
                />
                <div className="mt-4 text-center text-sm text-muted-foreground">
                  <p>Replace with your Power BI report URL to display live analytics</p>
                </div>
              </div>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8"
          >
            <Card className="p-6 glass">
              <h3 className="mb-6">System Status</h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-4 rounded-lg bg-green-900/20 border border-green-600/20">
                  <p className="text-sm text-muted-foreground mb-2">Processing</p>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <p className="text-lg">Online</p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-blue-900/20 border border-blue-600/20">
                  <p className="text-sm text-muted-foreground mb-2">Avg. Latency</p>
                  <p className="text-2xl text-primary">
                    {(data.latencyData.reduce((sum, d) => sum + d.latency, 0) / data.latencyData.length).toFixed(1)}ms
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-purple-900/20 border border-purple-600/20">
                  <p className="text-sm text-muted-foreground mb-2">Measurements</p>
                  <p className="text-2xl text-primary">{data.diopterData.reduce((sum, d) => sum + d.count, 0)}</p>
                </div>

                <div className="p-4 rounded-lg bg-orange-900/20 border border-orange-600/20">
                  <p className="text-sm text-muted-foreground mb-2">Uptime</p>
                  <p className="text-2xl text-primary">99.8%</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      </div>
    </div>
  );
}
