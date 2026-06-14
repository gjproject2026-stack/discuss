'use client';

import Link from "next/link";
import { Suspense } from "react";
import HeaderAuth from "@/components/header-auth";
import SearchInput from "./search-input";
export default function Header() {

    return (
        <header className="flex items-center justify-between px-6 py-3 border-b border-default-50">
            <Link href="/" className="text-xl font-bold">
                Discuss
            </Link>
            <Suspense>
                <SearchInput />
            </Suspense>
            <div className="flex items-center gap-4">
                <HeaderAuth />
            </div>
        </header>
    )

}