(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const els = {
    peopleCount: $('peopleCount'), peopleList: $('peopleList'),
    myAvatar: $('myAvatar'), myName: $('myName'), myActivityLabel: $('myActivityLabel'),
    profilePopoverBanner: $('profilePopoverBanner'), profilePopoverAvatar: $('profilePopoverAvatar'), profilePopoverName: $('profilePopoverName'), profilePopoverDescription: $('profilePopoverDescription'),
    profileButton: $('profileButton'),
    chatTitle: $('chatTitle'), roomSubtitle: $('roomSubtitle'), callButton: $('callButton'), messages: $('messages'),
    welcomeCard: $('welcomeCard'), composerWrap: $('composerWrap'), messageInput: $('messageInput'), sendButton: $('sendButton'), attachButton: $('attachButton'), emojiButton: $('emojiButton'), emojiPanel: $('emojiPanel'), gifButton: $('gifButton'), gifPanel: $('gifPanel'), gifSearchInput: $('gifSearchInput'), gifSearchButton: $('gifSearchButton'), gifResults: $('gifResults'),
    friendCodeDisplay: $('friendCodeDisplay'), copyFriendCodeButton: $('copyFriendCodeButton'), friendCodeInput: $('friendCodeInput'), sendFriendRequestButton: $('sendFriendRequestButton'),
        friendRequestsList: $('friendRequestsList'), sidebarListHeading: $('sidebarListHeading'), addFriendButton: $('addFriendButton'), navFriendsButton: $('navFriendsButton'), navMessagesButton: $('navMessagesButton'),
    fileInput: $('fileInput'), incomingCall: $('incomingCall'), incomingName: $('incomingName'), incomingAvatar: $('incomingAvatar'),
    acceptCall: $('acceptCall'), declineCall: $('declineCall'), callBar: $('callBar'), callStatus: $('callStatus'),
    callTimer: $('callTimer'), pttButton: $('pttButton'), muteButton: $('muteButton'), hangupButton: $('hangupButton'), remoteAudio: $('remoteAudio'), micMonitorAudio: $('micMonitorAudio'), toast: $('toast'),
    activeCallCard: $('activeCallCard'), callMyAvatar: $('callMyAvatar'), callPeerAvatar: $('callPeerAvatar'), callPeerName: $('callPeerName'), callCardTimer: $('callCardTimer'), callCardMic: $('callCardMic'), callCardDeafen: $('callCardDeafen'), callCardHangup: $('callCardHangup'), callQuality: $('callQuality'),
        appDialog: $('appDialog'), appDialogIcon: $('appDialogIcon'), appDialogTitle: $('appDialogTitle'), appDialogText: $('appDialogText'), appDialogCancel: $('appDialogCancel'), appDialogConfirm: $('appDialogConfirm'),
       friendProfile: $('friendProfile'), fpClose: $('fpClose'), fpBanner: $('fpBanner'), fpAvatar: $('fpAvatar'), fpName: $('fpName'), fpStatus: $('fpStatus'), fpDescription: $('fpDescription'), fpCode: $('fpCode'), fpCall: $('fpCall'), fpMessage: $('fpMessage'), fpBlock: $('fpBlock'), fpRemove: $('fpRemove'),
       uiScaleRange: $('uiScaleRange'), uiScaleValue: $('uiScaleValue'),settingsButton: $('settingsButton'), settingsOverlay: $('settingsOverlay'),
    closeSettings: $('closeSettings'), cancelSettings: $('cancelSettings'), saveSettingsButton: $('saveSettingsButton'),
    settingsKicker: $('settingsKicker'), settingsTitle: $('settingsTitle'), settingsSaveHint: $('settingsSaveHint'),
    micDeviceSelect: $('micDeviceSelect'), speakerDeviceSelect: $('speakerDeviceSelect'), refreshAudioDevices: $('refreshAudioDevices'),
    noiseSuppressionInput: $('noiseSuppressionInput'), echoCancellationInput: $('echoCancellationInput'), autoGainInput: $('autoGainInput'), micTestButton: $('micTestButton'), micTestStatus: $('micTestStatus'), micMeterFill: $('micMeterFill'),
    profileBannerPreview: $('profileBannerPreview'), profileAvatarPreview: $('profileAvatarPreview'), profileNamePreview: $('profileNamePreview'), avatarUploadButton: $('avatarUploadButton'), avatarFileInput: $('avatarFileInput'), avatarRemoveButton: $('avatarRemoveButton'),
    bannerUploadButton: $('bannerUploadButton'), bannerFileInput: $('bannerFileInput'), bannerRemoveButton: $('bannerRemoveButton'),
    profileNameInput: $('profileNameInput'), profileEmailInput: $('profileEmailInput'), profilePhoneInput: $('profilePhoneInput'), profileBannerSelect: $('profileBannerSelect'), profileFrameSelect: $('profileFrameSelect'),
    activityEnabledInput: $('activityEnabledInput'), activityAutoDetectInput: $('activityAutoDetectInput'), activityInput: $('activityInput'), profileDescriptionInput: $('profileDescriptionInput'),
    quickAudioPanel: $('quickAudioPanel'), quickMicButton: $('quickMicButton'), quickOutputButton: $('quickOutputButton'), quickMicSelect: $('quickMicSelect'), quickOutputSelect: $('quickOutputSelect'), quickOutputVolume: $('quickOutputVolume'), quickOutputVolumeLabel: $('quickOutputVolumeLabel'),
    notificationSoundPack: $('notificationSoundPack'), notificationOverviewStatus: $('notificationOverviewStatus'), notifyNewMessages: $('notifyNewMessages'), notifyCurrentChannel: $('notifyCurrentChannel'), notifyIncomingCall: $('notifyIncomingCall'), notifyMuteAll: $('notifyMuteAll'),
    notifyDesktop: $('notifyDesktop'), notifyTaskbar: $('notifyTaskbar'), notifyStreams: $('notifyStreams'), notifyAnniversary: $('notifyAnniversary'), notifyFriendsOnline: $('notifyFriendsOnline'), notifyServerEvents: $('notifyServerEvents'), notifyProfileUpdates: $('notifyProfileUpdates'), notifyReactions: $('notifyReactions'), previewNotificationSounds: $('previewNotificationSounds')
  };

      const storage = {
    name: 'ryadom-name',
    profile: 'ryadom-profile',
    audio: 'ryadom-audio',
    outputVolume: 'ryadom-output-volume',
    outputMuted: 'ryadom-output-muted',
    notifications: 'ryadom-notifications',
    theme: 'ryadom-theme',
    uiScale: 'ryadom-ui-scale',
    activity: 'ryadom-activity-enabled',
    activityAuto: 'ryadom-activity-auto',
    activityText: 'ryadom-activity-text',
    userCode: 'kakashke-user-code',
    friends: 'kakashke-friends',
    friendRequests: 'kakashke-friend-requests',
    blocked: 'kakashke-blocked',
    history: (conversation) => `kakashke-dm-${conversation}`
  };
  const params = new URLSearchParams(location.search);
  const isDesktop = Boolean(window.ryadomDesktop?.isDesktop) || params.get('desktop') === '1';

    function readStoredObject(key, fallback) {
    try { return { ...fallback, ...JSON.parse(localStorage.getItem(key) || '{}') }; }
    catch { return { ...fallback }; }
  }

  function readStoredArray(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function readHistory(conversation = activeChatCode || room) {
    try { return JSON.parse(localStorage.getItem(storage.history(conversation)) || '[]').slice(-80); }
    catch { return []; }
  }

  function saveHistory(conversation = activeChatCode || room, items = history) {
    try {
      localStorage.setItem(storage.history(conversation), JSON.stringify(items.slice(-80)));
    } catch {
      const reduced = items.slice(-35);
      if (conversation === activeChatCode) history = reduced;
      try { localStorage.setItem(storage.history(conversation), JSON.stringify(reduced)); } catch {}
    }
  }

  const friendCodeAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function makeFriendCode() {
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    return `KM-${Array.from(bytes, (byte) => friendCodeAlphabet[byte % friendCodeAlphabet.length]).join('')}`;
  }
  const savedFriendCode = localStorage.getItem(storage.userCode) || '';
  const myFriendCode = /^KM-[A-Z0-9]{8}$/i.test(savedFriendCode) ? savedFriendCode.toUpperCase() : makeFriendCode();
  localStorage.setItem(storage.userCode, myFriendCode);

  let profile = readStoredObject(storage.profile, { nickname: '', description: '', email: '', phone: '', avatar: '', banner: 'forest', bannerPhoto: '', frame: 'none' });
  let audioSettings = readStoredObject(storage.audio, { inputId: '', outputId: '', noiseSuppression: true, echoCancellation: true, autoGainControl: true });
  const savedOutputVolume = Number(localStorage.getItem(storage.outputVolume) ?? 100);
  let outputVolume = Number.isFinite(savedOutputVolume) ? Math.max(0, Math.min(100, savedOutputVolume)) : 100;
  let outputMuted = localStorage.getItem(storage.outputMuted) === 'true';
  let notificationSettings = readStoredObject(storage.notifications, {
    soundPack: 'winter', muteAllSounds: false, newMessages: true, currentChannel: true, incomingCall: true,
    desktop: false, taskbar: true, streams: true, anniversary: true, friendsOnline: true, serverEvents: true, profileUpdates: false, reactions: true
  });
  let theme = localStorage.getItem(storage.theme) || 'forest';
  let activityEnabled = localStorage.getItem(storage.activity) !== 'false';
  let activityAutoDetect = localStorage.getItem(storage.activityAuto) !== 'false';
  let activityText = localStorage.getItem(storage.activityText) || '';
  let detectedGame = '';
  let gameDetectionBusy = false;
  let name = profile.nickname || localStorage.getItem(storage.name);
  if (!name) {
    name = `Гость ${String(Math.floor(100 + Math.random() * 900))}`;
    localStorage.setItem(storage.name, name);
  }
  name = name.slice(0, 28);
  profile.nickname = name;
  let supabaseUserId = null;
let supabaseReady = false;
let supabaseAuthPromise = null
  let peers = [];
  let friends = readStoredArray(storage.friends).filter((friend) => /^KM-[A-Z0-9]{8}$/i.test(friend?.code || '') && friend.code.toUpperCase() !== myFriendCode);
  let incomingFriendRequests = readStoredArray(storage.friendRequests).filter((request) => /^KM-[A-Z0-9]{8}$/i.test(request?.from?.code || ''));
    let blocked = new Set(
    readStoredArray(storage.blocked)
      .map((code) => normalizeFriendCode(code))
      .filter(Boolean)
  );
  const onlineFriends = new Map();
  const knownFriendPresence = new Set();

  // Отдельные P2P-соединения для личных чатов
const chatPeers = new Map();

  let activeChatCode = '';
  let activeSidebarView = 'friends';
  const pendingOutgoingMessages = new Map();
  let history = [];
  let toastTimer = null;
  let pendingIncoming = null;
  let activeCall = null;
  let pushToTalkPressed = false;
  let micOverride = true;
  let activeSettingsTab = 'audio';
  let activePersonalTab = 'theme';
  let draftAvatar = profile.avatar;
  let draftBannerPhoto = profile.bannerPhoto || '';
  let micTestStream = null;
  let startupMicStream = null;
  let micTestContext = null;
  let micTestFrame = 0;
  let deafened = false;
  let voiceAnalyser = null;
  let voiceContext = null;
  let voiceFrame = 0;
  let speakLevel = 0;
  let qualityTimer = null;
  let lastMicOverrideBeforeDeafen = false;

  const notificationFieldMap = {
    soundPack: 'notificationSoundPack', newMessages: 'notifyNewMessages', currentChannel: 'notifyCurrentChannel',
    incomingCall: 'notifyIncomingCall', muteAllSounds: 'notifyMuteAll', desktop: 'notifyDesktop', taskbar: 'notifyTaskbar',
    streams: 'notifyStreams', anniversary: 'notifyAnniversary', friendsOnline: 'notifyFriendsOnline', serverEvents: 'notifyServerEvents',
    profileUpdates: 'notifyProfileUpdates', reactions: 'notifyReactions'
  };

 let rtcConfig = window.RYADOM_RTC_CONFIG || {
  iceServers: [
    { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }
  ]
};

async function loadRtcConfig() {
  console.log('[RTC] Получаем TURN-серверы...');

  const { data, error } = await window.supabase.functions.invoke(
    'get-turn-credentials'
  );

  if (error) {
    console.error('[RTC] Ошибка получения TURN:', error);
    throw error;
  }

  if (!Array.isArray(data?.iceServers) || data.iceServers.length === 0) {
    throw new Error('Metered не вернул список ICE-серверов');
  }

  rtcConfig = {
    iceServers: data.iceServers
  };

  console.log('[RTC] TURN-серверы успешно загружены:', rtcConfig.iceServers.length);
}

    function readHistory(conversation = activeChatCode) {
    if (!conversation) return [];
    if (isBlocked(conversation)) return [];
    try { return JSON.parse(localStorage.getItem(storage.history(conversation)) || '[]').slice(-80); }
    catch { return []; }
  }

  function saveHistory(conversation = activeChatCode, items = history) {
    if (!conversation) return;
    try {
      localStorage.setItem(storage.history(conversation), JSON.stringify(items.slice(-80)));
    } catch {
      const reduced = items.slice(-35);
      if (conversation === activeChatCode) history = reduced;
      try { localStorage.setItem(storage.history(conversation), JSON.stringify(reduced)); } catch { /* memory-only fallback */ }
    }
  }

  function hash(value) {
    let result = 0;
    for (let i = 0; i < value.length; i++) result = ((result << 5) - result + value.charCodeAt(i)) | 0;
    return Math.abs(result);
  }

  function initials(value) {
    const words = value.trim().split(/\s+/).filter(Boolean);
    return (words.length > 1 ? words[0][0] + words[words.length - 1][0] : (words[0] || '?').slice(0, 2)).toUpperCase();
  }

  function makeAvatar(value, extraClass = '', photo = '', frame = 'none') {
    const el = document.createElement('span');
    el.className = `avatar ${extraClass}`.trim();
    const hue = 90 + hash(value) % 120;
    el.style.backgroundColor = `hsl(${hue} 20% 25%)`;
    el.style.color = `hsl(${hue} 65% 78%)`;
    el.textContent = photo ? '' : initials(value);
    if (photo) { el.style.backgroundImage = `url("${photo}")`; el.classList.add('has-image'); }
    if (['glow', 'gold', 'orbit'].includes(frame)) el.classList.add(`frame-${frame}`);
    return el;
  }

  function updateIdentity() {
    els.myName.textContent = name;
    els.myAvatar.textContent = initials(name);
    els.myAvatar.title = name;
    setProfileAvatar(els.myAvatar, profile.avatar, name, profile.frame);
    const shownActivity = getSharedActivity();
    els.myActivityLabel.textContent = activityEnabled && shownActivity ? shownActivity : 'Мой профиль';
    els.myActivityLabel.title = els.myActivityLabel.textContent;
    document.title = `Kakashke Meet — ${name}`;
    updateProfilePreview();
  }

  function getSharedActivity() {
    return activityAutoDetect && detectedGame ? detectedGame : activityText;
  }

  async function pollCurrentGame() {
    if (!isDesktop || !window.ryadomDesktop?.detectCurrentGame || !activityEnabled || !activityAutoDetect || gameDetectionBusy) return;
    gameDetectionBusy = true;
    try {
      const currentGame = String(await window.ryadomDesktop.detectCurrentGame() || '').trim().slice(0, 60);
      if (currentGame !== detectedGame) {
        detectedGame = currentGame;
        updateIdentity();
        updatePeers(peers);
      }
    } catch (error) {
      console.warn('Automatic game detection failed:', error);
    } finally {
      gameDetectionBusy = false;
    }
  }

  function setProfileAvatar(element, image, label, frame) {
    element.classList.remove('frame-glow', 'frame-gold', 'frame-orbit');
    if (frame && frame !== 'none') element.classList.add(`frame-${frame}`);
    element.textContent = image ? '' : initials(label);
    element.style.backgroundImage = image ? `url("${image}")` : '';
    element.classList.toggle('has-image', Boolean(image));
  }

  function updateProfilePreview() {
    if (!els.profileAvatarPreview) return;
    const previewName = els.profileNameInput?.value.trim() || name;
    const description = els.profileDescriptionInput?.value.trim() || profile.description || 'Добавь описание в настройках профиля.';
    const editingAppearance = !els.settingsOverlay.hidden && activeSettingsTab === 'appearance';
    const banner = editingAppearance ? els.profileBannerSelect.value : profile.banner;
    const frame = editingAppearance ? els.profileFrameSelect.value : profile.frame;
    els.profileNamePreview.textContent = previewName;
    setProfileAvatar(els.profileAvatarPreview, draftAvatar, previewName, frame);
    els.profileBannerPreview.className = `profile-banner-preview banner-${banner}`;
    els.profileBannerPreview.style.backgroundImage = draftBannerPhoto ? `linear-gradient(180deg,transparent 30%,#090d0bcc),url("${draftBannerPhoto}")` : '';
    els.profilePopoverName.textContent = previewName;
    els.profilePopoverDescription.textContent = description;
    setProfileAvatar(els.profilePopoverAvatar, draftAvatar, previewName, frame);
    els.profilePopoverBanner.className = `profile-popover-banner banner-${banner}`;
    els.profilePopoverBanner.style.backgroundImage = draftBannerPhoto ? `linear-gradient(180deg,transparent 20%,#090d0bcc),url("${draftBannerPhoto}")` : '';
  }

  function applyTheme(value) {
    const next = ['forest', 'ocean', 'violet'].includes(value) ? value : 'forest';
    document.documentElement.dataset.theme = next;
    theme = next;
  }

    function applyUiScale(value) {
    const parsed = Number(value);
    const scale = Number.isFinite(parsed)
      ? Math.min(130, Math.max(80, Math.round(parsed / 5) * 5))
      : 100;

   const factor = scale / 100;
document.body.style.zoom = String(factor);

const appShell = document.querySelector('.app-shell');
if (appShell) {
  appShell.style.width = '100%';
  appShell.style.height = `calc(100vh / ${factor})`;
  appShell.style.minHeight = '0';
}

const settingsDialog = document.querySelector('.settings-dialog');
if (settingsDialog) {
  const dialogHeight = Math.max(300, (window.innerHeight - 32) / factor);
  settingsDialog.style.height = `${dialogHeight}px`;
  settingsDialog.style.maxHeight = `${dialogHeight}px`;
}

    if (els.uiScaleRange) els.uiScaleRange.value = String(scale);
    if (els.uiScaleValue) els.uiScaleValue.textContent = `${scale}%`;

    localStorage.setItem(storage.uiScale, String(scale));
  }

  function getAudioConstraints(settings = audioSettings) {
    const audio = {
      echoCancellation: Boolean(settings.echoCancellation),
      noiseSuppression: Boolean(settings.noiseSuppression),
      autoGainControl: Boolean(settings.autoGainControl)
    };
    if (settings.inputId) audio.deviceId = { exact: settings.inputId };
    return { audio, video: false };
  }
async function initializeStartupMicrophone() {
  if (startupMicStream?.getAudioTracks().some((track) => track.readyState === 'live')) {
    return startupMicStream;
  }

  try {
    startupMicStream = await navigator.mediaDevices.getUserMedia(getAudioConstraints());
    startupMicStream.getAudioTracks().forEach((track) => {
      track.enabled = true;
    });

    console.log('[Audio] Микрофон готов к работе');
    return startupMicStream;
  } catch (error) {
    startupMicStream = null;
    console.error('[Audio] Не удалось включить микрофон:', error);
    showToast('Не удалось включить микрофон. Проверь разрешения Windows.');
    return null;
  }
}
  function getAudioSettingsFromControls() {
    return {
      inputId: els.micDeviceSelect.value,
      outputId: els.speakerDeviceSelect.value,
      noiseSuppression: els.noiseSuppressionInput.checked,
      echoCancellation: els.echoCancellationInput.checked,
      autoGainControl: els.autoGainInput.checked
    };
  }

  function restartMicTestIfActive() {
    if (!micTestStream) return;
    stopMicTest();
    startMicTest();
  }

  async function refreshAudioDevices(requestPermission = false) {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    let permissionStream;
    try {
      if (requestPermission) {
        permissionStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      }
      const devices = await navigator.mediaDevices.enumerateDevices();
      const inputs = devices.filter((device) => device.kind === 'audioinput');
      const outputs = devices.filter((device) => device.kind === 'audiooutput');
      const fill = (select, list, defaultLabel, selectedId) => {
        const previous = selectedId || select.value;
        select.replaceChildren(new Option(defaultLabel, ''));
        for (const [index, device] of list.entries()) {
          const label = device.label || `${device.kind === 'audioinput' ? 'Микрофон' : 'Устройство вывода'} ${index + 1}`;
          select.add(new Option(label, device.deviceId));
        }
        select.value = list.some((device) => device.deviceId === previous) ? previous : '';
      };
      fill(els.micDeviceSelect, inputs, 'Системный микрофон по умолчанию', audioSettings.inputId);
      fill(els.speakerDeviceSelect, outputs, 'Системное устройство по умолчанию', audioSettings.outputId);
      fill(els.quickMicSelect, inputs, 'По умолчанию', audioSettings.inputId);
      fill(els.quickOutputSelect, outputs, 'По умолчанию', audioSettings.outputId);
      if (requestPermission) showToast('Список аудиоустройств обновлён');
    } catch (error) {
      console.warn('Could not enumerate audio devices:', error);
      if (requestPermission) showToast('Не удалось получить доступ к микрофону');
    } finally {
      permissionStream?.getTracks().forEach((track) => track.stop());
    }
  }

  async function applyAudioOutput() {
    els.remoteAudio.volume = outputVolume / 100;
    els.remoteAudio.muted = outputMuted;
    updateQuickAudioButtons();
    if (typeof els.remoteAudio.setSinkId !== 'function') {
      if (audioSettings.outputId) showToast('Выбор устройства вывода не поддерживается');
      return;
    }
    try { await els.remoteAudio.setSinkId(audioSettings.outputId || 'default'); }
    catch (error) { console.warn('Could not change output device:', error); showToast('Не получилось выбрать это устройство вывода'); }
  }

  async function applyAudioPreferencesToCall() {
    if (!activeCall?.localStream) return;
    try {
      const replacement = await navigator.mediaDevices.getUserMedia(getAudioConstraints());
      const nextTrack = replacement.getAudioTracks()[0];
      const previousTracks = activeCall.localStream.getAudioTracks();
      const sender = activeCall.pc?.getSenders().find((item) => item.track?.kind === 'audio');
      if (sender) await sender.replaceTrack(nextTrack);
      for (const track of previousTracks) track.stop();
      activeCall.localStream = replacement;
      syncMicState();
    } catch (error) {
      console.warn('Could not apply audio settings during call:', error);
      showToast('Настройки микрофона применятся при следующем звонке');
    }
  }

  function stopMicTest() {
    if (micTestFrame) cancelAnimationFrame(micTestFrame);
    micTestFrame = 0;
    micTestStream?.getTracks().forEach((track) => track.stop());
    micTestStream = null;
    els.micMonitorAudio.pause();
    els.micMonitorAudio.srcObject = null;
    if (micTestContext) micTestContext.close().catch(() => {});
    micTestContext = null;
    if (els.micMeterFill) els.micMeterFill.style.width = '0%';
    if (els.micTestButton) els.micTestButton.textContent = 'Проверить';
    if (els.micTestStatus) els.micTestStatus.textContent = 'Нажми и скажи пару слов';
  }

  async function startMicTest() {
    if (micTestStream) { playUiSound('micTestStop'); stopMicTest(); return; }
    playUiSound('micTestStart');
    try {
      const currentSettings = getAudioSettingsFromControls();
      micTestStream = await navigator.mediaDevices.getUserMedia(getAudioConstraints(currentSettings));
      els.micMonitorAudio.srcObject = micTestStream;
      els.micMonitorAudio.volume = 0.65;
      if (typeof els.micMonitorAudio.setSinkId === 'function') {
        await els.micMonitorAudio.setSinkId(currentSettings.outputId || 'default');
      }
      await els.micMonitorAudio.play();
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Audio meter unavailable');
      micTestContext = new AudioContextClass();
      await micTestContext.resume();
      const source = micTestContext.createMediaStreamSource(micTestStream);
      const analyser = micTestContext.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const samples = new Uint8Array(analyser.fftSize);
      els.micTestStatus.textContent = 'Ты слышишь себя — скажи пару слов';
      els.micTestButton.textContent = 'Остановить';
      const draw = () => {
        analyser.getByteTimeDomainData(samples);
        let energy = 0;
        for (const value of samples) energy += (value - 128) ** 2;
        const level = Math.min(100, Math.round(Math.sqrt(energy / samples.length) * 2.8));
        els.micMeterFill.style.width = `${level}%`;
        micTestFrame = requestAnimationFrame(draw);
      };
      draw();
    } catch (error) {
      console.warn('Microphone check failed:', error);
      stopMicTest();
      showToast('Не удалось открыть выбранный микрофон');
    }
  }

  function updatePeers(list) {
  peers = list;

  onlineFriends.clear();

  for (const peer of peers) {
    const code = normalizeFriendCode(peer.code);

    if (
      code &&
      friends.some((friend) => friend.code === code) &&
      !blocked.has(code)
    ) {
      onlineFriends.set(code, peer);
    }
  }

  renderFriendList();
  updateChatHeader();
}

  function renderFriendRequests() {
    els.friendRequestsList.replaceChildren();
    if (!incomingFriendRequests.length) return;
    const heading = document.createElement('div');
    heading.className = 'friend-request-heading';
    heading.textContent = 'ЗАПРОСЫ В ДРУЗЬЯ';
    els.friendRequestsList.append(heading);
    for (const request of incomingFriendRequests) {
      const row = document.createElement('div');
      row.className = 'friend-request-row';
      const copy = document.createElement('div');
      copy.className = 'friend-request-copy';
      const strong = document.createElement('strong');
      strong.textContent = request.from.name || request.from.code;
      const small = document.createElement('small');
      small.textContent = request.from.code;
      copy.append(strong, small);
      const accept = document.createElement('button');
      accept.className = 'friend-request-accept';
      accept.type = 'button';
      accept.textContent = '✓';
      accept.title = 'Принять запрос';
      accept.addEventListener('click', () => acceptFriendRequest(request.from.code));
      const reject = document.createElement('button');
      reject.className = 'friend-request-reject';
      reject.type = 'button';
      reject.textContent = '×';
      reject.title = 'Отклонить запрос';
      reject.addEventListener('click', () => rejectFriendRequest(request.from.code));
      row.append(copy, accept, reject);
      els.friendRequestsList.append(row);
    }
  }

  function renderFriendList() {
    els.peopleList.replaceChildren();
    const visibleFriends = activeSidebarView === 'messages'
      ? friends.filter((friend) => readHistory(friend.code).length > 0)
      : friends;
    els.peopleCount.textContent = String(visibleFriends.length);
    els.sidebarListHeading.textContent = activeSidebarView === 'messages' ? 'ПЕРЕПИСКИ' : 'ДРУЗЬЯ';
    renderFriendRequests();
    if (!visibleFriends.length) {
      const empty = document.createElement('div');
      empty.className = 'friends-list-empty';
      empty.textContent = activeSidebarView === 'messages' ? 'Переписки появятся здесь' : 'Добавь друга по коду';
      els.peopleList.append(empty);
      return;
    }
    for (const friend of visibleFriends) {
      const presence = onlineFriends.get(friend.code);
      const displayName = presence?.name || friend.name || friend.code;
      const friendBlocked = isBlocked(friend.code);
      const button = document.createElement('button');
      button.className = `person-button${activeChatCode === friend.code ? ' selected' : ''}`;
      button.type = 'button';
      button.title = `${displayName} · ${presence ? 'В сети' : 'Не в сети'}`;
               const avatarEl = makeAvatar(
  displayName,
  presence && !friendBlocked ? 'online' : '',
  presence?.avatar || friend.avatar,
  presence?.frame || friend.frame
);
      avatarEl.style.cursor = 'pointer';
      avatarEl.addEventListener('click', (event) => {
        event.stopPropagation();
        event.preventDefault();
        openFriendProfile(friend.code);
      });
      button.append(avatarEl);
      const copy = document.createElement('span');
      copy.className = 'person-copy';
      const strong = document.createElement('strong');
      strong.textContent = displayName;
      const small = document.createElement('small');
      small.textContent = presence?.activity || (presence ? 'В сети' : 'Не в сети');
      copy.append(strong, small);
      button.append(copy);
      button.addEventListener('click', () => openConversation(friend.code));

      const remove = document.createElement('span');
      remove.className = 'person-remove';
      remove.textContent = '×';
      remove.title = 'Удалить из друзей';
      remove.addEventListener('click', (event) => {
        event.stopPropagation();
        event.preventDefault();
        removeFriend(friend.code);
      });
      button.append(remove);
      els.peopleList.append(button);
    }
  }


function updateChatHeader() {
  const friend = friends.find((item) => item.code === activeChatCode);
  const presence = activeChatCode ? onlineFriends.get(activeChatCode) : null;
  const mark = document.querySelector('.header-room-mark');

  if (mark && friend) {
    mark.replaceChildren(makeAvatar(
      presence?.name || friend.name || friend.code,
      presence && !isBlocked(friend.code) ? 'online' : '',
      presence?.avatar || friend.avatar,
      presence?.frame || friend.frame
    ));
  }

  if (!friend) {
    els.callButton.disabled = true;
    return;
  }

  els.chatTitle.textContent = presence?.name || friend.name || friend.code;
  els.roomSubtitle.textContent = '';
  els.roomSubtitle.hidden = true;
  els.callButton.disabled = !friend.userId || !!activeCall;

  let dot = document.getElementById('chatStatusDot');

  if (!dot) {
    dot = document.createElement('span');
    dot.id = 'chatStatusDot';
    dot.className = 'chat-status-dot';
    els.chatTitle.after(dot);
  }

  dot.classList.toggle('online', Boolean(presence) && !isBlocked(friend.code));
  dot.classList.toggle('blocked', isBlocked(friend.code));

  updateChatStatusDot(presence, friend);
  renderChatProfilePanel();
}


  function updateChatStatusDot(presence, friend) {
    const title = document.getElementById('chatTitle');
    if (!title) return;

    let dot = document.getElementById('chatStatusDot');
    if (!dot) {
      dot = document.createElement('span');
      dot.id = 'chatStatusDot';
      dot.className = 'chat-status-dot';
      title.after(dot);
    }
    const blocked = friend && typeof isBlocked === 'function' && isBlocked(friend.code);
    dot.classList.toggle('online', Boolean(presence) && !blocked);
    dot.classList.toggle('blocked', Boolean(blocked));
  }

  function plural(number, one, few, many) {
    const n = Math.abs(number) % 100;
    const last = n % 10;
    if (n > 10 && n < 20) return many;
    if (last > 1 && last < 5) return few;
    if (last === 1) return one;
    return many;
  }

  function getCallTarget(showMessage = true) {
  if (!activeChatCode) {
    if (showMessage) showToast('Сначала открой переписку с другом');
    return null;
  }

  const friend = friends.find((item) => item.code === activeChatCode);

  if (!friend?.userId) {
    if (showMessage) showToast('Не удалось найти облачный профиль друга');
    return null;
  }

  return {
    id: friend.userId,
    code: friend.code,
    name: friend.name,
    avatar: friend.avatar,
    frame: friend.frame
  };
}

  function normalizeFriendCode(value) {
    const compact = String(value || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
    return /^KM-[A-Z0-9]{8}$/.test(compact) ? compact : '';
  }

  function showHome(focusAdd = false) {
    activeChatCode = '';
    history = [];
    els.chatTitle.textContent = 'Друзья';
    els.roomSubtitle.textContent = 'Добавляй друзей по коду и начинай переписку';
        els.chatTitle.textContent = 'Друзья';
    els.roomSubtitle.hidden = true;
    document.getElementById('chatStatusDot')?.remove();
    els.callButton.disabled = true;
    els.composerWrap.hidden = true;
    els.messages.replaceChildren(els.welcomeCard);
    els.welcomeCard.hidden = false;
    renderFriendList();
        chatProfilePanelEls?.panel && (chatProfilePanelEls.panel.hidden = true);
    document.querySelector('.chat-panel')?.classList.remove('with-profile-panel');
    if (focusAdd) els.friendCodeInput.focus();
  }

  function setSidebarView(view) {
    activeSidebarView = view === 'messages' ? 'messages' : 'friends';
    els.navFriendsButton.classList.toggle('active', activeSidebarView === 'friends');
    els.navMessagesButton.classList.toggle('active', activeSidebarView === 'messages');
    renderFriendList();
  }

 async function copyMyFriendCode() {
  try {
    if (window.ryadomDesktop?.isDesktop) {
      const copied = await window.ryadomDesktop.copyText(myFriendCode);
      if (!copied) throw new Error('Не удалось скопировать код');
    } else {
      await navigator.clipboard.writeText(myFriendCode);
    }

    showToast('Твой код скопирован');
  } catch (error) {
    console.error('Ошибка копирования:', error);
    window.prompt('Скопируй свой код и отправь его другу:', myFriendCode);
  }
}

  function openConversation(code) {
     const friend = friends.find((item) => item.code === code);
  if (!friend) return;
  activeChatCode = code;
  history = readHistory(code);
    els.messages.replaceChildren();
    els.composerWrap.hidden = false;
    const presence = onlineFriends.get(code);
  els.chatTitle.textContent = presence?.name || friend.name || friend.code;

    els.roomSubtitle.hidden = true;
    els.callButton.disabled = !friend.userId || !!activeCall;
    if (!history.length) {
      const empty = document.createElement('div');
      empty.className = 'direct-empty-state';
      empty.innerHTML = '<span class="direct-empty-icon">✦</span><strong>Начни переписку</strong><small>Сообщения сохраняются в этой личной беседе.</small>';
      els.messages.append(empty);
    } else {
      for (const item of history) renderMessage(item);
    }
    renderFriendList();
    els.messageInput.focus();
        renderChatProfilePanel();
          updateChatStatusDot(presence, friend);
  }

  function addFriend(friend) {
    const code = normalizeFriendCode(friend?.code);
    if (!code || code === myFriendCode) return;
    const existing = friends.find((item) => item.code === code);
    const saved = {
  code,
  userId: friend.userId || existing?.userId || '',
  name: String(friend.name || existing?.name || code).slice(0, 28),
  avatar: String(friend.avatar || existing?.avatar || ''),
  frame: ['none', 'glow', 'gold', 'orbit'].includes(friend.frame) ? friend.frame : (existing?.frame || 'none')
};
    if (existing) Object.assign(existing, saved);
    else friends.push(saved);
    if (friend.online === false) onlineFriends.delete(code);
    else if (friend.id) onlineFriends.set(code, { ...friend, code });
    saveFriends();
  }

    async function removeFriend(code) {
    const friend = friends.find((item) => item.code === code);
    if (!friend) return;

        const displayName = friend.name || code;
    const confirmed = await appConfirm({
      title: 'Удалить из друзей?',
      text: `«${displayName}» будет удалён из списка. История переписки сохранится.`,
      confirmLabel: 'Удалить',
      cancelLabel: 'Отмена',
      icon: '×',
      danger: true
    });
    if (!confirmed) return;

    if (supabaseReady && window.supabase) {
      try {
        const { error } = await window.supabase.rpc('remove_friend_by_code', { p_friend_code: code });
        if (error) throw error;
      } catch (error) {
        console.error('[Supabase] Ошибка удаления друга:', error);
        showToast('Не удалось удалить друга. Попробуй ещё раз.');
        return;
      }
    }

    if (activeCall && activeCall.peerCode === code) {
      endCall(true);
    }

    const peer = chatPeers.get(code);
    if (peer) {
      try { peer.pc?.close(); } catch {}
      chatPeers.delete(code);
    }

    friends = friends.filter((item) => item.code !== code);
    onlineFriends.delete(code);
    saveFriends();

    if (activeChatCode === code) showHome();
        chatProfilePanelEls?.panel && (chatProfilePanelEls.panel.hidden = true);
    document.querySelector('.chat-panel')?.classList.remove('with-profile-panel');
      document.getElementById('chatStatusDot')?.remove();

    showToast(`${displayName} удалён из друзей`);
  }
function saveFriends() {
  localStorage.setItem(storage.friends, JSON.stringify(friends));
  renderFriendList();
}
    function saveBlocked() {
    localStorage.setItem(storage.blocked, JSON.stringify([...blocked]));
  }

  function isBlocked(code) {
    return blocked.has(normalizeFriendCode(code));
  }

  async function blockFriend(code) {
    const clean = normalizeFriendCode(code);
    if (!clean) return;
    const friend = friends.find((f) => f.code === clean);
    const displayName = friend?.name || clean;
    const confirmed = await appConfirm({
      title: 'Заблокировать друга?',
      text: `Сообщения и звонки от «${displayName}» будут игнорироваться. Разблокировать можно в любой момент.`,
      confirmLabel: 'Заблокировать',
      cancelLabel: 'Отмена',
      icon: '🔒',
      danger: true
    });
    if (!confirmed) return;
    blocked.add(clean);
    saveBlocked();
    if (activeCall && activeCall.peerCode === clean) endCall(true);
    if (activeChatCode === clean) {
      history = readHistory(clean);
      rerenderMessages();
    }
    renderFriendList();
    updateChatHeader();
    showToast(`${displayName} заблокирован`);
  }

  function unblockFriend(code) {
    const clean = normalizeFriendCode(code);
    if (!clean) return;
    if (!blocked.has(clean)) return;
    blocked.delete(clean);
    saveBlocked();
    if (activeChatCode === clean) {
      history = readHistory(clean);
      rerenderMessages();
    }
    renderFriendList();
    updateChatHeader();
    showToast(`${clean} разблокирован`);
  }

  function toggleBlock(code) {
    if (isBlocked(code)) unblockFriend(code);
    else blockFriend(code);
  }

 async function sendFriendRequest() {
  const code = normalizeFriendCode(els.friendCodeInput.value);

  if (!code) {
    showToast('Введи код вида KM-ABCD2345');
    els.friendCodeInput.focus();
    return;
  }

  if (code === myFriendCode) {
    showToast('Это твой собственный код');
    return;
  }

  if (friends.some((friend) => friend.code === code)) {
    showToast('Этот пользователь уже в друзьях');
    return;
  }

  if (!supabaseReady || !window.supabase) {
    showToast('Облачное подключение ещё не готово');
    return;
  }

  try {
    const { data, error } = await window.supabase.rpc(
      'send_friend_request_by_code',
      { p_friend_code: code }
    );

    if (error) throw error;

    els.friendCodeInput.value = '';

    showToast('Заявка отправлена!');
    console.log('[Supabase] Заявка отправлена:', data);

  } catch (error) {
    console.error('[Supabase] Ошибка отправки заявки:', error);

    const message = error.message || '';

    if (message.includes('USER_NOT_FOUND')) {
      showToast('Пользователь с таким кодом не найден');
    } else if (message.includes('ALREADY_FRIENDS')) {
      showToast('Вы уже друзья');
    } else if (message.includes('INCOMING_REQUEST_EXISTS')) {
      showToast('Этот пользователь уже отправил тебе заявку');
    } else if (message.includes('OWN_CODE')) {
      showToast('Это твой собственный код');
    } else {
      showToast('Не удалось отправить заявку');
    }
  }
}

  function receiveFriendRequest(request) {
    const code = normalizeFriendCode(request?.from?.code);
    if (!code || friends.some((friend) => friend.code === code)) return;
    if (!incomingFriendRequests.some((item) => item.from.code === code)) {
      incomingFriendRequests.push({ from: { ...request.from, code } });
      localStorage.setItem(storage.friendRequests, JSON.stringify(incomingFriendRequests));
      playNotificationSound('friendsOnline');
      renderFriendList();
      showToast(`${request.from.name || code} отправил запрос в друзья`);
    }
  }

  async function acceptFriendRequest(code) {
  const request = incomingFriendRequests.find(
    (item) => item.from.code === code
  );

  if (!request) return;

  if (!request.requestId) {
    showToast('Заявка не найдена в облаке. Обновляем список...');
    await loadCloudFriendRequests();
    return;
  }

  try {
    const { data: accepted, error } = await window.supabase.rpc(
      'respond_to_friend_request',
      {
        p_request_id: request.requestId,
        p_status: 'accepted'
      }
    );

    if (error) throw error;

    if (!accepted) {
      showToast('Заявка уже обработана или недоступна');
      await loadCloudFriendRequests();
      return;
    }

    incomingFriendRequests = incomingFriendRequests.filter(
      (item) => item.from.code !== code
    );

    localStorage.setItem(
      storage.friendRequests,
      JSON.stringify(incomingFriendRequests)
    );

    await loadCloudFriends();

    renderFriendList();
    showToast(`${request.from.name || code} добавлен в друзья`);

  } catch (error) {
    console.error('[Supabase] Ошибка принятия заявки:', error);
    showToast('Не удалось принять заявку');
  }
}

async function rejectFriendRequest(code) {
  const request = incomingFriendRequests.find(
    (item) => item.from.code === code
  );

  if (!request) return;

  if (!request.requestId) {
    showToast('Заявка не найдена в облаке');
    await loadCloudFriendRequests();
    return;
  }

  try {
    const { data: rejected, error } = await window.supabase.rpc(
      'respond_to_friend_request',
      {
        p_request_id: request.requestId,
        p_status: 'rejected'
      }
    );

    if (error) throw error;

    if (!rejected) {
      showToast('Заявка уже обработана');
      await loadCloudFriendRequests();
      return;
    }

    incomingFriendRequests = incomingFriendRequests.filter(
      (item) => item.from.code !== code
    );

    localStorage.setItem(
      storage.friendRequests,
      JSON.stringify(incomingFriendRequests)
    );

    renderFriendList();

  } catch (error) {
    console.error('[Supabase] Ошибка отклонения заявки:', error);
    showToast('Не удалось отклонить заявку');
  }
}

    function receiveDirectMessage(packet) {
    const code = normalizeFriendCode(packet.fromCode);
    if (!code || code === myFriendCode) return;
    if (isBlocked(code)) return;
    if (!friends.some((friend) => friend.code === code)) {
  // Друг есть в облаке, но локальный список ещё не синхронизирован.
  loadCloudFriends().catch(() => {});
  addFriend({ code, name: packet.fromName || code, userId: packet.fromId || '' });
}
    const conversation = readHistory(code);
    if (packet.id && conversation.some((item) => item.id === packet.id)) return;
    const item = {
      id: packet.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`(), fromCode: code, fromId: packet.fromId || '', fromName: packet.fromName || code,
      createdAt: packet.createdAt || new Date().toISOString(), text: packet.text || '', image: packet.image || '', imageName: packet.imageName || ''
    };
    conversation.push(item);
    saveHistory(code, conversation);
    const selected = activeChatCode === code;
    const focused = document.visibilityState === 'visible' && document.hasFocus();
    playNotificationSound(selected && focused ? 'currentChannel' : 'newMessage');
    if (selected) {
      history = conversation;
      renderMessage(item);
    }
    if (!selected || !focused) {
      showDesktopNotification('Новое сообщение', `${item.fromName}: ${item.text || 'отправил изображение'}`);
    }
    renderFriendList();
  }

  function removeFailedMessage(messageId, code) {
    const conversation = readHistory(code).filter((item) => item.id !== messageId);
    saveHistory(code, conversation);
    if (activeChatCode === code) {
      history = conversation;
      els.messages.replaceChildren();
      if (history.length) history.forEach(renderMessage);
      else openConversation(code);
    }
    renderFriendList();
  }

  function formatTime(value) {
    return new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' }).format(new Date(value));
  }

  function addMessage(message, persist = true) {
    if (!activeChatCode || !message || (!message.text && !message.image)) return;
    if (message.id && history.some((item) => item.id === message.id)) return;
    const item = {
      id: message.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`(),
      fromCode: message.fromCode || (message.fromId === supabaseUserId ? myFriendCode : ''),
      fromId: message.fromId || supabaseUserId,
      fromName: message.fromName || name,
      createdAt: message.createdAt || new Date().toISOString(),
      text: message.text || '',
      image: message.image || '',
      imageName: message.imageName || ''
    };
    history.push(item);
    if (persist) saveHistory(activeChatCode, history);
    renderMessage(item);
  }

  function mergeHistory(items) {
    const known = new Set(history.map((item) => item.id));
    for (const item of items) {
      if (!item || !item.id || known.has(item.id) || (!item.text && !item.image)) continue;
      history.push(item);
      known.add(item.id);
    }
    history.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    saveHistory();
    els.messages.replaceChildren();
    for (const item of history.slice(-80)) renderMessage(item);
  }

    function renderMessage(item) {
    const row = document.createElement('article');
    row.dataset.messageId = item.id;
    const own = item.fromCode === myFriendCode || item.fromId === supabaseUserId;
    row.className = `message-row${own ? ' own' : ''}`;
    const avatar = makeAvatar(item.fromName, 'message-avatar');
    row.append(avatar);
    const content = document.createElement('div');
    content.className = 'message-content';
    const meta = document.createElement('div');
    meta.className = 'message-meta';
    const sender = document.createElement('strong');
    sender.textContent = own ? 'Вы' : item.fromName;
    const time = document.createElement('time');
    time.dateTime = item.createdAt;
    time.textContent = formatTime(item.createdAt);
    meta.append(sender, time);
    if (item.editedAt) {
      const edited = document.createElement('span');
      edited.className = 'message-edited';
      edited.textContent = ' · изменено';
      meta.append(edited);
    }
    content.append(meta);
    if (item.image && (/^data:image\/(?:png|jpe?g|gif|webp|avif);base64,/i.test(item.image) || /^https?:\/\//i.test(item.image))) {
      const img = document.createElement('img');
      img.className = `message-image${/^data:image\/gif/i.test(item.image) || /\.gif(\?|$)/i.test(item.image) ? ' gif' : ''}`;
      img.src = item.image;
      img.alt = item.imageName ? `Изображение: ${item.imageName}` : 'Изображение';
      img.loading = 'lazy';
      content.append(img);
    }
    if (item.text) {
      const bubble = document.createElement('div');
      bubble.className = 'message-bubble';
      bubble.textContent = item.text;
      content.append(bubble);
    }
          if (item.reactions && Object.keys(item.reactions).length) {
      const reactions = document.createElement('div');
      reactions.className = 'message-reactions';
      for (const [emoji, count] of Object.entries(item.reactions)) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'message-reaction';
        pill.textContent = count > 1 ? `${emoji} ${count}` : emoji;
        pill.title = 'Убрать реакцию';
        pill.addEventListener('click', (event) => {
          event.stopPropagation();
          toggleHeartReaction(item.id);
        });
        reactions.append(pill);
      }
      content.append(reactions);
    }
    row.append(content);

        const toolbar = document.createElement('div');
    toolbar.className = 'message-toolbar';

    if (own && (item.text || item.image)) {
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.title = 'Редактировать';
      editBtn.textContent = '✏️';
      editBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        startEditMessage(item.id);
      });
      toolbar.append(editBtn);
    }

       const reactBtn = document.createElement('button');
    reactBtn.type = 'button';
    reactBtn.title = 'Сердечко';
    reactBtn.textContent = '❤️';
    reactBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleHeartReaction(item.id);
    });
    toolbar.append(reactBtn);

    if (own) {
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.title = 'Удалить';
      deleteBtn.className = 'danger';
      deleteBtn.textContent = '🗑️';
      deleteBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        confirmDeleteMessage(item.id);
      });
      toolbar.append(deleteBtn);
    }

    row.append(toolbar);

        const nearBottom = els.messages.scrollHeight - els.messages.scrollTop - els.messages.clientHeight < 120;
    els.messages.append(row);
    if (nearBottom) els.messages.scrollTop = els.messages.scrollHeight;

  }
  function restoreMessages() {
    if (!history.length) return;
    for (const item of history) renderMessage(item);
  }

    function rerenderMessages() {
    els.messages.replaceChildren();
    if (!history.length) {
      const empty = document.createElement('div');
      empty.className = 'direct-empty-state';
      empty.innerHTML = '<span class="direct-empty-icon">✦</span><strong>Начни переписку</strong><small>Сообщения сохраняются в этой личной беседе.</small>';
      els.messages.append(empty);
      return;
    }
    for (const item of history.slice(-80)) renderMessage(item);
  }

  function closeMessageMenu() {
      const quickReactions = ['❤️', '🔥', '😂', '👍', '😮', '😢'];

  function openEmojiPickerForMessage(messageId, rowElement) {
    closeMessageMenu();
    const item = history.find((m) => m.id === messageId);
    if (!item) return;

    const menu = document.createElement('div');
    menu.id = 'messageMenu';
    menu.className = 'message-menu reaction-menu';

    for (const emoji of quickReactions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = emoji;
      btn.className = 'reaction-emoji';
      btn.addEventListener('click', () => {
        closeMessageMenu();
        addReactionToMessage(messageId, emoji);
      });
      menu.append(btn);
    }

    document.body.append(menu);
    positionMenuNearRow(menu, rowElement);

    setTimeout(() => {
      document.addEventListener('click', closeMessageMenu, { once: true });
    }, 0);
  }
   }

  function positionMenuNearRow(menu, rowElement) {
    const rect = rowElement.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    let left = rect.right + 8;
    if (left + menuRect.width > window.innerWidth - 8) left = rect.right - menuRect.width;
    let top = rect.top;
    if (top + menuRect.height > window.innerHeight - 8) top = window.innerHeight - menuRect.height - 8;
    menu.style.left = `${Math.max(8, left)}px`;
    menu.style.top = `${Math.max(8, top)}px`;
  }

  function addReactionToMessage(messageId, emoji) {
    const item = history.find((m) => m.id === messageId);
    if (!item) return;
    if (!item.reactions) item.reactions = {};
    item.reactions[emoji] = (item.reactions[emoji] || 0) + 1;
    saveHistory(activeChatCode, history);
    rerenderMessages();
    sendChatPacket(activeChatCode, {
      type: 'reaction',
      id: messageId,
      emoji
    });
  }

     function receiveReaction(packet, code) {
    const conversation = readHistory(code);
    const item = conversation.find((m) => m.id === packet.id);
    if (!item) return;
    if (!item.reactions) item.reactions = {};
    const delta = packet.delta === -1 ? -1 : 1;
    const next = (item.reactions[packet.emoji] || 0) + delta;
    if (next <= 0) delete item.reactions[packet.emoji];
    else item.reactions[packet.emoji] = next;
    saveHistory(code, conversation);
    if (activeChatCode === code) {
      const prevScroll = els.messages.scrollTop;
      history = conversation;
      rerenderMessages();
      els.messages.scrollTop = prevScroll;
    }
  }

      function toggleHeartReaction(messageId) {
    const item = history.find((m) => m.id === messageId);
    if (!item) return;
    if (!item.reactions) item.reactions = {};
    const current = item.reactions['❤️'] || 0;

    if (current > 0) {
      item.reactions['❤️'] = current - 1;
      if (item.reactions['❤️'] === 0) delete item.reactions['❤️'];
    } else {
      item.reactions['❤️'] = 1;
    }

    saveHistory(activeChatCode, history);

    const prevScroll = els.messages.scrollTop;
    rerenderMessages();
    els.messages.scrollTop = prevScroll;

    sendChatPacket(activeChatCode, {
      type: 'reaction',
      id: messageId,
      emoji: '❤️',
      delta: current > 0 ? -1 : 1
    });
  }
  function openMessageMenu(messageId, rowElement) {
    closeMessageMenu();
    const item = history.find((m) => m.id === messageId);
    if (!item) return;

    const menu = document.createElement('div');
    menu.id = 'messageMenu';
    menu.className = 'message-menu';

    if (item.text) {
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.textContent = 'Редактировать';
      editBtn.addEventListener('click', () => {
        closeMessageMenu();
        startEditMessage(messageId);
      });
      menu.append(editBtn);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'danger';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', () => {
      closeMessageMenu();
      confirmDeleteMessage(messageId);
    });
    menu.append(deleteBtn);

    document.body.append(menu);

    const rect = rowElement.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    let left = rect.right + 8;
    if (left + menuRect.width > window.innerWidth - 8) left = rect.left - menuRect.width - 8;
    let top = rect.top;
    if (top + menuRect.height > window.innerHeight - 8) top = window.innerHeight - menuRect.height - 8;
    menu.style.left = `${Math.max(8, left)}px`;
    menu.style.top = `${Math.max(8, top)}px`;

    setTimeout(() => {
      document.addEventListener('click', closeMessageMenu, { once: true });
    }, 0);
  }

  function startEditMessage(messageId) {
    const item = history.find((m) => m.id === messageId);
    if (!item || !item.text) return;
    const row = els.messages.querySelector(`[data-message-id="${messageId}"]`);
    if (!row) return;
    const bubble = row.querySelector('.message-bubble');
    if (!bubble) return;

    const originalText = item.text;
    const editor = document.createElement('div');
    editor.className = 'message-edit';

    const textarea = document.createElement('textarea');
    textarea.className = 'message-edit-input';
    textarea.value = originalText;
    textarea.rows = 1;

    const actions = document.createElement('div');
    actions.className = 'message-edit-actions';

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'message-edit-save';
    saveBtn.textContent = 'Сохранить';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'message-edit-cancel';
    cancelBtn.textContent = 'Отмена';

    actions.append(saveBtn, cancelBtn);
    editor.append(textarea, actions);
    bubble.replaceWith(editor);

    const resize = () => {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`;
    };
    textarea.addEventListener('input', resize);
    resize();
    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);

    const cancel = () => {
      const back = document.createElement('div');
      back.className = 'message-bubble';
      back.textContent = originalText;
      editor.replaceWith(back);
    };

    const save = () => {
      const newText = textarea.value.trim();
      if (!newText || newText === originalText) { cancel(); return; }
      item.text = newText;
      item.editedAt = new Date().toISOString();
      saveHistory(activeChatCode, history);
      sendChatPacket(activeChatCode, {
        type: 'editMessage',
        id: item.id,
        text: newText,
        editedAt: item.editedAt
      });
      rerenderMessages();
    };

    textarea.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); save(); }
      else if (event.key === 'Escape') { event.preventDefault(); cancel(); }
    });
    saveBtn.addEventListener('click', save);
    cancelBtn.addEventListener('click', cancel);
  }

     async function confirmDeleteMessage(messageId) {
    const confirmed = await appConfirm({
      title: 'Удалить сообщение?',
      text: 'Сообщение будет удалено у вас и у собеседника.',
      confirmLabel: 'Удалить',
      cancelLabel: 'Отмена',
      icon: '×',
      danger: true
    });

    if (!confirmed) return;

    history = history.filter((m) => m.id !== messageId);
    saveHistory(activeChatCode, history);

    sendChatPacket(activeChatCode, {
      type: 'deleteMessage',
      id: messageId
    });

    rerenderMessages();
    renderFriendList();
  }

  function receiveEditMessage(packet, code) {
    const conversation = readHistory(code);
    const item = conversation.find((m) => m.id === packet.id);
    if (!item) return;
    item.text = packet.text;
    item.editedAt = packet.editedAt || new Date().toISOString();
    saveHistory(code, conversation);
    if (activeChatCode === code) {
      history = conversation;
      rerenderMessages();
    }
  }

  function receiveDeleteMessage(packet, code) {
    const conversation = readHistory(code);
    if (!conversation.some((m) => m.id === packet.id)) return;
    const filtered = conversation.filter((m) => m.id !== packet.id);
    saveHistory(code, filtered);
    if (activeChatCode === code) {
      history = filtered;
      rerenderMessages();
    }
    renderFriendList();
  }

  function sendMessage(text = '') {
    if (!activeChatCode) { showToast('Сначала выбери друга'); return; }
    const clean = text.trim();
    if (!clean) return;
    const packet = {
      type: 'directMessage',
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      toCode: activeChatCode,
      fromCode: myFriendCode,
      fromName: name,
      createdAt: new Date().toISOString(),
      text: clean
    };
    if (!sendChatPacket(activeChatCode, packet)) return;
    pendingOutgoingMessages.set(packet.id, packet);
    addMessage(packet);
    renderFriendList();
    els.messageInput.value = '';
    resizeInput();
    els.messageInput.focus();
  }

  function sendImage(file) {
    if (!activeChatCode) { showToast('Сначала выбери друга'); return; }
    const targetCode = activeChatCode;
    const supportedType = file && /^image\/(?:png|jpe?g|gif|webp|avif)$/i.test(file.type);
    if (!supportedType) {
      showToast('Выберите изображение PNG, JPG, GIF, WebP или AVIF');
      return;
    }
    if (file.size > 1_500_000) {
      showToast('Файл должен быть меньше 1,5 МБ');
      return;
    }
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      const packet = {
        type: 'directMessage',
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`(),
        toCode: targetCode,
        fromCode: myFriendCode,
        fromName: name,
        createdAt: new Date().toISOString(),
        image: String(reader.result),
        imageName: file.name.slice(0, 100)
      };
      if (!sendChatPacket(targetCode, packet)) return;
      pendingOutgoingMessages.set(packet.id, packet);
      if (activeChatCode === targetCode) addMessage(packet);
      else {
        const conversation = readHistory(targetCode);
        conversation.push({ ...packet, fromId: supabaseUserId });
        saveHistory(targetCode, conversation);
      }
    });
    reader.addEventListener('error', () => showToast('Не удалось прочитать файл'));
    reader.readAsDataURL(file);
  }

  function resizeInput() {
    els.messageInput.style.height = 'auto';
    els.messageInput.style.height = `${Math.min(els.messageInput.scrollHeight, 120)}px`;
  }

    const emojiSet = [
    '😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','😚','😙',
    '😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','🤥',
    '😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🤧','🥵','🥶','🥴','😵','🤯','🤠','🥳','😎','🤓',
    '🧐','😕','😟','🙁','😮','😯','😲','😳','🥺','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞',
    '😓','😩','😫','🥱','😤','😡','😠','🤬','😈','👿','💀','💩','🤡','👹','👺','👻','👽','👾','🤖',
    '❤️','🧡','💛','💚','💙','💜','🖤','🤍','💔','❣️','💕','💞','💓','💗','💖','💘','💝','👍','👎','👌',
    '✌️','🤞','🤟','🤘','🤙','👈','👉','👆','👇','☝️','✋','🤚','🖐','🖖','👋','🤝','🙏','💪','🎉','🎊',
    '🔥','⭐','✨','💯','💥','🎁','🏆','⚡','🌟','💫','🎈','🎂','🍕','🍔','🍟','🌮','🍣','🍩','☕','🍺'
  ];

  function initEmojiPanel() {
    if (!els.emojiPanel || els.emojiPanel.dataset.ready) return;
    els.emojiPanel.dataset.ready = '1';
    for (const emoji of emojiSet) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'emoji-btn';
      btn.textContent = emoji;
      btn.addEventListener('click', () => {
        insertAtCursor(els.messageInput, emoji);
        els.messageInput.focus();
      });
      els.emojiPanel.append(btn);
    }
  }

  function insertAtCursor(textarea, text) {
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    textarea.value = textarea.value.slice(0, start) + text + textarea.value.slice(end);
    textarea.selectionStart = textarea.selectionEnd = start + text.length;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function closeComposerPanels() {
    if (els.emojiPanel) els.emojiPanel.hidden = true;
    if (els.gifPanel) els.gifPanel.hidden = true;
  }

      const GIPHY_API_KEY = '72gcNOdarbyYyZwxLOvYT4b1O9ckd4Px';

  async function fetchGiphy(endpoint, params = {}) {
    const url = new URL(`https://api.giphy.com/v1/gifs/${endpoint}`);
    url.searchParams.set('api_key', GIPHY_API_KEY);
    url.searchParams.set('limit', '24');
    url.searchParams.set('rating', 'g');
    for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, value);
    }
    const response = await fetch(url, { mode: 'cors' });
    if (!response.ok) throw new Error(`Giphy HTTP ${response.status}`);
    const data = await response.json();
    return data.data || [];
  }

  async function searchGifs(query) {
    return fetchGiphy('search', { q: query });
  }

  async function featuredGifs() {
    return fetchGiphy('trending');
  }

    async function loadGifs(query) {
    if (!els.gifResults) return;
    els.gifResults.replaceChildren();
    const loading = document.createElement('div');
    loading.className = 'gif-loading';
    loading.textContent = 'Загрузка…';
    els.gifResults.append(loading);

    try {
      const results = query ? await searchGifs(query) : await featuredGifs();
      els.gifResults.replaceChildren();
      if (!results.length) {
        const empty = document.createElement('div');
        empty.className = 'gif-empty';
        empty.textContent = 'Ничего не найдено';
        els.gifResults.append(empty);
        return;
      }
      for (const gif of results) {
        const url = gif.images?.fixed_height_small?.url || gif.images?.downsized?.url || gif.images?.fixed_height?.url;
        if (!url) continue;
        const img = document.createElement('img');
        img.src = url;
        img.alt = gif.title || 'GIF';
        img.loading = 'lazy';
        img.addEventListener('error', () => img.remove());
        img.addEventListener('click', () => {
          sendGif(url, gif.title || '');
          closeComposerPanels();
        });
        els.gifResults.append(img);
      }
    } catch (error) {
      console.error('[GIF] Ошибка загрузки:', error);
      els.gifResults.replaceChildren();
      const err = document.createElement('div');
      err.className = 'gif-empty';
      err.textContent = 'Не удалось загрузить гифки. Проверь интернет.';
      els.gifResults.append(err);
    }
  }

  function sendGif(url, description = '') {
    if (!activeChatCode) { showToast('Сначала выбери друга'); return; }
    const packet = {
      type: 'directMessage',
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`(),
      toCode: activeChatCode,
      fromCode: myFriendCode,
      fromName: name,
      createdAt: new Date().toISOString(),
      image: url,
      imageName: description ? description.slice(0, 100) : 'gif'
    };
    if (!sendChatPacket(activeChatCode, packet)) return;
    addMessage(packet);
    renderFriendList();
  }

    function showUpdateToast(info) {
  els.toast.onclick = () => window.ryadomDesktop.installUpdate();
  els.toast.style.cursor = 'pointer';
  els.toast.style.pointerEvents = 'auto';
  els.toast.style.zIndex = '99999';
  els.toast.textContent = `Обновление ${info.version} загружено. Нажми сюда, чтобы установить.`;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
}

function setupUpdaterUi() {
  let updateReadyToInstall = false;

  window.ryadomDesktop?.onUpdateAvailable?.((info) => {
    showToast(`Доступно обновление ${info.version}. Начинаю загрузку...`);
    window.ryadomDesktop.downloadUpdate();
  });

  window.ryadomDesktop?.onUpdateDownloaded?.((info) => {
    updateReadyToInstall = true;
    els.toast.onclick = null;
    els.toast.style.cursor = '';
    els.toast.textContent = `Обновление ${info.version} загружено. Нажми сюда, чтобы установить.`;
    els.toast.classList.add('show');
    els.toast.onclick = () => {
      if (updateReadyToInstall) window.ryadomDesktop.installUpdate();
    };
    els.toast.style.cursor = 'pointer';
    els.toast.style.pointerEvents = 'auto';
    els.toast.style.zIndex = '99999';
  });
}
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

  let appDialogResolver = null;

  function appConfirm({ title = 'Подтверждение', text = '', confirmLabel = 'Подтвердить', cancelLabel = 'Отмена', icon = '?', danger = true } = {}) {
    return new Promise((resolve) => {
      if (appDialogResolver) {
        const prev = appDialogResolver;
        appDialogResolver = null;
        prev(false);
      }
      appDialogResolver = resolve;

      els.appDialogIcon.textContent = icon;
      els.appDialogTitle.textContent = title;
      els.appDialogText.textContent = text;
      els.appDialogConfirm.textContent = confirmLabel;
      els.appDialogCancel.textContent = cancelLabel;
      els.appDialogConfirm.classList.toggle('danger', Boolean(danger));
      els.appDialog.hidden = false;

      const finish = (value) => {
        els.appDialog.hidden = true;
        document.removeEventListener('keydown', onKey);
        els.appDialogCancel.removeEventListener('click', onCancel);
        els.appDialogConfirm.removeEventListener('click', onConfirm);
        els.appDialog.removeEventListener('click', onOverlay);
        if (appDialogResolver === resolve) appDialogResolver = null;
        resolve(value);
      };

      const onCancel = () => finish(false);
      const onConfirm = () => finish(true);
      const onOverlay = (event) => { if (event.target === els.appDialog) finish(false); };
      const onKey = (event) => {
        if (event.key === 'Escape') { event.preventDefault(); finish(false); }
        else if (event.key === 'Enter') { event.preventDefault(); finish(true); }
      };

      els.appDialogCancel.addEventListener('click', onCancel);
      els.appDialogConfirm.addEventListener('click', onConfirm);
      els.appDialog.addEventListener('click', onOverlay);
      document.addEventListener('keydown', onKey);

      els.appDialogConfirm.focus();
    });
  }

    let friendProfileCode = '';

  function openFriendProfile(code) {
    const friend = friends.find((f) => f.code === code);
    if (!friend) return;
    friendProfileCode = code;
    const presence = onlineFriends.get(code);
    const displayName = presence?.name || friend.name || code;
    const blocked = isBlocked(code);

    els.fpName.textContent = displayName;
    els.fpCode.textContent = code;
    els.fpStatus.textContent = blocked
      ? '🔒 Заблокирован'
      : (presence ? (presence.activity || 'В сети') : 'Не в сети');
    els.fpStatus.classList.toggle('online', Boolean(presence) && !blocked);
    els.fpDescription.textContent = friend.description || presence?.description || 'Нет описания.';

    setProfileAvatar(els.fpAvatar, presence?.avatar || friend.avatar, displayName, presence?.frame || friend.frame);

    const bannerStyle = friend.banner || presence?.banner || 'forest';
    const bannerPhoto = friend.bannerPhoto || presence?.bannerPhoto || '';
    els.fpBanner.className = `fp-banner banner-${bannerStyle}`;
    els.fpBanner.style.backgroundImage = bannerPhoto
      ? `linear-gradient(180deg, transparent 30%, #0f1310cc), url("${bannerPhoto}")`
      : '';

    els.fpBlock.textContent = blocked ? 'Разблокировать' : 'Заблокировать';
    els.fpBlock.classList.toggle('fp-btn-primary', blocked);
    els.fpBlock.classList.toggle('fp-btn-danger', !blocked);

    els.fpCall.disabled = !friend.userId || Boolean(activeCall);
    els.fpMessage.disabled = false;

    els.friendProfile.hidden = false;

    els.fpClose.onclick = () => {
      els.friendProfile.hidden = true;
      friendProfileCode = '';
    };
    els.friendProfile.onclick = (event) => {
      if (event.target === els.friendProfile) {
        els.friendProfile.hidden = true;
        friendProfileCode = '';
      }
    };
  }

    let chatProfilePanelEls = null;

  function setupChatProfilePanel() {
    const chatPanel = document.querySelector('.chat-panel');
    if (!chatPanel || document.getElementById('chatProfilePanel')) return;

    const aside = document.createElement('aside');
    aside.id = 'chatProfilePanel';
    aside.className = 'chat-profile-panel';
    aside.hidden = true;
    aside.innerHTML = `
      <div id="cpBanner" class="cp-banner"></div>
      <div class="cp-body">
        <span id="cpAvatar" class="avatar cp-avatar" title="Открыть профиль">?</span>
        <button id="cpOpenProfile" class="cp-open-profile" type="button" title="Открыть профиль">
          <strong id="cpName">Имя</strong>
          <small id="cpCode">KM-XXXXXXXX</small>
        </button>
        <div id="cpStatus" class="cp-status">Не в сети</div>
        <p id="cpDescription" class="cp-description">Нет описания.</p>
        <button id="cpCall" class="cp-btn cp-btn-primary" type="button">Позвонить</button>
      </div>
    `;
        chatPanel.append(aside);

    chatProfilePanelEls = {
      panel: aside,
      banner: aside.querySelector('#cpBanner'),
      avatar: aside.querySelector('#cpAvatar'),
      openProfile: aside.querySelector('#cpOpenProfile'),
      name: aside.querySelector('#cpName'),
      code: aside.querySelector('#cpCode'),
      status: aside.querySelector('#cpStatus'),
      description: aside.querySelector('#cpDescription'),
      call: aside.querySelector('#cpCall'),
    };

    chatProfilePanelEls.avatar.addEventListener('click', () => {
      if (activeChatCode) openFriendProfile(activeChatCode);
    });
    chatProfilePanelEls.openProfile.addEventListener('click', () => {
      if (activeChatCode) openFriendProfile(activeChatCode);
    });
    chatProfilePanelEls.call.addEventListener('click', () => {
      const peer = getCallTarget();
      if (peer) startCall(peer);
    });

  }

    const SIDEBAR_WIDTH_KEY = 'kakashke-sidebar-width';

  function initSidebarResize() {
    const shell = document.querySelector('.app-shell');
    if (!shell || document.getElementById('sidebarResizer')) return;

    const saved = Number(localStorage.getItem(SIDEBAR_WIDTH_KEY) || 0);
    if (saved >= 180 && saved <= 480) {
      shell.style.setProperty('--sidebar-width', `${saved}px`);
    }

    const resizer = document.createElement('div');
    resizer.id = 'sidebarResizer';
    resizer.className = 'sidebar-resizer';
    shell.append(resizer);

    let startX = 0;
    let startWidth = 0;

    const onMove = (event) => {
      const dx = event.clientX - startX;
      const next = Math.max(180, Math.min(480, startWidth + dx));
      shell.style.setProperty('--sidebar-width', `${next}px`);
    };

    const onUp = () => {
      resizer.classList.remove('dragging');
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      const current = parseInt(getComputedStyle(shell).getPropertyValue('--sidebar-width'), 10);
      if (Number.isFinite(current)) {
        localStorage.setItem(SIDEBAR_WIDTH_KEY, String(current));
      }
    };

    resizer.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      startX = event.clientX;
      startWidth = document.querySelector('.sidebar').getBoundingClientRect().width;
      resizer.classList.add('dragging');
      resizer.setPointerCapture?.(event.pointerId);
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
    });
  }

   const CHAT_WIDTH_KEY = 'kakashke-chat-width';

  function initProfilePanelResize(panel) {
    if (!panel || panel.dataset.resizerReady) return;
    panel.dataset.resizerReady = '1';

    const chatPanel = panel.closest('.chat-panel');
    if (!chatPanel) return;

    const resizer = document.createElement('div');
    resizer.className = 'chat-profile-resizer';
    chatPanel.append(resizer);

    let startX = 0;
    let startChatWidth = 0;

    const onMove = (event) => {
      const dx = event.clientX - startX;
      const next = Math.max(240, startChatWidth + dx);
      chatPanel.style.setProperty('--chat-width', `${next}px`);
      chatPanel.style.setProperty('grid-template-columns', `var(--chat-width) 260px`);
    };

    const onUp = () => {
      resizer.classList.remove('dragging');
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      const current = parseInt(chatPanel.style.getPropertyValue('--chat-width'), 10);
      if (Number.isFinite(current)) {
        localStorage.setItem(CHAT_WIDTH_KEY, String(current));
      }
    };

    resizer.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      startX = event.clientX;
      startChatWidth = chatPanel.getBoundingClientRect().width - panel.getBoundingClientRect().width;
      resizer.classList.add('dragging');
      resizer.setPointerCapture?.(event.pointerId);
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
    });
  }

  function renderChatProfilePanel() {
    if (!chatProfilePanelEls) return;
    const { panel, banner, avatar, name, code, status, description, call } = chatProfilePanelEls;
    const chatPanel = document.querySelector('.chat-panel');
        const saved = Number(localStorage.getItem(CHAT_WIDTH_KEY) || 0);
    if (saved >= 240) {
      chatPanel.style.setProperty('--chat-width', `${saved}px`);
      chatPanel.style.setProperty('grid-template-columns', 'var(--chat-width) 260px');
    }

if (activeCall) {
  panel.hidden = true;
  chatPanel?.classList.remove('with-profile-panel');
  chatPanel?.classList.add('call-active');
  return;
}

chatPanel?.classList.remove('call-active');
    const friend = friends.find((f) => f.code === activeChatCode);
    if (!friend) {
      panel.hidden = true;
      document.querySelector('.chat-panel')?.classList.remove('with-profile-panel');
      return;
    }

    const presence = onlineFriends.get(friend.code);
    const displayName = presence?.name || friend.name || friend.code;
    const blocked = isBlocked(friend.code);

    name.textContent = displayName;
    code.textContent = friend.code;
    status.textContent = blocked
      ? '🔒 Заблокирован'
      : (presence ? (presence.activity || 'В сети') : 'Не в сети');
    status.classList.toggle('online', Boolean(presence) && !blocked);
    description.textContent = friend.description || presence?.description || 'Нет описания.';

    setProfileAvatar(avatar, presence?.avatar || friend.avatar, displayName, presence?.frame || friend.frame);

    const bannerStyle = friend.banner || presence?.banner || 'forest';
    const bannerPhoto = friend.bannerPhoto || presence?.bannerPhoto || '';
    banner.className = `cp-banner banner-${bannerStyle}`;
    banner.style.backgroundImage = bannerPhoto
      ? `linear-gradient(180deg, transparent 30%, #0f1310cc), url("${bannerPhoto}")`
      : '';

    call.disabled = !friend.userId || Boolean(activeCall);
    panel.hidden = false;
    document.querySelector('.chat-panel')?.classList.add('with-profile-panel');
  }

  function closeFriendProfile() {
    els.friendProfile.hidden = true;
    friendProfileCode = '';
  }

  function playNotificationSound(kind) {
    const settingForSound = {
      newMessage: 'newMessages', currentChannel: 'currentChannel', incomingCall: 'incomingCall', streams: 'streams',
      anniversary: 'anniversary', friendsOnline: 'friendsOnline', serverEvents: 'serverEvents', profileUpdates: 'profileUpdates', reactions: 'reactions'
    }[kind];
    if (!settingForSound || !notificationSettings[settingForSound] || notificationSettings.muteAllSounds) return;
    playSound(kind);
  }

  function playSound(kind, pack = notificationSettings.soundPack, force = false, reportBlocked = false) {
    if (outputMuted && !force && kind !== 'outputOn' && kind !== 'outputOff') return;
    const soundPack = pack === 'classic' ? 'classic' : 'winter';
    const soundFile = kind === 'notificationPreview' ? `${soundPack}-notification-preview.wav` : `${soundPack}-${kind}.wav`;
    const audio = new Audio(new URL(`/sounds/${soundFile}`, location.href).href);
    audio.preload = 'auto';
    audio.volume = Math.max(0, Math.min(1, outputVolume / 100));
    if (audioSettings.outputId && typeof audio.setSinkId === 'function') {
      try { audio.setSinkId(audioSettings.outputId).catch(() => {}); } catch { /* use the system output */ }
    }
    try {
      const playback = audio.play();
      playback?.catch((error) => {
        if (reportBlocked) {
          showToast(error?.name === 'NotAllowedError' ? 'Разреши звук в приложении и нажми прослушать ещё раз' : 'Не удалось воспроизвести звук на выбранном устройстве');
        } else if (error?.name !== 'AbortError') console.warn('Could not play app sound:', error);
      });
    } catch (error) {
      if (reportBlocked) showToast('Не удалось воспроизвести звук на выбранном устройстве');
      console.warn('Could not play app sound:', error);
    }
  }


