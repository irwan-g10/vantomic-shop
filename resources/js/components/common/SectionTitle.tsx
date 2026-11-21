import React from "react";

export default function SectionTitle({ title = "", description = "" }) {
    return (
        <div className="flex flex-col items-center my-10 gap-2 ">
            <div className="flex items-center gap-5">
                <div className="w-30 h-1 bg-slate-950"></div>
                <h2 className="text-2xl font-bold">{title}</h2>
                <div className="w-30 h-1 bg-slate-950"></div>
            </div>
            {description && <p className="">{description}</p>}
        </div>
    );
}
