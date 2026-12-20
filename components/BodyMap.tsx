"use client";

import { useState } from "react";
import site from "../content/site.json";
import zonesData from "../content/zones.json";
import ZoneCard, { type Zone } from "./ZoneCard";

const zones = zonesData as Zone[];

type Pin = {
  zoneId: string;
  left: string;
  top: string;
};

// Метки зон на схемах: спереди — шея/плечи, колени, стопы и таз; сзади — спина.
const FRONT_PINS: Pin[] = [
  { zoneId: "neck-shoulders", left: "50%", top: "25.4%" },
  { zoneId: "knees", left: "50%", top: "73.8%" },
  { zoneId: "feet-pelvis", left: "50%", top: "92.3%" },
];

const BACK_PINS: Pin[] = [{ zoneId: "back", left: "50%", top: "37.5%" }];

function zoneIndex(zoneId: string) {
  return zones.findIndex((zone) => zone.id === zoneId);
}

export default function BodyMap() {
  const [activeId, setActiveId] = useState<string>(zones[0]?.id ?? "");
  const activeZone = zones.find((zone) => zone.id === activeId) ?? zones[0];

  const renderPins = (pins: Pin[]) =>
    pins.map((pin) => {
      const index = zoneIndex(pin.zoneId);
      const zone = zones[index];
      if (!zone) return null;
      const isActive = zone.id === activeZone?.id;

      return (
        <button
          key={pin.zoneId}
          type="button"
          onClick={() => setActiveId(zone.id)}
          aria-label={zone.name}
          aria-pressed={isActive}
          title={zone.name}
          style={{ left: pin.left, top: pin.top }}
          className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-lg font-extrabold shadow-md transition-colors ${
            isActive
              ? "border-accent bg-accent text-accent-contrast"
              : "border-accent bg-surface text-accent hover:bg-accent-soft"
          }`}
        >
          {index + 1}
        </button>
      );
    });

  return (
    <section
      id="body-map"
      aria-labelledby="body-map-title"
      className="border-y border-line bg-surface py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <h2 id="body-map-title">{site.bodyMap.title}</h2>
        <p className="mt-3 max-w-2xl text-lead text-body">
          {site.bodyMap.subtitle}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border border-line bg-bg p-4 sm:p-6">
            <div className="mx-auto grid max-w-md grid-cols-2 gap-4 sm:gap-6">
              <figure className="flex flex-col items-center">
                <div className="relative w-full max-w-[170px] sm:max-w-[200px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/body-front.svg"
                    alt="Схема тела спереди"
                    width={240}
                    height={520}
                    className="block h-auto w-full"
                  />
                  {renderPins(FRONT_PINS)}
                </div>
                <figcaption className="mt-2 text-sm font-semibold text-muted">
                  Спереди
                </figcaption>
              </figure>

              <figure className="flex flex-col items-center">
                <div className="relative w-full max-w-[170px] sm:max-w-[200px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/body-back.svg"
                    alt="Схема тела сзади"
                    width={240}
                    height={520}
                    className="block h-auto w-full"
                  />
                  {renderPins(BACK_PINS)}
                </div>
                <figcaption className="mt-2 text-sm font-semibold text-muted">
                  Сзади
                </figcaption>
              </figure>
            </div>

            <div
              role="group"
              aria-label="Выбор зоны"
              className="mt-6 grid gap-3 sm:grid-cols-2"
            >
              {zones.map((zone, index) => {
                const isActive = zone.id === activeZone?.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveId(zone.id)}
                    aria-pressed={isActive}
                    className={`flex min-h-touch w-full items-center gap-3 rounded-md border-2 px-4 py-3 text-left text-base font-bold transition-colors ${
                      isActive
                        ? "border-accent bg-accent text-accent-contrast"
                        : "border-line bg-surface text-ink hover:border-accent hover:bg-accent-soft"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                        isActive
                          ? "bg-surface text-accent"
                          : "bg-accent-soft text-accent"
                      }`}
                    >
                      {index + 1}
                    </span>
                    {zone.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div id="zone-card-panel" aria-live="polite">
            {activeZone ? <ZoneCard zone={activeZone} /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
