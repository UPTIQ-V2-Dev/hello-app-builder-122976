import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LogOut, User, Mail, Shield, Calendar, Loader2 } from 'lucide-react';
import { authService } from '@/services/auth';
import { getStoredUser, clearAuthData } from '@/lib/api';

export const DashboardPage = () => {
    const navigate = useNavigate();
    const user = getStoredUser();

    const logoutMutation = useMutation({
        mutationFn: () => authService.logout(),
        onSuccess: () => {
            navigate('/login', { replace: true });
        },
        onError: () => {
            // Even if logout fails on server, clear local auth data
            clearAuthData();
            navigate('/login', { replace: true });
        },
    });

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    if (!user) {
        navigate('/login', { replace: true });
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
            <div className="container mx-auto p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
                        <p className="text-muted-foreground">Welcome back, {user.name || user.email}!</p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={handleLogout}
                        disabled={logoutMutation.isPending}
                        className="flex items-center gap-2"
                    >
                        {logoutMutation.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <LogOut className="h-4 w-4" />
                        )}
                        Sign Out
                    </Button>
                </div>

                {/* User Profile Card */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="col-span-full md:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Profile Information
                            </CardTitle>
                            <CardDescription>
                                Your account details and settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Mail className="h-4 w-4" />
                                        Email
                                    </div>
                                    <p className="text-muted-foreground">{user.email}</p>
                                </div>
                                
                                {user.name && (
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                            <User className="h-4 w-4" />
                                            Name
                                        </div>
                                        <p className="text-muted-foreground">{user.name}</p>
                                    </div>
                                )}
                                
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Shield className="h-4 w-4" />
                                        Role
                                    </div>
                                    <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                                        {user.role}
                                    </Badge>
                                </div>
                                
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Calendar className="h-4 w-4" />
                                        Member Since
                                    </div>
                                    <p className="text-muted-foreground">
                                        {new Date(user.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="pt-4 border-t">
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${user.isEmailVerified ? 'bg-green-500' : 'bg-orange-500'}`} />
                                    <span className="text-sm">
                                        Email {user.isEmailVerified ? 'Verified' : 'Not Verified'}
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Stats */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Account Status</CardTitle>
                            <CardDescription>
                                Your account overview
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Account Type</span>
                                    <Badge variant="outline">{user.role}</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Status</span>
                                    <Badge variant="default">Active</Badge>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Email Status</span>
                                    <Badge variant={user.isEmailVerified ? 'default' : 'secondary'}>
                                        {user.isEmailVerified ? 'Verified' : 'Pending'}
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {logoutMutation.error && (
                    <Alert variant="destructive" className="mt-6">
                        <AlertDescription>
                            Failed to logout properly. You have been signed out locally.
                        </AlertDescription>
                    </Alert>
                )}
            </div>
        </div>
    );
};