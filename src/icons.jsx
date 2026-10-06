import {
  Menu as MenuI,
  X as XI,
  ArrowRight,
  Check,
  Instagram,
  Facebook,
  Mail as MailI,
  Send as SendI,
  Plus as PlusI,
} from "lucide-react";

const sw = { strokeWidth: 1.5 };
export const Menu = () => <MenuI size={20} {...sw} />;
export const X = () => <XI size={20} {...sw} />;
export const Arrow = () => <ArrowRight size={16} {...sw} />;
export const Tick = () => <Check size={14} {...sw} />;
export const Insta = () => <Instagram size={18} {...sw} />;
export const Fb = () => <Facebook size={18} {...sw} />;
export const Mail = () => <MailI size={18} {...sw} />;
export const Send = (p) => <SendI size={24} {...sw} {...p} />;
export const Plus = (p) => <PlusI size={34} strokeWidth={1} {...p} />;
