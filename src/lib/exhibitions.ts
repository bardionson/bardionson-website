import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const exhibitionsDir = path.join(process.cwd(), 'src/content/exhibitions');

export interface ExhibitionVideo {
    src: string;
    title: string;
    width: number;
    height: number;
}

export interface ExhibitionData {
    slug: string;
    title: string;
    year: string;
    image?: string;
    link?: string;
    content: string;
    venue?: string;
    dateStr?: string;
    description?: string;
    // ISO start date at the known precision (year, month, or day).
    startDate?: string;
    videos: ExhibitionVideo[];
    mergedInto?: string;
}

export function getAllExhibitions(): ExhibitionData[] {
    if (!fs.existsSync(exhibitionsDir)) {
        return [];
    }

    const fileNames = fs.readdirSync(exhibitionsDir);

    const exhibitions = fileNames
        .filter((fileName) => fileName.endsWith('.md'))
        .map((fileName) => {
            const slug = fileName.replace(/\.md$/, '');
            const fullPath = path.join(exhibitionsDir, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8');

            const { data, content } = matter(fileContents);

            return {
                slug,
                title: data.title || 'Untitled Exhibition',
                year: data.year ? String(data.year) : '2020',
                image: data.image || '',
                link: data.link || '',
                venue: data.venue || '',
                dateStr: data.dateStr || '',
                description: data.description || '',
                startDate: data.startDate ? String(data.startDate) : undefined,
                videos: data.videos || [],
                mergedInto: data.mergedInto || undefined,
                content,
            };
        });

    return exhibitions.sort((a, b) => {
        return parseInt(b.year || '0') - parseInt(a.year || '0');
    });
}

export function getExhibitionBySlug(slug: string): ExhibitionData | undefined {
    const exhibitions = getAllExhibitions();
    return exhibitions.find((exhibition) => exhibition.slug === slug);
}
