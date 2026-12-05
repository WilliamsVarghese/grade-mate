import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

/**
 * Unified Notification Service for GradeMate
 * Supports native Android/iOS via @capacitor/local-notifications (with sound channel)
 * and desktop/mobile browsers via Web Notifications API + Web Audio chime.
 */

const ANDROID_CHANNEL_ID = 'grademate_reminders_sound_v1';
const ANDROID_SOUND_FILE = 'grademate_alert.wav';

let cachedNativePermission = 'default';
let channelInitialized = false;
let foregroundListenerRegistered = false;

function mapCapacitorPermission(display) {
  if (display === 'granted') return 'granted';
  if (display === 'denied') return 'denied';
  return 'default';
}

function hashIdToInt(strId) {
  let hash = 0;
  const str = String(strId || Date.now());
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % 2147483647 || 1;
}

// Synthesize a gentle two-tone notification chime using Web Audio API
export function playNotificationChime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    // Tone 1 (High bell)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
    gain1.gain.setValueAtTime(0.22, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.38);

    // Tone 2 (Higher sparkle)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(987.77, ctx.currentTime + 0.14); // B5
    gain2.gain.setValueAtTime(0.2, ctx.currentTime + 0.14);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime + 0.14);
    osc2.stop(ctx.currentTime + 0.65);
  } catch (e) {
    console.debug('Notification audio playback skipped:', e);
  }
}

async function ensureNativeChannelAndListener() {
  if (!notificationService.isNative()) return;

  if (!channelInitialized && Capacitor.getPlatform() === 'android') {
    try {
      await LocalNotifications.createChannel({
        id: ANDROID_CHANNEL_ID,
        name: 'Study & Exam Reminders',
        description: 'Reminder notifications with sound alert',
        importance: 5, // High importance (heads-up + sound)
        sound: ANDROID_SOUND_FILE,
        vibration: true,
        visibility: 1, // Public on lock screen
      });
      channelInitialized = true;
    } catch (err) {
      console.warn('Could not create Android notification channel:', err);
    }
  }

  if (!foregroundListenerRegistered) {
    foregroundListenerRegistered = true;
    try {
      LocalNotifications.addListener('localNotificationReceived', () => {
        playNotificationChime();
      });
    } catch (err) {
      console.debug('Could not attach localNotificationReceived listener:', err);
    }
  }
}

