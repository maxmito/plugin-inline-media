import React, { useEffect, useState } from 'react';

interface MediaAttachment {
  sid: string;
  contentType: string;
  filename?: string | null;
  getContentTemporaryUrl: () => PromiseLike<string | null>;
}

interface Props {
  message?: {
    source?: {
      attachedMedia?: MediaAttachment[];
    };
  };
}

const ImagePreview = ({ media }: { media: MediaAttachment }) => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setUrl(null);
    Promise.resolve().then(() => media.getContentTemporaryUrl()).then(
      (mediaUrl) => { if (active) setUrl(mediaUrl); },
      () => { if (active) setUrl(null); }
    );
    return () => { active = false; };
  }, [media]);

  const openImage = async () => {
    const tab = window.open('about:blank', '_blank');
    if (!tab) return;
    tab.opener = null;
    try {
      const freshUrl = await media.getContentTemporaryUrl();
      if (freshUrl && /^https:\/\//i.test(freshUrl)) tab.location.href = freshUrl;
      else tab.close();
    } catch { tab.close(); }
  };

  if (!url || !/^https:\/\//i.test(url)) return null;

  return (
    <div style={{ margin: '8px 0', maxWidth: '100%' }}>
      <button type="button" onClick={openImage}
        aria-label="Open full-size image"
        style={{ padding: 0, border: 0, background: 'transparent', cursor: 'zoom-in', maxWidth: '100%' }}>
        <img src={url} alt={media.filename || 'Image attachment'}
          referrerPolicy="no-referrer"
          onError={() => setUrl(null)}
          style={{ display: 'block', maxWidth: '100%', maxHeight: '280px', borderRadius: '8px', objectFit: 'contain' }} />
      </button>
    </div>
  );
};

const InlineImage = ({ message }: Props) => {
  const images = (message?.source?.attachedMedia || []).filter(
    (media) => /^image\/(jpeg|png|gif|webp|bmp|avif)$/i.test(media.contentType || '')
      && typeof media.getContentTemporaryUrl === 'function'
  );
  if (!images.length) return null;
  return <div>{images.map((media) => <ImagePreview key={media.sid} media={media} />)}</div>;
};

export default InlineImage;
