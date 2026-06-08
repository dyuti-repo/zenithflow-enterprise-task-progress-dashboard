import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Construction, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
interface ComingSoonPageProps {
  title?: string;
}
export function ComingSoonPage({ title = "Module" }: ComingSoonPageProps) {
  return (
    <AppLayout container>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 mb-4"
        >
          <Construction className="h-16 w-16 text-indigo-500" />
        </motion.div>
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight">{title} <span className="text-gradient">Coming Soon</span></h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            We're currently building out this module to provide you with deeper enterprise insights.
          </p>
        </div>
        <div className="pt-8">
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}