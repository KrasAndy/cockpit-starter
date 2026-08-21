import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './components/AppShell/AppShell';
import { GISTemplate } from './pages/GIS';
import { BigScreenTemplate } from './pages/BigScreen';
import { PersonnelRealtimeTemplate } from './pages/PersonnelRealtime';
import { TrackPlaybackTemplate } from './pages/TrackPlayback';
import { LocationOverviewTemplate } from './pages/LocationOverview';
import { DeviceDetailTemplate } from './pages/DeviceDetail';
import { PipelineMapTemplate } from './pages/PipelineMap';

export function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/gis" replace />} />
        <Route path="/gis" element={<GISTemplate />} />
        <Route path="/bigscreen" element={<BigScreenTemplate />} />
        <Route path="/personnel-realtime" element={<PersonnelRealtimeTemplate />} />
        <Route path="/track-playback" element={<TrackPlaybackTemplate />} />
        <Route path="/location-overview" element={<LocationOverviewTemplate />} />
        <Route path="/device-detail" element={<DeviceDetailTemplate />} />
        <Route path="/pipeline-map" element={<PipelineMapTemplate />} />
      </Routes>
    </AppShell>
  );
}