function playUiSound(kind) {
  playSound(kind);
}

  let dialToneContext = null;
  let dialToneTimer = null;
  let dialToneOscillator = null;
  let dialToneGain = null;

  function startDialTone() {
    if (dialToneTimer) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!dialToneContext) dialToneContext = new AudioContextClass();
      dialToneContext.resume().catch(() => {});

      const beep = () => {
        if (!dialToneContext) return;
        const osc = dialToneContext.createOscillator();
        const gain = dialToneContext.createGain();
        osc.type = 'sine';
        osc.frequency.value = 425;
        gain.gain.value = 0;
        osc.connect(gain).connect(dialToneContext.destination);

        const now = dialToneContext.currentTime;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.08 * (outputVolume / 100), now + 0.04);
        gain.gain.setValueAtTime(0.08 * (outputVolume / 100), now + 0.55);
        gain.gain.linearRampToValueAtTime(0, now + 0.6);

        osc.start(now);
        osc.stop(now + 0.62);

        dialToneOscillator = osc;
        dialToneGain = gain;
      };

      beep();
      dialToneTimer = setInterval(beep, 2000);
    } catch (error) {
      console.warn('[Dial] Не удалось запустить гудки:', error);
    }
  }

  function stopDialTone() {
    if (dialToneTimer) {
      clearInterval(dialToneTimer);
      dialToneTimer = null;
    }
    try {
      dialToneOscillator?.stop();
    } catch { /* already stopped */ }
    dialToneOscillator = null;
    dialToneGain = null;
  }

