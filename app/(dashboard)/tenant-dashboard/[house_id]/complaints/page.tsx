import { Suspense } from "react";
import ViewComplaints from "./ViewComplaints";

export default async function ComplaintsPage({
    params,
}: {
    params: Promise<{ house_id: string }>;
}) {

    const { house_id } = await params;

    return <ViewComplaints houseId={house_id} />;
}
