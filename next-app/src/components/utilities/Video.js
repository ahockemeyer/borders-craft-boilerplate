export default function Video({
  video,
  autoplay = false,
  loop = autoplay,
  muted = autoplay,
  controls = !autoplay,
  ...props
}) {
  if (video?.length === 1) {
    video = video?.[0];
  }

  if (!isVideo(video)) {
    return null;
  }

  return (
    <video
      src={video.url}
      preload="metadata"
      autoPlay={autoplay}
      loop={loop}
      muted={muted}
      controls={controls}
      {...props}
    >
      <source src={video.url} type={video.mimeType} />
    </video>
  );
}

export function isVideo(video) {
  if (video?.length === 1) {
    video = video?.[0];
  }

  if (video?.kind === "video" && video?.url && video?.mimeType) {
    return true;
  }

  return false;
}
