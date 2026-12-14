import { RetroButtonLink } from "@/components/retro/RetroButtonLink";
import Image from "next/image";
import { forwardRef } from "react";
import type { HomeDestination } from "./homeContent";

type DestinationCardProps = {
  destination: HomeDestination;
  transformed: boolean;
};

export const DestinationCard = forwardRef<HTMLDivElement, DestinationCardProps>(
  function DestinationCard({ destination, transformed }, ref) {
    return (
      <article className="retro-destination-card">
        <div
          ref={ref}
          className={`retro-destination-preview retro-destination-preview--${destination.preview}`}
          data-destination={destination.key}
        >
          {destination.preview === "projects" && (
            <a
              className="ift-wordmark"
              href={destination.href}
              aria-label="If It's True"
            >
              if<br />it’s<br />true.
            </a>
          )}
          {destination.preview === "recipes" && (
            <a
              className="ec-wordmark"
              href={destination.href}
              aria-label="Edge Case Recipes"
            >
              <span className="ec-wordmark__words" aria-hidden="true">
                <span>edge</span>{" "}
                <span>case</span>
              </span>{" "}
              <span className="ec-wordmark__descriptor" aria-hidden="true">
                recipes
              </span>
            </a>
          )}
          {destination.preview === "candles" && (
            <a
              className="sleeping-stone-wordmark"
              href={destination.href}
              aria-label="Sleeping Stone"
            >
              <Image
                src="/brands/sleeping-stone-primary-logo.svg"
                alt=""
                loading="eager"
                width={720}
                height={720}
              />
            </a>
          )}
        </div>
        <div className="retro-destination-heading">
          <h2>{destination.title}</h2>
          <RetroButtonLink href={destination.href} aria-label={`Visit ${destination.title}`}>
            Visit ↗
          </RetroButtonLink>
        </div>
        <p>{transformed ? destination.transformedDescription : destination.description}</p>
      </article>
    );
  },
);
