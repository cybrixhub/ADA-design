// Plain class names, usable from server and client components
export const input =
  "w-full bg-white border border-sand/60 rounded px-3 py-2.5 text-[0.95rem] text-bark placeholder:text-stone focus:border-clay focus:ring-2 focus:ring-clay/20 outline-none disabled:bg-linen/40 disabled:text-stone";
const button = "inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";
export const primary = `${button} bg-clay text-white hover:bg-bark`;
export const secondary = `${button} border border-sand bg-white text-bark hover:bg-linen/50`;
export const danger = `${button} border border-red-300 bg-white text-red-800 hover:bg-red-50`;
export const card = "bg-white border border-linen rounded-lg";
export const iconButton = "p-2 rounded text-bark/70 hover:bg-linen hover:text-bark disabled:opacity-30 disabled:hover:bg-transparent";
