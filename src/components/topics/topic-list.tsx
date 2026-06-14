'use client';

import { Chip, Separator } from '@heroui/react'
import Link from 'next/link';
import paths from '@/paths';

interface Topic {
  id: string;
  slug: string;
}

export default function TopicList({ topics }: { topics: Topic[]}) {
    const renderedTopics = topics.map((topic) => {
        return (
            <div key={topic.id}>
                <Link href={paths.topicShow(topic.slug)}>
                    <Chip color='warning' variant='primary'>
                        {topic.slug}
                    </Chip>
                </Link>
            </div>
        );
    });

    return (
        <>
            <Separator className="my-2" />
            <h3 className="text-lg">Topics</h3>
            <div className='flex flex-row flex-wrap gap-2'>{renderedTopics}</div>
        </>
    )
}