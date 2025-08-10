import { FaSpinner } from "react-icons/fa6";

type LoadingSpinnerProps = {
    message?: string,
    color?: string
}

function LoadingSpinner({ message, color }: LoadingSpinnerProps) {
    return (
        <div className={`flex flex-col justify-center items-center text-center ${color ? color : "text-gray-600`"}`}>
            <FaSpinner className="animate-spin text-xl" />
            <p className="text-sm font-medium mt-2">{message}</p>
        </div>
    );
}

export default LoadingSpinner;