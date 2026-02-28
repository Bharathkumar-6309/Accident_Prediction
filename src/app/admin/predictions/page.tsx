
'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, deleteDoc, doc, orderBy, query } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Trash2, AlertTriangle, Loader2, ShieldAlert } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function AdminPredictionsPage() {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchPredictions = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "accident_predictions"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const predList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPredictions(predList);
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to fetch predictions." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPredictions();
  }, []);

  const handleDelete = async (predId: string) => {
    if (!confirm("Are you sure you want to delete this prediction record?")) return;

    try {
      await deleteDoc(doc(db, "accident_predictions", predId));
      setPredictions(predictions.filter(p => p.id !== predId));
      toast({ title: "Record deleted", description: "The prediction record has been removed." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to delete record." });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Accident Predictions Data</h1>
        <Button onClick={fetchPredictions} variant="outline">Refresh List</Button>
      </div>

      <Card className="border-none shadow-xl">
        <CardHeader>
          <CardTitle>Global Prediction Logs</CardTitle>
          <CardDescription>Comprehensive view of all severity analyses conducted by system users.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-muted-foreground animate-pulse">
              <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
              <p>Scanning prediction database...</p>
            </div>
          ) : predictions.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Environment</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {predictions.map((pred) => (
                    <TableRow key={pred.id}>
                      <TableCell className="text-sm">
                        <p className="font-bold">{pred.createdAt ? format(pred.createdAt.toDate(), 'MMM dd, yyyy') : 'Recent'}</p>
                        <p className="text-xs text-muted-foreground">{pred.createdAt ? format(pred.createdAt.toDate(), 'HH:mm') : ''}</p>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{pred.cause}</p>
                          <p className="text-xs text-muted-foreground">{pred.ruralUrban} • {pred.vehicleResponsible}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">{pred.weatherCondition}</p>
                        <p className="text-xs text-muted-foreground">{pred.roadCondition} road</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(
                          "px-2 py-0.5 font-bold",
                          pred.predictedSeverity === 'Severe' ? 'border-red-500 text-red-600 bg-red-50' :
                          pred.predictedSeverity === 'Moderate' ? 'border-amber-500 text-amber-600 bg-amber-50' :
                          'border-green-500 text-green-600 bg-green-50'
                        )}>
                          {pred.predictedSeverity}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(pred.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-20 text-muted-foreground">
              <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>No predictions recorded yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
