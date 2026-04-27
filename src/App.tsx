/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header, KPIStrip } from './components/layout/Header';
import { PortfolioHorizon } from './components/views/PortfolioHorizon';
import { ReplacementRatio } from './components/views/ReplacementRatio';
import { LaunchCohorts } from './components/views/LaunchCohorts';
import { SGAEfficiency } from './components/views/SGAEfficiency';
import { MarketAccess } from './components/views/MarketAccess';
import { ReallocationLab } from './components/views/ReallocationLab';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeView, setActiveView] = useState('horizon');

  const renderView = () => {
    switch (activeView) {
      case 'horizon': return <PortfolioHorizon />;
      case 'ratio': return <ReplacementRatio />;
      case 'cohorts': return <LaunchCohorts />;
      case 'efficiency': return <SGAEfficiency />;
      case 'friction': return <MarketAccess />;
      case 'lab': return <ReallocationLab />;
      default: return <PortfolioHorizon />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <Header />
      <KPIStrip />
      
      <main className="ml-64 flex-1 p-8 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="max-w-7xl mx-auto"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

