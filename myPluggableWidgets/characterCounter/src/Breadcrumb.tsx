import { ReactElement, createElement, useRef, useEffect, useState } from "react";
import { BreadcrumbContainerProps } from "../typings/BreadcrumbProps";
import "./ui/Breadcrumb.css";

export function Breadcrumb({ content }: BreadcrumbContainerProps): ReactElement {
    const containerRef = useRef<HTMLDivElement>(null);
    const [text, setText] = useState("");

    // Render the character counter
    return (
        <div className="character_counter">
            <span>
                <textarea id="text-breadcrumb"></textarea>
            </span>
        </div>
    );
}
