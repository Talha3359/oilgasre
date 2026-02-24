import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';
import { Session } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import DashboardClient from './DashboardClient';
import { marketSnapshots } from '@/lib/mock-data';
import { mockArticles } from '@/lib/data';

export const metadata = {
  title: 'Dashboard - OilGasRE',
  description: 'Your personal energy intelligence dashboard',
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions as any) as Session | null;

  if (!session || !session.user) {
    redirect('/login');
  }

  const savedArticles = mockArticles.slice(0, 3);

  return <DashboardClient user={session!.user} savedArticles={savedArticles} marketSnapshots={marketSnapshots} />;
}
