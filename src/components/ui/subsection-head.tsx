import type { ReactNode } from "react";

/** Title a group inside a section: a pixel heading, a hairline and an optional note. */
export function SubsectionHead({ title, note }: { title: string; note?: ReactNode }) {
    return (
        <div className="subsection-head">
            <h3>{title}</h3>
            <span className="subsection-rule" aria-hidden="true" />
            {note && <span className="subsection-note">{note}</span>}
        </div>
    );
}
