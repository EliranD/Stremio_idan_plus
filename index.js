const { addonBuilder } = require("stremio-addon-sdk");
const manifest = require("./manifest.json");

const channels = {
  "kan11": "https://kan11.media.kan.org.il/hls/live/2024514/2024514/master.m3u8",
  "reshet13": "https://reshet.g-mana.live/media/87f59c77-03f6-4bad-a648-897e095e7360/mainManifest.m3u8",
  "ynet": "https://ynet-live-01.ynet-pic1.yit.co.il/ynet/live.m3u8"
};

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler(({ type }) => {
  if (type === "tv") {
    return Promise.resolve({
      metas: Object.keys(channels).map(id => ({
        id,
        type: "tv",
        name: id.toUpperCase(),
        poster: "https://upload.wikimedia.org/wikipedia/commons/8/84/TV_icon.png"
      }))
    });
  }
  return Promise.resolve({ metas: [] });
});

builder.defineStreamHandler(({ id }) => {
  if (channels[id]) return Promise.resolve({ streams: [{ url: channels[id] }] });
  return Promise.resolve({ streams: [] });
});

module.exports = builder.getInterface();
