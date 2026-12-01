import React from 'react';
import { CheckCircle2, Clock, PlusCircle, Truck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ActivityItem } from '@/types/listing';

export function ActivityList({ activities }: { activities: ActivityItem[] }) {
    const getIcon = (type: ActivityItem['type']) => {
        switch (type) {
            case 'completed':
                return <CheckCircle2 className="h-4 w-4 text-emerald-700" />;
            case 'created':
                return <PlusCircle className="h-4 w-4 text-teal-700" />;
            case 'requested':
                return <Truck className="h-4 w-4 text-amber-700" />;
            case 'confirmed':
                return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
        }
    };

    return (
        <Card className="p-6">
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
                <p className="text-xs text-gray-500">
                    Real-time campus surplus & pickup updates
                </p>
            </div>

            <ul className="space-y-4">
                {activities.slice(0, 6).map((activity) => (
                    <li key={activity.id} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-50 border border-gray-100">
                            {getIcon(activity.type)}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-800">
                                {activity.message}
                            </p>
                            <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-gray-400">
                                <Clock className="h-3 w-3" />
                                {activity.timestamp}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </Card>
    );
}