/* Design reminder: Système Signal — this registry changes delivery only; preserve the portfolio's existing composition, dimensions, ratios and visual hierarchy. */
export type ImageAsset = {
  fallback: string;
  srcSet: string;
  width: number;
  height: number;
};

export const imageAssets: Record<string, ImageAsset> = {
  'am-mechatronics_b80e96e6.png': {
    fallback: '/manus-storage/am-mechatronics_optimized_45890203.webp',
    srcSet: '/manus-storage/am-mechatronics_optimized_45890203.webp 200w',
    width: 200,
    height: 200,
  },
  'techathon-team-capgemini-2026.webp': {
    fallback: '/manus-storage/techathon-team-capgemini-2026_b6acec28.webp',
    srcSet: '/manus-storage/techathon-team-capgemini-2026_w480_c4cff9c9.webp 480w, /manus-storage/techathon-team-capgemini-2026_w800_efb9602b.webp 800w, /manus-storage/techathon-team-capgemini-2026_w1200_be488eeb.webp 1200w, /manus-storage/techathon-team-capgemini-2026_w1600_571034e4.webp 1600w, /manus-storage/techathon-team-capgemini-2026_w2048_7c0e8dcf.webp 2048w',
    width: 2048,
    height: 1536,
  },
  'techathon-prototype-capgemini-2026.jpeg': {
    fallback: '/manus-storage/techathon-prototype-capgemini-2026_5c537766.jpeg',
    srcSet: '/manus-storage/techathon-prototype-capgemini-2026_w480_f26d242a.webp 480w, /manus-storage/techathon-prototype-capgemini-2026_w800_aa4703f0.webp 800w, /manus-storage/techathon-prototype-capgemini-2026_w1200_11c64af9.webp 1200w',
    width: 1201,
    height: 1600,
  },
  'cee-award_a239196d.webp': {
    fallback: '/manus-storage/cee-award_a239196d.webp',
    srcSet: '/manus-storage/cee-award_a239196d_w480_1ce1977b.webp 480w, /manus-storage/cee-award_a239196d_w800_27d2ce71.webp 800w, /manus-storage/cee-award_a239196d_w1200_a70d5dff.webp 1200w, /manus-storage/cee-award_a239196d_w2048_8b83e7f5.webp 2048w',
    width: 2048,
    height: 1536,
  },
  'ciec-ensam_39b34286.png': {
    fallback: '/manus-storage/ciec-ensam_200_750138f2.webp',
    srcSet: '/manus-storage/ciec-ensam_200_750138f2.webp 200w',
    width: 200,
    height: 200,
  },
  'destination-succes_fc4364b5.png': {
    fallback: '/manus-storage/destination-succes_optimized_99a77c47.webp',
    srcSet: '/manus-storage/destination-succes_optimized_99a77c47.webp 200w',
    width: 200,
    height: 200,
  },
  'ensem-innovation-award_62849dfb.webp': {
    fallback: '/manus-storage/ensem-innovation-award_62849dfb.webp',
    srcSet: '/manus-storage/ensem-innovation-award_62849dfb_w480_f22cc17b.webp 480w, /manus-storage/ensem-innovation-award_62849dfb_w800_17aba776.webp 800w, /manus-storage/ensem-innovation-award_62849dfb_w1200_b61dbb0b.webp 1200w, /manus-storage/ensem-innovation-award_62849dfb_w2048_a906619f.webp 2048w',
    width: 2048,
    height: 1364,
  },
  'factory-io_b1ad76b2.png': {
    fallback: '/manus-storage/factory-io_b1ad76b2_w1366_dd3b868c.webp',
    srcSet: '/manus-storage/factory-io_b1ad76b2_w480_535bc97d.webp 480w, /manus-storage/factory-io_b1ad76b2_w800_d9b75575.webp 800w, /manus-storage/factory-io_b1ad76b2_w1200_f6a828bc.webp 1200w, /manus-storage/factory-io_b1ad76b2_w1366_dd3b868c.webp 1366w',
    width: 1366,
    height: 720,
  },
  'general-ai-award_bb88b42b.png': {
    fallback: '/manus-storage/general-ai-award_bb88b42b.png',
    srcSet: '/manus-storage/general-ai-award_bb88b42b_w480_e0f9e936.webp 480w, /manus-storage/general-ai-award_bb88b42b_w800_63c8be0b.webp 800w',
    width: 800,
    height: 600,
  },
  'general-ai-systems-day-project-2026.png': {
    fallback: '/manus-storage/general-ai-systems-day-project-2026_d0d67e33.png',
    srcSet: '/manus-storage/general-ai-systems-day-project-2026_w480_eb68f5d8.webp 480w, /manus-storage/general-ai-systems-day-project-2026_w800_b6eecf4e.webp 800w, /manus-storage/general-ai-systems-day-project-2026_w1170_a03185ac.webp 1170w',
    width: 1170,
    height: 462,
  },
  'general-ai-systems-day-award-2026.jfif': {
    fallback: '/manus-storage/general-ai-systems-day-award-2026_98ef5bc4.jfif',
    srcSet: '/manus-storage/general-ai-systems-day-award-2026_w480_3c251733.webp 480w, /manus-storage/general-ai-systems-day-award-2026_w800_1f6b4af5.webp 800w',
    width: 800,
    height: 600,
  },
  'general-ai-project_e7c5376a.png': {
    fallback: '/manus-storage/general-ai-project_e7c5376a.png',
    srcSet: '/manus-storage/general-ai-project_e7c5376a_w480_942bcbe8.webp 480w, /manus-storage/general-ai-project_e7c5376a_w800_d17a6032.webp 800w, /manus-storage/general-ai-project_e7c5376a_w1170_b38d5263.webp 1170w',
    width: 1170,
    height: 462,
  },
  'innovathon-award_5bfc7768.jfif': {
    fallback: '/manus-storage/innovathon-award_5bfc7768.jfif',
    srcSet: '/manus-storage/innovathon-award_5bfc7768_w480_1d6f4a9a.webp 480w, /manus-storage/innovathon-award_5bfc7768_w800_178d1b87.webp 800w',
    width: 800,
    height: 533,
  },
  'innovathon-award_b7f87f33.jfif': {
    fallback: '/manus-storage/innovathon-award_b7f87f33.jfif',
    srcSet: '/manus-storage/innovathon-award_b7f87f33_w480_41d15054.webp 480w, /manus-storage/innovathon-award_b7f87f33_w800_ee9d25d9.webp 800w',
    width: 800,
    height: 533,
  },
  'innovathon-team_73481051.jfif': {
    fallback: '/manus-storage/innovathon-team_73481051.jfif',
    srcSet: '/manus-storage/innovathon-team_73481051_w480_8f241ad0.webp 480w, /manus-storage/innovathon-team_73481051_w800_7785ee58.webp 800w, /manus-storage/innovathon-team_73481051_w1080_9fe558cd.webp 1080w',
    width: 1080,
    height: 696,
  },
  'jesa_61e28434.png': {
    fallback: '/manus-storage/jesa_61e28434.png',
    srcSet: '/manus-storage/jesa_61e28434_w480_6358ff3f.webp 480w, /manus-storage/jesa_61e28434_w800_d96250c6.webp 800w, /manus-storage/jesa_61e28434_w1200_77290195.webp 1200w, /manus-storage/jesa_61e28434_w1280_614cfda1.webp 1280w',
    width: 1280,
    height: 720,
  },
  'jlm-ensam_ea0f3c20.png': {
    fallback: '/manus-storage/jlm-ensam_optimized_17780ac8.webp',
    srcSet: '/manus-storage/jlm-ensam_optimized_17780ac8.webp 200w',
    width: 200,
    height: 200,
  },
  'jniti-2026_76b10d29.jfif': {
    fallback: '/manus-storage/jniti-2026_76b10d29.jfif',
    srcSet: '/manus-storage/jniti-2026_76b10d29_w480_ecdac18b.webp 480w, /manus-storage/jniti-2026_76b10d29_w800_c5d1a4bd.webp 800w',
    width: 800,
    height: 1131,
  },
  'kaouthar-engineering-grid_123102cf.png': {
    fallback: '/manus-storage/kaouthar-engineering-grid_123102cf.png',
    srcSet: '/manus-storage/kaouthar-engineering-grid_123102cf_w960_352ba82f.webp 960w, /manus-storage/kaouthar-engineering-grid_123102cf_w1920_919e5e48.webp 1920w',
    width: 1920,
    height: 1080,
  },
  'node-red-dashboard_687309cd.png': {
    fallback: '/manus-storage/node-red-dashboard_687309cd.png',
    srcSet: '/manus-storage/node-red-dashboard_687309cd_w480_8edc3613.webp 480w, /manus-storage/node-red-dashboard_687309cd_w800_956a6ed0.webp 800w, /manus-storage/node-red-dashboard_687309cd_w1200_e1e1c637.webp 1200w, /manus-storage/node-red-dashboard_687309cd_w1356_e056741f.webp 1356w',
    width: 1356,
    height: 721,
  },
  'pasted_file_9c3T7C_image_bf3a2d3b.png': {
    fallback: '/manus-storage/pasted_file_9c3T7C_image_bf3a2d3b.png',
    srcSet: '/manus-storage/pasted_file_9c3T7C_image_bf3a2d3b_w480_1bdc778f.webp 480w, /manus-storage/pasted_file_9c3T7C_image_bf3a2d3b_w800_e4a5d04f.webp 800w, /manus-storage/pasted_file_9c3T7C_image_bf3a2d3b_w1200_419c2566.webp 1200w, /manus-storage/pasted_file_9c3T7C_image_bf3a2d3b_w1366_4dbcc99e.webp 1366w',
    width: 1366,
    height: 595,
  },
  'pasted_file_NH3PQa_image_a15be003.png': {
    fallback: '/manus-storage/pasted_file_NH3PQa_image_a15be003_w1080_e70c6e4a.webp',
    srcSet: '/manus-storage/pasted_file_NH3PQa_image_a15be003_w480_2ddd9a65.webp 480w, /manus-storage/pasted_file_NH3PQa_image_a15be003_w800_a5baf47f.webp 800w, /manus-storage/pasted_file_NH3PQa_image_a15be003_w1080_e70c6e4a.webp 1080w',
    width: 1080,
    height: 896,
  },
  'pv-intelligent-system-3Oo8Ju.png': {
    fallback: '/manus-storage/pv-intelligent-system-3Oo8Ju_348839f9.webp',
    srcSet: '/manus-storage/pv-intelligent-system-3Oo8Ju_w480_103fd7c4.webp 480w, /manus-storage/pv-intelligent-system-3Oo8Ju_348839f9.webp 846w',
    width: 846,
    height: 421,
  },
  'plc-hardware_f786d818.png': {
    fallback: '/manus-storage/plc-hardware_f786d818_w1600_e4f2b24b.webp',
    srcSet: '/manus-storage/plc-hardware_f786d818_w480_cef8945f.webp 480w, /manus-storage/plc-hardware_f786d818_w800_f93ad0c1.webp 800w, /manus-storage/plc-hardware_f786d818_w1200_97f08b14.webp 1200w, /manus-storage/plc-hardware_f786d818_w1600_e4f2b24b.webp 1600w',
    width: 1600,
    height: 803,
  },
  'plc-logic_a37a6dc7.png': {
    fallback: '/manus-storage/plc-logic_a37a6dc7_w1600_20247e1a.webp',
    srcSet: '/manus-storage/plc-logic_a37a6dc7_w480_d6b23ead.webp 480w, /manus-storage/plc-logic_a37a6dc7_w800_b6c91fd9.webp 800w, /manus-storage/plc-logic_a37a6dc7_w1200_e3a3b298.webp 1200w, /manus-storage/plc-logic_a37a6dc7_w1600_20247e1a.webp 1600w',
    width: 1600,
    height: 837,
  },
  'portrait_89c0c2e8.png': {
    fallback: '/manus-storage/portrait_89c0c2e8_w1254_5bae8d4c.webp',
    srcSet: '/manus-storage/portrait_89c0c2e8_w320_ab76167e.webp 320w, /manus-storage/portrait_480_b734d2ee.webp 480w, /manus-storage/portrait_89c0c2e8_w640_29af8865.webp 640w, /manus-storage/portrait_89c0c2e8_w1000_0e1ab4a6.webp 1000w, /manus-storage/portrait_89c0c2e8_w1254_5bae8d4c.webp 1254w',
    width: 1254,
    height: 1254,
  },
  'ramadania-stage_59515ca7.png': {
    fallback: '/manus-storage/ramadania-stage_59515ca7_w800_20fa0066.webp',
    srcSet: '/manus-storage/ramadania-stage_59515ca7_w480_127bb5ac.webp 480w, /manus-storage/ramadania-stage_59515ca7_w800_20fa0066.webp 800w',
    width: 800,
    height: 600,
  },
  'ramadania-team_d362d354.png': {
    fallback: '/manus-storage/ramadania-team_d362d354_w800_2297627e.webp',
    srcSet: '/manus-storage/ramadania-team_d362d354_w480_83537e1d.webp 480w, /manus-storage/ramadania-team_d362d354_w800_2297627e.webp 800w',
    width: 800,
    height: 600,
  },
  'smart-energy-guardian-project_f20e1c50.jpeg': {
    fallback: '/manus-storage/smart-energy-guardian-project_f20e1c50.jpeg',
    srcSet: '/manus-storage/smart-energy-guardian-project_f20e1c50_w480_d599dbae.webp 480w, /manus-storage/smart-energy-guardian-project_f20e1c50_w800_f982e8d9.webp 800w, /manus-storage/smart-energy-guardian-project_f20e1c50_w960_79c179e2.webp 960w',
    width: 960,
    height: 1280,
  },
  'techathon-prototype_d7bcc13d.jpeg': {
    fallback: '/manus-storage/techathon-prototype_d7bcc13d.jpeg',
    srcSet: '/manus-storage/techathon-prototype_d7bcc13d_w480_67f37370.webp 480w, /manus-storage/techathon-prototype_d7bcc13d_w800_671e64aa.webp 800w, /manus-storage/techathon-prototype_d7bcc13d_w1200_99213d51.webp 1200w, /manus-storage/techathon-prototype_d7bcc13d_w1201_077d9bdf.webp 1201w',
    width: 1201,
    height: 1600,
  },
  'tia-network_3e517c2a.png': {
    fallback: '/manus-storage/tia-network_3e517c2a_w1600_f94b2aed.webp',
    srcSet: '/manus-storage/tia-network_3e517c2a_w480_dd9f23fa.webp 480w, /manus-storage/tia-network_3e517c2a_w800_3012b0fa.webp 800w, /manus-storage/tia-network_3e517c2a_w1200_31d3dd44.webp 1200w, /manus-storage/tia-network_3e517c2a_w1600_f94b2aed.webp 1600w',
    width: 1600,
    height: 779,
  },
  'immersive-virtual-factory.png': {
    fallback: '/manus-storage/immersive-virtual-factory_66f6d399.png',
    srcSet: '/manus-storage/immersive-virtual-factory_w480_dfb2f025.webp 480w, /manus-storage/immersive-virtual-factory_938_a53649a8.webp 938w',
    width: 938,
    height: 523,
  },
};
export function getImageAsset(name: string): ImageAsset {
  const asset = imageAssets[name];
  if (!asset) throw new Error(`Unknown image asset: ${name}`);
  return asset;
}