let notificationPreviewAudio = null;
let notificationPreviewTimer = null;
let notificationPreviewUrl = null;

async function previewNotificationSounds() {
  const pack = els.notificationSoundPack.value === 'classic' ? 'classic' : 'winter';
  const soundFile = `${pack}-notification-preview.wav`;

  if (notificationPreviewAudio) {
    notificationPreviewAudio.pause();
    notificationPreviewAudio.currentTime = 0;
  }

  clearTimeout(notificationPreviewTimer);

  if (notificationPreviewUrl) {
    URL.revokeObjectURL(notificationPreviewUrl);
    notificationPreviewUrl = null;
  }

  try {
    const response = await fetch(`/sounds/${soundFile}`);

    if (!response.ok) {
      throw new Error(`Ошибка загрузки: ${response.status}`);
    }

    const blob = await response.blob();
    notificationPreviewUrl = URL.createObjectURL(blob);

    const audio = new Audio(notificationPreviewUrl);
    notificationPreviewAudio = audio;
    audio.volume = Math.max(0, Math.min(1, outputVolume / 100));

    if (audioSettings.outputId && typeof audio.setSinkId === 'function') {
      try {
        await audio.setSinkId(audioSettings.outputId);
      } catch {}
    }

    await audio.play();

    notificationPreviewTimer = setTimeout(() => {
      audio.pause();
      audio.currentTime = 0;

      if (notificationPreviewAudio === audio) {
        notificationPreviewAudio = null;
      }

      if (notificationPreviewUrl) {
        URL.revokeObjectURL(notificationPreviewUrl);
        notificationPreviewUrl = null;
      }

      notificationPreviewTimer = null;
    }, 5000);

  } catch (error) {
    console.error('Ошибка предпрослушивания:', error);
    showToast('Не удалось воспроизвести звук');
  }
}


  function showDesktopNotification(title, body) {
    const focused = document.visibilityState === 'visible' && document.hasFocus();
    if (focused) return;
    if (notificationSettings.desktop && 'Notification' in window && Notification.permission === 'granted') {
      try {
        const notification = new Notification(title, { body, silent: true });
        notification.onclick = () => { window.focus(); notification.close(); };
      } catch { /* desktop notifications may be blocked by Windows settings */ }
    }
    if (notificationSettings.taskbar) window.ryadomDesktop?.flashTaskbar?.();
  }

  function selectSettingsTab(tab) {
  const validTabs = ['audio', 'profile', 'appearance', 'activity', 'notifications'];
  activeSettingsTab = validTabs.includes(tab) ? tab : 'audio';

  document.querySelectorAll('.settings-tab').forEach((button) => {
    button.classList.toggle('active', button.dataset.settingsTab === activeSettingsTab);
  });

  document.querySelectorAll('.settings-pane').forEach((pane) => {
    pane.classList.toggle('active', pane.dataset.settingsPane === activeSettingsTab);
  });

  const titles = {
    audio: ['ГОЛОСОВОЙ ЧАТ', 'Голос и видео'],
    profile: ['ЛИЧНАЯ ЗАПИСЬ', 'Мой профиль'],
    appearance: ['ОФОРМЛЕНИЕ', 'Внешний вид'],
    activity: ['СТАТУС', 'Активность'],
    notifications: ['ОПОВЕЩЕНИЯ', 'Уведомления']
  };

  [els.settingsKicker.textContent, els.settingsTitle.textContent] = titles[activeSettingsTab];

  if (activeSettingsTab === 'appearance') selectPersonalTab(activePersonalTab);

  els.settingsSaveHint.textContent = 'Изменения сохраняются на этом компьютере';
  els.saveSettingsButton.textContent = 'Сохранить';
}

  function selectPersonalTab(tab) {
    const validTabs = ['theme', 'banner', 'frame'];
    activePersonalTab = validTabs.includes(tab) ? tab : 'theme';
    document.querySelectorAll('.appearance-tab').forEach((button) => {
      button.classList.toggle('active', button.dataset.personalTab === activePersonalTab);
    });
    document.querySelectorAll('.appearance-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.dataset.personalPane === activePersonalTab);
    });
  }

  function updateNotificationOverview() {
    const soundStatus = notificationSettings.muteAllSounds ? 'Все звуки отключены' : 'Звуки включены';
    const desktopStatus = notificationSettings.desktop ? 'рабочий стол включён' : 'рабочий стол выключен';
    els.notificationOverviewStatus.textContent = `${soundStatus} · ${desktopStatus}`;
  }

  function openSettings(tab = 'audio') {
    els.quickAudioPanel.hidden = true;
    draftAvatar = profile.avatar;
    draftBannerPhoto = profile.bannerPhoto || '';
    els.profileNameInput.value = name;
    els.profileDescriptionInput.value = profile.description || '';
    els.profileEmailInput.value = profile.email || '';
    els.profilePhoneInput.value = profile.phone || '';
    els.profileBannerSelect.value = profile.banner || 'forest';
    els.profileFrameSelect.value = profile.frame || 'none';
    els.activityEnabledInput.checked = activityEnabled;
    els.activityAutoDetectInput.checked = activityAutoDetect;
    els.activityInput.value = activityText;
    els.micDeviceSelect.value = audioSettings.inputId || '';
    els.speakerDeviceSelect.value = audioSettings.outputId || '';
    els.noiseSuppressionInput.checked = Boolean(audioSettings.noiseSuppression);
    els.echoCancellationInput.checked = Boolean(audioSettings.echoCancellation);
    els.autoGainInput.checked = Boolean(audioSettings.autoGainControl);
    els.quickOutputVolume.value = String(outputVolume);
    els.quickOutputVolumeLabel.textContent = `${outputVolume}%`;
    for (const [key, elementId] of Object.entries(notificationFieldMap)) {
      const control = els[elementId];
      if (key === 'soundPack') control.value = notificationSettings[key] || 'winter';
      else control.checked = Boolean(notificationSettings[key]);
    }
    updateNotificationOverview();
    document.querySelectorAll('input[name="themeChoice"]').forEach((input) => { input.checked = input.value === theme; });
    updateProfilePreview();
    selectSettingsTab(tab);
    els.settingsOverlay.hidden = false;
    if (tab === 'profile') els.profileNameInput.focus();
    refreshAudioDevices(false);
  }

  function closeSettings() {
    stopMicTest();
    draftAvatar = profile.avatar;
    draftBannerPhoto = profile.bannerPhoto || '';
    applyTheme(localStorage.getItem(storage.theme) || 'forest');
    els.settingsOverlay.hidden = true;
  }

  function saveActiveSettings() {
  // --- Профиль ---
  const nextName = (els.profileNameInput.value.trim() || name).slice(0, 28);
  name = nextName;
  localStorage.setItem(storage.name, name);

  profile = {
    ...profile,
    nickname: nextName,
    description: els.profileDescriptionInput.value.trim().slice(0, 200),
    email: els.profileEmailInput.value.trim().slice(0, 120),
    phone: els.profilePhoneInput.value.trim().slice(0, 40),
    avatar: draftAvatar,
    banner: els.profileBannerSelect.value || 'forest',
    bannerPhoto: draftBannerPhoto,
    frame: els.profileFrameSelect.value || 'none'
  };
  localStorage.setItem(storage.profile, JSON.stringify(profile));
    if (supabaseReady && supabaseUserId && window.supabase) {
    window.supabase
      .from('profiles')
      .update({ display_name: name, avatar: profile.avatar || '', frame: profile.frame || 'none' })
      .eq('user_id', supabaseUserId)
      .then(() => {
        friends.forEach((friend) => {
          if (friend.userId) {
            sendCloudSignal(friend.userId, {
              kind: 'profile-update',
              display_name: name,
              avatar: profile.avatar || '',
              frame: profile.frame || 'none'
            }).catch(() => {});
          }
        });
      })
      .catch(() => {});
  }

  // --- Аудио ---
  audioSettings = getAudioSettingsFromControls();
  localStorage.setItem(storage.audio, JSON.stringify(audioSettings));

  // --- Активность ---
  activityEnabled = els.activityEnabledInput.checked;
  activityAutoDetect = els.activityAutoDetectInput.checked;
  activityText = els.activityInput.value.trim().slice(0, 60);
  localStorage.setItem(storage.activity, String(activityEnabled));
  localStorage.setItem(storage.activityAuto, String(activityAutoDetect));
  localStorage.setItem(storage.activityText, activityText);

  // --- Уведомления ---
  for (const [key, elementId] of Object.entries(notificationFieldMap)) {
    const control = els[elementId];
    notificationSettings[key] = key === 'soundPack'
      ? (control.value === 'classic' ? 'classic' : 'winter')
      : Boolean(control.checked);
  }
  localStorage.setItem(storage.notifications, JSON.stringify(notificationSettings));
  updateNotificationOverview();

  // --- Тема ---
  const checkedTheme = document.querySelector('input[name="themeChoice"]:checked');
  if (checkedTheme) {
    applyTheme(checkedTheme.value);
    localStorage.setItem(storage.theme, theme);
  }

  // --- Применить к активному звонку / выводу ---
  applyAudioOutput();
  applyAudioPreferencesToCall();

  // --- Обновить UI ---
  updateIdentity();
  renderFriendList();
  updateChatHeader();
  updatePeers(peers);

  showToast('Настройки сохранены');
  closeSettings();
}

  async function signal(peerId, payload) {
  const friend = friends.find((item) => item.userId === peerId);

  if (!friend) {
    console.error('[CALL] Не найден друг для отправки сигнала:', peerId);
    return false;
  }

  try {
    await sendCloudSignal(friend.userId, {
      ...payload,
      callSignal: true,
      fromCode: myFriendCode
    });

    return true;
  } catch (error) {
    console.error('[CALL] Ошибка отправки сигнала:', error);
    showToast('Не удалось отправить сигнал звонка');
    return false;
  }
}

  function getPeerName(id) {
  const friend = friends.find((item) => item.userId === id);
  if (friend?.name) return friend.name;

  for (const peer of onlineFriends.values()) {
    if (peer.id === id) return peer.name;
  }

  return peers.find((peer) => peer.id === id)?.name || 'Участник';
}

  async function startOutgoingCall(peer) {
 try {
    await loadRtcConfig();
    await initializeStartupMicrophone();
    if (!startupMicStream) throw new Error('Микрофон недоступен');
    activeCall.localStream = startupMicStream;
    syncMicState();

    activeCall.pc = createPeerConnection();
    activeCall.localStream.getTracks().forEach((track) =>
      activeCall.pc.addTrack(track, activeCall.localStream)
    );
        startVoiceAnalyser(activeCall.localStream);
    startQualityMonitor();

    const offer = await activeCall.pc.createOffer();
    await activeCall.pc.setLocalDescription(offer);

    signal(peer.id, {
      kind: 'offer',
      callId: activeCall.id,
      description: activeCall.pc.localDescription
    });
  } catch (error) {
    console.error(error);
    signal(peer.id, { kind: 'hangup', callId: activeCall?.id, reason: 'mic-error' });
    endCall(false);
    showToast(
      error?.name === 'NotAllowedError'
        ? 'Разрешите доступ к микрофону в браузере'
        : 'Не получилось включить микрофон'
    );
  }
}

  async function ensureIncomingPeerConnection() {
    if (!activeCall) return null;
    await loadRtcConfig();
    if (!activeCall.localStream) {
  await initializeStartupMicrophone();
  if (!startupMicStream) throw new Error('Микрофон недоступен');
  activeCall.localStream = startupMicStream;
  syncMicState();
}
    if (!activeCall.pc) {
      activeCall.pc = createPeerConnection();
      activeCall.localStream.getTracks().forEach((track) => activeCall.pc.addTrack(track, activeCall.localStream));
    }
        startVoiceAnalyser(activeCall.localStream);
    startQualityMonitor();
    return activeCall.pc;
  }

  function createPeerConnection() {
    const pc = new RTCPeerConnection(rtcConfig);
        // P2P-канал для сообщений и файлов
    pc.ondatachannel = (event) => {
      const channel = event.channel;
      setupDataChannel(channel);
    };
    pc.onicecandidate = (event) => {
      if (event.candidate && activeCall?.pc === pc) signal(activeCall.peerId, { kind: 'ice', callId: activeCall.id, candidate: event.candidate });
    };
    pc.ontrack = (event) => {
      if (event.streams && event.streams[0]) {
        els.remoteAudio.srcObject = event.streams[0];
        applyAudioOutput();
        els.remoteAudio.play().catch(() => showToast('Нажмите на страницу, чтобы включить звук звонка'));
      }
    };
    pc.onconnectionstatechange = () => {
      if (!activeCall || activeCall.pc !== pc) return;
      if (pc.connectionState === 'connected') {
        setCallStatus(`На связи с ${activeCall.peerName}`);
        if (!activeCall.startedAt) {
          activeCall.startedAt = Date.now();
          playUiSound('voiceJoin');
          activeCall.timer = setInterval(updateCallTimer, 1000);
          updateCallTimer();
        }
      } else if (pc.connectionState === 'failed') {
        setCallStatus('Не удалось соединить звонок');
        showToast('Сеть не пропускает прямой звонок. Для этой сети нужен TURN-сервер.');
      } else if (pc.connectionState === 'disconnected') {
        setCallStatus('Пытаемся восстановить связь…');
      }
    };
    return pc;
  }
    function setupDataChannel(channel) {
    channel.binaryType = 'arraybuffer';

    channel.onopen = () => {
      console.log('[P2P] Канал передачи данных открыт');
      if (activeCall) {
        setCallStatus(`На связи с ${activeCall.peerName}`);
      }
    };

    channel.onclose = () => {
      console.log('[P2P] Канал передачи данных закрыт');
    };

    channel.onerror = (error) => {
      console.error('[P2P] Ошибка DataChannel:', error);
    };

    channel.onmessage = (event) => {
      console.log('[P2P] Получены данные:', event.data);
    };

    if (activeCall) {
      activeCall.dataChannel = channel;
    }
  }

  async function handleSignal(packet) {
    const payload = packet.payload || {};
        if (payload.kind === 'invite') {
      if (isBlocked(packet.fromCode)) {
        signal(packet.from, { kind: 'reject', callId: payload.callId, reason: 'blocked' });
        return;
      }
      if (activeCall || pendingIncoming) {
        signal(packet.from, { kind: 'reject', callId: payload.callId, reason: 'busy' });
        return;
      }
      pendingIncoming = { id: payload.callId, peerId: packet.from, peerCode: packet.fromCode || '', peerName: packet.fromName || getPeerName(packet.from) };
      playNotificationSound('incomingCall');
      showDesktopNotification('Входящий звонок', `${pendingIncoming.peerName} звонит в Kakashke Meet`);
      els.incomingName.textContent = pendingIncoming.peerName;
      const caller = onlineFriends.get(pendingIncoming.peerCode);
      els.incomingAvatar.replaceWith(makeAvatar(pendingIncoming.peerName, 'incoming-avatar', caller?.avatar, caller?.frame));
      els.incomingAvatar = document.querySelector('.incoming-avatar');
      els.incomingCall.hidden = false;
      return;
    }
        if (payload.kind === 'reject') {
      if (activeCall?.id === payload.callId) {

        stopDialTone();
        endCall(false);
        showToast(payload.reason === 'busy' ? 'Участник сейчас занят' : 'Звонок отклонён');
      }
      return;
    }
    if (payload.kind === 'hangup') {
      if (activeCall?.id === payload.callId) {
        endCall(false);
        showToast('Звонок завершён');
      }
      if (pendingIncoming?.id === payload.callId) {
        pendingIncoming = null;
        els.incomingCall.hidden = true;
      }
      return;
    }
        if (payload.kind === 'accept') {
  if (activeCall?.id === payload.callId) {
    clearTimeout(activeCall.timer);
    activeCall.timer = null;
    stopDialTone();
        els.activeCallCard?.classList.remove('dialing');

    setCallStatus(`Подключение к ${activeCall.peerName}…`);
    await startOutgoingCall({ id: activeCall.peerId, name: activeCall.peerName });
  }
  return;
}
    if (!activeCall || activeCall.id !== payload.callId || activeCall.peerId !== packet.from) return;
    try {
      if (payload.kind === 'offer') {
        const pc = await ensureIncomingPeerConnection();
        await pc.setRemoteDescription(new RTCSessionDescription(payload.description));
        for (const candidate of activeCall.pendingIce.splice(0)) await pc.addIceCandidate(candidate);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        signal(activeCall.peerId, { kind: 'answer', callId: activeCall.id, description: pc.localDescription });
      } else if (payload.kind === 'answer') {
        await activeCall.pc.setRemoteDescription(new RTCSessionDescription(payload.description));
        for (const candidate of activeCall.pendingIce.splice(0)) await activeCall.pc.addIceCandidate(candidate);
      } else if (payload.kind === 'ice') {
        if (activeCall.pc?.remoteDescription) await activeCall.pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
        else activeCall.pendingIce.push(new RTCIceCandidate(payload.candidate));
      }
    } catch (error) {
      console.error(error);
      signal(activeCall.peerId, { kind: 'hangup', callId: activeCall.id, reason: 'setup-error' });
      endCall(false);
      showToast('Не получилось установить соединение');
    }
  }

  function startCall(peer) {
  if (!peer || activeCall) return;

  if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) {
    showToast('Для звонков откройте приложение по HTTPS или на localhost');
    return;
  }

  const callId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  activeCall = {
    id: callId,
    peerId: peer.id,
    peerCode: peer.code,
    peerName: peer.name,
    initiator: true,
    pc: null,
    localStream: null,
    pendingIce: [],
    timer: null,
    startedAt: null
  };

    chatProfilePanelEls?.panel && (chatProfilePanelEls.panel.hidden = true);
