import { Suspense } from "react";
import ViewComplaints from "./ViewComplaints";

type ComplaintsPageProps = {
    params: Promise<{ house_id: string }>;
};

async function ComplaintsContent({ params }: ComplaintsPageProps) {
    const { house_id } = await params;
    return <ViewComplaints houseId={house_id} />;
}

export default function ComplaintsPage({ params }: ComplaintsPageProps) {
    return (
        <Suspense fallback={<p className="p-8">Loading complaints...</p>}>
            <ComplaintsContent params={params} />
        </Suspense>
    );
}

// the above allows for the house_id to not be hardcoded within the code.