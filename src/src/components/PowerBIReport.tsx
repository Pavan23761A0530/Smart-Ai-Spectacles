import { useEffect, useRef } from 'react';
import * as pbi from 'powerbi-client';

interface PowerBIReportProps {
  reportUrl: string;
  accessToken?: string;
  height?: string;
}

export default function PowerBIReport({ reportUrl, accessToken, height = '600px' }: PowerBIReportProps) {
  const reportContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!reportContainerRef.current) return;

    // Clear container
    reportContainerRef.current.innerHTML = '';

    // If no report URL is provided, show placeholder
    if (!reportUrl) {
      reportContainerRef.current.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: 20px;">
          <div style="font-size: 48px; margin-bottom: 20px;">📊</div>
          <h3>Power BI Report</h3>
          <p>Please configure your Power BI report URL in the content.ts file</p>
          <p style="margin-top: 10px; font-size: 14px; color: #9ca3af;">Update dashboard.powerBI.reportUrl with your Power BI embed URL</p>
        </div>
      `;
      return;
    }

    // Handle Power BI sharing links by providing a fallback with direct link
    if (reportUrl.includes('/links/')) {
      reportContainerRef.current.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: 20px;">
          <div style="font-size: 48px; margin-bottom: 20px;">📊</div>
          <h3>Power BI Report</h3>
          <p>Due to security restrictions, the Power BI report cannot be embedded directly.</p>
          <p style="margin-top: 10px;">Please click the button below to view the report in a new tab:</p>
          <a 
            href="${reportUrl}" 
            target="_blank" 
            rel="noopener noreferrer"
            style="margin-top: 20px; padding: 10px 20px; background-color: #0078d4; color: white; text-decoration: none; border-radius: 4px;"
          >
            View Power BI Report
          </a>
          <p style="margin-top: 20px; font-size: 14px; color: #9ca3af;">
            Note: This happens when Power BI sharing links have security restrictions that prevent embedding.
          </p>
        </div>
      `;
      return;
    }

    // Configure Power BI settings
    const models = pbi.models;
    
    const config: pbi.IEmbedConfiguration = {
      type: 'report',
      embedUrl: reportUrl,
      accessToken: accessToken,
      tokenType: accessToken ? models.TokenType.Aad : models.TokenType.Embed,
      settings: {
        panes: {
          filters: { expanded: false, visible: true },
          pageNavigation: { visible: true }
        },
        background: models.BackgroundType.Transparent,
      }
    };

    // Get Power BI service instance
    const powerbi = new pbi.service.Service(
      pbi.factories.hpmFactory,
      pbi.factories.wpmpFactory,
      pbi.factories.routerFactory
    );

    // Embed the report
    const report = powerbi.embed(reportContainerRef.current, config);

    // Event handlers
    report.on('loaded', () => {
      console.log('Power BI report loaded');
    });

    report.on('rendered', () => {
      console.log('Power BI report rendered');
    });

    report.on('error', (event) => {
      console.error('Power BI report error:', event);
    });

    // Clean up on unmount
    return () => {
      powerbi.reset(reportContainerRef.current!);
    };
  }, [reportUrl, accessToken]);

  return (
    <div 
      ref={reportContainerRef} 
      style={{ height: height }}
      className="w-full rounded-lg overflow-hidden border border-white/10"
    />
  );
}