
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ShieldAlert, BarChart3, Clock, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-accident-analysis');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className="px-6 lg:px-12 h-20 flex items-center justify-between border-b bg-white">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <ShieldAlert className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-primary">Sentinel Predict</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#about" className="hover:text-primary transition-colors">About</Link>
          <Link href="/login" className="hover:text-primary transition-colors">Login</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild variant="outline">
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 px-6 lg:px-12 overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 relative z-10">
              <h1 className="text-5xl lg:text-7xl font-bold font-headline leading-tight tracking-tighter">
                Predict Accident <span className="text-primary">Severity</span> with AI precision.
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Advanced machine learning system designed to analyze road conditions, weather, and traffic data to predict the outcome of incidents before they occur.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 text-lg rounded-xl shadow-lg shadow-primary/20" asChild>
                  <Link href="/register">Start Prediction Now</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl" asChild>
                  <Link href="/login">View History</Link>
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user-${i}/40/40`} alt="User" />
                    </div>
                  ))}
                </div>
                <p className="text-sm font-medium">Trusted by 2,000+ safety officers</p>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint={heroImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold font-headline lg:text-5xl">Engineered for Accuracy</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Our multi-layered prediction engine uses historical data and real-time environmental factors.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: BarChart3, title: "ML-Driven Analytics", desc: "Utilizing Random Forest algorithms for high-precision severity forecasting." },
                { icon: ShieldAlert, title: "Safety Priority", desc: "Helping emergency services prioritize resources based on incident intensity." },
                { icon: Clock, title: "Real-time Processing", desc: "Get instant predictions and explanations for any road accident scenario." },
                { icon: Users, title: "Admin Controls", desc: "Comprehensive dashboard for managing users and reviewing system predictions." },
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-2xl border bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-white border flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 lg:px-12 border-t bg-slate-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-primary w-6 h-6" />
            <span className="text-xl font-bold">Sentinel Predict</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2024 Sentinel Predict. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
