import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Heart, Sparkles, Coffee } from 'lucide-react';
import { useState } from 'react';

export const App = () => {
    const [clickCount, setClickCount] = useState(0);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
            <Card className="w-full max-w-md shadow-xl">
                <CardHeader className="text-center space-y-4">
                    <div className="flex justify-center space-x-2">
                        <Sparkles className="h-8 w-8 text-yellow-500 animate-pulse" />
                        <Heart className="h-8 w-8 text-red-500 animate-bounce" />
                        <Coffee className="h-8 w-8 text-amber-600 animate-pulse" />
                    </div>
                    <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Hello World!
                    </CardTitle>
                    <CardDescription className="text-lg">
                        Welcome to your React + Vite application
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-center space-y-4">
                        <p className="text-muted-foreground">
                            This is a simple Hello World app built with modern technologies:
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                            <Badge variant="secondary">React 19</Badge>
                            <Badge variant="secondary">TypeScript</Badge>
                            <Badge variant="secondary">Vite</Badge>
                            <Badge variant="secondary">Tailwind CSS</Badge>
                            <Badge variant="secondary">shadcn/ui</Badge>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-2">
                                Click counter: <span className="font-semibold">{clickCount}</span>
                            </p>
                            <Button 
                                onClick={() => setClickCount(prev => prev + 1)}
                                className="w-full"
                                size="lg"
                            >
                                Click me! ✨
                            </Button>
                        </div>
                        
                        {clickCount > 0 && (
                            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                                <p className="text-green-800 dark:text-green-200">
                                    {clickCount === 1 
                                        ? "Great! You clicked the button!" 
                                        : `Awesome! You've clicked ${clickCount} times! 🎉`
                                    }
                                </p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