document.querySelector('.chat-panel')?.classList.remove('with-profile-panel');

showCallBar(`Звоним ${peer.name}…`);
  startDialTone();
    els.activeCallCard?.classList.add('dialing');
  activeCall.timer = setTimeout(() => {
    if (activeCall?.id !== callId) return;
    stopDialTone();
    showToast('Собеседник не ответил');
    endCall(true);
  }, 40000);
  signal(peer.id, { kind: 'invite', callId });
}

  function acceptIncoming() {
    if (!pendingIncoming) return;
    const invite = pendingIncoming;
    pendingIncoming = null;
    els.incomingCall.hidden = true;
    activeCall = { id: invite.id, peerId: invite.peerId, peerCode: invite.peerCode, peerName: invite.peerName, initiator: false, pc: null, localStream: null, pendingIce: [], timer: null, startedAt: null };
    showCallBar(`Соединяемся с ${invite.peerName}…`);
    signal(invite.peerId, { kind: 'accept', callId: invite.id });
  }

  function declineIncoming() {
    if (pendingIncoming) signal(pendingIncoming.peerId, { kind: 'reject', callId: pendingIncoming.id });
    pendingIncoming = null;
    els.incomingCall.hidden = true;
  }

    function getCallPeerInfo() {
    if (!activeCall) return { name: 'Участник', avatar: '', frame: 'none', code: '' };
    const friend = friends.find((f) => f.userId === activeCall.peerId)
      || friends.find((f) => f.code === activeCall.peerCode);
    const presence = activeCall.peerCode ? onlineFriends.get(activeCall.peerCode) : null;
    return {
      name: activeCall.peerName || presence?.name || friend?.name || 'Участник',
      avatar: presence?.avatar || friend?.avatar || '',
      frame: presence?.frame || friend?.frame || 'none',
      code: activeCall.peerCode || friend?.code || ''
    };
  }

  function renderActiveCallUi() {
    if (!activeCall) return;
    const info = getCallPeerInfo();
    setProfileAvatar(els.callMyAvatar, profile.avatar, name, profile.frame);
    setProfileAvatar(els.callPeerAvatar, info.avatar, info.name, info.frame);
    els.callPeerName.textContent = info.name;
    updateCallMuteUi();
  }

    function startVoiceAnalyser(stream) {
    stopVoiceAnalyser();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass || !stream) return;
    try {
      voiceContext = new AudioContextClass();
      voiceContext.resume().catch(() => {});
      const source = voiceContext.createMediaStreamSource(stream);
      voiceAnalyser = voiceContext.createAnalyser();
      voiceAnalyser.fftSize = 512;
      source.connect(voiceAnalyser);
      const samples = new Uint8Array(voiceAnalyser.fftSize);

      const loop = () => {
        if (!voiceAnalyser) return;
        voiceAnalyser.getByteTimeDomainData(samples);
        let energy = 0;
        for (const value of samples) energy += (value - 128) ** 2;
        speakLevel = Math.sqrt(energy / samples.length);
        const speaking = speakLevel > 8 && micOverride && !deafened;
        els.callMyAvatar.classList.toggle('speaking', speaking);
        voiceFrame = requestAnimationFrame(loop);
      };
      loop();
    } catch (error) {
      console.warn('[Voice] Анализатор не запустился:', error);
    }
  }

  function stopVoiceAnalyser() {
    if (voiceFrame) cancelAnimationFrame(voiceFrame);
    voiceFrame = 0;
    voiceAnalyser = null;
    speakLevel = 0;
    if (voiceContext) voiceContext.close().catch(() => {});
    voiceContext = null;
    els.callMyAvatar?.classList.remove('speaking');
  }

  function startQualityMonitor() {
    stopQualityMonitor();
    qualityTimer = setInterval(async () => {
      if (!activeCall?.pc) return;
      try {
        const stats = await activeCall.pc.getStats();
        let quality = 'good';
        stats.forEach((report) => {
          if (report.type === 'inbound-rtp' && report.kind === 'audio') {
            const lost = report.packetsLost || 0;
            const received = report.packetsReceived || 1;
            const lossRate = lost / (lost + received);
            const rtt = report.roundTripTime || 0;
            if (lossRate > 0.08 || rtt > 0.4) quality = 'poor';
            else if (lossRate > 0.03 || rtt > 0.2) quality = 'fair';
          }
        });
        els.callQuality.dataset.level = quality;
      } catch (error) {
        console.warn('[Quality] Ошибка статистики:', error);
      }
    }, 3000);
  }

  function stopQualityMonitor() {
    if (qualityTimer) clearInterval(qualityTimer);
    qualityTimer = null;
    if (els.callQuality) els.callQuality.dataset.level = '';
  }

    function updateCallMuteUi() {
    if (!els.callCardMic) return;
    const micMuted = !micOverride;
    els.callCardMic.classList.toggle('muted', micMuted);
    els.callCardDeafen.classList.toggle('muted', deafened);
  }

  function showCallBar(status) {
    els.activeCallCard.hidden = false;
    renderActiveCallUi();
    setCallStatus(status);
    els.callTimer.textContent = '00:00';
    els.callCardTimer.textContent = '00:00';
    updatePeers(peers);

  }

    function setCallStatus(status) {
    els.callStatus.textContent = status;
    syncCallWindow();
  }

  function syncCallWindow() {
  if (!activeCall || !window.ryadomDesktop?.sendCallState) return;

  window.ryadomDesktop.sendCallState({
    active: true,
    name: activeCall.peerName || 'Участник',
    status: els.callStatus.textContent,
    timer: els.callTimer.textContent,
    muted: !micOverride
  });
}

    function updateCallTimer() {
    if (!activeCall?.startedAt) return;
    const seconds = Math.floor((Date.now() - activeCall.startedAt) / 1000);
    const text = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    els.callTimer.textContent = text;
    if (els.callCardTimer) els.callCardTimer.textContent = text;
    syncCallWindow();
  }

  function endCall(notifyPeer = true) {
    const call = activeCall;
    if (call && notifyPeer) signal(call.peerId, { kind: 'hangup', callId: call.id });
    if (call?.timer) {
  clearTimeout(call.timer);
  clearInterval(call.timer);
}
    if (call?.localStream && call.localStream !== startupMicStream) {
      call.localStream.getTracks().forEach((track) => track.stop());
    }
    if (call?.dataChannel) {
  try {
    call.dataChannel.close();
  } catch (error) {
    console.warn('[P2P] Не удалось закрыть DataChannel:', error);
  }
}
    if (call?.pc) {
      call.pc.onicecandidate = null;
      call.pc.ontrack = null;
      try { call.pc.close(); } catch { /* already closed */ }
    }
                stopDialTone();
    stopVoiceAnalyser();
    stopQualityMonitor();
    activeCall = null;
    pushToTalkPressed = false;
    micOverride = true;
    deafened = false;
    els.remoteAudio.srcObject = null;
    els.callBar.hidden = true;
    els.activeCallCard.hidden = true;
        els.activeCallCard?.classList.remove('dialing');
    window.ryadomDesktop?.sendCallState?.({ active: false });
    els.muteButton.classList.remove('muted');
    els.muteButton.title = 'Включить постоянный микрофон';
    els.muteButton.setAttribute('aria-label', 'Включить постоянный микрофон');
    els.pttButton.classList.remove('talking');

    updateQuickAudioButtons();
    updatePeers(peers);
    window.ryadomDesktop?.sendCallState?.({ active: false });
  }

    function syncMicState() {
    const enabled = micOverride || pushToTalkPressed;
    activeCall?.localStream?.getAudioTracks().forEach((track) => { track.enabled = enabled; });
    els.muteButton.classList.toggle('muted', !micOverride);
    const shortcut = isDesktop ? ' (Ctrl+Alt+F8)' : '';
    els.muteButton.title = micOverride ? `Выключить постоянный микрофон${shortcut}` : `Включить постоянный микрофон${shortcut}`;
    els.muteButton.setAttribute('aria-label', micOverride ? 'Выключить постоянный микрофон' : 'Включить постоянный микрофон');
    els.pttButton.classList.toggle('talking', pushToTalkPressed);
    updateQuickAudioButtons();
    updateCallMuteUi();
  }

  function updateQuickAudioButtons() {
    if (!els.quickMicButton) return;
    els.quickMicButton.classList.toggle('muted', !micOverride);
    els.quickMicButton.title = micOverride ? 'Выключить микрофон' : 'Включить микрофон';
    els.quickMicButton.setAttribute('aria-label', els.quickMicButton.title);
    els.quickOutputButton.classList.toggle('muted', outputMuted);
    els.quickOutputButton.title = outputMuted ? 'Включить звук звонка' : 'Выключить звук звонка';
    els.quickOutputButton.setAttribute('aria-label', els.quickOutputButton.title);
  }

  function toggleQuickAudioPanel() {
    els.quickAudioPanel.hidden = !els.quickAudioPanel.hidden;
    if (!els.quickAudioPanel.hidden) {
      els.quickMicSelect.value = audioSettings.inputId || '';
      els.quickOutputSelect.value = audioSettings.outputId || '';
      els.quickOutputVolume.value = String(outputVolume);
      els.quickOutputVolumeLabel.textContent = `${outputVolume}%`;
      refreshAudioDevices(false);
    }
  }

  async function applyQuickMicrophone() {
    audioSettings.inputId = els.quickMicSelect.value;
    els.micDeviceSelect.value = audioSettings.inputId;
    localStorage.setItem(storage.audio, JSON.stringify(audioSettings));
    await applyAudioPreferencesToCall();
    showToast('Микрофон выбран');
  }

  async function applyQuickOutput() {
    audioSettings.outputId = els.quickOutputSelect.value;
    els.speakerDeviceSelect.value = audioSettings.outputId;
    localStorage.setItem(storage.audio, JSON.stringify(audioSettings));
    await applyAudioOutput();
    showToast('Устройство вывода выбрано');
  }

    function setOutputMuted(value) {
    outputMuted = Boolean(value);
    localStorage.setItem(storage.outputMuted, String(outputMuted));
    applyAudioOutput();
    updateCallMuteUi();
  }

  function toggleOutputMute() {
    playUiSound(outputMuted ? 'outputOn' : 'outputOff');
    setOutputMuted(!outputMuted);
  }

      function toggleDeafen() {
    deafened = !deafened;
    if (deafened) {
      lastMicOverrideBeforeDeafen = micOverride;
      outputMuted = true;
      micOverride = false;
    } else {
      outputMuted = false;
      micOverride = lastMicOverrideBeforeDeafen;
    }
    localStorage.setItem(storage.outputMuted, String(outputMuted));
    applyAudioOutput();
    syncMicState();
    updateCallMuteUi();
    showToast(deafened ? 'Звук и микрофон выключены' : 'Звук и микрофон включены');
  }

    function toggleMute() {
    if (deafened) {
      deafened = false;
      outputMuted = false;
      localStorage.setItem(storage.outputMuted, String(outputMuted));
      applyAudioOutput();
    }
    playUiSound(micOverride ? 'micOff' : 'micOn');
    micOverride = !micOverride;
    syncMicState();
    updateCallMuteUi();
  }

  function startPushToTalk(event) {
    if (!activeCall) return;
    event.preventDefault();
    pushToTalkPressed = true;
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* pointer capture is optional */ }
    syncMicState();
  }

  function stopPushToTalk() {
    pushToTalkPressed = false;
    syncMicState();
  }

    async function initializeSupabase() {
    if (!window.supabase) {
      throw new Error('Supabase SDK не загружен');
    }

    const client = window.supabase;

    console.log('[Supabase] Проверяем авторизацию...');

    let { data, error } = await client.auth.getSession();

    if (error) throw error;

    if (!data.session) {
      const result = await client.auth.signInAnonymously();

      if (result.error) throw result.error;

      data = result.data;
    }

    const user = data.session?.user || data.user;

    if (!user) {
      throw new Error('Не удалось получить ID пользователя');
    }

    supabaseUserId = user.id;

    console.log('[Supabase] ID пользователя:', supabaseUserId);

    const { data: existingProfile, error: profileError } = await client
      .from('profiles')
      .select('user_id, friend_code, display_name')
      .eq('user_id', supabaseUserId)
      .maybeSingle();

    if (profileError) throw profileError;

        if (existingProfile) {
      const cloudCode = normalizeFriendCode(existingProfile.friend_code);
      if (!cloudCode) throw new Error('В облачном профиле неправильный код друга');
      if (cloudCode !== myFriendCode) {
        throw new Error('Код друга в облаке отличается от локального. Нужна синхронизация.');
      }
      await client
        .from('profiles')
        .update({ display_name: name, avatar: profile.avatar || '', frame: profile.frame || 'none' })
        .eq('user_id', supabaseUserId);
    } else {
      const { error: insertError } = await client
        .from('profiles')
        .insert({
          user_id: supabaseUserId,
          friend_code: myFriendCode,
          display_name: name,
          avatar: profile.avatar || '',
          frame: profile.frame || 'none'
        });
      if (insertError) throw insertError;
    }

    supabaseReady = true;
        const { data: sessionData } = await client.auth.getSession();
  const token = sessionData?.session?.access_token;
  if (token) client.realtime.setAuth(token);

    console.log('[Supabase] Профиль успешно зарегистрирован:', myFriendCode);

    return supabaseUserId;
  }

