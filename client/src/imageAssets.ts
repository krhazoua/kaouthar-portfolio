/* Design reminder: Système Signal — this registry changes delivery only; preserve the portfolio's existing composition, dimensions, ratios and visual hierarchy. */
export type ImageAsset = {
  fallback: string;
  srcSet: string;
  width: number;
  height: number;
};

export const imageAssets: Record<string, ImageAsset> = {
  'am-mechatronics_b80e96e6.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/FTmAZidySnfQjFBY.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/FTmAZidySnfQjFBY.webp 200w',
    width: 200,
    height: 200,
  },
  'techathon-team-capgemini-2026.webp': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/uVlixfHGmNdDlMtI.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/GVaJjxiGQobpPQlu.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/DViKzqQTATZNZKVw.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/GzXsDflFDuHwFTvl.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/bhqvsWmIPXeZbzlQ.webp 1600w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/PwgkJDBZvnpwZiET.webp 2048w',
    width: 2048,
    height: 1536,
  },
  'techathon-prototype-capgemini-2026.jpeg': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/iRwGwyUoTHXWBMti.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/SpUSIeFxRakNKepl.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/QavxFUlIpfabCEXo.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/iRwGwyUoTHXWBMti.webp 1200w',
    width: 1201,
    height: 1600,
  },
  'cee-award_a239196d.webp': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/oMFEJqBSRbHBciuL.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/xjSUMSlbTteHyrHa.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/JBIRscqhCPbvEYzT.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/irlXqUAUhObQhRgz.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/pGcLNXNbigzapqqd.webp 2048w',
    width: 2048,
    height: 1536,
  },
  'ciec-ensam_39b34286.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/FCmCfwoxlllpYSjE.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/FCmCfwoxlllpYSjE.webp 200w',
    width: 200,
    height: 200,
  },
  'destination-succes_fc4364b5.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/oVgXQowcPelcztuZ.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/oVgXQowcPelcztuZ.webp 200w',
    width: 200,
    height: 200,
  },
  'ensem-innovation-award_62849dfb.webp': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/hZVNUEpkjPLnbflJ.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/xmBWOJFiwtcucRNr.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/AkNnYThBCHxylpkz.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/wOeuccPogzFcsfnz.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/JawtkYKelOTocVwI.webp 2048w',
    width: 2048,
    height: 1364,
  },
  'factory-io_b1ad76b2.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/FRDBviGTTBHhUhLl.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/JFUaPZXWZmYMVDPF.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/ylMVeMBWWlEHkmZk.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/YBIjKjLCJEHQeMuf.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/FRDBviGTTBHhUhLl.webp 1366w',
    width: 1366,
    height: 720,
  },
  'general-ai-award_bb88b42b.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/gfDxrNuqtCvBVjHm.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/rPYLQWuoooNegwdW.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/gfDxrNuqtCvBVjHm.webp 800w',
    width: 800,
    height: 600,
  },
  'general-ai-systems-day-project-2026.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/GWyeUAsCKiFOOYGy.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/XLpnpsWnUFJOvAov.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/lfwvVlSZvTeHSMXT.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/GWyeUAsCKiFOOYGy.webp 1170w',
    width: 1170,
    height: 462,
  },
  'general-ai-systems-day-award-2026.jfif': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/AEvJhOBeUsHcugvR.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/QdJeyfxRJIZymhAY.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/AEvJhOBeUsHcugvR.webp 800w',
    width: 800,
    height: 600,
  },
  'general-ai-project_e7c5376a.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/hdtWGYMBjHwQUBGx.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/ZqhCWOHoOdTltzHs.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/vodQFCrMRceQEuCS.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/hdtWGYMBjHwQUBGx.webp 1170w',
    width: 1170,
    height: 462,
  },
  'innovathon-award_5bfc7768.jfif': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/wJAJhDfwbcVRrEzT.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/OgYNmNQTEGZcYnLw.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/wJAJhDfwbcVRrEzT.webp 800w',
    width: 800,
    height: 533,
  },
  'innovathon-award_b7f87f33.jfif': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/wJAJhDfwbcVRrEzT.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/OgYNmNQTEGZcYnLw.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/wJAJhDfwbcVRrEzT.webp 800w',
    width: 800,
    height: 533,
  },
  'innovathon-team_73481051.jfif': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/rFUGQOJgmrzPlKei.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/pjRdHmzIBgYCBwlk.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/pDGoUdLRZzikwCuQ.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/rFUGQOJgmrzPlKei.webp 1080w',
    width: 1080,
    height: 696,
  },
  'jesa_61e28434.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/zsCZaCfFPlfmrOfb.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/BgAGACbLJEGAIhhJ.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/WTAPUYUGYXZswmhf.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/vGApzmwCKjBLVpGZ.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/zsCZaCfFPlfmrOfb.webp 1280w',
    width: 1280,
    height: 720,
  },
  'jlm-ensam_ea0f3c20.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/WmybxGCEOEUZluQB.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/WmybxGCEOEUZluQB.webp 200w',
    width: 200,
    height: 200,
  },
  'jniti-2026_76b10d29.jfif': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/eNgqkXwOAmamYxoQ.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/jgFZVxllDgwKcdpZ.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/eNgqkXwOAmamYxoQ.webp 800w',
    width: 800,
    height: 1131,
  },
  'kaouthar-engineering-grid_123102cf.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/eOxqyFFxuimrxKyJ.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/fWqtUxguHRknDYad.webp 960w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/eOxqyFFxuimrxKyJ.webp 1920w',
    width: 1920,
    height: 1080,
  },
  'node-red-dashboard_687309cd.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/HQyZTHpwtBZqqqkq.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/VsQNLRDvgfjIGBBD.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/xWAPNhFNCtwIijRX.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/emHMLmWKxHAoSxIs.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/HQyZTHpwtBZqqqkq.webp 1356w',
    width: 1356,
    height: 721,
  },
  'pasted_file_9c3T7C_image_bf3a2d3b.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/vDgZXADwOPxiCqUz.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/OawsbdraXjjbCiQY.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/HZRIJFcRpfdmPLqY.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/mDhTgUHKiWmNQTDi.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/vDgZXADwOPxiCqUz.webp 1366w',
    width: 1366,
    height: 595,
  },
  'pasted_file_NH3PQa_image_a15be003.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/ADFohaRbXkZoGbSA.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/FYXzEyxJYgHeCRWh.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/UYkrUEeQOYgCWoQr.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/ADFohaRbXkZoGbSA.webp 1080w',
    width: 1080,
    height: 896,
  },
  'pv-intelligent-system-3Oo8Ju.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/iDRIqxWmrQUwFsjB.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/ROSbUuqxZboMbuAB.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/iDRIqxWmrQUwFsjB.webp 846w',
    width: 846,
    height: 421,
  },
  'plc-hardware_f786d818.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/sJdFKzVRwIXuArDe.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/UOroFqzJQXRBIYGi.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/corhNsWKcNOsNukR.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/EBHSncjWcLyDkgWQ.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/sJdFKzVRwIXuArDe.webp 1600w',
    width: 1600,
    height: 803,
  },
  'plc-logic_a37a6dc7.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/qwilLLOrZYOFoJZo.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/KimTsurNfnCCADBX.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/qUFZspJUykPEqWSa.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/GDWTtMBdOCfRIFdy.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/qwilLLOrZYOFoJZo.webp 1600w',
    width: 1600,
    height: 837,
  },
  'portrait_89c0c2e8.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/IqLNChURQGYyoJiJ.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/tuoViYUAAaoWThNJ.webp 320w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/LIrnChNzniMJaKdq.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/PnDYVowJBHXwDLGQ.webp 640w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/PYeLAhkVwjEKzqzZ.webp 1000w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/IqLNChURQGYyoJiJ.webp 1254w',
    width: 1254,
    height: 1254,
  },
  'ramadania-stage_59515ca7.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/PvvXCYjMqUFxmlMG.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/UPXSGRAnXOyCBwol.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/PvvXCYjMqUFxmlMG.webp 800w',
    width: 800,
    height: 600,
  },
  'ramadania-team_d362d354.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/RulsxdApvGYWPnIf.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/JhEtfFOiuJppEEkk.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/RulsxdApvGYWPnIf.webp 800w',
    width: 800,
    height: 600,
  },
  'smart-energy-guardian-project_f20e1c50.jpeg': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/yphBOidDgHthwIED.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/hXJWApEEemYdPyuQ.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/YBDnEBDxJdETgEiu.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/yphBOidDgHthwIED.webp 960w',
    width: 960,
    height: 1280,
  },
  'techathon-prototype_d7bcc13d.jpeg': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/aSPFUJOaiZlHaDMk.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/SYXKOBFkYLQQoXTX.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/xXjJcKcWNxGXtGoF.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/xrAPvSKwFGtCiLoV.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/aSPFUJOaiZlHaDMk.webp 1201w',
    width: 1201,
    height: 1600,
  },
  'tia-network_3e517c2a.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/mMRKfKxvTDvOoFKP.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/nzNJlIDfdTtPuFtq.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/mtHrxIJEWZKRtpEn.webp 800w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/KNQOnngflVIffxNg.webp 1200w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/mMRKfKxvTDvOoFKP.webp 1600w',
    width: 1600,
    height: 779,
  },
  'immersive-virtual-factory.png': {
    fallback: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/PDMEpXbbOcGWDdqs.webp',
    srcSet: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/mVRxopqVnakvdebb.webp 480w, https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/PDMEpXbbOcGWDdqs.webp 938w',
    width: 938,
    height: 523,
  },
};
export function getImageAsset(name: string): ImageAsset {
  const asset = imageAssets[name];
  if (!asset) throw new Error(`Unknown image asset: ${name}`);
  return asset;
}
