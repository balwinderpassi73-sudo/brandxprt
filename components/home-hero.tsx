"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HomeHero() {
  return (
    <section className="relative isolate">
      {/* Background container */}
      <div className="absolute inset-0 -z-10 bg-white" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 lg:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Copy */}
          <div className="space-y-6">
            <p className="text-sm font-medium text-blue-600">brandxprt</p>
            <h1 className="text-pretty text-3xl font-semibold leading-tight text-slate-900 md:text-4xl lg:text-5xl">
              Launch and grow your business online with confidence
            </h1>
            <p className="max-w-prose text-pretty text-slate-600">
              We design, build, and optimize modern websites that convert. Get expert guidance from{" "}
              <span className="font-medium text-slate-900">brandxprt</span> and turn your idea into a trusted online
              brand.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="h-10 px-5">
                <Link href="/consultation">Get free consultation</Link>
              </Button>
              <Button asChild variant="outline" className="h-10 px-5 bg-transparent">
                <Link href="/services">Explore services</Link>
              </Button>
              <span className="text-xs text-slate-500">No salesy calls. Real advice.</span>
            </div>

            {/* Highlights */}
            <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
                Conversion-focused design
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
                Fast delivery timelines
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
                Transparent pricing
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
                Ongoing support
              </li>
            </ul>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="mx-auto aspect-[4/3] w-full max-w-md rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:max-w-lg">
              <div className="grid h-full grid-rows-3 gap-3">
                <div className="rounded-lg bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-20 rounded bg-slate-200" />
                    <div className="h-3 w-10 rounded bg-slate-200" />
                  </div>
                  <div className="mt-3 h-2 w-3/4 rounded bg-blue-100" />
                  <div className="mt-2 h-2 w-1/2 rounded bg-blue-100" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <div className="h-16 rounded bg-slate-200" />
                    <div className="mt-3 h-2 w-2/3 rounded bg-slate-200" />
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <div className="h-16 rounded bg-slate-200" />
                    <div className="mt-3 h-2 w-2/3 rounded bg-slate-200" />
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <div className="h-16 rounded bg-slate-200" />
                    <div className="mt-3 h-2 w-2/3 rounded bg-slate-200" />
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-600" />
                    <div className="h-2 w-1/2 rounded bg-slate-200" />
                  </div>
                  <div className="mt-3 h-2 w-3/4 rounded bg-slate-200" />
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">Preview of a clean, conversion-ready layout</p>
          </div>
        </div>

        {/* Trust row */}
        <div className="mt-10 border-t border-slate-200 pt-6">
          <p className="mb-4 text-center text-xs uppercase tracking-wider text-slate-500">
            Trusted for modern, fast websites
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-80">
            <span className="h-6 w-20 rounded bg-slate-200" aria-label="Client logo placeholder" />
            <span className="h-6 w-20 rounded bg-slate-200" aria-label="Client logo placeholder" />
            <span className="h-6 w-20 rounded bg-slate-200" aria-label="Client logo placeholder" />
            <span className="h-6 w-20 rounded bg-slate-200" aria-label="Client logo placeholder" />
          </div>
        </div>
      </div>
    </section>
  )
}