let friendPresenceChannel = null;

function startFriendPresence() {
  if (!supabaseReady || !supabaseUserId) return;

  if (friendPresenceChannel) {
    friendPresenceChannel.unsubscribe();
    friendPresenceChannel = null;
  }

  const client = window.supabase;

  friendPresenceChannel = client.channel('friend-presence', {
    config: {
      presence: {
        key: supabaseUserId
      }
    }
  });

  friendPresenceChannel.on(
    'presence',
    { event: 'sync' },
    () => {
      const state = friendPresenceChannel.presenceState();
      const currentPeers = [];

      for (const [userId, entries] of Object.entries(state)) {
        for (const entry of entries) {
          currentPeers.push({
            ...entry,
            userId,
            code: normalizeFriendCode(entry.code)
          });
        }
      }

      updatePeers(currentPeers);
      console.log('[Presence] Статусы друзей обновлены:', currentPeers.length);
    }
  );

  friendPresenceChannel.subscribe(async (status) => {
    if (status === 'SUBSCRIBED') {
      const { error } = await friendPresenceChannel.track({
        user_id: supabaseUserId,
        code: myFriendCode,
        name,
        avatar: profile.avatar || '',
        frame: profile.frame || 'none',
        activity: 'В сети'
      });

      if (error) {
        console.error('[Presence] Ошибка публикации статуса:', error);
      } else {
        console.log('[Presence] Вы успешно появились в сети');
      }
    }
  });
}

  async function loadCloudFriendRequests() {
  if (!supabaseReady || !supabaseUserId) return;

  const { data, error } = await window.supabase
    .from('friend_requests')
    .select('id, sender_id, recipient_id, status, created_at')
    .eq('recipient_id', supabaseUserId)
    .eq('status', 'pending');

  if (error) {
    console.error('[Supabase] Ошибка загрузки заявок:', error);
    return;
  }

  for (const request of data || []) {
    const { data: profiles, error: profileError } =
      await window.supabase.rpc('get_request_sender', {
        p_sender_id: request.sender_id
      });

    if (profileError) {
      console.error('[Supabase] Ошибка получения отправителя:', profileError);
      continue;
    }

    const sender = profiles?.[0];
    if (!sender) continue;

    const code = normalizeFriendCode(sender.friend_code);
    if (!code || code === myFriendCode) continue;

    if (friends.some((friend) => friend.code === code)) continue;

    const existing = incomingFriendRequests.find(
      (item) => item.from.code === code
    );

    if (existing) {
      existing.requestId = request.id;
    } else {
      incomingFriendRequests.push({
        requestId: request.id,
        from: {
          code,
          name: sender.display_name || code
        }
      });

      playNotificationSound('friendsOnline');
      showToast(`${sender.display_name || code} отправил запрос в друзья`);
    }
  }

  localStorage.setItem(
    storage.friendRequests,
    JSON.stringify(incomingFriendRequests)
  );

  renderFriendList();
}
async function loadCloudFriends() {
  if (!supabaseReady || !supabaseUserId) return;

  const { data, error } = await window.supabase.rpc(
    'get_my_cloud_friends'
  );

  if (error) {
    console.error('[Supabase] Ошибка загрузки друзей:', error);
    return;
  }

    for (const friend of data || []) {
    const code = normalizeFriendCode(friend.friend_code);
    if (!code || code === myFriendCode) continue;
    addFriend({
      code,
      userId: friend.user_id,
      name: friend.display_name || code,
      avatar: friend.avatar || '',
      frame: friend.frame || 'none'
    });
  }

  renderFriendList();
  console.log('[Supabase] Список друзей обновлён');
}
function subscribeFriendRequests() {
  if (!supabaseReady || !supabaseUserId) return;

  window.supabase
    .channel('friend-requests-' + supabaseUserId)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'friend_requests',
        filter: 'recipient_id=eq.' + supabaseUserId
      },
      (payload) => {
        console.log('[Supabase] Изменение заявки:', payload);
              loadCloudFriendRequests();
      }
    )
    .subscribe();
}

  window.supabase.auth.getSession().then(({ data }) => {
    const token = data?.session?.access_token;
    if (token) window.supabase.realtime.setAuth(token);
  });
