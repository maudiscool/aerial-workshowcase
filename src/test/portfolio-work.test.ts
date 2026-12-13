import { describe, expect, it } from "vitest";
import { work, nextPhotoIndex, storyFrames } from "@/lib/portfolio-work";

describe("Confirmed drone photo details", () => {
  it("keeps Lucky Bay in 2026 and the red Australian outback photo in 2024", () => {
    const photos = work.find((project) => project.area === "Australia")?.photos;
    expect(photos?.map((photo) => [photo.location, photo.year])).toEqual([
      ["Lucky Bay, WA, Australia", "2026"], ["Australia", "2024"],
    ]);
  });
  it("adds the second green photo to Vietnam, retaining its confirmed 2025 year", () => {
    const photos = work.find((project) => project.area === "Vietnam")?.photos;
    expect(photos?.map((photo) => [photo.location, photo.year])).toEqual([["Vietnam", "2025"], ["Vietnam", "2025"]]);
  });
  it("groups the forest, tea plantation and waves in the Azores", () => {
    const photos = work.find((project) => project.area === "Azores")?.photos;
    expect(photos?.map((photo) => [photo.location, photo.year])).toEqual(Array.from({ length: 3 }, () => ["Azores, Portugal", "2022"]));
  });
  it("groups the four additional mountain photos in Kyrgyzstan", () => {
    const photos = work.find((project) => project.area === "Kyrgyzstan")?.photos;
    expect(photos?.map((photo) => [photo.location, photo.year])).toEqual(Array.from({ length: 5 }, () => ["Kyrgyzstan", "2026"]));
  });
  it("groups the three Cook Islands photos in 2024", () => {
    const photos = work.find((project) => project.area === "Cook Islands")?.photos;
    expect(photos?.map((photo) => [photo.location, photo.year])).toEqual(Array.from({ length: 3 }, () => ["Cook Islands", "2024"]));
  });
  it("includes every real gallery photo once in the visual story, preserving its area", () => {
    expect(storyFrames).toHaveLength(work.flatMap((project) => project.photos).length);
    expect(new Set(storyFrames.map((frame) => frame.src)).size).toBe(storyFrames.length);
    expect(storyFrames.every((frame) => work.find((project) => project.area === frame.area)?.photos.some((photo) => photo.src === frame.src))).toBe(true);
  });
  it("cycles forwards and backwards within a gallery", () => {
    expect(nextPhotoIndex(0, 1, 5)).toBe(1);
    expect(nextPhotoIndex(4, 1, 5)).toBe(0);
    expect(nextPhotoIndex(0, -1, 5)).toBe(4);
  });
});