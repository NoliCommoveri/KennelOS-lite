// sw.js — app-shell cache so KennelOS installs as a PWA and keeps working
// offline after the first load, per CLAUDE.md. Registered from app.js with a
// scope of this file's own directory (the KennelOS root), so it covers /pages/
// too. Bump CACHE_NAME whenever the precache list changes to roll caches over
// — the fetch handler below is cache-first, so an already-installed client
// never re-fetches a stale precached file on its own; only a CACHE_NAME change
// (which changes these bytes, so the browser detects a new service worker,
// installs it, and purges the old cache in `activate`) rolls it over.
const CACHE_NAME = 'kennelos-lite-shell-v203';

const PRECACHE_URLS = [
  './',
  'index.html',
  'app.js',
  'nav.js',
  'manifest.json',
  'assets/app.css',
  'assets/appShell.js',
  'assets/breedTestPicker.js',
  'assets/cloudBackupUI.js',
  'assets/todayCloudCard.js',
  'assets/cloudAssistUI.js',
  'assets/cloudSyncUI.js',
  'assets/mergeQuestions.js',
  'assets/duplicateScanUI.js',
  'assets/cloudVaultUI.js',
  'assets/contactPicker.js',
  'assets/kels.png',
  'assets/kelsChat.js',
  'assets/dogCheckinUI.js',
  'assets/careVisitUI.js',
  'assets/healthTestsUI.js',
  'assets/litterCheckinUI.js',
  'assets/tidyUpUI.js',
  'assets/prepPupsUI.js',
  'assets/accountHealthUI.js',
  'assets/vendorKeyUI.js',
  'assets/kelsBackupSteps.js',
  'assets/kelsSetupUI.js',
  'assets/paymentScheduleUI.js',
  'assets/priceListEditor.js',
  'assets/qaListEditor.js',
  'assets/portalEarlyUI.js',
  'assets/kelsFindings.js',
  'assets/kelsFindUI.js',
  'assets/kelsUnderstandUI.js',
  'assets/kelsSteps.js',
  'assets/dropboxConnectUI.js',
  'assets/editionLinks.js',
  'assets/eventForm.js',
  'assets/expensePanel.js',
  'assets/guidedDogsUI.js',
  'assets/guidedLitterUI.js',
  'assets/importHelp.js',
  'assets/importView.js',
  'assets/kennelScopeUI.js',
  'assets/kennelSetupUI.js',
  'assets/listView.js',
  'assets/messageComposer.js',
  'assets/onboardingUI.js',
  'assets/kennelTree.js',
  'assets/pedigree.js',
  'assets/stayPickupUI.js',
  'assets/puppyForm.js',
  'assets/receiptCapture.js',
  'assets/reportView.js',
  'assets/chartView.js',
  'assets/printView.js',
  'assets/salePrompts.js',
  'assets/keeperTests.js',
  'assets/sampleDataUI.js',
  'assets/timeline.js',
  'assets/licenseGate.js',
  'assets/ui.js',
  'assets/deleteBlockers.js',
  'assets/linkedDeleteUI.js',
  'assets/upgradeNudge.js',
  'assets/wizardUI.js',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/favicon-32.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/maskable-512.png',
  'data/accountRepo.js',
  'data/appReset.js',
  'data/assistantStore.js',
  'data/assistantSync.js',
  'data/awayBoard.js',
  'data/homecoming.js',
  'data/breedFeedingScheduleRepo.js',
  'data/cloud/cloudApi.js',
  'data/cloud/cloudAssist.js',
  'data/cloud/cloudAuth.js',
  'data/cloud/cloudBackup.js',
  'data/cloud/cloudConfig.js',
  'data/cloud/cloudDevices.js',
  'data/cloud/cloudEntitlement.js',
  'data/cloud/cloudIntegrations.js',
  'data/cloud/cloudEsign.js',
  'data/cloud/cloudVault.js',
  'data/cloud/cloudWaitlist.js',
  'data/cloud/cloudNotify.js',
  'data/cloud/serverWork.js',
  'data/cloud/vaultCrypto.js',
  'data/cloud/vaultKeyStore.js',
  'data/cloud/syncRecords.js',
  'data/cloud/cloudSync.js',
  'data/cloud/syncState.js',
  'data/cloud/syncActivity.js',
  'data/cloud/syncLost.js',
  'data/cloud/vaultPasskey.js',
  'data/companionExport.js',
  'data/contactRepo.js',
  'data/contractRepo.js',
  'data/contractAddOns.js',
  'data/contractForms.js',
  'data/contractSend.js',
  'data/esignTemplates.js',
  'data/prefillGuide.js',
  'data/prefillSamples.js',
  'data/csvImport.js',
  'data/csvImportHelp.js',
  'data/csvBatch.js',
  'data/depositRequest.js',
  'data/calendarMath.js',
  'data/dateUtils.js',
  'data/safeHref.js',
  'data/dogCare.js',
  'data/careVisit.js',
  'data/healthTestLog.js',
  'data/db.js',
  'data/demoMode.js',
  'data/documentRepo.js',
  'data/dogRepo.js',
  'data/dogTitles.js',
  'data/collarColor.js',
  'data/registryCountries.js',
  'data/dropbox.js',
  'data/editionConfig.js',
  'data/editionTour.js',
  'data/eventRepo.js',
  'data/expenseRepo.js',
  'data/extraCharges.js',
  'data/familyExtras.js',
  'data/transportFee.js',
  'data/pickupSlots.js',
  'data/pickupSetup.js',
  'data/familyPickup.js',
  'data/backOut.js',
  'data/fileRepo.js',
  'data/fureverContentPack.js',
  'data/fureverSeedExport.js',
  'data/fureverIdentity.js',
  'data/googleDrive.js',
  'data/importExport.js',
  'data/restoreMatch.js',
  'data/license.js',
  'data/incomeView.js',
  'data/paymentSchedule.js',
  'data/receivedCredits.js',
  'data/integrationApply.js',
  'data/integrationEvents.js',
  'data/jotformKeyStore.js',
  'data/kennelportApi.js',
  'data/kennelportLink.js',
  'data/kennelportLinkStore.js',
  'data/portalFeed.js',
  'data/portalFeedSync.js',
  'data/siteExport.js',
  'data/websiteAddress.js',
  'data/kelsSetup.js',
  'data/kelsFavorites.js',
  'data/kelsFind.js',
  'data/kelsAbout.js',
  'data/kelsKnowledge.js',
  'data/kelsUnderstand.js',
  'data/kennelCard.js',
  'data/dogCard.js',
  'data/kennelRepo.js',
  'data/kennelScope.js',
  'data/litterFinances.js',
  'data/kennelSetup.js',
  'data/kennelSetupCopy.js',
  'data/kennelTree.js',
  'data/dogSearch.js',
  'data/findRecords.js',
  'data/fosteredPups.js',
  'data/registryNames.js',
  'data/guidedDogs.js',
  'data/guidedPeople.js',
  'data/guidedForm.js',
  'data/guidedFoster.js',
  'data/contactSearch.js',
  'data/doNotSell.js',
  'data/doNotSellRepo.js',
  'data/guidedLitter.js',
  'data/litterCheckin.js',
  'data/goHome.js',
  'data/studRules.js',
  'data/prepPups.js',
  'data/accountHealth.js',
  'data/litterMove.js',
  'data/litterRepo.js',
  'data/nudges.js',
  'data/nudgeState.js',
  'data/ocr.js',
  'data/pairingRepo.js',
  'data/paymentLinks.js',
  'data/payMethods.js',
  'data/costCover.js',
  'data/discounts.js',
  'assets/litterMoveUI.js',
  'data/pedigreeEdit.js',
  'data/pedigreeWalk.js',
  'data/pedigreeImport.js',
  'data/pedigreeParse.js',
  'data/pedigreeReader.js',
  'data/akcPedigreePage.js',
  'data/pdfBuild.js',
  'data/processingFees.js',
  'data/referralShare.js',
  'data/proPages.js',
  'data/puppyDefaults.js',
  'data/recordDetach.js',
  'data/linkedDelete.js',
  'data/recordMerge.js',
  'data/duplicateScan.js',
  'data/applicationDuplicates.js',
  'data/referenceRegistry.js',
  'data/repoBase.js',
  'data/reportCatalog.js',
  'data/reportMath.js',
  'data/moneyReport.js',
  'data/yearReview.js',
  'data/breedingReports.js',
  'data/waitlistReports.js',
  'data/rosterCount.js',
  'data/saleDefaults.js',
  'data/saleChecks.js',
  'data/pendingSale.js',
  'data/recordDeposit.js',
  'data/saleRepo.js',
  'data/sampleData.js',
  'data/scopePredicates.js',
  'data/showPoints.js',
  'data/seedImport.js',
  'data/settings.js',
  'data/syncApply.js',
  'data/studServiceRepo.js',
  'data/stripeApi.js',
  'data/stripeKeyStore.js',
  'data/stripeLinks.js',
  'data/syncRegistry.js',
  'data/tidyRules.js',
  'data/vocab.js',
  'data/waitlistActions.js',
  'data/waitlistCrypto.js',
  'data/waitlistEntryRepo.js',
  'data/waitlistEvents.js',
  'data/waitlistFeeLinks.js',
  'data/waitlistFeePay.js',
  'data/waitlistForm.js',
  'data/waitlistPolicies.js',
  'data/programSuggest.js',
  'data/waitlistInbox.js',
  'data/waitlistEmails.js',
  'data/waitlistOutbox.js',
  'data/waitlistOfferRepo.js',
  'data/waitlistProgramRepo.js',
  'data/picksPreview.js',
  'data/waitlistProjection.js',
  'data/waitlistRules.js',
  'data/waitlistFamilyRules.js',
  'data/waitlistStanding.js',
  'data/waitlistReview.js',
  'data/wizardState.js',
  'data/wizardSteps.js',
  'pages/active-breeding.html',
  'pages/active-breeding.js',
  'pages/board.html',
  'pages/board.js',
  'pages/breeding.html',
  'pages/breeding.js',
  'pages/calendar.html',
  'pages/calendar.js',
  'pages/dashboard.html',
  'pages/dashboard.js',
  'pages/import-batch.html',
  'pages/import-batch.js',
  'pages/dog-import.html',
  'pages/dog-import.js',
  'pages/dog.html',
  'pages/dog.js',
  'pages/dogs.html',
  'pages/dogs.js',
  'pages/event-import.html',
  'pages/event-import.js',
  'pages/expense-import.html',
  'pages/expense-import.js',
  'pages/financials.html',
  'pages/financials.js',
  'pages/import-export.html',
  'pages/import-export.js',
  'pages/kels.html',
  'pages/kels.js',
  'pages/litter-import.html',
  'pages/litter-import.js',
  'pages/litter.html',
  'pages/litter.js',
  'pages/litters.html',
  'pages/litters.js',
  'pages/live-births.html',
  'pages/live-births.js',
  'pages/pairing-import.html',
  'pages/pairing-import.js',
  'pages/pairing.html',
  'pages/pairing.js',
  'pages/pairings.html',
  'pages/pairings.js',
  'pages/pedigree.html',
  'pages/pedigree.js',
  'pages/pedigree-import.html',
  'pages/pedigree-import.js',
  'pages/reminders.html',
  'pages/reminders.js',
  'pages/roster.html',
  'pages/roster.js',
  'pages/sale-import.html',
  'pages/sale-import.js',
  'pages/sale.html',
  'pages/sale.js',
  'pages/sales.html',
  'pages/sales.js',
  'pages/scheduled-placements.html',
  'pages/scheduled-placements.js',
  'pages/settings.html',
  'pages/settings.js',
  'pages/today.html',
  'pages/today.js',
  'pages/upcoming.html',
  'pages/upcoming.js',
  'vendor/dexie.min.mjs',
  'vendor/gsi/client.js',
  'vendor/lz-string.min.mjs',
  'vendor/papaparse.min.mjs',
  'vendor/pdfjs/pdf.min.mjs',
  'vendor/pdfjs/pdf.worker.min.mjs',
  'vendor/tesseract/eng.traineddata.gz',
  'vendor/tesseract/tesseract-core-simd-lstm.wasm.js',
  'vendor/tesseract/tesseract.esm.min.js',
  'vendor/tesseract/worker.min.js',
  'resources/common_tests_by_breed_seed.csv',
];

