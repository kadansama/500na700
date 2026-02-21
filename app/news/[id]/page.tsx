import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getNewsById, getNewsData } from "./data";
import { NewsCard } from "./newsCard";
import { Footer } from "@/app/components/footer/footer";

export const revalidate = 60; // ISR: переген через 60 секунд

export async function generateStaticParams() {
    const newsData = getNewsData();
    return newsData.map((item) => ({
        id: item.id.toString(),
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const resolvedParams = await params;
    const newsItem = getNewsById(resolvedParams.id);

    if (!newsItem) {
        return {};
    }

    return {
        title: newsItem.heading,
        description: newsItem.info.slice(0, 160),
    };
}

export default async function NewsPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
    const resolvedParams = await params;

    const newsItem = getNewsById(resolvedParams.id);

    if (!newsItem) {
        notFound();
    }

    return (
            <div>
                <NewsCard data={newsItem} />
                <Footer/>
            </div>
    );
}
