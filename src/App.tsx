/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import JobListings from './components/JobListings';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-[#b6c4ff]/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <JobListings />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
