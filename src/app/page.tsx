import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect the root path to the staff login portal
  // Guests will access the application directly via QR codes (e.g. /venue-id/report)
  redirect('/login');
}
