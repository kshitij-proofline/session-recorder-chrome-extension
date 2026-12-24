import { describe, it, expect } from 'vitest';
import { applyLevel } from './trimmer';
import { makeDefaultSettings } from '@/lib/session/settings';
import type { SessionEvent } from '@/lib/session/types';

const ctx = {
  assetsById: new Map(),
  settings: makeDefaultSettings(),
};

describe('WebSocket reconnect export', () => {
  it('preserves frames from all connections in compact and minimal exports', () => {
    const events: SessionEvent[] = ['first', 'second', 'third'].map((text, i) => ({
      id: `event-${i}`,
      sessionId: 'session',
      type: 'net-request',
      tabId: 1,
      t: i * 1000,
      importance: 50,
      payload: {
        requestId: `socket-${i}`,
        method: 'GET',
        url: 'wss://socket.example.com/ws',
        status: 101,
        requestHeaders: [],
        responseHeaders: [],
        resourceType: 'WebSocket',
        websocket: true,
        wsFrames: [{ dir: 'recv', opcode: 1, ts: i * 1000, text }],
      },
    }));

    for (const level of ['L2', 'L3'] as const) {
      const result = applyLevel(events, level, ctx);
      expect(result).toHaveLength(3);
      expect(result).toEqual(events);
    }
  });
});