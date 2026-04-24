import { NextResponse } from 'next/server';
import { XMLParser } from 'fast-xml-parser';

type FeedText = string | { content?: string };

type FeedItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  description?: FeedText;
  'content:encoded'?: FeedText;
};

function getFeedText(value: FeedText | undefined) {
  return typeof value === 'string' ? value : value?.content;
}

export async function GET() {
  try {
    const response = await fetch('https://maisvip.com.br/categoria/expoinox/feed/gn', {
      cache: 'no-store',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch RSS feed');
    }

    const xmlData = await response.text();
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_",
      cdataPropName: "content"
    });
    const jsonObj = parser.parse(xmlData);

    const feedItems = Array.isArray(jsonObj.rss?.channel?.item)
      ? (jsonObj.rss.channel.item as FeedItem[])
      : [];

    const items = feedItems.map((item) => {
      let imageUrl = '/placeholder-news.jpg';

      // Extract image from content:encoded
      // The parser puts CDATA content into a property named 'content' (or whatever cdataPropName is set to)
      // But fast-xml-parser behavior with CDATA can be tricky depending on config.
      // Let's check how it parses 'content:encoded'. Usually it's just a string if not configured otherwise.
      // Based on previous debug, it was just a string.

      const htmlContent = getFeedText(item['content:encoded']);
      if (htmlContent) {
        const imgMatch = htmlContent.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch) {
          imageUrl = imgMatch[1];
        }
      }

      const descriptionContent = getFeedText(item.description);
      const description = descriptionContent
        ? `${descriptionContent.replace(/<[^>]*>/g, '').slice(0, 150)}...`
        : '';

      return {
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        image: imageUrl,
        description,
      };
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 });
  }
}
