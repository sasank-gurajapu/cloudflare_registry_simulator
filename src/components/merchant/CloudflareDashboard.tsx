import React from 'react';
import { CloudflareNavbar } from './CloudflareNavbar';
import { CloudflareAgentReadiness } from './CloudflareAgentReadiness';

export const CloudflareDashboard: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full bg-white text-gray-900 overflow-hidden font-sans">
      {/* Cloudflare Top Header */}
      <CloudflareNavbar />

      {/* Main Content: AI Agent Discovery & Registry (Full Width, Decluttered) */}
      <div className="flex-1 flex overflow-hidden bg-white">
        <CloudflareAgentReadiness />
      </div>
    </div>
  );
};
