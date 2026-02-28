
'use client';

import { useState } from 'react';
import { auth } from '@/lib/firebase';
import { submitPrediction } from '@/app/actions/prediction-actions';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const AREA_TYPES = ['Urban', 'Rural'];
const CAUSES = ['Overspeeding', 'Driver Distraction', 'Drunken Driving', 'Brake Failure', 'Overtaking', 'Fatigue'];
const ROAD_FEATURES = ['Straight Road', 'Junction', 'Curve', 'Bridge', 'Tunnel', 'Roundabout'];
const ROAD_CONDITIONS = ['Dry', 'Wet', 'Icy', 'Under Construction', 'Damaged'];
const WEATHER_CONDITIONS = ['Clear', 'Rainy', 'Foggy', 'Snowy', 'Windy'];
const VEHICLE_TYPES = ['Car', 'Motorcycle', 'Bus', 'Truck', 'Auto-Rickshaw', 'Bicycle'];

export default function PredictionPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    ruralUrban: 'Urban' as 'Urban' | 'Rural',
    cause: '',
    roadFeature: '',
    roadCondition: '',
    weatherCondition: '',
    vehicleResponsible: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    if (Object.values(formData).some(val => val === '')) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill in all the accident details." });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await submitPrediction({
        ...formData,
        userId: auth.currentUser.uid
      });

      if (response.success) {
        setResult(response);
        toast({ title: "Analysis complete", description: "Severity has been successfully predicted." });
      } else {
        toast({ variant: "destructive", title: "Error", description: response.error });
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to process prediction." });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setFormData({
      ruralUrban: 'Urban',
      cause: '',
      roadFeature: '',
      roadCondition: '',
      weatherCondition: '',
      vehicleResponsible: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Accident Severity Prediction</h1>
        <p className="text-muted-foreground">Input the environmental and vehicle factors to estimate incident severity.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <Card className={cn("border-none shadow-xl shadow-slate-200 lg:col-span-3 transition-all", result ? "opacity-50 pointer-events-none grayscale" : "")}>
          <CardHeader>
            <CardTitle>Incident Parameters</CardTitle>
            <CardDescription>Fill out the form based on observed or hypothetical scenario data.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Area Type</Label>
                  <Select onValueChange={(val) => setFormData({ ...formData, ruralUrban: val as any })} defaultValue={formData.ruralUrban}>
                    <SelectTrigger><SelectValue placeholder="Select Area" /></SelectTrigger>
                    <SelectContent>
                      {AREA_TYPES.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Cause of Accident</Label>
                  <Select onValueChange={(val) => setFormData({ ...formData, cause: val })}>
                    <SelectTrigger><SelectValue placeholder="Select Cause" /></SelectTrigger>
                    <SelectContent>
                      {CAUSES.map(cause => <SelectItem key={cause} value={cause}>{cause}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Road Feature</Label>
                  <Select onValueChange={(val) => setFormData({ ...formData, roadFeature: val })}>
                    <SelectTrigger><SelectValue placeholder="Select Road Feature" /></SelectTrigger>
                    <SelectContent>
                      {ROAD_FEATURES.map(feat => <SelectItem key={feat} value={feat}>{feat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Road Condition</Label>
                  <Select onValueChange={(val) => setFormData({ ...formData, roadCondition: val })}>
                    <SelectTrigger><SelectValue placeholder="Select Road Condition" /></SelectTrigger>
                    <SelectContent>
                      {ROAD_CONDITIONS.map(cond => <SelectItem key={cond} value={cond}>{cond}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Weather Condition</Label>
                  <Select onValueChange={(val) => setFormData({ ...formData, weatherCondition: val })}>
                    <SelectTrigger><SelectValue placeholder="Select Weather" /></SelectTrigger>
                    <SelectContent>
                      {WEATHER_CONDITIONS.map(cond => <SelectItem key={cond} value={cond}>{cond}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Vehicle Primarily Responsible</Label>
                  <Select onValueChange={(val) => setFormData({ ...formData, vehicleResponsible: val })}>
                    <SelectTrigger><SelectValue placeholder="Select Vehicle" /></SelectTrigger>
                    <SelectContent>
                      {VEHICLE_TYPES.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button type="submit" className="w-full h-12 text-md" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
                Analyze Severity
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {!result && !loading && (
            <div className="bg-slate-50 border border-dashed rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Sparkles className="text-muted-foreground w-8 h-8" />
              </div>
              <div className="space-y-2">
                <p className="font-bold text-lg">Awaiting Analysis</p>
                <p className="text-sm text-muted-foreground">Fill in the incident parameters and click "Analyze Severity" to see results.</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl p-8 h-full shadow-lg flex flex-col items-center justify-center text-center space-y-6">
              <div className="relative">
                <Loader2 className="w-20 h-20 text-primary animate-spin" />
                <ShieldAlert className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary w-8 h-8" />
              </div>
              <div className="space-y-2">
                <p className="font-bold text-xl">Processing Data...</p>
                <p className="text-sm text-muted-foreground">Our AI model is calculating risk factors and severity scores.</p>
              </div>
            </div>
          )}

          {result && (
            <Card className="border-none shadow-2xl shadow-primary/20 bg-white animate-in zoom-in-95">
              <CardHeader className="text-center">
                <div className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4",
                  result.severity === 'Severe' ? 'bg-red-100 text-red-600' :
                  result.severity === 'Moderate' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                )}>
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <CardTitle className="text-2xl font-bold">Prediction Result</CardTitle>
                <CardDescription>Generated by Sentinel Predict Engine</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Severity Level</p>
                  <p className={cn(
                    "text-5xl font-black mt-2",
                    result.severity === 'Severe' ? 'text-red-600' :
                    result.severity === 'Moderate' ? 'text-amber-600' : 'text-green-600'
                  )}>
                    {result.severity}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 border">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase">AI Explanation</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 italic">
                    "{result.explanation}"
                  </p>
                </div>

                <Button variant="outline" className="w-full" onClick={resetForm}>
                  Start New Prediction
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
