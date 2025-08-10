type GenericBadge = {
    title: string,
    textColor?: string,
    bgColor?: string
}

function GenericBadge({ title, textColor, bgColor }: GenericBadge) {
    return (
        <span className={`px-2 py-1 rounded-full font-medium text-xs ${bgColor ? bgColor : "bg-gray-100 "} ${textColor ? textColor : "text-gray-800"}`}>
            {title}
        </span>
    );
}

export default GenericBadge;