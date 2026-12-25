"use client";

import { SerwistProvider } from "@serwist/next/react";

export default function PWAProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SerwistProvider swUrl="/sw.js">
            {children}
        </SerwistProvider>
    );
}