export const notificationService = {
  isNative: () => {
    try {
      return Capacitor.isNativePlatform();
    } catch {
      return false;
    }
  },

  /**
   * Check if notifications are supported (Native Capacitor or Web Notifications)
   */
  isSupported: () => {
    if (notificationService.isNative()) return true;
    return typeof window !== 'undefined' && 'Notification' in window;
  },

  /**
   * Synchronous permission status: 'default' | 'granted' | 'denied' | 'unsupported'
   */
  getPermission: () => {
    if (notificationService.isNative()) {
      return cachedNativePermission;
    }
    if (!notificationService.isSupported()) return 'unsupported';
    return Notification.permission;
  },

  /**
   * Async permission check (queries Android/iOS OS permission state on native)
   */
  checkPermissionAsync: async () => {
    if (notificationService.isNative()) {
      try {
        await ensureNativeChannelAndListener();
        const res = await LocalNotifications.checkPermissions();
        cachedNativePermission = mapCapacitorPermission(res?.display);
        return cachedNativePermission;
      } catch (err) {
        console.warn('Failed to check native notification permissions:', err);
        return cachedNativePermission;
      }
    }
    return notificationService.getPermission();
  },

  /**
   * Request permission from the student explicitly.
   */
  requestPermission: async () => {
    if (notificationService.isNative()) {
      try {
        await ensureNativeChannelAndListener();
        const res = await LocalNotifications.requestPermissions();
        const mapped = mapCapacitorPermission(res?.display);
        cachedNativePermission = mapped;
        return {
          status: mapped,
          granted: mapped === 'granted',
          message:
            mapped === 'granted'
              ? 'Android notifications with sound enabled!'
              : mapped === 'denied'
              ? 'Notifications were denied. Enable them in Android Settings → Apps → GradeMate → Notifications.'
              : 'Notification permission prompt was dismissed.',
        };
      } catch (err) {
        console.error('Failed to request native notification permission:', err);
        return {
          status: 'error',
          granted: false,
          message: 'Could not request Android notification permission.',
        };
      }
    }

    if (!notificationService.isSupported()) {
      return {
        status: 'unsupported',
        granted: false,
        message: 'Your current browser does not support notifications.',
      };
    }

    try {
      const permission = await Notification.requestPermission();
      return {
        status: permission,
        granted: permission === 'granted',
        message:
          permission === 'granted'
            ? 'Notifications enabled successfully!'
            : permission === 'denied'
            ? 'Notifications were blocked in your browser settings. To enable them, allow notifications in site settings.'
            : 'Notification permission prompt was dismissed.',
      };
    } catch (err) {
      console.error('Failed to request notification permission:', err);
      return {
        status: 'error',
        granted: false,
        message: 'Could not request notification permission.',
      };
    }
  },

  /**
   * Send an immediate notification with sound
   */
  sendNotification: (title, options = {}) => {
    playNotificationChime();

    if (notificationService.isNative()) {
      if (cachedNativePermission === 'granted') {
        ensureNativeChannelAndListener().then(() => {
          LocalNotifications.schedule({
            notifications: [
              {
                id: hashIdToInt(options.tag || Date.now()),
                title: title || 'GradeMate Reminder',
                body: options.body || '',
                channelId: ANDROID_CHANNEL_ID,
                sound: ANDROID_SOUND_FILE,
                schedule: { at: new Date(Date.now() + 150) },
              },
            ],
          }).catch((err) => console.warn('Native notification failed:', err));
        });
      }
      return null;
    }

    if (!notificationService.isSupported()) {
      return null;
    }

    if (Notification.permission === 'granted') {
      try {
        const notif = new Notification(title, {
          icon: '/favicon.png',
          badge: '/favicon.png',
          body: options.body || '',
          tag: options.tag || 'grademate-reminder',
          renotify: true,
          requireInteraction: false,
          silent: false,
          ...options,
        });

        notif.onclick = () => {
          window.focus();
          if (options.onClick) options.onClick();
          notif.close();
        };

        return notif;
      } catch (err) {
        console.warn('Browser failed to construct Notification:', err);
        return null;
      }
    }

    return null;
  },

  /**
   * Schedule a future native notification on Android/iOS with sound
   */
  scheduleNotification: async ({ id, title, body, at }) => {
    if (!notificationService.isNative()) return false;
    try {
      await ensureNativeChannelAndListener();
      const perm = await notificationService.checkPermissionAsync();
      if (perm !== 'granted') return false;
      const scheduleDate = at instanceof Date ? at : new Date(at);
      if (isNaN(scheduleDate.getTime()) || scheduleDate.getTime() <= Date.now()) {
        return false;
      }
      await LocalNotifications.schedule({
        notifications: [
          {
            id: hashIdToInt(id),
            title: title || 'GradeMate Reminder',
            body: body || '',
            channelId: ANDROID_CHANNEL_ID,
            sound: ANDROID_SOUND_FILE,
            schedule: { at: scheduleDate, allowWhileIdle: true },
          },
        ],
      });
      return true;
    } catch (err) {
      console.warn('Failed to schedule native notification:', err);
      return false;
    }
  },

  getLimitationDisclaimer: () => ({
    title: 'How Reminders Work in GradeMate',
    body: notificationService.isNative()
      ? 'Reminders are scheduled natively on your Android device with chime alerts even when GradeMate is in the background.'
      : 'GradeMate operates locally in your browser. Scheduled reminders trigger when your browser or this tab remains open.',
  }),
};
