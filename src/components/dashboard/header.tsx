"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";

function capitalize(s: string) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatPath(s: string) {
    return s.split('-').map(capitalize).join(' ');
}

export function Header() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="hidden md:block">
        <Breadcrumb>
          <BreadcrumbList>
            {pathSegments.map((segment, index) => (
              <React.Fragment key={segment}>
                <BreadcrumbItem>
                  {index < pathSegments.length - 1 ? (
                    <BreadcrumbLink asChild>
                      <Link href={`/${pathSegments.slice(0, index + 1).join('/')}`}>
                        {formatPath(segment)}
                      </Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{formatPath(segment)}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
                {index < pathSegments.length - 1 && <BreadcrumbSeparator />}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
}