function subscribeCloudSignals() {
  if (!supabaseReady || !supabaseUserId) return;

  window.supabase
    .channel('rtc-signals-' + supabaseUserId)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'rtc_signals',
        filter: 'recipient_id=eq.' + supabaseUserId
      },
      async (payload) => {
        console.log('[P2P] Получен сигнал:', payload.new);

        await handleCloudSignal(payload.new);
      }
    )
    .subscribe((status) => {
      console.log('[P2P] Статус сигнализации:', status);
    });
}
async function sendCloudSignal(recipientId, payload) {
  if (!supabaseReady || !recipientId) {
    throw new Error('Нет ID получателя или подключения Supabase');
  }
  const { data, error } = await window.supabase.rpc(
    'send_rtc_signal',
    { p_recipient_id: recipientId, p_payload: payload }
  );
  if (error) {
    console.error('[P2P] Ошибка отправки сигнала:', error);
    throw error;
  }
  return data;
}

function createChatPeerConnection(friend) {
  const pc = new RTCPeerConnection(rtcConfig);

  const peer = {
  code: friend.code,
  userId: friend.userId,
  pc,
  dataChannel: null,
  pendingIce: [],
  outbox: []
};

  chatPeers.set(friend.code, peer);

  pc.onicecandidate = (event) => {
    if (event.candidate) {
      sendCloudSignal(peer.userId, {
        kind: 'chat-ice',
        candidate: event.candidate
      }).catch(console.error);
    }
  };

  pc.ondatachannel = (event) => {
    setupChatDataChannel(peer, event.channel);
  };

  pc.onconnectionstatechange = () => {
    console.log(
      '[P2P] Состояние чата:',
      friend.code,
      pc.connectionState
    );

    if (pc.connectionState === 'failed' ||
        pc.connectionState === 'closed') {
      chatPeers.delete(friend.code);
    }
  };

  return peer;
}


