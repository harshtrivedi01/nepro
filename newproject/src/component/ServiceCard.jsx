import React from "react";

export default function ServiceCard({
    icon,
    title,
    shortText,
    fullText,
    expanded,
    onToggle,
    className
}) {
    return (
        <div className={className}>


            {icon && (
                <div className="">
                    <img src={icon} className="" alt="icon" />
                </div>
            )}

            <div className="right">


                {title && <h3>{title}</h3>}


                {(shortText || fullText) && (
                    <p>{expanded ? fullText : shortText}</p>
                )}


                {fullText && shortText && (
                    <span className="toggle" onClick={onToggle}>
                        {expanded ? "Read Less" : "Read More"}
                    </span>
                )}
            </div>

        </div>
    );
}
