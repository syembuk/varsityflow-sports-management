import { createFileRoute } from "@tanstack/react-router";
import { VarsityFlowPage } from "@/components/varsityflow/site-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VarsityFlow — Every Game. Every Team. One Campus." },
      {
        name: "description",
        content:
          "Explore VarsityFlow, a connected university sports platform for administrators, student athletes, campus teams, fixtures, and events.",
      },
      { property: "og:title", content: "VarsityFlow — Every Game. Every Team. One Campus." },
      {
        property: "og:description",
        content:
          "A connected university sports platform for administrators, student athletes, campus teams, fixtures, and events.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "VarsityFlow — Every Game. Every Team. One Campus." },
      {
        name: "twitter:description",
        content:
          "A connected university sports platform for administrators, student athletes, campus teams, fixtures, and events.",
      },
    ],
  }),
  component: VarsityFlowPage,
});