function sendChatPacket(friendCode, packet) {
  let peer = chatPeers.get(friendCode);

  if (peer?.dataChannel?.readyState === 'open') {
    peer.dataChannel.send(JSON.stringify(packet));
    return true;
  }

  if (!peer) {
    const friend = friends.find(
      (item) => item.code === friendCode
    );

    if (!friend || !friend.userId) {
      showToast('Не удалось найти друга в облаке');
      return false;
    }

    peer = createChatPeerConnection(friend);
  }

  peer.outbox.push(packet);

  if (peer.pc.signalingState === 'stable' &&
      !peer.pc.localDescription) {
    connectToChatFriend(friendCode);
  }

  showToast('Соединяемся с другом...');
  return true;
}

async function connectToChatFriend(friendCode) {
  const friend = friends.find(
    (item) => item.code === friendCode
  );

  if (!friend || !friend.userId) {
    showToast('Не удалось найти облачный ID друга');
    return null;
  }

  let peer = chatPeers.get(friendCode);

  if (!peer) {
    peer = createChatPeerConnection(friend);
  }

  if (peer.dataChannel?.readyState === 'open') {
    return peer;
  }

  if (peer.connectingPromise) {
    return peer.connectingPromise;
  }

  if (peer.pc.localDescription || peer.pc.remoteDescription) {
    return peer;
  }

  peer.connectingPromise = (async () => {
    const channel = peer.pc.createDataChannel('chat', {
      ordered: true
    });

    setupChatDataChannel(peer, channel);

    const offer = await peer.pc.createOffer();
    await peer.pc.setLocalDescription(offer);

    await sendCloudSignal(peer.userId, {
      kind: 'chat-offer',
      description: peer.pc.localDescription
    });

    console.log('[P2P] Отправлен offer другу:', friendCode);

    return peer;
  })();

  try {
    return await peer.connectingPromise;
  } catch (error) {
    console.error('[P2P] Ошибка подключения:', error);
    peer.connectingPromise = null;
    showToast('Не удалось подключиться к другу');
    return null;
  }
}

