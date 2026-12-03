import React from "react"
import "@testing-library/jest-dom/vitest"
import { beforeAll, describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { AdminHeader } from "@/components/admin/admin-header"
import { SidebarProvider } from "@/components/ui/sidebar"
import { WalletProvider } from "@/contexts/wallet-context"

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin",
}))

describe("AdminHeader", () => {
  beforeAll(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  it("renders the header bar and connect wallet button with an accessible name", () => {
    render(
      <WalletProvider>
        <SidebarProvider>
          <AdminHeader />
        </SidebarProvider>
      </WalletProvider>
    )

    expect(screen.getByRole("banner")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /connect wallet/i })).toBeInTheDocument()
  })
})

