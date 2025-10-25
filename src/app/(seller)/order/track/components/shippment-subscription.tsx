import { sellerRoutes } from "@/config/routes";
import cn from "@/utils/class-names";
import Link from "next/link";
import { Button } from '@/components/ui/button';

export function ShipmentSubscription({ className }: { className?: string }) {
    return (
        <div className={cn(className)}>
            <Link href={sellerRoutes.orders}>
                <Button
                    type="submit"
                    color="info"
                    className={cn(
                        'w-full flex-shrink-0 bg-gray-900 dark:text-gray-0',
                        'w-full max-w-xl'
                    )}
                    size="lg"
                >
                    Go Back To Orders
                </Button>
            </Link>
        </div>
    );
}