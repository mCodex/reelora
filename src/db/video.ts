export const videoDb = [
  // HLS — recommended for tvOS
  {
    id: 'mux-big-buck-bunny-adaptive',
    title: 'Big Buck Bunny — Adaptive HLS',
    description: 'Adaptive bitrate HLS stream hosted by Mux.',
    uri: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    format: 'hls',
  },
  {
    id: 'mux-big-buck-bunny-480p',
    title: 'Big Buck Bunny — 480p HLS',
    description: 'Fixed-quality 480p HLS stream.',
    uri: 'https://test-streams.mux.dev/x36xhzz/url_6/193039199_mp4_h264_aac_hq_7.m3u8',
    format: 'hls',
  },
  {
    id: 'mux-arte-china',
    title: 'ARTE China',
    description: 'Adaptive bitrate test stream.',
    uri: 'https://test-streams.mux.dev/test_001/stream.m3u8',
    format: 'hls',
  },
  {
    id: 'mux-tears-of-steel',
    title: 'Tears of Steel',
    description: 'HLS stream containing caption samples.',
    uri: 'https://test-streams.mux.dev/tos_ismc/main.m3u8',
    format: 'hls',
  },
];

export default videoDb;
