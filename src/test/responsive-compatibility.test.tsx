import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { InstagramProfile } from "@/components/site/InstagramProfile";
import { inputCls } from "@/components/site/fields";

function renderWithRouter(ui: React.ReactNode) {
  const rootRoute = createRootRoute({
    component: () => <>{ui}</>,
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => null,
  });
  const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/about",
    component: () => null,
  });
  const galleryRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/gallery",
    component: () => null,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, aboutRoute, galleryRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe("Cross-device compatibility", () => {
  it("keeps form controls at 16px+ and 48px+ height to prevent iOS zoom and improve touch targets", () => {
    expect(inputCls).toContain("text-base");
    expect(inputCls).toContain("min-h-[48px]");
  });

  it("supports touch swipe navigation in the Gallery lightbox", async () => {
    renderWithRouter(<Gallery limit={4} showHeading={false} />);

    const photoButtons = await screen.findAllByRole("button", { name: /^Open photo:/i });
    expect(photoButtons.length).toBeGreaterThan(1);

    fireEvent.click(photoButtons[0]!);
    const dialog = await screen.findByRole("dialog", { name: "Photo viewer" });
    expect(dialog).toHaveTextContent("(1/4)");

    fireEvent.touchStart(dialog, { touches: [{ clientX: 280 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 160 }] });
    expect(dialog).toHaveTextContent("(2/4)");

    fireEvent.touchStart(dialog, { touches: [{ clientX: 140 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 260 }] });
    expect(dialog).toHaveTextContent("(1/4)");

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Photo viewer" })).not.toBeInTheDocument();
    });
  });

  it("embeds the Instagram profile and displays school email and phone", () => {
    render(<InstagramProfile />);

    const iframe = screen.getByTitle("eKIDZ High School Instagram Profile");
    expect(iframe).toHaveAttribute("src", "https://www.instagram.com/ekidzhighschool/embed");

    const igLink = screen.getByRole("link", { name: "Visit eKIDZ High School on Instagram" });
    expect(igLink).toHaveAttribute("href", "https://www.instagram.com/ekidzhighschool/");

    expect(screen.getByRole("link", { name: "+91 9063915055" })).toHaveAttribute(
      "href",
      "tel:+919063915055",
    );
    expect(screen.getByRole("link", { name: "ekidztheschool@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:ekidztheschool@gmail.com",
    );
  });

  it("renders both uploaded campus videos in the hero with playback, sound, and reel controls", async () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const pauseSpy = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});

    try {
      const { container } = renderWithRouter(<Hero />);

      await waitFor(() => {
        expect(container.querySelectorAll("video")).toHaveLength(2);
      });

      const videos = Array.from(container.querySelectorAll("video"));
      const srcs = videos.map((v) => v.getAttribute("src"));
      expect(srcs).toContain(
        "/assets/aistudio/Students_entering_school_and_lea__5b2cb78a_695d7563.mp4",
      );
      expect(srcs).toContain(
        "/assets/aistudio/Students_entering_school_and_lea__4a424cbc_f2bc538c.mp4",
      );

      const film1Btn = screen.getByRole("button", { name: "Play campus and labs film 1" });
      const film2Btn = screen.getByRole("button", { name: "Play campus and labs film 2" });
      expect(film1Btn).toHaveAttribute("aria-pressed", "true");
      expect(film2Btn).toHaveAttribute("aria-pressed", "false");

      fireEvent.click(film2Btn);
      expect(film2Btn).toHaveAttribute("aria-pressed", "true");
      expect(film1Btn).toHaveAttribute("aria-pressed", "false");

      const pauseBtn = screen.getByRole("button", { name: "Pause background video" });
      fireEvent.click(pauseBtn);
      expect(screen.getByRole("button", { name: "Play background video" })).toBeInTheDocument();

      const unmuteBtn = screen.getByRole("button", { name: "Unmute background video" });
      fireEvent.click(unmuteBtn);
      expect(screen.getByRole("button", { name: "Mute background video" })).toBeInTheDocument();
      expect(playSpy).toHaveBeenCalled();
      expect(pauseSpy).toHaveBeenCalled();
    } finally {
      playSpy.mockRestore();
      pauseSpy.mockRestore();
    }
  });
});
