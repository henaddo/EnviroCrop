'use client';

import { useUser } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { updateProfile } from 'firebase/auth';
import { useState } from 'react';
import { getAuth } from 'firebase/auth';

export default function ProfilePage() {
  const { user } = useUser();
  const { toast } = useToast();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return names[0].charAt(0) + names[names.length - 1].charAt(0);
    }
    return name.charAt(0);
  };
  
  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const auth = getAuth();
    if (auth.currentUser) {
        try {
            await updateProfile(auth.currentUser, { displayName });
            toast({
                title: 'Profile Updated',
                description: 'Your display name has been successfully updated.',
            });
        } catch (error: any) {
            toast({
                title: 'Error updating profile',
                description: error.message,
                variant: 'destructive'
            })
        } finally {
            setIsSubmitting(false);
        }
    }
  }

  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-full p-4">
        <Card className="w-full max-w-lg">
        <CardHeader>
            <CardTitle>My Profile</CardTitle>
            <CardDescription>View and manage your profile details.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center space-x-4 mb-8">
            <Avatar className="h-24 w-24">
                {user.photoURL ? (
                <AvatarImage src={user.photoURL} alt={user.displayName || 'User'} />
                ) : (
                <AvatarFallback className="text-3xl">
                    {getInitials(user.displayName)}
                </AvatarFallback>
                )}
            </Avatar>
            <div className="space-y-1">
                <h2 className="text-2xl font-bold">{user.displayName || 'No display name'}</h2>
                <p className="text-muted-foreground">{user.email}</p>
            </div>
            </div>
            <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="displayName">Display Name</Label>
                    <Input id="displayName" value={displayName} onChange={e => setDisplayName(e.target.value)} disabled={isSubmitting} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" value={user.email || ''} disabled />
                </div>
                 <Button type="submit" disabled={isSubmitting || displayName === user.displayName}>
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
            </form>
        </CardContent>
        </Card>
    </div>
  );
}
