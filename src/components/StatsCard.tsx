import type { DashboardStats } from "../features/products/types";


function StatsCard(props: DashboardStats) {
    return (
        <article className="bg-white p-6 rounded-lg shadow-sm flex items-center space-x-4">
            <figure className={`rounded-full p-3 ${props.bgColor}`}>
                <props.icon className={`text-xl ${props.iconColor}`} />
            </figure>
            <div className="space-y-2">
                <p className="text-gray-600 font-medium capitalize text-sm">{props.title}</p>
                <p className="text-2xl font-bold text-gray-900 break-all">{props.title === "Total Value" ? "$" + props.value.toFixed(2) : props.value}</p>
            </div>
        </article>
    );
}

export default StatsCard;