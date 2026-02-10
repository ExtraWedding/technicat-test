import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/dashboard');
  
  // Kode di bawah ini tidak akan pernah dirender
  return null;
}