function setupChatDataChannel(peer, channel) {
  peer.dataChannel = channel;
  channel.binaryType = 'arraybuffer';

  channel.onopen = () => {
    console.log('[P2P] Чат подключён:', peer.code);

    // Отправляем сообщения, которые ожидали подключения
    const queued = peer.outbox || [];
    peer.outbox = [];

    for (const packet of queued) {
      try {
        channel.send(JSON.stringify(packet));
        console.log('[P2P] Отправлено сообщение из очереди');
      } catch (error) {
        console.error('[P2P] Ошибка отправки из очереди:', error);
        peer.outbox.push(packet);
      }
    }
  };

  channel.onclose = () => {
    console.log('[P2P] Канал чата закрыт:', peer.code);
  };

  channel.onerror = (error) => {
    console.error('[P2P] Ошибка канала чата:', error);
  };

     channel.onmessage = (event) => {
      try {
        const packet = JSON.parse(event.data);

        if (packet.type === 'directMessage') {
          receiveDirectMessage(packet);
        } else if (packet.type === 'editMessage') {
          receiveEditMessage(packet, peer.code);
        } else if (packet.type === 'deleteMessage') {
          receiveDeleteMessage(packet, peer.code);
        } else if (packet.type === 'reaction') {
          receiveReaction(packet, peer.code);
        }
      } catch (error) {
        console.error('[P2P] Ошибка обработки сообщения:', error);
      }
    };
}


async function handleCloudSignal(signalRow) {
  if (!signalRow?.payload || !signalRow.sender_id) return;

  try {
    let friend = friends.find(
      (item) => item.userId === signalRow.sender_id
    );

    if (!friend) {
      await loadCloudFriends();

      friend = friends.find(
        (item) => item.userId === signalRow.sender_id
      );
    }

    if (!friend) {
      console.warn('[P2P] Неизвестный отправитель сигнала');
      return;
    }

    const payload = signalRow.payload;
console.log('[P2P DEBUG] Входящий сигнал:', {
  sender: signalRow.sender_id,
  kind: payload.kind
});
    // Обработка сигналов голосового звонка
if (payload.callSignal) {
  await handleSignal({
    from: signalRow.sender_id,
    payload,
    fromCode: payload.fromCode
  });
  return;
}

    if (payload.kind === 'profile-update') {
      const friend = friends.find((f) => f.userId === signalRow.sender_id);
      if (friend) {
        friend.avatar = payload.avatar || '';
        friend.frame = payload.frame || 'none';
        if (payload.display_name) friend.name = payload.display_name;
        saveFriends();
        renderFriendList();
        updateChatHeader();
      }
      return;
    }

    let peer = chatPeers.get(friend.code);

    if (!peer) {
      peer = createChatPeerConnection(friend);
    }

    const pc = peer.pc;

    if (payload.kind === 'chat-offer') {
      await pc.setRemoteDescription(
        new RTCSessionDescription(payload.description)
      );

      for (const candidate of peer.pendingIce.splice(0)) {
        await pc.addIceCandidate(candidate);
      }

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      await sendCloudSignal(peer.userId, {
        kind: 'chat-answer',
        description: pc.localDescription
      });

    } else if (payload.kind === 'chat-answer') {
      await pc.setRemoteDescription(
        new RTCSessionDescription(payload.description)
      );

      for (const candidate of peer.pendingIce.splice(0)) {
        await pc.addIceCandidate(candidate);
      }

    } else if (payload.kind === 'chat-ice') {
      const candidate = new RTCIceCandidate(payload.candidate);

      if (pc.remoteDescription) {
        await pc.addIceCandidate(candidate);
      } else {
        peer.pendingIce.push(candidate);
      }
    }

  } catch (error) {
    console.error('[P2P] Ошибка обработки сигнала:', error);
  }
}
 function init() {
  setupChatProfilePanel();
  initSidebarResize();
  initializeSupabase()
    .then(async () => {
  subscribeFriendRequests();
subscribeCloudSignals();
await loadCloudFriendRequests();
await loadCloudFriends();
startFriendPresence();
console.log('[Supabase] Облачные друзья, заявки, Presence и P2P-сигнализация загружены');
})
    .catch((error) => {
      console.error('[Supabase] Ошибка запуска:', error);
      showToast('Не удалось подключиться к облаку');
    });

    els.chatTitle.textContent = 'Друзья';
    els.friendCodeDisplay.textContent = myFriendCode;
    updateIdentity();
    showHome();
// Подключение и сигнализация работают через Supabase.
    window.setInterval(pollCurrentGame, 15000);
    pollCurrentGame();

    applyTheme(theme);
    applyUiScale(localStorage.getItem(storage.uiScale) || 100);

    els.uiScaleRange.addEventListener('input', (event) => {
      applyUiScale(event.target.value);
    });
    els.profileButton.addEventListener('click', () => openSettings('profile'));
    els.copyFriendCodeButton.addEventListener('click', copyMyFriendCode);
    els.sendFriendRequestButton.addEventListener('click', sendFriendRequest);
    els.friendCodeInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') { event.preventDefault(); sendFriendRequest(); }
    });
    els.navFriendsButton.addEventListener('click', () => { setSidebarView('friends'); if (activeChatCode) showHome(); });
    els.navMessagesButton.addEventListener('click', () => setSidebarView('messages'));
    els.addFriendButton.addEventListener('click', () => showHome(true));
    els.sendButton.addEventListener('click', () => sendMessage(els.messageInput.value));
    els.messageInput.addEventListener('input', resizeInput);
    els.messageInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage(els.messageInput.value);
      }
    });
    els.attachButton.addEventListener('click', () => els.fileInput.click());
        initEmojiPanel();
    els.emojiButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const willShow = els.emojiPanel.hidden;
      closeComposerPanels();
      els.emojiPanel.hidden = !willShow;
    });
    els.gifButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const willShow = els.gifPanel.hidden;
      closeComposerPanels();
      els.gifPanel.hidden = !willShow;
      if (willShow && !els.gifResults.children.length) loadGifs('');
    });
        els.gifSearchButton.addEventListener('click', () => {
      loadGifs(els.gifSearchInput.value.trim());
    });
    els.gifSearchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        loadGifs(els.gifSearchInput.value.trim());
      }
    });
        document.addEventListener('click', (event) => {
      if (!event.target.closest('.emoji-panel') && !event.target.closest('.gif-panel') && !event.target.closest('#emojiButton') && !event.target.closest('#gifButton')) {
        closeComposerPanels();
      }
    });
    els.fileInput.addEventListener('change', () => {
      if (els.fileInput.files?.[0]) sendImage(els.fileInput.files[0]);
      els.fileInput.value = '';
    });
    els.callButton.addEventListener('click', () => {
      const peer = getCallTarget();
      if (peer) startCall(peer);
    });

    els.callCardMic.addEventListener('click', toggleMute);
    els.callCardDeafen.addEventListener('click', toggleDeafen);
    els.callCardHangup.addEventListener('click', () => endCall(true));
    els.acceptCall.addEventListener('click', acceptIncoming);
window.ryadomDesktop?.onCallAction?.((action) => {
  if (action === 'mute') toggleMute();
  if (action === 'hangup') endCall(true);
  if (action === 'accept') acceptIncoming();
if (action === 'decline') declineIncoming();
});
    els.declineCall.addEventListener('click', declineIncoming);
    els.hangupButton.addEventListener('click', () => endCall(true));
    els.muteButton.addEventListener('click', toggleMute);
    els.pttButton.addEventListener('pointerdown', startPushToTalk);
    els.pttButton.addEventListener('pointerup', stopPushToTalk);
    els.pttButton.addEventListener('pointercancel', stopPushToTalk);
    els.pttButton.addEventListener('lostpointercapture', stopPushToTalk);
    els.pttButton.addEventListener('keydown', (event) => {
      if ((event.code === 'Space' || event.code === 'Enter') && !event.repeat) startPushToTalk(event);
    });
    els.pttButton.addEventListener('keyup', (event) => {
      if (event.code === 'Space' || event.code === 'Enter') stopPushToTalk();
    });
    window.addEventListener('blur', stopPushToTalk);
    els.settingsButton.addEventListener('click', () => openSettings('audio'));
    els.quickMicButton.addEventListener('click', toggleMute);
    els.quickOutputButton.addEventListener('click', toggleOutputMute);
    document.querySelectorAll('[data-open-audio-menu]').forEach((button) => {
      button.addEventListener('click', toggleQuickAudioPanel);
    });
    els.quickMicSelect.addEventListener('change', applyQuickMicrophone);
    els.quickOutputSelect.addEventListener('change', applyQuickOutput);
    els.quickOutputVolume.addEventListener('input', () => {
      outputVolume = Number(els.quickOutputVolume.value);
      els.quickOutputVolumeLabel.textContent = `${outputVolume}%`;
      localStorage.setItem(storage.outputVolume, String(outputVolume));
      els.remoteAudio.volume = outputVolume / 100;
    });
    document.addEventListener('pointerdown', (event) => {
      if (!event.target.closest('.profile-row-wrap')) els.quickAudioPanel.hidden = true;
    });
    document.querySelectorAll('.settings-tab').forEach((button) => {
      button.addEventListener('click', () => selectSettingsTab(button.dataset.settingsTab));
    });
    document.querySelectorAll('.appearance-tab').forEach((button) => {
      button.addEventListener('click', () => selectPersonalTab(button.dataset.personalTab));
    });
    els.closeSettings.addEventListener('click', closeSettings);
    els.cancelSettings.addEventListener('click', closeSettings);
    els.saveSettingsButton.addEventListener('click', saveActiveSettings);
    els.refreshAudioDevices.addEventListener('click', () => refreshAudioDevices(true));
    els.previewNotificationSounds.addEventListener('click', previewNotificationSounds);
    els.micTestButton.addEventListener('click', startMicTest);
    [els.micDeviceSelect, els.speakerDeviceSelect, els.noiseSuppressionInput, els.echoCancellationInput, els.autoGainInput].forEach((control) => {
      control.addEventListener('change', restartMicTestIfActive);
    });
    els.avatarUploadButton.addEventListener('click', () => els.avatarFileInput.click());
    els.avatarFileInput.addEventListener('change', () => {
      const file = els.avatarFileInput.files?.[0];
      if (!file) return;
      if (file.size > 2_500_000) { showToast('Изображение должно быть меньше 2,5 МБ'); els.avatarFileInput.value = ''; return; }
      const reader = new FileReader();
      reader.addEventListener('load', async () => {
        try {
          const bitmap = await createImageBitmap(file);
          const canvas = document.createElement('canvas');
          canvas.width = 192; canvas.height = 192;
          const size = Math.min(bitmap.width, bitmap.height);
          const x = Math.floor((bitmap.width - size) / 2), y = Math.floor((bitmap.height - size) / 2);
          canvas.getContext('2d').drawImage(bitmap, x, y, size, size, 0, 0, 192, 192);
          bitmap.close();
          draftAvatar = canvas.toDataURL('image/webp', 0.78);
        } catch { draftAvatar = String(reader.result || ''); }
        updateProfilePreview();
      });
      reader.addEventListener('error', () => showToast('Не удалось открыть изображение'));
      reader.readAsDataURL(file);
      els.avatarFileInput.value = '';
    });
    els.avatarRemoveButton.addEventListener('click', () => { draftAvatar = ''; updateProfilePreview(); });
    els.bannerUploadButton.addEventListener('click', () => els.bannerFileInput.click());
    els.bannerFileInput.addEventListener('change', () => {
      const file = els.bannerFileInput.files?.[0];
      if (!file) return;
      if (file.size > 6_000_000) { showToast('Фотография баннера должна быть меньше 6 МБ'); els.bannerFileInput.value = ''; return; }
      const reader = new FileReader();
      reader.addEventListener('load', async () => {
        try {
          const bitmap = await createImageBitmap(file);
          const canvas = document.createElement('canvas');
          canvas.width = 960; canvas.height = 288;
          const scale = Math.max(canvas.width / bitmap.width, canvas.height / bitmap.height);
          const width = bitmap.width * scale, height = bitmap.height * scale;
          canvas.getContext('2d').drawImage(bitmap, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
          bitmap.close();
          draftBannerPhoto = canvas.toDataURL('image/webp', 0.76);
        } catch {
          draftBannerPhoto = String(reader.result || '');
        }
        updateProfilePreview();
      });
      reader.addEventListener('error', () => showToast('Не удалось открыть фотографию'));
      reader.readAsDataURL(file);
      els.bannerFileInput.value = '';
    });
    els.bannerRemoveButton.addEventListener('click', () => { draftBannerPhoto = ''; updateProfilePreview(); });
    els.profileNameInput.addEventListener('input', updateProfilePreview);
    els.profileDescriptionInput.addEventListener('input', updateProfilePreview);
    els.profileBannerSelect.addEventListener('change', updateProfilePreview);
    els.profileFrameSelect.addEventListener('change', updateProfilePreview);
    document.querySelectorAll('input[name="themeChoice"]').forEach((input) => {
      input.addEventListener('change', () => applyTheme(input.value));
    });
    els.settingsOverlay.addEventListener('click', (event) => {
      if (event.target === els.settingsOverlay) closeSettings();
    });
        window.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!els.friendProfile.hidden) closeFriendProfile();
      else if (!els.quickAudioPanel.hidden) els.quickAudioPanel.hidden = true;
      else if (!els.settingsOverlay.hidden) closeSettings();
    });
    navigator.mediaDevices?.addEventListener?.('devicechange', () => refreshAudioDevices(false));
    applyAudioOutput();
syncMicState();
initializeStartupMicrophone();
window.ryadomDesktop?.onToggleMicrophone?.(toggleMute);
setupUpdaterUi();
    if (!isDesktop) document.querySelector('.mic-shortcut')?.setAttribute('hidden', '');

    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }

   window.__debugCallStats = async () => {
    const pc = activeCall?.pc;

    if (!pc) {
      console.log('[CALL DEBUG] Активный звонок не найден');
      return;
    }

    console.log('[CALL DEBUG] Состояние:', {
      connection: pc.connectionState,
      ice: pc.iceConnectionState,
      signaling: pc.signalingState
    });

    console.log('[CALL DEBUG] Микрофон:',
      activeCall.localStream?.getAudioTracks().map(track => ({
        enabled: track.enabled,
        muted: track.muted,
        readyState: track.readyState
      }))
    );

    const stats = await pc.getStats();

    stats.forEach(report => {
      if (
        report.type === 'inbound-rtp' ||
        report.type === 'outbound-rtp'
      ) {
        if (report.kind === 'audio' || report.mediaType === 'audio') {
          console.log(`[CALL DEBUG] ${report.type}:`, {
            packetsSent: report.packetsSent,
            packetsReceived: report.packetsReceived,
            bytesSent: report.bytesSent,
            bytesReceived: report.bytesReceived,
            audioLevel: report.audioLevel,
            totalAudioEnergy: report.totalAudioEnergy
          });
        }
      }
    });
  };

  init();
})();