// Every file is fetched with `cache: 'reload'`, past the browser's HTTP cache.
// A plain addAll could take a stale copy of a file the browser still held (the
// host lets browsers keep files for minutes), and that stale copy would then be
// served from this cache until the next CACHE_NAME bump: the go-live deploy
// left a browser on the old editionConfig.js (cloudUrl null) this way.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names.filter((name) => name !== CACHE_NAME && name !== NOTIFY_CACHE).map((name) => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

// --- App alerts (docs/KennelOS_Notifications_Plan.md §2.3) ----------------------------
// A push carries no text. The worker asks the server what to show, proving itself
// with its subscription's own secret; the server's address is the note
// data/cloud/cloudNotify.js leaves in NOTIFY_CACHE (kept across CACHE_NAME bumps).
// Whatever goes wrong, a plain alert still shows: a push must always show one.
const NOTIFY_CACHE = 'kennelos-notify';
const PLAIN_ALERT = { title: 'KennelOS', body: 'Something new on your waitlist.', path: 'pages/today.html', tag: 'kennelos-waitlist' };

async function alertText() {
  try {
    const config = await (await (await caches.open(NOTIFY_CACHE)).match('config'))?.json();
    const sub = await self.registration.pushManager.getSubscription();
    if (!config?.api || !sub) return PLAIN_ALERT;
    const { endpoint, keys } = sub.toJSON();
    const res = await fetch(`${config.api}/notify/push/pending`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endpoint, auth: keys.auth })
    });
    if (!res.ok) return PLAIN_ALERT;
    const t = await res.json();
    return { ...PLAIN_ALERT, ...t };
  } catch {
    return PLAIN_ALERT;
  }
}

