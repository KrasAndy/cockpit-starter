/**
 * 共享 mock 数据 — 给 7 个 PageTemplate 演示用
 * 类型匹配 @krasandy/react-cockpit-map 的 Marker 接口
 */

import type { Marker, AreaCircle } from '@krasandy/react-cockpit-map';

export const daqingCenter: [number, number] = [46.5897, 125.1038];

export const deviceMarkers: Marker[] = [
  { id: 'D001', kind: 'well', lat: 46.589, lng: 125.103, name: '中一联合站', type: 'normal', iconKind: 'well', status: 'online' } as Marker,
  { id: 'D002', kind: 'pump', lat: 46.610, lng: 125.120, name: '北二注水站', type: 'normal', iconKind: 'pump', status: 'online' } as Marker,
  { id: 'D003', kind: 'well', lat: 46.560, lng: 125.090, name: '南三采油站', type: 'alert', iconKind: 'well', status: 'warning' } as Marker,
  { id: 'D004', kind: 'station', lat: 46.595, lng: 125.080, name: '西四集输站', type: 'normal', iconKind: 'station', status: 'online' } as Marker,
  { id: 'D005', kind: 'factory', lat: 46.580, lng: 125.130, name: '东五处理厂', type: 'normal', iconKind: 'storage', status: 'online' } as Marker,
  { id: 'D006', kind: 'station', lat: 46.602, lng: 125.105, name: '中心 6 号站', type: 'offline', iconKind: 'station', status: 'offline' } as Marker,
  { id: 'D007', kind: 'checkpoint', lat: 46.585, lng: 125.115, name: '中部巡检点', type: 'person', iconKind: 'handheld', status: 'online' } as Marker,
];

export const sampleTrack: [number, number][] = Array.from({ length: 30 }, (_, i) => [
  46.589 + Math.sin(i / 5) * 0.01,
  125.103 + Math.cos(i / 5) * 0.01,
]);

export const sampleAreaCircles: AreaCircle[] = [
  { lat: 46.589, lng: 125.103, radius: 500, label: '中心区', color: '#00d4ff' },
  { lat: 46.610, lng: 125.120, radius: 300, label: '北部', color: '#00ff88' },
];

export const dataTableMock = [
  { id: '1', name: '设备 A', status: 'online', value: 92, updatedAt: '2026-08-21 10:00' },
  { id: '2', name: '设备 B', status: 'warning', value: 78, updatedAt: '2026-08-21 10:05' },
  { id: '3', name: '设备 C', status: 'online', value: 88, updatedAt: '2026-08-21 10:10' },
  { id: '4', name: '设备 D', status: 'offline', value: 0, updatedAt: '2026-08-21 09:30' },
  { id: '5', name: '设备 E', status: 'online', value: 95, updatedAt: '2026-08-21 10:15' },
];