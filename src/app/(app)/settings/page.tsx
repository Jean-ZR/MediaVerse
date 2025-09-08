
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Headphones, Music, Video, Zap } from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    backgroundPlayback: false,
    playVideoAsMusic: true,
    volume: 75,
    audioOutput: 'default',
  });
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);

  useEffect(() => {
    const getAudioDevices = async () => {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
          const devices = await navigator.mediaDevices.enumerateDevices();
          const audioOutputDevices = devices.filter(device => device.kind === 'audiooutput');
          setAudioDevices(audioOutputDevices);
        }
      } catch (error) {
        console.error("Error enumerating audio devices:", error);
      }
    };

    getAudioDevices();
    navigator.mediaDevices?.addEventListener('devicechange', getAudioDevices);

    return () => {
      navigator.mediaDevices?.removeEventListener('devicechange', getAudioDevices);
    };
  }, []);

  const handleSettingChange = (key: keyof typeof settings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Ajustes</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Zap className="h-6 w-6" />
            <div>
              <CardTitle>Reproducción</CardTitle>
              <CardDescription>Ajustes relacionados con la reproducción de medios.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="background-playback" className="flex flex-col space-y-1">
                <span>Reproducción en segundo plano</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Permitir que el audio continúe cuando la app no está activa.
                </span>
              </Label>
              <Switch
                id="background-playback"
                checked={settings.backgroundPlayback}
                onCheckedChange={(value) => handleSettingChange('backgroundPlayback', value)}
              />
            </div>
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="video-as-music" className="flex flex-col space-y-1">
                <span>Reproducir video como música</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Escucha solo el audio de los archivos de video.
                </span>
              </Label>
              <Switch
                id="video-as-music"
                checked={settings.playVideoAsMusic}
                onCheckedChange={(value) => handleSettingChange('playVideoAsMusic', value)}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
             <Headphones className="h-6 w-6" />
             <div>
              <CardTitle>Audio</CardTitle>
              <CardDescription>Controla la salida de audio y el volumen.</CardDescription>
             </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="volume">Volumen</Label>
              <div className="flex items-center gap-4">
                <Music className="h-5 w-5 text-muted-foreground" />
                <Slider
                  id="volume"
                  min={0}
                  max={100}
                  step={1}
                  value={[settings.volume]}
                  onValueChange={(value) => handleSettingChange('volume', value[0])}
                />
                <span className="text-sm font-medium w-12 text-right">{settings.volume}%</span>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="audio-output">Salida de audio</Label>
              <Select
                value={settings.audioOutput}
                onValueChange={(value) => handleSettingChange('audioOutput', value)}
              >
                <SelectTrigger id="audio-output">
                  <SelectValue placeholder="Seleccionar dispositivo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Por defecto del sistema</SelectItem>
                  {audioDevices
                    .filter(device => device.deviceId) // Filter out devices with empty deviceId
                    .map(device => (
                    <SelectItem key={device.deviceId} value={device.deviceId}>
                      {device.label || `Dispositivo ${audioDevices.indexOf(device) + 1}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
