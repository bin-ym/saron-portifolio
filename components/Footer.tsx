"use client";
    // 1. Remove 'Telegram' from your imports
import { Mail, Send, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-6">
      <div className="container mx-auto flex flex-col items-center gap-3 text-sm text-muted-foreground">
        <div className="flex gap-4">
          <a href="mailto:example@email.com" className="flex items-center gap-1 hover:text-foreground">
            <Mail size={16} /> Email
          </a>
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-foreground"
          >
            {/* 2. Use 'Send' here instead of 'Telegram' */}
            <Send size={16} /> Telegram
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-foreground"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
        <p>© {new Date().getFullYear()} Saron Tadesse. All rights reserved.</p>
      </div>
    </footer>
  );
}
