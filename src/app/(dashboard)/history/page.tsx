
'use client';

import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, Search, Calendar, MapPin, Wind, Car } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function HistoryPage() {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (auth.currentUser) {
        const q = query(
          collection(db, "accident_predictions"),
          where("userId", "==", auth.currentUser.uid),
          orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const preds = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPredictions(preds);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Prediction History</h1>
          <p className="text-muted-foreground text-lg">Review all your past accident severity analysis reports.</p>
        </div>
      </div>

      <Card className="border-none shadow-xl shadow-slate-200">
        <CardHeader>
          <CardTitle>All Records</CardTitle>
          <CardDescription>Detailed log of your submitted parameters and AI predictions.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-muted-foreground animate-pulse">
              <ShieldAlert className="w-12 h-12 mb-4" />
              <p>Fetching your data records...</p>
            </div>
          ) : predictions.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[180px]">Date & Time</TableHead>
                    <TableHead>Location & Cause</TableHead>
                    <TableHead>Environment</TableHead>
                    <TableHead>Vehicle</TableHead>
                    <TableHead className="text-right">Severity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {predictions.map((pred) => (
                    <TableRow key={pred.id} className="group cursor-default">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="font-bold">{pred.createdAt ? format(pred.createdAt.toDate(), 'MMM dd, yyyy') : 'Recently'}</p>
                            <p className="text-xs text-muted-foreground">{pred.createdAt ? format(pred.createdAt.toDate(), 'HH:mm') : ''}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-primary" />
                            <span className="font-medium">{pred.ruralUrban} Area</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{pred.cause}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Wind className="w-3.5 h-3.5 text-accent" />
                            <span className="text-sm font-medium">{pred.weatherCondition}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{pred.roadCondition} Road</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <Car className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="text-sm">{pred.vehicleResponsible}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className={cn(
                          "px-3 py-1 font-bold",
                          pred.predictedSeverity === 'Severe' ? 'border-red-500 text-red-600 bg-red-50' :
                          pred.predictedSeverity === 'Moderate' ? 'border-amber-500 text-amber-600 bg-amber-50' :
                          'border-green-500 text-green-600 bg-green-50'
                        )}>
                          {pred.predictedSeverity}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-24 space-y-4">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                <Search className="text-muted-foreground w-8 h-8" />
              </div>
              <p className="font-medium text-muted-foreground">No prediction history found.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
