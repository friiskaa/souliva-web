"use client"

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { Avatar, IconButton, Menu, MenuItem } from "@mui/material";
import { HiMenu, HiX   } from "react-icons/hi";
import { usePathname } from "next/navigation";


export default function Navbar() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const open = Boolean(anchorEl);
    const pathname = usePathname();

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const navItems = [
        { href: "/", label: "Home" },
        { href: "/rooms", label: "Rooms" },
        { href: "/about", label: "About" },
        { href: "/blogs", label: "Blogs" },
    ];

    return (
        <nav className="sticky top-0 left-0 z-50 py-2 px-5 w-full bg-SOULbeige 
                        text-SOULsage font-normal uppercase text-xl 
                          border-b-2 border-x-SOULcream shadow-md">
            <div className="w-full flex justify-between items-center">
                {/* HAMBURGER (MOBILE ONLY) */}
                <button
                    className="md:hidden p-2 rounded-lg hover:bg-SOULcream"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? (
                        <HiX className="w-6 h-6 text-SOULsage" />
                    ) : (
                        <HiMenu className="w-6 h-6 text-SOULsage" />
                    )}
                </button>

                {/* LOGO - RIGHT */}
                <section className="flex items-center">
                    <Link href="/">
                        <Image 
                            src="/image/souliva-logo.png"
                            alt= "SOULIVA Logo"
                            width={120}
                            height={48}
                        />
                    </Link>
                </section>

                {/* NAVIGATION LINKS (DESKTOP) */}
                <section className="hidden md:flex space-x-8">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative pb-1 transition-colors ${
                                    isActive
                                    ? "text-SOULsage after:absolute after:left-0 after:bottom-[-5px] after:h-[3px] after:w-full after:bg-SOULsage after:rounded-xl"
                                    : "text-SOULsage hover:text-SOULcharcoal"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </section>

                {/* AVATAR + HAMBURGER MENU */}
                <section className="flex items-center gap-4">
                    {/* AVATAR */}
                    <IconButton 
                        onClick={handleClick}
                        size="small"
                        aria-controls={open ? 'account-menu' : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? 'true' : undefined}
                    >
                        <Avatar
                            alt="Profile Picture"
                            src="/image/user.jpg"
                            className="w-12 h-12 border-2 border-SOULsage"
                        />
                    </IconButton>
                </section>
            </div>

            {/* MOBILE MENU */}
            {mobileOpen && (
                <div className="flex flex-col mt-3 space-y-2 text-sm md:hidden">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`px-3 py-2 rounded-md transition-colors ${
                                    isActive
                                    ? "bg-SOULblush text-SOULsage font-semibold"
                                    : "text-SOULcharcoal hover:bg-SOULcream hover:text-SOULsage"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>
            )}

            {/* AVATAR DROPDOWN MENU */}
            <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleClose}
                onClick={handleClose}
                PaperProps={{ 
                    elevation: 3,
                    className: "font-sans uppercase",
                    sx: {
                        mt: 1.5,
                        minWidth: 150,
                        borderRadius: 2,
                        bgcolor: "#FAF9F6",
                        color: "#2F2F2F",
                    },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <MenuItem onClick={handleClose}>
                    Profile
                </MenuItem>
                <MenuItem onClick={handleClose}>
                    Logout
                </MenuItem>
            </Menu>
        </nav>
    );
}