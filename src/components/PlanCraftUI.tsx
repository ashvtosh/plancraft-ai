"use client";

import { useState } from 'react';
import { AIPlan, AppState, PlanStep } from '@/types';
import { getMockAIPlan } from '@/lib/mockAI';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle, Circle, Clipboard, Code, FilePlus, Terminal } from 'lucide-react';

export default function PlanCraftUI() {
  const [prompt, setPrompt] = useState<string>('');
  const [plan, setPlan] = useState<AIPlan | null>(null);
  const [appState, setAppState] = useState<AppState>('idle');

  const handlePlanGeneration = async () => {
    if (!prompt.trim()) return;

    setAppState('planning');
    setPlan(null);

    try {
      const generatedPlan = await getMockAIPlan(prompt);
      setPlan(generatedPlan);
      setAppState('ready');
    } catch (error) {
      console.error("Error generating plan:", error);
      setAppState('error');
    }
  };

  const toggleStepCompletion = (stepId: number) => {
    if (!plan) return;
    const updatedSteps = plan.steps.map(step =>
      step.id === stepId ? { ...step, isCompleted: !step.isCompleted } : step
    );
    setPlan({ ...plan, steps: updatedSteps });
  };
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Add a toast notification here in a real app
  };

  const completedSteps = plan?.steps.filter(step => step.isCompleted).length || 0;
  const totalSteps = plan?.steps.length || 0;
  const progressPercentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  const renderStepContent = (step: PlanStep) => {
    const content = step.details.code || step.details.command || `Create file at: ${step.details.filePath}`;
    return (
      <div className="relative mt-2 p-4 bg-gray-900 rounded-md font-mono text-sm text-gray-300">
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute top-2 right-2 h-7 w-7"
          onClick={() => copyToClipboard(content)}
        >
          <Clipboard className="h-4 w-4" />
        </Button>
        <pre><code>{content}</code></pre>
      </div>
    );
  };
  
  const getStepIcon = (type: PlanStep['type']) => {
    switch(type) {
        case 'file_creation': return <FilePlus className="h-5 w-5 text-sky-400" />;
        case 'code_block': return <Code className="h-5 w-5 text-emerald-400" />;
        case 'command': return <Terminal className="h-5 w-5 text-amber-400" />;
    }
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <Card className="bg-gray-950 border-gray-800">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-white">PlanCraft AI</CardTitle>
          <CardDescription>Enter a high-level goal, and I will generate a step-by-step execution plan.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-6">
            <Input
              type="text"
              placeholder="e.g., Create a React login form component"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handlePlanGeneration()}
              className="bg-gray-900 border-gray-700 text-white focus:ring-sky-500"
              disabled={appState === 'planning'}
            />
            <Button onClick={handlePlanGeneration} disabled={appState === 'planning'}>
              {appState === 'planning' ? 'Planning...' : 'Generate Plan'}
            </Button>
          </div>

          {appState === 'planning' && (
            <div className="space-y-4">
                <Skeleton className="h-8 w-1/2 bg-gray-800" />
                <div className="space-y-3">
                    <Skeleton className="h-12 w-full bg-gray-800" />
                    <Skeleton className="h-12 w-full bg-gray-800" />
                    <Skeleton className="h-12 w-full bg-gray-800" />
                </div>
            </div>
          )}
          
          {appState === 'error' && (
            <p className="text-red-500">Something went wrong. Please try again.</p>
          )}

          {appState === 'ready' && plan && (
            <div>
                <h2 className="text-xl font-semibold text-white mb-2">{plan.title}</h2>
                <div className="flex items-center gap-4 mb-4">
                    <Progress value={progressPercentage} className="w-full bg-gray-800" />
                    <span className="text-sm text-gray-400">{completedSteps} / {totalSteps}</span>
                </div>
                <div className="space-y-3">
                {plan.steps.map(step => (
                    <Card key={step.id} className="bg-gray-900/50 border-gray-800">
                        <CardHeader className="p-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <button onClick={() => toggleStepCompletion(step.id)}>
                                        {step.isCompleted ? <CheckCircle className="h-6 w-6 text-green-500" /> : <Circle className="h-6 w-6 text-gray-600" />}
                                    </button>
                                    <div className="flex items-center gap-3">
                                        {getStepIcon(step.type)}
                                        <span className={`font-medium ${step.isCompleted ? 'line-through text-gray-500' : 'text-white'}`}>
                                            {step.title}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <CardDescription className={`ml-14 mt-1 ${step.isCompleted ? 'text-gray-600' : 'text-gray-400'}`}>
                                {step.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 ml-10">
                            {renderStepContent(step)}
                        </CardContent>
                    </Card>
                ))}
                </div>
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}