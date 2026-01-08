import getVideoId from "get-video-id";

const providers = {
  youtube: {
    url: "https://www.youtube.com/embed/",
    allowParams: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
  },
  vimeo: {
    url: "https://player.vimeo.com/video/",
    allowParams: "autoplay; fullscreen; picture-in-picture",
  },
  dailymotion: {
    url: "https://www.dailymotion.com/embed/video/",
    allowParams: "autoplay; fullscreen; picture-in-picture",
  },
};

document.querySelectorAll("oembed[url]").forEach((embed) => initEmbed(embed));

function initEmbed(target) {
  const parent = target.closest("figure.media");
  const url = target.getAttribute("url");

  if (!url) {
    return;
  }

  const { id, service = "none" } = getVideoId(url);
  const provider = providers[service] ?? {};

  if (!Object.keys(provider).length) {
    console.error("Unsupported embed provider");
    return;
  }

  // create iframe src
  const iframeSrc = url.includes(provider.url) // if the src is already an embed link
    ? `${url}`
    : `${provider.url}${id}`;

  const iframe = document.createElement("iframe");
  iframe.setAttribute("src", iframeSrc);
  iframe.setAttribute("allow", provider.allowParams);
  iframe.setAttribute("allowfullscreen", "");
  iframe.setAttribute("frameborder", "0");

  target.replaceWith(iframe);
  parent?.setAttribute("data-loaded", "");
}
