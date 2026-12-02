import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

/**
 * Unified Notification Service for GradeMate
 * Supports native Android/iOS via @capacitor/local-notifications
 * and desktop/mobile browsers via Web Notifications API.
 */

let cachedNativePermission = 'default';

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

// Synthesize a gentle two-tone notification chime using Web Audio API (no external audio files needed)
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
    gain1.gain.setValueAtTime(0.18, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.35);

    // Tone 2 (Higher sparkle)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(987.77, ctx.currentTime + 0.12); // B5
    gain2.gain.setValueAtTime(0.15, ctx.currentTime + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime + 0.12);
    osc2.stop(ctx.currentTime + 0.55);
  } catch (e) {
    console.debug('Notification audio playback skipped:', e);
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
        const res = await LocalNotifications.requestPermissions();
        const mapped = mapCapacitorPermission(res?.display);
        cachedNativePermission = mapped;
        return {
          status: mapped,
          granted: mapped === 'granted',
          message:
            mapped === 'granted'
              ? 'Android notifications enabled successfully!'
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
   * Send an immediate notification (native local notification on Android, Web Notification on browser)
   */
  sendNotification: (title, options = {}) => {
    playNotificationChime();

    if (notificationService.isNative()) {
      if (cachedNativePermission === 'granted') {
        LocalNotifications.schedule({
          notifications: [
            {
              id: hashIdToInt(options.tag || Date.now()),
              title: title || 'GradeMate Reminder',
              body: options.body || '',
              schedule: { at: new Date(Date.now() + 150) },
            },
          ],
        }).catch((err) => console.warn('Native notification failed:', err));
      }
      return null;
    }

    if (!notificationService.isSupported()) {
      return null;
    }

    if (Notification.permission === 'granted') {
      try {
        const notif = new Notification(title, {
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          body: options.body || '',
          tag: options.tag || 'grademate-reminder',
          renotify: true,
          requireInteraction: false,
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
   * Schedule a future native notification on Android/iOS (so it fires even when app is closed)
   */
  scheduleNotification: async ({ id, title, body, at }) => {
    if (!notificationService.isNative()) return false;
    try {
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
      ? 'Reminders are scheduled natively on your Android device and will alert you even when GradeMate is in the background.'
      : 'GradeMate operates locally in your browser. Scheduled reminders trigger when your browser or this tab remains open.',
  }),
};
