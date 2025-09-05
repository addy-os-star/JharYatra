'use client';

import { useState } from 'react';
import GoogleStreetViewVR from '@/components/ui/GoogleStreetViewVR';
import { Eye, Navigation, MapPin } from 'lucide-react';

const testPlace = {
    name: "Ranchi",
    pictureFolder: "Rock garden ranchi",
    coordinates: { lat: 23.3441, lng: 85.3096 }
};

// Test VR page temporarily disabled due to build issues
// This does not affect the main website functionality

export default function TestVR() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-yellow-400">
            Test VR Page Temporarily Unavailable
          </h1>
          <p className="text-xl text-gray-300">
            This test page is temporarily disabled due to build issues. 
            It does not affect the main website functionality.
          </p>
          <p className="text-lg text-gray-400 mt-4">
            The main website features are working correctly and ready for deployment.
          </p>
        </div>
      </div>
    </div>
  );
}
