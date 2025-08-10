type GenericSelectProps = {
    firstOption?: string,
    options: string[],
    filterFunction: (filterParam: string) => void
}

function GenericSelect({ firstOption, options, filterFunction }: GenericSelectProps) {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        filterFunction(event.target.value)
    }
    return (
        <select onChange={handleChange} className="border border-gray-300 bg-gray-200 px-3.5 py-2 rounded-lg hover:bg-gray-300 transition-colors duration-200 cursor-pointer">
            {
                firstOption && <option value={firstOption}>{firstOption}</option>
            }
            {
                options.map((option) => (
                    <option key={option} value={option}>{option.charAt(0).toLocaleUpperCase() + option.slice(1)}</option>
                ))
            }
        </select>
    );
}

export default GenericSelect;