"use client";

import { RetroPageShell } from "@/components/retro/RetroPageShell";
import { RetroInsetFrame } from "@/components/retro/RetroInsetFrame";
import { DestinationCard } from "./DestinationCard";
import { DraggableIntroduction } from "./DraggableIntroduction";
import { HOME_DESTINATIONS } from "./homeContent";
import { IdentityDialog } from "./IdentityDialog";
import { useIdentityEasterEgg } from "./useIdentityEasterEgg";

export function HomeExperience() {
  const {
    positions, setPositions, tokenRefs, destinationRefs, transformed,
    dialogOpen, closeDialog, cancelIdentityTimer,
  } = useIdentityEasterEgg();

  return (
    <RetroPageShell>
      <main
        id="main-content"
        className="retro-home-content"
        data-dialog-background
      >
        <RetroInsetFrame>
          <section className="retro-home-welcome" aria-label="Introduction">
            <DraggableIntroduction
              transformed={transformed}
              positions={positions}
              onPositionsChange={setPositions}
              tokenRefs={tokenRefs}
              onInteractionCancel={cancelIdentityTimer}
            />
            <a
              className="retro-about-burst"
              href="/about"
              aria-label={`Who’s making all this? ${transformed ? "Meet Yourself" : "Meet Andrew"}`}
            >
              <span>
                Who’s making
                <br />
                all this?
                <small>{transformed ? "Meet Yourself →" : "Meet Andrew →"}</small>
              </span>
            </a>
          </section>
        </RetroInsetFrame>

        <section className="retro-destinations" aria-label="Andrew’s other websites">
          <div className="retro-destinations-grid">
            {HOME_DESTINATIONS.map((destination) => (
              <DestinationCard
                key={destination.key}
                ref={(element) => {
                  destinationRefs.current[destination.key] = element;
                }}
                destination={destination}
                transformed={transformed}
              />
            ))}
          </div>
        </section>
      </main>
      <IdentityDialog open={dialogOpen} onClose={closeDialog} />
    </RetroPageShell>
  );
}
