import { Menu, X } from 'lucide-react'
import { Sheet, SheetClose, SheetTrigger } from '@/components/ui/sheet'
import Link from 'next/link'
import { SheetContent } from './MobileNavSheetContent'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
]

export default function NavigationMenuDemo() {
  return (
    <header className="w-full sticky top-0 z-40 bg-body/85 backdrop-blur-md border-b border-border/70">
      <div className="container mx-auto">
        <div className="flex items-center justify-between gap-8 py-3 md:py-4 lg:py-5 mx-auto lg:px-12 md:px-8 px-4 transition-all duration-300">
          <Link href="/" className="text-xl font-bold text-primary whitespace-nowrap shrink-0" aria-label="Ahmad Fareed Home">
            <Image
              className="md:w-[50px] w-[40px] block dark:hidden"
              src="/af-logo.svg"
              alt="AF logo"
              width={50}
              height={39}
              priority
            />
            <Image
              className="md:w-[45px] w-[35px] hidden dark:block"
              src="/af-logo-dark.svg"
              alt="AF logo"
              width={45}
              height={35}
              priority
            />
          </Link>

          <nav className="hidden space-x-6 md:flex items-center" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/85 hover:text-primary transition whitespace-nowrap shrink-0"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-max rounded-full whitespace-nowrap shrink-0">
              <Link href="/contact">Let&apos;s Work Together</Link>
            </Button>
          </nav>

          <div className="md:hidden cursor-pointer">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted transition"
                >
                  <Menu strokeWidth={1.5} size={28} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[260px] bg-background z-50 [&>button]:hidden p-0">
                <div className="sidebar-header flex justify-between items-center px-4 py-3 border-b border-border">
                  <Link href="/" className="text-xl font-bold text-primary w-max">
                    <Image
                      className="md:w-[45px] w-[35px] hidden dark:block"
                      src="/af-logo-dark.svg"
                      alt="AF logo"
                      width={45}
                      height={35}
                      priority
                    />
                    <Image
                      className="md:w-[50px] w-[40px] block dark:hidden"
                      src="/af-logo.svg"
                      alt="AF logo"
                      width={45}
                      height={35}
                      priority
                    />
                  </Link>
                  <SheetClose asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
                    >
                      <X size={24} strokeWidth={1.5} />
                    </button>
                  </SheetClose>
                </div>
                <div className="flex flex-col gap-4 mt-5 px-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className="text-base font-medium text-foreground hover:text-primary transition py-1"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Button asChild className="w-max rounded-full mt-2">
                      <Link href="/contact">Let&apos;s Work Together</Link>
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