self.addEventListener('push', (event) => {
  event.waitUntil(alertText().then((t) => self.registration.showNotification(t.title, {
    body: t.body, tag: t.tag, renotify: true,
    icon: 'assets/icons/icon-192.png', badge: 'assets/icons/favicon-32.png',
    data: { path: t.path }
  })));
});

// Tapping an alert: the app's window, if one is open, goes to the page; else a new one.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const path = String(event.notification.data?.path || PLAIN_ALERT.path);
  const url = new URL(/^pages\/[\w-]+\.html(\?[\w=%&.-]*)?$/.test(path) ? path : PLAIN_ALERT.path, self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
    const win = wins.find((w) => w.url.startsWith(self.registration.scope));
    if (win) return win.focus().then((w) => (w || win).navigate(url)).catch(() => self.clients.openWindow(url));
    return self.clients.openWindow(url);
  }));
});

// Cache-first for same-origin GET requests; falls through to the network
// untouched for everything else (cross-origin, non-GET).
//
// Query strings are ignored for BOTH the lookup and the write. A record URL like
// `pages/dog.html?id=<uuid>` is the same static shell as the precached
// `pages/dog.html` — the page reads its id from the query at runtime — so:
//   - matching with { ignoreSearch: true } serves the precached shell for any id,
//     which also makes a never-before-visited record open offline; and
//   - runtime-caching only query-less responses stops the cache from growing one
//     entry per visited record (the old handler `cache.put`-ed every distinct
//     `?id=…`, an unbounded leak that only a CACHE_NAME rollover ever cleared).
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok && !url.search) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
