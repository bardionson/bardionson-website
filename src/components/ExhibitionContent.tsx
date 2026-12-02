import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import type { ExhibitionVideo } from "@/lib/exhibitions";

function headingText(children: ReactNode): string {
    return Children.toArray(children).map(child => {
        if (typeof child === "string" || typeof child === "number") return String(child);
        return isValidElement<{ children?: ReactNode }>(child) ? headingText(child.props.children) : "";
    }).join("");
}

export function ExhibitionContent({ content, title }: { content: string; title: string }) {
    const heading = ({ children }: { children?: ReactNode }) => (
        headingText(children).trim().toLocaleLowerCase() === title.trim().toLocaleLowerCase()
            ? null : <h3>{children}</h3>
    );
    return <div className="prose prose-invert max-w-none prose-a:text-primary hover:prose-a:text-white prose-headings:font-bold prose-img:rounded-xl break-words">
        <ReactMarkdown rehypePlugins={[rehypeRaw]} components={{
            h1: heading, h2: heading, h3: heading,
            img: ({ src, alt }) => <img src={src} alt={alt || `${title} exhibition image`} loading="lazy" decoding="async" className="max-w-full h-auto object-contain" />,
        }}>{content}</ReactMarkdown>
    </div>;
}

export function ExhibitionVideos({ videos }: { videos: ExhibitionVideo[] }) {
    return <>{videos.map(video => <div key={video.src} className="relative w-full my-6 overflow-hidden rounded-xl bg-black" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
        <iframe src={video.src} title={video.title} loading="lazy" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen className="absolute inset-0 w-full h-full border-0" />
    </div>)}</>;
}
