"use client";

import { logout } from "@/lib/api";
import { AppDispatch } from "@/lib/store";
import { clearPlayer, selectPlayer } from "@/lib/store/playerSlice";
import { faBars, faRightFromBracket, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from 'next/image';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "./ui/button";

export default function Header() {
    const dispatch = useDispatch<AppDispatch>();
    const player = useSelector(selectPlayer);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
    const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
    const router = useRouter();

    // Close mobile menu when clicking outside or pressing Escape
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
                mobileMenuButtonRef.current?.focus();
            }
        };

        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            if (isMobileMenuOpen && !target.closest('[data-mobile-menu]')) {
                setIsMobileMenuOpen(false);
            }
        };

        if (isMobileMenuOpen) {
            document.addEventListener('keydown', handleEscape);
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMobileMenuOpen]);

    const handleLogout = async () => {
        if (player?.name) {
            try {
                // Call logout API function
                const username = player.name.split(' ')[0].toLowerCase();
                await logout(username);
            } catch (error) {
                console.error('Logout API call failed:', error);
                // Continue with logout even if API call fails
            }
        }

        dispatch(clearPlayer());
        router.push('/login');
        closeMobileMenu();
    }

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <div className="relative">
            <header
                className="flex md:flex-row justify-between gap-5 align-middle bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white p-4 shadow-md md:h-[186px] p-4 md:p-12"
                data-testid="main-nav"
                data-mobile-menu
            >
                <div className="flex items-center gap-8">
                    <Link href="/" className="">
                        <Image
                            src="/images/logo.svg"
                            alt="logo"
                            width={300}
                            height={100}
                            priority
                            className="w-[300px]"
                        />
                    </Link>
                </div>
                {player ?
                    <>
                        <div className="hidden md:flex flex-col justify-center items-center">
                            <div className="flex gap-3 items-center">
                                <h1 className="text-2xl font-bold" data-testid="player-name">{player.name}</h1>
                                <Image
                                    src={'/' + player.avatar}
                                    alt={player.name}
                                    width={50}
                                    height={50}
                                    className="rounded-full"
                                />
                            </div>
                            <p className="">{player.event}</p>
                            <Button
                                className="mt-3 cursor-pointer"
                                onClick={handleLogout}
                            >
                                Logout <FontAwesomeIcon icon={faRightFromBracket} />
                            </Button>
                        </div>

                        {/* Mobile Menu Button (Hamburger Icon) */}
                        <div className="md:hidden">
                            <Button
                                ref={mobileMenuButtonRef}
                                variant="ghost"
                                size="icon-lg"
                                onClick={toggleMobileMenu}
                                className="text-white hover:bg-white/10 w-12 h-12 p-2"
                                aria-expanded={isMobileMenuOpen}
                                aria-controls="mobile-menu"
                                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                                data-mobile-menu
                            >
                                <FontAwesomeIcon
                                    icon={isMobileMenuOpen ? faXmark : faBars}
                                    className="text-2xl"
                                />
                            </Button>
                        </div>
                    </>
                    : undefined}

            </header>
            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div
                    id="mobile-menu"
                    className="md:hidden absolute py-4 shadow-lg w-full z-10 bg-white"
                    role="navigation"
                    aria-label="Mobile navigation"
                    data-mobile-menu
                >
                    {player ?
                        <div className="flex flex-col justify-center items-center">
                            <div className="flex gap-3 items-center">
                                <h1 className="text-2xl font-bold" data-testid="player-name-mobile">{player.name}</h1>
                                <Image
                                    src={'/' + player.avatar}
                                    alt={player.name}
                                    width={50}
                                    height={50}
                                    className="rounded-full"
                                />
                            </div>
                            <p className="">{player.event}</p>

                            <Button
                                className="mt-3 cursor-pointer"
                                onClick={handleLogout}
                            >
                                Logout <FontAwesomeIcon icon={faRightFromBracket} />
                            </Button>
                        </div> : undefined}
                </div>
            )}
        </div>
    )
}