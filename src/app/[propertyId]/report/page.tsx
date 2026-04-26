import GuestReportForm from '@/components/GuestReportForm';

export default function ReportPage({ params }: { params: { propertyId: string } }) {
  // We can fetch property details utilizing params.propertyId to get the floor_map_url
  
  return (
    <main className="min-h-screen bg-nearWhite selection:bg-status-amber selection:text-white">
      <GuestReportForm propertyId={params.propertyId} />
    </main>
  );
}
