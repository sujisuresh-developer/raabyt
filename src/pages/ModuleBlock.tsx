type ModuleBlockProps = {
    title: string;
    description: string;
    points: string[];
};

function ModuleBlock({ title, description, points }: ModuleBlockProps) {
    return (
        <div className="grid lg:grid-cols-2 gap-20 items-start">

            {/* TEXT */}
            <div>
                <h2 className="text-3xl font-semibold text-[#4B2142] mb-6">
                    {title}
                </h2>

                <p className="text-[#7F3FBF] mb-8 max-w-md">
                    {description}
                </p>

                <ul className="space-y-3 text-[#4B2142] text-sm">
                    {points.map((point, index) => (
                        <li key={index}>• {point}</li>
                    ))}
                </ul>
            </div>

            {/* VISUAL PLACEHOLDER (OPTIONAL IMAGE LATER) */}
            <div className="h-64 bg-[#D8D7DA] rounded-xl" />

        </div>
    );
}

export default ModuleBlock;
