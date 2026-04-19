

const Th = ({ children, style }) => {
    return (
        <th scope="col" className={"px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider " + style}>
            <div className="flex items-center gap-x-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-gray-800">
                    {children}
                </span>
            </div>
        </th>

    );
}

export default Th;