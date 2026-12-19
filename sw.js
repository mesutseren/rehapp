// RehApp Offline iOS PWA Service Worker (rehapp-pwa-v5.0.0)
const CACHE_NAME = 'rehapp-pwa-v5.0.0';
const CORE_ASSETS = [
  "/rehapp/",
  "/rehapp/index.html",
  "/rehapp/manifest.json",
  "/rehapp/apple-touch-icon.png",
  "/rehapp/icon-192.png",
  "/rehapp/icon-512.png",
  "/rehapp/favicon.ico",
  "/rehapp/_expo/static/js/web/index-55615eebceaf3dfc85bbd25cb2e5f731.js",
  "/rehapp/_expo/static/js/web/index-b62eb13d8a85fa3dd38e9413d506a462.js"
];
const MEDIA_ASSETS = [
  "/rehapp/assets/assets/body_pain_back_female_v3.b90bcea9a1a598aa7b8588cae1b8a125.png",
  "/rehapp/assets/assets/body_pain_back_v3.bd56bffd63dc048c1b692bf009e4d8b8.png",
  "/rehapp/assets/assets/body_selector_female_v3.3cb67ca1c78d8c2a15a0de5412f947a3.png",
  "/rehapp/assets/assets/body_selector_v3.070c1e2038728ff819d3934e5de5a88f.png",
  "/rehapp/assets/assets/animations3d/ankle_alphabet.da17f62ad7a18b82f527e1112de80c1a.jpg",
  "/rehapp/assets/assets/animations3d/ankle_band_eversion.5bdb2759be11d77c2fd078a86f45e15d.jpg",
  "/rehapp/assets/assets/animations3d/ankle_dorsiflexion_wall.1a88e3ea4b6de86323f8fa0c9488ccad.jpg",
  "/rehapp/assets/assets/animations3d/ankle_pumps.0c04547af9bab916c1c97a20ea502191.jpg",
  "/rehapp/assets/assets/animations3d/arm_circles_mobility.06807ff7a5e8d6a2b97f7d8ea1f670d2.jpg",
  "/rehapp/assets/assets/animations3d/band_ext_rot.e0e3da0540ccce309311ed2ecafd5f4c.jpg",
  "/rehapp/assets/assets/animations3d/band_int_rot.c34709d85ef174175806871732fcb1aa.jpg",
  "/rehapp/assets/assets/animations3d/band_pull_apart.68fa179cec6d28a857785b985b18f9d8.jpg",
  "/rehapp/assets/assets/animations3d/band_row.21bde7205bb0ae5f5e0853f380ace667.jpg",
  "/rehapp/assets/assets/animations3d/band_walk.039502f33821d5c3de7263615cf758e8.jpg",
  "/rehapp/assets/assets/animations3d/bird_dog.75c846449028c46845aa24730a7683c6.jpg",
  "/rehapp/assets/assets/animations3d/calf_raise.44607ba5aefe398f1e63a035f8569935.jpg",
  "/rehapp/assets/assets/animations3d/calf_stretch.0937fc333a5d320a50d77953a5ac31cf.jpg",
  "/rehapp/assets/assets/animations3d/cane_ext_rot.2aea1f3b6dd90e50ed72f3c46a52baec.jpg",
  "/rehapp/assets/assets/animations3d/cat_cow.3c1027456129f36156012bb914a1dbc6.jpg",
  "/rehapp/assets/assets/animations3d/chair_hamstring_stretch.e23c1c52ac7083f138819bff772a6c75.jpg",
  "/rehapp/assets/assets/animations3d/chair_march.1b23dd5f3b636ffcd246693dea801854.jpg",
  "/rehapp/assets/assets/animations3d/chair_squat.08e52c32fba6e6714603b2a6c92ec6b3.jpg",
  "/rehapp/assets/assets/animations3d/child_pose.9b3d138e5b83fc9c07fa249c900af709.jpg",
  "/rehapp/assets/assets/animations3d/chin_tuck.1f4ee3ca24954c3beb40058e14d2816c.jpg",
  "/rehapp/assets/assets/animations3d/clamshell.e75eee746eb7b82c0119b733c701fe7e.jpg",
  "/rehapp/assets/assets/animations3d/cross_body_stretch.9bc4de4009b2173b529a6fda67581213.jpg",
  "/rehapp/assets/assets/animations3d/dead_bug.0bdfd78599945a2dc2c59e279ca61515.jpg",
  "/rehapp/assets/assets/animations3d/desk_chest_opener.189a77e7f9b3926413b2ee0c78a027b3.jpg",
  "/rehapp/assets/assets/animations3d/desk_wrist_shake.7c47af358fdf276ed74f3cdb60cc4806.jpg",
  "/rehapp/assets/assets/animations3d/doorway_pec_stretch.05dad67d716e5099b92a7a683f3e5ffc.jpg",
  "/rehapp/assets/assets/animations3d/face_pull.f3479f7d6a867485a7a5860471a2529d.jpg",
  "/rehapp/assets/assets/animations3d/farmers_carry.6080e255264e2928d9ffefc41390b7e0.jpg",
  "/rehapp/assets/assets/animations3d/finger_band_open.19252e628fddb05d68c4de2dbfaa050f.jpg",
  "/rehapp/assets/assets/animations3d/finger_spread_stretch.91d6cf73636bd1921f21b5a7106518e1.jpg",
  "/rehapp/assets/assets/animations3d/forearm_plank.e4660d39c766155914878e2568e351bf.jpg",
  "/rehapp/assets/assets/animations3d/forearm_rotation.371e7acabe0da91eae6e082d9a8bca9f.jpg",
  "/rehapp/assets/assets/animations3d/full_can_scaption.9fb3995938f302639ffaa64d4e5df582.jpg",
  "/rehapp/assets/assets/animations3d/glute_bridge.12b1a68b787d3024354aa80b43f207be.jpg",
  "/rehapp/assets/assets/animations3d/glute_kickback_standing.93c85c03ec201f232a30cb8d37f77e16.jpg",
  "/rehapp/assets/assets/animations3d/glute_set.49adac595beb28468a2818131594292f.jpg",
  "/rehapp/assets/assets/animations3d/grip_squeeze.713007b31e0d8c65211e4a49f85ae9d7.jpg",
  "/rehapp/assets/assets/animations3d/hammer_curl.76c386e0bf0c49dd6ca495b52c530162.jpg",
  "/rehapp/assets/assets/animations3d/hamstring_stretch.2be003ad60741a3fffe692468b8867b5.jpg",
  "/rehapp/assets/assets/animations3d/heel_drop_step.39d0cbffd759ae721fadcafab2accda5.jpg",
  "/rehapp/assets/assets/animations3d/heel_prop.1fcc864346736eb0f200de3669bcb2aa.jpg",
  "/rehapp/assets/assets/animations3d/heel_slide.8eef7c10432041de4c01fa1c3f427a95.jpg",
  "/rehapp/assets/assets/animations3d/heel_to_toe_walk.0df207492751722f02a62f6e7ca033c9.jpg",
  "/rehapp/assets/assets/animations3d/hip_flexor_stretch.e1a294f5f886f17c4e33be282319d4c1.jpg",
  "/rehapp/assets/assets/animations3d/hip_hinge_stick.d0a14db66a2825f9996e193120bd3dc5.jpg",
  "/rehapp/assets/assets/animations3d/knee_to_chest.01bdcf97050ced860a8424d3649a9b81.jpg",
  "/rehapp/assets/assets/animations3d/lateral_step_down.f1b4c83252badc865af2b28249cbe1e1.jpg",
  "/rehapp/assets/assets/animations3d/levator_stretch.4163272b3fd663a1f581b5089f1951f9.jpg",
  "/rehapp/assets/assets/animations3d/median_nerve_glide.eda7fb573144416f1144cb704271462f.jpg",
  "/rehapp/assets/assets/animations3d/monster_walk_band.cea8cfb25132cf6ee519a610850cd74f.jpg",
  "/rehapp/assets/assets/animations3d/neck_iso_hand.126ff0d0e440b0433db82167c9d06a19.jpg",
  "/rehapp/assets/assets/animations3d/neck_rotation.d8f14060217bce774d05417917fcb7d9.jpg",
  "/rehapp/assets/assets/animations3d/neck_trap_stretch.4930e586b709885cd6489d4d3b235c64.jpg",
  "/rehapp/assets/assets/animations3d/overhead_press.f946258bccef9ec987a5faf67caae792.jpg",
  "/rehapp/assets/assets/animations3d/overhead_reach_stretch.f81bf52ddcbc30cae784fdff2d1850ad.jpg",
  "/rehapp/assets/assets/animations3d/pallof_press.25bf3a2695c46c9aa5a4885bfbfa3791.jpg",
  "/rehapp/assets/assets/animations3d/patella_mob.cb9b494261f09d133a196b25b8b7cb10.jpg",
  "/rehapp/assets/assets/animations3d/pelvic_tilt.20c8f4a1c8fee6b0af11776d43119e54.jpg",
  "/rehapp/assets/assets/animations3d/pendulum.67acf953c6b1980d696c354d9cbb93db.jpg",
  "/rehapp/assets/assets/animations3d/pillow_knee_squeeze.0d93147bb43fe6cae9c6ae0d5e0df6a4.jpg",
  "/rehapp/assets/assets/animations3d/piriformis_stretch.764d2748dd67356f855eb79ba43c2d96.jpg",
  "/rehapp/assets/assets/animations3d/plantar_roll.2e97920254c4ecb65a107269d259545e.jpg",
  "/rehapp/assets/assets/animations3d/prayer_stretch.d76bbdca5a0b5ecc75ccdc6fbcb162d9.jpg",
  "/rehapp/assets/assets/animations3d/pronation_supination_bar.45dfd1df9a452bcb876e3f6bf88482fc.jpg",
  "/rehapp/assets/assets/animations3d/prone_cobra_lift.ca5e0cf6089178bfe2e1dd15ea0312f7.jpg",
  "/rehapp/assets/assets/animations3d/prone_hamstring.46518f2369835d56e71482f15b42ac34.jpg",
  "/rehapp/assets/assets/animations3d/prone_tw.f8c25716f51143728ce51bbee9ebb0ef.jpg",
  "/rehapp/assets/assets/animations3d/quad_set.aa74a93c47acb286a93797438303df82.jpg",
  "/rehapp/assets/assets/animations3d/radial_deviation.d73e4ec27be56cdce1f1c61bfd4ed7e9.jpg",
  "/rehapp/assets/assets/animations3d/reverse_lunge.674bc06a6c904e188a958ff84de2c7b5.jpg",
  "/rehapp/assets/assets/animations3d/saq_roll.d200fc1272e691b2756cb11f47c1d2f4.jpg",
  "/rehapp/assets/assets/animations3d/scapular_retraction.8050174cef2830bc625db15a9689d949.jpg",
  "/rehapp/assets/assets/animations3d/sciatic_nerve_glide.4543589f8f4276833028c2e150dc36b8.jpg",
  "/rehapp/assets/assets/animations3d/seated_figure4.b20c75a09440470352bab002bd2cb1cd.jpg",
  "/rehapp/assets/assets/animations3d/seated_knee_ext.cc5321d96d2770c2ae14f10886a67ef4.jpg",
  "/rehapp/assets/assets/animations3d/seated_row_posture.ca1ac82e19ad6e7b939d6928fa2d5d73.jpg",
  "/rehapp/assets/assets/animations3d/short_foot_arch.e86d1e873e5765d2f17234c39a418675.jpg",
  "/rehapp/assets/assets/animations3d/shoulder_iso_wall.6f085ffc30e8a3a67b80b636f01f3709.jpg",
  "/rehapp/assets/assets/animations3d/shoulder_rolls.ff8ea0b901052315785973482e31c8f4.jpg",
  "/rehapp/assets/assets/animations3d/shoulder_tap.6cae602fa07e17f8b9d8dcedb73eb88d.jpg",
  "/rehapp/assets/assets/animations3d/side_leg_raise.3d6d4ae618b276b915e27aff1ecad3ad.jpg",
  "/rehapp/assets/assets/animations3d/side_lying_er.f651e7af9df8cc2b7afe1f2c71fb8adc.jpg",
  "/rehapp/assets/assets/animations3d/side_plank.fd0ff8fce69e24060a1942b92a17178b.jpg",
  "/rehapp/assets/assets/animations3d/single_leg_balance.a22f3bd32dd2056b9d18f2d9beebeb9f.jpg",
  "/rehapp/assets/assets/animations3d/single_leg_rdl.c2e303fdd051caee07d13823e28ac3a6.jpg",
  "/rehapp/assets/assets/animations3d/single_leg_reach.38039b9e6f6fcbabd2cdb6258752ba5d.jpg",
  "/rehapp/assets/assets/animations3d/sit_to_stand.7c68225c2853f04a7945a3200e5478d9.jpg",
  "/rehapp/assets/assets/animations3d/slr.fb96e2b18028f444027a121542814e05.jpg",
  "/rehapp/assets/assets/animations3d/soft_landing.358fc9f851b42ca46c236396582f7baa.jpg",
  "/rehapp/assets/assets/animations3d/soleus_bent_calf_raise.1b4a7375c945d788da7ff74833d32344.jpg",
  "/rehapp/assets/assets/animations3d/spanish_squat_hold.d68ad6e97f50bbfbe39f4edfb60746cf.jpg",
  "/rehapp/assets/assets/animations3d/sphinx_mckenzie.7f7331884ae2fe587ebb47ea2d329566.jpg",
  "/rehapp/assets/assets/animations3d/standing_hip_abduction.7b64dd65899a8568a3b471297cd20d52.jpg",
  "/rehapp/assets/assets/animations3d/step_up.bb434f84a1c09ac793722bce427c1829.jpg",
  "/rehapp/assets/assets/animations3d/superman_back_ext.adfb227de2e2c8880d5b1eff1f794006.jpg",
  "/rehapp/assets/assets/animations3d/supine_cane_flex.fd3fa70a9078c2e122d4be44650b290f.jpg",
  "/rehapp/assets/assets/animations3d/table_slide.4222200f08fe4910087ff732f510211f.jpg",
  "/rehapp/assets/assets/animations3d/tandem_stance.9a69838d0b83b7a5411437c2b36ca04e.jpg",
  "/rehapp/assets/assets/animations3d/tendon_glide.aee5f62ec46472770b507cfc05e7a7a2.jpg",
  "/rehapp/assets/assets/animations3d/thoracic_foam_extension.baa6b0a5e6eafa09967a33c446c78fbc.jpg",
  "/rehapp/assets/assets/animations3d/thoracic_open_book.a8d87a71ca9cc75bf4a87fb6be6f7623.jpg",
  "/rehapp/assets/assets/animations3d/thumb_opposition.0331cc8c5e04204525a833bc45f56dbc.jpg",
  "/rehapp/assets/assets/animations3d/tke_band.7e94eeb309a37b71271a56351d30c56d.jpg",
  "/rehapp/assets/assets/animations3d/toe_yoga.9474167710ffa2309fde7087f09fcc1d.jpg",
  "/rehapp/assets/assets/animations3d/torso_twist_seated.07f6d53476751b6d013bda3bf979fd9a.jpg",
  "/rehapp/assets/assets/animations3d/towel_behind_back.833e19f2c98213ad47741d7c30c1c8bc.jpg",
  "/rehapp/assets/assets/animations3d/towel_scrunch.7490f00b00d8c29fec2061ca9a9f2f21.jpg",
  "/rehapp/assets/assets/animations3d/towel_twist.01aa7f6afeb5f4f5f651db03ec943570.jpg",
  "/rehapp/assets/assets/animations3d/walking.dc601585b91efdd6f6e45143ad24a20f.jpg",
  "/rehapp/assets/assets/animations3d/wall_angel.1e7efc49557fbc6705c6b08a0d5886f1.jpg",
  "/rehapp/assets/assets/animations3d/wall_pushup_plus.fc5d2436b80841ea8a0cf0b366f0ec32.jpg",
  "/rehapp/assets/assets/animations3d/wall_sit.8b57e267a87f0ffe9e5e9d052f6e36ae.jpg",
  "/rehapp/assets/assets/animations3d/wall_slide.c4ca188b9656fe03254217db3fca2834.jpg",
  "/rehapp/assets/assets/animations3d/wall_squat.c2a5f9719896f60565acfdf1399d0a2b.jpg",
  "/rehapp/assets/assets/animations3d/wall_walk.6583db5810a77ed6b5790350a4f3052f.jpg",
  "/rehapp/assets/assets/animations3d/wrist_circles.1abb0e76bbf099d4d76a499ec3dcc5b3.jpg",
  "/rehapp/assets/assets/animations3d/wrist_eccentric_ext.e70fe3f65e8643f3c8e0ba0028c8f0fe.jpg",
  "/rehapp/assets/assets/animations3d/wrist_ext_stretch.fde22e3d017254c6f42ea34c18a702e2.jpg",
  "/rehapp/assets/assets/animations3d/wrist_flexion_wt.9b94f94d1ed22f4c9eaccde28a56245d.jpg",
  "/rehapp/assets/assets/animations3d/wrist_flex_stretch.697a866b3ddd434bed546e93d3c2e395.jpg",
  "/rehapp/assets/assets/animations3d/wrist_iso_ext.4cefea45a78033aaf71223d85904aebf.jpg",
  "/rehapp/assets/assets/animations3d/wrist_ulnar_deviation.96d4c4306abfa5b8c77f0438714ca06f.jpg",
  "/rehapp/assets/assets/posters/diz_hafta_1_2.369667b99db3d7ad3d4261af2b3d63ed.jpg",
  "/rehapp/assets/assets/posters/diz_hafta_3_4.4d8f5b3fff5ec3cb2998e5bfeef31108.jpg",
  "/rehapp/assets/assets/posters/diz_hafta_5_6.fab8a1902c14be4bf8001c3adc708bef.jpg",
  "/rehapp/assets/assets/posters/diz_hafta_7_8.bda2ef14d5da01275f9ef6fa0287009e.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('rehapp-pwa-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim()).then(() => {
      // Gently warm 3D animation sprites in background unless cellular Save-Data is active
      const conn = self.navigator && self.navigator.connection;
      if (conn && conn.saveData) return;
      caches.open(CACHE_NAME).then(async (cache) => {
        for (let i = 0; i < MEDIA_ASSETS.length; i += 6) {
          const batch = MEDIA_ASSETS.slice(i, i + 6);
          await Promise.all(
            batch.map((url) =>
              cache.match(url).then((hit) => hit || fetch(url).then((res) => res.ok ? cache.put(url, res) : null).catch(() => null))
            )
          );
        }
      });
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok && event.request.url.startsWith(self.location.origin)) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() =>
        event.request.mode === 'navigate'
          ? caches.match('/rehapp/index.html')
          : new Response('', { status: 504 })
      );
    })
  );
});
