// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- socket.io-client typings loaded at runtime
import { io } from "socket.io-client";
import type { Socket } from "socket.io-client";

const API_URL = import.meta.env.VITE_API_URL as string | undefined;
const CLIENT_ID_KEY = "nexus_browser_client_id";

function getBrowserClientId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const existing = localStorage.getItem(CLIENT_ID_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    localStorage.setItem(CLIENT_ID_KEY, generated);
    return generated;
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  }
}

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    const options = {
      path: "/socket.io",
      transports: ["websocket", "polling"],
      auth: {
        clientId: getBrowserClientId(),
      },
    };

    socket = (API_URL ? io(API_URL, options) : io(options)) as Socket;

    (socket as Socket).on("connect_error", (error: Error) => {
      console.error("Socket connect error:", error);
    });
  }
  return socket as Socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
