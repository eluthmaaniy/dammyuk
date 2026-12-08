import { buyerResults } from '@/data/profile';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id') ?? '';
  const key = request.nextUrl.searchParams.get('key') ?? '';
  const allowed = buyerResults.some((video) => video.id === id && video.key === key);

  if (!allowed) {
    return NextResponse.json({ error: 'Unknown video' }, { status: 404 });
  }

  const upstream = await fetch(
    `https://www.awesomescreenshot.com/api/v1/video/load_video?id=${id}&key=${key}`,
    { next: { revalidate: 60 * 60 * 6 } },
  );

  if (!upstream.ok) {
    return NextResponse.json({ error: 'Video unavailable' }, { status: 502 });
  }

  const payload = await upstream.json();
  const video = payload?.data?.video;

  if (!video?.fileMP4URI) {
    return NextResponse.json({ error: 'Video unavailable' }, { status: 502 });
  }

  return NextResponse.json({
    title: video.title as string,
    src: video.fileMP4URI as string,
    poster: (video.thumbnailURI960 || video.thumbnailURI) as string,
  });
}
