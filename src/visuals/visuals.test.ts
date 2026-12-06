import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MARKETPLACE } from "../marketplace";
import { PHOTO_CREDITS } from "./credits";
import { PHOTO_WIDTHS } from "./photoWidths";
import { blueprintScale, photoSrcSet, photoStems, visualFor, VENUE_GALLERY_SIZE } from "./visuals";

const photoFiles = readdirSync(new URL("../assets/photos/", import.meta.url)).filter((f) => f.endsWith(".webp"));

describe("visuals", () => {
  it("gives every supplier and venue in the catalogue a photo or a blueprint", () => {
    for (const supplier of MARKETPLACE) {
      const visual = visualFor(supplier);
      if (visual.kind === "photo") expect(visual.photos.length, supplier.id).toBeGreaterThan(0);
      else expect(visual.drawing, supplier.id).toBe(supplier.category);
    }
  });

  it("gives every venue a gallery of 2 to 4 photos, and every other photo supplier one", () => {
    expect(VENUE_GALLERY_SIZE).toBeGreaterThanOrEqual(2);
    expect(VENUE_GALLERY_SIZE).toBeLessThanOrEqual(4);
    for (const supplier of MARKETPLACE) {
      const visual = visualFor(supplier);
      if (visual.kind !== "photo") continue;
      expect(visual.photos.length, supplier.id).toBe(supplier.category === "venue" ? VENUE_GALLERY_SIZE : 1);
    }
  });

  it("draws the technical categories as blueprints, and photographs venues, food, drink, decoration, cake and photography", () => {
    const kindOf = (category: string) => visualFor(MARKETPLACE.find((s) => s.category === category)!).kind;
    for (const category of ["sound", "lighting", "generator", "security"]) expect(kindOf(category), category).toBe("blueprint");
    for (const category of ["venue", "buffet", "bar", "decoration", "cake", "photo-video"]) expect(kindOf(category), category).toBe("photo");
  });

  it("scales a blueprint with the Package: by guests where size matters, else by tier", () => {
    const pkg = (supplierId: string, slug: string) => {
      const supplier = MARKETPLACE.find((s) => s.id === supplierId)!;
      return blueprintScale(supplier, supplier.packages.find((p) => p.id === `${supplierId}-${slug}`)!);
    };
    expect(pkg("sound-onda", "speech")).toBe(1);
    expect(pkg("sound-onda", "small")).toBe(2);
    expect(pkg("sound-onda", "large")).toBe(3);
    expect(pkg("lighting-lumen", "dancefloor")).toBe(2);
    expect(pkg("lighting-spot", "wash")).toBe(1);
    expect(pkg("cleaning-casa-em-ordem", "full")).toBe(3);
  });

  it("bundles each photo with a 640 file, each credited, and nothing that is not in the catalogue", () => {
    const stems = new Set(MARKETPLACE.flatMap(photoStems));
    const bundled = new Set(photoFiles.map((f) => f.replace(/-(640|1280)\.webp$/, "")));
    for (const stem of bundled) {
      expect(stems.has(stem), `${stem} is not a catalogue photo`).toBe(true);
      expect(photoFiles, stem).toContain(`${stem}-640.webp`);
      expect(PHOTO_CREDITS[stem], `${stem} has no credit`).toBeDefined();
    }
  });

  it("has every catalogue photo bundled: nothing shows a placeholder", () => {
    for (const stem of MARKETPLACE.flatMap(photoStems)) expect(photoFiles, stem).toContain(`${stem}-640.webp`);
  });

  it("knows every bundled file's real width, never wider than its name says, a 1280 only when wider than its 640 (audit N1)", () => {
    expect(Object.keys(PHOTO_WIDTHS).sort()).toEqual([...photoFiles].sort());
    for (const file of photoFiles) {
      const width = PHOTO_WIDTHS[file];
      expect(width, file).toBeLessThanOrEqual(file.endsWith("-1280.webp") ? 1280 : 640);
      if (file.endsWith("-1280.webp")) expect(width, file).toBeGreaterThan(PHOTO_WIDTHS[file.replace("-1280", "-640")]);
    }
  });

  it("tells the browser each file's real width in the srcset", () => {
    const venue = visualFor(MARKETPLACE.find((s) => s.category === "venue")!);
    if (venue.kind !== "photo") throw new Error("venues are photos");
    const [photo] = venue.photos;
    const set = photoSrcSet(photo);
    expect(set).toContain(`${photo.small} ${PHOTO_WIDTHS[`${photo.stem}-640.webp`]}w`);
    const large = PHOTO_WIDTHS[`${photo.stem}-1280.webp`];
    if (large) expect(set).toContain(`${photo.large} ${large}w`);
    else expect(set).not.toContain(",");
  });
});
